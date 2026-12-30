/* ---------------- 실행 단계 따라가기 ---------------- */
const rq3 = () => S.reqs.find((q) => q.pid === 'c2' && q.keys.indexOf('c2-0-0') >= 0);
const rb1 = () => S.reqs.find((q) => q.pid === 'c1' && q.method === '입찰 의뢰');
const TOUR = [
  {g:'1. 사업계획서 → 사업결의 안건', who:'사업 담당자(홍길동)', t:'결의가 필요한 사업 열기', d:'전체 사업 목록 위 노란 상자에 위원회 결의가 필요한 자녀사업이 뜹니다. 아래 목록에서 「대학발전위원회 성과공유회 운영」 줄의 「계획현황」을 누르세요.',
    ok:() => S.view === 'plan' && S.pid === 'c3', go:() => go({view:'projects'}), tgt:'.prow [data-a="plan"][data-v="c3"]'},
  {who:'사업 담당자', t:'재원별 결의 안내 확인 → 안건 작성', d:'사업계획서 맨 위에 재원(교비)과 합계(500만원 이상) 때문에 행정위원회 사업결의가 필요하다는 안내가 있습니다. 「사업결의 안건 작성 (AI 초안)」을 누르세요.',
    ok:() => S.view === 'resol' && S.pid === 'c3', go:() => go({view:'plan', pid:'c3', tab:'개요'}), tgt:'[data-a="resol"][data-v="c3"]'},
  {who:'사업 담당자', t:'AI 초안 넣기', d:'지난 결의(같은 부서·비슷한 사업)와 AI 제안을 확인하고 「AI 초안 넣기」를 누르세요. 오른쪽 안건 미리보기가 사업결의 서식으로 채워집니다(업체·견적 칸 없음).',
    ok:() => S.ai.c3 && S.ai.c3.pick, go:() => go({view:'resol', pid:'c3'}), make:() => { S.ai.c3 = {pick:true}; }, tgt:'[data-a="aipick"]'},
  {who:'사업 담당자', t:'자동 점검 확인 후 공문으로 제출', d:'아래로 내려 품목 세부 명세와 자동 점검을 확인하고 「공문으로 제출」을 누르세요. 실제로는 그룹웨어 임시저장함으로 넘어가 결재를 올립니다.',
    ok:() => !!S.sub.c3, go:() => go({view:'resol', pid:'c3'}), make:() => { S.ai.c3 = {pick:true}; S.sub.c3 = true; }, tgt:'[data-a="submit"][data-v="c3"]'},
  {g:'2. 행정위원회', who:'기획처 안건 담당', t:'행정위원회 안건 목록에서 순서 확인', d:'왼쪽 메뉴 「위원회 › 행정위원회」를 누르세요. 방금 낸 안건이 정렬 규칙(직전 회의록 → 학과 → 사업승인 → … → 부서 순)에 따라 제자리에 들어가 있습니다.',
    ok:() => S.view === 'committee' && S.ctab === 'adm', go:() => go({view:'projects'}), tgt:'.sb [data-a="nav"][data-v="c:adm"]'},
  {who:'기획처 안건 담당', t:'안건집 미리보기', d:'「안건집 미리보기」 탭을 누르세요. 실제 안건 서식(표지·위원 명단·안건별 한 쪽)과 지난 학년도 검토 메모가 보입니다.',
    ok:() => S.view === 'committee' && S.ctab === 'adm' && S.atab === 'book', go:() => go({view:'committee', ctab:'adm', atab:'list'}), tgt:'[data-a="atab"][data-v="book"]'},
  {who:'위원회 관리자(기획평가팀)', t:'관리자: 접수 마감 → 순서 확정 → 안건집 발송', d:'왼쪽 「위원회 › 위원회 관리(관리자)」 화면입니다. 행정위원회 8단계 워크플로가 카드로 보입니다. 노란 테두리 버튼을 차례로 눌러 「접수 마감 → 순서 확정 → 안건집 위원 발송」까지 진행하세요.',
    ok:() => S.ad >= 4, go:() => go({view:'committee', ctab:'admin', adt:'adm', ast:null}), make:() => { S.ad = Math.max(S.ad, 4); }, tgt:'[data-a="adnext"]'},
  {who:'위원(위원02)', t:'위원: 안건 사전 열람·질의 등록', d:'「위원 화면」입니다. 행정위원회 2027-1 안건집을 안건별로 열람하고, 안건을 골라 질의를 적은 뒤 「질의 등록」을 누르세요(비우면 예시 문장). 출석 참석/불참도 응답할 수 있습니다.',
    ok:() => qList().length > 0, go:() => go({view:'committee', ctab:'member', mt:'adm'}), make:() => { const a = myAgs().find((x) => x.pid === 'c3') || myAgs()[0]; if (a) S.mc[a.id] = ['기념품 단가 근거를 설명해 주시기 바랍니다.']; }, tgt:'[data-a="mq"]'},
  {who:'위원회 관리자', t:'관리자: 회의 진행 · 결과 확정', d:'관리자 화면 「회의 진행」 단계에 출석, 위원 사전 질의, 안건별 결과가 모여 있습니다. 성과공유회 사업은 기념품 단가를 고쳐 「수정 가결」로 되어 있습니다. 「회의 종료 · 결과 확정」을 누르세요.',
    ok:() => S.phase === 'after', go:() => go({view:'committee', ctab:'admin', adt:'adm', ast:null}), make:() => { S.phase = 'after'; S.sub.c3 = true; S.ai.c3 = {pick:true}; S.ad = Math.max(S.ad, 5); }, tgt:'[data-a="adnext"]'},
  {who:'기획처 안건 담당', t:'회의록 확인', d:'「회의록 미리보기」 탭을 누르세요. 안건-NN이 행정27-01-NN으로, 「제안함」이 「승인함」으로 바뀌고, 불참 위원은 이중 취소선, 고친 금액은 취소선 + 파란 글씨입니다.',
    ok:() => S.phase === 'after' && S.view === 'committee' && S.ctab === 'adm' && S.atab === 'min', go:() => go({view:'committee', ctab:'adm', atab:'list'}), tgt:'[data-a="atab"][data-v="min"]'},
  {who:'위원회 관리자', t:'관리자: 회의록 확정 → 전자서명 → 결의 통보', d:'관리자 화면으로 돌아가 「회의록 확정 → 서명 완료 처리 → 결의 통보」를 차례로 누르세요. 전자서명은 모두싸인 임시저장까지만 합니다. 통보가 끝나면 사업계획서에 결의번호가 붙고 구매요청이 열립니다.',
    ok:() => S.ad >= 8, go:() => go({view:'committee', ctab:'admin', adt:'adm', ast:null}), make:() => { S.ad = 8; }, tgt:'[data-a="adnext"]'},
  {g:'3. 구매요청 (2천만원 이하 수의계약)', who:'사업 담당자', t:'사업계획서에서 구매·입찰 안내 보기', d:'「2027 대학발전계획 백서 제작」 사업계획서를 엽니다(1.4. 가결). 「위원회 결의」 탭을 누르면 산출근거 품목마다 집행 방법이 나옵니다: 백서 인쇄물 구입(물품 11,400,000원)과 편집디자인 외주용역(4,400,000원)은 모두 구매요청(수의계약)입니다.',
    ok:() => S.phase === 'after' && S.view === 'plan' && S.pid === 'c2' && S.tab === '위원회 결의', go:() => go({view:'plan', pid:'c2', tab:'개요'}), tgt:'[data-a="tab"][data-v="위원회 결의"]'},
  {who:'사업 담당자', t:'물품 구입 구매요청 열기 (백서 인쇄물)', d:'「백서 인쇄물 300부 구입」(물품, 11,400,000원 · 추정가격 2천만원 이하 → 수의계약) 줄의 「구매요청」을 누르세요. AION 공문 화면이 열리고 승인된 품목·금액과 사업계획서 산출내역이 자동으로 들어갑니다. 편집디자인 외주용역은 계약 구분이 달라 같은 방법으로 구매요청서를 따로 씁니다.',
    ok:() => !!rq3(), go:() => go({view:'plan', pid:'c2', tab:'위원회 결의'}), make:() => { if (!rq3()) newReq('c2-0-0', 'buy'); }, tgt:'[data-a="rnew"][data-v="c2-0-0|buy"]'},
  {who:'사업 담당자', t:'본견적 1부 + 비교견적 2부 첨부', d:'오른쪽 작성 칸의 「본견적 1 + 비교견적 2 첨부(예시)」를 누르세요. 구매요청과 입찰요청에는 본견적 1부와 비교견적 2부가 들어갑니다. 견적서에서 업체명·금액을 읽어 왼쪽 공문의 「라. 업체 선정」 표가 행정위원회 안건처럼 채워집니다.',
    ok:() => rq3() && rq3().quotes.length >= 3, go:() => { go({view:'req', rid:rq3().id}); }, make:() => { const q = rq3(); if (q.quotes.length < 3) A.rq2(String(q.id)); }, tgt:'[data-a="rq2"]'},
  {who:'사업 담당자', t:'납품 희망일·장소 입력 후 보내기', d:'희망일(사업기간 안, 예: 2027-07-01)과 납품 장소를 넣으면 자동 점검이 모두 통과하고 「구매요청 공문 보내기」가 켜집니다. 눌러 보내세요. 공문의 「회의록 보기」·「사업계획서 보기」 링크도 눌러 보세요.',
    ok:() => rq3() && rq3().status !== 'draft', go:() => go({view:'req', rid:rq3().id}), make:() => { const q = rq3(); q.need = q.need || '2027-07-01'; q.place = q.place || '기획팀(본관)'; q.status = 'sent'; }, tgt:'[data-a="rsend"]'},
  {who:'구매팀', t:'구매팀 접수 → 계약·발주 → 검수 (시연)', d:'오른쪽 「진행」 칸의 시연 버튼을 차례로 누르세요. 부서 결재 → 구매팀 접수 → 계약·발주 → 검수 완료로 넘어갑니다.',
    ok:() => rq3() && rq3().status === 'end', go:() => go({view:'req', rid:rq3().id}), make:() => { rq3().status = 'end'; }, tgt:'[data-a="rnext"]'},
  {g:'4. 입찰요청 → 구매입찰위원회', who:'사업 담당자', t:'마스터플랜 용역 입찰요청 열기', d:'「미래캠퍼스 마스터플랜 수립 용역」(121,000,000원, 추정가격 1억원 초과 → 입찰) 줄의 「입찰요청」을 누르세요.',
    ok:() => !!rb1(), go:() => go({view:'plan', pid:'c1', tab:'위원회 결의'}), make:() => { if (!rb1()) newReq('c1-0-0', 'bid'); }, tgt:'[data-a="rnew"][data-v="c1-0-0|bid"]'},
  {who:'사업 담당자', t:'입찰 조건 입력 후 보내기', d:'희망일(예: 2027-03-01), 납품 장소, 입찰방법, 참가자격을 넣고, 「본견적 1 + 비교견적 2 첨부(예시)」(예정가격 조사용)와 「과업지시서 추가」를 누른 뒤 「입찰 의뢰 공문 보내기」를 누르세요.',
    ok:() => rb1() && rb1().status !== 'draft', go:() => go({view:'req', rid:rb1().id}), make:() => { const q = rb1(); q.need = q.need || '2027-03-01'; q.place = q.place || '기획팀'; q.bidHow = q.bidHow || '제한경쟁입찰'; q.bidCond = q.bidCond || '최근 3년 대학 캠퍼스 마스터플랜 용역 실적 1건 이상'; if (q.quotes.length < 3) A.rq2(String(q.id)); if (!q.files.some((f) => f.indexOf('과업지시서') >= 0)) q.files.push('과업지시서.pdf'); q.status = 'sent'; }, tgt:'[data-a="rsend"]'},
  {who:'구매팀(구매입찰위원회 서기)', t:'관리자: 구매입찰위원회 워크플로 확인', d:'「위원회 관리(관리자)」에서 「구매입찰위원회」 탭을 누르세요. 입찰요청이 「요청 도착 → 구매팀 접수·예정가격 검토 → 입찰 승인 → 공고·개찰 → 낙찰 승인 → 계약 통보」 칸반에 놓입니다.',
    ok:() => S.view === 'committee' && S.ctab === 'admin' && S.adt === 'bid' && rb1() && rb1().status !== 'draft', go:() => go({view:'committee', ctab:'admin'}), tgt:() => S.view === 'committee' && S.ctab === 'admin' ? '[data-a="adt"][data-v="bid"]' : '.sb [data-a="nav"][data-v="c:admin"]'},
  {who:'구매팀 · 구매입찰위원회', t:'입찰 승인 → 개찰 → 낙찰 승인 → 계약 (시연)', d:'칸반 카드의 버튼을 차례로 누르세요. 구매팀 접수 → 입찰 승인(위원회) → 공고·개찰 → 낙찰 승인(위원회) → 계약 순서입니다. 낙찰 승인 뒤 「구매입찰위원회」 탭 「입찰 결과」에도 안건이 생깁니다.',
    ok:() => rb1() && rb1().status === 'order', go:() => go({view:'committee', ctab:'admin', adt:'bid'}), make:() => { rb1().status = 'order'; }, tgt:'[data-a="rnext"]'},
  {who:'위원(위원02)', t:'위원: 구매입찰위원회 안건 열람', d:'「위원 화면」에서 구매입찰위원회 2027-1 카드의 「열기」를 누르세요. 입찰 승인·입찰 결과 안건을 열람합니다.',
    ok:() => S.view === 'committee' && S.ctab === 'member' && S.mt === 'bid', go:() => go({view:'committee', ctab:'member'}), tgt:() => S.view === 'committee' && S.ctab === 'member' ? '[data-a="mt"][data-v="bid"]' : '.sb [data-a="nav"][data-v="c:member"]'}
];
['staff','staff','staff','staff','admin','admin','admin','member','admin','admin','admin','staff','staff','staff','staff','staff','staff','staff','admin','admin','member'].forEach((r, i) => { TOUR[i].r = r; delete TOUR[i].g; });
TOUR[4].go = () => go({view:'committee', ctab:'admin'});
TOUR[18].ok = () => S.view === 'committee' && S.ctab === 'admin' && S.adt === 'bid';
TOUR[18].d = '「위원회 관리」에서 「구매입찰위원회」 탭을 누르세요. 입찰요청이 「요청 도착 → 구매팀 접수·예정가격 검토 → 입찰 승인 → 공고·개찰 → 낙찰 승인 → 계약 통보」 칸반에 놓입니다.';
TOUR[19].tgt = () => rb1() && rb1().status !== 'draft' ? '[data-a="rnext"]' : '[data-a="bdemo"]';
TOUR[19].d = '입찰요청이 아직 없으면 「예시 입찰요청 받기」를 누르세요. 그다음 칸반 카드 버튼을 차례로 누릅니다: 구매팀 접수 → 입찰 승인(위원회) → 공고·개찰 → 낙찰 승인(위원회) → 계약.';
TOUR[19].make = () => { A.bdemo(); rb1().status = 'order'; };
TOUR[20].ok = () => S.view === 'committee' && S.ctab === 'member' && S.mt === 'bid' && rb1() && rb1().status !== 'draft';
TOUR[20].tgt = () => S.ctab === 'member' && S.mt === 'bid' ? '[data-a="bdemo"]' : '[data-a="mt"][data-v="bid"]';
TOUR[20].d = '구매입찰위원회 2027-1 카드의 「열기」를 누르세요. 안건이 없으면 「예시 안건 받기」를 눌러 입찰 승인 안건을 열람합니다.';
TOUR[20].make = () => { A.bdemo(); };
TOUR.splice(11, 0, {r:'staff', who:'사업 담당자', t:'결의 결과 받기 (회의 이후로 넘기기)', d:'회의 진행은 관리자·위원 영역에서 합니다. 담당자는 결의 통보를 받으면 됩니다. 아래 「결의 후(2027.1.4. 가결)」를 눌러 통보받은 시점으로 넘어가세요.',
  ok:() => S.phase === 'after', go:() => go({view:'projects'}), make:() => { S.phase = 'after'; S.ad = 8; S.sub.c3 = true; S.ai.c3 = {pick:true}; }, tgt:'.mock [data-a="phase"][data-v="after"]'});
