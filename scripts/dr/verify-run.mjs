import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPrivateKey } from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { open, sha256 } from './envelope.mjs';

const directory = path.dirname(fileURLToPath(import.meta.url));
export async function recoveryKey(root) {
  root = path.resolve(root);
  let passphrase;
  if (process.env.VIIVERSION_RECOVERY_PASSPHRASE_FILE) passphrase = await fs.readFile(process.env.VIIVERSION_RECOVERY_PASSPHRASE_FILE, 'utf8');
  else if (process.platform === 'win32') {
    // Inline PowerShell is supported even when script-file execution is disabled;
    // this does not change the host's execution policy. No secret is an argument.
    const command = "$ErrorActionPreference='Stop'; $null=[Reflection.Assembly]::LoadWithPartialName('System.Security'); $hex=[IO.File]::ReadAllText($env:VIIVERSION_DPAPI_PATH); [byte[]]$bytes=for($i=0;$i -lt $hex.Length;$i+=2){[Convert]::ToByte($hex.Substring($i,2),16)}; $plain=[Security.Cryptography.ProtectedData]::Unprotect($bytes,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser); try {[Console]::Write([Text.Encoding]::Unicode.GetString($plain))}finally{[Array]::Clear($plain,0,$plain.Length)}";
    passphrase = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command], { encoding: 'utf8', windowsHide: true, env: { ...process.env, VIIVERSION_DPAPI_PATH: path.join(root, 'recovery-password.dpapi') }, stdio: ['ignore', 'pipe', 'pipe'] });
  }
  else throw new Error('Protected recovery passphrase file required');
  return createPrivateKey({ key: await fs.readFile(path.join(root, 'recovery.key.pem')), passphrase });
}
export async function inspect(request) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.env.VIIVERSION_PYTHON || 'python', [path.join(directory, 'inspect_sqlite.py')], { windowsHide: true });
    let output = '';
    child.stdout.on('data', bytes => { output += bytes; });
    child.stderr.resume(); // Never echo a traceback that could contain customer data.
    child.on('error', reject);
    child.on('close', code => {
      try { const result = JSON.parse(output); code ? reject(new Error('SQLite restore failed')) : resolve(result); }
      catch { reject(new Error('Invalid restore response')); }
    });
    child.stdin.end(JSON.stringify(request));
  });
}
async function files(root) {
  const entries = await fs.readdir(root, { withFileTypes: true });
  const result = [];
  for (const entry of entries) {
    const target = path.join(root, entry.name);
    if (entry.isDirectory() && ['archives', 'readback'].includes(entry.name)) continue;
    if (entry.isSymbolicLink()) throw new Error('Symlinks forbidden in backup archive');
    if (entry.isDirectory()) result.push(...await files(target));
    else if (entry.name.endsWith('.vii-backup')) result.push(target);
  }
  return result;
}
export async function verifyRun(root, keyRoot = root) {
  root = path.resolve(root);
  const key = await recoveryKey(keyRoot);
  const reportsPath = path.join(root, 'verified-manifest.json');
  let reports = [];
  try { reports = JSON.parse(await fs.readFile(reportsPath, 'utf8')); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  for (const file of await files(root)) {
    const encrypted = await fs.readFile(file);
    const encryptedSha256 = sha256(encrypted);
    if (reports.some(r => r.file === path.relative(root, file) && r.encryptedSha256 === encryptedSha256 && r.verified)) continue;
    let envelope = JSON.parse(encrypted);
    let data = open(envelope, key);
    const report = { file: path.relative(root, file), encryptedSha256, name: envelope.header.name, bytes: data.length, sha256: sha256(data), verified: true };
    if (envelope.header.name.startsWith('transport/')) {
      envelope = JSON.parse(data);
      data = open(envelope, key);
      report.innerName = envelope.header.name;
      report.innerSha256 = sha256(data);
    }
    const name = envelope.header.name;
    if (name.startsWith('d1/') || name.startsWith('d1-import-v2/')) report.sqlite = await inspect({ kind: 'd1', data: data.toString('base64') });
    if (name.startsWith('do/')) {
      const bundle = JSON.parse(data);
      const entries = Array.isArray(bundle) ? bundle : bundle.entries;
      if (bundle.errors?.length) report.verified = false;
      report.durableObjects = await inspect({ kind: 'do_bundle', entries, scratch_root: root });
      if (report.durableObjects.some(r => r.integrity !== 'ok' || !r.reopen_parity)) report.verified = false;
    }
    reports = reports.filter(r => r.file !== report.file);
    reports.push(report);
    await fs.writeFile(reportsPath + '.tmp', JSON.stringify(reports, null, 2));
    await fs.rename(reportsPath + '.tmp', reportsPath);
    console.log(JSON.stringify({ verified: report.verified, name, durableObjects: report.durableObjects?.length }));
  }
  const objectIds = new Set(reports.flatMap(r => (r.durableObjects || []).filter(d => d.integrity === 'ok').map(d => d.class + ':' + d.id)));
  return { files: reports.length, d1: reports.filter(r => r.name.startsWith('d1/') && r.sqlite?.integrity === 'ok').length, durableObjects: objectIds.size, failures: reports.filter(r => !r.verified).length };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  verifyRun(process.argv[2], process.argv[3]).then(r => { console.log(JSON.stringify(r)); if (r.failures) process.exitCode = 1; }).catch(() => { console.error('Backup verification failed; protected details omitted.'); process.exitCode = 1; });
}
