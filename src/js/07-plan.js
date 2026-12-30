/* ---------------- 사업계획서 ---------------- */
function topSection(p) {
  const c = commOf(p);
  if (!c) return '<div class="note b">세부예산 합계가 ' + won(total(p)) + '으로 위원회 결의 대상이 아닙니다(500만원 미만). 「예산집행 - 내부기안」으로 바로 집행합니다.</div>';
  if (isPassed(p)) return '<section class="sec-gr"><div class="row jb"><h2>행정위원회 사업결의 ' + resWord(p) + ' · ' + codeOf(p) + ' (2027.1.4.)</h2><div class="row">' + B('회의록 보기', 'min', p.id, 'o sm') + '</div></div><p>승인된 예산계획의 산출근거별로 구매요청 또는 입찰요청을 올립니다. 업체 선정은 구매요청(수의계약)이나 구매입찰위원회에서 정합니다.' + (revised(p) ? ' 회의에서 금액이 ' + won(total(p)) + ' → <b>' + won(total(p, true)) + '</b>으로 수정되었습니다. 사업계획서 예산을 내부기안으로 먼저 맞춥니다.' : '') + '</p><div class="row" style="margin-top:12px">' + B('구매·입찰 요청 안내', 'tab', '위원회 결의', 'p sm') + '</div></section>';
  if (c === 'adm' && S.sub[p.id]) return '<section class="sec-bl"><div class="row jb"><h2>행정위원회 2027-1(2027.1.4.) 상정 접수 · ' + codeOf(p) + '</h2>' + B('안건 보기', 'agenda', p.id, 'o sm') + '</div><p>기획평가팀이 접수했습니다. 결의 뒤 이 화면에서 산출근거별 구매요청·입찰요청을 열 수 있습니다.</p></section>';
  return '<section class="sec-am"><div class="row jb"><h2>위원회 결의 필요 · ' + CMN[c] + '</h2>' + B('결의 기준', 'rule', null, 'o sm') + '</div>' +
    '<p>재원 구분(<b>' + esc(p.fund) + '</b>)과 세부예산 합계(<b>' + won(total(p)) + '</b>, 500만원 이상)에 따라 ' + CMN[c] + ' 사업결의가 필요합니다. 자녀사업 단위로 결의하며, 결의 뒤 산출근거별로 구매요청 또는 입찰요청을 올립니다.</p>' +
    '<p style="font-size:12px;color:#92400e">근거: 행정위원회 규정 제3조 제14호(500만원 이상 재정 안건) · 구매업무 규정 제10조 제3항 · 제출 마감 2026.12.29.(화)</p>' +
    '<div class="row" style="margin-top:12px">' + B('사업결의 안건 작성 (AI 초안)', 'resol', p.id, 'p sm') + '</div></section>';
}
function vPlan() {
  if (S.pe) return planEdit(proj(S.pe.pid));
  const p = proj(S.pid), c = commOf(p);
  const tabs = ['개요', '상세계획', '계획/일정', '성과지표', '예산계획', '위원회 결의', '버전', '이력'];
  let h = topSection(p);
  h += '<div class="row jb"><button class="lk" data-a="nav" data-v="projects">' + ic('back', 16) + ' 사업 목록</button><div class="row">' + B(ic('print', 14) + ' 인쇄', 'noop', null, 'o sm') + '</div></div>';
  h += '<div class="card"><div class="row jb ac" style="gap:24px"><div style="flex:1;min-width:0"><div class="row" style="margin-bottom:12px">' + chip('[P] 계획', 'bl1', '#3b82f6') + tg(p.fund === '교비' ? '교비사업' : p.fund, 'bd') + commChip(p) + '</div><h2 style="font-size:20px;margin:0 0 4px">' + esc(p.name) + '</h2>' +
    '<div class="row" style="font-size:14px;color:var(--n600);gap:16px;margin-top:8px"><span>기획팀</span><span>' + period(p) + '</span><b style="font-weight:500;color:var(--n900)">' + ME.name + '</b><button class="ul" data-a="nav" data-v="projects">부모사업 보기</button><button class="ul" data-a="nav" data-v="inbox">내부공문 보기</button></div></div>' +
    '<div style="text-align:right"><div style="font-size:14px;color:var(--n500);margin-bottom:4px">총 예산</div><div style="font-size:20px;font-weight:700">' + won(total(p)) + '</div><button class="btn o sm" style="margin-top:8px" data-a="tab" data-v="예산계획">예산현황</button></div></div></div>';
  h += '<div class="tabs">' + tabs.map((t) => '<button class="tab' + (S.tab === t ? ' on' : '') + '" data-a="tab" data-v="' + t + '">' + t + (t === '위원회 결의' && c && !isPassed(p) ? '<span class="nwd"></span>' : '') + '</button>').join('') + '</div>';
  h += '<div class="card">' + planTab(p) + '</div>';
  return '<div class="sp6">' + h + '</div>';
}
function planTab(p) {
  const c = commOf(p);
  if (S.tab === '개요') return '<div class="g2"><div><h3 class="h3">기본 정보</h3>' + [['사업 코드', p.code], ['사업명', esc(p.name)], ['사업 연도', '2027'], ['재원 구분', esc(p.fund)], ['사업 기간', period(p)], ['담당 부서', '기획팀'], ['분류', esc(p.cls)], ['지출원인행위 구분', c ? '<span class="tag gd">원인행위 필수</span>' : '<span class="tag g">원인행위 없음</span>'], ['사업 대상', esc(p.target)], ['부모사업', esc(PARENT.name)]].map((k) => '<div class="kv"><span>' + k[0] + '</span><div>' + k[1] + '</div></div>').join('') + '</div>' +
    '<div><h3 class="h3">담당자 정보</h3><div class="kv"><span>주담당자</span><div>' + ME.name + '</div></div><div class="kv"><span>현재 단계</span><div><span class="tag gd">P</span></div></div><div class="kv"><span>상태</span><div><span class="tag g">계획 승인</span></div></div>' +
    '<h3 class="h3" style="margin-top:24px">위원회 결의</h3><div class="kv"><span>결의 위원회</span><div>' + (c ? CMN[c] : '대상 아님(500만원 미만)') + '</div></div><div class="kv"><span>결의 상태</span><div>' + commChip(p) + '</div></div></div></div>';
  if (S.tab === '상세계획') return '<div class="sp6">' + [['사업개요', p.purpose + '\n\n' + p.method], ['사업목적', p.purpose], ['추진방법', p.method]].map((x) => '<div><h3 class="h3">' + x[0] + '</h3><div class="wb">' + esc(x[1]) + '</div></div>').join('') + '</div>';
  if (S.tab === '계획/일정') {
    const st = c ? '<span class="t10 g">' + CMN[c] + '</span><span class="t10 am2">원인행위 필수</span>' + (isPassed(p) ? '<span class="t10 gr">' + resWord(p) + ' ' + codeOf(p) + '</span>' : '') : '';
    const grp = (k, lbl) => { const L = p.sched.filter((s) => s[0].indexOf(k) === 0); return L.length ? '<div class="box"><div class="bt">' + lbl + '</div>' + L.map((s) => '<div class="pli"><span class="d">[' + s[1] + ' ~ ' + s[2] + ']</span><span class="x">' + esc(s[3]) + '</span></div>').join('') + '</div>' : ''; };
    return '<h3 class="h3">추진 계획</h3><div class="sp2"><div class="box"><div class="bt">Plan (계획)</div><div class="pli"><span class="d">[2026-12-21 ~ 2027-01-04]</span><span class="x">' + esc(p.name) + (c ? ' 사업 승인' : '') + '</span>' + st + '</div></div>' + grp('Do', 'Do (실행)') + grp('Check', 'Check (평가)') + '</div>';
  }
  if (S.tab === '성과지표') return '<div class="tw"><table class="tb"><thead><tr><th>지표명 및 평가체계</th><th>사업 목표</th><th>단위</th></tr></thead><tbody><tr><td>예산 집행률<div class="s">중장기발전계획 · 재정 건전성 확보 지수</div></td><td>≥ 95</td><td>%</td></tr></tbody></table></div>';
  if (S.tab === '예산계획') return budgetTab(p);
  if (S.tab === '위원회 결의') return committeeTab(p);
  if (S.tab === '버전') return '<div class="tw"><table class="tb"><thead><tr><th>버전</th><th>내용</th><th>일시</th></tr></thead><tbody><tr><td>v1</td><td>계획 승인</td><td>2026. 12. 10.</td></tr>' + v2(p.id).log.map((l) => '<tr class="hi"><td>v' + l[0] + '</td><td>' + l[1] + '</td><td>2027. 1. 6.</td></tr>').join('') + (isPassed(p) && revised(p) && v2(p.id).n === 1 ? '<tr class="hi"><td>v2 (예정)</td><td>행정위원회 수정 가결 반영(기념품 단가) · 내부기안</td><td>-</td></tr>' : '') + '</tbody></table></div>';
  return '<div class="tw"><table class="tb"><thead><tr><th>일시</th><th>이력</th></tr></thead><tbody>' + (S.sub[p.id] ? '<tr><td>2026. 12. 22.</td><td>사업결의 안건 제출(' + (codeOf(p) || '') + ')</td></tr>' : '') + (isPassed(p) ? '<tr><td>2027. 1. 4.</td><td>행정위원회 ' + resWord(p) + ' · ' + codeOf(p) + '</td></tr>' : '') + '<tr><td>2026. 12. 10.</td><td>계획 승인</td></tr></tbody></table></div>';
}
function budgetTab(p) {
  const ap = isPassed(p);
  return '<div class="sp6">' + (v2(p.id).n > 1 ? '<div class="note b">사업계획서 v' + v2(p.id).n + ' 기준 합계 <b>' + won(effTot(p)) + '</b> · ' + items(p).filter((x) => v2(p.id).m[x.key]).map((x) => esc(x.name) + ' ' + calcS(pEff(p, x))).join(', ') + '</div>' : '') + '<div><h3 class="h3">지출 증빙 취합</h3><div class="box" style="padding:16px"><div class="row jb"><div><b style="font-size:14px">사업별 지출 증빙자료</b><div style="font-size:12px;color:var(--n500);margin-top:4px">자료실에 지출증빙으로 등록된 파일을 청구서 작성 시 선택해 함께 제출할 수 있습니다.</div></div><div class="row">' + B('지출증빙등록', 'noop', null, 'o sm') + B('예산집행 - 내부기안', 'noop', null, 'p sm') + '</div></div></div></div>' +
    '<div><h3 class="h3">예산 집행 현황</h3><div class="g3" style="margin-bottom:24px"><div class="kc"><small>확정 한도</small><b>' + man(total(p, ap)) + '원</b></div><div class="kc"><small>집행액</small><b>—</b></div><div class="kc dk"><small>잔액 / 집행률</small><b>' + man(total(p, ap)) + '원 · 0%</b></div></div>' +
    '<div class="tw"><table class="tb"><thead><tr><th>계정과목</th><th>예산신청내용</th><th>산출근거</th><th class="n">계획</th><th>집행 방법</th></tr></thead><tbody>' +
    p.rows.map((r) => '<tr><td><span class="tag g">' + esc(r.acc) + '</span></td><td>' + esc(r.desc) + '</td><td class="s">' + esc(r.calc) + '</td><td class="n" style="font-weight:500">' + man(rowAmt(r, ap)) + '</td><td>' + r.items.map((x) => { const g = guide(x, ap); return '<div style="margin:2px 0">' + t10(g.t, g.c) + ' <span class="s">' + esc(x.name) + '</span></div>'; }).join('') + '</td></tr>').join('') +
    '</tbody><tfoot><tr><td colspan="3">합계</td><td class="n">' + man(total(p, ap)) + '</td><td></td></tr></tfoot></table></div>' +
    '<p style="font-size:12px;color:var(--n500);margin:8px 0 0">집행 방법은 산출근거 품목마다 금액(부가세를 뺀 추정가격)과 구분으로 정합니다. 결의 뒤 「위원회 결의」 탭에서 요청서를 씁니다.</p></div></div>';
}
function guideTable(p, opt) {
  const ap = isPassed(p), open = ap && commOf(p) === 'adm';
  const L = items(p);
  return '<div class="tw"><table class="tb"><thead><tr><th>계정과목</th><th>품목</th><th>수량 × 단가</th><th class="n">승인 금액</th><th>집행 방법</th><th>근거</th><th></th></tr></thead><tbody>' +
    L.map((x) => { const g = guide(x, ap), q = reqOf(x.key), a = iAmt(x, ap);
      let act = '';
      if (g.m === 'buy' || g.m === 'bid') {
        if (q) act = '<button class="btn o sm" data-a="ropen" data-v="' + q.id + '">' + (q.status === 'draft' ? '이어 쓰기' : '보기') + '</button> ' + tg(QS[q.status][0], QS[q.status][1]);
        else act = '<button class="btn ' + (g.m === 'bid' ? 'bl' : 'p') + ' sm" data-a="rnew" data-v="' + x.key + '|' + (g.m === 'bid' ? 'bid' : 'buy') + '"' + (open ? '' : ' disabled title="사업 승인 뒤 열립니다"') + '>' + (g.m === 'bid' ? '입찰요청' : '구매요청') + '</button>' + (g.alt ? ' <button class="btn o sm" data-a="rnew" data-v="' + x.key + '|buy"' + (open ? '' : ' disabled') + '>구매요청(수의)</button>' : '');
      } else act = '<span class="s">' + (g.m === 'self' ? '부서 직접 구매' : '「예산집행 - 내부기안」') + '</span>';
      return '<tr><td><span class="tag g">' + esc(p.rows[x.ri].acc) + '</span></td><td style="min-width:160px"><b style="font-weight:500">' + esc(x.name) + '</b><div class="s">' + esc(x.kind) + (x.spec ? ' · ' + esc(x.spec) : '') + '</div></td><td class="s">' + num(x.qty) + esc(x.unit) + ' × ' + (ap && x.rev ? '<span class="old">' + num(x.price) + '</span> <span class="new">' + num(x.rev) + '</span>' : num(x.price)) + '원</td><td class="n">' + won(a) + '</td><td>' + t10(g.t, g.c) + '</td><td class="s" style="min-width:220px;max-width:320px">' + esc(g.why) + (g.alt ? '<br><span style="color:#6d28d9">또는 ' + esc(g.altWhy) + '</span>' : '') + '</td><td style="white-space:nowrap">' + act + '</td></tr>'; }).join('') +
    '</tbody></table></div>';
}
function committeeTab(p) {
  const c = commOf(p);
  if (!c) return '<div class="note b">세부예산 합계 ' + won(total(p)) + ' · 500만원 미만이라 위원회 결의 없이 내부기안으로 집행합니다.</div>' + '<div style="margin-top:16px">' + ruleCard() + '</div>';
  const st = [['안건 작성', !!S.sub[p.id]], ['위원회 상정', !!S.sub[p.id]], ['사업 승인', isPassed(p)], ['구매·입찰 요청', S.reqs.some((q) => q.pid === p.id)]];
  let h = '<div class="stp">' + st.map((s, i) => (i ? '<span class="ar">›</span>' : '') + '<span class="s ' + (s[1] ? 'dn' : (i === st.findIndex((x) => !x[1]) ? 'on' : '')) + '">' + (s[1] ? '✓ ' : (i + 1) + '. ') + s[0] + '</span>').join('') + '</div>';
  h += '<div class="g2" style="margin-top:20px"><div><h3 class="h3">결의 대상 판단</h3><div class="kv"><span>재원 구분</span><div>' + esc(p.fund) + ' → ' + CMN[c] + '</div></div><div class="kv"><span>세부예산 합계</span><div>' + won(total(p)) + ' (500만원 이상)</div></div><div class="kv"><span>결의 단위</span><div>자녀사업 · 사업결의</div></div><div class="kv"><span>안건</span><div>' + (S.sub[p.id] && c === 'adm' ? codeOf(p) + ' ' + B('안건 보기', 'agenda', p.id, 'o sm') : B('사업결의 안건 작성 (AI 초안)', 'resol', p.id, 'p sm')) + '</div></div></div>' +
    '<div><h3 class="h3">이 사업의 지난 결의</h3>' + (p.sim.length ? p.sim.map((s) => '<div class="kv"><span><span class="code">' + s[0] + '</span></span><div>' + esc(s[1]) + (s[2] ? ' · ' + won(s[2]) : '') + '</div></div>').join('') : '<div class="s" style="color:var(--n500)">없음</div>') + '</div></div>';
  h += '<div style="margin-top:24px"><h3 class="h3">산출근거별 구매·입찰 요청 안내' + (isPassed(p) ? '' : ' <span class="t10 am2">사업 승인 뒤 열립니다</span>') + '</h3>' + guideTable(p) + '</div>';
  if (S.sub[p.id] && c === 'adm') h += '<div style="margin-top:24px"><h3 class="h3">' + (isPassed(p) ? '회의록 발췌 (사업별 안건)' : '상정 안건 미리보기') + '</h3>' + excerpt(p) + '</div>';
  return h;
}

