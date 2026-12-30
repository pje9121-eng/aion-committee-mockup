/* ---------------- 공통 조각 ---------------- */
const chip = (t, c, d) => '<span class="chip ' + c + '">' + (d ? '<i style="background:' + d + '"></i>' : '') + esc(t) + '</span>';
const tg = (t, c) => '<span class="tag ' + c + '">' + esc(t) + '</span>';
const t10 = (t, c) => '<span class="t10 ' + c + '">' + esc(t) + '</span>';
const B = (label, a, v, cls, dis) => '<button class="btn ' + (cls || 'o') + '" data-a="' + a + '"' + (v != null ? ' data-v="' + esc(v) + '"' : '') + (dis ? ' disabled' : '') + '>' + label + '</button>';
const period = (p) => p.start + ' ~ ' + p.end;
function commChip(p) {
  const c = commOf(p);
  if (!c) return tg('위원회 결의 대상 아님', 'g');
  if (c === 'inn') return tg('대학혁신운영위원회 결의 필요', 'am');
  if (isPassed(p)) return tg('사업결의 ' + resWord(p) + ' · ' + codeOf(p), 'gr');
  if (S.sub[p.id]) return tg('행정위원회 상정 · ' + codeOf(p), 'bl1');
  return tg('행정위원회 결의 필요', 'am');
}

