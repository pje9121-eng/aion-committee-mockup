/* ---------------- 회의실(공고·Zoom·진행·표결·회의록) ---------------- */
const RO = {adm:MEM.map((m) => m.replace(/\(.*\)/, '')), bid:['재무처장(위원장)', '구매팀장(서기)', '사무처장', '위원02', '연구처장', '기획평가팀장']};
const RN0 = {adm:'2027-1 행정위원회', bid:'2027-1 구매입찰위원회'};
const RDT = {adm:'2027.1.4.(월) 15:00', bid:'2027.1.18.(월) 14:00'};
const ZID = {adm:'812 3456 7890', bid:'845 2210 3391'};
const ABR = ['해외 출장', '학회 참석', '수업'];
function LV0() { return {wt:0, vask:null, st:'pre', notice:false, share:false, cur:0, vote:null, votes:{}, res:{}, fixed:{}, op:[], joined:{}, nudge:false, sec:0}; }
const lv = () => S.lv[S.rc];
const offs = (c) => c === 'adm' ? S.absent : ['연구처장'];
const clk = (s) => { const t = 14 * 3600 + 58 * 60 + s; return pad(Math.floor(t / 3600)) + ':' + pad(Math.floor(t % 3600 / 60)); };
const rAgs = (c) => c === 'adm'
  ? agList().map((a, i) => ({no:agNo(i), t:a.title, doc:() => agDocOf(a, i, false), dept:a.pid ? ME.dept : (a.dept || '제안부서')}))
  : S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft').map((q, i) => ({no:'안건-' + pad(i + 1), t:proj(q.pid).name + ' 입찰', doc:() => bidDoc(q, i, false), dept:ME.dept}));
