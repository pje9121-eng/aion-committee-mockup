/* ---------------- 상태 ---------------- */
let S;
function initState() {
  return {view:'projects', pid:null, tab:'개요', ctab:'adm', atab:'list', btab:'ok', filt:'전체', bf:'전체', phase:'before', P:JSON.parse(JSON.stringify(PJ0)),
    sub:{c1:true, c2:true, c5:true}, ai:{}, reqs:[], seq:1, rid:null, modal:null, toast:'', memo:true, absent:['위원04','위원19'], rv:{}, tour:true, tp:{}, _cur:-1, ad:1, ast:null, adt:'adm', mc:{}, mtext:'', att:{}, mt:'adm', mag:1, res:{}, mok:false, nd:[], nc:null, ns:1, nq:'', nu:'me', role:'staff', lv:{adm:Object.assign(LV0(), {notice:true}), bid:LV0()}, rc:'adm', lw:null, fxo:null, lfix:'', lop:'', fixreq:[], tb:TB0(), tk:'facility', login:'me', perm:{facility:['oh'], assistant:['lee'], trip:['lee']}, ar:AR0(), hid:{}, dt:{}, vis:{'사업·구매':'all', '인사':'all', '출장':'all', '시설 사용':'all', '위원회·조직':'all', '규정':'all', '회의록 승인':'all'}, sm:null, smt:'', smd:'', nmt:{}};
}
const proj = (id) => S.P.find((p) => p.id === id) || ndPj(id);
const items = (p) => [].concat(...p.rows.map((r, ri) => r.items.map((x, ii) => Object.assign({ri, ii, key:p.id + '-' + ri + '-' + ii}, x))));
const iAmt = (x, ap) => x.qty * (ap && x.rev && S.phase === 'after' ? x.rev : x.price);
const rowAmt = (r, ap) => ap ? r.items.reduce((t, x) => t + iAmt(x, true), 0) : r.amt;
const total = (p, ap) => p.rows.reduce((t, r) => t + rowAmt(r, ap), 0);
const commOf = (p) => p.nd ? nCm(nOf(p.nd)) : total(p) < 5000000 ? null : p.fund === '교비' ? 'adm' : 'inn';
const revised = (p) => p.rows.some((r) => r.items.some((x) => x.rev));
const isPassed = (p) => p.nd ? nOk(nOf(p.nd)) : S.phase === 'after' && commOf(p) === 'adm' && S.sub[p.id];
const resWord = (p) => isPassed(p) ? (revised(p) ? '수정 가결' : '가결') : '';
const myAgs = () => S.P.filter((p) => commOf(p) === 'adm' && S.sub[p.id]).map((p) => ({id:'p_' + p.id, pid:p.id, title:p.name, dept:ME.dept, up:ME.up, kind:'사업승인', amt:total(p)}));
const agList = () => OTHERS.filter((a) => !a.tk || S.tb[a.tk].st === 'sent').concat(myAgs(), nAgs()).slice().sort((a, b) => {
  if (a.fixed || b.fixed) return a.fixed ? -1 : 1;
  if (!!a.major !== !!b.major) return a.major ? -1 : 1;
  const k = KRANK[a.kind] - KRANK[b.kind]; if (k) return k;
  const da = DORDER.indexOf(a.up), db = DORDER.indexOf(b.up);
  return (da < 0 ? 99 : da) - (db < 0 ? 99 : db);
});
const agIdx = (pid) => agList().findIndex((a) => a.pid === pid);
const agNo = (i) => '안건-' + pad(i + 1);
const minNo = (i) => '행정27-01-' + pad(i + 1);
const codeOf = (p) => { if (p.nd) return nCode(nOf(p.nd)) || '2027-1 가결'; const i = agIdx(p.id); return i < 0 ? '' : isPassed(p) ? minNo(i) : agNo(i); };
const upDept = (a) => a.up && a.up !== a.dept ? a.up + ' ' + a.dept : a.dept;

/* 산출 근거 품목별 집행 방법 */
function guide(x, ap) {
  const a = iAmt(x, ap), est = Math.round(a / 1.1);
  if (x.kind === '구매 외') return {m:'exp', t:'내부기안 집행', c:'g', why:'구매 대상이 아님(자문료·회의비·다과 등)'};
  if (a < 500000) return {m:'self', t:'부서 자체구매', c:'g', why:'50만원 미만 · 구매업무 규정 제9조 제1항 제2호'};
  if (x.kind === '공사') return est >= 100000000 ? {m:'bid', t:'입찰요청', c:'vi', why:'공사 추정가격 1억원 이상 · 구매업무 규정 제9조 제3항 제2호'} : {m:'buy', t:'구매요청', c:'am2', q:2, why:'공사 1억원 미만 · 구매업무 규정 제5조 제2항' + (est >= 50000000 ? ' (5천만원 이상은 견적공고)' : '')};
  if (a < 1000000) return {m:'buy', t:'구매요청', c:'am2', q:1, why:'50만원 이상 100만원 미만 · 본견적 1부 + 비교견적 2부 · 구매업무 규정 제8조'};
  if (est <= 20000000) return {m:'buy', t:'구매요청', c:'am2', q:2, why:'추정가격 2천만원 이하 수의계약 · 본견적 1부 + 비교견적 2부 · 국계령 제26조 제1항 제5호 가목 2)'};
  if (est <= 100000000) return {m:'bid', alt:true, t:'입찰요청', c:'vi', why:'추정가격 2천만원 초과 · 구매업무 규정 제9조 제3항 제1호', altWhy:'소기업·소상공인, 여성·장애인기업 등이나 학술연구 등 특수 용역이면 구매요청(수의계약) 가능 · 국계령 제26조 제1항 제5호 가목 3)~5)'};
  return {m:'bid', t:'입찰요청', c:'vi', why:'추정가격 1억원 초과 · 구매업무 규정 제9조 제3항 제1호'};
}
const reqOf = (key) => S.reqs.find((q) => q.keys.indexOf(key) >= 0);

