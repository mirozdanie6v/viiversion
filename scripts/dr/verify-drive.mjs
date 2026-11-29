import fs from 'node:fs/promises';
import path from 'node:path';
import { sha256 } from './envelope.mjs';

async function verify(root) {
  root = path.resolve(root);
  const tasks = JSON.parse(await fs.readFile(path.join(root, 'offsite-readbacks.json'), 'utf8'));
  const results = [];
  for (const task of tasks) {
    if (!/^viiversion-dr-20261129-part-\d+\.zip$/.test(task.name)) throw new Error('Invalid archive name');
    const url = new URL(task.url);
    if (url.protocol !== 'https:' || !url.hostname.endsWith('.oaiusercontent.com')) throw new Error('Unexpected readback host');
    const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(60000) });
    if (!response.ok) throw new Error('Offsite download failed');
    const data = Buffer.from(await response.arrayBuffer());
    if (data.length !== task.bytes || sha256(data) !== task.sha256) throw new Error('Offsite archive mismatch');
    await fs.mkdir(path.join(root, 'readback'), { recursive: true });
    await fs.writeFile(path.join(root, 'readback', task.name), data);
    results.push({ name: task.name, driveFileId: task.driveFileId, bytes: data.length, sha256: task.sha256, verified: true });
    console.log(JSON.stringify(results.at(-1)));
  }
  let previous = [];
  try { previous = JSON.parse(await fs.readFile(path.join(root, 'offsite-evidence.json'), 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const combined = [...previous.filter(p => !results.some(r => r.name === p.name)), ...results];
  await fs.writeFile(path.join(root, 'offsite-evidence.json'), JSON.stringify(combined, null, 2));
}
verify(process.argv[2]).catch(() => { console.error('Offsite verification failed; signed URL omitted.'); process.exitCode = 1; });
