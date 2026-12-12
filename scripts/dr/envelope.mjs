import { createCipheriv, createDecipheriv, createHash, publicEncrypt, privateDecrypt, randomBytes, constants } from 'node:crypto';

export const sha256 = data => createHash('sha256').update(data).digest('hex');
const aad = header => Buffer.from(JSON.stringify(header));

// Independent random AES key per object; RSA recipient is the recovery key.
export function seal(data, name, publicKey) {
  data = Buffer.from(data);
  const header = { version: 1, algorithm: 'RSA-OAEP-SHA256+AES-256-GCM', name, bytes: data.length, sha256: sha256(data) };
  const key = randomBytes(32);
  const nonce = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, nonce);
  cipher.setAAD(aad(header));
  const ciphertext = Buffer.concat([cipher.update(data), cipher.final(), cipher.getAuthTag()]);
  const wrappedKey = publicEncrypt({ key: publicKey, oaepHash: 'sha256', padding: constants.RSA_PKCS1_OAEP_PADDING }, key);
  key.fill(0);
  return { header, wrappedKey: wrappedKey.toString('base64'), nonce: nonce.toString('base64'), ciphertext: ciphertext.toString('base64') };
}

export function open(envelope, privateKey) {
  const { header } = envelope;
  if (header.version !== 1 || header.algorithm !== 'RSA-OAEP-SHA256+AES-256-GCM') throw new Error('Unsupported backup format');
  const key = privateDecrypt({ key: privateKey, oaepHash: 'sha256', padding: constants.RSA_PKCS1_OAEP_PADDING }, Buffer.from(envelope.wrappedKey, 'base64'));
  try {
    const ciphertext = Buffer.from(envelope.ciphertext, 'base64');
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(envelope.nonce, 'base64'));
    decipher.setAAD(aad(header));
    decipher.setAuthTag(ciphertext.subarray(-16));
    const data = Buffer.concat([decipher.update(ciphertext.subarray(0, -16)), decipher.final()]);
    if (data.length !== header.bytes || sha256(data) !== header.sha256) throw new Error('Backup checksum mismatch');
    return data;
  } finally { key.fill(0); }
}

// The same envelope producer runs inside the authenticated Cloudflare MCP.
// Its return value contains ciphertext only, including for browser/OAuth vaults.
export async function sealWeb(data, name, publicKeySpkiBase64) {
  const b64 = bytes => {
    let text = '';
    for (let offset = 0; offset < bytes.length; offset += 8192) text += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    return btoa(text);
  };
  data = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const header = { version: 1, algorithm: 'RSA-OAEP-SHA256+AES-256-GCM', name, bytes: data.length, sha256: Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') };
  const publicKey = await crypto.subtle.importKey('spki', Uint8Array.from(atob(publicKeySpkiBase64), c => c.charCodeAt(0)), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce, additionalData: new TextEncoder().encode(JSON.stringify(header)) }, key, data);
  const wrappedKey = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, publicKey, await crypto.subtle.exportKey('raw', key));
  return { header, wrappedKey: b64(new Uint8Array(wrappedKey)), nonce: b64(nonce), ciphertext: b64(new Uint8Array(ciphertext)) };
}
