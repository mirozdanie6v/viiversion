// Rehearse an independent HTTP media origin using recovered bytes in memory.
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { open, sha256 } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

async function main(root) {
  root = path.resolve(root);
  const privateKey = await recoveryKey(root);
  const metadata = JSON.parse(open(JSON.parse(await fs.readFile(path.join(root, 'r2-metadata.vii-backup'))), privateKey));
  const objects = new Map();
  for (const record of metadata) {
    const file = path.resolve(root, 'r2/max-tour-demo-v28-media', record.key + '.vii-backup');
    if (!file.startsWith(root + path.sep)) throw new Error('Invalid media path');
    const bytes = open(JSON.parse(await fs.readFile(file)), privateKey);
    if (bytes.length !== record.size) throw new Error('Restored media size mismatch');
    const md5 = createHash('md5').update(bytes).digest('hex');
    if (/^[a-f0-9]{32}$/.test(record.etag) && md5 !== record.etag) throw new Error('Restored media ETag mismatch');
    objects.set(record.key, { bytes, record });
  }
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const key = decodeURIComponent(url.pathname.slice('/tour-media/'.length));
    const item = url.pathname.startsWith('/tour-media/') && objects.get(key);
    if (!item || request.method !== 'GET') { response.writeHead(404); response.end(); return; }
    const headers = { 'content-type': item.record.http_metadata?.contentType || 'application/octet-stream', 'content-length': String(item.bytes.length), etag: '"' + item.record.etag + '"' };
    if (item.record.http_metadata?.cacheControl) headers['cache-control'] = item.record.http_metadata.cacheControl;
    response.writeHead(200, headers);
    response.end(item.bytes);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const reports = [];
  try {
    for (const [key, item] of objects) {
      const response = await fetch(origin + '/tour-media/' + key.split('/').map(encodeURIComponent).join('/'));
      const bytes = Buffer.from(await response.arrayBuffer());
      if (response.status !== 200 || sha256(bytes) !== sha256(item.bytes) || response.headers.get('content-type') !== item.record.http_metadata.contentType) throw new Error('Restored HTTP media mismatch');
      reports.push({ key, bytes: bytes.length, sha256: sha256(bytes), contentType: response.headers.get('content-type'), verified: true });
    }
    if ((await fetch(origin + '/tour-media/missing')).status !== 404) throw new Error('Missing media response mismatch');
  } finally {
    await new Promise(resolve => server.close(resolve));
    for (const item of objects.values()) item.bytes.fill(0);
  }
  await fs.writeFile(path.join(root, 'r2-http-restore-evidence.json'), JSON.stringify(reports, null, 2));
  console.log(JSON.stringify({ restoredHttpObjects: reports.length, bytes: reports.reduce((n, r) => n + r.bytes, 0), checksumsAndContentTypesMatch: true, sourceR2Changed: false }));
}
main(process.argv[2]).catch(() => { console.error('Media restore failed; protected details omitted.'); process.exitCode = 1; });