const rchip = (t, k) => '<span class="chip ' + (k || '') + '">' + t + '</span>';
function cRoom() {
  const c = S.rc, L = lv(), AG = rAgs(c), adm = S.role === 'admin', ME2 = '위원02', N = RO[c].length, off = offs(c);
  let h = '<div class="row jb" style="margin-bottom:12px"><div class="rb">' + [['adm', '행정위원회'], ['bid', '구매입찰위원회']].map((t) => '<button class="' + (c === t[0] ? 'on' : '') + '" data-a="rc" data-v="' + t[0] + '">' + t[1] + ' 회의실</button>').join('') + '</div><div style="font-size:12px;color:var(--n500)">' + RN0[c] + ' · ' + RDT[c] + ' · 온라인 Zoom(AION 안에서 바로 입장)</div></div>';
  if (!AG.length) return h + '<div class="note a">구매입찰위원회에 올라온 안건이 없습니다. 입찰요청이 구매팀에 접수되면 안건이 됩니다. ' + B('예시 안건 받기', 'bdemo', null, 'o sm') + '</div>';
  if (L.st === 'pre') return h + roomPre(c, L, AG, adm, N, off);
  const J = Object.keys(L.joined), q = J.length > N / 2, vi = adm ? L.cur : (S.lw == null ? L.cur : Math.min(S.lw, AG.length - 1)), a = AG[vi];
  h += '<div class="rtop"><b>' + RN0[c] + '</b><span class="lv">' + (L.st === 'end' ? '■ 종료' : '● 진행 중 ' + pad(Math.floor(L.sec / 60)) + ':' + pad(L.sec % 60)) + '</span><span>REC 녹화</span><span>재적 ' + N + ' · 출석 ' + J.length + ' · 의사정족수(과반 ' + (Math.floor(N / 2) + 1) + ') ' + (q ? '충족' : '미달') + '</span><span>진행 안건 ' + (L.cur + 1) + ' / ' + AG.length + '</span><span class="sp">' +
    (adm && L.st === 'live' ? B(L.share ? '화면 공유 중지' : '회의 링크·화면 공유', 'lshare', null, 'o sm') + B('회의 종료 · 회의록 작성', 'lend', null, 'bl sm') : '') + '</span></div>';
  const st = (i) => L.res[i] ? rchip(L.res[i], 'g') : i === L.cur && L.st === 'live' ? '<b>● 진행 중</b>' : i < L.cur ? '지남' : '대기';
  const fx = (i) => L.fixed[i] ? ' ' + rchip(L.fixed[i] === 'done' ? '수정본 도착' : '수정 요청', L.fixed[i] === 'done' ? 'g' : 'y') : '';
  const nop = (i) => L.op.filter((o) => o.i === i).length;
  h += '<div class="room"><div class="rl">' + AG.map((g, i) => '<button class="' + (i === L.cur ? 'on' : i === vi ? 'vw' : '') + '" data-a="lsel" data-v="' + i + '"><b>' + g.no + '</b> ' + esc(g.t) + '<span class="s">' + st(i) + fx(i) + (nop(i) ? ' · 의견 ' + nop(i) : '') + '</span></button>').join('') + '</div>';
  let ctr = '';
  if (adm && L.st === 'live') {
    ctr += '<div class="card" style="padding:10px 12px;margin-bottom:8px"><div class="row" style="gap:6px;flex-wrap:wrap">' + B('◀ 이전', 'lprev', null, 'o sm', L.cur === 0) + '<b style="font-size:13px">' + a.no + ' ' + esc(a.t) + '</b>' + B('다음 안건 ▶', 'lnext', null, 'bl sm', L.cur === AG.length - 1) + '<span style="flex:1"></span>' +
      (L.vote === L.cur ? B('표결 마감' + (vNo(c, L.cur).length ? ' (미투표 ' + vNo(c, L.cur).length + '명)' : ''), 'lvclose', null, 'bl sm') : B('표결 시작', 'lvote', null, 'o sm')) + '<select data-lres="' + L.cur + '"><option value="">결과 선택</option>' + ['원안 가결', '수정 가결', '보류', '부결'].map((r) => '<option' + (L.res[L.cur] === r ? ' selected' : '') + '>' + r + '</option>').join('') + '</select>' + B('수정 요청', 'lfx', null, 'o sm') + '</div>' +
      '</div>';
  }
  if (!adm && L.st === 'live') ctr += vi !== L.cur ? '<div class="ban">지금 진행 중: <b>' + AG[L.cur].no + ' ' + esc(AG[L.cur].t) + '</b><span style="flex:1"></span>' + B('진행 중 안건으로', 'lfollow', null, 'bl sm') + '</div>' : '<div class="ban" style="background:#EEF2FF">관리자가 넘기는 안건을 따라 보고 있습니다. 다른 안건은 왼쪽 목록에서 열어 볼 수 있습니다.</div>';
  ctr += '<div class="rdoc"><div class="paper">' + a.doc() + '</div></div>';
  const tiles = J.slice(0, 8).map((m, k) => '<div class="' + (k === 0 ? 'sp' : '') + '"><i>' + esc(m[0]) + '</i><span>' + esc(m) + '</span></div>').join('') + (J.length > 8 ? '<div><i>+' + (J.length - 8) + '</i></div>' : '');
  let rr = '<div class="zm"><div class="row jb" style="margin-bottom:6px"><span>Zoom · 회의 ID ' + ZID[c] + '</span><span>' + (L.share ? '▣ 안건 화면 공유 중' : '') + '</span></div><div class="zg">' + (tiles || '<div><span>입장한 사람이 없습니다</span></div>') + '</div><div class="zc"><span>🎤 음소거</span><span>📷 비디오</span><span>🖥 공유</span><span>⏺ 녹화</span></div></div>';
  if (adm) {
    const wait = RO[c].filter((m) => !L.joined[m] && off.indexOf(m) < 0), V = L.votes[L.cur] || {}, n = (k) => Object.values(V).filter((x) => x === k).length, O = L.op.filter((o) => o.i === L.cur);
    rr += '<div class="rp"><h5>출석 (Zoom 입장 자동 확인)</h5><div>입장 ' + J.length + '명</div>' + J.map((m) => rchip(esc(m) + ' ' + L.joined[m], 'g')).join('') +
      '<div style="margin:8px 0 2px">미입장 ' + wait.length + '명 ' + (wait.length && L.st === 'live' ? B('입장 알림 보내기', 'lnudge', null, 'o sm') : '') + '</div>' + wait.map((m) => rchip(esc(m), 'y')).join('') +
      '<div style="margin:8px 0 2px">불참 통보 ' + off.length + '명</div>' + off.map((m, k) => rchip(esc(m) + ' · ' + ABR[k % 3], 'r')).join('') + '</div>' +
      '<div class="rp"><h5>표결 · ' + a.no + (L.vote === L.cur ? ' ' + rchip('진행 중', 'y') : '') + '</h5>' + vBox(L, J, a) + '</div>' +
      '<div class="rp"><h5>위원 의견 · ' + a.no + '</h5>' + (O.length ? O.map((o) => '<div style="margin-bottom:6px"><b>' + esc(o.who) + '</b> ' + esc(o.t) + '</div>').join('') : '<span style="color:var(--n500)">아직 없습니다.</span>') + '</div>';
  } else {
    const me = L.joined[ME2], my = (L.votes[L.cur] || {})[ME2], open = L.vote === L.cur && L.st === 'live';
    rr += '<div class="rp">' + (L.st !== 'live' ? '회의가 끝났습니다.' : me ? rchip('입장 ' + me + ' · 출석 자동 체크', 'g') : B('Zoom 회의 입장', 'ljoin', null, 'bl') + '<div style="font-size:12px;color:var(--n500);margin-top:4px">입장하면 출석이 자동으로 체크됩니다.</div>') + '</div>' +
      '<div class="rp"><h5>표결 · ' + AG[L.cur].no + '</h5>' + (open && me && vi === L.cur ? '<div class="vb">' + ['찬성', '반대', '기권'].map((k) => '<button class="' + (my === k ? 'on' : '') + '" data-a="lv" data-v="' + k + '">' + k + '</button>').join('') + '</div><div style="font-size:12px;color:var(--n500);margin-top:6px">마감 전까지 바꿀 수 있습니다.</div>'
        : open && !me ? '입장해야 투표할 수 있습니다.' : open ? '진행 중 안건 화면에서 투표합니다. ' + B('진행 중 안건으로', 'lfollow', null, 'o sm') : my ? '내 투표: <b>' + my + '</b>' : '관리자가 표결을 시작하면 여기에서 찬성·반대·기권을 누릅니다.') + '</div>' +
      '<div class="rp"><h5>의견 전달 · ' + a.no + '</h5><textarea data-lx="lop" rows="3" style="width:100%" placeholder="이 안건에 대한 의견(비우면 예시 문장)">' + esc(S.lop || '') + '</textarea>' + B('의견 전달', 'lops', null, 'o sm', !me || L.st !== 'live') + L.op.filter((o) => o.i === vi && o.who === ME2).map((o) => '<div style="margin-top:6px;font-size:12px">보냄: ' + esc(o.t) + '</div>').join('') + '</div>';
  }
  h += '<div>' + ctr + '</div><div class="rr' + (adm && L.vote != null ? ' von' : '') + '">' + rr + '</div></div>';
  if (L.st === 'end') h += roomEnd(c, L, AG, adm);
  return h;
}
function roomPre(c, L, AG, adm, N, off) {
  const info = '<table class="tb"><tbody>' + [['회의', RN0[c]], ['일시', RDT[c]], ['방식', '온라인 Zoom(AION 회의실에 내장, 설치 없이 입장)'], ['Zoom 회의 ID', ZID[c] + ' · 암호는 메일에만 표시'], ['안건', AG.length + '건 (안건집 첨부)'], ['대상', '위원 ' + N + '명']].map((r) => '<tr><th style="width:120px">' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('') + '</tbody></table>';
  if (adm) {
    const ok = RO[c].filter((m, k) => off.indexOf(m) < 0 && k % 4 !== 3), no = RO[c].filter((m) => off.indexOf(m) < 0 && ok.indexOf(m) < 0);
    return '<div class="card"><div class="row jb"><h3 class="h3" style="margin:0">' + (c === 'adm' ? '회의 준비' : '회의 공고') + '</h3>' + (L.notice ? rchip(c === 'adm' ? '2026-20 회의록과 함께 공고함 · 위원 ' + N + '명' : '메일로 공고함 · 위원 ' + N + '명', 'g') : '') + '</div><div style="margin-top:10px">' + info + '</div><div class="row" style="margin-top:12px">' + (L.notice ? '' : B('회의 공고 메일 쓰기', 'lnot', null, 'bl')) + B('회의 열기 (Zoom 시작)', 'lopen', null, L.notice ? 'bl' : 'o', !L.notice) + '</div></div>' +
      (L.notice ? '<div class="card rsum" style="margin-top:12px"><h3 class="h3">참석 응답</h3><div>참석 ' + ok.length + '명</div>' + ok.map((m) => rchip(esc(m), 'g')).join('') + '<div style="margin:10px 0 2px">불참 통보 ' + off.length + '명</div>' + off.map((m, k) => rchip(esc(m) + ' · ' + ABR[k % 3], 'r')).join('') + '<div style="margin:10px 0 2px">무응답 ' + no.length + '명 ' + B('응답 요청 메일 다시 보내기', 'lnudge', null, 'o sm') + '</div>' + no.map((m) => rchip(esc(m))).join('') + '</div>' : '');
  }
  if (!L.notice) return '<div class="card">아직 회의 공고가 오지 않았습니다. 관리자가 공고를 보내면 여기에 일시·Zoom 입장·안건집이 보입니다.<div class="row" style="margin-top:10px">' + B('예시: 공고를 받은 상태로 보기', 'ldemo', null, 'bl sm') + '</div></div>';
  const at = S.att[c];
  return '<div class="card"><h3 class="h3">메일로 받은 회의 공고</h3>' + mailHtml(c) + '<div class="row" style="margin-top:12px">출석 응답: ' + ['참석', '불참'].map((k) => B(k, 'att', c + '|' + k, at === k ? 'bl sm' : 'o sm')).join('') + '</div><div class="row" style="margin-top:12px">' + B('Zoom 회의 입장', 'ljoin', null, 'o', true) + '<span style="font-size:12px;color:var(--n500)">관리자가 회의를 열면 켜집니다.</span>' + B('예시: 회의가 시작된 상태로 보기', 'ldemo', null, 'bl sm') + '</div></div>';
}
function roomEnd(c, L, AG, adm) {
  let h = '<div class="card" style="margin-top:14px"><h3 class="h3">' + (adm && c === 'adm' ? '회의록 자동 작성 (안건 → 회의록)' : '회의 결과') + '</h3><div class="tw"><table class="tb"><thead><tr><th>번호</th><th>안건</th><th>결과</th><th>표결(찬/반/기)</th><th>미투표</th><th>수정 요청</th></tr></thead><tbody>' +
    AG.map((g, i) => { const V = L.votes[i] || {}, n = (k) => Object.values(V).filter((x) => x === k).length; return '<tr><td>' + (c === 'adm' ? minNo(i) : g.no) + '</td><td>' + esc(g.t) + '</td><td>' + L.res[i] + '</td><td>' + (L.votes[i] ? n('찬성') + ' / ' + n('반대') + ' / ' + n('기권') : '이의 없음') + '</td><td>' + (L.votes[i] ? vNo(c, i).map(esc).join(', ') || '없음' : '-') + '</td><td>' + ({sent:'보냄', done:'수정본 도착'}[L.fixed[i]] || '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
  if (adm && c === 'adm') h += '<div class="tw" style="margin-top:10px"><table class="tb"><thead><tr><th>자리</th><th>안건</th><th>회의록</th></tr></thead><tbody>' + [['머리말', '2027-1 행정위원회 안건(2027.1.4.)', '2027-1 행정위원회 회의록(2027.1.4.)'], ['참석자', '위원 전체', '불참·미입장 위원 이름에 취소선 (Zoom 출석 기록 그대로)'], ['안건 번호', '안건-02.', '행정27-01-02.'], ['안건 머리', '{사업명} (제안: {부서})', '{사업명} — (제안: …)를 뺌'], ['본문', '다음과 같이 …을 제안함', '다음과 같이 …을 승인함 (보류·부결이면 보류함·부결함)'], ['수정 가결', '원문', '회의에서 고친 금액·내용을 취소선과 파란 글씨로 반영'], ['끝', '—', '끝기도, 의장·서기 서명 (모두싸인 임시저장)']].map((r) => '<tr><td>' + r.join('</td><td>') + '</td></tr>').join('') + '</tbody></table></div><div class="row" style="margin-top:10px">' + B('회의록 단계(서명·통보)로 이동', 'lmin', null, 'bl sm') + '</div><div class="soft" style="margin-top:10px">' + bookHtml(true) + '</div>';
  else if (c === 'bid') h += '<div class="note" style="margin-top:10px">입찰 승인·낙찰 승인 결과는 구매팀 칸반과 사업 담당자의 입찰요청에 바로 반영됩니다.</div>';
  return h + '</div>';
}
setInterval(() => {
  if (!S || !S.lv) return; let ch = false;
  ['adm', 'bid'].forEach((c) => {
    const L = S.lv[c]; if (L.st !== 'live') return; L.sec++; ch = true;
    const self = S.role !== 'member', wait = RO[c].filter((m) => !L.joined[m] && offs(c).indexOf(m) < 0 && (self || m !== '위원02'));
    const late = L.nudge ? [] : wait.slice(-2);
    wait.filter((m) => late.indexOf(m) < 0).slice(0, 3).forEach((m) => { L.joined[m] = clk(L.sec); });
    if (L.vote != null) { const V = L.votes[L.vote] = L.votes[L.vote] || {}; if (S.role === 'member' && !V['위원02'] && L.vask !== L.vote && L.joined['위원02'] && ++L.wt > 7) L.vask = L.vote;
      Object.keys(L.joined).filter((m, k) => !V[m] && (self || m !== '위원02') && (L.vask === L.vote ? L.sec % 2 === 0 : k % 7 !== 3)).slice(0, 4).forEach((m) => { const k = RO[c].indexOf(m); V[m] = k % 11 === 5 ? '기권' : k % 13 === 7 ? '반대' : '찬성'; }); }
  });
  if (ch && !S.modal && S.view === 'committee' && S.ctab === 'room') { const e = document.activeElement; if (!e || ['TEXTAREA', 'SELECT', 'INPUT'].indexOf(e.tagName) < 0) render(); }
}, 1000);
(() => {
  const ia = TOUR.findIndex((t) => t.r === 'admin' && /회의 진행/.test(t.t));
  TOUR.splice(ia < 0 ? TOUR.length : ia, 0, {r:'admin', who:'위원회 관리자', t:'회의실: 공고 → Zoom 회의 열기 → 진행·표결 → 회의록',
    d:'「회의실(진행)」에서 회의 공고를 보내고 회의를 여세요. 위원이 Zoom에 들어오면 출석이 자동으로 체크됩니다. 가운데 안건을 넘기며 표결·결과·수정 요청을 하고, 「회의 종료 · 회의록 작성」을 누르면 결과대로 회의록이 만들어집니다.',
    ok:() => S.lv.adm.st === 'end', go:() => go({view:'committee', ctab:'room', rc:'adm'}), make:() => { S.rc = 'adm'; S.lv.adm.notice = true; A.lend(); },
    tgt:() => { const L = S.lv.adm; return S.rc !== 'adm' ? '[data-a="rc"][data-v="adm"]' : !L.notice ? '[data-a="lnot"]' : L.st === 'pre' ? '[data-a="lopen"]' : '[data-a="lend"]'; }});
  const im = TOUR.findIndex((t) => t.r === 'member' && /회의록 확인/.test(t.t));
  TOUR.splice(im < 0 ? TOUR.length : im, 0, {r:'member', who:'위원(위원02)', t:'회의실: Zoom 입장 → 안건 보기 → 투표·의견',
    d:'「회의실(참석)」에서 공고를 보고 회의가 열리면 「Zoom 회의 입장」을 누르세요. 가운데는 관리자가 넘기는 안건이 따라오고, 왼쪽 목록으로 다른 안건도 볼 수 있습니다. 진행 중 안건에 찬성·반대·기권을 누르고 의견을 보냅니다. (예시 버튼으로 공고·회의 시작 시점을 만들 수 있습니다)',
    ok:() => Object.values(S.lv.adm.votes).some((V) => V['위원02']), go:() => go({view:'committee', ctab:'room', rc:'adm'}),
    make:() => { const L = S.lv.adm; L.notice = true; L.st = 'live'; L.joined['위원02'] = '14:58'; (L.votes[0] = L.votes[0] || {})['위원02'] = '찬성'; },
    tgt:() => { const L = S.lv.adm; return S.rc !== 'adm' ? '[data-a="rc"][data-v="adm"]' : L.st !== 'live' ? '[data-a="ldemo"]' : !L.joined['위원02'] ? '[data-a="ljoin"]' : '[data-a="lv"][data-v="찬성"]'; }});
})();

