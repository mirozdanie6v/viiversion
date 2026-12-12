import {test} from 'node:test';
import assert from 'node:assert/strict';
import {probe} from './public-readiness.mjs';
const target={name:'fixture',url:'https://viiversion.com/health',status:[200],json:{ok:true}};
test('probe uses GET only and checks health semantics',async()=>{
  const r=await probe(target,async(_,options)=>{assert.equal(options.method,'GET');return Response.json({ok:true});});
  assert.equal(r.passed,true);
  assert.equal((await probe(target,async()=>Response.json({ok:false}))).passed,false);
});
test('probe rejects arbitrary redirect destinations and signed/credential URLs',async()=>{
  assert.equal((await probe(target,async()=>new Response(null,{status:302,headers:{location:'https://outside.example/'}}))).error,'unapproved_redirect');
  let called=false;
  assert.equal((await probe({...target,url:'https://viiversion.com/?secret=fixture'},async()=>{called=true;})).error,'unsafe_target');
  assert.equal(called,false);
});
test('probe bounds redirect loops and health response size without leaking response text',async()=>{
  assert.equal((await probe(target,async()=>new Response(null,{status:302,headers:{location:'/loop'}}))).error,'redirect_loop');
  const r=await probe(target,async()=>new Response('x'.repeat(20000)));
  assert.equal(r.error,'oversized_health_response');
  assert.ok(!JSON.stringify(r).includes('xxxxx'));
});
