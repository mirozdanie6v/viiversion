const base = "https://www.sideprojectors.com";
const resource = base + "/mcp/account";
const protocol = "2025-11-25";
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")), c=>c.charCodeAt(0));
const rand = () => b64(crypto.getRandomValues(new Uint8Array(32)));
const digest = async s => new Uint8Array(await crypto.subtle.digest("SHA-256",enc.encode(s)));
async function same(a,b) { const x=await digest(a),y=await digest(b); let d=0;for(let i=0;i<x.length;i++) d|=x[i]^y[i];return d===0; }
async function key(env) { return crypto.subtle.importKey("raw",await digest(env.SESSION_SECRET),"AES-GCM",false,["encrypt","decrypt"]); }
async function seal(env,v) { const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},await key(env),enc.encode(JSON.stringify(v)));return b64(iv)+"."+b64(ct); }
async function open(env,s) { try{const [i,c]=s.split(".");const d=JSON.parse(dec.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(i)},await key(env),unb64(c))));return d.exp>Date.now()?d:null;}catch{return null;} }
const cookie = (n,v,age) => "__Host-"+n+"="+v+"; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age="+age;
const getCookie = (req,n) => (req.headers.get("Cookie")||"").split(/;\s*/).find(v=>v.startsWith("__Host-"+n+"="))?.split("=").slice(1).join("=")||"";
const headers = {"Cache-Control":"no-store","Referrer-Policy":"same-origin","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"};
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const page = (body,status=200,more={}) => {
 const nonce=rand();
 const script="let busy=false;document.addEventListener('submit',function(e){if(busy){e.preventDefault();return}busy=true;const f=e.target;for(const b of document.querySelectorAll('button')){b.disabled=true;if(f.contains(b)){b.textContent='Connecting… please wait';b.setAttribute('aria-busy','true')}}document.getElementById('request-status').textContent='Request in progress. Do not tap again.'});window.addEventListener('pageshow',function(e){if(e.persisted)location.reload()});";
 return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VIIVERSION Marketplace Publisher</title><style>body{font:16px system-ui;max-width:680px;margin:48px auto;padding:0 20px;color:#20302d}button,input{font:inherit;padding:10px;margin:6px 0}button:disabled{opacity:.65;cursor:wait}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style><h1>VIIVERSION Marketplace Publisher</h1>'+body+'<p id="request-status" role="status" aria-live="polite"></p><script nonce="'+nonce+'">'+script+'</script></html>',{status,headers:{...headers,"Content-Security-Policy":headers["Content-Security-Policy"]+"; script-src 'nonce-"+nonce+"'","Content-Type":"text/html; charset=utf-8",...more}});
};
const redirect = (url,cookies=[]) => {const h=new Headers({...headers,Location:url});for(const c of cookies)h.append("Set-Cookie",c);return new Response(null,{status:303,headers:h});};
const json = (o,status=200) => new Response(JSON.stringify(o,null,2),{status,headers:{...headers,"Content-Type":"application/json"}});
async function limitedText(r){const reader=r.body?.getReader(); if(!reader)return "";let total=0;let chunks=[];try{for(;;){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>262144)throw Error("Upstream response too large");chunks.push(value)}}finally{await reader.cancel().catch(()=>{})}let b=new Uint8Array(total),i=0;for(const c of chunks){b.set(c,i);i+=c.length}return dec.decode(b);}
async function request(url,options){const r=await fetch(url,{...options,redirect:"manual",signal:AbortSignal.timeout(10000)});if(!r.ok){const e=Error("Upstream HTTP "+r.status);e.status=r.status;const h=r.headers.get("Retry-After");const secs=h?(/^\d+$/.test(h)?Number(h):Math.ceil((Date.parse(h)-Date.now())/1000)):300;e.retryAfter=Number.isFinite(secs)?Math.max(1,Math.min(secs,86400)):300;throw e;}return [r,await limitedText(r)];}
async function oauth(url,body,form=false){const [,t]=await request(url,{method:"POST",headers:{"Content-Type":form?"application/x-www-form-urlencoded":"application/json",Accept:"application/json"},body:form?new URLSearchParams(body):JSON.stringify(body)});return JSON.parse(t);}
async function mcpList(token){
 let session="",version=protocol,id=0;
 async function rpc(method,params,notify=false){const h={Accept:"application/json, text/event-stream","Content-Type":"application/json","MCP-Protocol-Version":version,Authorization:"Bearer "+token};if(session)h["Mcp-Session-Id"]=session;const msg={jsonrpc:"2.0",method,params};if(!notify)msg.id=++id;
 const [r,t]=await request(resource,{method:"POST",headers:h,body:JSON.stringify(msg)});session=r.headers.get("Mcp-Session-Id")||session;if(notify)return;let j;
 if(r.headers.get("content-type")?.includes("text/event-stream")){for(const line of t.split(/\r?\n/)){if(line.startsWith("data:")){const x=JSON.parse(line.slice(5).trim());if(x.id===msg.id){j=x;break}}}}else j=JSON.parse(t);
 if(!j||j.id!==msg.id||j.error||!j.result)throw Error("MCP "+method+" failed");return j.result;}
 const init=await rpc("initialize",{protocolVersion:protocol,capabilities:{},clientInfo:{name:"VIIVERSION Marketplace Publisher",version:"0.1.0"}});
 if(init.protocolVersion!==protocol)throw Error("Unsupported MCP protocol");version=init.protocolVersion;
 await rpc("notifications/initialized",{},true);
 const tools=[];let cursor;for(let i=0;i<5;i++){const res=await rpc("tools/list",cursor?{cursor}:{});tools.push(...(res.tools||[]));cursor=res.nextCursor;if(!cursor)break;}
 return {server:init.serverInfo,tools,complete:!cursor,publicationEnabled:false};
}
export default {async fetch(req,env){
 try{
 const u=new URL(req.url),p=u.pathname;
 if(p==="/health"&&req.method==="GET")return json({service:"marketplace-publisher",version:"0.1.0",publicationEnabled:false});
 if(!env.ADMIN_CODE||!env.SESSION_SECRET||!env.PUBLIC_ORIGIN||u.origin!==env.PUBLIC_ORIGIN)return page("<p>Configuration required.</p>",503);
 if(req.method==="POST"){
 const origin=req.headers.get("Origin");
 if(origin!==u.origin){
  if(origin&&origin!=="null")return page("<p>Invalid request origin. Open the publisher home page again.</p>",403);
  const csrf=await open(env,getCookie(req,"csrf"));
  const size=Number(req.headers.get("content-length")||0);
  if(csrf?.kind!=="csrf"||size>4096)return page("<p>Form session expired. <a href='/'>Open the publisher again</a>.</p>",403);
  const f=await req.clone().formData();
  if(!await same(String(f.get("csrf")||""),csrf.nonce))return page("<p>Invalid form session. <a href='/'>Open the publisher again</a>.</p>",403);
 }
 }
 const formPage=async(body,status=200)=>{
 const nonce=rand(), hidden='<input type="hidden" name="csrf" value="'+nonce+'">';
 return page(body.replaceAll("</form>",hidden+"</form>"),status,{"Set-Cookie":cookie("csrf",await seal(env,{kind:"csrf",nonce,exp:Date.now()+1800000}),1800)});
 };
 const admin=await open(env,getCookie(req,"admin"));
 if(p==="/login"&&req.method==="POST"){
 if(Number(req.headers.get("content-length")||0)>2048)return page("<p>Request too large.</p>",413);
 const f=await req.formData();if(!await same(String(f.get("code")||""),env.ADMIN_CODE))return page("<p>Access denied.</p>",403);
 return redirect("/",[cookie("admin",await seal(env,{kind:"admin",exp:Date.now()+3600000}),3600)]);
 }
 if(admin?.kind!=="admin")return formPage('<p>Owner-only access. Enter the setup code.</p><form method="post" action="/login"><input type="password" name="code" required autocomplete="off"><button>Unlock</button></form>',401);
 if(p==="/"&&req.method==="GET"){const token=await open(env,getCookie(req,"oauth"));return formPage('<p>Read-only authentication and MCP tool discovery. Publishing is disabled.</p>'+(token?.kind==="oauth"?'<p>OAuth session available.</p><p><a href="/tools">Inspect authenticated MCP tools</a></p>':'<form method="post" action="/connect"><button>Connect SideProjectors</button></form>')+'<form method="post" action="/logout"><button>Clear local session</button></form>');}
 if(p==="/connect"&&req.method==="POST"){
 const callback=u.origin+"/callback",state=rand(),verifier=rand(),challenge=b64(await digest(verifier));
 const saved=await open(env,getCookie(req,"client"));
 const cooldown=await open(env,getCookie(req,"cooldown"));
 let client=env.OAUTH_CLIENT_ID?{client_id:env.OAUTH_CLIENT_ID}:saved?.kind==="client"&&saved.callback===callback?{client_id:saved.client_id}:null;
 if(!client){
 if(cooldown?.kind==="cooldown")return page("<p>SideProjectors rate limit is active. Please wait "+Math.ceil((cooldown.exp-Date.now())/1000)+" seconds before trying again.</p><p><a href='/'>Back</a></p>",429,{"Retry-After":String(Math.ceil((cooldown.exp-Date.now())/1000))});
 try{client=await oauth(base+"/oauth/register",{client_name:"VIIVERSION Marketplace Publisher",redirect_uris:[callback],grant_types:["authorization_code","refresh_token"],response_types:["code"],token_endpoint_auth_method:"none",scope:"mcp:use"});}
 catch(e){if(e.status!==429)throw e; const ttl=e.retryAfter;return page("<p>SideProjectors temporarily limited OAuth registration. Wait "+ttl+" seconds before retrying. No automatic retries.</p><p><a href='/'>Back</a></p>",429,{"Retry-After":String(ttl),"Set-Cookie":cookie("cooldown",await seal(env,{kind:"cooldown",exp:Date.now()+ttl*1000}),ttl)});}
 }
 if(!client.client_id||client.token_endpoint_auth_method&&client.token_endpoint_auth_method!=="none")throw Error("Unexpected client registration");
 const authorize=new URL(base+"/oauth/authorize");authorize.search=new URLSearchParams({response_type:"code",client_id:client.client_id,redirect_uri:callback,state,code_challenge:challenge,code_challenge_method:"S256",scope:"mcp:use",resource});
 return redirect(authorize.toString(),[cookie("state",await seal(env,{kind:"state",state,verifier,client_id:client.client_id,exp:Date.now()+600000}),600),cookie("client",await seal(env,{kind:"client",client_id:client.client_id,callback,exp:Date.now()+2592000000}),2592000),cookie("cooldown","",0)]);
 }
 if(p==="/callback"&&req.method==="GET"){
 const pending=await open(env,getCookie(req,"state")),code=u.searchParams.get("code"),state=u.searchParams.get("state");
 if(pending?.kind!=="state"||!code||!state||!await same(state,pending.state))return page("<p>Authorization declined or expired. Start again.</p>",400,{"Set-Cookie":cookie("state","",0)});
 const token=await oauth(base+"/oauth/token",{grant_type:"authorization_code",client_id:pending.client_id,code,redirect_uri:u.origin+"/callback",code_verifier:pending.verifier,resource},true);
 if(!token.access_token||String(token.token_type).toLowerCase()!=="bearer")throw Error("No bearer token returned");
 const ttl=Math.max(1,Math.min(Number(token.expires_in)||900,3600));
 const val=await seal(env,{kind:"oauth",access_token:token.access_token,exp:Date.now()+ttl*1000});
 if(val.length>3500)throw Error("Token too large for session cookie");
 return redirect("/",[cookie("state","",0),cookie("oauth",val,ttl)]);
 }
 if(p==="/tools"&&req.method==="GET"){const token=await open(env,getCookie(req,"oauth"));if(token?.kind!=="oauth")return page("<p>Connect first.</p>",401);return json(await mcpList(token.access_token));}
 if(p==="/logout"&&req.method==="POST")return redirect("/",[cookie("admin","",0),cookie("state","",0),cookie("oauth","",0)]);
 return page("<p>Not found.</p>",404);
 }catch(e){return page("<p>Operation could not be completed. "+esc(e.message)+"</p><p><a href='/'>Back</a></p>",502);}
}};
