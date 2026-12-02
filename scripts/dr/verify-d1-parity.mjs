import fs from 'node:fs/promises';
import path from 'node:path';
import { open, sha256 } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

async function main(root) {
  root = path.resolve(root);
  const key = await recoveryKey(root);
  const outer = JSON.parse(await fs.readFile(path.join(root, 'transport/d1-source-checks.json.vii-backup')));
  const sources = JSON.parse(open(JSON.parse(open(outer, key)), key));
  // Use the canonical ASCII-framed verifier report. Earlier ad-hoc Windows
  // console output may have replaced Unicode in DDL metadata with U+FFFD.
  const manifest = JSON.parse(await fs.readFile(path.join(root, 'verified-manifest.json')));
  const restored = manifest.filter(r => r.sqlite && r.name.startsWith('d1/')).map(r => ({ name: r.name, ...r.sqlite }));
  await fs.writeFile(path.join(root, 'd1-restore-report.json'), JSON.stringify(restored, null, 2));
  const normalize = schema => schema.map(r => Array.isArray(r) ? r : [r.type, r.name, r.tbl_name, r.sql]).filter(r => !r[1].startsWith('_cf_')).map(r => [r[0], r[1], r[2], r[3]?.replace(/\r\n/g, '\n').trim()]).sort((a, b) => JSON.stringify(a.slice(0, 2)).localeCompare(JSON.stringify(b.slice(0, 2)), 'en'));
  const reports = sources.map(source => {
    const result = restored.find(r => r.name === 'd1/' + source.name + '.sql');
    if (!result) throw new Error('Missing restored database');
    const sourceSchema = normalize(source.schema), targetSchema = normalize(result.schema);
    const canonical = sourceSchema.toSorted((a,b) => a[0] === b[0] ? (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) : (a[0] < b[0] ? -1 : 1));
    return { name: source.name, tables: Object.keys(source.counts).length, schemaObjects: sourceSchema.length, schemaSha256: sha256(JSON.stringify(canonical)), schemaMatch: JSON.stringify(sourceSchema) === JSON.stringify(targetSchema), countsMatch: Object.entries(source.counts).every(([table, count]) => result.counts[table] === count), integrity: result.integrity };
  });
  await fs.writeFile(path.join(root, 'd1-parity-evidence.json'), JSON.stringify(reports, null, 2));
  console.log(JSON.stringify(reports));
  if (reports.some(r => !r.schemaMatch || !r.countsMatch || r.integrity !== 'ok')) process.exitCode = 1;
}
main(process.argv[2]).catch(() => { console.error('D1 source parity failed; protected details omitted.'); process.exitCode = 1; });
