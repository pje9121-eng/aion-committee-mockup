/* ---------------- 사업결의 안건 작성 (AI 초안) ---------------- */
function checksOf(p) {
  const out = [], add = (l, ok, msg, soft) => out.push({l, lv:ok ? 'ok' : soft ? 'warn' : 'bad', msg});
  const t = total(p);
  add('금액 기준(500만원)', t >= 5000000, t >= 5000000 ? '500만원 이상: ' + CMN[commOf(p)] + ' 대상' : '500만원 미만: 내부기안 대상', true);
  add('사업계획서 원문', true, 'v1 원문과 일치합니다(사업내용·기간·예산 잠금)');
  const off = p.rows.filter((r) => r.items.reduce((s, x) => s + x.qty * x.price, 0) !== r.amt);
  add('세부 명세 합계', !off.length, off.length ? off.map((r) => r.acc).join(', ') + ' 합계가 산출근거와 다릅니다' : '예산 행마다 품목 합계가 산출근거 금액과 같습니다');
  const buys = items(p).filter((x) => x.kind !== '구매 외');
  const ns = buys.filter((x) => !String(x.spec).trim());
  add('구매 품목 규격', !ns.length, ns.length ? ns.map((x) => x.name).join(', ') + ': 규격·사양을 적으세요' : '구매 품목 ' + buys.length + '건 모두 입력됨');
  const nr = buys.filter((x) => !x.src || !x.need);
  add('가격 근거·필요 시기', !nr.length, nr.length ? nr.length + '건이 비어 있습니다' : '입력됨');
  const on = buys.filter((x) => x.need && (x.need < p.start.slice(0, 7) || x.need > p.end.slice(0, 7)));
  if (on.length) add('필요 시기', false, on.map((x) => x.name).join(', ') + ': 사업기간 밖입니다');
  const vg = buys.filter((x) => /기타|일체|잡비|등$/.test(x.name) || /확인 필요|미정/.test(x.spec));
  if (vg.length) add('모호한 표현', false, vg.map((x) => x.name).join(', ') + ': 무엇을 사는지 규격에 분명히 적으세요', true);
  add('업체·견적', true, '사업결의에는 업체·견적을 넣지 않습니다. 본견적 1부·비교견적 2부는 구매요청·입찰요청 때 붙입니다');
  return out;
}
const LV = {ok:['통과','gr'], warn:['확인','am2'], bad:['필수','rd']};
const ckList = (L) => L.map((c) => '<div class="ck">' + t10(LV[c.lv][0], LV[c.lv][1]) + '<b>' + esc(c.l) + '</b><span style="color:var(--n600)">' + esc(c.msg) + '</span></div>').join('');
function vResol() {
  const p = proj(S.pid), c = commOf(p), done = !!S.sub[p.id], ai = S.ai[p.id] || {};
  const ck = checksOf(p), bad = ck.filter((x) => x.lv === 'bad').length;
  let h = '<div class="bc"><button class="lk" style="padding:0;font-size:12px" data-a="plan" data-v="' + p.id + '">' + ic('back', 14) + '사업계획서</button> › <b>사업결의 안건 작성</b></div>';
  h += '<div class="card"><div class="row jb ac"><div><div class="row" style="margin-bottom:8px">' + tg('사업결의', 'bl1') + tg(CMN[c] || '-', 'g') + (done ? tg('제출 완료', 'gr') : tg('작성 중', 'am')) + '</div><h2 style="font-size:20px;margin:0">' + esc(p.name) + '</h2><div style="font-size:13px;color:var(--n500);margin-top:6px">' + (c === 'adm' ? '2027-1 행정위원회 · 2027.1.4.(월) 15:00 · 제출 마감 2026.12.29.(화)' : '2027-1 대학혁신운영위원회 · 2027.1.11.(월) 예정') + '</div></div>' +
    '<div class="stp">' + ['결의록 학습 근거', 'AI 초안', '품목 명세·점검', '공문 제출'].map((s, i) => (i ? '<span class="ar">›</span>' : '') + '<span class="s ' + (done || i < (ai.pick ? 2 : 1) ? 'dn' : i === (ai.pick ? 2 : 1) ? 'on' : '') + '">' + s + '</span>').join('') + '</div></div></div>';
  let L = '<div class="card"><h3 class="h3">AI가 참고한 지난 결의 <span style="font-weight:400;color:var(--n500)">· 결의록 1,377건(2023~2026) 학습 가정 · 같은 부서·비슷한 사업 순</span></h3>' +
    (p.sim.length ? '<div class="tw"><table class="tb"><thead><tr><th>결의번호</th><th>안건</th><th class="n">금액</th><th>방식</th><th>유사도</th></tr></thead><tbody>' + p.sim.map((s) => '<tr><td><span class="code">' + s[0] + '</span></td><td>' + esc(s[1]) + '</td><td class="n">' + (s[2] ? won(s[2]) : '-') + '</td><td class="s">' + esc(s[3]) + '</td><td><span class="sim"><i style="width:' + s[4] + '%"></i></span>' + s[4] + '%</td></tr>').join('') + '</tbody></table></div>' : '<div class="note b">비슷한 지난 결의가 없습니다.</div>') +
    '<h3 class="h3" style="margin-top:20px">AI 제안</h3>' + p.sug.map((s) => '<div class="ck"><span class="t10 vi">제안</span><span>' + esc(s[1]) + (s[0] ? ' <span class="code">근거 ' + s[0] + '</span>' : '') + '</span></div>').join('') +
    '<div class="row" style="margin-top:16px">' + (ai.pick ? tg('AI 초안을 안건에 넣었습니다', 'gr') : B('AI 초안 넣기 (사업결의 서식)', 'aipick', p.id, 'bl')) + '<span style="font-size:12px;color:var(--n500)">사업내용·기간·예산은 사업계획서 원문에서 가져오고 바꾸지 않습니다. 공식 내용은 원본 회의록을 따릅니다.</span></div></div>';
  L += '<div class="card"><h3 class="h3">품목 세부 명세 <span style="font-weight:400;color:var(--n500)">· 수량·단가는 사업계획서 원문(잠금) · 규격·가격 근거·필요 시기만 보탭니다</span></h3><div class="tw"><table class="tb"><thead><tr><th>구분</th><th>품목</th><th>규격·사양</th><th>수량×단가</th><th class="n">금액</th><th>가격 근거</th><th>필요 시기</th><th>집행 방법</th></tr></thead><tbody>' +
    items(p).map((x) => { const g = guide(x), k = p.id + '|' + x.ri + '|' + x.ii, dis = done ? ' disabled' : '';
      return '<tr><td><select class="sel" data-k="' + k + '|kind"' + dis + '>' + ['물품', '용역', '공사', '구매 외'].map((o) => '<option' + (o === x.kind ? ' selected' : '') + '>' + o + '</option>').join('') + '</select></td><td>' + esc(x.name) + '</td><td><input class="in" style="width:180px" data-k="' + k + '|spec" value="' + esc(x.spec) + '"' + (x.kind === '구매 외' ? ' disabled' : dis) + '></td><td class="s">' + num(x.qty) + esc(x.unit) + '×' + num(x.price) + '</td><td class="n">' + won(x.qty * x.price) + '</td><td><select class="sel" data-k="' + k + '|src"' + (x.kind === '구매 외' ? ' disabled' : dis) + '>' + ['', '시장·물가조사', '거래 실례가격', '유사 거래·견적', '유사 용역 거래 실례가격', '정부 고시가격'].map((o) => '<option' + (o === x.src ? ' selected' : '') + ' value="' + o + '">' + (o || '선택') + '</option>').join('') + '</select></td><td><input class="in" type="month" data-k="' + k + '|need" value="' + esc(x.need) + '"' + dis + '></td><td>' + t10(g.t, g.c) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  L += '<div class="card"><h3 class="h3">자동 점검</h3>' + ckList(ck) + '<div class="row jb" style="margin-top:16px"><span style="font-size:13px;color:var(--n500)">' + (done ? '제출했습니다. 그룹웨어 임시저장함에서 결재를 올립니다.' : bad ? '필수 항목 ' + bad + '건을 해결해야 제출할 수 있습니다.' : '제출할 수 있습니다. 공문(내부기안)으로 그룹웨어 임시저장에 넘어갑니다.') + '</span><div class="row">' + B('임시저장', 'toast', '임시 저장했습니다.', 'o', done) + B(done ? '제출 완료' : '공문으로 제출 (그룹웨어 임시저장)', 'submit', p.id, 'p', done || bad > 0) + '</div></div></div>';
  const R = '<div class="sticky"><div class="card" style="padding:16px"><div class="row jb" style="margin-bottom:12px"><b style="font-size:14px">안건 미리보기</b>' + tg(ai.pick || done ? 'AI 초안 반영' : '원문 그대로', ai.pick || done ? 'vi' : 'g') + '</div><div class="soft" style="padding:12px"><div class="paper"><div class="ph">2027-1 ' + (CMN[c] || '') + ' 안건(2027.1.4.)</div>' + resDoc(p, Math.max(0, agIdx(p.id)), false).replace('안건-' + pad(Math.max(0, agIdx(p.id)) + 1), done && agIdx(p.id) >= 0 ? agNo(agIdx(p.id)) : '안건-○○') + '</div></div></div></div>';
  return h + '<div class="split w" style="margin-top:24px"><div class="sp6">' + L + '</div>' + R + '</div>';
}

