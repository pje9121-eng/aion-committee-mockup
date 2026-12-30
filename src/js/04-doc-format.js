/* ---------------- 한글 안건 서식 ---------------- */
const SES = {y:2027, r:1, m:1, d:4, w:'월'};
const agDocOf = (a, i, min) => a.nd ? ndDoc(nOf(a.nd), min ? minNo(i) : agNo(i), min) : a.pid ? resDoc(proj(a.pid), i, min) : a.tk ? tplDoc(a.tk, min ? minNo(i) : agNo(i), min) : otherDoc(a, i, min);
function memoOf(p) {
  const m = {c1:'2026학년도 행정26-10-06\n입찰 승인(제한경쟁입찰)', c5:'2024학년도 행정24-7-15\n법무법인 가나 · 수의계약', c3:'2024학년도 행정24-16-12\n10,900,000원(대학발전위원회 행사)'}[p.id];
  return m || '';
}
function excerpt(p) {
  const i = agIdx(p.id);
  if (i < 0) return '<div class="note a">아직 위원회에 상정되지 않았습니다.</div>';
  const min = isPassed(p);
  return '<div class="soft"><div class="paper"><div class="ph">2027-1 행정위원회 ' + (min ? '회의록' : '안건') + '(2027.1.4.) · 발췌</div>' + resDoc(p, i, min) + '</div></div>';
}

