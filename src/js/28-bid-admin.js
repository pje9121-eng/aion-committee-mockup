/* ---- 구매입찰위원회(관리자): 진행판 + 안건 문서 ---- */
function cBidAdmin() {
  const L = S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft'), t = S.bat || 'kb', n = L.length + bXs().length;
  const T = '<div class="tabs" style="margin:0 0 16px">' + [['kb', '진행판'], ['ok', '입찰 승인 안건'], ['res', '입찰 결과 안건']].map((x) => '<button class="tab' + (t === x[0] ? ' on' : '') + '" data-a="bat" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
  if (t === 'kb') return '<div class="card" style="border-radius:0 0 8px 8px">' + T + bidFlow() + '</div>';
  const res = t === 'res', bx = bX(res, L.length), D = L.filter((q) => !res || bNd(q, true));
  return '<div class="card" style="border-radius:0 0 8px 8px">' + T + (D.length || bx ? '<div class="soft">' + D.map((q, i) => '<div class="paper"><div class="ph">2027-1 구매입찰위원회 안건(2027.1.18.)</div>' + bDoc(q, i, res) + '</div>').join('') + bx + '</div>' : '<div class="note a">' + (res ? '개찰이 끝나면 구매팀이 입찰 결과 안건을 씁니다.' : '입찰요청을 접수하면 입찰 승인 안건이 만들어집니다.') + '</div>') + '</div>';
}
