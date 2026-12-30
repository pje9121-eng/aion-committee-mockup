/* ---------------- 한글 안건 서식(작성기 5056과 같은 규격) ---------------- */
const BL = (s) => { const m = /^(・(?:[^\s\d:(),.][^\d:(),.]{0,10}:\s?)?)([\s\S]*)$/.exec(s); return m && m[2] ? '<div class="hl"><span>' + m[1].replace(/ $/, '&nbsp;') + '</span><span>' + m[2] + '</span></div>' : '<div class="hl"><span>' + s + '</span></div>'; };
const mon = (p) => { const a = p.start.split('-').map(Number), b = p.end.split('-').map(Number), n = (b[0] - a[0]) * 12 + b[1] - a[1] + 1; return a[0] + '.' + a[1] + '.' + (n > 1 ? '~' + (a[0] === b[0] ? '' : b[0] + '.') + b[1] + '.' : '') + ' [' + n + '개월]'; };
const docHead = (no, title, dept, min, lead) => '<div class="agh">' + no + '. ' + esc(title) + (min ? '' : ' (제안: ' + esc(dept) + ')') + '</div><p class="agp">' + (lead || '다음과 같이 ' + esc(josa(title, '을', '를')) + ' ' + (min ? '승인함' : '제안함')) + '</p>';
const mainT = (rows) => '<table class="mt1"><colgroup><col style="width:16.67%"><col></colgroup><tbody><tr><th>구　분</th><th>세부내역</th></tr>' + rows.map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('') + '</tbody></table>';
/* 예산 표: groups = [{acc, L:[[세부 항목, 산출 근거, 금액]]}] */
const budT = (groups, sum) => '<table class="in2"><colgroup><col style="width:20%"><col style="width:22.2%"><col style="width:41.4%"><col></colgroup><tbody><tr><th>항목</th><th>세부 항목</th><th>산출 근거</th><th>금액(원)</th></tr>' +
  groups.map((g) => g.L.map((x, i) => '<tr>' + (i ? '' : '<td class="c" rowspan="' + g.L.length + '">' + esc(g.acc) + '</td>') + '<td class="c">' + esc(x[0]) + '</td><td>' + BL('・' + x[1]) + '</td><td class="n">' + x[2] + '</td></tr>').join('')).join('') +
  '<tr><th colspan="3">계</th><td class="n">' + sum + '</td></tr></tbody></table>';
