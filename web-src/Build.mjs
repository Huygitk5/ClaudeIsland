// Đóng gói đảo vào ../web:  npm run build
import { createHash } from 'node:crypto';
import { copyFileSync, cpSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

const OUT = '../web';
const common = { bundle: true, minify: true, legalComments: 'eof', logLevel: 'info' };
await build({
  ...common,
  entryPoints: ['Main.js'],
  format: 'iife',
  loader: { '.svg': 'text' },
  outfile: OUT + '/island.js',
});
await build({ ...common, entryPoints: ['Style.css'], outfile: OUT + '/island.css' });
copyFileSync('index.html', OUT + '/index.html');
cpSync('tpl', OUT + '/tpl', { recursive: true });

// Dấu của mã nguồn, để build.cmd biết web/ có còn khớp với web-src/ hay không.
// Cách tính phải giống hệt tools/CheckWebBundle.ps1.
const files = readdirSync('.', { recursive: true })
  .map(f => f.replaceAll('\\', '/'))
  .filter(f => /\.(js|css|html)$/.test(f) && !f.startsWith('node_modules/'))
  .sort((a, b) => (a < b ? -1 : 1));
const hash = createHash('sha256');
for (const f of files) hash.update(f + '\n' + readFileSync(f, 'latin1').replaceAll('\r', ''), 'latin1');
writeFileSync(OUT + '/SourceHash.txt', hash.digest('hex') + '\n');
