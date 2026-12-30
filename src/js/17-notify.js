/* ---------------- 보완 요청(쪽지·메일·수톡) · 회의 공고(메일) ---------------- */
const CH = {note:['쪽지', '그룹웨어 쪽지함. 누르면 바로 안건 수정 화면이 열립니다'], mail:['메일', '같은 내용을 메일로 남깁니다. 긴 설명과 첨부에 씁니다'], su:['수톡', '마감이 가깝거나 쪽지를 안 읽을 때만 씁니다']};
const pic = (d) => d === ME.dept ? d + ' ' + ME.name : d + ' 안건 담당자';
function supOpen(o) { S.sm = Object.assign({note:true, mail:true, su:false, pv:'note'}, o); S.smt = ''; S.smd = '2026-12-29'; S.modal = {t:'sup'}; }
const supTxt = () => (S.smt || '').trim() || '산출근거의 단가 기준을 적고, 근거 자료를 붙여 다시 제출해 주세요.';
const dk = (d) => { const p = (d || '').split('-'); return p.length === 3 ? Number(p[1]) + '.' + Number(p[2]) + '.' : ''; };
const gwBar = (on) => '<div class="gw">' + ['전자결재', '공문', '메일', '게시판', '쪽지', '일정'].map((x) => '<span class="' + (x === on ? 'on' : '') + '">' + x + '</span>').join('') + '</div>';
function supModal() {
  const m = S.sm, t = supTxt(), n = ['note', 'mail', 'su'].filter((c) => m[c]).length, ttl = '[보완 요청] ' + m.no + ' ' + m.title;
  const pv = m.pv === 'su' ? '<div class="su"><b>수톡 · 행정위원회</b><p>' + esc(m.title) + ' 안건 보완이 필요합니다.<br>기한 ' + dk(S.smd) + '</p><span>AION에서 보기</span></div>'
    : gwBar(m.pv === 'note' ? '쪽지' : '메일') + '<div class="gwb"><b>' + esc(ttl) + '</b><small>보낸 사람 기획평가팀 · 받는 사람 ' + esc(pic(m.dept)) + '</small><p>' + esc(t).replace(/\n/g, '<br>') + '</p><p>기한: ' + dk(S.smd) + (m.pv === 'mail' ? '<br>고친 안건은 AION에서 제출하면 됩니다. 전자결재는 다시 올리지 않습니다.' : '') + '</p><span class="lk">안건 수정 화면 열기</span></div>';
  return '<div class="g2"><div><div class="kv"><span>안건</span><div>' + esc(m.no + ' ' + m.title) + '</div></div><div class="kv"><span>받는 사람</span><div>' + esc(pic(m.dept)) + '</div></div><label class="fl" for="smt">고칠 내용</label><textarea id="smt" class="ta" rows="4" data-lx="smt" placeholder="비우면 예시 문장이 들어갑니다">' + esc(S.smt || '') + '</textarea><label class="fl" for="smd">기한</label><input id="smd" class="ta" type="date" data-lx="smd" value="' + S.smd + '"><div class="fl">보내는 곳</div>' +
    Object.keys(CH).map((c) => '<button class="chs' + (m[c] ? ' on' : '') + '" aria-pressed="' + !!m[c] + '" data-a="mch" data-v="' + c + '"><b>' + (m[c] ? '✓ ' : '') + CH[c][0] + '</b><span>' + CH[c][1] + '</span></button>').join('') + '<div class="row" style="margin-top:14px">' + B('보완 요청 보내기', 'msend', null, 'bl', !n) + '</div></div><div><div class="row" style="gap:4px;margin-bottom:8px">' + Object.keys(CH).map((c) => B(CH[c][0] + ' 모양', 'mpv', c, m.pv === c ? 'p sm' : 'o sm')).join('') + '</div>' + pv +
    '<details style="margin-top:14px;font-size:13px"><summary>왜 쪽지를 기본으로 했나</summary><p>보완 요청은 결재가 아니라 담당자 한 사람에게 하는 업무 연락입니다. 전자결재나 공문으로 보내면 접수·결재가 다시 생깁니다. 쪽지는 그룹웨어 첫 화면에 안 읽은 수가 보여 가장 빨리 확인됩니다. 메일은 기록과 첨부를 맡고, 수톡은 급할 때만 씁니다.</p><p>쪽지와 수톡은 연동 방식을 아직 확인하지 못했습니다. 연동 전에는 메일이 먼저 동작합니다.</p></details></div></div>';
}
function logCard(c) {
  const L = S.fixreq.map((f, k) => [f, k]).filter((x) => x[0].c === c); if (!L.length) return '';
  return '<h3 class="h3" style="margin-top:20px">보완 요청 보낸 내역</h3><div class="tw"><table class="tb"><thead><tr><th>안건</th><th>받는 사람</th><th>보낸 곳</th><th>기한</th><th>확인</th><th>처리</th></tr></thead><tbody>' + L.map(([f, k]) => '<tr><td>' + esc(f.no + ' ' + f.title) + '</td><td class="s">' + esc(pic(f.dept)) + '</td><td>' + f.ch.map((x) => rchip(CH[x][0])).join('') + '</td><td>' + dk(f.due) + '</td><td>' + (f.rd ? rchip('읽음', 'g') : rchip('안 읽음', 'y') + (f.ch.indexOf('su') < 0 ? B('수톡 보내기', 'msu', k, 'o sm') : '')) + '</td><td>' + (f.st === 'done' ? rchip('수정본 도착', 'g') : B('수정본 받기(시연)', 'fixdone', k, 'o sm')) + '</td></tr>').join('') + '</tbody></table></div>';
}
function fixBan() {
  if (S.role !== 'staff') return '';
  const L = S.fixreq.map((f, k) => [f, k]).filter((x) => x[0].dept === ME.dept), n = L.filter((x) => x[0].st === 'sent').length;
  if (!L.length) return '';
  L.forEach((x) => { x[0].rd = true; });
  return '<div class="card" style="margin-bottom:12px;border:1px solid #F59E0B"><h3 class="h3" style="margin:0 0 8px">' + (n ? '보완 요청 ' + n + '건이 왔습니다' : '보완 요청을 모두 처리했습니다') + '</h3>' + L.map(([f, k]) => '<div class="row jb" style="padding:10px 0;border-top:1px solid var(--n100)"><div><b>' + esc(f.no + ' ' + f.title) + '</b> ' + f.ch.map((x) => rchip(CH[x][0])).join('') + '<div style="font-size:13px;color:var(--n600);margin-top:4px">' + esc(f.msg) + ' · 기한 ' + dk(f.due) + '</div></div>' + (f.st === 'done' ? rchip('수정본 제출함', 'g') : B('수정본 제출', 'fixdone', k, 'bl sm')) + '</div>').join('') + (n ? '<div style="font-size:12px;color:var(--n500);margin-top:6px">고친 안건은 여기서 바로 제출합니다. 전자결재는 다시 올리지 않습니다.</div>' : '') + '</div>';
}
const nmTxt = (c) => S.nmt[c] != null ? S.nmt[c] : '위원님께\n\n' + RN0[c] + ' 회의를 아래와 같이 엽니다. 안건집을 미리 보시고 참석 여부를 알려 주시기 바랍니다.';
function mailHtml(c) {
  return gwBar('메일') + '<div class="gwb"><b>[회의 공고] ' + RN0[c] + ' (' + RDT[c] + ')</b><small>보낸 사람 ' + (c === 'adm' ? '기획평가팀' : '구매팀') + ' · 받는 사람 위원 ' + RO[c].length + '명</small><p>' + esc(nmTxt(c)).replace(/\n/g, '<br>') + '</p><table class="mt"><tbody>' + [['일시', RDT[c]], ['장소', '온라인 Zoom (회의 ID ' + ZID[c] + ')'], ['안건', rAgs(c).length + '건'], ['첨부', '안건집 PDF, 일정 파일(.ics)']].map((r) => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join('') + '</tbody></table><button class="lk" data-a="rsvp" data-v="참석">참석</button><button class="lk no" data-a="rsvp" data-v="불참">불참</button></div>';
}
function mailModal() {
  const c = S.rc;
  return '<div class="g2"><div><div class="kv"><span>받는 사람</span><div>위원 ' + RO[c].length + '명<div class="pcs">' + RO[c].map((m) => '<span class="pc">' + esc(m) + '</span>').join('') + '</div></div></div><div class="kv"><span>참조</span><div>안건 제안부서 담당자</div></div><div class="kv"><span>첨부</span><div>안건집 PDF, 일정 파일</div></div><label class="fl" for="nmt">안내 문장</label><textarea id="nmt" class="ta" rows="7" data-nm="' + c + '">' + esc(nmTxt(c)) + '</textarea><p style="font-size:13px;color:var(--n500)">메일의 참석·불참 단추를 누르면 응답이 이 화면에 모입니다. 응답이 없는 위원에게만 다시 보낼 수 있습니다.</p><div class="row">' + B('메일로 공고 보내기', 'nsend', null, 'bl') + '</div></div><div>' + mailHtml(c) + '</div></div>';
}
(() => {
  const is = TOUR.findIndex((t) => t.r === 'staff' && /결의 결과 받기/.test(t.t));
  TOUR.splice(is, 0, {r:'staff', who:'시설 사용 담당자(총무인사팀)', t:'담당 부서 안건: 시설 사용 표 불러와 제출', d:'시설 사용은 총무인사팀 담당자만 씁니다. 총무인사팀으로 바꾸고, 결의가 끝난 문서를 모두 불러온 뒤 제출하세요. 기획팀이나 다른 사람으로 바꾸면 잠기는 것도 볼 수 있습니다.',
    ok:() => S.tb.facility.st === 'sent', go:() => go({view:'committee', ctab:'tpl'}), make:() => { if (!tRows('facility').length) tFill('facility'); S.tb.facility.st = 'sent'; },
    tgt:() => S.ctab !== 'tpl' ? '[data-a="none"]' : S.login !== 'oh' ? '[data-a="login"][data-v="oh"]' : tLeft('facility').length ? '[data-a="tall"]' : '[data-a="tsend"]'});
  const ia = TOUR.findIndex((t) => t.r === 'admin');
  TOUR.splice(ia, 0, {r:'admin', who:'위원회 관리자(기획평가팀)', t:'보완 요청을 쪽지와 메일로 보내기', d:'고칠 안건 옆의 「보완 요청」을 누르세요. 쪽지와 메일이 함께 가고, 급하면 수톡을 더합니다. 읽었는지와 수정본이 왔는지는 아래 내역에서 봅니다.',
    ok:() => S.fixreq.length > 0, go:() => go({view:'committee', ctab:'admin', adt:'adm', ast:1}), make:() => { const L = agList(), i = L.findIndex((a) => a.pid); supOpen({src:'접수', i, no:agNo(i), title:L[i].title, dept:L[i].dept}); A.msend(); },
    tgt:() => S.modal && S.modal.t === 'sup' ? '[data-a="msend"]' : '[data-a="sup"]'});
  const ir = TOUR.findIndex((t) => t.r === 'admin' && /^회의실: 공고/.test(t.t)), old = TOUR[ir].tgt;
  TOUR[ir].tgt = () => S.modal && S.modal.t === 'mail' ? '[data-a="nsend"]' : old();
  TOUR[ir].d = TOUR[ir].d.replace('회의 공고를 보내고', '회의 공고를 메일로 보내고');
})();

