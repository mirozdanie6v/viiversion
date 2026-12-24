import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { seal, sealWeb, open } from './envelope.mjs';

const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
test('Node and Web Crypto envelopes restore arbitrary binary data', async () => {
  const data = Buffer.from([0, 255, 1, 0, 128]);
  const spki = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  for (const envelope of [seal(data, 'fixture.bin', publicKey), await sealWeb(data, 'fixture.bin', spki)]) {
    assert.deepEqual(open(envelope, privateKey), data);
    assert.equal(envelope.header.bytes, data.length);
  }
});
test('tampering with payload, authenticated name, checksum or size is rejected', () => {
  for (const mutate of [
    e => { const b = Buffer.from(e.ciphertext, 'base64'); b[0] ^= 1; e.ciphertext = b.toString('base64'); },
    e => { e.header.name = '../other'; },
    e => { e.header.sha256 = '0'.repeat(64); },
    e => { e.header.bytes++; },
  ]) {
    const envelope = seal('customer fixture', 'fixture.bin', publicKey);
    mutate(envelope);
    assert.throws(() => open(envelope, privateKey));
  }
});
test('a different recovery key cannot decrypt', () => {
  const other = generateKeyPairSync('rsa', { modulusLength: 2048 });
  assert.throws(() => open(seal('fixture', 'fixture', publicKey), other.privateKey));
});
