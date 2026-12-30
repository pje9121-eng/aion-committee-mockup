// src/ 를 합쳐 index.html 한 파일로 만든다.  사용: node build.mjs
import {readFileSync as rd, readdirSync, writeFileSync} from 'node:fs';
const S = new URL('./src/', import.meta.url);
const txt = (p) => rd(new URL(p, S), 'utf8').replace(/\r\n/g, '\n');
const b64 = (p) => rd(new URL('assets/' + p, S)).toString('base64');
const css = txt('styles.css').replace(/\{\{FONT:([\w.]+)\}\}/g, (_, f) => b64(f));
const js = readdirSync(new URL('js/', S)).filter((f) => f.endsWith('.js')).sort().map((f) => txt('js/' + f)).join('')
  .replace('{{LOGO}}', () => b64('logo.jpg'))
  .replace('{{ARCHIVE}}', () => JSON.stringify(JSON.parse(txt('data/archive.json'))));
new Function(js); // 문법 확인
const out = txt('index.template.html').replace('/*{{CSS}}*/\n', () => css).replace('/*{{JS}}*/\n', () => js);
writeFileSync(new URL('./index.html', import.meta.url), out);
console.log('index.html ' + Buffer.byteLength(out).toLocaleString() + ' bytes');
