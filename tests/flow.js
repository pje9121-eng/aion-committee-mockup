window.T11 = () => {
const setv=(sel,v)=>{const e=document.querySelector(sel); if(e){e.value=v; e.dispatchEvent(new Event('change',{bubbles:true}));}};
const run=(role)=>{ S=initState(); A.role(role); render(); const log=[];
 for(let k=0;k<90 && S._cur>=0;k++){ const T=TOUR[S._cur].t;
  if(T.startsWith('납품 희망일')){ setv('[data-r="need"]','2027-07-01'); setv('[data-r="place"]','기획팀'); }
  if(T.startsWith('입찰 조건')){ setv('[data-r="need"]','2027-03-01'); setv('[data-r="place"]','기획팀'); setv('[data-r="bidHow"]','제한경쟁입찰'); setv('[data-r="bidCond"]','실적'); document.querySelector('[data-a="rq2"]').click(); document.querySelector('[data-a="fadd"][data-v="과업지시서"]').click(); }
  const e=document.querySelector('.tgt'); if(!e){log.push('STOP '+T);break;} if(e.disabled){log.push('DISABLED '+T);break;} e.click(); }
 return role+' '+roleSteps().filter(i=>S.tp[i]).length+'/'+roleSteps().length+' '+log.join(); };
const out=[run('staff'),run('admin'),run('member')], ok=(n,c)=>out.push((c?'ok ':'FAIL ')+n);
const cl=(s)=>{const e=document.querySelector(s); if(!e||e.disabled){out.push('FAIL click '+s);return;} e.click();};
// 권한
S=initState(); A.role('staff'); go({view:'committee',ctab:'tpl'}); render();
ok('기획팀 모두 잠김', document.querySelectorAll('.tcard:disabled').length===3 && !document.querySelector('[data-a="tsend"]'));
cl('[data-a="login"][data-v="jung"]'); ok('지정 안 된 직원 열람만', !document.querySelector('[data-a="tsend"]') && !document.querySelector('[data-tc]') && document.querySelectorAll('.tcard:disabled').length===1);
cl('[data-a="login"][data-v="lee"]'); cl('[data-a="tk"][data-v="assistant"]'); ok('빈 표 제출 막힘', document.querySelector('[data-a="tsend"]').disabled);
cl('[data-a="tadd"][data-v="최가명|extend"]'); ok('소속·기간 채움', S.tb.assistant.rows.extend[0].c[2].startsWith('2027.2.1.'));
cl('[data-a="tnew"][data-v="hire"]'); ok('빈 칸이면 막힘', document.querySelector('[data-a="tsend"]').disabled); cl('[data-a="tdel"][data-v="hire|0"]'); cl('[data-a="tsend"]');
ok('목록에 들어감', agList().some(a=>a.tk==='assistant') && !agList().some(a=>a.tk==='trip')); cl('[data-a="tback"]'); ok('회수', S.tb.assistant.st==='draft');
cl('[data-a="tk"][data-v="trip"]'); cl('[data-a="tall"]'); ok('사전 출발 주의', tCheck('trip').some(x=>x[1].indexOf('박가명')===0));
// 관리자
A.role('admin'); render(); go({view:'committee',ctab:'tpl'}); render(); cl('[data-a="perm"][data-v="trip|jung"]'); ok('담당자 추가', S.perm.trip.length===2);
ok('순서 시설-조교-출장', agList().filter(a=>a.tk).map(a=>a.tk).join()==='facility,assistant,trip');
go({view:'committee',ctab:'admin'}); render(); const pi=agList().findIndex(a=>a.pid); cl('[data-a="sup"][data-v="'+agList()[pi].id+'"]'); cl('[data-a="mch"][data-v="su"]'); cl('[data-a="msend"]');
ok('세 경로', S.fixreq[0].ch.join()==='note,mail,su' && !S.fixreq[0].rd); A.role('staff'); render(); ok('담당자 화면에 표시·읽음', S.fixreq[0].rd && document.body.innerText.includes('보완 요청 1건')); cl('[data-a="fixdone"]'); ok('수정본', S.fixreq[0].st==='done');
// 회의실
A.role('admin'); go({view:'committee',ctab:'room'}); render(); ok('공고 이미 함', !document.querySelector('[data-a="lnot"]')); cl('[data-a="lnudge"]'); cl('[data-a="lopen"]'); cl('[data-a="lfx"]'); cl('[data-a="msend"]'); ok('회의 중 요청', S.lv.adm.fixed[0]==='sent'); cl('[data-a="lend"]'); ok('회의록', document.body.innerText.includes('조교 인사 변경을 승인함'));
// 화면 돌기
const errs=[]; ['staff','admin','member'].forEach(r=>['before','after'].forEach(p=>{ S=initState(); A.role(r); A.phase(p); (r==='staff'?['adm','tpl','buy','bid','rules']:r==='admin'?['admin','room','tpl','bid','buy','rules']:['member','room']).forEach(t=>{ try{ go({view:'committee',ctab:t}); render(); if(/undefined|NaN|\[object/.test(document.getElementById('app').innerText)) errs.push(r+p+t+' bad text'); if(document.documentElement.scrollWidth>innerWidth+1) errs.push(r+p+t+' overflow'); }catch(e){errs.push(r+p+t+' '+e.message);} }); }));
out.push('errs '+JSON.stringify(errs)); S=initState(); render(); return out.join('\n'); };
