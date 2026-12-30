/* ---- PDF 만들기 ---- */
const pdfPg = (b, n, hd) => '<div class="paper a4"><div class="ph">' + (hd || '2027-1 행정위원회 회의록(2027.1.4.)') + '</div>' + b + (n ? '<div class="pno">- ' + n + ' -</div>' : '') + '</div>';
const pdfOld = (m, L) => '<div class="agd"><p class="agh">' + (L.length > 1 ? m.key + ' 행정위원회 결의 목록' : esc(L[0].t)) + '</p>' + gridT(['결의번호', '안건', '부서', '금액'], L.map((x) => [x.code, x.t, x.dp || '-', x.a ? won(x.a) : '-'])) + '<p class="agc">본문은 원문 회의록을 따릅니다. 원문을 AION에 올리면 이 자리에 결의 본문이 들어갑니다.</p></div>';
function pdfPages(v) {
  const [k, a, b] = v.split('|');
  if (k === 'bid') { const L = rAgs('bid'); return {n:a === 'all' ? '2027-1 구매입찰위원회 회의록' : L[+a].no + ' ' + L[+a].t, h:L.filter((x, i) => a === 'all' || i === +a).map((x, i) => pdfPg(x.doc(), i + 1, '2027-1 구매입찰위원회 회의록(2027.1.18.)'))}; }
  const one = (key, i) => { const m = arcAll().find((x) => x.key === key), x = m.items[i]; return [m.nw ? pdfPg(agDocOf(agList()[x.i], x.i, true)) : pdfPg(pdfOld(m, [x]), 0, key + ' 행정위원회 회의록(' + aDate(m).replace(/\(.\)$/, '') + ')'), x]; };
  if (k === 'all') { const m = arcAll().find((x) => x.key === a); if (!m || m.nw) { const t = document.createElement('div'); t.innerHTML = bookHtml(true); return {n:'2027-1 행정위원회 회의록', h:[...t.children].map((e) => e.outerHTML)}; }
    const h = []; for (let i = 0; i < m.items.length; i += 18) h.push(pdfPg(pdfOld(m, m.items.slice(i, i + 18).concat(m.items.length === 1 ? m.items : [])), h.length + 1, a + ' 행정위원회 회의록(' + aDate(m).replace(/\(.\)$/, '') + ')')); return {n:a + ' 행정위원회 결의 목록', h}; }
  if (k === 'one') { const [h, x] = one(a, +b); return {n:x.code + ' ' + x.t, h:[h]}; }
  const P = Object.keys(S.ps || {}).filter((x) => S.ps[x]).map((x) => x.split('/')).sort((x, y) => x[0] === y[0] ? x[1] - y[1] : 0); return {n:'행정위원회 결의 ' + P.length + '건', h:P.map(([key, i]) => one(key, +i)[0])};
}
let _css = null;
async function pageImg(el, w, h, z) {
  if (!_css) _css = [...document.querySelectorAll('style')].map((s) => s.textContent).join('\n');
  const x = new XMLSerializer().serializeToString(el);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * z + '" height="' + h * z + '" viewBox="0 0 ' + w + ' ' + h + '"><foreignObject width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" style="width:' + w + 'px;background:#fff"><style>' + _css.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</style>' + x + '</div></foreignObject></svg>';
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await im.decode(); await new Promise((r) => setTimeout(r, 60));
  const c = document.createElement('canvas'); c.width = w * z; c.height = h * z; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
  return Uint8Array.from(atob(c.toDataURL('image/jpeg', .9).split(',')[1]), (ch) => ch.charCodeAt(0));
}
function pageText(el) {
  const R0 = el.getBoundingClientRect(), o = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const re = /\S+/g; let m; while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const b = r.getClientRects()[0]; if (b && b.width) o.push([b.left - R0.left, b.bottom - R0.top, b.height, b.width, m[0]]); } }
  return o;
}
/* 쪽 그림 위에 보이지 않는 글자를 얹어 검색·복사가 되게 한다 */
function pdfBuild(P) {
  const enc = new TextEncoder(), out = []; let len = 0; const off = [], put = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; out.push(b); len += b.length; }, obj = (i, b) => { off[i] = len; put(i + ' 0 obj\n'); [].concat(b).forEach(put); put('\nendobj\n'); };
  const W = 595.28, H = 841.89, hex = (s) => [...s].map((c) => c.length === 1 ? c.charCodeAt(0).toString(16).padStart(4, '0') : '').join('');
  put('%PDF-1.5\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, '<</Type/Pages/Count ' + P.length + '/Kids[' + P.map((p, i) => (6 + i * 3) + ' 0 R').join(' ') + ']>>');
  obj(3, '<</Type/Font/Subtype/Type0/BaseFont/HYSMyeongJo-Medium/Encoding/UniKS-UCS2-H/DescendantFonts[4 0 R]>>'); obj(4, '<</Type/Font/Subtype/CIDFontType0/BaseFont/HYSMyeongJo-Medium/CIDSystemInfo<</Registry(Adobe)/Ordering(Korea1)/Supplement 1>>/DW 1000/FontDescriptor 5 0 R>>');
  obj(5, '<</Type/FontDescriptor/FontName/HYSMyeongJo-Medium/Flags 6/FontBBox[0 -148 1001 880]/ItalicAngle 0/Ascent 880/Descent -148/CapHeight 700/StemV 80>>');
  P.forEach((p, i) => { const s = Math.min(W / p.w, H / p.h), x0 = (W - p.w * s) / 2, k = 6 + i * 3;
    const t = 'q ' + (p.w * s).toFixed(2) + ' 0 0 ' + (p.h * s).toFixed(2) + ' ' + x0.toFixed(2) + ' ' + (H - p.h * s).toFixed(2) + ' cm /I Do Q\nBT 3 Tr\n' + p.tx.map(([x, b, h, w, c]) => { const f = h * s * .8, z = w * s / (f * c.length) * 100; return '/F ' + f.toFixed(2) + ' Tf ' + z.toFixed(1) + ' Tz 1 0 0 1 ' + (x0 + x * s).toFixed(2) + ' ' + (H - b * s + f * .2).toFixed(2) + ' Tm <' + hex(c + ' ') + '> Tj'; }).join('\n') + '\nET';
    obj(k, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + W + ' ' + H + ']/Resources<</XObject<</I ' + (k + 1) + ' 0 R>>/Font<</F 3 0 R>>>>/Contents ' + (k + 2) + ' 0 R>>');
    obj(k + 1, ['<</Type/XObject/Subtype/Image/Width ' + p.iw + '/Height ' + p.ih + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + p.j.length + '>>stream\n', p.j, '\nendstream']);
    const tb = enc.encode(t); obj(k + 2, ['<</Length ' + tb.length + '>>stream\n', tb, '\nendstream']); });
  const N = 6 + P.length * 3, x = len; put('xref\n0 ' + N + '\n0000000000 65535 f \n'); for (let i = 1; i < N; i++) put(String(off[i]).padStart(10, '0') + ' 00000 n \n'); put('trailer<</Size ' + N + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF');
  return new Blob(out, {type:'application/pdf'});
}
async function pdfMake(v) {
  const D = pdfPages(v), box = document.createElement('div'); box.style.cssText = 'position:absolute;left:-9999px;top:0;width:794px'; document.body.appendChild(box);
  try { await document.fonts.ready; const P = [];
    for (let i = 0; i < D.h.length; i++) { box.innerHTML = D.h[i]; const e = box.firstElementChild; e.style.cssText = 'margin:0;border:0;box-shadow:none;min-width:0;max-width:none;width:794px'; await document.fonts.ready; const h = Math.ceil(e.getBoundingClientRect().height), t = pageText(e); pdfBusy('PDF 만드는 중 ' + (i + 1) + ' / ' + D.h.length + '쪽'); P.push({w:794, h, iw:1588, ih:h * 2, tx:t, j:await pageImg(e, 794, h, 2)}); }
    return {name:D.n.replace(/[\\/:*?"<>|\n]/g, ' ').slice(0, 80) + '.pdf', blob:pdfBuild(P), n:P.length};
  } finally { box.remove(); }
}
function pdfBusy(t) { let e = document.getElementById('pdfb'); if (!t) { if (e) e.remove(); return; } if (!e) { e = document.createElement('div'); e.id = 'pdfb'; e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; }
let _pb = false;
async function pdfSave(v) {
  if (_pb) return; _pb = true; pdfBusy('PDF 만드는 중');
  let msg = ''; try { const r = await pdfMake(v); window.__pdf = r; let d = null; const inA = window.claude && window.claude.use; if (inA) { pdfBusy('저장 창을 여는 중'); d = await Promise.race([window.claude.use('downloads'), new Promise((z) => setTimeout(() => z(null), 8000))]); }
    if (d) { await d.save({filename:r.name, data:r.blob}); msg = r.n + '쪽 PDF를 저장했습니다.'; } else if (inA) msg = '이 화면에서는 저장할 수 없습니다. 목업 파일을 브라우저로 열어 주세요.'; else { const a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = r.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); msg = r.n + '쪽 PDF를 내려받았습니다.'; }
  } catch (e) { msg = e && e.code === 'declined' ? 'PDF 저장을 취소했습니다.' : 'PDF를 만들지 못했습니다. 다른 브라우저(크롬)로 열어 주세요.'; window.__pdfe = e; }
  _pb = false; pdfBusy(''); S.toast = msg; render();
}
const psN = () => Object.values(S.ps || {}).filter(Boolean).length;
const psBar = () => '<div class="row jb psb"><span>' + (S.pson ? '받을 안건을 누르세요. <b>' + psN() + '건</b> 선택' : '') + '</span><div class="row">' + (S.pson ? B('선택한 ' + psN() + '건 PDF', 'pdf', 'sel', 'bl sm', !psN()) + B('선택 끝내기', 'pson', null, 'o sm') : B('안건 골라 PDF로 받기', 'pson', null, 'o sm')) + '</div></div>';
