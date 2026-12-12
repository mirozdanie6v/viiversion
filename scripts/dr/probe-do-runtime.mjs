// Prove that an exported physical SQLite+WAL snapshot remains readable through
// Durable Object storage APIs in an isolated workerd runtime. No application
// integrations, credentials, network fetches or production classes are loaded.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { open } from './envelope.mjs';
import { recoveryKey, inspect } from './verify-run.mjs';

const script = `export class Probe { constructor(state) { this.state = state; }
  async fetch(request) { if(request.method==='POST') await this.state.storage.put('fixture',true);
    const values=await this.state.storage.list();
    return Response.json({keyCount:values.size,types:[...values.values()].map(v=>typeof v).sort()}); }
  async alarm() {} }
export default { async fetch(request,env) { return env.PROBE.get(env.PROBE.idFromName('recovery-check')).fetch(request); } };`;

async function findSqlite(directory) {
  const result = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await findSqlite(file));
    else if (/^[a-f0-9]{64}\.sqlite$/.test(entry.name)) result.push(file);
  }
  return result;
}
async function extract(zip, target) {
  const code = "import io,zipfile,pathlib,sys; target=pathlib.Path(sys.argv[1]); z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); names=z.namelist(); assert 'main.sqlite' in names and not any('INCOMPLETE' in n for n in names); assert not set(names)-{'main.sqlite','main.sqlite-wal','main.sqlite-shm'}; [(pathlib.Path(str(target)+n[len('main.sqlite'):])).write_bytes(z.read(n)) for n in names]";
  await new Promise((resolve, reject) => {
    const child = spawn(process.env.VIIVERSION_PYTHON || 'python', ['-c', code, target], { windowsHide: true });
    child.stderr.resume();
    child.on('error', reject);
    child.on('close', status => status === 0 ? resolve() : reject(new Error('Snapshot extraction failed')));
    child.stdin.end(zip);
  });
}
async function main(root, modulePath) {
  root = path.resolve(root);
  const { Miniflare, convertV4MiniflareOptions } = await import(pathToFileURL(path.resolve(modulePath)).href);
  const key = await recoveryKey(root);
  const decode = async name => {
    let envelope = JSON.parse(await fs.readFile(path.join(root, name + '.vii-backup'), 'utf8'));
    let bytes = open(envelope, key);
    if (envelope.header.name.startsWith('transport/')) bytes = open(JSON.parse(bytes), key);
    const value = JSON.parse(bytes);
    return Array.isArray(value) ? value : value.entries;
  };
  const critical = await decode('transport/critical-000.json');
  const batch = await decode('transport/do/batch-0000.json');
  const jobs = [...critical, ...['BrandRunCoordinator', 'BookingSession'].map(c => batch.find(e => e.class === c)).filter(Boolean)];
  const results = [];
  for (const job of jobs) {
    const work = path.join(root, 'runtime-probe-' + randomUUID());
    await fs.mkdir(work);
    const legacyOptions = { modules: true, script, host: '127.0.0.1', cf: false, telemetry: { enabled: false }, compatibilityDate: '2026-08-15', durableObjects: { PROBE: { className: 'Probe', useSQLite: true } }, durableObjectsPersist: work, resourcePersistencePath: work };
    const options = convertV4MiniflareOptions ? convertV4MiniflareOptions(legacyOptions) : legacyOptions;
    let instance;
    try {
      instance = new Miniflare(options);
      const fixture = await instance.dispatchFetch('https://probe.invalid/', { method: 'POST' });
      if (!fixture.ok) throw new Error('Fixture runtime HTTP ' + fixture.status);
      const fixtureResult = await fixture.json();
      if (fixtureResult.keyCount !== 1) throw new Error('Fixture storage not initialized');
      await instance.dispose(); instance = null;
      const databases = await findSqlite(work);
      if (databases.length !== 1) {
        console.error(JSON.stringify({ persistenceRoot: options.resourcePersistencePath, fixtureFiles: await fs.readdir(work, { recursive: true }) }));
        throw new Error('Unexpected isolated storage layout');
      }
      const target = databases[0];
      // Replace only fixture files under the checked, unique scratch directory.
      for (const suffix of ['', '-wal', '-shm']) await fs.rm(target + suffix, { force: true });
      const zip = Buffer.from(job.zip, 'base64');
      const physical = await inspect({ kind: 'do', data: zip.toString('base64'), scratch_root: root });
      await extract(zip, target);
      instance = new Miniflare(options);
      const response = await instance.dispatchFetch('https://probe.invalid/');
      const logical = await response.json();
      const expected = physical.counts._cf_KV || 0;
      if (!response.ok || logical.keyCount !== expected) throw new Error('Logical DO restore mismatch');
      results.push({ class: job.class, id: job.id, keyCount: logical.keyCount, readableByDurableObjectStorage: true });
      console.log(JSON.stringify({ class: job.class, restoredKeys: logical.keyCount, runtime: 'workerd', verified: true }));
    } finally {
      if (instance) await instance.dispose();
      const actual = await fs.realpath(work);
      if (!actual.startsWith(root + path.sep) || !path.basename(actual).startsWith('runtime-probe-')) throw new Error('Unsafe scratch cleanup');
      await fs.rm(actual, { recursive: true, force: true });
    }
  }
  await fs.writeFile(path.join(root, 'do-runtime-restore-evidence.json'), JSON.stringify(results, null, 2));
}
main(process.argv[2], process.argv[3]).catch(error => { console.error(JSON.stringify({ runtimeRestore: 'failed', error_type: error.constructor.name, message: error.message })); process.exitCode = 1; });
