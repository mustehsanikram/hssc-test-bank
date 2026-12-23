import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = fileURLToPath(new URL('../', import.meta.url));
const [revision] = process.argv.slice(2);
const readAsset = file => revision
  ? execFileSync('git', ['show', revision + ':wwwroot/' + file], { cwd: root, encoding: 'utf8' })
  : readFileSync(new URL('../wwwroot/' + file, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

const full = readAsset('mth202-full.js');
const boundary = '\n// Draw one written question from each pool, in increasing difficulty.\n';
const writtenStart = full.indexOf(boundary);
if (writtenStart < 0 || !full.slice(writtenStart).includes('globalThis.mth202FinalWritten = [')) {
  throw new Error('The full-term written question bank is missing.');
}

const practice = {
  'mth202-logic.js': readAsset('mth202-logic.js'),
  'mth202-full.js': '// The MTH202 question banks are delivered by the extra and sequences scripts.\n'
};
const pack = source => gzipSync(source, { level: 9 }).toString('base64');
const variables = {
  MTH202_LOGIC_GZIP: pack(readAsset('mth202-logic-extra.js') + '\n' + full.slice(0, writtenStart)),
  MTH202_SEQUENCES_GZIP: pack(readAsset('mth202-sequences.js') + '\n' + full.slice(writtenStart)),
  MTH202_PRACTICE_ASSETS_GZIP: pack(JSON.stringify(practice))
};
for (const [name, value] of Object.entries(variables)) {
  if (value.length > 32768) {
    throw new Error(name + ' exceeds Railway’s 32768-character variable limit.');
  }
}
process.stdout.write(JSON.stringify(variables) + '\n');

