/* ---------------- 위원 화면 ---------------- */
function cMember() {
  const bidL = S.reqs.filter((q) => q.method === '입찰 의뢰' && q.status !== 'draft');
  const st = S.ad < 4 ? ['안건집 준비 중', 'g'] : S.ad === 4 ? ['사전 열람 가능', 'bl1'] : S.ad < 8 ? ['회의 종료 · 회의록 작성 중', 'am'] : ['회의록 확정', 'gr'];
  const cards = [['adm', '행정위원회 2027-1', '2027.1.4.(월) 15:00 · 온라인(줌)', st, agList().length + '건'], ['bid', '구매입찰위원회 2027-1', '2027.1.18.(월) 15:00 · 본관 회의실', bidL.length + bXs().length ? ['사전 열람 가능', 'bl1'] : ['안건 없음', 'g'], bidL.length + bXs().length + '건']];
  let h = '<div class="card" style="border-radius:0 0 8px 8px"><div class="g2">' + cards.map((c) => '<div class="card b" style="' + (S.mt === c[0] ? 'box-shadow:0 0 0 2px var(--p)' : '') + '"><div class="row jb"><b style="font-size:15px">' + c[1] + '</b>' + tg(c[3][0], c[3][1]) + '</div><div style="font-size:13px;color:var(--n500);margin:6px 0 10px">' + c[2] + ' · 안건 ' + c[4] + '</div><div class="row">' + B('열기', 'mt', c[0], S.mt === c[0] ? 'p sm' : 'o sm') + '<span style="font-size:12px;color:var(--n500)">출석</span>' + ['참석', '불참'].map((o) => '<button class="btn sm ' + (S.att[c[0]] === o ? 'bl' : 'o') + '" data-a="att" data-v="' + c[0] + '|' + o + '">' + o + '</button>').join('') + '</div></div>').join('') + '</div></div>';
  if (S.mt === 'adm') {
    if (S.ad < 4) return h + '<div class="card" style="margin-top:16px"><div class="note a">안건집이 아직 오지 않았습니다.</div></div>';
    const L = agList(), i = Math.min(S.mag, L.length - 1), a = L[i], min = S.ad >= 5, qs = S.mc[a.id] || [];
    h += '<div class="g2" style="margin-top:16px;grid-template-columns:260px minmax(0,1fr)"><div class="card" style="padding:12px"><b style="font-size:13px">' + (min ? '회의록' : '안건집') + ' (' + L.length + '건)</b><div class="mlist" style="margin-top:8px">' + L.map((x, k) => '<button class="' + (k === i ? 'on' : '') + '" data-a="mag" data-v="' + k + '">' + (min ? minNo(k) : agNo(k)) + ' ' + esc(x.title) + ((S.mc[x.id] || []).length ? ' · 질의 ' + S.mc[x.id].length : '') + '</button>').join('') + '</div></div>' +
      '<div class="card"><div class="soft" style="padding:12px"><div class="paper"><div class="ph">2027-1 행정위원회 ' + (min ? '회의록' : '안건') + '(2027.1.4.)</div>' + agDocOf(a, i, min) + '</div></div>' +
      '<h3 class="h3" style="margin-top:16px">' + (min ? '회의록 확인' : '사전 질의·의견') + '</h3>' + qs.map((t) => '<div class="qa">' + esc(t) + ' <span style="color:var(--n500);font-size:12px">· 위원02</span></div>').join('') +
      (min ? '<div class="row" style="margin-top:8px">' + (S.mok ? tg('회의록을 확인했습니다', 'gr') : B('회의록 확인', 'mok', null, 'p sm')) + '</div>' : '<textarea class="in" rows="2" style="width:100%;margin-top:8px" placeholder="이 안건에 대한 질의나 의견 (비우면 예시 문장이 들어갑니다)" data-mc="1">' + esc(S.mtext) + '</textarea><div class="row" style="margin-top:6px">' + B('질의 등록', 'mq', a.id, 'p sm') + '<span style="font-size:12px;color:var(--n500)">등록한 질의는 관리자 「회의 진행」 화면에 모입니다</span></div>') + '</div></div>';
    return h;
  }
  if (!bidL.length && !bXs().length) return h + '<div class="card" style="margin-top:16px"><div class="note a">구매입찰위원회 안건이 없습니다. 입찰요청이 구매팀에 접수되면 입찰 승인 안건이 올라옵니다. ' + (S.phase === 'after' ? B('예시 안건 받기', 'bdemo', null, 'o sm') : '') + '</div></div>';
  return h + '<div class="card" style="margin-top:16px"><div class="soft">' + bidL.map((q, k) => { const res = !!bNd(q, true) || ['bidres', 'order', 'end'].indexOf(q.status) >= 0; return '<div class="paper"><div class="ph">2027-1 구매입찰위원회 안건(2027.1.18.)</div>' + bDoc(q, k, res) + '</div>'; }).join('') + bX(null, bidL.length) + '</div></div>';
}

