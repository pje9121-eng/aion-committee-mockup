/* ---------------- 회의록 보관함 · 대시보드 ---------------- */
const ARC = {{ARCHIVE}}.map(([y, n, d, it]) => ({y, n, d, key:y + '-' + n, items:it.map((x, i) => ({code:'행정' + String(y).slice(2) + '-' + pad(n) + '-' + (x[4] || pad(i + 1)), t:x[0], k:x[1], dp:x[2], a:x[3]}))}));
const AKIND = ['사업·구매', '인사', '출장', '시설 사용', '위원회·조직', '규정', '회의록 승인'];
const KMAP = {'사업승인':'사업·구매', '조교인사':'인사', '교원출장':'출장', '시설사용':'시설 사용', '회의록':'회의록 승인', '보직':'인사', '조직·TFT':'위원회·조직', '위원회':'위원회·조직', '재정':'사업·구매'};
function AR0() { return {q:'', y:0, k:'', open:'', n:40, c:'adm'}; }
const arcNew = () => S.phase === 'after' && S.ad >= 8 ? [{y:2027, n:1, d:'2027-01-04', key:'2027-1', nw:true, items:agList().map((a, i) => ({code:minNo(i), t:a.title, k:KMAP[a.kind] || a.kind, dp:a.dept, a:a.amt || 0, i}))}] : [];
const arcAll = () => arcNew().concat(ARC).filter((m) => S.role === 'admin' || !S.hid[m.key]);
const aDate = (m) => { const d = S.dt[m.key] || m.d; if (!d) return '회의일 확인 중'; const p = d.split('-').map(Number); return p[0] + '.' + p[1] + '.' + p[2] + '.(' + '일월화수목금토'[new Date(p[0], p[1] - 1, p[2]).getDay()] + ')'; };
const aLock = () => false;
const aRow = (m, i) => { const x = m.items[i], pk = S.pson && S.ps && S.ps[m.key + '/' + i]; return '<button class="arow' + (S.pson ? ' pk' + (pk ? ' on' : '') : '') + '"' + (S.pson ? ' aria-pressed="' + !!pk + '"' : '') + ' data-a="aview" data-v="' + m.key + '|' + i + '"><span class="code">' + x.code + '</span><span class="at">' + esc(x.t) + '</span><span class="amt2">' + (aLock(x) ? '제목만 공개' : [x.k, x.dp, x.a ? won(x.a) : ''].filter(Boolean).map(esc).join(' · ')) + '</span></button>'; };
function arcList() {
  const f = S.ar, w = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean), M = arcAll().filter((m) => !f.y || m.y === f.y);
  if (w.length || f.k) {
    const R = []; M.forEach((m) => m.items.forEach((x, i) => { if ((!f.k || x.k === f.k) && w.every((s) => (x.t + ' ' + x.code + ' ' + (aLock(x) ? '' : x.dp)).toLowerCase().indexOf(s) >= 0)) R.push([m, i]); }));
    let last = '';
    return '<p class="arn">안건 ' + R.length.toLocaleString() + '건</p>' + (R.length ? R.slice(0, f.n).map(([m, i]) => { const hd = m.key !== last ? '<div class="arh">' + m.key + ' 행정위원회 <span>' + aDate(m) + '</span></div>' : ''; last = m.key; return hd + aRow(m, i); }).join('') : '<div class="note a">찾는 안건이 없습니다. 낱말을 줄이거나 학년도를 전체로 바꿔 보세요.</div>') + (R.length > f.n ? '<div style="margin-top:14px">' + B('더 보기', 'amore', null, 'o') + '</div>' : '');
  }
  const op = f.open || (M[0] || {}).key;
  return '<p class="arn">회의 ' + M.length + '회 · 안건 ' + M.reduce((t, m) => t + m.items.length, 0).toLocaleString() + '건</p>' + M.map((m) => { const on = m.key === op; return '<div class="arm' + (on ? ' on' : '') + '"><button class="arb" aria-expanded="' + on + '" data-a="aopen" data-v="' + m.key + '"><b>' + m.key + ' 행정위원회</b><span>' + aDate(m) + '</span><span>안건 ' + m.items.length + '건</span>' + (m.nw ? tg('새 회의록', 'gr') : '') + (S.hid[m.key] ? tg('비공개', 'am') : '') + '<i>' + (on ? '접기' : '펼치기') + '</i></button>' + (on ? '<div class="ari">' + '<div class="row" style="padding:10px 0">' + (m.nw ? B('회의록 전체 보기', 'aview', m.key + '|all', 'o sm') : '') + B(m.nw ? '회의록 전체 PDF' : '결의 목록 PDF', 'pdf', 'all|' + m.key, 'o sm') + '</div>' + m.items.map((x, i) => aRow(m, i)).join('') + '</div>' : '') + '</div>'; }).join('');
}
function arcFind() {
  const f = S.ar;
  return '<label class="fl" for="arq" style="margin-top:0">안건 이름, 부서, 결의번호로 찾기</label><input id="arq" class="ta" type="search" data-arq="1" value="' + esc(f.q) + '" placeholder="예: 복사기, 학술정보원, 행정26-19" autocomplete="off"><div class="row" style="gap:6px;margin:12px 0">' +
    [0, ...(arcNew().length ? [2027] : []), 2026, 2025, 2024, 2023].map((y) => '<button class="btn sm ' + (f.y === y ? 'bl' : 'o') + '" aria-pressed="' + (f.y === y) + '" data-a="ay" data-v="' + y + '">' + (y ? y + '학년도' : '전체') + '</button>').join('') +
    '<select class="sel" id="ark" aria-label="안건 종류" data-ark="1"><option value="">모든 종류</option>' + AKIND.map((k) => '<option' + (f.k === k ? ' selected' : '') + '>' + k + '</option>').join('') + '</select></div>' + psBar() + '<div id="arl">' + arcList() + '</div>';
}
function cArc() {
  const f = S.ar, box = (s) => '<div class="card" style="border-radius:0 0 8px 8px">' + s + '</div>';
  const sw = '<div class="row" style="gap:6px;margin-bottom:16px">' + [['adm', '행정위원회'], ['bid', '구매입찰위원회']].concat(S.role === 'admin' ? [['mng', '보관함 관리']] : []).map((x) => B(x[1], 'ac', x[0], f.c === x[0] ? 'p sm' : 'o sm')).join('') + '</div>';
  if (f.c === 'bid') { const done = S.lv.bid.st === 'end'; return box(sw + (done ? '<div class="row jb"><span><b>2027-1 구매입찰위원회</b> 2027.1.18.(월)</span>' + B('회의록 전체 PDF', 'pdf', 'bid|all', 'o sm') + '</div>' + rAgs('bid').map((a, i) => '<div class="arow" style="cursor:default"><span class="code">' + a.no + '</span><span class="at">' + esc(a.t) + '</span><span class="amt2">' + S.lv.bid.res[i] + ' ' + B('PDF', 'pdf', 'bid|' + i, 'o sm') + '</span></div>').join('') : '<div class="note a">구매입찰위원회 회의록은 아직 모으지 않았습니다. 첫 회의가 끝나면 여기에 쌓입니다. 이전 입찰 안건은 행정위원회 회의록에서 「입찰」로 찾을 수 있습니다.</div>')); }
  if (f.c === 'mng' && S.role === 'admin') return box(sw + arcMng());
  return box(sw + arcFind());
}
function arcMng() {
  const A2 = arcNew().concat(ARC), nod = A2.filter((m) => !m.d && !S.dt[m.key]), hid = A2.filter((m) => S.hid[m.key]).length, M = A2.filter((m) => m.y === (S.ar.my || A2[0].y));
  const stat = (n, t) => '<div class="ars"><b>' + n + '</b><span>' + t + '</span></div>';
  return '<div class="arg">' + stat(A2.length + '회', '보관한 회의') + stat(A2.reduce((t, m) => t + m.items.length, 0).toLocaleString() + '건', '보관한 안건') + stat(nod.length + '회', '회의일을 확인할 회의') + stat(hid + '회', '비공개로 둔 회의') + '</div>' +
    '<div class="note b" style="margin:20px 0">결의 통보를 마치면 회의록이 보관함에 자동으로 올라갑니다. 따로 올리지 않아도 됩니다.' + (arcNew().length ? ' 2027-1 회의록이 올라왔습니다.' : '') + '</div>' +
    '<div class="note b" style="margin-bottom:20px">교원 해외 출장과 조교 인사를 포함한 모든 결의는 교직원 누구나 봅니다. 담당 부서는 제안하는 권한만 따로 있습니다.</div>' +
    '<div class="row jb" style="margin:24px 0 10px"><h3 class="h3" style="margin:0">회의별 관리</h3><div class="row" style="gap:6px">' + [...new Set(A2.map((m) => m.y))].map((y) => B(y + '학년도', 'amy', y, M[0].y === y ? 'bl sm' : 'o sm')).join('') + '</div></div><div class="tw"><table class="tb"><thead><tr><th>회의</th><th>회의일</th><th>안건</th><th>원문</th><th>공개</th></tr></thead><tbody>' +
    M.map((m) => '<tr><td><b>' + m.key + '</b></td><td>' + (m.d || S.dt[m.key] ? aDate(m) : '<input class="ta" type="date" style="width:160px" aria-label="' + m.key + ' 회의일" data-adt="' + m.key + '">') + '</td><td>' + m.items.length + '건</td><td class="s">' + (m.nw ? '전자서명본' : m.y === 2026 ? '규정시스템 연결' : '합본 PDF') + '</td><td>' + B(S.hid[m.key] ? '비공개 · 공개하기' : '공개 중 · 숨기기', 'ahid', m.key, S.hid[m.key] ? 'ws sm' : 'o sm') + '</td></tr>').join('') + '</tbody></table></div>' +
    '<h3 class="h3" style="margin-top:24px">아직 목록으로 만들지 않은 자료</h3><div class="tw"><table class="tb"><thead><tr><th>학년도</th><th>지금 형태</th><th>할 일</th></tr></thead><tbody><tr><td>2016~2022</td><td>학년도별 합본 PDF</td><td>안건별로 나누고 제목·결의번호 붙이기</td></tr><tr><td>2013~2015</td><td>압축 파일</td><td>압축을 풀어 회의록만 고르기</td></tr></tbody></table></div>';
}
function arcModal(m0) {
  const m = arcAll().find((x) => x.key === m0.key); if (!m) return '';
  if (m0.i === 'all') return '<div class="row" style="margin-bottom:12px">' + B('회의록 전체 PDF', 'pdf', 'all|' + m0.key, 'bl') + '</div><div class="soft">' + bookHtml(true) + '</div>';
  const x = m.items[m0.i], lock = aLock(x), kv = (a, b) => '<div class="kv"><span>' + a + '</span><div>' + b + '</div></div>';
  const ap = m.nw && agList()[x.i] && agList()[x.i].pid;
  return '<div class="row" style="margin-bottom:10px">' + B('이 결의 PDF', 'pdf', 'one|' + m0.key + '|' + m0.i, 'bl') + (ap ? B('사업계획서 보기', 'gwp', ap, 'o') : '') + '</div>' + kv('결의번호', '<span class="code">' + x.code + '</span>') + kv('회의', m.key + ' 행정위원회 · ' + aDate(m)) + (lock ? '<div class="note a" style="margin-top:12px">' + x.k + ' 안건은 제목만 공개합니다. 내용이 필요하면 제안부서나 기획평가팀에 문의하세요.</div>' :
    kv('종류', x.k) + (x.dp ? kv('부서', esc(x.dp)) : '') + (x.a ? kv('금액', won(x.a)) : '') + (m.nw ? '<div class="soft" style="margin-top:12px"><div class="paper"><div class="ph">2027-1 행정위원회 회의록(2027.1.4.)</div>' + agDocOf(agList()[x.i], x.i, true) + '</div></div>' :
      '<div class="row" style="margin-top:14px">' + (m.y === 2026 ? '<a class="btn bl" target="_blank" rel="noopener" href="https://law.syu.ac.kr/minutes/' + m.key + '">회의록 원문 열기 (교내망)</a>' : '<span class="note b">원문은 합본 PDF에 있습니다. 실제 시스템에서는 해당 쪽이 여기서 열립니다.</span>') + '</div>'));
}
function vDash() {
  const R = arcAll().slice(0, 5), mine = [], staff = S.role === 'staff', bid = S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft').length;
  arcAll().forEach((m) => m.items.forEach((x, i) => { if (mine.length < 5 && /기획/.test(x.dp)) mine.push([m, i]); }));
  const need = S.P.filter((p) => commOf(p) && !S.sub[p.id]).length, sup = S.fixreq.filter((f) => f.st === 'sent').length;
  const todo = staff ? [[need + '건', '위원회 결의가 필요한 사업', 'projects'], [S.fixreq.filter((f) => f.st === 'sent' && f.dept === ME.dept).length + '건', '받은 보완 요청', 'projects'], [S.reqs.filter((q) => q.status !== 'draft').length + '건', '진행 중인 구매·입찰요청', 'c:buy']]
    : S.role === 'admin' ? [[agList().length + '건', '이번 회의에 접수된 안건', 'c:admin'], [sup + '건', '답을 기다리는 보완 요청', 'c:admin'], [ARC.filter((m) => !m.d && !S.dt[m.key]).length + '회', '회의일을 확인할 회의록', 'c:arc']]
    : [[agList().length + '건', '행정위원회 안건', 'c:member'], [bid + '건', '구매입찰위원회 안건', 'c:member'], [arcNew().length && !S.mok ? '1건' : '0건', '확인할 회의록', 'c:member']];
  const card = (t, more, b) => '<div class="card"><div class="row jb" style="margin-bottom:8px"><h2 style="font-size:17px;margin:0">' + t + '</h2>' + more + '</div>' + b + '</div>';
  return '<div class="sp6"><div><div class="row jb"><h1 style="font-size:22px;margin:0">대시보드</h1>' + (staff ? B('안건 쓰기', 'nav', 'c:new', 'bl') : '') + '</div></div><div class="g3">' + todo.map((t) => '<button class="card dtd" data-a="nav" data-v="' + t[2] + '"><b>' + t[0] + '</b><span>' + t[1] + '</span></button>').join('') + '</div>' +
    '<div class="' + (staff ? 'g2' : '') + '">' + card('최근 회의록', B('보관함 전체 보기', 'nav', 'c:arc', 'o sm'), R.map((m) => { const x = m.items.filter((y) => y.k !== '회의록 승인'); return '<button class="drow" data-a="agot" data-v="' + m.key + '"><b>' + m.key + '</b><span class="at">' + esc((x[0] || {t:''}).t) + '</span><span class="amt2">' + (x.length > 1 ? '외 ' + (x.length - 1) + '건 · ' : '') + aDate(m) + (m.nw ? ' ' + tg('새 회의록', 'gr') : '') + '</span></button>'; }).join('')) +
    (staff ? card('기획처 최근 결의', B('더 찾기', 'agoq', '기획', 'o sm'), mine.map(([m, i]) => '<button class="drow" data-a="aview" data-v="' + m.key + '|' + i + '"><b>' + m.key + '</b><span class="at">' + esc(m.items[i].t) + '</span><span class="amt2">' + (m.items[i].a ? won(m.items[i].a) : m.items[i].k) + '</span></button>').join('')) : '') + '</div></div>';
}
(() => {
  TOUR.push({r:'staff', who:'교직원 누구나', t:'회의록 보관함에서 이전 결의 찾기', d:'대시보드의 「최근 회의록」에서 회의를 누르거나 「보관함 전체 보기」를 누르세요. 안건 이름, 부서, 결의번호로 찾고, 안건을 누르면 내용이 열립니다.',
    ok:() => S.modal && S.modal.t === 'arc', go:() => go({view:'dash'}), make:() => {}, tgt:() => S.view === 'dash' ? '[data-a="agot"]' : S.ctab === 'arc' && S.view === 'committee' ? '[data-a="aview"]' : '[data-a="none"]'});
  TOUR.push({r:'admin', who:'위원회 관리자', t:'회의록 보관함 관리', d:'회의가 끝난 회의록은 자동으로 올라옵니다. 「보관함 관리」에서 안건 종류별 공개 범위와 회의별 공개 여부를 정합니다.',
    ok:() => S.view === 'committee' && S.ctab === 'arc' && S.ar.c === 'mng', go:() => go({view:'committee', ctab:'arc'}), make:() => {}, tgt:'[data-a="ac"][data-v="mng"]'});
})();

