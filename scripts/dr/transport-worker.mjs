// Temporary backup transfer bridge. No unauthenticated reads, listing, writes,
// cache, logs, cookies or integration calls. Delete after verified downloads.
const deny = () => new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
export default {
  async fetch(request, env) {
    if (Date.now() >= Number(env.EXPIRES_AT)) return deny();
    if (request.method !== 'GET') return deny();
    const auth = request.headers.get('authorization') || '';
    if (!auth.startsWith('Bearer ') || auth.length > 512) return deny();
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(auth.slice(7)));
    const actual = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
    const expected = env.TOKEN_SHA256 || '';
    let mismatch = actual.length ^ expected.length;
    for (let i = 0; i < actual.length; i++) mismatch |= actual.charCodeAt(i) ^ (expected.charCodeAt(i) || 0);
    if (mismatch) return deny();
    const url = new URL(request.url);
    const key = url.searchParams.get('key');
    if (!key || key.length > 2048 || key.includes('\0')) return deny();
    let object;
    if (url.pathname === '/media') object = await env.MEDIA.get(key);
    else if (url.pathname === '/archive' && key.startsWith(env.PREFIX)) object = await env.ARCHIVE.get(key);
    else return deny();
    if (!object) return deny();
    const headers = new Headers({ 'content-type': 'application/octet-stream', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-length': String(object.size) });
    return new Response(object.body, { headers });
  },
};
