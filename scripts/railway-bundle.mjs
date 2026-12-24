import { readFileSync } from 'node:fs';
import { brotliCompressSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8').replace(/\r\n/g, '\n');
const exam = JSON.parse(read('exam.json'));
const variants = JSON.parse(read('variants.json'));
const sendUpPapers = JSON.parse(read('send-up-papers.json'));
const assets = Object.fromEntries(['index.html', 'styles.css', 'app.js', 'mth202-logic.html'].map(file => [file, read('wwwroot/' + file)]));
const payload = brotliCompressSync(JSON.stringify({ exam, variants, sendUpPapers, assets })).toString('base64');
const source = read('server.mjs');
const replacements = new Map([
  ["import { createStudentAccounts } from './student-accounts.mjs';", read('student-accounts.mjs')],
  ["JSON.parse(readFileSync(join(root, 'exam.json'), 'utf8'))", 'bundled.exam'],
  ["JSON.parse(readFileSync(join(root, 'variants.json'), 'utf8'))", 'bundled.variants'],
  ["JSON.parse(readFileSync(join(root, 'send-up-papers.json'), 'utf8'))", 'bundled.sendUpPapers'],
  ["readFileSync(join(root, 'wwwroot', file))", 'bundled.assets[file]']
]);
let code = source;
for (const [loader, embedded] of replacements) {
  if (!code.includes(loader)) throw new Error('The Railway bundle could not find a source loader.');
  code = code.replace(loader, () => embedded);
}
code = `import { brotliDecompressSync } from 'node:zlib';\nconst bundled = JSON.parse(brotliDecompressSync(Buffer.from('${payload}', 'base64')).toString('utf8'));\n` + code;
if (Buffer.byteLength(code) > 96_000) throw new Error('The bundle exceeds the Railway Function source limit.');
process.stdout.write(code);
