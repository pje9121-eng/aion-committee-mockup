const LOGO="data:image/png;base64,{{LOGO}}";
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = (n) => Number(n || 0).toLocaleString('ko-KR');
const won = (n) => num(n) + '원';
const man = (n) => (Math.round(n / 10000)).toLocaleString('ko-KR') + '만';
const dot = (x) => { const v = String(x).split('-').map(Number); return v[0] + '.' + v[1] + '.' + (v[2] ? v[2] + '.' : ''); };
const josa = (w, a, b) => { const c = String(w).trim().slice(-1).charCodeAt(0); if (c < 0xAC00 || c > 0xD7A3) return w + a; return w + ((c - 0xAC00) % 28 ? a : b); };
const pad = (i) => String(i).padStart(2, '0');
const IC = {
  dash:'<rect x="3" y="3" width="7" height="8" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="15" width="7" height="6" rx="2"/>',
  folder:'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
  doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  gavel:'<path d="M14 4l6 6M11 7l6 6M8 10l6-6M10 12l-7 7"/><path d="M13 21h8"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
  org:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  back:'<path d="M15 6l-6 6 6 6"/>', print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z"/>'
};
const ic = (n, s) => '<svg viewBox="0 0 24 24" style="width:' + (s || 18) + 'px;height:' + (s || 18) + 'px;stroke:currentColor;fill:none;stroke-width:1.8">' + IC[n] + '</svg>';

