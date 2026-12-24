import fs from 'node:fs/promises';
import path from 'node:path';
import { open } from './envelope.mjs';
import { recoveryKey } from './verify-run.mjs';

async function main(root) {
  root = path.resolve(root);
  const key = await recoveryKey(root);
  const read = async file => {
    let envelope = JSON.parse(await fs.readFile(file));
    let bytes = open(envelope, key);
    if (envelope.header.name.startsWith('transport/')) bytes = open(JSON.parse(bytes), key);
    return JSON.parse(bytes);
  };
  const snapshot = await read(path.join(root, 'transport/account-snapshot.json.vii-backup'));
  const domains = snapshot['/workers/domains'].result;
  const routes = snapshot.zoneConfigs.flatMap(z => z['/workers/routes'].result || []);
  const workers = [];
  const directory = path.join(root, 'transport/config');
  for (const file of await fs.readdir(directory)) {
    if (!file.startsWith('workers-') || !file.endsWith('.vii-backup')) continue;
    for (const worker of await read(path.join(directory, file))) {
      const settings = worker.resources.settings.result;
      const bindings = settings.bindings || [];
      workers.push({
        name: worker.script,
        domains: domains.filter(d => d.service === worker.script).map(d => d.hostname),
        routes: routes.filter(r => r.script === worker.script).map(r => r.pattern),
        subdomain: worker.resources.subdomain.result,
        assets: settings.assets,
        dependencies: bindings.filter(b => !['plain_text', 'secret_text', 'json'].includes(b.type)),
        secretNames: (worker.resources.secrets.result || []).map(s => s.name),
        schedules: worker.resources.schedules.result,
      });
    }
  }
  await fs.writeFile(path.join(root, 'dependency-map.json'), JSON.stringify(workers, null, 2));
  console.log(JSON.stringify(workers.map(w => ({ name: w.name, domains: w.domains, routes: w.routes, databaseIds: w.dependencies.filter(b => b.type === 'd1').map(b => b.id), run_worker_first: w.assets?.config?.run_worker_first }))));
}
main(process.argv[2]).catch(() => { console.error('Inventory report failed; protected details omitted.'); process.exitCode = 1; });
