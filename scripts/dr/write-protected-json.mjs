// Accept protected controller metadata over stdin, never as a process argument.
// Raw terminal input disables echo before READY, including on Windows ConPTY.
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('private-backups');
const target = path.resolve(process.argv[2]);
if (!target.startsWith(root + path.sep) || !target.endsWith('.json')) throw new Error('Protected JSON path required');
if (process.stdin.isTTY) process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
let input = '';
let writing = false;
process.stdin.on('data', async chunk => {
  if (writing) return;
  input += chunk;
  const end = input.search(/[\r\n]/);
  if (end < 0) return;
  writing = true;
  try {
    const value = JSON.parse(input.slice(0, end));
    await fs.writeFile(target, JSON.stringify(value));
    input = '';
    console.log('Protected JSON stored.');
    process.exit(0);
  } catch (error) {
    const inputBytes = Buffer.byteLength(input);
    input = '';
    console.error(JSON.stringify({ protectedWrite: 'failed', error_type: error.constructor.name, code: error.code, inputBytes }));
    process.exit(1);
  }
});
process.stdin.resume();
console.log('READY: terminal echo disabled; send one JSON line.');
