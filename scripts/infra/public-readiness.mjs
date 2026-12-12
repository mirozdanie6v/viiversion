import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export async function probe(target, fetcher = fetch) {
  const started = Date.now();
  try {
    let url = new URL(target.url), response;
    if (url.protocol !== 'https:' || url.username || url.password || url.search) throw new Error('unsafe_target');
    const host = url.hostname;
    for (let redirects = 0; redirects <= 5; redirects++) {
      response = await fetcher(url, {method:'GET',redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'user-agent':'VIIVERSION-Free-Readiness/1.0'}});
      if (![301,302,303,307,308].includes(response.status)) break;
      const next = new URL(response.headers.get('location'),url);
      await response.body?.cancel();
      if (next.protocol !== 'https:' || next.username || next.password || next.search || !(next.hostname===host || next.hostname.endsWith('.viiversion.com') || next.hostname==='viiversion.com')) throw new Error('unapproved_redirect');
      url = next;
      if (redirects===5) throw new Error('redirect_loop');
    }
    const type=response.headers.get('content-type') || '';
    if (!target.status.includes(response.status)) { await response.body?.cancel(); throw new Error('unexpected_status_'+response.status); }
    if (target.type && !type.includes(target.type)) { await response.body?.cancel(); throw new Error('unexpected_content_type'); }
    // Keep output limited to public health fields; never persist page/API bodies.
    if (target.json) {
      const reader=response.body.getReader(); let text='', bytes=0;
      try {
        while (true) {
          const part=await reader.read(); if(part.done) break;
          bytes+=part.value.length; if(bytes>16384) throw new Error('oversized_health_response');
          text+=new TextDecoder().decode(part.value,{stream:true});
        }
        const value=JSON.parse(text);
        if (!Object.entries(target.json).every(([k,v])=>value[k]===v)) throw new Error('unexpected_health_payload');
      } finally { await reader.cancel(); }
    } else await response.body?.cancel();
    return {name:target.name,url:target.url,passed:true,status:response.status,type,elapsedMs:Date.now()-started};
  } catch(error) {
    const known=/^(unsafe_target|unapproved_redirect|redirect_loop|unexpected_status_\d+|unexpected_content_type|oversized_health_response|unexpected_health_payload)$/;
    return {name:target.name,url:target.url,passed:false,error:known.test(error.message)?error.message:'network_or_invalid_response',elapsedMs:Date.now()-started};
  }
}
async function run() {
  const targets=JSON.parse(await fs.readFile(new URL('./public-targets.json',import.meta.url)));
  const results=[];
  // Small batches avoid adding bursts to commercial services.
  for(let i=0;i<targets.length;i+=3) results.push(...await Promise.all(targets.slice(i,i+3).map(t=>probe(t))));
  const report={checkedAt:new Date().toISOString(),readOnly:true,total:results.length,passed:results.filter(r=>r.passed).length,results};
  if(process.argv[2]) await fs.writeFile(process.argv[2],JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
  if(report.passed!==report.total) process.exitCode=1;
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) await run();
