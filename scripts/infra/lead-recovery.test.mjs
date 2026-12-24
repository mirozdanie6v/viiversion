import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { LeadStore } from '../../src/worker.js';

function storageFixture() {
  let data = new Map(), alarm = null;
  const store = {
    get: async key => structuredClone(data.get(key)),
    put: async (key, value) => { data.set(key, structuredClone(value)); },
    delete: async key => data.delete(key),
    list: async ({ prefix }) => new Map([...data].filter(([k]) => k.startsWith(prefix)).map(([k,v]) => [k, structuredClone(v)])),
    getAlarm: async () => alarm,
    setAlarm: async value => { alarm = value; },
    transaction: async fn => {
      const before = structuredClone(data), previousAlarm = alarm;
      try { return await fn(store); } catch (error) { data = before; alarm = previousAlarm; throw error; }
    },
  };
  return store;
}
function fixture(send = async () => ({ messageId: 'synthetic-ack' })) {
  const storage = storageFixture(), sent = [];
  const object = new LeadStore({ storage }, { LEAD_EMAIL: { send: async value => { sent.push(value); return send(value, storage); } } });
  const env = {
    LEADS: { idFromName: value => value, get: () => ({ fetch: (url, init) => object.fetch(new Request(url, init)) }) },
    ASSETS: { fetch: async () => new Response('asset') },
  };
  return { storage, sent, object, env };
}
const submit = (env, body = { contact: 'fixture@example.invalid', task: 'Synthetic local enquiry' }, headers = {}) => worker.fetch(new Request('https://viiversion.com/api/leads', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) }), env, { waitUntil() {} });

test('health, origin rejection, validation and honeypot never write a lead', async () => {
  const f = fixture();
  assert.equal((await worker.fetch(new Request('https://viiversion.com/api/leads/health'), f.env)).status, 200);
  assert.equal((await submit(f.env, undefined, { origin: 'https://untrusted.example' })).status, 403);
  assert.equal((await submit(f.env, {})).status, 400);
  assert.equal((await submit(f.env, { website: 'spam' })).status, 202);
  assert.equal(f.sent.length, 0);
  assert.equal((await f.storage.list({ prefix: 'lead:' })).size, 0);
});
test('malformed JSON and unconfigured admin access fail closed', async () => {
  const f = fixture();
  assert.equal((await worker.fetch(new Request('https://viiversion.com/api/leads', {method:'POST', body:'{'}), f.env)).status, 400);
  assert.equal((await worker.fetch(new Request('https://viiversion.com/api/leads'), f.env)).status, 503);
  assert.equal((await worker.fetch(new Request('https://viiversion.com/api/leads'), {...f.env, LEADS_ADMIN_TOKEN:'fixture'})).status, 401);
});
test('enquiry persists before mail, both aliases get receipts, alarms do not resend acknowledged jobs', async () => {
  const f = fixture(async (_, store) => {
    assert.equal((await store.list({prefix:'lead:'})).size, 1);
    return {messageId:'synthetic-ack'};
  });
  const response = await submit(f.env);
  assert.equal(response.status, 201);
  assert.equal((await response.json()).notification, 'accepted');
  assert.equal(f.sent.length, 2);
  assert.equal((await f.storage.list({prefix:'receipt:'})).size, 2);
  assert.equal((await f.storage.list({prefix:'mail:'})).size, 0);
  await f.object.alarm();
  assert.equal(f.sent.length, 2);
});
test('unacknowledged email preserves enquiry, outbox and retry alarm', async () => {
  const f = fixture(async () => ({}));
  const response = await submit(f.env);
  assert.equal(response.status, 201);
  assert.equal((await response.json()).notification, 'pending');
  assert.equal((await f.storage.list({prefix:'lead:'})).size, 1);
  const jobs = await f.storage.list({prefix:'mail:'});
  assert.equal(jobs.size, 2);
  assert.ok([...jobs.values()].every(j => j.attempts === 1 && j.nextAttempt > Date.now()));
  assert.ok(await f.storage.getAlarm());
  assert.equal((await f.storage.list({prefix:'receipt:'})).size, 0);
});
test('retry after recovery writes one receipt per route and preserves original enquiry', async () => {
  let acknowledged = false;
  const f = fixture(async () => acknowledged ? {messageId:'recovered'} : {});
  await submit(f.env);
  acknowledged = true;
  for (const [key,job] of await f.storage.list({prefix:'mail:'})) await f.storage.put(key,{...job,nextAttempt:0});
  await f.object.alarm();
  assert.equal((await f.storage.list({prefix:'mail:'})).size, 0);
  assert.equal((await f.storage.list({prefix:'receipt:'})).size, 2);
  assert.equal((await f.storage.list({prefix:'lead:'})).size, 1);
  const count = f.sent.length;
  await f.object.alarm();
  assert.equal(f.sent.length, count);
});
test('QA storage probe does not send email or an integration webhook', async () => {
  const f = fixture(), oldFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response('ok'); };
  try {
    const r = await submit({...f.env, LEADS_WEBHOOK_URL:'https://integration.example.invalid'}, {contact:'fixture@example.invalid',task:'Local QA',qa:true});
    assert.equal((await r.json()).probe, true);
    assert.equal(f.sent.length, 0);
    assert.equal(calls, 0);
    assert.equal((await f.storage.list({prefix:'lead:'})).size, 0);
  } finally { globalThis.fetch = oldFetch; }
});
test('failed durable storage never returns a successful submission or sends mail', async () => {
  const f = fixture();
  f.storage.transaction = async () => { throw new Error('synthetic storage failure'); };
  await assert.rejects(submit(f.env));
  assert.equal(f.sent.length, 0);
});
