/* ---------------- 옆 안내 ---------------- */
const GD = {
  dash:['대시보드', '할 일과 최근 회의록을 모아 봅니다.', [['할 일 숫자를 누르면 그 화면으로', '.dtd'], ['최근 회의록', '[data-a="agot"]']]],
  projects:['전체 사업', '위원회 결의가 필요한 사업을 자동으로 찾아 줍니다.', [['결의 필요 알림', '[data-a="resol"]'], ['계획현황 → 안건 작성', '.prow [data-a="plan"]']]],
  plan:['사업계획서', '재원과 합계로 결의 대상과 위원회가 정해집니다.', [['「위원회 결의」 탭: 품목별 구매·입찰 구분', '[data-a="tab"][data-v="위원회 결의"]']]],
  resol:['사업결의 안건 작성', '계획서 내용을 실제 안건 서식으로 옮깁니다.', [['지난 결의를 참고한 AI 초안', '[data-a="aipick"], .sim'], ['안건 미리보기', '.paper'], ['점검 통과 뒤 제출', '[data-a="submit"]']]],
  agenda:['안건 상세', '승인 여부와 품목별 집행 방법을 봅니다.', [['집행 방법', 'table.tb'], ['안건 본문', '.paper']]],
  req:['구매·입찰 요청서', '승인된 품목과 금액이 자동으로 들어갑니다.', [['본견적 1부 + 비교견적 2부', '[data-a="rq2"]'], ['보내기·진행 상태', '[data-a="rsend"], [data-a="rnext"]']]],
  adm:['행정위원회', '접수된 안건이 규칙대로 자동 정렬됩니다.', [['순서: 학과 → 성격 → 부서', 'table.tb'], ['안건집: 실제 서식', '[data-a="atab"][data-v="book"]'], ['회의록: 결의번호·승인함으로 변환', '[data-a="atab"][data-v="min"]']]],
  tpl:['담당 부서 안건', '시설 사용·조교 인사·해외 출장은 지정 담당자만 씁니다.', [['로그인한 사람에 따라 잠김', '.tcard, [data-a="perm"]'], ['전자결재 결의를 표로 불러오기', '[data-a="tall"]']]],
  buy:['구매요청', '승인된 품목 중 수의계약 대상을 모읍니다.', [['한 품목씩 요청서 작성', '[data-a="rnew"]'], ['금액별 기준', '.tier']]],
  bid:['구매입찰위원회', '입찰 승인과 낙찰 승인만 따로 다룹니다.', [['입찰 승인 → 입찰 결과', '[data-a="btab"]']]],
  arc:['회의록 보관함', '2023학년도부터의 결의를 찾아봅니다.', [['안건·부서·결의번호 검색', '#arq'], ['공개 범위 관리(관리자)', '[data-a="ac"][data-v="mng"]']]],
  rules:['규정 정비안', '바꿔야 할 조문을 현행과 나란히 봅니다.', []],
  admin:['위원회 관리', '접수부터 결의 통보까지 8단계를 차례로 넘깁니다.', [['단계 카드', '.stg'], ['다음 단계로', '[data-a="adnext"]'], ['보완 요청: 쪽지·메일·수톡', '[data-a="sup"]']]],
  room:['회의실', '공고, Zoom, 표결, 회의록이 한 화면에서 이어집니다.', [['공고 메일', '[data-a="lnot"]'], ['회의 열기·입장', '[data-a="lopen"], [data-a="ljoin"], [data-a="ldemo"]'], ['진행 중 안건', '.rdoc'], ['표결', '[data-a="lv"], [data-a="lvote"]']]],
  member:['위원 화면', '안건을 미리 읽고 질의를 남깁니다.', [['출석 응답', '[data-a="att"]'], ['안건 고르기', '.mlist'], ['질의 등록', '[data-a="mq"]']]]
};
const gdKey = () => S.view === 'committee' ? (S.ctab === 'new' && S.nc ? 'newc' : S.ctab) : S.view;
function guideBox() {
  const g = GD[gdKey()]; if (!g) return '';
  return '<div class="gbx"><small>지금 보는 화면</small><h4>' + g[0] + '</h4><p>' + g[1] + '</p>' + g[2].map((x, i) => [x, i]).map(([x, i]) => '<button data-a="gpt" data-v="' + i + '"><i>' + (i + 1) + '</i>' + x[0] + '</button>').join('') + '</div>';
}
function gMark() {
  document.querySelectorAll('.tour .gbx button').forEach((b) => { const e = GD[gdKey()][2][+b.dataset.v]; if (!document.querySelector('main ' + e[1].split(', ').join(', main '))) b.remove(); });
  document.querySelectorAll('.tour .gbx button i').forEach((e, i) => { e.textContent = i + 1; });
  if (S._hl == null) return; const g = GD[gdKey()], x = g && g[2][S._hl]; S._hl = null; if (!x) return;
  const el = document.querySelector('main ' + x[1].split(', ').join(', main ')); if (!el) return;
  el.classList.add('hlon'); const r = el.getBoundingClientRect(); if (r.top < 80 || r.top > innerHeight - 160) el.scrollIntoView({block:r.height > innerHeight * .6 ? 'start' : 'center'});
}
function stepBox() { const cur = Math.min(S.ad, 7), sel = S.ast == null ? cur : S.ast; return '<div class="sts"><small>진행 단계</small>' + ADM_ST.map((st, i) => { const z = i < S.ad ? '완료' : i === S.ad ? '진행 중' : '대기'; return '<button class="' + (i < S.ad ? 'dn' : i === S.ad ? 'nw' : '') + (i === sel ? ' sl' : '') + '"' + (i === sel ? ' aria-current="step"' : '') + ' data-a="ast" data-v="' + i + '"><i>' + (i < S.ad ? '✓' : i + 1) + '</i><span>' + st[0] + '</span><em>' + z + '</em></button>'; }).join('') + '</div>'; }
function tourPanel() {
  const RS = roleSteps(), n = RS.filter((i) => S.tp[i]).length, c = S._cur, s = TOUR[c];
  let h = '<aside class="tour"><div class="th"><div class="row jb"><b>' + RN[S.role] + ' 안내</b><button class="btn o sm" data-a="tour">닫기</button></div><div class="pb"><i style="width:' + Math.round(n / RS.length * 100) + '%"></i></div></div><div class="tbd">' + guideBox();
  if (gdKey() === 'admin') h += stepBox();
  if (s) h += '<div class="cur"><div class="no">다음 할 일 ' + (RS.indexOf(c) + 1) + ' / ' + RS.length + '</div><h4>' + esc(s.t) + '</h4><p>' + esc(s.d) + '</p><div class="row">' + B('화면으로 가기', 'tgo', null, 'bl sm') + B('건너뛰기', 'tskip', null, 'o sm') + '</div></div>';
  else h += '<div class="tdone"><b>단계를 모두 마쳤습니다.</b><div class="row" style="margin-top:8px">' + ROLES.filter((r) => r[0] !== S.role).map((r) => B(r[1] + ' 보기', 'role', r[0], 'o sm')).join('') + '</div></div>';
  return h + '<button class="tlt" data-a="tls" aria-expanded="' + !!S.tls + '">' + (S.tls ? '전체 단계 접기' : '전체 단계 보기') + '</button>' + (S.tls ? '<div class="ls">' + RS.map((i, k) => '<button class="st' + (S.tp[i] ? ' dn' : i === c ? ' on' : '') + '" data-a="tjump" data-v="' + i + '"><span class="k">' + (S.tp[i] ? '✓' : k + 1) + '</span><span>' + esc(TOUR[i].t) + '</span></button>').join('') + '</div>' : '') + '</div></aside>';
}
[['결의가 필요한 사업 열기', '성과공유회 줄의 「계획현황」을 누르세요.'],
 ['안건 작성 시작', '「사업결의 안건 작성」을 누르세요.'],
 ['AI 초안 넣기', '「AI 초안 넣기」를 누르면 오른쪽 안건이 채워집니다.'],
 ['점검 확인 후 제출', '「공문으로 제출」을 누르세요. 결재는 그룹웨어에서 올립니다.'],
 ['보완 요청 보내기', '안건의 「보완 요청」을 누르고 쪽지·메일로 보내세요.'],
 ['안건 순서 확인', '왼쪽 메뉴에서 「행정위원회」를 누르세요.'],
 ['안건집 미리보기', '「안건집 미리보기」 탭을 누르세요.'],
 ['접수 마감 → 안건집 발송', '노란 테두리 버튼을 차례로 누르세요.'],
 ['안건 읽고 질의 남기기', '안건을 고르고 「질의 등록」을 누르세요.'],
 ['회의 열고 진행하기', '공고 → 회의 열기 → 종료 순서로 노란 테두리를 누르세요.'],
 ['회의 결과 확정', '결과를 확인하고 「회의 종료 · 결과 확정」을 누르세요.'],
 ['회의록 확인', '「회의록 미리보기」 탭을 누르세요.'],
 ['회의록 확정 → 서명 → 통보', '차례로 누르세요. 통보하면 구매요청이 열립니다.'],
 ['담당 부서 안건 제출', '담당자로 바꿔 자료를 불러오고 제출하세요.'],
 ['결의 결과 받기', '검은 막대의 「결의 후」를 누르세요.'],
 ['품목별 구매·입찰 확인', '백서 사업의 「위원회 결의」 탭을 누르세요.'],
 ['구매요청 열기', '백서 인쇄물 줄의 「구매요청」을 누르세요.'],
 ['견적서 붙이기', '본견적 1부와 비교견적 2부를 붙이세요.'],
 ['납품 희망일·장소 넣고 보내기', '두 칸을 채우고 「보내기」를 누르세요.'],
 ['접수 → 발주 → 검수', '「진행」 칸의 버튼을 차례로 누르세요.'],
 ['입찰요청 열기', '마스터플랜 용역 줄의 「입찰요청」을 누르세요.'],
 ['입찰 조건 넣고 보내기', '빈 칸과 첨부를 채우고 보내세요.'],
 ['입찰 진행판 보기', '「구매입찰위원회」 탭을 누르세요.'],
 ['입찰 승인 → 낙찰 승인', '카드의 버튼을 차례로 누르세요.'],
 ['출석 응답', '「참석」을 누르세요.'],
 ['회의 입장 · 투표', '입장한 뒤 찬성·반대·기권을 누르세요.'],
 ['회의록 확인', '「결의 후」를 누른 뒤 「회의록 확인」을 누르세요.'],
 ['입찰 안건 읽기', '구매입찰위원회 카드의 「열기」를 누르세요.'],
 ['이전 결의 찾기', '회의를 누르고 안건을 열어 보세요.'],
 ['보관함 관리', '「보관함 관리」를 누르세요.']].forEach((x, i) => { TOUR[i].t = x[0]; TOUR[i].d = x[1]; });

