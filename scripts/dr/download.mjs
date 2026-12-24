import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { seal, sha256 } from './envelope.mjs';

export function within(root, name) {
  const output = path.resolve(root, name);
  if (!output.startsWith(path.resolve(root) + path.sep)) throw new Error('Invalid backup path');
  return output;
}
export async function downloadTasks(root) {
  const tasks = JSON.parse(await fs.readFile(path.join(root, 'pending-downloads.json'), 'utf8'));
  const publicKey = await fs.readFile(path.join(root, 'recipient.pem'), 'utf8');
  const token = await fs.readFile(path.join(root, 'transport-token'), 'utf8');
  const receiptsPath = path.join(root, 'download-receipts.json');
  let receipts;
  try { receipts = JSON.parse(await fs.readFile(receiptsPath, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; receipts = []; }
  for (const task of tasks) {
    if (receipts.some(r => r.name === task.name && r.status === 'stored')) continue;
    const output = within(root, task.name + '.vii-backup');
    const url = new URL(task.url);
    if (url.protocol !== 'https:') throw new Error('HTTPS required');
    const trustedTransport = url.hostname === 'viiversion-dr-transfer-20261129.viiversion.workers.dev';
    if (task.transport && !trustedTransport) throw new Error('Refusing to send backup token to another host');
    let data;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(url, { headers: task.transport ? { authorization: `Bearer ${token}` } : {}, redirect: 'error', signal: AbortSignal.timeout(60000) });
        if (!response.ok) throw new Error(`Download status ${response.status}`);
        data = Buffer.from(await response.arrayBuffer());
        break;
      } catch { if (attempt === 2) throw new Error(`Download failed for ${task.name}; URL omitted`); }
    }
    if (task.expectedBytes !== undefined && data.length !== task.expectedBytes) throw new Error(`Size mismatch: ${task.name}`);
    if (task.md5 && createHash('md5').update(data).digest('hex') !== task.md5) throw new Error(`ETag mismatch: ${task.name}`);
    const envelope = seal(data, task.name, publicKey);
    await fs.mkdir(path.dirname(output), { recursive: true });
    await fs.writeFile(output, JSON.stringify(envelope), { flag: 'wx' });
    receipts.push({ name: task.name, status: 'stored', bytes: data.length, sha256: sha256(data), encryptedSha256: sha256(await fs.readFile(output)), downloadedAt: new Date().toISOString() });
    await fs.writeFile(receiptsPath + '.tmp', JSON.stringify(receipts, null, 2));
    await fs.rename(receiptsPath + '.tmp', receiptsPath);
    console.log(JSON.stringify({ stored: task.name, bytes: data.length }));
  }
  return receipts;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  downloadTasks(path.resolve(process.argv[2])).then(r => console.log(JSON.stringify({ stored: r.length }))).catch(() => { console.error('Backup download failed. Protected task details omitted.'); process.exitCode = 1; });
}
