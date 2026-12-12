import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { open, seal } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

async function prepare(data) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.VIIVERSION_PYTHON || 'python', [path.join(path.dirname(fileURLToPath(import.meta.url)), 'prepare_d1_import.py')], { windowsHide: true });
    let result = '';
    child.stdout.on('data', bytes => { result += bytes; });
    child.stderr.resume();
    child.on('error', reject);
    child.on('close', code => {
      try { const parsed = JSON.parse(result); code ? reject(new Error('Import preparation failed')) : resolve(parsed); }
      catch { reject(new Error('Invalid preparation response')); }
    });
    child.stdin.end(data);
  });
}
async function main(root) {
  root = path.resolve(root);
  const privateKey = await recoveryKey(root);
  const publicKey = await fs.readFile(path.join(root, 'recipient.pem'));
  const reports = [];
  await fs.mkdir(path.join(root, 'd1-import-v2'), { recursive: true });
  for (const file of await fs.readdir(path.join(root, 'd1'))) {
    if (!file.endsWith('.sql.vii-backup')) continue;
    const original = open(JSON.parse(await fs.readFile(path.join(root, 'd1', file))), privateKey);
    const result = await prepare(original);
    const normalized = Buffer.from(result.normalized, 'base64');
    const name = file.slice(0, -'.sql.vii-backup'.length);
    const source = 'd1-import-v2/' + name + '.sql';
    await fs.writeFile(path.join(root, source + '.vii-backup'), JSON.stringify(seal(normalized, source, publicKey)));
    reports.push({ name, originalSource: 'd1/' + name + '.sql', source, etag: createHash('md5').update(normalized).digest('hex'), ...result.evidence });
    console.log(JSON.stringify({ name, ...result.evidence }));
  }
  await fs.writeFile(path.join(root, 'prepared-imports-v2.json'), JSON.stringify(reports, null, 2));
}
main(process.argv[2]).catch(() => { console.error('D1 import preparation failed; protected details omitted.'); process.exitCode = 1; });