const chg = (a, b, f) => a === b ? f(a) : '<s>' + f(a) + '</s> <span class="blu">' + f(b) + '</span>';
function coverDoc(min) {
  const ab = new Set(min ? S.absent : []), k = min ? '회의록' : '안건';
  const mem = MEM.map((m) => ab.has(m.replace(/\(.*\)/, '')) ? '<span class="dbl">' + esc(m) + '</span>' : esc(m)).join(', ');
  return '<div class="ph">' + SES.y + '-' + SES.r + ' 행정위원회 ' + k + '(' + SES.y + '.' + SES.m + '.' + SES.d + '.)</div><table class="cov"><colgroup><col style="width:15.2%"><col></colgroup><tbody><tr><td class="lg"><img src="' + LOGO + '" alt="삼육대학교"></td><td class="tt">행정위원회 ' + k + '(' + SES.r + ')</td></tr>' +
    [['위　원 :', mem], ['일　시 :', '2027년 1월 4일(월) 15시' + (min ? '' : ' ~')], ['장　소 :', '온라인'], ['첫기도 :', '위원20']].map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('') + '</tbody></table>';
}
function resDoc(p, i, min) {
  const ap = min && isPassed(p), no = min ? minNo(i) : agNo(i);
  const G = p.rows.map((r) => ({acc:r.acc, L:r.items.length < 2 ? [[r.desc, esc(r.calc), num(r.amt)]] : r.items.map((x) => { const q = ap && x.rev ? x.rev : x.price; return [x.name, num(x.qty) + esc(x.unit) + '×' + chg(x.price, q, won), chg(x.qty * x.price, x.qty * q, num).replace('</s> ', '</s><br>')]; })}));
  const body = ['・사업목적: ' + p.purpose.replace(/쓴다\.$/, '활용함').replace(/모은다\.$/, '모음').replace(/한다\.$/, '함'), '・사업내용: ' + p.content.join(', '), '・사업대상: ' + p.target, '・사업기간: ' + mon(p), '・사업재원: ' + p.fund].map((l) => BL(esc(l))).join('') + BL('・예산계획') + budT(G, chg(total(p), ap ? total(p, true) : total(p), num).replace('</s> ', '</s><br>'));
  return '<div class="agd">' + docHead(no, p.name, ME.up + ' ' + ME.dept, min) + mainT([['사 업 명', BL('・' + esc(p.name))], ['사업내용', body], ['금　액', BL('・' + chg(total(p), ap ? total(p, true) : total(p), won) + '(VAT포함)')], ['계정과목', [...new Set(p.rows.map((r) => r.acc))].map((a) => BL('・' + esc(a) + '(' + ME.dept + ')')).join('')]]) + '</div>';
}
const ODOC = {
  o2:{nm:'간호학과 실습 교육 운영', b:['・사업목적: 시뮬레이션 실습 교구를 보강하여 임상 수행 능력을 높이고자 함', '・사업대상: 간호학과 3·4학년 재학생', '・사업기간: 2027.2.~3. [2개월]', '・사업재원: 교비'], g:[{acc:'실험실습비', L:[['시뮬레이션 교구', '4세트×2,000,000원', '8,000,000'], ['부가세', '공급가액의 10%', '800,000']]}], ac:'실험실습비(간호학과)'},
  o3:{nm:'신앙 공동체 활동 지원(선지자 수련학교)', b:['・사업목적: 전국 삼육고등학교와 지역교회 학생의 신앙을 고취하고 삼육 리더를 양성하고자 함', '・사업대상: 학생, 교사, 운영진 180명', '・일정/장소: 2027.1.21.(목)~1.24.(일) [4일]/ 이종순기념홀, 신학관', '・사업재원: 교비'], g:[{acc:'행사비', L:[['식비', '학생·교사 식비', '7,000,000'], ['기숙사비', '기숙사 사용료, 침구 대여', '6,500,000'], ['행사운영비', '찬양·훈련·홍보 운영', '4,500,000']]}], ac:'행사비(교목팀)'}
};
const GW = (c) => ({'안건':38, '결의번호':14, '금액':14, '부서':18, '목적':24, '기간':25, '임용기간':27, '장소':18, '소 속':19, '소속':15, '출신학과':18, '사용자':17, '참가인원(명)':14, '사용료(원)':13}[c] || 12);
const gridT = (cols, rows) => '<table class="gr1"><colgroup>' + cols.map((c) => '<col style="width:' + (GW(c) / cols.reduce((t, x) => t + GW(x), 0) * 100).toFixed(1) + '%">').join('') + '</colgroup><tbody><tr>' + cols.map((c) => '<th>' + c + '</th>').join('') + '</tr>' + rows.map((r) => '<tr>' + r.map((v) => '<td>' + esc(v).replace(/\n/g, '<br>') + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
function otherDoc(a, i, min) {
  const no = min ? minNo(i) : agNo(i), O = ODOC[a.id];
  if (a.fixed) return '<div class="agd">' + docHead(no, '직전 회의록', '기획처', min, min ? '직전 회의록(행정위원회 2026-20)을 승인함' : '직전 회의록(행정위원회 2026-20)의 승인을 제안함') + '</div>';
  const h = '<div class="agd">' + docHead(no, a.title, upDept(a), min);
  if (!O) return h + '</div>';
  return h + mainT([['사 업 명', BL('・' + O.nm)], ['사업내용', O.b.map(BL).join('') + BL('・예산계획') + budT(O.g, num(a.amt))], ['금　액', BL('・' + won(a.amt) + '(VAT포함)')], ['계정과목', BL('・' + O.ac)]]) + '</div>';
}
function bookHtml(min) {
  const L = agList(), ph = '<div class="ph">2027-1 행정위원회 ' + (min ? '회의록' : '안건') + '(2027.1.4.)</div>';
  const end = '<div class="agd end"><p><b>끝기도:</b> 위원26</p><div class="sign"><p>의 장　　제　해　종</p><p>서 기　　윤　재　영</p></div></div>';
  let h = '<div class="paper a4">' + coverDoc(min) + agDocOf(L[0], 0, min) + agDocOf(L[1], 1, min) + '<div class="pno">- 1 -</div></div>';
  L.forEach((a, i) => { if (i < 2) return; const m = !min && S.memo && a.pid ? memoOf(proj(a.pid)) : '';
    h += '<div class="paper a4">' + ph + (m ? '<div class="memo">메모 · ' + esc(m) + '</div>' : '') + agDocOf(a, i, min) + (min && i === L.length - 1 ? end : '') + '<div class="pno">- ' + i + ' -</div></div>'; });
  return h;
}
function tplDoc(k, no, min) {
  const T = TPL[k];
  return '<div class="agd">' + docHead(no, T.name, T.up + ' ' + T.dept, min) + T.tables.map((t) => { const R = S.tb[k].rows[t.k]; return !R.length ? '' : (t.cap ? '<p class="agc">- ' + t.cap + '</p>' : '') + gridT(t.cols, R.map((r) => r.c)); }).join('') + (tRows(k).length ? '' : gridT(T.tables[0].cols, [T.tables[0].cols.map(() => ' ')])) + '</div>';
}
function bidDoc(q, i, res) {
  const p = proj(q.pid), inc = items(p).filter((x) => q.keys.indexOf(x.key) >= 0), t = inc.reduce((s, x) => s + iAmt(x, true), 0), title = p.name + (res ? ' 입찰 결과' : ' 입찰');
  const b = ['・근거결의: ' + codeOf(p) + '(행정위원회 2027-1)', '・입찰대상: ' + inc.map((x) => x.name + '(' + x.spec + ')').join(', ')].concat(res ? ['・입찰결과: 개찰 뒤 참가 업체와 평가 점수를 넣음'] : ['・사업기간: ' + mon(p), '・참가자격: ' + (q.bidCond || '(입력 전)').replace(/\n/g, ', '), '・추정가격: ' + won(Math.round(t / 1.1)) + '(VAT 제외)', '・입찰일정: 공고 2027.2.1.(월)~2.11.(목), 개찰 2027.2.12.(금)']);
  return '<div class="agd">' + docHead('안건-' + pad(i + 1), title, ME.up + ' ' + ME.dept, false) + mainT([['사 업 명', BL('・' + esc(p.name))], ['사업내용', b.map((l) => BL(esc(l))).join('')], ['업체선정방법', BL('・' + esc(q.bidHow || '제한경쟁입찰'))], ['금　액', BL('・' + won(t) + '(VAT포함) 이내')], ['계정과목', [...new Set(inc.map((x) => p.rows[x.ri].acc))].map((a) => BL('・' + esc(a) + '(' + ME.dept + ')')).join('')]]) + '</div>';
}

