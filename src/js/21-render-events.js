/* ---------------- 렌더·이벤트 ---------------- */
const VIEWS = {dash:vDash, projects:vProjects, plan:vPlan, resol:vResol, committee:vCommittee, agenda:vAgenda, req:vReq};
let tt = null;
function render() {
  nSave();
  const y = window.scrollY, v = VIEWS[S.view] || vStub;
  tourEval();
  document.getElementById('app').innerHTML = shell(vBan() + (S.view === 'projects' ? fixBan() : '') + v());
  if (S._top) { window.scrollTo(0, 0); S._top = false; } else window.scrollTo(0, y);
  tourMark(); gMark();
  if (S.toast) { clearTimeout(tt); tt = setTimeout(() => { S.toast = ''; render(); }, 2400); }
}
const go = (o) => { Object.assign(S, o, {_top:true, modal:null}); };
function newReq(key, kind) {
  const [pid] = key.split('-'), p = proj(pid);
  const same = items(p).filter((x) => { const g = guide(x, true); return x.kind === items(p).find((y) => y.key === key).kind && (kind === 'bid' ? x.key === key : g.m === 'buy') && !reqOf(x.key); });
  const q = {id:S.seq++, pid, keys:(kind === 'bid' ? [key] : [...new Set([key].concat(same.map((x) => x.key)))]), status:'draft', method:kind === 'bid' ? '입찰 의뢰' : '수의계약', basis:'', why:'', bidHow:'', bidCond:'', reason:p.name + ' 추진에 필요함. ' + p.purpose, need:'', place:'', insp:ME.name + '(기획팀)', quotes:[], sel:null, files:[]};
  if (kind === 'buy') { const est = Math.round(same.reduce((t, x) => t + iAmt(x, true), 0) / 1.1); if (est <= 20000000) q.basis = 's2000'; }
  S.reqs.push(q); return q.id;
}
const A = {
  nav: (v) => { if (v.indexOf('c:') === 0) go({view:'committee', ctab:v.slice(2), nc:null}); else go({view:v}); },
  plan: (v) => go({view:'plan', pid:v, tab:'개요'}),
  planb: (v) => go({view:'plan', pid:v, tab:'예산계획'}),
  tab: (v) => { S.tab = v; S.modal = null; },
  resol: (v) => go({view:'resol', pid:v}),
  aipick: (v) => { S.ai[v] = {pick:true}; S.toast = 'AI 초안을 안건에 넣었습니다. 근거 안건 코드를 확인하세요.'; },
  submit: (v) => { S.sub[v] = true; S.ai[v] = {pick:true}; const p = proj(v); S.toast = commOf(p) === 'adm' ? '공문으로 제출했습니다. 그룹웨어 임시저장함에서 결재를 올립니다. (' + codeOf(p) + ')' : '대학혁신운영위원회 안건으로 제출했습니다.'; },
  agenda: (v) => go({view:'agenda', pid:v}),
  ctab: (v) => go({view:'committee', ctab:v, nc:null}),
  atab: (v) => { S.atab = v; }, btab: (v) => { S.btab = v; },
  filt: (v) => { S.filt = v; }, bf: (v) => { S.bf = v; },
  memo: () => { S.memo = !S.memo; },
  phase: (v) => { S.phase = v; if (v === 'after') tEnsure(); S.ad = v === 'after' ? 8 : 1; S.ast = null; if (v === 'after') { S.sub.c3 = true; S.ai.c3 = {pick:true}; } S.toast = v === 'after' ? '2027-1 행정위원회 가결 · 서명 · 결의 통보까지 마친 시점입니다.' : '회의 전 시점입니다.'; },
  reset: () => { const r = S.role; S = initState(); A.role(r); S.toast = '처음 상태로 돌렸습니다.'; },
  rc: (v) => { S.rc = v; S.lw = null; S.fxo = null; },
  aopen: (v) => { const M = arcAll().filter((m) => !S.ar.y || m.y === S.ar.y); S.ar.open = (S.ar.open || (M[0] || {}).key) === v ? '-' : v; },
  ay: (v) => { S.ar.y = +v; S.ar.open = ''; S.ar.n = 40; },
  ac: (v) => { S.ar.c = v; },
  amy: (v) => { S.ar.my = +v; },
  amore: () => { S.ar.n += 40; },
  aview: (v) => { const [k, i] = v.split('|'); S.modal = {t:'arc', key:k, i:i === 'all' ? i : +i}; },
  agot: (v) => { go({view:'committee', ctab:'arc'}); S.ar = Object.assign(AR0(), {open:v}); },
  agoq: (v) => { go({view:'committee', ctab:'arc'}); S.ar = Object.assign(AR0(), {q:v}); },
  avis: (v) => { const [k, o] = v.split('|'); S.vis[k] = o; S.toast = k + ' 안건을 ' + (o === 'all' ? '전체 공개로' : '제목만 공개로') + ' 바꿨습니다.'; },
  ahid: (v) => { S.hid[v] = !S.hid[v]; S.toast = v + ' 회의록을 ' + (S.hid[v] ? '비공개로' : '공개로') + ' 바꿨습니다.'; },
  lnot: () => { S.modal = {t:'mail'}; },
  nsend: () => { lv().notice = true; S.modal = null; S.toast = '회의 공고 메일을 위원 ' + RO[S.rc].length + '명에게 보냈습니다.'; },
  sup: (v) => { const L = agList(), i = L.findIndex((a) => a.id === v), a = L[i]; supOpen({src:'접수', i, no:agNo(i), title:a.title, dept:a.dept}); },
  mch: (v) => { S.sm[v] = !S.sm[v]; if (S.sm[v]) S.sm.pv = v; },
  mpv: (v) => { S.sm.pv = v; },
  msend: () => { const m = S.sm, ch = ['note', 'mail', 'su'].filter((c) => m[c]); S.fixreq.push({c:m.c || 'adm', i:m.i, no:m.no, title:m.title, dept:m.dept, msg:supTxt(), due:S.smd, ch, src:m.src, st:'sent', rd:false}); if (m.src === '회의') S.lv[m.c].fixed[m.i] = 'sent'; S.modal = null; S.toast = pic(m.dept) + '에게 ' + ch.map((c) => CH[c][0]).join('·') + ' 보완 요청을 보냈습니다.'; },
  msu: (v) => { S.fixreq[+v].ch.push('su'); S.toast = '수톡으로 다시 알렸습니다.'; },
  login: (v) => { S.login = v; const k = Object.keys(TPL).find((x) => acc(x) !== 'none'); if (k && acc(S.tk) === 'none') S.tk = k; },
  tk: (v) => { S.tk = v; },
  tall: () => { tFill(S.tk); S.toast = '빠진 자료를 모두 넣었습니다. 내용을 확인하세요.'; },
  tadd: (v) => { const [id, t] = v.split('|'), x = TSRC[S.tk].find((y) => (y.n || y.doc) === id); S.tb[S.tk].rows[t].push(tRow(S.tk, x, t)); },
  tnew: (v) => { S.tb[S.tk].rows[v].push({c:TPL[S.tk].tables.find((t) => t.k === v).cols.map(() => ''), doc:''}); },
  tdel: (v) => { const [t, i] = v.split('|'); S.tb[S.tk].rows[t].splice(+i, 1); },
  tsend: () => { S.tb[S.tk].st = 'sent'; S.toast = '전자결재로 제출했습니다. 이제 기획평가팀이 볼 수 있습니다.'; },
  tback: () => { S.tb[S.tk].st = 'draft'; S.toast = '회수했습니다. 고쳐서 다시 제출하세요.'; },
  perm: (v) => { const [k, u] = v.split('|'), P = S.perm[k], i = P.indexOf(u); if (i >= 0 && P.length === 1) { S.toast = '담당자는 한 명 이상 있어야 합니다.'; return; } if (i >= 0) P.splice(i, 1); else P.push(u); },
  lopen: () => { const L = lv(); L.st = 'live'; L.sec = 0; S.toast = 'Zoom 회의를 열었습니다. 위원이 들어오면 출석이 자동으로 체크됩니다.'; },
  lshare: () => { const L = lv(); L.share = !L.share; S.toast = L.share ? '회의 링크를 위원에게 다시 보내고 안건 화면 공유를 시작했습니다.' : '화면 공유를 멈췄습니다.'; },
  lnudge: () => { lv().nudge = true; S.toast = lv().st === 'pre' ? '응답이 없는 위원에게 메일을 다시 보냈습니다.' : '아직 들어오지 않은 위원에게 쪽지와 메일을 보냈습니다.'; },
  lsel: (v) => { const i = +v; if (S.role === 'admin') { lv().cur = i; S.fxo = null; } else S.lw = i === lv().cur ? null : i; },
  lprev: () => { const L = lv(); if (L.cur > 0) L.cur--; S.fxo = null; },
  lnext: () => { const L = lv(); if (L.cur < rAgs(S.rc).length - 1) L.cur++; S.fxo = null; },
  lfollow: () => { S.lw = null; },
  lvote: () => { const L = lv(); L.vote = L.cur; L.votes[L.cur] = L.votes[L.cur] || {}; S.toast = '표결을 시작했습니다. 위원 화면에 찬성·반대·기권 버튼이 켜졌습니다.'; },
  lvclose: () => { const L = lv(), V = L.votes[L.vote] || {}, y = Object.values(V).filter((x) => x === '찬성').length; if (!L.res[L.vote]) L.res[L.vote] = y > Object.keys(L.joined).length / 2 ? '원안 가결' : '부결'; S.toast = '표결을 마감했습니다: 찬성 ' + y + '명 → ' + L.res[L.vote]; L.vote = null; },
  lv: (v) => { const L = lv(); if (L.vote == null) return; (L.votes[L.vote] = L.votes[L.vote] || {})['위원02'] = v; S.toast = '투표했습니다: ' + v + ' (마감 전까지 바꿀 수 있습니다)'; },
  ljoin: () => { const L = lv(); L.joined['위원02'] = clk(L.sec); S.toast = 'Zoom 회의에 입장했습니다. 출석이 자동으로 체크되었습니다.'; },
  lops: () => { const L = lv(), t = (S.lop || '').trim() || '산출 근거의 단가 기준을 한 번 더 확인해 주시기 바랍니다.'; L.op.push({i:S.lw == null ? L.cur : S.lw, who:'위원02', t}); S.lop = ''; S.toast = '의견을 전달했습니다. 관리자 화면에 바로 보입니다.'; },
  lfx: () => { const L = lv(), a = rAgs(S.rc)[L.cur]; supOpen({src:'회의', c:S.rc, i:L.cur, no:a.no, title:a.t, dept:a.dept}); },
  fixdone: (v) => { const f = S.fixreq[+v]; f.st = 'done'; f.rd = true; if (f.src === '회의') S.lv[f.c].fixed[f.i] = 'done'; S.toast = '수정본을 제출했습니다. 관리자 화면에 「수정본 도착」으로 표시됩니다.'; },
  lend: () => { const L = lv(); rAgs(S.rc).forEach((a, i) => { if (!L.res[i]) L.res[i] = '원안 가결'; }); L.st = 'end'; L.vote = null; if (S.rc === 'adm') { S.absent = RO.adm.filter((m) => !L.joined[m]); S.phase = 'after'; S.ad = Math.max(S.ad, 6); S.sub.c3 = true; } S.toast = '회의를 마쳤습니다. 결과대로 회의록을 자동으로 만들었습니다.'; },
  ldemo: () => { const L = lv(); if (!L.notice) { L.notice = true; return; } L.st = 'live'; L.sec = 40; RO[S.rc].filter((m) => offs(S.rc).indexOf(m) < 0 && m !== '위원02').slice(0, -2).forEach((m) => { L.joined[m] = '14:58'; }); L.vote = L.cur; L.votes[L.cur] = L.votes[L.cur] || {}; },
  lmin: () => { go({view:'committee', ctab:'admin', adt:'adm', ast:null}); },
  role: (v) => { S.role = v; if (v !== 'staff') tEnsure(); if (v === 'member' && S.ad < 4) S.ad = 4; go(v === 'staff' ? {view:'projects'} : {view:'committee', ctab:v === 'admin' ? 'admin' : 'member'}); S._scr = true; S.toast = {staff:'사업 담당자(홍길동) 화면입니다.', admin:'위원회 관리자 화면입니다.', member:'위원(위원02) 화면입니다. 안건집이 발송된 시점부터 보여 줍니다.'}[v]; },
  gpt: (v) => { S._hl = +v; },
  tls: () => { S.tls = !S.tls; },
  tour: () => { S.tour = !S.tour; S._scr = true; },
  tgo: () => { const s = TOUR[S._cur]; if (s) { s.go(); S._scr = true; } },
  tskip: () => { const i = S._cur; if (i < 0) return; const RS = roleSteps(), nx = RS[RS.indexOf(i) + 1]; if (nx != null) tourJump(nx); else { if (TOUR[i].make) TOUR[i].make(); S.tp[i] = true; } S._scr = true; },
  tjump: (v) => { tourJump(Number(v)); S._scr = true; },
  rule: () => { S.modal = {t:'rule'}; },
  min: (v) => { S.modal = {t:'min', pid:v}; },
  mclose: () => { S.modal = null; },
  rnew: (v) => { const [key, kind] = v.split('|'); const id = newReq(key, kind); go({view:'req', rid:id}); S.toast = '승인된 품목과 금액을 가져왔습니다.'; },
  ropen: (v) => go({view:'req', rid:Number(v)}),
  rtog: (v) => { const q = S.reqs.find((r) => r.id === S.rid); q.keys = q.keys.indexOf(v) >= 0 ? q.keys.filter((k) => k !== v) : q.keys.concat([v]); },
  rq2: (v) => { const q = S.reqs.find((r) => r.id === Number(v)), C = reqCtx(q), t = C.t;
    const r = (f) => Math.round(t * f / 1000) * 1000;
    q.files = q.files.filter((f) => f.indexOf('견적서') < 0).concat(['본견적서_가나기획(예시).pdf', '비교견적서_다라컴퍼니(예시).pdf', '비교견적서_마바산업(예시).pdf']);
    q.quotes = [{id:S.seq++, name:'가나기획㈜(예시)', amount:r(0.965)}, {id:S.seq++, name:'다라컴퍼니(예시)', amount:r(0.985)}, {id:S.seq++, name:'마바산업(예시)', amount:r(0.998)}]; q.sel = q.quotes[0].id;
    S.toast = '본견적 1부와 비교견적 2부에서 업체명과 금액을 읽었습니다.'; },
  qadd: (v) => { const q = S.reqs.find((r) => r.id === Number(v)); q.quotes.push({id:S.seq++, name:'', amount:''}); },
  qsel: (v) => { const q = S.reqs.find((r) => r.id === S.rid); q.sel = Number(v); },
  qdel: (v) => { const q = S.reqs.find((r) => r.id === S.rid); q.quotes = q.quotes.filter((x) => x.id !== Number(v)); if (q.sel === Number(v)) q.sel = null; },
  fadd: (v) => { const q = S.reqs.find((r) => r.id === S.rid); q.files.push(v + '.pdf'); },
  fdel: (v) => { const q = S.reqs.find((r) => r.id === S.rid); q.files.splice(Number(v), 1); },
  rsend: (v) => { const q = S.reqs.find((r) => r.id === Number(v)); q.status = 'sent'; S.toast = q.method === '입찰 의뢰' ? '입찰 의뢰 공문을 올렸습니다. 구매팀 접수 뒤 구매입찰위원회 안건이 됩니다.' : '구매요청 공문을 올렸습니다. 부서 결재가 끝나면 구매팀에 접수됩니다.'; },
  rnext: (v) => { const q = S.reqs.find((r) => r.id === Number(v)), N = q.method === '입찰 의뢰' ? NXI : NXB; if (N[q.status]) q.status = N[q.status][0]; },
  adt: (v) => { S.adt = v; S.ast = null; },
  ast: (v) => { S.ast = Number(v); },
  adnext: () => { const i = S.ad; if (i === 4) { S.phase = 'after'; S.sub.c3 = true; S.ai.c3 = {pick:true}; }
    S.ad = Math.min(8, i + 1); S.ast = null;
    S.toast = ['2027-1 회차를 열었습니다.', '안건 접수를 마감했습니다.', '안건 순서를 확정했습니다.', '위원 ' + MEM.length + '명에게 안건집을 메일로 보냈습니다.', '회의 결과를 확정했습니다. 안건집이 회의록으로 바뀝니다.', '회의록을 확정했습니다.', '의장·서기 서명이 끝났습니다(시연).', '부서에 결의를 통보했습니다. 사업계획서에서 구매요청이 열립니다.'][i]; },
  bdemo: () => { if (!rb1()) newReq('c1-0-0', 'bid'); const q = rb1(); q.need = '2027-03-01'; q.place = '기획팀'; q.bidHow = '제한경쟁입찰'; q.bidCond = '최근 3년 대학 캠퍼스 마스터플랜 용역 실적 1건 이상'; if (q.quotes.length < 3) A.rq2(String(q.id)); if (!q.files.some((f) => f.indexOf('과업지시서') >= 0)) q.files.push('과업지시서.pdf'); q.status = 'sent'; S.toast = '예시 입찰요청이 도착했습니다.'; },
  mt: (v) => { S.mt = v; },
  mag: (v) => { S.mag = Number(v); S.mtext = ''; },
  att: (v) => { const [k, o] = v.split('|'); S.att[k] = o; S.toast = o + '으로 응답했습니다.'; },
  mq: (v) => { const t = S.mtext.trim() || ('「' + ((agById(v) || {}).title || '') + '」 산출근거의 단가 근거를 회의 때 설명해 주시기 바랍니다.'); (S.mc[v] = S.mc[v] || []).push(t); S.mtext = ''; S.toast = '질의를 등록했습니다.'; },
  mok: () => { S.mok = true; S.toast = '회의록 확인을 남겼습니다.'; },
  toast: (v) => { S.toast = v; },
  noop: () => { S.toast = '목업에서는 동작하지 않습니다.'; }
};
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-a]'); if (!t) return;
  if (t.dataset.a === 'mclose' && e.target.closest('[data-stop]') && !e.target.closest('button[data-a="mclose"]')) return;
  if (t.tagName === 'INPUT' && t.type === 'checkbox' && t.dataset.a !== 'memo' && t.dataset.a !== 'rtog') return;
  const f = A[t.dataset.a]; if (!f) return; e.preventDefault && t.tagName !== 'INPUT' && e.preventDefault();
  f(t.dataset.v); render();
});
document.addEventListener('input', (e) => { if (e.target.dataset.arq) { S.ar.q = e.target.value; S.ar.n = 40; document.getElementById('arl').innerHTML = arcList(); } });
document.addEventListener('change', (e) => {
  if (e.target.dataset.ark) { S.ar.k = e.target.value; S.ar.n = 40; render(); return; }
  if (e.target.dataset.adt) { S.dt[e.target.dataset.adt] = e.target.value; render(); return; }
  const t = e.target;
  if (t.dataset.lx) { S[t.dataset.lx] = t.value; if (S.modal) setTimeout(render, 0); return; }
  if (t.dataset.nm) { S.nmt[t.dataset.nm] = t.value; setTimeout(render, 0); return; }
  if (t.dataset.tc) { const [k, tb, r, c] = t.dataset.tc.split('|'); S.tb[k].rows[tb][r].c[c] = t.value; setTimeout(render, 0); return; }
  if (t.dataset.lres) { lv().res[+t.dataset.lres] = t.value; render(); return; }
  if (t.dataset.mc) { S.mtext = t.value; return; }
  if (t.dataset.res) { S.res[t.dataset.res] = t.value; return; }
  if (t.dataset.k) { const [pid, ri, ii, f] = t.dataset.k.split('|'); proj(pid).rows[ri].items[ii][f] = t.value; render(); return; }
  if (t.dataset.r) { const q = S.reqs.find((r) => r.id === S.rid); q[t.dataset.r] = t.value; if (t.dataset.r === 'method' && t.value === '수의계약' && !q.basis) { const C = reqCtx(q); if (C.est <= 20000000) q.basis = 's2000'; } render(); return; }
  if (t.dataset.qn || t.dataset.qa) { const q = S.reqs.find((r) => r.id === S.rid), id = Number(t.dataset.qn || t.dataset.qa), x = q.quotes.find((y) => y.id === id); if (t.dataset.qn) x.name = t.value; else x.amount = t.value === '' ? '' : Number(t.value); render(); }
});
