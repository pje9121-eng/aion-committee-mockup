/* ---- 따라가기 안내 고침 ---- */
(() => {
  const T = (n) => TOUR.find((t) => t.t === n), adm = (i) => () => go({view:'committee', ctab:'admin', ast:i});
  let t = T('안건 순서 확인'); t.d = '이 패널에서 3단계 「검토·순서 확정」을 누르세요.'; t.ok = () => S.role === 'admin' && S.ctab === 'admin' && S.ast === 2; t.go = adm(null); t.tgt = '[data-a="ast"][data-v="2"]';
  t = T('안건집 미리보기'); t.d = '이 패널에서 4단계 「안건집 발송」을 누르세요.'; t.ok = () => S.role === 'admin' && S.ctab === 'admin' && S.ast === 3; t.go = adm(null); t.tgt = '[data-a="ast"][data-v="3"]';
  t = T('접수 마감 → 안건집 발송'); { const o = t.go; t.go = adm(null); t.tgt = () => document.querySelector('main [data-a="adnext"]') ? '[data-a="adnext"]' : '[data-a="ast"][data-v="' + Math.min(S.ad, 7) + '"]'; }
  t = T('회의 결과 확정'); t.go = adm(null); t.tgt = () => document.querySelector('main [data-a="adnext"]') ? '[data-a="adnext"]' : '[data-a="ast"][data-v="' + Math.min(S.ad, 7) + '"]';
  t = T('회의록 확인'); const rec = TOUR.filter((x) => x.t === '회의록 확인' && x.r === 'admin')[0] || t; rec.d = '이 패널에서 6단계 「회의록 작성」을 누르세요.'; rec.ok = () => S.role === 'admin' && S.phase === 'after' && S.ctab === 'admin' && S.ast === 5; rec.go = adm(null); rec.tgt = '[data-a="ast"][data-v="5"]';
  t = T('회의록 확정 → 서명 → 통보'); t.t = '서명 → 회의록 배포와 다음 회의 공고'; t.d = '서명을 마친 뒤 마지막 단계에서 회의록과 다음 회의 일정을 한 번에 보내세요.'; t.go = adm(null); t.make = () => { S.ad = 8; nx().sent = true; };
  t.tgt = () => S.modal && S.modal.t === 'dist' ? '[data-a="dsend"]' : document.querySelector('main [data-a="adnext"]') ? '[data-a="adnext"]' : document.querySelector('main [data-a="dopen"]') ? 'main [data-a="dopen"]' : '[data-a="ast"][data-v="' + Math.min(S.ad, 7) + '"]';
  t = T('입찰 진행판 보기'); t.d = '왼쪽 메뉴에서 「구매입찰위원회」를 누르세요.'; t.ok = () => S.role === 'admin' && S.view === 'committee' && S.ctab === 'bid'; t.go = () => go({view:'committee', ctab:'admin'}); t.tgt = '.sb [data-a="nav"][data-v="c:bid"]';
  t = T('입찰 승인 → 낙찰 승인'); t.go = () => go({view:'committee', ctab:'bid', bat:'kb'});
  t = T('회의 열고 진행하기'); t.d = '회의 열기 → 표결 → 종료 순서로 노란 테두리를 누르세요.';
  t = T('입찰 조건 넣고 보내기'); t.d = '입찰방법을 고르고 참가자격 조건을 켠 뒤 첨부하고 보내세요.';
  TOUR.forEach((x) => { if (x.t === '다른 안건도 AION에서 쓰기') x.d = '「사업 승인」을 고르고 가져온 뒤 제출하세요.'; if (x.t === '보관함 관리') x.d = '「보관함 관리」를 누르세요. 모든 결의는 교직원 누구나 봅니다.'; });
})();
GD.admin = ['행정위원회', '접수부터 회의록 배포까지 8단계를 차례로 넘깁니다.', [['다음 단계로', '[data-a="adnext"], [data-a="dopen"]'], ['보완 요청: 쪽지·메일·수톡', '[data-a="sup"]']]];
GD['new'][1] = '모든 안건은 여기서 씁니다. 일부 안건은 담당 부서만 제안하고, 결의는 모두가 봅니다.';
GD.bid[2] = [['진행판과 안건 보기', '[data-a="bat"], [data-a="btab"]']];
GD.arc = ['회의록 보관함', '교직원 누구나 2023학년도부터의 결의를 봅니다.', [['안건·부서·결의번호 검색', '#arq'], ['골라서 PDF로 받기', '[data-a="pson"]'], ['공개·회의일 관리(관리자)', '[data-a="ac"][data-v="mng"]']]];
GD.room[2] = [['참석 응답 현황', '.rsum'], ['회의 열기·입장', '[data-a="lopen"], [data-a="ljoin"], [data-a="ldemo"]'], ['진행 중 안건', '.rdoc'], ['표결', '[data-a="lv"], [data-a="lvote"]']];
GD.req[2] = [['수량·단가를 바꾸면 계획서 수정으로', '.edt'], ['참가자격 고르기', '.bcl'], ['본견적 1부 + 비교견적 2부', '[data-a="rq2"]'], ['그룹웨어에서 보이는 모습', '[data-a="gwdoc"]'], ['보내기·진행 상태', '[data-a="rsend"], [data-a="rnext"]']];
S = initState(); try { const o = JSON.parse(localStorage.getItem('aion-nd2')); if (o && Array.isArray(o.nd) && o.nd.every((d) => TY[d.ty] && d.by && d.files && d.log)) { S.nd = o.nd; S.ns = o.ns; } } catch (e) {} render();
