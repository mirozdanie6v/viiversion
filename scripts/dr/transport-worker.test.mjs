import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import worker from './transport-worker.mjs';

const token = 'synthetic-token';
const auth = { authorization: `Bearer ${token}` };
const makeEnv = () => ({ TOKEN_SHA256: createHash('sha256').update(token).digest('hex'), EXPIRES_AT: String(Date.now() + 60000), PREFIX: 'run/', MEDIA: { get: async () => ({ body: 'fixture', size: 7 }) }, ARCHIVE: { get: async () => ({ body: 'encrypted', size: 9 }) } });
test('transfer rejects missing/wrong authentication, expired token and writes', async () => {
  for (const [request, env] of [
    [new Request('https://dr/media?key=a'), makeEnv()],
    [new Request('https://dr/media?key=a', {headers:{authorization:'Bearer incorrect'}}), makeEnv()],
    [new Request('https://dr/media?key=a', {headers:auth}), {...makeEnv(), EXPIRES_AT:'0'}],
    [new Request('https://dr/media?key=a', {method:'POST',headers:auth}), makeEnv()],
    [new Request('https://dr/archive?key=other/a', {headers:auth}), makeEnv()],
  ]) assert.equal((await worker.fetch(request, env)).status, 404);
});
test('transfer serves only authenticated media or run-prefixed encrypted archives without caching', async () => {
  for (const route of ['media?key=a', 'archive?key=run/a']) {
    const response = await worker.fetch(new Request(`https://dr/${route}`, {headers:auth}), makeEnv());
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.ok((await response.text()).length > 0);
  }
});
