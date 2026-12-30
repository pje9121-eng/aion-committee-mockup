/* ---------------- 사업관리 › 전체 사업 ---------------- */
function vProjects() {
  const L = S.P, tot = L.reduce((t, p) => t + total(p), 0);
  const need = L.filter((p) => commOf(p) && !S.sub[p.id]), wait = L.filter((p) => commOf(p) === 'adm' && S.sub[p.id] && !isPassed(p)), done = L.filter(isPassed);
  let h = '<div class="g4">' + [['전체 사업', L.length + '건'], ['총예산 (작성중 제외 · 천원)', num(tot / 1000)], ['총 집행 (작성중 제외 · 천원)', '-'], ['부모사업 연결', L.length + '건']].map((k) => '<div class="kp"><small>' + k[0] + '</small><b>' + k[1] + '</b></div>').join('') + '</div>';
  if (need.length) h += '<section class="sec-am"><div class="row jb"><h2>위원회 결의가 필요한 자녀사업 ' + need.length + '건</h2>' + B('결의 기준', 'rule', null, 'o sm') + '</div><p>재원과 세부예산 합계에 따라 위원회 사업결의가 필요합니다. 2027-1 행정위원회(2027.1.4.) 안건 제출 마감은 <b>2026.12.29.(화) 퇴근 전</b>입니다.</p>' +
    '<div class="sp2" style="margin-top:12px">' + need.map((p) => '<div class="row" style="background:#fff;border:1px solid #fde68a;border-radius:6px;padding:10px 12px"><b style="flex:1;font-weight:600">' + esc(p.name) + '</b><span class="s" style="font-size:12px;color:var(--n500)">' + esc(p.fund) + ' · ' + won(total(p)) + '</span>' + tg(CMN[commOf(p)], commOf(p) === 'adm' ? 'bl1' : 'vi') + B('AI 초안으로 안건 작성', 'resol', p.id, 'p sm') + '</div>').join('') + '</div></section>';
  else if (S.phase === 'after') h += '<section class="sec-gr"><h2>행정위원회 사업결의 완료 ' + done.length + '건</h2><p>승인된 산출근거별로 구매요청·입찰요청을 올릴 수 있습니다. ' + B('구매요청으로 가기', 'nav', 'c:buy', 'o sm') + '</p></section>';
  h += '<div class="row jb"><div class="ftab">' + ['전체', '계획', '시행', '평가', '성과', '작성중'].map((f) => '<button class="' + (S.filt === f ? 'on' : '') + '" data-a="filt" data-v="' + f + '">' + f + '</button>').join('') + '</div><div class="row"><select class="sel"><option>2027년</option></select><select class="sel"><option>부모사업</option></select></div></div>';
  h += '<div class="pgrp"><div class="pgh">' + ic('folder', 16) + '부모사업 <b style="color:var(--n800)">' + esc(PARENT.name) + '</b> · 자녀사업 ' + L.length + '건 · 기획처 기획팀' + (wait.length ? ' · 상정 ' + wait.length + '건' : '') + '</div>' +
    L.map((p) => '<div class="prow">' + chip('계획', 'bl1', '#3b82f6') + '<div class="nm"><b>' + esc(p.name) + '</b><small>' + esc(p.code) + ' · ' + esc(p.fund) + ' · ' + period(p) + ' · ' + ME.name + '</small></div><span style="font-weight:600;min-width:120px;text-align:right">' + won(total(p)) + '</span>' + commChip(p) + B('계획현황', 'plan', p.id, 'o sm') + B('예산', 'planb', p.id, 'o sm') + '</div>').join('') + '</div>';
  return '<div class="sp6">' + h + '</div>';
}

