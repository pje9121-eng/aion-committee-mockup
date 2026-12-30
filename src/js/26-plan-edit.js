/* ---- 사업계획서와 산식 ---- */
const v2 = (pid) => (S.v2 = S.v2 || {})[pid] || (S.v2[pid] = {m:{}, n:1, log:[]});
const pEff = (p, x) => { const e = S.v2 && S.v2[p.id] && S.v2[p.id].m[x.key]; return e ? Object.assign({}, x, {qty:e.qty, price:e.price, rev:undefined}) : Object.assign({}, x, {price:x.rev && S.phase === 'after' ? x.rev : x.price, rev:undefined}); };
const qEff = (q, x) => { const e = q.ed && q.ed[x.key]; return e ? Object.assign({}, x, {qty:e.qty, price:e.price}) : x; };
const qDiff = (q) => { const p = proj(q.pid); return items(p).filter((x) => q.keys.indexOf(x.key) >= 0).map((x) => [pEff(p, x), qEff(q, pEff(p, x))]).filter(([a, b]) => a.qty !== b.qty || a.price !== b.price); };
const effTot = (p) => items(p).reduce((t, x) => { const y = pEff(p, x); return t + y.qty * y.price; }, 0);
const calcS = (x) => num(x.qty) + esc(x.unit) + ' × ' + won(x.price);
const difT = (D) => '<div class="tw"><table class="tb"><thead><tr><th>품목</th><th>사업계획서</th><th>바꿀 산식</th><th class="n">차이</th></tr></thead><tbody>' + D.map(([a, b]) => { const g = b.qty * b.price - a.qty * a.price; return '<tr><td>' + esc(a.name) + '</td><td class="s">' + calcS(a) + '<br>' + won(a.qty * a.price) + '</td><td><b>' + calcS(b) + '</b><br>' + won(b.qty * b.price) + '</td><td class="n">' + (g ? (g > 0 ? '+' : '−') + won(Math.abs(g)) : '0원') + '</td></tr>'; }).join('') + '</tbody></table></div>';
function difModal() {
  const q = S.reqs.find((r) => r.id === S.rid), D = qDiff(q), g = D.reduce((t, [a, b]) => t + b.qty * b.price - a.qty * a.price, 0);
  return '<p style="margin:0 0 12px;font-size:15px">요청서는 사업계획서와 산식이 같아야 합니다. <b>사업계획서를 먼저 수정해 주세요.</b></p>' + difT(D) + '<div class="note ' + (g ? 'a' : 'b') + '" style="margin-top:12px">' + (g ? '전체 예산이 ' + won(Math.abs(g)) + (g > 0 ? ' 늘어납니다.' : ' 줄어듭니다.') + ' 사업계획서를 고친 뒤 그룹웨어로 공문을 다시 보냅니다.' : '전체 예산은 그대로입니다. 사업계획서만 고치면 됩니다.') + '</div><h3 style="font-size:17px;margin:18px 0 10px">바로 사업계획서를 수정하시겠습니까?</h3><div class="row">' + B('사업계획서 수정하기', 'pego', null, 'bl') + B('원래 산식으로 되돌리기', 'peback', null, 'o') + B('나중에', 'mclose', null, 'o') + '</div>';
}
function edTable(q, C) {
  return '<div class="edt">' + C.inc.map((x) => { const g = guide(x, true).m; return '<div><b>' + esc(x.name) + '</b><label>수량<input class="in" type="number" min="1" data-ed="' + x.key + '|qty" value="' + x.qty + '"' + (C.ro ? ' disabled' : '') + '></label><span>' + esc(x.unit) + ' ×</span><label>단가<input class="in" type="number" min="0" step="100" data-ed="' + x.key + '|price" value="' + x.price + '"' + (C.ro ? ' disabled' : '') + '></label><em>' + won(x.qty * x.price) + '</em></div>'; }).join('') + '</div>' + (qDiff(q).length ? '<div class="note a" style="margin-top:8px">사업계획서와 산식이 다릅니다. ' + B('사업계획서 수정', 'pego', null, 'bl sm') + '</div>' : '');
}
/* 사업계획서 수정 화면 */
function planEdit(p) {
  const E = S.pe, q = S.reqs.find((r) => r.id === E.rid), I = items(p).map((x) => pEff(p, x)), T0 = effTot(p), N = I.map((x) => Object.assign({}, x, E.m[x.key] || {})), T1 = N.reduce((t, x) => t + x.qty * x.price, 0), g = T1 - T0, ch = N.some((x, i) => x.qty !== I[i].qty || x.price !== I[i].price), st = E.st || 'edit';
  const step = [['산식 수정', 'edit'], ...(g || st !== 'edit' ? [['그룹웨어 공문 결재', 'doc']] : []), ['요청서로 돌아가기', 'back']], at = st === 'edit' ? 0 : 1;
  let h = '<div class="bc"><button class="lk" style="padding:0;font-size:12px" data-a="peno">' + ic('back', 14) + '요청서로 돌아가기</button></div><div class="card"><div class="row" style="margin-bottom:8px">' + tg('사업계획서 수정', 'am') + tg('v' + v2(p.id).n + ' → v' + (v2(p.id).n + 1), 'g') + '</div><h1 style="font-size:20px;margin:0">' + esc(p.name) + '</h1><p class="why">' + (q ? '「' + (q.method === '입찰 의뢰' ? '입찰요청' : '구매요청') + '」을 쓰다가 넘어왔습니다. 저장하면 쓰던 요청서로 돌아갑니다.' : '') + '</p><div class="stp">' + step.map((s, i) => (i ? '<span class="ar">›</span>' : '') + '<span class="s ' + (i < at ? 'dn' : i === at ? 'on' : '') + '">' + (i + 1) + '. ' + s[0] + '</span>').join('') + '</div></div>';
  h += '<div class="card" style="margin-top:16px"><h3 class="h3">예산계획 산출근거</h3><div class="tw"><table class="tb"><thead><tr><th>계정과목</th><th>품목</th><th>수량</th><th>단가(원)</th><th class="n">금액</th><th class="n">바뀐 금액</th></tr></thead><tbody>' + N.map((x, i) => { const o = I[i], c = x.qty !== o.qty || x.price !== o.price, f = (k) => '<input class="ta" style="width:' + (k === 'qty' ? 90 : 130) + 'px;text-align:right" type="number" min="0" aria-label="' + esc(x.name) + (k === 'qty' ? ' 수량' : ' 단가') + '" data-pe="' + x.key + '|' + k + '" value="' + x[k] + '"' + (st === 'edit' ? '' : ' disabled') + '>'; return '<tr class="' + (c ? 'hi' : '') + '"><td>' + esc(p.rows[x.ri].acc) + '</td><td>' + esc(x.name) + '</td><td>' + f('qty') + ' ' + esc(x.unit) + '</td><td>' + f('price') + '</td><td class="n">' + num(o.qty * o.price) + '</td><td class="n">' + (c ? '<b>' + num(x.qty * x.price) + '</b>' : '') + '</td></tr>'; }).join('') + '</tbody><tfoot><tr><td colspan="4">합계</td><td class="n">' + num(T0) + '</td><td class="n">' + num(T1) + '</td></tr></tfoot></table></div>' +
    '<div class="note ' + (g ? 'a' : 'b') + '" style="margin-top:14px">' + (g ? '전체 예산이 ' + won(T0) + '에서 ' + won(T1) + '으로 ' + won(Math.abs(g)) + (g > 0 ? ' 늘어납니다.' : ' 줄어듭니다.') + ' 공문을 다시 보내 결재를 받아야 요청서를 이어 쓸 수 있습니다.' + (g > 0 ? ' 행정위원회에서 승인한 금액을 넘으면 수정결의도 필요합니다.' : '') : '전체 예산이 그대로라 공문을 다시 보내지 않습니다.') + '</div><div class="row" style="margin-top:14px">' +
    (st === 'edit' ? (g ? B('그룹웨어로 공문 다시 보내기', 'pedoc', null, 'bl', !ch) : B('저장하고 요청서로 돌아가기', 'pesave', null, 'bl', !ch)) : tg('그룹웨어 결재 중', 'am') + B('결재 완료(시연) → 요청서로', 'pesave', null, 'bl')) + B('취소', 'peno', null, 'o') + '</div></div>';
  return h;
}
function peDocModal() {
  const p = proj(S.pe.pid), I = items(p).map((x) => pEff(p, x)), D = I.map((x) => [x, Object.assign({}, x, S.pe.m[x.key] || {})]).filter(([a, b]) => a.qty !== b.qty || a.price !== b.price), T0 = effTot(p), g = D.reduce((t, [a, b]) => t + b.qty * b.price - a.qty * a.price, 0);
  return gwWrite({btn:B('결재 올리기', 'pesend', null, 'bl') + '<span class="why" style="margin:0">AION에서 채운 공문입니다. 결재는 그룹웨어에서 합니다.</span>', rows:[['수신', '기획처장'], ['경유', '기획팀장'], ['제목', '「' + esc(p.name) + '」 사업계획서 예산 변경'], ['첨부', '<span class="fc">사업계획서 v' + (v2(p.id).n + 1) + '.pdf</span>']],
    body:'<p>1. 관련: 행정위원회 2027-1 결의 ' + esc(codeOf(p)) + '</p><p>2. 위 사업의 산출근거를 아래와 같이 바꾸고자 합니다.</p>' + difT(D) + '<p>3. 전체 예산: ' + won(T0) + ' → <b>' + won(T0 + g) + '</b></p><button class="lk" data-a="gwp" data-v="' + p.id + '">사업계획서 보기</button>'});
}
/* 그룹웨어에서 보는 사업계획서(읽기 전용) */
const planUrl = (p) => 'aion/사업계획서/' + (p.code || p.id);
function planRead(p) {
  const I = items(p).map((x) => pEff(p, x)), kv = (a, b) => '<div class="kv"><span>' + a + '</span><div>' + b + '</div></div>';
  return '<div class="pvh">그룹웨어 로그인 그대로 열립니다 · 읽기 전용</div><div class="gwb" style="border-top:1px solid var(--n200);border-radius:8px"><b style="font-size:17px">' + esc(p.name) + '</b><div style="margin:10px 0">' + (p.code ? kv('사업코드', p.code) : '') + kv('사업기간', period(p)) + kv('재원', esc(p.fund)) + kv('사업목적', esc(p.purpose)) + kv('버전', 'v' + v2(p.id).n) + '</div><div class="tw"><table class="tb"><thead><tr><th>계정과목</th><th>품목</th><th>산출근거</th><th class="n">금액</th></tr></thead><tbody>' + I.map((x) => '<tr><td>' + esc(p.rows[x.ri].acc) + '</td><td>' + esc(x.name) + '</td><td>' + calcS(x) + '</td><td class="n">' + num(x.qty * x.price) + '</td></tr>').join('') + '</tbody><tfoot><tr><td colspan="3">합계</td><td class="n">' + num(effTot(p)) + '</td></tr></tfoot></table></div></div>';
}
function gwDocModal() {
  const q = S.reqs.find((r) => r.id === S.rid), p = proj(q.pid), el = document.querySelector('main .doc'); if (el) S._gw = el.outerHTML;
  return gwBar('전자결재') + '<div class="gwb gwd"><div class="note b" style="margin-bottom:12px">결재자는 본문의 「사업계획서 보기」를 눌러 AION에 따로 들어가지 않고 계획서를 봅니다.</div>' + (S._gw || '') + '</div>';
}
