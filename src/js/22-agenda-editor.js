/* ---------------- 안건 쓰기(종류별 타일 → 작성 화면 → 실제 서식) ---------------- */
const CMT = {adm:'행정위원회', bid:'구매입찰위원회', inn:'대학혁신운영위원회', reg:'규정심의위원회'};
const NCL = [['min', /직전 ?회의록|회의록 승인/], ['bid', /입찰|낙찰/], ['assistant', /조교/], ['trip', /출장/], ['facility', /(시설|장소|차량).{0,4}사용|대관/],
  ['comm', /제위원회|제 위원회|위원 ?(구성|위촉|변경|선임)|위원회 ?(구성|위원)/], ['org', /조직|직제|개편|TFT|추진단|TF|신설|학사구조/], ['rule', /규정|규칙|지침|내규|세칙|학칙|정관/],
  ['post', /보직|채용|휴직|복직|사직|승진|겸직|임용|임명|인사 ?발령|파견|편제정원|초빙/], ['fin', /결산|예산|기금|등록금|전용/], ['svc', /유지 ?보수|유지 ?관리/],
  ['work', /공사|보수(?!교육)|수리|환경 ?개선|철거|정비|리모델링|방수|설치/], ['svc', /용역|위탁|계약|보험|공제|업체 ?선정|협약|임차|렌탈/], ['goods', /구입|구매|교체|도입|제작|구독|갱신|라이선스|발간|인쇄/], ['event', /./]];
const nCls = (t) => NCL.find((r) => r[1].test(t))[0];
const NCT = {}; ARC.forEach((m) => m.items.forEach((x) => { const k = nCls(x.t); NCT[k] = (NCT[k] || 0) + 1; if (/수정 ?결의/.test(x.t)) NCT.rev = (NCT.rev || 0) + 1; }));
/* 작성 칸: [이름, 라벨, 도움말, 여러 줄] */
const F0 = {purpose:['purpose', '사업목적', '왜 하는지 한두 문장', 1], target:['target', '사업대상', '예: 재학생 120명'], when:['when', '일정/장소', '예: 2027.5.20.(목)/ 장근청홀'], effect:['effect', '기대효과', '무엇이 좋아지는지', 1], scope:['scope', '공사범위', '예: 본관 201호 도장, 조명 교체'], term:['term', '계약기간', '예: 2027.3.1.~2028.2.29. [12개월]'], next:['next', '향후계획', '결과를 어디에 보고하는지'],
  code:['code', '사업승인 결의', '예: 행정27-01-05'], bcode:['bcode', '입찰승인 결의', '예: 평가27-01-01'], cont:['cont', '사업내용', '무엇을 입찰하는지', 1],
  method:['method', '입찰방법', '', 0, ['제한경쟁입찰', '일반경쟁입찰', '지명경쟁입찰', '협상에 의한 계약']], cond:['cond', '참가자격', '예: 최근 3년 같은 용역 실적 1건 이상'], open:['open', '입찰일정', '예: 공고 2027.2.1.~2.11., 개찰 2027.2.12.(금)'],
  judge:['judge', '낙찰자 결정방법', '', 0, ['가격평가(80%) + 기술능력평가(20%)', '기술능력평가(80%) + 가격평가(20%)', '가격평가(100%)']], lim:['lim', '승인 금액(원, VAT포함)', '예: 121000000'], acc:['acc', '계정과목', '예: 일반용역비(기획팀)'], why:['why', '한 곳만 참가한 까닭', '예: 1차·2차 공고 유찰, 적격심사 뒤 선정']};
