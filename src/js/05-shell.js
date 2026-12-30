/* ---------------- 셸 ---------------- */
const MENU = [
  ['dash','대시보드','dash',null],
  ['pm','사업관리','folder',[['new','새 사업'],['projects','전체 사업'],['perf','사업성과'],['hand','담당자 인계 미리보기']]],
  ['ed','전자문서','doc',[['newdoc','새 문서'],['inbox','공문함'],['report','사업보고서'],['imp','중요 문서'],['recent','최근 활동']]],
  ['cm','위원회','gavel',[['c:new','안건 쓰기'],['c:adm','행정위원회'],['c:buy','구매요청'],['c:bid','구매입찰위원회'],['c:arc','회의록 보관함'],['c:admin','위원회 관리(관리자)'],['c:member','위원 화면'],['c:rules','규정 정비안']]],
  ['cal','나의 일정','cal',null]];
function curKey() {
  if (S.view === 'committee') return 'c:' + (S.role === 'staff' && S.ctab === 'tpl' ? 'new' : S.ctab);
  if (S.view === 'agenda') return S.role === 'admin' ? 'c:admin' : 'c:adm';
  if (S.view === 'req') { const q = S.reqs.find((r) => r.id === S.rid); return q && q.method === '입찰 의뢰' ? 'c:bid' : 'c:buy'; }
  if (S.view === 'plan' || S.view === 'resol') return 'projects';
  return S.view;
}
const ROLES = [['staff', '사업 담당자'], ['admin', '위원회 관리자'], ['member', '위원']];
function roleBar() { return '<div class="rb"><span>보는 사람</span>' + ROLES.map((r) => '<button class="' + (S.role === r[0] ? 'on' : '') + '" data-a="role" data-v="' + r[0] + '">' + r[1] + '</button>').join('') + '</div>'; }
function who() { if (S.role === 'admin') return S.ctab === 'bid' || S.ctab === 'buy' || (S.ctab === 'room' && S.rc === 'bid') ? ['구매팀 담당', '구매입찰위원회 서기'] : ['기획평가팀 담당', '행정위원회 관리자']; if (S.role === 'member') return ['위원02', '위원']; if (S.view === 'committee' && S.ctab === 'tpl') return [uOf().n, uOf().dept]; if (S.view === 'committee' && S.ctab === 'new' && S.nu !== 'me') return [nU().n, nU().dept]; return [ME.name, ME.grade]; }
function menuFor() {
  if (S.role === 'admin') return [['dash','대시보드','dash',null], ['cm','위원회','gavel',[['c:admin','행정위원회'],['c:bid','구매입찰위원회'],['c:room','회의실'],['c:buy','구매요청 현황'],['c:arc','회의록 보관함'],['c:tpl','작성 권한'],['c:rules','규정 정비안']]], ['cal','나의 일정','cal',null]];
  if (S.role === 'member') return [['dash','대시보드','dash',null], ['cm','위원회','gavel',[['c:member','내 회의'],['c:room','회의실(참석)'],['c:arc','회의록 보관함']]], ['cal','나의 일정','cal',null]];
  return MENU.map((g) => g[0] === 'cm' ? [g[0], g[1], g[2], g[3].filter((x) => x[0] !== 'c:admin' && x[0] !== 'c:member')] : g);
}
function shell(body) {
  const k = curKey(), grpOn = (g) => g[3] && g[3].some((s) => s[0] === k);
  const nBuy = S.phase === 'after' ? S.P.filter(isPassed).reduce((t, p) => t + items(p).filter((x) => /buy|bid/.test(guide(x, true).m) && !reqOf(p.id + '-' + x.ri + '-' + x.ii)).length, 0) : 0;
  const need = S.P.filter((p) => commOf(p) && !S.sub[p.id]).length;
  const side = menuFor().map((g) => { const on = grpOn(g) || k === g[0];
    let h = '<button class="si' + (on ? ' on' : '') + '" data-a="nav" data-v="' + (g[3] ? g[3][g[0] === 'pm' ? 1 : 0][0] : g[0]) + '"><span>' + ic(g[2]) + esc(g[1]) + '</span>' + (g[3] ? '<svg viewBox="0 0 24 24" style="width:14px;height:14px;stroke:currentColor;fill:none;stroke-width:2"><path d="' + (on ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg>' : '') + '</button>';
    if (g[3] && (on || g[0] === 'pm' || g[0] === 'cm')) h += '<div class="sg">' + g[3].map((s) => '<button class="ss' + (s[0] === k ? ' on' : '') + '" data-a="nav" data-v="' + s[0] + '"><i></i>' + esc(s[1]) + (s[0] === 'projects' && need ? '<span class="nw">' + need + '</span>' : '') + (s[0] === 'c:buy' && nBuy ? '<span class="nw">' + nBuy + '</span>' : '') + '</button>').join('') + '</div>';
    return h; }).join('');
  return '<header class="hd"><div class="logo"><span class="u">삼육대학교</span><span class="bar"></span><span class="ai"></span><b>AION</b><small>행정업무 시스템</small></div>' +
    roleBar() + '<div class="hr"><button class="ib" title="조직도">' + ic('org', 20) + '</button><button class="ib" title="알림">' + ic('bell', 20) + (S.role === 'member' && vMe() ? '<span class="bdg">1</span>' : '<span class="dotr"></span>') + '</button><div class="me"><span class="av"></span><div><b>' + who()[0] + '</b><small>' + who()[1] + '</small></div></div></div></header>' +
    '<aside class="sb"><nav class="sbn">' + side + '</nav><div class="sbf"><span class="av">' + who()[0][0] + '</span>' + who()[0] + '<small>로그아웃</small></div></aside>' +
    '<main class="' + (S.tour ? 'tr' : '') + '"><div class="pg">' + body + '</div><div class="ft2"><span>© 2026 삼육대학교 기획처. AION v1.1 · 위원회 메뉴 목업</span><span><a>사업 워크플로우</a>|<a>이용 안내</a>|<a><b>개인정보 처리 방침</b></a>|<a>문의하기</a></span></div></main>' +
    (S.tour ? tourPanel() : '') + '<div class="mock' + (S.tour ? ' tl' : '') + '">' + (S.tour ? '' : '<button data-a="tour">▶ 실행 단계 따라가기</button>') + '<b>목업 시점</b><button data-a="phase" data-v="before" class="' + (S.phase === 'before' ? 'on' : '') + '">결의 전</button><button data-a="phase" data-v="after" class="' + (S.phase === 'after' ? 'on' : '') + '">결의 후(2027.1.4. 가결)</button><button data-a="reset">처음부터</button></div>' +
    (S.toast ? '<div class="toast">' + esc(S.toast) + '</div>' : '') + modal();
}
function modal() {
  const m = S.modal; if (!m) return '';
  let title = '', body = '';
  if (m.t === 'min') { const p = proj(m.pid); title = (isPassed(p) ? '회의록 발췌 · ' : '안건 미리보기 · ') + codeOf(p); body = excerpt(p); }
  if (m.t === 'arc') { const a = arcAll().find((x) => x.key === m.key); title = m.i === 'all' ? m.key + ' 행정위원회 회의록' : a.items[m.i].t; body = arcModal(m); }
  if (m.t === 'sup') { title = '보완 요청 보내기'; body = supModal(); }
  if (m.t === 'mail') { title = '회의 공고 메일'; body = mailModal(); }
  if (m.t === 'dist') { title = '그룹웨어 메일'; body = distModal(); }
  if (m.t === 'rsvp') { title = '참석 응답'; body = rsvpModal(m); }
  if (m.t === 'df') { title = '산식이 사업계획서와 다릅니다'; body = difModal(); }
  if (m.t === 'pedoc') { title = '그룹웨어 공문'; body = peDocModal(); }
  if (m.t === 'gwp') { title = '사업계획서'; body = (m.back && m.back !== 'arc' ? '<div style="margin-bottom:10px">' + B('‹ 공문으로 돌아가기', 'gwback', null, 'o sm') + '</div>' : '') + planRead(proj(m.pid)); }
  if (m.t === 'gwdoc') { title = '그룹웨어에서 보이는 모습'; body = gwDocModal(); }
  if (m.t === 'rule') { title = '위원회 결의 기준'; body = ruleCard(); }
  return '<div class="mdl" data-a="mclose"><div class="mdb' + (/dist|gwdoc|pedoc/.test(m.t) ? ' wide' : '') + '" data-stop="1"><div class="mdh"><h3>' + esc(title) + '</h3><button class="btn o sm" data-a="mclose">닫기</button></div><div class="mdc">' + body + '</div></div></div>';
}
function ruleCard() {
  return '<div class="tw"><table class="tb"><thead><tr><th>재원</th><th>세부예산 합계</th><th>결의</th><th>근거</th></tr></thead><tbody>' +
    '<tr><td>교비</td><td>500만원 이상</td><td>' + tg('행정위원회 사업결의', 'bl1') + '</td><td class="s">행정위원회 규정 제3조 제14호 · 구매업무 규정 제10조 제3항</td></tr>' +
    '<tr><td>대학혁신지원사업비 등 국고</td><td>500만원 이상</td><td>' + tg('대학혁신운영위원회', 'vi') + '</td><td class="s">사업별 운영위원회 규정(확인 필요)</td></tr>' +
    '<tr><td>모든 재원</td><td>500만원 미만</td><td>' + tg('결의 없음 · 내부기안', 'g') + '</td><td class="s">구매업무 규정 제10조 제3항</td></tr></tbody></table></div>' +
    '<p class="s" style="font-size:13px;color:var(--n500);margin:12px 0 0">결의는 자녀사업 단위로 받습니다. 업체 선정(비교견적)과 입찰은 행정위원회에서 결의하지 않고, 사업 승인 뒤 구매요청 또는 구매입찰위원회로 진행합니다.</p>';
}

