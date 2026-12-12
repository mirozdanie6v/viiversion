// Upload an encrypted local D1 backup to a presigned *test-database* import URL.
// Credentials/URLs are read from protected files and never printed.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { open } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

let stage = 'start';
async function upload(root) {
  root = path.resolve(root);
  stage = 'recovery-key';
  const key = await recoveryKey(root);
  stage = 'task-file';
  const tasks = JSON.parse(await fs.readFile(path.join(root, 'restore-imports.json'), 'utf8'));
  const receipts = [];
  for (const task of tasks) {
    if (!task.testDatabaseName.startsWith('vii213-restore-')) throw new Error('Test database required');
    if (!/^d1(?:-import(?:-v2)?)?\/[a-zA-Z0-9_-]+\.sql$/.test(task.source)) throw new Error('Invalid source');
    stage = 'decrypt-source';
    const data = open(JSON.parse(await fs.readFile(path.join(root, task.source + '.vii-backup'), 'utf8')), key);
    stage = 'source-digest';
    if (createHash('md5').update(data).digest('hex') !== task.etag) throw new Error('Source digest mismatch');
    stage = 'destination';
    const url = new URL(task.upload_url);
    if (url.protocol !== 'https:' || !url.hostname.endsWith('.r2.cloudflarestorage.com')) throw new Error('Unexpected import destination');
    stage = 'upload';
    const response = await fetch(url, { method: 'PUT', body: data, redirect: 'error', signal: AbortSignal.timeout(60000) });
    if (!response.ok) throw Object.assign(new Error('Test import upload failed'), { status: response.status });
    receipts.push({ source: task.source, databaseId: task.databaseId, uploaded: true, bytes: data.length });
    console.log(JSON.stringify({ uploaded: task.source, bytes: data.length }));
  }
  await fs.writeFile(path.join(root, 'restore-upload-receipts.json'), JSON.stringify(receipts, null, 2));
}
upload(process.argv[2]).catch(error => { console.error(JSON.stringify({ importUpload: 'failed', stage, error_type: error.constructor.name, code: error.cause?.code || error.code, status: error.status })); process.exitCode = 1; });