const TY = {
  event:{n:'사업 승인', d:'행사, 물품, 용역, 공사를 가리지 않고 사업 단위로 승인받습니다', k:'사업승인', biz:1, f:['purpose', 'target', 'when', 'effect'],
    ex:{title:'2027학년도 기획처 성과관리 워크숍 운영', plan:'2027 대학발전계획 성과관리', purpose:'부서별 성과지표 담당자의 이해를 높이고 다음 학년도 목표를 함께 정하고자 함', target:'부서별 성과지표 담당자 60명', when:'2027.4.15.(목) [1일]/ 국제교육관 장근청홀', effect:'지표 관리 오류를 줄이고 부서 간 협업을 넓힘', s:'2027-03', e:'2027-04', fund:'교비', rows:[['행사비', '외부 강사료', 2, '명', 500000], ['행사비', '식비', 60, '명', 15000], ['행사비', '교재 제작', 60, '부', 12000], ['행사비', '기념품', 60, '개', 50000]]}},
  goods:{n:'물품 구입·제작', d:'기자재, 비품, 인쇄물, 프로그램 구입', k:'사업승인', biz:1, f:['purpose', 'target', 'effect'],
    ex:{title:'2027학년도 대학 요람 제작', plan:'2027 대학발전계획 성과관리', purpose:'교육과정과 학사 안내를 담은 요람을 만들어 교내외에 배포하고자 함', target:'교직원, 유관기관', effect:'대학 정보를 정확하게 제공함', s:'2027-02', e:'2027-03', fund:'교비', rows:[['인쇄비', '요람 인쇄', 400, '부', 18000], ['인쇄비', '편집 디자인', 1, '식', 1800000]]}},
  work:{n:'공사·시설 개선', d:'보수, 방수, 도장, 환경 개선', k:'사업승인', biz:1, f:['purpose', 'scope', 'target', 'effect'],
    ex:{title:'본관 회의실 환경 개선 공사', plan:'건축물 관리', purpose:'낡은 회의실의 조명과 벽면을 고쳐 회의 환경을 개선하고자 함', scope:'본관 회의실 도장, 조명 교체, 전기 배선', target:'회의실 이용 교직원', effect:'안전사고를 막고 이용 만족도를 높임', s:'2027-02', e:'2027-03', fund:'교비', rows:[['건축물관리비', '도장 공사', 1, '식', 4200000], ['건축물관리비', '조명 교체', 24, '개', 150000], ['건축물관리비', '전기 배선', 1, '식', 2400000]]}},
  svc:{n:'용역·유지보수', d:'유지보수, 위탁, 보험, 연간 계약', k:'사업승인', biz:1, f:['purpose', 'target', 'term', 'effect'],
    ex:{title:'2027학년도 성과관리 시스템 유지보수', plan:'2027 대학발전계획 성과관리', purpose:'성과관리 시스템을 끊김 없이 운영하고자 함', target:'전 부서 성과 담당자', term:'2027.3.1.~2028.2.29. [12개월]', effect:'장애 시간을 줄이고 자료를 안전하게 보관함', s:'2027-03', e:'2028-02', fund:'교비', rows:[['일반용역비', '시스템 유지보수', 12, '개월', 900000]]}},
  facility:{n:'시설·차량 사용', d:'강당, 강의실, 운동장, 차량', tk:1}, assistant:{n:'조교 인사', d:'임용, 연장, 사직', tk:1}, trip:{n:'교원 해외 출장', d:'학회, 연구, 자매대학 방문', tk:1},
  post:{n:'보직 임명', d:'학부장, 주임교수, 센터장', k:'보직', ask:1, tt:'보직 임명', cols:['학과', '직 책', '이름', '기 간', '비 고'], ex:{rows:[['○○학과', '학과장', '김교수', '2027.3.1.~2029.2.28.', ''], ['○○연구소', '소장', '이교수', '2027.3.1.~2029.2.28.', '겸직']]}},
  org:{n:'조직개편·TFT', d:'부서 신설, 추진단, TFT 구성', k:'조직·TFT', org:1, f:['purpose', 'next'], cols:['구분', '소속/직위', '명단'],
    ex:{title:'성과관리 체계 개선 TFT 구성', purpose:'부서별 성과지표를 다시 정리하고 관리 절차를 하나로 모으고자 함', next:'2027년 6월 행정위원회에 결과 보고', s:'2027-01', e:'2027-05', rows:[['위원장', '기획처장', '위원02'], ['위원', '기획처 기획팀/ 팀장', '위원05'], ['위원', '교수대표(1)', '○○○']]}},
  comm:{n:'위원회 구성·위원', d:'위원회 신설, 위원 변경', k:'위원회', ask:1, tt:'제위원회 위원 구성 변경', cols:['위원회명', '위원(기존)', '위원(변경)', '기능', '담당부서'], ex:{rows:[['정보공개심의위원회', '사무처장(위원장), 총무인사팀장', '사무처장(위원장), 총무인사팀장, 기획팀장', '정보공개 여부 심의', '총무인사팀']]}},
  rule:{n:'규정 개정 승인', d:'규정심의위원회를 마친 규정', k:'규정', ask:1, tt:'규정 개정', cols:['규심위 번호', '규정명/내용', '주요내용', '주관부서'], ex:{rows:[['26-07-01', '행정위원회 규정', '개정', '기획처 기획팀'], ['26-07-02', '구매업무 규정', '개정', '재무처 구매팀']]}},
  fin:{n:'예산·기금 변경', d:'예산 전용, 결산, 기금 목적 변경', k:'재정', tt:'2027학년도 교비회계 예산 전용', cols:['항목', '기존', '변경', '사유'], ex:{rows:[['인쇄비(기획팀)', '15,000,000', '12,000,000', '전자책 전환에 따른 절감'], ['행사비(기획팀)', '5,000,000', '8,000,000', '성과관리 워크숍 확대']]}},
  rev:{n:'지난 결의 고치기', d:'승인받은 안건의 금액·일정 변경', k:'사업승인', rev:1, cols:['항목', '기존', '변경', '사유'], ex:{code:'행정26-14-04', title:'삼육대학교 120주년 미래비전 캠퍼스 기획 설계 업체 선정', rows:[['사업기간', '2026.10.~12.', '2026.10.~2027.2.', '현장 조사 기간 연장']]}},
  reg:{n:'규정 제정·개정 심의', d:'규정을 만들거나 고칠 때 먼저', c:'reg', k:'규정', tt:'규정 개정 심의', cols:['규정명', '조항', '현행', '개정안', '사유'], ex:{rows:[['행정위원회 규정', '제3조 제14호', '500만원 이상의 재정 안건', '총액 500만원 이상 사업의 승인', '결의 단위 명확화']]}},
  bid1:{n:'입찰 승인', d:'입찰방법, 참가자격, 일정', c:'bid', bd:1, k:'입찰', f:['code', 'cont', 'purpose', 'method', 'cond', 'lim', 'open', 'acc'], cols:['입찰 품목', '규격·수량'],
    ex:{title:'미래캠퍼스 마스터플랜 수립 용역 입찰', plan:'미래캠퍼스 마스터플랜 수립 용역', code:'행정27-01-04', cont:'캠퍼스 공간 진단, 수요조사, 중장기 배치계획 수립', purpose:'중장기 공간 배치계획을 맡을 전문 업체를 공정하게 뽑고자 함', cond:'최근 3년 대학 캠퍼스 마스터플랜 용역 실적 1건 이상', lim:'121000000', open:'공고 2027.2.1.(월)~2.11.(목), 개찰 2027.2.12.(금)', acc:'일반용역비(기획팀)', s:'2027-03', e:'2027-12', rows:[['미래캠퍼스 마스터플랜 수립 용역', '과업지시서 기준, 1식']]}},
  bid2:{n:'입찰 결과', d:'업체별 점수, 낙찰자, 금액', c:'bid', bd:2, k:'입찰', f:['code', 'bcode', 'cont', 'method', 'cond', 'judge', 'lim', 'acc', 'why'], cols:['업체명', '기술평가', '가격평가', '견적금액(원)'],
    ex:{title:'미래캠퍼스 마스터플랜 수립 용역 입찰 결과', plan:'미래캠퍼스 마스터플랜 수립 용역', code:'행정27-01-04', bcode:'평가27-01-01', cont:'캠퍼스 공간 진단, 수요조사, 중장기 배치계획 수립', cond:'최근 3년 대학 캠퍼스 마스터플랜 용역 실적 1건 이상', lim:'121000000', acc:'일반용역비(기획팀)', s:'2027-03', e:'2027-12', rows:[]}}
};
/* 누가 쓰나 */
const NUS = [{id:'me', n:ME.name, dept:'기획팀', up:'기획처'}, {id:'hak', n:'최조교', dept:'간호학과', up:'간호대학'}, {id:'oh', n:'오담당', dept:'총무인사팀', up:'사무처'}, {id:'lee', n:'이담당', dept:'교수지원팀', up:'교무처'}, {id:'gu', n:'구담당', dept:'구매팀', up:'재무처'}];
const nU = () => NUS.find((u) => u.id === S.nu), OWN = {facility:'총무인사팀', trip:'교수지원팀', assistant:'교수지원팀', post:'기획처', comm:'기획처', rule:'기획처', bid1:'구매팀', bid2:'구매팀'};
const nMay = (k) => !OWN[k] || OWN[k] === nU().dept || OWN[k] === nU().up, nMine = (d) => d.by.dept === nU().dept, dF = (d) => (d.by.up + ' ' + d.by.dept);
const NFL = {biz:['산출근거 자료.pdf'], bid1:['과업지시서.pdf', '예정가격 조사서.pdf'], bid2:['개찰조서.pdf', '평가표.pdf'], rule:['신구조문대비표.pdf'], reg:['신구조문대비표.pdf']}, nFl = (d) => NFL[TY[d.ty].biz ? 'biz' : d.ty] || [];
const nLog = (d, t) => { const n = new Date(); d.log.push([n.getMonth() + 1 + '.' + n.getDate() + '. ' + pad(n.getHours()) + ':' + pad(n.getMinutes()), nU().n, t]); };
const nQ = (d) => d.q && S.reqs.find((q) => q.id === d.q), BO = ['draft', 'fix', 'sent', 'got', 'bidok', 'open', 'bidres', 'order', 'end'];
const nOk = (d) => { if (d.st !== 'sent') return false; if (nCm(d) === 'adm') return d.r === 1 && S.phase === 'after'; const q = nQ(d); return q ? BO.indexOf(q.status) >= (d.ty === 'bid2' ? 6 : 4) : !!d.ok; };
const nCode = (d) => { const c = nCm(d); if (c === 'adm') { const i = agList().findIndex((a) => a.nd === d.id); return i < 0 ? '' : S.phase === 'after' ? minNo(i) : agNo(i); } if (c === 'inn') return ''; const L = S.nd.filter((x) => x.st === 'sent' && nCm(x) === c).sort((a, b) => a.id - b.id); return (c === 'bid' ? '평가27-01-' : '27-01-') + pad(L.indexOf(d) + 1); };
/* 입찰 점수 */
const nN = (v) => Number(String(v).replace(/[^\d.]/g, '')) || 0, nW = (d) => d.f.judge === '가격평가(100%)' ? 0 : /^기술/.test(d.f.judge || '') ? 80 : 20;
const nTot = (r) => Math.round((nN(r[1]) + nN(r[2])) * 10) / 10;
const nWin = (d) => d.rows.filter((r) => r[0] && nN(r[3])).slice().sort((a, b) => nTot(b) - nTot(a) || nN(a[3]) - nN(b[3]))[0];
const nBR = (lim) => [['㈜가온플랜', '18.4', '77.7', num(Math.round(lim * .95 / 1e5) * 1e5)], ['㈜나래디자인', '14.2', '80', num(Math.round(lim * .92 / 1e5) * 1e5)], ['㈜다온공간', '17.2', '70.8', num(Math.round(lim * .99 / 1e5) * 1e5)]];
/* 승인된 안건을 구매요청으로 잇기 */
const nKind = (d, r) => ({goods:'물품', svc:'용역', work:'공사'}[d.ty] || (/공사|보수|철거|방수|도장|배선/.test(r[1]) ? '공사' : /용역|유지보수|대행|개발|디자인|촬영|임차/.test(r[1]) ? '용역' : /강사|수당|식비|다과|회의|자문|숙박|여비|상금|장학/.test(r[1]) ? '구매 외' : '물품'));
function ndPj(id) { const m = /^n(\d+)$/.exec(id || ''), d = m && nOf(m[1]); if (!d || !TY[d.ty].biz) return; return {id, nd:d.id, code:'', name:d.f.title, fund:d.f.fund, start:d.f.s + '-01', end:d.f.e + '-28', target:d.f.target || '', purpose:d.f.purpose || '', method:'', content:[], rows:d.rows.map((r) => ({acc:r[0], desc:r[1], calc:num(r[2]) + r[3] + '×' + num(r[4]) + '원', amt:nAmt(r), items:[it(r[1], nKind(d, r), '', Number(r[2]), r[3], Number(r[4]), '', d.f.s)]})), sched:[], sim:[], sug:[]}; }
const ndPs = () => S.nd.filter((d) => TY[d.ty].biz && nOk(d)).map((d) => ndPj('n' + d.id));
/* 구매입찰위원회 안건 */
const bNd = (q, res) => S.nd.find((d) => d.q === q.id && d.st === 'sent' && d.ty === (res ? 'bid2' : 'bid1'));
const bDoc = (q, i, res) => { const d = bNd(q, res); return d ? ndDoc(d, nOk(d) ? nCode(d) : '안건-' + pad(i + 1), nOk(d)) : bidDoc(q, i, res); };
const bXs = (res) => S.nd.filter((d) => d.st === 'sent' && nCm(d) === 'bid' && !nQ(d) && (res == null || (d.ty === 'bid2') === res)).reverse();
const bX = (res, n) => bXs(res).map((d, i) => '<div class="paper"><div class="ph">2027-1 구매입찰위원회 ' + (nOk(d) ? '회의록' : '안건') + '(2027.1.18.)</div>' + ndDoc(d, nOk(d) ? nCode(d) : '안건-' + pad(n + i + 1), nOk(d)) + '</div>').join('');
function nFromQ(q, ty) {
  const C = reqCtx(q), p = C.p, b1 = bNd(q, false), d = nMk(ty, NUS[4]); d.q = q.id;
  Object.assign(d.f, {title:p.name + (ty === 'bid2' ? ' 입찰 결과' : ' 입찰'), plan:p.name, code:codeOf(p), cont:C.inc.map((x) => x.name + (x.spec ? '(' + x.spec + ')' : '')).join(', '), purpose:p.purpose, method:q.bidHow || '제한경쟁입찰', cond:q.bidCond.replace(/\n/g, ', '), lim:String(C.t), acc:[...new Set(C.inc.map((x) => p.rows[x.ri].acc))].join(', ') + '(' + (p.nd ? nOf(p.nd).by.dept : ME.dept) + ')', s:p.start.slice(0, 7), e:p.end.slice(0, 7)});
  if (ty === 'bid1') { d.f.open = TY.bid1.ex.open; d.rows = C.inc.map((x) => [x.name, (x.spec ? x.spec + ', ' : '') + num(x.qty) + x.unit]); d.files = q.files.slice(); } else if (b1) { d.f.bcode = nCode(b1); d.f.cond = b1.f.cond; d.f.method = b1.f.method; }
  return d;
}
function nAuto(q, ty) {
  const h = S.nd.find((d) => d.q === q.id && d.ty === ty); if (h && h.st === 'sent') return true; if (h) { S.toast = '작성 중인 ' + TY[ty].n + ' 안건을 먼저 제출하세요.'; return false; }
  const d = nFromQ(q, ty), nc = S.nc; if (ty === 'bid2') { d.rows = nBR(nN(d.f.lim)); d.files = NFL.bid2.slice(); } d.st = 'sent'; d.r = 1; d.auto = true; nLog(d, '제출'); S.nc = nc === d.id ? null : nc; return true;
}
const TG = [['행정위원회', '사업 승인', ['event']], ['행정위원회', '시설·출장·인사', ['facility', 'trip', 'assistant', 'post']], ['행정위원회', '조직·규정·재정', ['org', 'comm', 'rule', 'fin']], ['행정위원회', '다시 결의', ['rev']]];
const nOf = (id) => S.nd.find((d) => d.id === +id), nCur = () => S.nc ? nOf(S.nc) : null;
const nAmt = (r) => (Number(r[2]) || 0) * (Number(r[4]) || 0), nSum = (d) => TY[d.ty].biz ? d.rows.reduce((t, r) => t + nAmt(r), 0) : 0;
const nCm = (d) => TY[d.ty].c || (TY[d.ty].rev && /입찰|낙찰/.test(d.f.title || '') ? 'bid' : TY[d.ty].biz && d.f.fund === '대학혁신지원사업비' ? 'inn' : 'adm');
const nTitle = (d) => (TY[d.ty].rev && d.f.code ? '(수정결의 ' + d.f.code + ') ' : '') + (d.f.title || '');
const nAgs = () => S.nd.filter((d) => d.st === 'sent' && d.r === 1 && nCm(d) === 'adm').map((d) => ({id:'n' + d.id, nd:d.id, title:nTitle(d), dept:d.by.dept, up:d.by.up, major:/학과$/.test(d.by.dept), kind:TY[d.ty].k, amt:nSum(d)}));
const nMon = (f) => /^\d{4}-\d\d$/.test(f.s || '') && /^\d{4}-\d\d$/.test(f.e || '') && f.s <= f.e ? mon({start:f.s, end:f.e}) : '';
function ndDoc(d, no, min) {
  const T = TY[d.ty], f = d.f, t = nTitle(d) || '(안건 제목)', L = T.f && !T.bd ? T.f.filter((k) => f[k]).map((k) => '・' + F0[k][1] + ': ' + f[k]) : [], h = '<div class="agd">' + docHead(no, t, dF(d), min);
  if (T.bd) {
    const m = nMon(f), W = nWin(d), b = [['사업내용', f.cont], ['사업목적', f.purpose], ['사업기간', m], ['사업승인', f.code], ['입찰승인', f.bcode]].concat(T.bd === 1 ? [['참가자격', f.cond], ['입찰일정', f.open]] : []).filter((x) => x[1]).map((x) => BL('・' + x[0] + ': ' + esc(x[1]))).join('');
    const tb = (c, r) => '<table class="in2 ctr"><tbody><tr>' + c.map((x) => '<th>' + x + '</th>').join('') + '</tr>' + r.map((y) => '<tr>' + y.map((v) => '<td class="c">' + esc(v || ' ') + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    const R1 = [['사 업 명', BL('・' + esc(f.plan || ' '))], ['사업내용', b + (T.bd === 1 ? BL('・입찰대상') + tb(T.cols, d.rows) : '')]];
    if (T.bd === 2) R1.push(['입찰결과', tb(['업체명', '기술평가', '가격평가', '총점', '견적금액', '낙찰자'], d.rows.map((r) => [r[0], r[1], r[2], nTot(r) ? String(nTot(r)) : '', nN(r[3]) ? num(nN(r[3])) : '', r === W ? '○' : '']))]);
    R1.push(['업체선정방법', BL('・' + esc(f.method || '') + (T.bd === 2 && f.cond ? ': ' + esc(f.cond) : '')) + (T.bd === 2 ? BL('・낙찰자결정방법: ' + esc(f.judge)) + (f.why ? BL('・' + esc(f.why)) : '') : '')]);
    if (T.bd === 2) R1.push(['선정업체명', BL('・' + esc(W ? W[0] : ' '))], ['금　액', BL('・' + (W ? won(nN(W[3])) + '(VAT포함)' : ' '))]); else R1.push(['금　액', BL('・' + won(nN(f.lim)) + '(VAT포함) 이내') + BL('・추정가격: ' + won(Math.round(nN(f.lim) / 1.1)) + '(VAT 제외)')]);
    return h + mainT(R1.concat([['계정과목', BL('・' + esc(f.acc || ' '))]])) + '</div>';
  }
  if (T.biz || T.org) { const m = nMon(f); L.splice(Math.min(T.org ? 1 : 2, L.length), 0, ...(m ? ['・사업기간: ' + m] : [])); }
  if (T.biz) {
    if (f.fund) L.push('・사업재원: ' + f.fund);
    const G = []; d.rows.forEach((r) => { let g = G.find((x) => x.acc === (r[0] || ' ')); if (!g) G.push(g = {acc:r[0] || ' ', L:[]}); g.L.push([r[1] || ' ', num(r[2]) + esc(r[3]) + '×' + won(r[4]), num(nAmt(r))]); });
    const ac = [...new Set(d.rows.map((r) => r[0]).filter(Boolean))];
    return h + mainT([['사 업 명', BL('・' + esc(f.plan || f.title || ' '))], ['사업내용', L.map((l) => BL(esc(l))).join('') + (G.length ? BL('・예산계획') + budT(G, num(nSum(d))) : '')], ['금　액', BL('・' + won(nSum(d)) + '(VAT포함)')], ['계정과목', (ac.length ? ac : [' ']).map((a) => BL('・' + esc(a) + '(' + d.by.dept + ')')).join('')]]) + '</div>';
  }
  if (T.org) return h + mainT([['사 업 명', BL('・' + esc(t))], ['사업내용', L.map((l) => BL(esc(l))).join('') + BL('・위원구성') + '<table class="in2 ctr"><tbody><tr>' + T.cols.map((c) => '<th>' + c + '</th>').join('') + '</tr>' + d.rows.map((r) => '<tr>' + r.map((v) => '<td class="c">' + esc(v || ' ') + '</td>').join('') + '</tr>').join('') + '</tbody></table>']]) + '</div>';
  return h + gridT(T.cols, d.rows.length ? d.rows : [T.cols.map(() => ' ')]) + '</div>';
}
function nCheck(d) {
  const T = TY[d.ty], f = d.f, out = [], add = (l, m) => out.push([l, m]), miss = [];
  if (!f.title) miss.push('제목'); if ((T.biz || T.bd) && !f.plan) miss.push('사업명'); (T.f || []).forEach((k) => { if (!f[k] && k !== 'effect' && k !== 'next' && k !== 'when' && !(k === 'why' && d.rows.length !== 1)) miss.push(F0[k][1]); });
  if ((T.biz || T.org || T.bd) && !nMon(f)) miss.push('사업기간'); if (T.rev && !f.code) miss.push('고칠 결의');
  if (!d.rows.length || d.rows.some((r) => r.some((v, i) => !String(v).trim() && !(T.cols && /^비|^사유/.test(T.cols[i]))))) miss.push(T.biz ? '예산 칸' : '표의 빈 칸');
  add(miss.length ? 'bad' : 'ok', miss.length ? '채울 곳: ' + miss.join(', ') : '필요한 칸을 모두 채웠습니다');
  const all = Object.values(f).concat(...d.rows).join(' ');
  if (T.biz) {
    const s = nSum(d), c = nCm(d);
    if (c === 'inn') add('warn', '재원에 따라 대학혁신운영위원회로 보냅니다'); else if (s && s < 5000000) add('warn', '합계 500만원 미만이라 결의 대상이 아닐 수 있습니다');
    if (/㈜|\(주\)|주식회사/.test(all)) add('warn', '업체 이름은 승인 뒤 구매요청에서 씁니다');
  }
  const nf = nFl(d).filter((x) => !d.files.some((y) => y.indexOf(x.split('.')[0]) >= 0)); if (nf.length) add(T.biz ? 'warn' : 'bad', '붙일 파일: ' + nf.map((x) => x.split('.')[0]).join(', '));
  if ((T.biz || T.org) && /입찰|낙찰/.test(f.title || '')) add('bad', '입찰 안건은 구매입찰위원회 타일에서 씁니다');
  if (T.bd === 2) { const w = nW(d), W = nWin(d), over = d.rows.filter((r) => nN(r[1]) > w || nN(r[2]) > 100 - w); if (over.length) add('bad', '배점(기술 ' + w + ', 가격 ' + (100 - w) + ')을 넘은 점수: ' + over.map((r) => r[0]).join(', ')); if (W) { const a = nN(W[3]), l = nN(f.lim); add(a > l ? 'bad' : 'ok', a > l ? '승인 금액보다 ' + won(a - l) + ' 많습니다. 수정결의가 필요합니다' : '낙찰 ' + W[0] + ' ' + won(a) + ' · 승인 금액 안'); } }
  if (d.ty === 'rule' && d.rows.some((r) => r[0] && !/^\d\d-\d\d-\d\d$/.test(r[0]))) add('bad', '규심위 번호는 26-07-01처럼 씁니다');
  const past = f.title && ARC.some((m) => m.y === 2026 && m.items.some((x) => x.t === f.title)); if (past && !T.rev) add('warn', '2026학년도와 제목이 같습니다. 학년도를 확인하세요');
  return out;
}
const nPast = (ty) => { const o = []; ARC.forEach((m) => m.items.forEach((x) => { if ((nCls(x.t) === ty || (ty === 'event' && /goods|work|svc/.test(nCls(x.t)))) && !/수정 ?결의/.test(x.t)) o.push(x); })); return o.sort((a, b) => /기획/.test(b.dp) - /기획/.test(a.dp)).slice(0, 3); };
const nPrev = (d) => { const c = nCm(d), ok = nOk(d), r = d.r || (c === 'adm' && S.phase === 'after' ? 2 : 1), dt = c === 'adm' ? '(2027.1.' + (r === 2 ? 18 : 4) + '.)' : c === 'bid' ? '(2027.1.18.)' : ''; return '<div class="paper"><div class="ph">2027-' + r + ' ' + CMT[c] + ' ' + (ok ? '회의록' : '안건') + dt + '</div>' + ndDoc(d, (ok || (c === 'adm' && d.st === 'sent')) && nCode(d) || '안건-○○', ok) + '</div>'; };
const nFix = (d) => S.fixreq.find((f) => f.st === 'sent' && f.title === nTitle(d));
function nNext(d) {
  const T = TY[d.ty], P = T.biz && ndPj('n' + d.id), bt = (ty, t) => nMay(ty) ? B(t, 'ncont', ty, 'bl') : '<p style="font-size:14px;margin:8px 0 0">' + OWN[ty] + '에서 「' + TY[ty].n + '」 안건을 이어서 씁니다.</p>';
  let b = '';
  if (P) b = items(P).map((x) => { const g = guide(x, true), q = reqOf(x.key); return '<div class="row jb" style="padding:8px 0;border-top:1px solid var(--n100);font-size:14px"><span>' + esc(x.name) + '<br><small style="color:var(--n500)">' + won(iAmt(x, true)) + '</small></span>' + (q ? B('요청서 보기', 'ropen', q.id, 'o sm') : g.m === 'buy' || g.m === 'bid' ? B(g.t, 'rnew', x.key + '|' + g.m, 'p sm') : t10(g.t, g.c)) + '</div>'; }).join('');
  else if (d.ty === 'reg') b = bt('rule', '규정 개정 승인 안건 쓰기'); else if (d.ty === 'bid1') b = bt('bid2', '입찰 결과 안건 쓰기'); else if (d.ty === 'bid2') { const W = nWin(d); b = '<p style="font-size:14px;margin:8px 0 0">' + esc(W[0]) + '와 ' + won(nN(W[3])) + '에 계약합니다.</p>'; }
  return b ? '<div style="margin-top:14px"><b style="font-size:15px">다음 할 일</b>' + b + '</div>' : '';
}
function nChk(d) {
  const fx = nFix(d), ok = nOk(d); if (d.st === 'sent') return '<div class="row jb"><b style="font-size:15px">' + CMT[nCm(d)] + '</b>' + tg(ok ? '가결' + (nCode(d) ? ' · ' + nCode(d) : '') : '심의 대기', ok ? 'gr' : 'bl1') + '</div>' + (fx ? '<div class="note a" style="margin-top:10px"><b>보완 요청</b> · ' + dk(fx.due) + '까지<br>' + esc(fx.msg) + '</div>' : '') + (ok ? nNext(d) : '<div class="row" style="margin-top:14px">' + (nMine(d) ? B(fx ? '고치기' : '회수해서 고치기', 'nback', null, fx ? 'bl' : 'o sm', !fx && nCm(d) === 'adm' && S.ad > 1 && d.r === 1) : '') + (nCm(d) !== 'adm' ? B('위원회 가결(시연)', 'nres', null, 'o sm') : '') + '</div>');
  const ck = nCheck(d), bad = ck.some((x) => x[0] === 'bad');
  return '<b style="font-size:15px">제출 전 확인</b>' + ck.map((x) => '<div style="font-size:14px;margin-top:8px">' + rchip({ok:'확인', warn:'주의', bad:'필요'}[x[0]], {ok:'g', warn:'y', bad:'r'}[x[0]]) + ' ' + esc(x[1]) + '</div>').join('') + '<div class="row jb" style="margin-top:14px"><span style="font-size:13px;color:var(--n500)">보낼 곳: ' + CMT[nCm(d)] + '</span>' + B(d.fx ? '고쳐서 다시 제출' : '제출', 'nsend2', null, 'bl', bad) + '</div>';
}
const nRev = () => { const q = S.nq.trim(); if (!q) return ''; const o = []; ARC.forEach((m) => m.items.forEach((x) => { if (o.length < 6 && !aLock(x) && (x.t + ' ' + x.code + ' ' + x.dp).indexOf(q) >= 0) o.push(x); })); return o.length ? o.map((x) => '<button class="nps" data-a="npick" data-v="' + x.code + '"><span class="code">' + x.code + '</span><span>' + esc(x.t) + '</span></button>').join('') : '<p style="font-size:13px;color:var(--n500)">찾는 결의가 없습니다.</p>'; };
function cNewEdit(d) {
  const T = TY[d.ty], f = d.f, on = d.st !== 'sent', dis = on ? '' : ' disabled', lab = (id, t, x) => '<label class="fl" for="' + id + '">' + t + '</label>' + x;
  const inp = (k, t, ph, area, op) => lab('n_' + k, t, op ? '<select class="ta" id="n_' + k + '" data-nf="' + k + '"' + dis + '>' + op.map((o) => '<option' + (f[k] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>' : area ? '<textarea class="ta" rows="2" id="n_' + k + '" data-nf="' + k + '" placeholder="' + esc(ph || '') + '"' + dis + '>' + esc(f[k] || '') + '</textarea>' : '<input class="ta" id="n_' + k + '" data-nf="' + k + '" placeholder="' + esc(ph || '') + '" value="' + esc(f[k] || '') + '"' + dis + '>');
  const card = (t, b, r) => '<div class="card b" style="padding:18px;margin-bottom:14px"><div class="row jb"><b style="font-size:15px">' + t + '</b>' + (r || '') + '</div>' + b + '</div>';
  let l = '';
  if (on) { const Q = T.bd && !d.q ? S.reqs.filter((q) => q.method === '입찰 의뢰' && (T.bd === 1 ? /sent|got/ : /bidok|open/).test(q.status) && !S.nd.some((x) => x.q === q.id && x.ty === d.ty)) : [];
    l += card(T.biz ? '사업계획서에서 가져오기' : Q.length ? '받은 입찰요청에서 가져오기' : '예시로 채워 보기', '<div class="row" style="margin-top:10px">' + Q.map((q) => B(esc(proj(q.pid).name) + ' 가져오기', 'nbq', q.id, 'p sm')).join('') + B(T.biz ? '「' + T.ex.title + '」 가져오기' : '예시 넣기', 'nex', null, Q.length ? 'o sm' : 'p sm') + '</div>'); }
  if (T.rev) l += card('고칠 결의 찾기', (f.code ? '<p style="font-size:14px;margin:10px 0 0"><span class="code">' + esc(f.code) + '</span> ' + esc(f.title) + '</p>' : '') + (on ? '<input class="ta" id="nrq" style="margin-top:10px" data-nq="1" placeholder="안건 이름이나 결의번호" aria-label="고칠 결의 찾기" value="' + esc(S.nq) + '"><div id="nrl">' + nRev() + '</div>' : ''));
  let c = T.rev ? '' : inp('title', '제목', '예: ' + (T.ex.title || T.tt));
  if (on && !T.rev && T.biz) { const P = nPast(d.ty); if (P.length) c += '<div style="margin-top:8px;font-size:13px;color:var(--n500)">지난 결의 제목 가져오기</div>' + P.map((x) => '<button class="nps" data-a="nttl" data-v="' + x.code + '"><span class="code">' + x.code + '</span><span>' + esc(x.t) + '</span>' + (x.a ? '<em>' + won(x.a) + '</em>' : '') + '</button>').join(''); }
  if (T.biz || T.bd) c += inp('plan', '사업명', '사업계획서의 사업 이름');
  (T.f || []).forEach((k) => { if (k !== 'why' || d.rows.length === 1) c += inp(k, F0[k][1], F0[k][2], F0[k][3], F0[k][4]); });
  if (T.biz || T.org || T.bd) c += '<div class="g2" style="gap:12px">' + ['s', 'e'].map((k) => '<div>' + lab('n_' + k, k === 's' ? '시작 월' : '끝 월', '<input class="ta" type="month" id="n_' + k + '" data-nf="' + k + '" value="' + esc(f[k] || '') + '"' + dis + '>') + '</div>').join('') + '</div>';
  if (T.biz) c += lab('n_fund', '재원', '<select class="ta" id="n_fund" data-nf="fund"' + dis + '>' + ['교비', '발전기금', '대학혁신지원사업비'].map((o) => '<option' + (f.fund === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>');
  if (c) l += card('내용', c);
  const cols = T.biz ? ['계정과목', '세부 항목', '수량', '단위', '단가(원)'] : T.cols;
  l += card(T.biz ? '예산' : T.bd === 2 ? '참가 업체와 점수' : T.bd ? '입찰 품목' : '표', '<div class="tw" style="margin-top:10px"><table class="tb ed nt"><thead><tr>' + cols.map((x) => '<th>' + x + '</th>').join('') + (T.biz ? '<th class="n">금액</th>' : '') + (on ? '<th></th>' : '') + '</tr></thead><tbody>' + d.rows.map((r, i) => '<tr>' + r.map((v, j) => '<td>' + (T.biz ? '<input class="ta"' + (j === 2 || j === 4 ? ' type="number" min="0" style="text-align:right"' : '') + ' aria-label="' + cols[j] + '" data-nr="' + i + '|' + j + '" value="' + esc(v) + '"' + dis + '>' : '<textarea rows="2" aria-label="' + cols[j] + '" data-nr="' + i + '|' + j + '"' + dis + '>' + esc(v) + '</textarea>') + '</td>').join('') + (T.biz ? '<td class="n" id="na' + i + '">' + num(nAmt(r)) + '</td>' : '') + (on ? '<td>' + B('빼기', 'nrdel', i, 'o sm') + '</td>' : '') + '</tr>').join('') + '</tbody></table></div>' + (T.biz ? '<div class="row jb" style="margin-top:10px;font-size:15px"><span>합계(VAT포함)</span><b id="nsum">' + won(nSum(d)) + '</b></div>' : ''), on ? B('+ 한 줄', 'nradd', null, 'o sm') : '');
  l += card('첨부 파일', (d.files.length ? d.files.map((x, i) => '<div class="row jb" style="font-size:14px;margin-top:8px"><span>' + esc(x) + '</span>' + (on ? B('빼기', 'nfdel', i, 'o sm') : '') + '</div>').join('') : '<p style="font-size:14px;color:var(--n500);margin:8px 0 0">' + (nFl(d).length ? '붙일 파일: ' + nFl(d).map((x) => x.split('.')[0]).join(', ') : '없으면 비워 둡니다.') + '</p>') + (on ? '<label class="btn o sm" style="margin-top:10px;cursor:pointer">파일 고르기<input type="file" multiple data-nfile="1" style="position:absolute;width:1px;height:1px;opacity:0"></label>' : ''));
  l += '<details style="font-size:14px"><summary>작성 이력 ' + d.log.length + '건</summary>' + d.log.map((x) => '<div style="margin-top:6px">' + x[0] + ' ' + esc(x[1]) + ' · ' + esc(x[2]) + '</div>').join('') + '</details>';
  return '<div class="card" style="border-radius:8px"><div class="row jb" style="margin-bottom:16px"><div class="row">' + B('‹ 안건 종류', 'nclose', null, 'o sm') + '<b style="font-size:17px">' + T.n + '</b>' + tg(d.st === 'sent' ? '제출됨' : '작성 중 · 자동 저장', d.st === 'sent' ? 'gr' : 'bl1') + '</div></div><div class="split2 nsp"><div>' + l + '</div><div class="nstk"><div class="card b" id="nck" style="padding:18px;margin-bottom:12px">' + nChk(d) + '</div><div class="soft" style="padding:12px" id="npv">' + nPrev(d) + '</div></div></div></div>';
}
function cNew() {
  const d = nCur(); if (d) return cNewEdit(d);
  const u = nU(), tile = (k) => { const T = TY[k], ok = nMay(k); return '<button class="tcard" data-a="ntile" data-v="' + k + '"' + (ok ? '' : ' disabled') + '><b>' + T.n + '</b><span>' + T.d + '</span>' + (ok ? '' : tg(OWN[k] + '에서 제안', 'g')) + '<small>' + (k === 'event' ? '4년간 ' + (NCT.event + NCT.goods + NCT.work + NCT.svc) + '건' : NCT[k] ? '4년간 ' + NCT[k] + '건' : '') + '</small></button>'; };
  const M = S.nd.filter(nMine), o = (t, b, a, v, x) => '<button class="tcard" data-a="' + a + '" data-v="' + v + '"><b>' + t + '</b><span>' + b + '</span>' + (x || '') + '</button>', sec = (t, b) => '<div class="card" style="margin-top:16px"><h2 class="nh">' + t + '</h2>' + b + '</div>';
  let h = '<div class="row" style="gap:8px"><span style="font-size:14px;color:var(--n500)">로그인한 부서(시연)</span>' + NUS.map((x) => '<button class="btn sm ' + (x.id === u.id ? 'bl' : 'o') + '" aria-pressed="' + (x.id === u.id) + '" data-a="nlog" data-v="' + x.id + '">' + x.dept + '</button>').join('') + '</div>';
  if (M.length) h += sec(u.dept + ' 안건', M.map((x) => { const f = nFix(x), k = nOk(x); return '<button class="nps" data-a="nopen" data-v="' + x.id + '"><span>' + (esc(nTitle(x)) || TY[x.ty].n + ' (제목 없음)') + '</span><em>' + CMT[nCm(x)] + ' ' + (f ? tg('보완 요청', 'rd') : k ? tg('가결' + (nCode(x) ? ' · ' + nCode(x) : ''), 'gr') : tg(x.st === 'sent' ? '제출됨 · 2027-' + x.r : '작성 중', x.st === 'sent' ? 'vi' : 'bl1')) + '</em></button>'; }).join(''));
  h += sec('행정위원회', TG.map((g) => '<h3 class="ngh">' + g[1] + '</h3><div class="ntg' + (g[2].length === 1 && g[2][0] === 'event' ? ' one' : '') + '">' + g[2].map(tile).join('') + (g[2][0] === 'event' ? '<div class="nflow"><span><b>행정위원회</b>사업 승인까지만</span><i>›</i><span><b>구매요청</b>2천만원 이하 물품·용역</span><i>또는</i><span><b>구매입찰위원회</b>입찰 승인, 입찰 결과</span></div>' : '') + '</div>').join(''));
  h += sec('구매입찰위원회', '<div class="ntg" style="margin-top:12px">' + o('입찰요청 보내기', '사업 승인 뒤 구매팀에 요청', 'ctab', 'buy', tg('모든 부서', 'g')) + tile('bid1') + tile('bid2') + '</div>');
  return h + sec('다른 위원회', '<div class="ntg" style="margin-top:12px">' + o('사업비 집행계획', '재원이 대학혁신지원사업비일 때', 'ninn', '1', tg('대학혁신운영위원회', 'vi')) + o(TY.reg.n, TY.reg.d, 'ntile', 'reg', tg('규정심의위원회', 'vi')) + '</div>');
}
function nMk(ty, u) { const T = TY[ty], d = {id:S.ns++, ty, by:{dept:u.dept, up:u.up}, files:[], log:[], st:'draft', r:0, f:{title:T.tt || '', fund:T.biz ? '교비' : ''}, rows:[T.biz ? ['', '', 1, '식', 0] : T.cols.map(() => '')]}; (T.f || []).forEach((k) => { if (F0[k][4]) d.f[k] = F0[k][4][0]; }); S.nd.unshift(d); S.nc = d.id; S.nq = ''; S._top = true; nLog(d, '작성 시작'); return d; }
const nNew = (ty) => nMk(ty, nU());
const nSave = () => { try { localStorage.setItem('aion-nd2', JSON.stringify({nd:S.nd.filter((d) => !d.auto), ns:S.ns})); } catch (e) {} };
function nLive() { const d = nCur(); document.getElementById('npv').innerHTML = nPrev(d); document.getElementById('nck').innerHTML = nChk(d); const s = document.getElementById('nsum'); if (s) { s.textContent = won(nSum(d)); d.rows.forEach((r, i) => { document.getElementById('na' + i).textContent = num(nAmt(r)); }); } nSave(); tourEval(); tourMark(); }
const upY = (t) => t.replace(/20\d\d(?=학년도|년)/g, '2027').replace(/\(수정 ?결의[^)]*\)\s*/, '');
Object.assign(A, {
  ntile: (v) => { if (!nMay(v)) return; if (TY[v].tk) { S.login = S.nu; go({view:'committee', ctab:'tpl', tk:v}); return; } nNew(v); },
  ninn: () => { nNew('event').f.fund = '대학혁신지원사업비'; }, nopen: (v) => { S.nc = +v; S._top = true; }, nclose: () => { S.nc = null; S._top = true; },
  nlog: (v) => { S.nu = v; S.nc = null; },
  nbq: (v) => { const o = nCur(), q = S.reqs.find((r) => r.id === +v), n = nFromQ(q, o.ty); S.nd = S.nd.filter((x) => x !== o); S.nc = n.id; },
  nfdel: (v) => { nCur().files.splice(+v, 1); },
  nres: () => { const d = nCur(), q = nQ(d); d.ok = true; if (q) q.status = d.ty === 'bid2' ? 'bidres' : 'bidok'; nLog(d, CMT[nCm(d)] + ' 가결'); },
  ncont: (v) => { const p = nCur(), q = nQ(p), d = q ? nFromQ(q, v) : nNew(v); if (v === 'rule') { d.f.title = '규정 개정'; d.rows = [...new Set(p.rows.map((r) => r[0]))].map((n) => [nCode(p), n, '개정', dF(p)]); d.files = p.files.slice(); } if (v === 'bid2' && !q) { ['plan', 'code', 'cont', 'method', 'cond', 'lim', 'acc', 's', 'e'].forEach((k) => { d.f[k] = p.f[k]; }); d.f.title = p.f.title + ' 결과'; d.f.bcode = nCode(p); } },
  bidw: (v) => { const q = S.reqs.find((r) => r.id === +v), ty = /sent|got/.test(q.status) ? 'bid1' : 'bid2', h = S.nd.find((d) => d.q === q.id && d.ty === ty); S.role = 'staff'; S.nu = 'gu'; go({view:'committee', ctab:'new', nc:null}); if (h) S.nc = h.id; else nFromQ(q, ty); S.toast = '구매팀의 작성 화면입니다.'; },
  nex: () => { const d = nCur(), x = TY[d.ty].ex, o = JSON.parse(JSON.stringify(x)), fu = d.f.fund; d.rows = o.rows; delete o.rows; if (TY[d.ty].bd) { Object.keys(o).forEach((k) => { if (!d.f[k]) d.f[k] = o[k]; }); if (d.ty === 'bid2') d.rows = nBR(nN(d.f.lim)); } else Object.assign(d.f, o); nFl(d).forEach((n) => { if (d.files.indexOf(n) < 0) d.files.push(n); }); if (fu === '대학혁신지원사업비') d.f.fund = fu; },
  nradd: () => { const d = nCur(); d.rows.push(TY[d.ty].biz ? [d.rows.length ? d.rows[d.rows.length - 1][0] : '', '', 1, '식', 0] : TY[d.ty].cols.map(() => '')); }, nrdel: (v) => { nCur().rows.splice(+v, 1); },
  nttl: (v) => { ARC.forEach((m) => m.items.forEach((x) => { if (x.code === v) nCur().f.title = upY(x.t); })); }, npick: (v) => { ARC.forEach((m) => m.items.forEach((x) => { if (x.code === v) { nCur().f.code = v; nCur().f.title = x.t.replace(/\(수정 ?결의[^)]*\)\s*/, ''); } })); S.nq = ''; },
  nsend2: () => { const d = nCur(); if (nCheck(d).some((x) => x[0] === 'bad')) return; d.st = 'sent'; d.r = nCm(d) === 'adm' && !d.fx && (S.phase === 'after' || S.ad > 1) ? 2 : 1; if (d.fx) { const f = S.fixreq[d.fx - 1]; f.st = 'done'; f.rd = true; if (f.src === '회의') S.lv[f.c].fixed[f.i] = 'done'; d.fx = 0; } { const q = nQ(d); if (q && d.ty === 'bid2' && q.status === 'bidok') q.status = 'open'; } nLog(d, '제출'); S.nc = null; S._top = true; S.toast = CMT[nCm(d)] + ' 2027-' + d.r + '에 제출했습니다.'; },
  nback: () => { const d = nCur(), f = nFix(d); d.fx = f ? S.fixreq.indexOf(f) + 1 : 0; d.st = 'draft'; d.r = 0; nLog(d, f ? '보완 시작' : '회수'); S.toast = f ? '고친 뒤 다시 제출하세요.' : '회수했습니다. 고쳐서 다시 제출하세요.'; }
});
{ const rn = A.rnext; A.rnext = (v) => { const q = S.reqs.find((r) => r.id === Number(v)); if (q.method === '입찰 의뢰' && (q.status === 'got' || q.status === 'open') && !nAuto(q, q.status === 'got' ? 'bid1' : 'bid2')) return; rn(v); };
  const pl = A.plan; A.plan = (v) => { const m = /^n(\d+)$/.exec(v); if (m) { S.nu = NUS.find((u) => u.dept === nOf(m[1]).by.dept).id; go({view:'committee', ctab:'new', nc:+m[1]}); } else pl(v); }; }
document.addEventListener('change', (e) => { if (!e.target.dataset.nfile || !nCur()) return; [...e.target.files].forEach((f) => nCur().files.push(f.name)); render(); });
document.addEventListener('input', (e) => {
  const t = e.target.dataset, d = nCur();
  if (t.nq) { S.nq = e.target.value; document.getElementById('nrl').innerHTML = nRev(); return; }
  if (!d) return;
  if (t.nf) { d.f[t.nf] = e.target.value; nLive(); }
  if (t.nr) { const [i, j] = t.nr.split('|'); d.rows[i][j] = e.target.value; nLive(); }
});
GD['new'] = ['안건 쓰기', '모든 안건은 여기서 씁니다. 다른 부서 담당 안건은 잠깁니다.', [['안건 종류 고르기', '[data-a="ntile"]'], ['부서 바꿔 보기', '[data-a="nlog"]'], ['우리 부서 안건', '[data-a="nopen"]']]];
GD.newc = ['안건 작성', '칸을 채우면 실제 서식이 바로 만들어집니다.', [['가져와서 시작', '[data-a="nex"]'], ['내용과 표', '.nt'], ['제출 전 확인', '#nck'], ['안건 미리보기', '#npv']]];
TOUR.splice(4, 0, {r:'staff', who:'사업 담당자', t:'다른 안건도 AION에서 쓰기', d:'「행사·프로그램」을 고르고 가져온 뒤 제출하세요.',
  ok:() => S.nd.some((d) => d.st === 'sent' && !d.auto), go:() => go({view:'committee', ctab:'new'}), make:() => { const d = nNew('event'); A.nex(); d.st = 'sent'; d.r = 1; S.nc = null; },
  tgt:() => S.view !== 'committee' || S.ctab !== 'new' ? '.sb [data-a="nav"][data-v="c:new"]' : !S.nc ? '[data-a="ntile"][data-v="event"]' : nCheck(nCur()).some((x) => x[0] === 'bad') ? '[data-a="nex"]' : '[data-a="nsend2"]'});
/* ================= v16: 범위 정리 · 회의록 배포 · 표결 요청 · 참가자격 · 계획서 수정 · PDF ================= */
