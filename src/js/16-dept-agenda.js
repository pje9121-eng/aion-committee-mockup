/* ---------------- 담당 부서 안건(시설 사용·조교 인사·교원 해외 출장) ---------------- */
const TPL = {
  facility:{name:'시설 사용', dept:'총무인사팀', up:'사무처', src:'그룹웨어 전자결재 「시설 사용」 결의', tables:[{k:'uses', cap:'', cols:['사용자', '목적', '기간', '장소', '참가인원(명)', '사용료(원)'], pick:1}]},
  assistant:{name:'조교 인사 변경', dept:'교수지원팀', up:'교무처', src:'SU-WINGs 조교 인사카드', tables:[
    {k:'retire', cap:'조교 퇴직', cols:['성 명', '소 속', '최초 임용일', '사직일', '비 고'], pick:1},
    {k:'hire', cap:'조교 신규 임용', cols:['성 명', '소 속', '임용기간', '출신학과', '졸업(예정)일', '비고'], hint:'새로 임용하는 사람은 인사카드가 없어 직접 입력합니다.'},
    {k:'extend', cap:'조교 임용 연장', cols:['성 명', '소 속', '임용기간', '출신학과', '졸업(예정)일', '비고'], pick:1}]},
  trip:{name:'교원 해외 출장', dept:'교수지원팀', up:'교무처', src:'그룹웨어 전자결재 「출장」 결의', tables:[{k:'trips', cap:'', cols:['성명', '소속', '목적', '기간', '장소', '비고'], pick:1}]}
};
const TSRC = {
  facility:[
    {doc:'총무인사팀-2026-0958', key:'요한관 홍명기홀|2027-01-16', c:['○○외국어학원', '전국 영어말하기 대회', '2027.1.16.(토)\n10:00~14:00', '요한관 홍명기홀', '100', '규정에 따라']},
    {doc:'총무인사팀-2026-0961', key:'요한관 홍명기홀|2027-01-16', c:['생활건강증진원', '건강 특강', '2027.1.16.(토)\n13:00~15:00', '요한관 홍명기홀', '80', '-']},
    {doc:'총무인사팀-2026-0964', key:'테니스장|2027-01-24', c:['○○합회', '테니스 대회', '2027.1.24.(일)\n9:00~16:00', '교직원 테니스장, 학생 테니스장', '50', '규정에 따라']}],
  trip:[
    {doc:'교수지원팀-2026-1192', d:'2027-01-12', c:['김가명', '교양교육원', '국제 교양교육 포럼 참석(초청 발표)', '2027.1.12.(화)~1.17.(일)\n(6일)', '미국 – 워싱턴 D.C.', '초청기관부담']},
    {doc:'교수지원팀-2026-1195', d:'2027-01-25', c:['이가명', '환경디자인원예학과', '해외봉사대 지도교수', '2027.1.25.(월)~1.29.(금)\n(5일)', '필리핀 – 산파블로', '규정에 따라']},
    {doc:'교수지원팀-2026-1198', d:'2026-12-30', c:['박가명', '상담심리학과', '학술대회 발표', '2026.12.30.(수)~2027.1.2.(토)\n(4일)', '일본 – 오사카', '자부담']}],
  assistant:[
    {doc:'인사카드', n:'최가명', dept:'데이터클라우드공학과', first:'2025.4.1.', end:'2027.1.31.', next:'2027.2.1.~2027.7.31.\n(6개월, 연장)', alma:'컴퓨터공학부', grad:'2025.2.14.'},
    {doc:'인사카드', n:'정가명', dept:'환경디자인원예학과', first:'2026.3.1.', end:'2027.2.28.', next:'2027.3.1.~2027.8.31.\n(6개월, 연장)', alma:'환경디자인원예학과', grad:'2026.2.13.'},
    {doc:'인사카드', n:'한가명', dept:'인공지능융합학부', first:'2025.12.1.', end:'2027.1.31.', next:'2027.2.1.~2027.7.31.\n(6개월, 연장)', alma:'컴퓨터공학부', grad:'2025.8.14.'}]
};
const USERS = [{id:'me', n:'홍길동', dept:'기획팀'}, {id:'oh', n:'오담당', dept:'총무인사팀'}, {id:'lee', n:'이담당', dept:'교수지원팀'}, {id:'jung', n:'정동료', dept:'교수지원팀'}];
function TB0() { return {facility:{st:'draft', rows:{uses:[]}}, assistant:{st:'draft', rows:{retire:[], hire:[], extend:[]}}, trip:{st:'draft', rows:{trips:[]}}}; }
const uOf = () => USERS.find((u) => u.id === S.login);
const acc = (k) => { const u = uOf(); return u.dept !== TPL[k].dept ? 'none' : S.perm[k].indexOf(u.id) >= 0 ? 'write' : 'read'; };
const tRows = (k) => [].concat(...Object.values(S.tb[k].rows));
const tUsed = (k, x) => tRows(k).some((r) => k === 'assistant' ? r.c[0] === x.n : r.doc === x.doc);
const tLeft = (k) => TSRC[k].filter((x) => !tUsed(k, x));
function tRow(k, x, t) {
  const c = k !== 'assistant' ? x.c : t === 'retire' ? [x.n, x.dept, x.first, x.end, '계약만료'] : [x.n, x.dept, x.next, x.alma, x.grad, ''];
  return {c:c.slice(), o:c.slice(), doc:x.doc, key:x.key, d:x.d};
}
function tFill(k) {
  if (k === 'assistant') { tLeft(k).forEach((x, i) => { const t = i === 1 ? 'retire' : 'extend'; S.tb[k].rows[t].push(tRow(k, x, t)); }); return; }
  const t = TPL[k].tables[0].k; tLeft(k).forEach((x) => S.tb[k].rows[t].push(tRow(k, x, t)));
}
function tEnsure() { Object.keys(TPL).forEach((k) => { const b = S.tb[k]; if (b.st === 'draft') { if (!tRows(k).length) tFill(k); b.st = 'sent'; } }); }
function tCheck(k) {
  const out = [], R = tRows(k), add = (lv, m) => out.push([lv, m]);
  if (!R.length) add('bad', '표에 한 줄 이상 넣으세요');
  let miss = 0; TPL[k].tables.forEach((t) => S.tb[k].rows[t.k].forEach((r) => r.c.forEach((v, i) => { if (!v.trim() && !/^비/.test(t.cols[i])) miss++; })));
  if (R.length) add(miss ? 'bad' : 'ok', miss ? '빈 칸 ' + miss + '곳을 채우세요' : '필수 칸을 모두 채웠습니다');
  if (k === 'facility') { const by = {}; R.forEach((r) => { if (r.key) (by[r.key] = by[r.key] || []).push(r.c[0]); }); Object.keys(by).filter((x) => by[x].length > 1).forEach((x) => add('warn', '같은 날 같은 장소: ' + by[x].join(', ') + ' (' + x.split('|')[0] + '). 시간이 겹치는지 확인하세요')); }
  if (k === 'trip') R.filter((r) => r.d && r.d < '2027-01-04').forEach((r) => add('warn', r.c[0] + ': 회의일(1.4.)보다 먼저 떠납니다. 비고에 사후 승인 사유를 적으세요'));
  if (k === 'assistant') { const b = S.tb[k].rows, dup = b.retire.filter((r) => b.extend.some((e) => e.c[0] === r.c[0])); dup.forEach((r) => add('bad', r.c[0] + ': 퇴직과 연장에 함께 있습니다')); }
  const L = tLeft(k); if (L.length) add('warn', k === 'assistant' ? '계약이 곧 끝나는데 아직 넣지 않은 조교 ' + L.length + '명: ' + L.map((x) => x.n).join(', ') : '결의는 끝났는데 아직 안건에 넣지 않은 문서 ' + L.length + '건');
  else add('ok', '빠진 ' + (k === 'assistant' ? '계약 만료자' : '결의 문서') + '가 없습니다');
  return out;
}
function cTpl() {
  const box = (s) => '<div class="card" style="border-radius:0 0 8px 8px">' + s + '</div>';
  if (S.role === 'admin') return box('<h3 class="h3">누가 쓸 수 있나 (작성 권한)</h3><p style="font-size:14px;color:var(--n600);margin:0 0 12px">이름을 누르면 지정하거나 해제합니다.</p><div class="tw"><table class="tb"><thead><tr><th>안건</th><th>작성 부서</th><th>지정 담당자</th><th>불러오는 자료</th><th>제출</th></tr></thead><tbody>' +
      Object.keys(TPL).map((k) => '<tr><td><b>' + TPL[k].name + '</b></td><td>' + TPL[k].up + ' ' + TPL[k].dept + '</td><td><div class="row" style="gap:6px">' + USERS.filter((u) => u.dept === TPL[k].dept).map((u) => { const on = S.perm[k].indexOf(u.id) >= 0; return '<button class="btn sm ' + (on ? 'bl' : 'o') + '" aria-pressed="' + on + '" data-a="perm" data-v="' + k + '|' + u.id + '">' + (on ? '✓ ' : '') + u.n + '</button>'; }).join('') + '</div></td><td class="s">' + TPL[k].src + '</td><td>' + tg(S.tb[k].st === 'sent' ? '제출됨 · ' + tRows(k).length + '줄' : '작성 전', S.tb[k].st === 'sent' ? 'gr' : 'g') + '</td></tr>').join('') + ['post', 'comm', 'rule', 'bid1', 'bid2'].map((k) => { const n = S.nd.filter((d) => d.ty === k && d.st === 'sent').length; return '<tr><td><b>' + TY[k].n + '</b></td><td>' + (OWN[k] === '구매팀' ? '재무처 구매팀' : '기획처') + '</td><td class="s">' + OWN[k] + '에서 지정</td><td class="s">' + (OWN[k] === '구매팀' ? '입찰요청' : '직접 입력') + '</td><td>' + tg(n ? '제출됨 · ' + n + '건' : '작성 전', n ? 'gr' : 'g') + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      '<div class="tw" style="margin-top:16px"><table class="tb"><thead><tr><th>누구</th><th>제출 전</th><th>제출 뒤</th></tr></thead><tbody><tr><td>지정 담당자</td><td>작성·수정·제출</td><td>열람, 접수 마감 전 회수</td></tr><tr><td>같은 부서 직원</td><td>열람만</td><td>열람</td></tr><tr><td>기획평가팀(관리자)</td><td>제출 여부만</td><td>열람, 보완 요청</td></tr><tr><td>다른 부서</td><td>안 보임</td><td>안건집이 나온 뒤 위원만 열람</td></tr></tbody></table></div>');
  const u = uOf(), k = S.tk;
  let h = '<div class="row" style="gap:8px;margin-bottom:16px"><span style="font-size:13px;color:var(--n500)">로그인한 사람(시연)</span>' + USERS.map((x) => '<button class="btn sm ' + (x.id === S.login ? 'bl' : 'o') + '" data-a="login" data-v="' + x.id + '">' + x.dept + ' ' + x.n + '</button>').join('') + '</div>';
  h += '<div class="g3">' + Object.keys(TPL).map((x) => { const a = acc(x), b = S.tb[x]; return '<button class="tcard' + (a !== 'none' && k === x ? ' on' : '') + '" data-a="tk" data-v="' + x + '"' + (a === 'none' ? ' disabled' : '') + '><b>' + TPL[x].name + '</b><span>' + (a === 'none' ? TPL[x].dept + ' 담당자만 작성' : a === 'read' ? '열람만 · 지정 담당자가 아님' : '작성 가능 · ' + TPL[x].dept) + '</span>' + (a === 'none' ? tg('잠김', 'g') : tg(b.st === 'sent' ? '제출됨' : '작성 중', b.st === 'sent' ? 'gr' : 'bl1')) + '</button>'; }).join('') + '</div>';
  if (acc(k) === 'none') return box(h + '<div class="note a" style="margin-top:16px">' + u.dept + ' 소속은 이 안건을 쓸 수 없습니다. 위에서 담당자를 바꿔 보세요.</div>');
  const T = TPL[k], b = S.tb[k], w = acc(k) === 'write' && b.st === 'draft', ck = tCheck(k), bad = ck.some((x) => x[0] === 'bad'), L = tLeft(k);
  let l = '';
  if (w) l += '<div class="card b" style="padding:16px;margin-bottom:16px"><div class="row jb"><b style="font-size:14px">' + T.src + '에서 불러오기</b>' + (L.length ? B(k === 'assistant' ? '예시대로 모두 넣기' : '안 넣은 ' + L.length + '건 모두 넣기', 'tall', null, 'p sm') : tg('모두 넣음', 'gr')) + '</div>' + (k === 'assistant' ? '<div style="font-size:13px;color:var(--n500);margin-top:4px">회의일부터 60일 안에 계약이 끝나는 조교입니다. 고르면 소속과 계약기간이 채워집니다.</div>' : '') +
      L.map((x) => '<div class="row jb" style="padding:10px 0 0;font-size:13px"><span>' + (k === 'assistant' ? '<b>' + x.n + '</b> ' + x.dept + ' · 계약 만료 ' + x.end : '<b>' + esc(x.c[0]) + '</b> ' + esc(x.c[1]) + ' · ' + x.doc) + '</span><span class="row" style="gap:4px">' + (k === 'assistant' ? B('연장', 'tadd', x.n + '|extend', 'o sm') + B('퇴직', 'tadd', x.n + '|retire', 'o sm') : B('넣기', 'tadd', x.doc + '|' + T.tables[0].k, 'o sm')) + '</span></div>').join('') + '</div>';
  T.tables.forEach((t) => { const R = b.rows[t.k];
    l += '<div style="margin-bottom:18px"><div class="row jb" style="margin-bottom:6px"><b style="font-size:14px">' + (t.cap || T.name) + ' ' + R.length + '줄</b>' + (w ? B('+ 빈 줄', 'tnew', t.k, 'o sm') : '') + '</div>' + (t.hint ? '<div style="font-size:13px;color:var(--n500);margin-bottom:6px">' + t.hint + '</div>' : '') +
      (R.length ? '<div class="tw"><table class="tb ed"><thead><tr>' + t.cols.map((c) => '<th>' + c + '</th>').join('') + '<th></th></tr></thead><tbody>' + R.map((r, ri) => '<tr>' + r.c.map((v, ci) => '<td>' + (w ? '<textarea rows="2" aria-label="' + t.cols[ci] + '" data-tc="' + k + '|' + t.k + '|' + ri + '|' + ci + '">' + esc(v) + '</textarea>' : esc(v).replace(/\n/g, '<br>')) + '</td>').join('') + '<td class="s">' + (r.doc ? esc(r.doc) : '직접 입력') + (r.o && r.o.some((v, i) => v !== r.c[i] && !/^비/.test(t.cols[i])) ? '<br>' + rchip('원문과 다름', 'y') : '') + (w ? '<br>' + B('빼기', 'tdel', t.k + '|' + ri, 'o sm') : '') + '</td></tr>').join('') + '</tbody></table></div>' : '<div style="font-size:13px;color:var(--n500)">없음 (안건에도 이 표는 나오지 않습니다)</div>') + '</div>'; });
  const r = '<div class="card b" style="padding:16px;margin-bottom:12px"><b style="font-size:14px">제출 전 확인</b>' + ck.map((x) => '<div style="font-size:13px;margin-top:8px">' + rchip({ok:'확인', warn:'주의', bad:'필요'}[x[0]], {ok:'g', warn:'y', bad:'r'}[x[0]]) + ' ' + esc(x[1]) + '</div>').join('') +
    '<div class="row" style="margin-top:14px">' + (b.st === 'sent' ? tg('제출됨 · 기획평가팀 열람 가능', 'gr') + (acc(k) === 'write' && S.ad <= 1 && S.phase === 'before' ? B('회수해서 고치기', 'tback', null, 'o sm') : '') : w ? B('전자결재로 제출', 'tsend', null, 'bl', bad) : tg('열람만 할 수 있습니다', 'g')) + '</div></div><div class="soft" style="padding:12px"><div class="paper"><div class="ph">2027-1 행정위원회 안건(2027.1.4.)</div>' + tplDoc(k, b.st === 'sent' ? agNo(agList().findIndex((a) => a.tk === k)) : '안건-○○', false) + '</div></div>';
  return box(h + '<div class="split2" style="margin-top:20px"><div>' + l + '</div><div>' + r + '</div></div>');
}
