/* ---- 동작 ---- */
Object.assign(A, {
  bat: (v) => { S.bat = v; },
  dxp: (v) => { nx().off[v] = !nx().off[v]; }, dall: () => { nx().all = !nx().all; },
  dopen: () => { S.modal = {t:'dist'}; }, dsend: () => { nx().sent = true; S.ad = 8; S.ast = 7; S.modal = null; S.toast = '회의록을 공개하고 2027-2 회의를 알렸습니다. 구매요청도 열렸습니다.'; },
  dre: () => { nx().re = true; S.toast = '응답하지 않은 위원에게만 다시 보냈습니다.'; },
  rsvp: (v) => { const m = S.modal; S.modal = {t:'rsvp', o:v, c:m && m.t === 'rsvp' ? m.c : S.role === 'member' && S.view === 'committee' && S.ctab === 'room' ? S.rc : 'adm', nx:m && m.t === 'rsvp' ? m.nx : S.role === 'admin' && !(S.ctab === 'room')}; },
  rsok: () => { const m = S.modal; if (!m.nx) S.att[m.c] = m.o; m.done = true; },
  vask: () => { const L = lv(); L.vask = L.cur; S.toast = '투표하지 않은 위원에게 표결 요청을 보냈습니다.'; },
  vq: (v) => { const [c, k] = v.split('|'); S.rc = c; A.lv(k); }, vlater: (v) => { S.vsn = v; const c = v.replace(/\d+$/, ''); go({view:'committee', ctab:'room', rc:c, lw:null}); },
  vgo: (c) => { go({view:'committee', ctab:'room', rc:c, lw:null}); A.ljoin(); },
  bctg: (k) => { const q = S.reqs.find((r) => r.id === S.rid), l = bcL(q, k), L = bcA(q), i = L.indexOf(l); if (i >= 0) L.splice(i, 1); else L.push(l); q.bidCond = L.join('\n'); },
  pego: () => { const q = S.reqs.find((r) => r.id === S.rid); go({view:'plan', pid:q.pid, tab:'예산계획', pe:{pid:q.pid, rid:q.id, m:JSON.parse(JSON.stringify(q.ed || {}))}}); },
  peback: () => { const q = S.reqs.find((r) => r.id === S.rid); q.ed = {}; S.modal = null; S.toast = '사업계획서와 같은 산식으로 되돌렸습니다.'; },
  peno: () => { const r = S.pe.rid; S.pe = null; go({view:'req', rid:r}); },
  pedoc: () => { S.modal = {t:'pedoc'}; }, pesend: () => { S.pe.st = 'wait'; S.modal = null; S.toast = '그룹웨어에 결재를 올렸습니다.'; },
  pesave: () => { const E = S.pe, V = v2(E.pid), q = S.reqs.find((r) => r.id === E.rid), re = E.st === 'wait'; Object.assign(V.m, E.m); V.n++; V.log.push([V.n, re ? '예산 변경 · 그룹웨어 결재 완료' : '산식 수정(전체 예산 그대로)']); if (q) q.ed = {}; S.pe = null; go({view:'req', rid:E.rid}); S.toast = '사업계획서 v' + V.n + '을 반영했습니다. 요청서를 이어서 쓰세요.'; },
  gwp: (v) => { S.modal = {t:'gwp', pid:v, back:S.modal && S.modal.t}; }, gwdoc: () => { S._gw = ''; S.modal = {t:'gwdoc'}; }, gwback: () => { S.modal = {t:S.modal.back}; },
  pdf: (v) => { pdfSave(v); }, pson: () => { S.pson = !S.pson; S.ps = {}; }
});
{ const av = A.aview; A.aview = (v) => { if (S.pson && !/\|all$/.test(v)) { const k = v.replace('|', '/'); S.ps[k] = !S.ps[k]; } else av(v); };
  const nv = A.nav; A.nav = (v) => { S.pe = null; if (S.role === 'admin' && v === 'c:adm') v = 'c:admin'; nv(v); }; const pn = A.plan; A.plan = (v) => { S.pe = null; pn(v); };
  const lv0 = A.lvote; A.lvote = () => { lv0(); lv().vask = null; }; }
document.addEventListener('change', (e) => {
  const t = e.target.dataset, val = e.target.value;
  if (t.nx) { const X = nx(); if (t.nx === 'gap') { X.gap = +val; const n = nxDate(LASTD, X.gap); X.d = n.d; X.why = n.why; X.due = dAdd(X.d, -6); } else if (val) { X[t.nx] = val; if (t.nx === 'd') { X.why = ''; X.due = dAdd(val, -6); } } setTimeout(render, 0); }
  if (t.bc) { const q = S.reqs.find((r) => r.id === S.rid), [k, i] = t.bc.split('|'), o = bcL(q, k), v = bcV(q, k).slice(); v[+i] = val; q.bcv[k] = v; q.bidCond = bcA(q).map((x) => x === o ? bcL(q, k) : x).join('\n'); render(); }
  if (t.r === 'bidHow') { const q = S.reqs.find((r) => r.id === S.rid); if (val === '일반경쟁입찰') q.bidCond = BCALL; else if (q.bidCond === BCALL) q.bidCond = ''; render(); }
  if (t.ed) { const q = S.reqs.find((r) => r.id === S.rid), [k, f] = t.ed.split('|'), p = proj(q.pid), x = qEff(q, pEff(p, items(p).find((y) => y.key === k))); q.ed = q.ed || {}; q.ed[k] = {qty:x.qty, price:x.price}; if (Number(val) > 0) q.ed[k][f] = Number(val); if (qDiff(q).length) S.modal = {t:'df'}; setTimeout(render, 0); }
  if (t.pe) { const [k, f] = t.pe.split('|'), p = proj(S.pe.pid), x = pEff(p, items(p).find((y) => y.key === k)); S.pe.m[k] = S.pe.m[k] || {qty:x.qty, price:x.price}; S.pe.m[k][f] = Number(val) || 0; setTimeout(render, 0); }
});
