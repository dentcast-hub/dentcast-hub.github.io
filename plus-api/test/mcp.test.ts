import {beforeEach,afterAll,describe,it,expect} from 'vitest';
import type {FastifyInstance} from 'fastify';
import { makeApp,resetDb,loginAs } from './helpers.js';
import {pool} from '../src/db.js';
import {grantLifetime} from '../src/services/subscription.js';
import {hash,CLIENT,REDIRECT,MCP_RESOURCE,AUTH_ORIGIN} from '../src/services/mcp-oauth.js';
import {extractArticle,publicUrl,searchContent} from '../src/services/mcp-content.js';
let app:FastifyInstance;
const verifier='a'.repeat(43), challenge=hash(verifier);
const host='api.dentcast.ir';
const authorize='/mcp/authorize?'+new URLSearchParams({client_id:CLIENT,redirect_uri:REDIRECT,response_type:'code',code_challenge:challenge,code_challenge_method:'S256',state:'test-state',resource:MCP_RESOURCE});
const form=(data:Record<string,string>)=>new URLSearchParams(data).toString();
async function account(isPremium=true){
 const cookie=await loginAs(app,'09121119999');
 const user=(await pool.query("select id from profiles where phone='09121119999'")).rows[0].id;
 if(isPremium) await grantLifetime(user,{source:'admin'});
 return {cookie,user};
}
async function code(cookie:string){
 const start=await app.inject({method:'GET',url:authorize,headers:{host,cookie}});
 expect(start.statusCode).toBe(200);
 expect(start.headers['referrer-policy']).toBe('strict-origin');
 expect(start.headers['content-security-policy']).toContain("form-action 'self' https://claude.ai/api/mcp/auth_callback;");
 const nonce=start.body.match(/name="nonce" value="([^"]+)"/)![1];
 const end=await app.inject({method:'POST',url:'/mcp/authorize',headers:{host,cookie,origin:AUTH_ORIGIN,'content-type':'application/x-www-form-urlencoded'},payload:form({nonce,decision:'allow'})});
 expect(end.statusCode).toBe(303);
 expect(end.headers['referrer-policy']).toBe('no-referrer');
 return new URL(end.headers.location!).searchParams.get('code')!;
}
async function token(c:string,v=verifier){
 return app.inject({method:'POST',url:'/mcp/token',headers:{'content-type':'application/x-www-form-urlencoded'},payload:form({client_id:CLIENT,grant_type:'authorization_code',code:c,code_verifier:v,redirect_uri:REDIRECT,resource:MCP_RESOURCE})});
}
async function refresh(t:string){
 return app.inject({method:'POST',url:'/mcp/token',headers:{'content-type':'application/x-www-form-urlencoded'},payload:form({client_id:CLIENT,grant_type:'refresh_token',refresh_token:t,resource:MCP_RESOURCE})});
}
async function rpc(method:string,t:string,params:any={}){
 return app.inject({method:'POST',url:'/mcp',headers:{authorization:'Bearer '+t,'content-type':'application/json',accept:'application/json, text/event-stream','mcp-protocol-version':'2025-11-25'},payload:{jsonrpc:'2.0',id:1,method,params}});
}
function rpcJson(res:{body:string}){
 const data=res.body.split('\n').find(l=>l.startsWith('data: '));
 return JSON.parse(data?data.slice(6):res.body);
}
beforeEach(async()=>{process.env.MCP_ENABLED='true';await resetDb();if(!app)app=await makeApp();});
afterAll(async()=>{delete process.env.MCP_ENABLED;await app?.close();await pool.end();});
describe('DentCast MCP',()=>{
 it('is off by default and has discovery only when enabled',async()=>{
   delete process.env.MCP_ENABLED;const off=await makeApp();
   try{expect((await off.inject('/.well-known/oauth-authorization-server')).statusCode).toBe(404);}finally{await off.close();}
   expect((await app.inject('/.well-known/oauth-authorization-server')).json().authorization_endpoint).toBe(AUTH_ORIGIN+'/mcp/authorize');
   expect((await app.inject('/mcp')).statusCode).toBe(401);
 });
 it('requires an active subscription and rejects arbitrary redirect targets',async()=>{
   const {cookie}=await account(false);
   expect((await app.inject({url:authorize,headers:{host,cookie}})).statusCode).toBe(403);
   expect((await app.inject({url:authorize.replace(encodeURIComponent(REDIRECT),encodeURIComponent('https://attacker.example/callback')),headers:{host,cookie}})).statusCode).toBe(400);
 });
 it('issues one-use PKCE codes and lists only the two read tools',async()=>{
   const {cookie}=await account();
   const c=await code(cookie);
   expect((await token(c,'b'.repeat(43))).statusCode).toBe(400);
   const r=await token(c);expect(r.statusCode).toBe(200);
   const t=r.json().access_token;
   expect((await token(c)).statusCode).toBe(400);
   const result=await rpc('tools/list',t);expect(result.statusCode).toBe(200);
   expect(rpcJson(result).result.tools.map((x:any)=>x.name).sort()).toEqual(['fetch','search']);
   const init=await rpc('initialize',t,{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'test',version:'1'}});
   expect(rpcJson(init).result.serverInfo.name).toBe('DentCast');
 });
 it('rejects origin abuse and revokes access immediately when subscription expires',async()=>{
   const {cookie,user}=await account();const r=await token(await code(cookie));const t=r.json().access_token;
   expect((await app.inject({method:'POST',url:'/mcp',headers:{authorization:'Bearer '+t,origin:'https://attacker.example'},payload:{jsonrpc:'2.0',id:1,method:'tools/list'}})).statusCode).toBe(403);
   await pool.query("update subscriptions set status='expired',is_founder=false,expires_at=now()-interval '1 minute' where user_id=$1",[user]);
   expect((await rpc('tools/list',t)).statusCode).toBe(401);
 });
 it('rotates refresh tokens and revokes family if a spent token is replayed',async()=>{
   const {cookie}=await account();const old=(await token(await code(cookie))).json();
   const fresh=await refresh(old.refresh_token);expect(fresh.statusCode).toBe(200);
   expect((await rpc('tools/list',old.access_token)).statusCode).toBe(401);
   expect((await rpc('tools/list',fresh.json().access_token)).statusCode).toBe(200);
   expect((await refresh(old.refresh_token)).statusCode).toBe(400);
   expect((await rpc('tools/list',fresh.json().access_token)).statusCode).toBe(401);
 });
 it('consent requires same origin and session; nonce is single use',async()=>{
   const {cookie}=await account();const start=await app.inject({url:authorize,headers:{host,cookie}});
   const nonce=start.body.match(/name="nonce" value="([^"]+)"/)![1];
   const payload=form({nonce,decision:'allow'});
   const headers={host,cookie,'content-type':'application/x-www-form-urlencoded'};
   expect((await app.inject({method:'POST',url:'/mcp/authorize',headers:{...headers,origin:'https://attacker.example'},payload})).statusCode).toBe(403);
   expect((await app.inject({method:'POST',url:'/mcp/authorize',headers:{...headers,origin:'null'},payload})).statusCode).toBe(403);
   expect((await app.inject({method:'POST',url:'/mcp/authorize',headers:{...headers,origin:AUTH_ORIGIN},payload})).statusCode).toBe(303);
   expect((await app.inject({method:'POST',url:'/mcp/authorize',headers:{...headers,origin:AUTH_ORIGIN},payload})).statusCode).toBe(400);
 });
 it('uses only indexed public article paths; extracts article text and normalizes search',()=>{
   expect(publicUrl('/litecast/lite-CAST55.html')).toBe('https://dentcast.ir/litecast/lite-CAST55.html');
   expect(publicUrl('/sharehub/share-85.html')).toBe('https://dentcast.org/sharehub/share-85.html');
   expect(publicUrl('//evil.example/test')).toBeNull();expect(publicUrl('/plus-api/admin.html')).toBeNull();
   expect(extractArticle('<main><article><p>Hello</p><script>hidden</script><div hidden>secret</div></article></main>')).toBe('Hello');
   expect(searchContent('لمینیت سرامیکی').length).toBeGreaterThan(0);
 });
});
