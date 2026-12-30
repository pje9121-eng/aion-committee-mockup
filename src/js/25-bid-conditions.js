/* ---- 참가자격 ---- */
const BC = {
  exp:['수행 실적', ['최근 1년', '최근 3년', '최근 5년'], ['같은 종류 실적 1건 이상', '같은 종류 실적 3건 이상', '1건 1억원 이상 실적'], (a, b) => a + ' ' + b, '최근 3년', '같은 종류 실적 1건 이상'],
  area:['지역', ['서울', '서울·경기', '수도권'], null, (a) => '본점이 ' + a + '에 있는 업체', '서울·경기'],
  credit:['신용등급', ['B-', 'B0', 'BB-', 'BBB-'], null, (a) => '기업신용평가 ' + a + ' 이상', 'B-'],
  lic:['면허·등록', ['소프트웨어사업자', '정보통신공사업', '전기공사업', '실내건축공사업', '학술연구용역업'], null, (a) => a + ' 등록 업체', '소프트웨어사업자'],
  maker:['공급 자격', ['제조사 물품공급·기술지원 확약서', '정식 총판·대리점 증명서'], null, (a) => a + '를 낼 수 있는 업체', '제조사 물품공급·기술지원 확약서'],
  size:['기업 규모', ['소기업·소상공인', '중소기업', '여성기업'], null, (a) => a + ' 확인서가 있는 업체', '소기업·소상공인']};
const BCALL = '관련 법령의 입찰 참가자격을 갖춘 업체(별도 제한 없음)';
const bcV = (q, k) => (q.bcv = q.bcv || {})[k] || [BC[k][4], BC[k][5]], bcL = (q, k) => BC[k][3](...bcV(q, k)), bcA = (q) => q.bidCond.split('\n').map((x) => x.trim()).filter(Boolean);
function bidCondUI(q, ro) {
  if (!q.bidHow) return '<div class="fl">참가자격<div class="note a" style="font-weight:400;margin-top:6px">입찰방법을 먼저 고르세요. 방법에 따라 넣을 조건이 달라집니다.</div></div>';
  const dis = ro ? ' disabled' : '', L = bcA(q);
  let h = '<div class="fl">참가자격';
  if (q.bidHow === '일반경쟁입찰') h += '<p class="why">누구나 참가하는 방식이라 따로 조건을 두지 않습니다. 조건이 필요하면 제한경쟁입찰을 고르세요.</p>';
  else h += '<p class="why">' + (q.bidHow === '지명경쟁입찰' ? '부를 업체와 까닭을 아래 칸에 적으세요.' : '필요한 조건만 켜세요. 켜면 문장이 만들어져 공문과 입찰 안건에 그대로 들어갑니다.') + '</p>' + (q.bidHow === '지명경쟁입찰' ? '' : '<div class="bcl">' + Object.keys(BC).map((k) => { const on = L.indexOf(bcL(q, k)) >= 0, b = BC[k], v = bcV(q, k), s = (i, O) => '<select class="sel" aria-label="' + b[0] + '" data-bc="' + k + '|' + i + '"' + dis + '>' + O.map((o) => '<option' + (v[i] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>'; return '<div class="bci' + (on ? ' on' : '') + '"><button role="switch" aria-checked="' + on + '" data-a="bctg" data-v="' + k + '"' + dis + '><i></i>' + b[0] + '</button>' + (on ? '<div>' + s(0, b[1]) + (b[2] ? s(1, b[2]) : '') + '</div>' : '') + '</div>'; }).join('') + '</div>');
  h += '<label class="bct">공문에 들어갈 문장<textarea class="in" rows="' + Math.max(2, L.length + 1) + '" data-r="bidCond"' + dis + ' placeholder="' + (q.bidHow === '지명경쟁입찰' ? '예: ㈜○○, ㈜○○, ㈜○○ / 특수 장비를 보유한 업체가 3곳뿐임' : '직접 더 적을 수도 있습니다') + '">' + esc(q.bidCond) + '</textarea></label>';
  if (L.length >= 4) h += '<div class="note a" style="font-weight:400">조건이 ' + L.length + '개입니다. 참가할 업체가 줄어 유찰될 수 있습니다.</div>';
  return h + '</div>';
}
