// These collectors run inside the authenticated Cloudflare MCP runtime.
// Use search/OpenAPI discovery before invoking them. Payloads are encrypted
// before leaving that runtime. Only the temporary transport bucket is written.
export async function collectDurableBatch({ cloudflare, accountId, jobs, bucket, prefix, name, publicKey, sealWeb }) {
  const entries = [];
  const errors = [];
  let index = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (index < jobs.length) {
      const job = jobs[index++];
      try {
        const bytes = await cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/workers/durable_objects/namespaces/${job.ns}/export`, query: { durable_object_id: job.id } });
        if (!(bytes instanceof Uint8Array)) throw new Error('Expected ZIP bytes');
        let text = '';
        for (let offset = 0; offset < bytes.length; offset += 8192) text += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
        entries.push({ ...job, zip: btoa(text) });
      } catch (error) {
        errors.push({ id: job.id, class: job.class, message: error.message });
      }
    }
  }));
  const envelope = await sealWeb(JSON.stringify({ entries, errors, collectedAt: new Date().toISOString() }), name, publicKey);
  const key = prefix + name + '.vii-backup';
  await cloudflare.request({ method: 'PUT', path: `/accounts/${accountId}/r2/buckets/${bucket}/objects/${key}`, body: JSON.stringify(envelope), contentType: 'application/octet-stream' });
  return { key, name, exported: entries.length, failed: errors.length, errors };
}

export async function collectWorkerBatch({ cloudflare, accountId, names, bucket, prefix, name, publicKey, sealWeb }) {
  const workers = [];
  for (const script of names) {
    const resources = {};
    for (const suffix of ['settings', 'subdomain', 'deployments', 'schedules', 'secrets', 'content/v2']) {
      try {
        const result = await cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/workers/scripts/${script}/${suffix}` });
        if (result instanceof Uint8Array) {
          let text = '';
          for (let offset = 0; offset < result.length; offset += 8192) text += String.fromCharCode(...result.subarray(offset, offset + 8192));
          resources[suffix] = { encoding: 'base64', bytes: result.byteLength, content: btoa(text) };
        } else resources[suffix] = result;
      } catch (error) { resources[suffix] = { error: error.message }; }
    }
    workers.push({ accountId, script, resources });
  }
  const envelope = await sealWeb(JSON.stringify(workers), name, publicKey);
  const key = prefix + name + '.vii-backup';
  await cloudflare.request({ method: 'PUT', path: `/accounts/${accountId}/r2/buckets/${bucket}/objects/${key}`, body: JSON.stringify(envelope), contentType: 'application/octet-stream' });
  return { key, name, workers: workers.length, gaps: workers.flatMap(w => Object.entries(w.resources).filter(([, r]) => r.error).map(([resource, r]) => ({ script: w.script, resource, error: r.error }))) };
}