TOUR.splice(21, 0,
  {r:'member', who:'위원(위원02)', t:'위원: 출석 응답', d:'행정위원회 2027-1 카드에서 「참석」을 누르세요. 응답은 관리자 「회의 진행」의 출석에 반영됩니다.',
    ok:() => !!S.att.adm, go:() => go({view:'committee', ctab:'member', mt:'adm'}), make:() => { S.att.adm = '참석'; }, tgt:'[data-a="att"][data-v="adm|참석"]'},
  {r:'member', who:'위원(위원02)', t:'위원: 회의 뒤 회의록 확인', d:'회의가 끝난 시점으로 넘기려면 아래 「결의 후」를 누르세요. 그러면 같은 자리에 회의록이 보이고, 「회의록 확인」을 누르면 확인이 남습니다.',
    ok:() => S.mok, go:() => go({view:'committee', ctab:'member', mt:'adm'}), make:() => { S.phase = 'after'; S.ad = 8; S.mok = true; }, tgt:() => S.ad < 5 ? '.mock [data-a="phase"][data-v="after"]' : '[data-a="mok"]'});
const RN = {staff:'사업 담당자', admin:'위원회 관리자', member:'위원'};
const roleSteps = () => TOUR.map((t, i) => i).filter((i) => TOUR[i].r === S.role);
function tourEval() {
  TOUR.forEach((s, i) => { if (!S.tp[i]) { try { if (s.ok()) S.tp[i] = true; } catch (e) {} } });
  const c = TOUR.findIndex((s, i) => !S.tp[i] && s.r === S.role);
  if (c !== S._cur) { S._cur = c; S._scr = true; }
}
function tourMark() {
  if (!S.tour) return; const s = TOUR[S._cur]; if (!s) return;
  const el = document.querySelector(typeof s.tgt === 'function' ? s.tgt() : s.tgt);
  if (!el) { const g = document.querySelector('.tour [data-a="tgo"]'); if (g) { g.classList.add('tgt'); g.textContent = '다음 화면으로 이동'; } return; }
  el.classList.add('tgt');
  if (S._scr) { S._scr = false; const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 70) el.scrollIntoView({block:'center'}); }
}
function tourJump(i) {
  const r = TOUR[i].r;
  for (let k = 0; k < i; k++) if (TOUR[k].r === r) { if (TOUR[k].make) TOUR[k].make(); S.tp[k] = true; }
  for (let k = i; k < TOUR.length; k++) if (TOUR[k].r === r) delete S.tp[k];
  TOUR[i].go();
}
