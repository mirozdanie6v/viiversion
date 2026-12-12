import fs from 'node:fs/promises';
import path from 'node:path';
import { open } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

const root = path.resolve(process.argv[2]);
const key = await recoveryKey(root);
const manifest = JSON.parse(await fs.readFile(path.join(root, 'verified-manifest.json')));
const inventoryOuter = JSON.parse(await fs.readFile(path.join(root, 'transport/do-inventory.json.vii-backup')));
const inventory = JSON.parse(open(JSON.parse(open(inventoryOuter, key)), key));
const expected = new Set(inventory.flatMap(n => n.objects.filter(o => o.hasStoredData).map(o => n.namespace.class + ':' + o.id)));
const restored = new Set(manifest.filter(r => r.verified).flatMap(r => (r.durableObjects || []).filter(o => o.integrity === 'ok' && o.reopen_parity).map(o => o.class + ':' + o.id)));
const missing = [...expected].filter(id => !restored.has(id));
const extra = [...restored].filter(id => !expected.has(id));
const d1 = manifest.filter(r => r.name.startsWith('d1/') && r.sqlite?.integrity === 'ok');
const media = manifest.filter(r => r.name.startsWith('r2/max-tour-demo-v28-media/') && r.verified);
const failures = manifest.filter(r => !r.verified);
let catalog = [], offsite = [];
try { catalog = JSON.parse(await fs.readFile(path.join(root, 'archive-catalog.json'))); } catch {}
try { offsite = JSON.parse(await fs.readFile(path.join(root, 'offsite-evidence.json'))); } catch {}
const result = { d1: d1.length, mediaObjects: media.length, mediaBytes: media.reduce((n,r) => n + r.bytes, 0), expectedDurableObjects: expected.size, restoredDurableObjects: restored.size, missingDurableObjects: missing.length, extraDurableObjects: extra.length, failedFiles: failures.length, localArchiveParts: catalog.length, offsiteVerifiedParts: offsite.filter(p => p.verified).length, completeLocalData: d1.length === 13 && media.length === 52 && missing.length === 0 && extra.length === 0 && failures.length === 0 };
await fs.writeFile(path.join(root, 'backup-completeness.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result));
