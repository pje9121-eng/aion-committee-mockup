/* ---------------- 위원회 ---------------- */
function vCommittee() {
  if (S.role === 'admin') { if (S.ctab === 'adm') S.ctab = 'admin'; if (S.ctab === 'admin' && S.adt === 'bid') { S.ctab = 'bid'; S.adt = 'adm'; } }
  const myN = myAgs().length;
  const tabs = [['new', '안건 쓰기'], ['adm', '행정위원회', myN], ['tpl', S.role === 'admin' ? '작성 권한' : '담당 부서 안건'], ['buy', '구매요청', S.reqs.filter((q) => q.method !== '입찰 의뢰').length], ['bid', '구매입찰위원회', S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft').length], ['admin', '행정위원회'], ['member', '위원 화면'], ['room', '회의실'], ['arc', '회의록 보관함'], ['rules', '규정 정비안']].filter((t) => ({staff:['new','adm','tpl','buy','bid','arc','rules'], admin:['admin','bid','room','buy','arc','tpl','rules'], member:['member','room','arc']})[S.role].indexOf(t[0]) >= 0);
  let h = (S.role === 'staff' && S.ctab === 'tpl' ? '<div class="bc"><button class="lk" style="padding:0;font-size:12px" data-a="ctab" data-v="new">' + ic('back', 14) + '안건 쓰기</button></div>' : '') + '<h1 style="font-size:22px;margin:0">' + (tabs.find((t) => t[0] === S.ctab) || ['', '위원회'])[1] + '</h1>';
  h += '<div class="cmb"><div class="cmt"><div class="tabs" style="padding-top:8px;padding-left:8px;border-radius:8px 8px 0 0">' + tabs.map((t) => '<button class="tab' + (S.ctab === t[0] ? ' on' : '') + '" data-a="ctab" data-v="' + t[0] + '">' + t[1] + (t[2] ? '<span class="cnt">' + t[2] + '</span>' : '') + '</button>').join('') + '</div></div>';
  const body = {new:cNew, adm:cAdm, buy:cBuy, bid:S.role === 'admin' ? cBidAdmin : cBid, admin:cAdmin, member:cMember, room:cRoom, tpl:cTpl, arc:cArc, rules:cRules}[S.ctab]();
  return '<div class="sp6">' + h + body + '</div></div>';
}
const tierBox = () => '<details class="tier" style="margin-top:16px"' + (S.phase === 'after' ? '' : ' open') + '><summary>금액별 집행 방법</summary>' + tierTable() + '</details>';
function tierTable() {
  return '<div class="tw"><table class="tb"><thead><tr><th>금액</th><th>집행</th><th>업체 선정</th><th>근거</th></tr></thead><tbody>' +
    [['50만원 미만(소모품)', t10('부서 자체구매', 'g'), '부서 직접', '구매업무 규정 제9조 제1항 제2호'],
     ['50만원 이상 100만원 미만', t10('구매요청', 'am2'), '본견적 1 + 비교견적 2', '구매업무 규정 제8조 제1항 제1호'],
     ['100만원 이상, 추정가격 2천만원 이하', t10('구매요청', 'am2'), '수의계약 · 본견적 1 + 비교견적 2', '국계령 제26조 제1항 제5호 가목 2) · 구매업무 규정 제8조 제1항 제2호'],
     ['2천만원 초과 1억원 이하 · 소기업·소상공인 / 여성·장애인·사회적기업 / 학술연구 등 특수 용역', t10('구매요청', 'am2'), '수의계약 · 본견적 1 + 비교견적 2 + 확인서', '국계령 제26조 제1항 제5호 가목 3)·4)·5)'],
     ['5천만원 이하 · 청년창업기업', t10('구매요청', 'am2'), '수의계약 · 확인서', '국계령 제26조 제1항 제5호 가목 7)'],
     ['그 밖에 2천만원 초과', t10('입찰요청', 'vi'), '예정가격 조사(본견적 1 + 비교견적 2) → 구매입찰위원회 입찰 승인 → 낙찰 승인', '구매업무 규정 제9조 제3항 제1호'],
     ['공사 1억원 미만 / 1억원 이상', t10('구매요청', 'am2') + ' / ' + t10('입찰요청', 'vi'), '5천만원 이상은 견적공고', '구매업무 규정 제5조 제2항 · 제8조 제1항 제5호 · 제9조 제3항 제2호']].map((r) => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td class="s">' + r[2] + '</td><td class="s">' + r[3] + '</td></tr>').join('') + '</tbody></table></div>' +
    '<p style="font-size:12px;color:var(--n500);margin:8px 0 0">국계령 제26조 제1항 제5호 가목(시행 2026.12.10. 기준). 식비·다과·자문료·회의비 등 구매 대상이 아닌 항목은 「예산집행 - 내부기안」으로 집행합니다.</p>';
}
function cAdm() {
  const L = agList(), sub = S.atab;
  let h = fixBan() + '<div class="card"><div class="row jb"><div><h3 style="margin:0;font-size:17px">2027-1 행정위원회</h3><div style="font-size:13px;color:var(--n500);margin-top:4px">2027.1.4.(월) 15:00 · 온라인(줌) · 제출 마감 2026.12.29.(화) · 안건 ' + L.length + '건</div></div><div class="row">' + tg(S.phase === 'after' ? '회의 종료 · 서명 완료' : '안건 접수 중', S.phase === 'after' ? 'gr' : 'bl1') + '</div></div>' +
    '<div class="row" style="margin-top:12px;gap:6px">' + ['사업승인', '시설사용', '조교인사', '교원출장', '조직·TFT', '규정', '재정'].map((k) => t10(k, 'g')).join('') + '</div></div>';
  h += '<div class="tabs" style="margin-top:16px">' + [['list', '안건 목록'], ['book', '안건집 미리보기'], ['min', '회의록 미리보기']].map((t) => '<button class="tab' + (sub === t[0] ? ' on' : '') + '" data-a="atab" data-v="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
  if (sub === 'list') {
    h += '<div class="card" style="border-radius:0 0 8px 8px"><div class="tw"><table class="tb"><thead><tr><th>번호</th><th>안건</th><th>제안</th><th>성격</th><th class="n">금액</th><th>상태</th></tr></thead><tbody>' +
      L.map((a, i) => { const mine = !!a.pid, p = mine ? proj(a.pid) : null;
        return '<tr class="' + (mine ? 'cl hi' : '') + '"' + (mine ? ' data-a="agenda" data-v="' + a.pid + '"' : '') + '><td><b>' + (S.phase === 'after' ? minNo(i) : agNo(i)) + '</b></td><td>' + esc(a.title) + (mine || a.nd ? ' ' + t10('내 부서', 'bl1') : '') + (a.major ? ' ' + t10('학과 안건 우선', 'gr') : '') + '</td><td class="s">' + esc(upDept(a)) + '</td><td>' + t10(a.kind, 'g') + '</td><td class="n">' + (a.amt ? won(a.amt) : '') + '</td><td>' + (S.phase === 'after' ? tg(mine ? resWord(p) : '가결', 'gr') : tg('확정', 'gr')) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
      (S.P.filter((p) => commOf(p) === 'adm' && !S.sub[p.id]).length ? '<div class="note a" style="margin-top:12px">아직 제출하지 않은 기획팀 사업: ' + S.P.filter((p) => commOf(p) === 'adm' && !S.sub[p.id]).map((p) => esc(p.name)).join(', ') + '. 제출하면 규칙에 따라 제자리에 들어갑니다.</div>' : '') + '</div>';
  } else if (sub === 'book') {
    h += '<div class="card" style="border-radius:0 0 8px 8px"><div class="row jb" style="margin-bottom:12px"><span style="font-size:13px;color:var(--n500)">실제 안건집 서식</span><label class="row" style="font-size:13px"><input type="checkbox" data-a="memo"' + (S.memo ? ' checked' : '') + '> 지난 학년도 메모 보기</label></div><div class="soft">' + bookHtml(false) + '</div></div>';
  } else {
    h += '<div class="card" style="border-radius:0 0 8px 8px">' + (S.phase === 'after' ? '' : '<div class="note a" style="margin-bottom:12px">회의 전이라 미리 보는 모습입니다.</div>') + (S.phase === 'after' ? '<div style="margin-bottom:12px">' + B('회의록 전체 PDF', 'pdf', 'all|2027-1', 'o sm') + '</div>' : '') +
      '<div class="soft">' + bookHtml(true) + '</div></div>';
  }
  return h;
}
function vAgenda() {
  const p = proj(S.pid), i = agIdx(p.id), min = isPassed(p);
  let h = '<div class="bc"><button class="lk" style="padding:0;font-size:12px" data-a="ctab" data-v="adm">' + ic('back', 14) + '행정위원회</button> › <b>' + (min ? minNo(i) : agNo(i)) + '</b></div>';
  h += '<div class="card"><div class="row jb ac"><div><div class="row" style="margin-bottom:8px">' + tg('사업승인', 'bl1') + tg('기획처 기획팀', 'g') + (min ? tg(resWord(p), 'gr') : tg('확정 · 회의 대기', 'bl1')) + '</div><h2 style="font-size:20px;margin:0">' + esc(p.name) + '</h2><div class="row" style="font-size:13px;color:var(--n500);margin-top:6px;gap:12px"><span>2027-1 행정위원회 · 2027.1.4.</span><button class="ul" data-a="plan" data-v="' + p.id + '">사업계획서 보기</button></div></div><div style="text-align:right"><div style="font-size:13px;color:var(--n500)">' + (min ? '승인 금액' : '신청 금액') + '</div><div style="font-size:20px;font-weight:700">' + won(total(p, min)) + '</div></div></div></div>';
  h += '<div class="card" style="margin-top:24px"><h3 class="h3">결의 후 구매 집행 안내 <span style="font-weight:400;color:var(--n500)">· 승인된 예산계획 산출근거 기준</span></h3>' + (min ? '' : '') + guideTable(p) + '</div>';
  h += '<div style="margin-top:24px"><div class="card"><b style="font-size:14px">' + (min ? '회의록 (사업별 발췌)' : '안건 본문') + '</b><div class="soft" style="padding:12px;margin-top:12px"><div class="paper"><div class="ph">2027-1 행정위원회 ' + (min ? '회의록' : '안건') + '(2027.1.4.)</div>' + resDoc(p, i, min) + '</div></div></div></div>';
  return h;
}
function cBuyRows() {
  const out = [];
  S.P.concat(ndPs()).filter(isPassed).forEach((p) => items(p).forEach((x) => { const g = guide(x, true); if (g.m !== 'buy' && !(g.m === 'bid')) return; out.push({p, x, g, q:reqOf(x.key)}); }));
  return out;
}
function cBuy() {
  if (S.phase !== 'after') return '<div class="card" style="border-radius:0 0 8px 8px"><div class="note a">사업이 승인되면 구매할 품목이 여기에 올라옵니다.</div>' + tierBox() + '</div>';
  const R = cBuyRows(), st = (r) => r.q ? r.q.status : 'ready';
  const GF = {'전체':() => true, '요청 전':(k) => k === 'ready' || k === 'draft' || k === 'fix', '요청함':(k) => /sent|got|bidok|open|bidres|order/.test(k), '완료':(k) => k === 'end'};
  const L = R.filter((r) => GF[S.bf](st(r)));
  return '<div class="card" style="border-radius:0 0 8px 8px"><div class="row jb" style="margin-bottom:16px"><div class="ftab">' + Object.keys(GF).map((k) => '<button class="' + (S.bf === k ? 'on' : '') + '" data-a="bf" data-v="' + k + '">' + k + ' ' + R.filter((r) => GF[k](st(r))).length + '</button>').join('') + '</div><span style="font-size:13px;color:var(--n500)">결의된 구매 품목 ' + R.length + '건 · ' + won(R.reduce((t, r) => t + iAmt(r.x, true), 0)) + '</span></div>' +
    '<div class="tw"><table class="tb"><thead><tr><th>품목</th><th>근거 결의</th><th class="n">승인 금액</th><th>필요 시기</th><th>집행</th><th>상태</th><th></th></tr></thead><tbody>' +
    L.map((r) => '<tr><td><b style="font-weight:500">' + esc(r.x.name) + '</b><div class="s">' + esc(r.x.kind) + ' · ' + num(r.x.qty) + esc(r.x.unit) + '×' + num(r.x.rev || r.x.price) + '원' + (r.x.spec ? ' · ' + esc(r.x.spec) : '') + '</div></td><td><span class="code">' + codeOf(r.p) + '</span><div class="s">' + esc(r.p.name) + '</div></td><td class="n">' + won(iAmt(r.x, true)) + '</td><td class="s">' + esc(r.x.need) + '</td><td>' + t10(r.g.t, r.g.c) + '</td><td>' + (r.q ? tg(QS[r.q.status][0], QS[r.q.status][1]) : tg('작성 전', 'am')) + '</td><td>' + (r.q ? B(r.q.status === 'draft' ? '이어 쓰기' : '보기', 'ropen', r.q.id, 'o sm') : B(r.g.m === 'bid' ? '입찰요청' : '구매요청', 'rnew', r.x.key + '|' + r.g.m, r.g.m === 'bid' ? 'bl sm' : 'p sm')) + '</td></tr>').join('') +
    (L.length ? '' : '<tr><td colspan="7" style="text-align:center;color:var(--n400);padding:24px">해당하는 품목이 없습니다.</td></tr>') + '</tbody></table></div>' +
    tierBox() + '</div>';
}
function cBid() {
  const L = S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft'), sub = S.btab;
  let h = '<div class="card" style="border-radius:0 0 8px 8px"><div class="row jb"><div><h3 style="margin:0;font-size:17px">2027-1 구매입찰위원회</h3><div style="font-size:13px;color:var(--n500);margin-top:4px">2027.1.18.(월) 예정</div></div>' + tg('안건 ' + (L.length + bXs().length) + '건', 'vi') + '</div>' +
    '<div class="tabs" style="margin-top:16px">' + [['ok', '입찰 승인'], ['res', '입찰 결과']].map((t) => '<button class="tab' + (sub === t[0] ? ' on' : '') + '" data-a="btab" data-v="' + t[0] + '">' + t[1] + '</button>').join('') + '</div><div style="padding-top:16px">';
  const X = bX(sub === 'res', L.length); if (!L.length && !X) h += '<div class="note a">입찰 안건이 없습니다. ' + (S.phase === 'after' ? '「구매요청」에서 입찰요청을 보내면 올라옵니다.' : '사업 승인 뒤 입찰요청을 보내면 올라옵니다.') + '</div>';
  else h += '<div class="soft">' + L.map((q, i) => { const res = sub === 'res'; if (res && !bNd(q, true)) return '<div class="note a" style="margin-bottom:12px">「' + esc(proj(q.pid).name) + '」: 개찰이 끝나면 구매팀이 입찰 결과 안건을 씁니다.</div>'; return '<div class="paper"><div class="ph">2027-1 구매입찰위원회 안건(2027.1.18.)</div>' + bDoc(q, i, res) + '<div class="pno">- ' + (i + 1) + ' -</div></div>'; }).join('') + X + '</div>';
  return h + '</div></div>';
}
function cRules() {
  const T = (title, link, rows) => '<div class="card b"><div class="row jb"><h3 style="margin:0;font-size:16px">' + title + '</h3><span style="font-size:12px;color:var(--n500)">' + link + '</span></div><div class="tw" style="margin-top:12px"><table class="tb cmp"><thead><tr><th style="width:28%">현행</th><th style="width:40%">개정안</th><th>사유</th></tr></thead><tbody>' + rows.map((r) => '<tr><td class="s" style="vertical-align:top">' + r[0] + '</td><td style="vertical-align:top">' + r[1] + '</td><td class="s" style="vertical-align:top">' + r[2] + '</td></tr>').join('') + '</tbody></table></div></div>';
  return '<div class="sp6"><div class="card" style="border-radius:0 0 8px 8px"><div class="note b">초안입니다. 조문 번호·문구는 기획처 규정 담당과 확정해야 합니다. 현행 조문은 law.syu.ac.kr에서 2026.12.17. 조회한 내용입니다(행정위원회 규정 개정 2026.5.4., 구매업무 규정 개정 2023.9.4.).</div></div>' +
    T('1. 행정위원회 규정', 'law.syu.ac.kr/r/61', [
      ['(신설)', '<span class="new">안건은 AION에서 작성하여 제출하며, 파일로는 접수하지 않는다.</span>', '작성 창구 통일'],
      ['제3조 제2호 학교시설 및 장비구입에 관한 사항', '학교시설 및 장비구입 <span class="new">사업의 승인</span>에 관한 사항<span class="new">(업체 선정과 계약은 제외한다)</span>', '계약결의 → 사업결의로 전환'],
      ['제3조 제12호 의례적인 결의사항(출장, 병가, 휴가, 장소대여, 처·실장 전결사항 등)', '의례적인 결의사항(<span class="new">교직원 출장, 조교 인사,</span> 병가, 휴가, <span class="new">시설·장소 사용,</span> 처·실장 전결사항 등)', '행정위원회 안건 범위를 조문에 명시'],
      ['제3조 제14호 500만원 이상의 재정 안건에 관한 사항', '<span class="new">총액</span> 500만원 이상의 재정이 수반되는 <span class="new">사업(세부사업 단위)의 승인</span>에 관한 사항', '결의 단위를 세부사업으로 확정'],
      ['(신설)', '<span class="new">제3조 제2항</span> 입찰의 승인과 입찰 결과(낙찰자 결정)의 승인은 「구매입찰위원회 규정」에 따른 구매입찰위원회에서 심의·의결한다.', '입찰 안건 이관'],
      ['(신설)', '<span class="new">제3조의2(사업승인의 효력)</span> ① 사업승인을 받은 사업은 승인된 예산계획의 산출근거 범위에서 「구매업무 규정」에 따라 구매요청 또는 입찰요청을 하며, 별도의 행정위원회 결의를 받지 아니한다. ② 승인된 금액을 넘거나 사업의 목적·내용이 바뀌면 수정결의를 받는다.', '결의 뒤 구매요청만으로 집행하는 근거'],
      ['제6조 서기는 회의록을 작성하고 이를 총장에게 보고한다.', '… 보고한다. <span class="new">회의록은 전자문서로 작성하고 전자서명으로 확정할 수 있으며, 결의 내용은 해당 사업계획에 연계하여 관리한다.</span>', '모두싸인 전자서명·전자시스템의 결의 연계'],
      ['(신설)', '<span class="new">회의 소집은 일시·장소·안건을 적어 전자우편으로 통지한다.</span>', '회의 공고를 메일로 보내는 근거(현행 소집 조항 확인 필요)'],
      ['(신설)', '<span class="new">조교 인사와 교원 해외 출장은 교수지원팀, 시설 사용은 총무인사팀, 보직 임명·위원회 구성·규정 개정은 기획처가 모아서 상정한다.</span>', '담당 부서 안건의 작성 부서 지정'],
      ['제7조 제2항 제6호 기자재, 장비 및 공사 등 1000만원 미만 재정 안건', '1000만원 미만 <span class="new">사업의 승인</span>에 관한 사항 <span class="new">(소행정위원회 운영 여부 확인 필요)</span>', '사업결의와 표현 통일']]) +
    T('2. 구매업무 규정', 'law.syu.ac.kr/r/144', [
      ['제7조 제1항 … 조사가격조서를 작성하고 이를 행정위원회 안건의 증빙자료로 제출한다.', '… 조사가격조서를 작성하고 이를 <span class="new">구매요청 또는 입찰요청의</span> 증빙자료로 제출한다.', '사업결의에는 업체·견적이 없음'],
      ['제8조 제1항 제2호 100만원～2,000만원 미만: 2개 이상의 복수견적', '100만원 이상, <span class="new">추정가격 2,000만원 이하</span>: 2개 이상의 복수견적', '국계령 제26조 제1항 제5호 가목 2)는 「2천만원 이하」 — 경계값 일치'],
      ['제8조 제1항 제3호 2,000만원～1억원 미만의 수의계약: 2개 이상의 복수견적과 증빙 첨부', '<span class="new">추정가격 2,000만원 초과 1억원 이하로서 국계령 제26조 제1항 제5호 가목 3)부터 5)까지(소기업·소상공인, 학술연구 등, 여성·장애인·사회적기업)에 해당하는</span> 수의계약: 2개 이상의 복수견적과 증빙 첨부', '국계령은 「1억원 이하」, 규정은 「1억원 미만」'],
      ['제8조 제1항 각 호(단일견적, 2개 이상 복수견적)', '50만원 이상 구매요청과 입찰요청에는 <span class="new">본견적 1부와 비교견적 2부</span>를 첨부한다. 입찰요청의 견적은 예정가격 산정 근거로 쓴다.', '견적 부수 통일'],
      ['(신설)', '<span class="new">제8조 제3항</span> 제1항의 금액은 부가가치세를 제외한 추정가격으로 판단한다.', '현행은 「예정가격에 부가세 포함」만 있어 기준이 모호(국계령 추정가격 조문 확인 필요)'],
      ['제9조 제3항 제1호 추정가격이 2,000만원 이상의 물품구매 또는 용역계약의 경우', '추정가격이 2,000만원을 <span class="new">초과하는</span> 물품구매 또는 용역계약<span class="new">(제20조에 따른 수의계약은 제외한다)</span>', '경계값 일치, 제한 수의계약 예외 명시'],
      ['제10조 제3항 … 구매가격이 500만원 이상일 경우 반드시 행정위원회의 결의를 거쳐 …', '… 500만원 이상인 <span class="new">사업은 행정위원회의 사업승인을 받은 뒤 승인된 산출근거 범위에서</span> 구매요청 또는 입찰요청을 한다.', '건별 구매 결의 → 사업 단위 승인'],
      ['제11조 제5항 500만원 이상의 사업과 물품의 구매는 행정위원회 회의록 … 첨부', '… 행정위원회 <span class="new">사업승인 회의록(발췌)을 첨부하며, AION 결의 연계로 갈음할 수 있다.</span>', '구매요청 공문에 회의록·사업계획서 링크 자동 첨부'],
      ['제12조 제1항 … 행정위원회 또는 관련 사업 위원회의 승인을 득한 후 내부공문을 작성하여 의뢰', '… <span class="new">사업승인</span>을 받은 뒤 <span class="new">입찰요청(내부공문)</span>을 작성하여 의뢰하고, <span class="new">구매팀은 구매입찰위원회에 입찰 승인을 상정한다.</span>', '입찰 절차를 구매입찰위원회로 연결'],
      ['제18조 제1항·제8항 입찰위원회', '<span class="new">구매입찰위원회</span> / <span class="new">제9항(신설)</span> 낙찰자 결정 결과는 구매입찰위원회의 승인을 받는다.', '명칭 통일, 입찰 결과 승인 명시']]) +
    '<div class="card b"><h3 style="margin:0 0 12px;font-size:16px">3. 구매입찰위원회 운영 기준(정비안 골자)</h3>' + ['제1조(목적) 물품·용역·공사의 입찰과 낙찰을 공정하게 심의하기 위해 구매입찰위원회를 둔다.', '제2조(구성) 재무처장(위원장), 구매팀장(서기), 사무처장, 기획처장, 연구처장, 기획평가팀장, 초청(해당 부서장 혹은 팀장), 입찰담당자. — 행정26-19-13 결의 구성', '제3조(기능) 1. 입찰 승인(입찰방법·참가자격·예정가격) 2. 입찰 결과(낙찰자) 승인 3. 낙찰금액 초과 재승인(구매업무 규정 제18조 제8항) 4. 유찰에 따른 수의계약 승인', '제4조(운영) 재적 과반수 출석, 출석 과반수 찬성. 이해관계 위원은 회피.', '제5조(회의록) 서기(구매팀장)가 작성하고 전자서명으로 확정하며, AION 사업계획에 연계한다.'].map((x) => '<div class="ck"><span>' + x + '</span></div>').join('') + '</div>' +
    '<div class="card b"><h3 style="margin:0 0 12px;font-size:16px">확인이 필요한 점</h3>' + [['2천만원 경계', '국계령은 「2천만원 이하」 수의계약, 구매업무 규정은 「2,000만원 이상」 입찰. 정확히 2천만원(추정가격)일 때 결과가 다릅니다.'], ['부가세', '구매업무 규정 제8조는 예정가격에 부가세 포함을 요구하고, 국계령 금액 기준은 추정가격입니다. 판단 기준을 한 줄로 정해야 합니다.'], ['다과·식비', '구매 대상인지(구매팀 중앙구매) 내부기안 집행인지 기준이 없습니다. 목업은 내부기안으로 두었습니다.'], ['소행정위원회', '규정 제7조에 남아 있습니다. 실제 운영하는지 확인해 개정 범위를 정합니다.'], ['국고 재원', '대학혁신지원사업비 등은 대학혁신운영위원회로 보냈습니다. 각 사업단 규정과 맞는지 확인이 필요합니다.']].map((x) => '<div class="ck"><span class="t10 am2">확인</span><b>' + x[0] + '</b><span style="color:var(--n600)">' + x[1] + '</span></div>').join('') + '</div></div>';
}

