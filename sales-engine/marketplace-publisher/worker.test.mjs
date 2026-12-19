import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import worker from "./worker.mjs";
globalThis.crypto ??= webcrypto;
const origin="https://publisher.example.test", env={PUBLIC_ORIGIN:origin,ADMIN_CODE:"test-owner-code",SESSION_SECRET:"test-session-secret"}, req=(path,opts={})=>new Request(origin+path,opts);
const headers=(cookie="")=>({Origin:origin,Cookie:cookie,"Content-Type":"application/x-www-form-urlencoded"});
const cookies=r=>r.headers.getSetCookie?.()||[r.headers.get("Set-Cookie")];
const jar=(r)=>cookies(r).map(c=>c.split(";")[0]).join("; ");
test("health, owner protection and cross-site guard",async()=>{
 assert.equal((await worker.fetch(req("/health"),env)).status,200);
 assert.equal((await worker.fetch(req("/tools"),env)).status,401);
 assert.equal((await worker.fetch(req("/login",{method:"POST",headers:{...headers(),Origin:"https://other.test"},body:"code=test-owner-code"}),env)).status,403);
 assert.equal((await worker.fetch(req("/login",{method:"POST",headers:headers(),body:"code=wrong"}),env)).status,403);
});
test("mock OAuth PKCE and MCP handshake; mutation prohibited",async()=>{
 const original=globalThis.fetch;
 let calls=[];
 globalThis.fetch=async(url,opts)=>{
  calls.push([url,opts]);
  const j=obj=>new Response(JSON.stringify(obj),{headers:{"content-type":"application/json"}});
  if(url.endsWith("/oauth/register")){assert.equal(JSON.parse(opts.body).redirect_uris[0],origin+"/callback");return j({client_id:"mock-client",token_endpoint_auth_method:"none"});}
  if(url.endsWith("/oauth/token")){assert.equal(opts.body.get("code"),"mock-code");assert.ok(opts.body.get("code_verifier").length>=43);assert.equal(opts.body.get("resource"),"https://www.sideprojectors.com/mcp/account");return j({token_type:"Bearer",access_token:"mock-access-token",expires_in:600});}
  assert.equal(opts.headers.Authorization,"Bearer mock-access-token");
  const m=JSON.parse(opts.body);
  if(m.method==="initialize")return j({jsonrpc:"2.0",id:m.id,result:{protocolVersion:"2025-11-25",serverInfo:{name:"mock"}}});
  if(m.method==="notifications/initialized")return new Response(null,{status:202});
  if(m.method==="tools/list")return j({jsonrpc:"2.0",id:m.id,result:{tools:[{name:"create_listing",inputSchema:{type:"object"}}]}});
  throw Error("Unexpected method "+m.method);
 };
 try{
 const login=await worker.fetch(req("/login",{method:"POST",headers:headers(),body:"code=test-owner-code"}),env);assert.equal(login.status,303);const admin=jar(login);
 const connect=await worker.fetch(req("/connect",{method:"POST",headers:headers(admin)}),env);assert.equal(connect.status,303);const a=new URL(connect.headers.get("Location")),pending=jar(connect);
 assert.equal(a.searchParams.get("code_challenge_method"),"S256");
 const bad=await worker.fetch(req("/callback?code=mock-code&state=bad",{headers:headers(admin+"; "+pending)}),env);assert.equal(bad.status,400);
 const callback=await worker.fetch(req("/callback?code=mock-code&state="+a.searchParams.get("state"),{headers:headers(admin+"; "+pending)}),env);assert.equal(callback.status,303);
 const token=cookies(callback).find(c=>c.startsWith("__Host-oauth=")).split(";")[0];
 assert.ok(!token.includes("mock-access-token"));
 const tools=await worker.fetch(req("/tools",{headers:headers(admin+"; "+token)}),env);assert.equal(tools.status,200);assert.equal((await tools.json()).publicationEnabled,false);
 const mutation=await worker.fetch(req("/publish",{method:"POST",headers:headers(admin+"; "+token)}),env);assert.equal(mutation.status,404);
 assert.equal(calls.length,5);
 }finally{globalThis.fetch=original}
});
test("Android missing/null Origin requires bound encrypted form nonce",async()=>{
 const home=await worker.fetch(req("/"),env);
 const csrf=(await home.text()).match(/name="csrf" value="([^"]+)"/)[1];
 const c=jar(home);
 const post=(originValue,cookieValue,nonce)=>worker.fetch(req("/login",{method:"POST",headers:{...headers(cookieValue),...(originValue===undefined?{}:{Origin:originValue})},body:"code=test-owner-code&csrf="+nonce}),env);
 assert.equal((await post("null","",csrf)).status,403);
 assert.equal((await post("null",c,"wrong")).status,403);
 assert.equal((await post("https://wrong.example",c,csrf)).status,403);
 assert.equal((await post("null",c,csrf)).status,303);
 const noOrigin=await worker.fetch(req("/login",{method:"POST",headers:{Cookie:c,"Content-Type":"application/x-www-form-urlencoded"},body:"code=test-owner-code&csrf="+csrf}),env);
 assert.equal(noOrigin.status,303);
});
test("provider rate limit is honored and registered client reused",async()=>{
 const previous=globalThis.fetch;let count=0,rate=true;
 globalThis.fetch=async(url,opts)=>{assert.ok(url.endsWith("/oauth/register"));count++;
 return rate?new Response("limited",{status:429,headers:{"Retry-After":"60"}}):new Response(JSON.stringify({client_id:"stable-client",token_endpoint_auth_method:"none"}),{headers:{"content-type":"application/json"}})};
 try{
 const login=await worker.fetch(req("/login",{method:"POST",headers:headers(),body:"code=test-owner-code"}),env), admin=jar(login);
 const connect=(c)=>worker.fetch(req("/connect",{method:"POST",headers:headers(c)}),env);
 const blocked=await connect(admin);assert.equal(blocked.status,429);assert.equal(blocked.headers.get("Retry-After"),"60");
 assert.equal((await connect(admin+"; "+jar(blocked))).status,429);assert.equal(count,1);
 rate=false;const registered=await connect(admin);assert.equal(registered.status,303);const client=cookies(registered).find(c=>c.startsWith("__Host-client=")).split(";")[0];assert.equal(count,2);
 const repeated=await connect(admin+"; "+client);assert.equal(repeated.status,303);assert.equal(count,2);
 assert.equal(new URL(repeated.headers.get("Location")).searchParams.get("client_id"),"stable-client");
 }finally{globalThis.fetch=previous}
});
