import fs from 'node:fs/promises';
import path from 'node:path';
import { open } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

const root = path.resolve(process.argv[2]);
const key = await recoveryKey(root);
const sourceEnvelope = JSON.parse(open(JSON.parse(await fs.readFile(path.join(root, 'transport/d1-source-checks.json.vii-backup'))), key));
const sources = JSON.parse(open(sourceEnvelope, key));
const restored = JSON.parse(await fs.readFile(path.join(root, 'd1-restore-report.json')));
for (const source of sources) {
  const target = restored.find(r => r.name === 'd1/' + source.name + '.sql');
  const changed = source.schema.filter(s => JSON.stringify([s.type, s.name, s.tbl_name, s.sql]) !== JSON.stringify(target.schema.find(r => r[0] === s.type && r[1] === s.name)));
  if (!changed.length) continue;
  const first = changed[0], other = target.schema.find(r => r[0] === first.type && r[1] === first.name);
  const redact = sql => sql?.replace(/'(?:''|[^'])*'/g, "'<literal>'");
  console.log(JSON.stringify({ name: source.name, changedObjects: changed.length, firstObject: first.name, sourceDDL: redact(first.sql), restoredDDL: redact(other?.[3]) }));
  break;
}
