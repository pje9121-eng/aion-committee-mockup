/* ---- 표결 요청 알림 ---- */
const vNo = (c, i) => { const L = S.lv[c], V = L.votes[i] || {}; return Object.keys(L.joined).filter((m) => !V[m]); };
const vMe = () => { for (const c of ['adm', 'bid']) { const L = S.lv[c]; if (L.st === 'live' && L.vote != null && !(L.votes[L.vote] || {})['위원02']) return {c, i:L.vote, ask:L.vask === L.vote, L}; } return null; };
function vBan() {
  if (S.role !== 'member') return ''; const v = vMe(); if (!v) return ''; const a = rAgs(v.c)[v.i]; if (!a) return '';
  const inn = v.L.joined['위원02'], bt = inn ? '<div class="vb">' + ['찬성', '반대', '기권'].map((k) => '<button data-a="vq" data-v="' + v.c + '|' + k + '">' + k + '</button>').join('') + '</div>' : B('회의 입장하고 투표하기', 'vgo', v.c, 'bl');
  const t = '<b>' + a.no + ' ' + esc(a.t) + '</b>';
  if (v.ask && S.vsn !== v.c + v.i) return '<div class="vpop" role="alertdialog" aria-label="표결 요청"><div><small>' + RN0[v.c] + ' · 관리자가 표결을 요청했습니다</small><h3>아직 투표하지 않으셨습니다</h3><p>' + t + '</p>' + bt + '<button class="vlat" data-a="vlater" data-v="' + v.c + v.i + '">안건을 먼저 읽기</button></div></div>';
  return '<div class="vbar" role="status"><span class="dot"></span><div><small>지금 표결 중 · 아직 투표하지 않았습니다</small>' + t + '</div>' + (S.view === 'committee' && S.ctab === 'room' && inn ? '' : bt) + '</div>';
}
function vBox(L, J, a) {
  const V = L.votes[L.cur], n = (k) => Object.values(V || {}).filter((x) => x === k).length, W = V ? vNo(S.rc, L.cur) : [], on = L.vote === L.cur;
  if (!V) return '「표결 시작」을 누르면 위원 화면에 표결 알림이 뜹니다.';
  const N = J.length || 1, d = J.length - W.length;
  return '<div class="vm"><i style="width:' + d / N * 100 + '%"></i></div><div><b>' + d + ' / ' + J.length + '명 투표</b> · 찬성 <b>' + n('찬성') + '</b> · 반대 <b>' + n('반대') + '</b> · 기권 <b>' + n('기권') + '</b></div>' +
    (W.length ? '<div class="vno"><b>아직 투표하지 않은 위원 ' + W.length + '명</b><div>' + W.map((m) => rchip(esc(m), 'y')).join('') + '</div>' + (on ? (L.vask === L.cur ? '<small>표결 요청을 보냈습니다. 위원 화면에 큰 창으로 뜹니다.</small>' : B('이 ' + W.length + '명에게 표결 요청', 'vask', null, 'bl sm')) : '<small>표결을 마감할 때까지 투표하지 않았습니다.</small>') + '</div>' : '<div class="vno ok"><b>출석 위원이 모두 투표했습니다</b></div>');
}
