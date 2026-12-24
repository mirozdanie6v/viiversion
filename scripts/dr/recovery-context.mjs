// Recover controller metadata after a client/kernel restart. Never print keys,
// record values, signed URLs or transport tokens.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createPublicKey, createHash } from 'node:crypto';
import { open, sealWeb } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';
import { collectDurableBatch, collectWorkerBatch } from './collect-cloudflare.mjs';

async function main(root, offset) {
  root = path.resolve(root);
  const key = await recoveryKey(root);
  const read = async file => {
    let envelope = JSON.parse(await fs.readFile(path.join(root, file + '.vii-backup')));
    let bytes = open(envelope, key);
    if (envelope.header.name.startsWith('transport/')) bytes = open(JSON.parse(bytes), key);
    return JSON.parse(bytes);
  };
  const inventory = await read('transport/do-inventory.json');
  const jobs = inventory.filter(x => ['BookingSession', 'BrandRunCoordinator'].includes(x.namespace.class)).flatMap(x => x.objects.filter(o => o.hasStoredData).map(o => ({ ns: x.namespace.id, class: x.namespace.class, id: o.id })));
  const reports = JSON.parse(await fs.readFile(path.join(root, 'd1-restore-report.json')));
  let prepared = [];
  try { prepared = JSON.parse(await fs.readFile(path.join(root, 'prepared-imports.json'))); } catch {}
  const sources = [];
  for (const report of reports) {
    const name = report.name.slice(3, -4);
    const normalized = prepared.find(p => p.name === name);
    const source = normalized?.source || report.name;
    const envelope = JSON.parse(await fs.readFile(path.join(root, source + '.vii-backup')));
    sources.push({ name, source, originalSource: report.name, etag: createHash('md5').update(open(envelope, key)).digest('hex'), counts: report.counts });
  }
  let active;
  try { const value = JSON.parse(await fs.readFile(path.join(root, 'restore-imports.json')))[0]; active = { databaseId: value.databaseId, testDatabaseName: value.testDatabaseName, source: value.source, etag: value.etag, filename: value.filename }; } catch {}
  console.log(JSON.stringify({ spki: createPublicKey(key).export({ type: 'spki', format: 'der' }).toString('base64'), webSeal: sealWeb.toString(), doCollector: collectDurableBatch.toString(), workerCollector: collectWorkerBatch.toString(), totalDOJobs: jobs.length, offset, remainingDO: jobs.slice(offset), sources, activeTest: active }));
}
main(process.argv[2], Number(process.argv[3] || 0)).catch(() => { console.error('Recovery context unavailable; protected details omitted.'); process.exitCode = 1; });
