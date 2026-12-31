// Cała aplikacja w jednym pliku HTML, do obejrzenia na telefonie bez publikowania: node narzedzia/podglad.mjs
// Zapisuje ../_projekt/podglad.html. Bez pracy w tle i ikony na ekranie, reszta jak w aplikacji.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './przepisy.mjs';
const get = f => readFileSync(path.join(ROOT, 'strona', f), 'utf8');
// Każdy moduł staje się funkcją, więc nazwy z różnych plików się nie zderzają.
const wrap = f => {
  let code = get(f).replace(/^import \{(.+?)\} from '\.\/(\w+)\.js';$/gm, 'const {$1} = M.$2;');
  const names = [...code.matchAll(/^export (?:const|function\*?) (\w+)/gm)].map(m => m[1]);
  return `M.${f.slice(0, -3)} = (() => {\n${code.replace(/^export /gm, '')}\nreturn { ${names.join(', ')} };\n})();`;
};
const js = 'const M = {};\n' + ['format.js', 'logika.js', 'rysunki.js', 'przepisy.js', 'app.js'].map(wrap).join('\n');
if (/^\s*(import|export) /m.test(js)) throw Error('został nieprzerobiony import albo eksport');
// Czcionki też wchodzą do środka pliku.
const css = get('styl.css').replace(/url\((czcionki\/[^)]+)\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(path.join(ROOT, 'strona', f), 'base64')})`);
const html = get('index.html').replace(/^<link .*\n?/gm, '').replace('</head>', () => `<style>${css}</style>\n</head>`)
  .replace(/<script type="module".*<\/script>/, () => `<script type="module">\n${js.replaceAll('</script', '<\\/script')}\n</script>`);
writeFileSync(path.join(ROOT, '../_projekt/podglad.html'), html);
console.log('_projekt/podglad.html, ' + Math.round(html.length / 1024) + ' KB');
