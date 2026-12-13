import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const exam = JSON.parse(read('exam.json'));
const variants = JSON.parse(read('variants.json'));
const assets = Object.fromEntries(['index.html', 'styles.css', 'app.js'].map(file => [file, read('wwwroot/' + file)]));
const source = read('server.mjs');
const examLoader = "JSON.parse(readFileSync(join(root, 'exam.json'), 'utf8'))";
const variantsLoader = "JSON.parse(readFileSync(join(root, 'variants.json'), 'utf8'))";
const assetLoader = "readFileSync(join(root, 'wwwroot', file))";
if (!source.includes(examLoader) || !source.includes(variantsLoader) || !source.includes(assetLoader)) {
  throw new Error('The Railway bundle could not find the exam and static asset loaders.');
}
const code = source
  .replace(examLoader, () => JSON.stringify(exam))
  .replace(variantsLoader, () => JSON.stringify(variants))
  .replace(assetLoader, () => `(${JSON.stringify(assets)})[file]`);
if (Buffer.byteLength(code) > 96_000) throw new Error('The bundle exceeds the Railway Function source limit.');
process.stdout.write(code);
