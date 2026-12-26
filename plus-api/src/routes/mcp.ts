import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { McpServer, createMcpHandler } from '@modelcontextprotocol/server';
import { z } from 'zod';
import { Readable } from 'node:stream';
import { loadUser } from '../middleware/auth.js';
import { consume } from '../services/rate-limit.js';
import { searchContent,fetchContent } from '../services/mcp-content.js';
import { MCP_RESOURCE,MCP_ISSUER,AUTH_ORIGIN,CLIENT,REDIRECT,SCOPE,premium,startConsent,finishConsent,exchangeCode,refreshToken,revoke,authorizeBearer } from '../services/mcp-oauth.js';

const metadataUrl=MCP_ISSUER+'/.well-known/oauth-protected-resource/mcp';
const enabled=()=>['true','1'].includes(process.env.MCP_ENABLED??'');
const pattern=/^[A-Za-z0-9._~-]{43,128}$/;
const secretPattern=/^[A-Za-z0-9_-]{43}$/;
const asStrings=(body:unknown):Record<string,string>=>body && typeof body==='object' && !Array.isArray(body) ? Object.fromEntries(Object.entries(body).filter(([,v])=>typeof v==='string')) : {};
const resourceOk=(r?:string)=>r===undefined||r===MCP_RESOURCE;
const validScope=(s?:string)=>s===undefined||s===''||s===SCOPE;
const error=(reply:FastifyReply,err:string)=>reply.code(400).send({error:err});
// A no-referrer document makes native HTML POST forms send Origin: null.
// Use strict-origin on consent pages: only the origin is disclosed; the PKCE
// query string never is, and the same-origin CSRF check stays strict.
// The sole fixed OAuth callback must also be permitted as a form redirect.
function page(reply:FastifyReply,body:string,code=200) {
  return reply.code(code).type('text/html; charset=utf-8').header('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self' https://claude.ai/api/mcp/auth_callback; frame-ancestors 'none'; base-uri 'none'").header('Referrer-Policy','strict-origin').send('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>اتصال به دنت‌کست</title><style>body{background:#10182a;color:#fff;font:18px/1.9 sans-serif;max-width:560px;margin:6vh auto;padding:24px}button,a{color:#e6b968}button{background:#20324a;padding:12px;border:1px solid #e6b968;border-radius:8px;font:inherit;cursor:pointer}</style><main><h1>اتصال به دنت‌کست</h1>'+body+'</main></html>');
}
function limit(request:FastifyRequest,reply:FastifyReply,key:string,max:number) {
  const r=consume('mcp:'+key,max,60000);
  if(!r.allowed){reply.header('retry-after',Math.ceil(r.retryAfterMs/1000)).code(429).send({error:'rate_limited'});return false;}
  return true;
}
export async function mcpRoutes(app:FastifyInstance) {
  if(!enabled())return;
  // OAuth form parsing scoped to this plugin; the existing API parsers are unchanged.
  app.addContentTypeParser('application/x-www-form-urlencoded',{parseAs:'string',bodyLimit:8192},(_request,body,done)=>{
    const params=new URLSearchParams(body as string);
    const entries=[...params.entries()];
    if(new Set(entries.map(([k])=>k)).size!==entries.length){const err=Object.assign(new Error('Duplicate parameter'),{statusCode:400});return done(err);}
    done(null,Object.fromEntries(entries));
  });
  const resourceMetadata=async()=>({resource:MCP_RESOURCE,authorization_servers:[MCP_ISSUER],scopes_supported:[SCOPE],bearer_methods_supported:['header'],resource_name:'DentCast'});
  app.get('/.well-known/oauth-protected-resource/mcp',resourceMetadata);
  app.get('/.well-known/oauth-protected-resource',resourceMetadata);
  app.get('/.well-known/oauth-authorization-server',async()=>({
    issuer:MCP_ISSUER,authorization_endpoint:AUTH_ORIGIN+'/mcp/authorize',
    token_endpoint:MCP_ISSUER+'/mcp/token',revocation_endpoint:MCP_ISSUER+'/mcp/revoke',
    response_types_supported:['code'],grant_types_supported:['authorization_code','refresh_token'],
    token_endpoint_auth_methods_supported:['none'],revocation_endpoint_auth_methods_supported:['none'],
    code_challenge_methods_supported:['S256'],scopes_supported:[SCOPE]
  }));
  app.get('/mcp/authorize',async(req,reply)=>{
    if(req.headers.host!=='api.dentcast.ir')return page(reply,'این صفحه فقط در دامنه ورود دنت‌کست در دسترس است.',400);
    if(!limit(req,reply,'consent-ip:'+req.ip,30))return;
    const q=asStrings(req.query);
    if(q.client_id!==CLIENT||q.redirect_uri!==REDIRECT||q.response_type!=='code'||q.code_challenge_method!=='S256'||!secretPattern.test(q.code_challenge??'')||!q.state||q.state.length>1024||!resourceOk(q.resource)||!validScope(q.scope))return page(reply,'درخواست اتصال معتبر نیست.',400);
    const user=await loadUser(req);
    if(!user)return page(reply,'<p>ابتدا با حساب دنت‌کست خود وارد شوید، سپس به همین صفحه برگردید و آن را تازه کنید.</p><a href="https://dentcast.ir/plus/" target="_blank" rel="noopener noreferrer">ورود به حساب دنت‌کست</a>',401);
    if(!(await premium(user.id)))return page(reply,'این قابلیت برای اعضای پریمیوم فعال است.',403);
    const nonce=await startConsent(user.id,q.code_challenge,q.state);
    return page(reply,'<p>آیا به Claude اجازه می‌دهید مطالب منتشرشده دنت‌کست را جست‌وجو و مطالعه کند؟ این اتصال به اطلاعات حساب، تیکت‌ها، فایل مقالات و امکانات مدیریت دسترسی ندارد.</p><form method="post" action="/mcp/authorize"><input type="hidden" name="nonce" value="'+nonce+'"><button name="decision" value="allow">تأیید اتصال</button> <button name="decision" value="deny">انصراف</button></form>');
  });
  app.post('/mcp/authorize',{bodyLimit:8192},async(req,reply)=>{
    if(req.headers.host!=='api.dentcast.ir'||req.headers.origin!==AUTH_ORIGIN)return page(reply,'درخواست نامعتبر است.',403);
    if(!limit(req,reply,'consent-ip:'+req.ip,30))return;
    const user=await loadUser(req),b=asStrings(req.body);
    if(!user||!secretPattern.test(b.nonce??'')||!['allow','deny'].includes(b.decision))return page(reply,'درخواست نامعتبر است.',400);
    const result=await finishConsent(user.id,b.nonce,b.decision==='allow');
    if(!result)return page(reply,'درخواست منقضی شده. اتصال را دوباره شروع کنید.',400);
    const callback=new URL(REDIRECT);
    callback.searchParams.set('state',result.state);
    if(result.code)callback.searchParams.set('code',result.code);else callback.searchParams.set('error','access_denied');
    return reply.header('Referrer-Policy','no-referrer').code(303).redirect(callback.href);
  });
  app.post('/mcp/token',{bodyLimit:8192},async(req,reply)=>{
    if(!limit(req,reply,'token-ip:'+req.ip,90))return;
    const b=asStrings(req.body);
    if(b.client_id!==CLIENT)return error(reply,'invalid_client');
    if(!resourceOk(b.resource)||!validScope(b.scope))return error(reply,'invalid_target');
    let tokens;
    if(b.grant_type==='authorization_code'){
      if(b.redirect_uri!==REDIRECT||!secretPattern.test(b.code??'')||!pattern.test(b.code_verifier??''))return error(reply,'invalid_grant');
      tokens=await exchangeCode(b.code,b.code_verifier);
    }else if(b.grant_type==='refresh_token'){
      if(!secretPattern.test(b.refresh_token??''))return error(reply,'invalid_grant');
      tokens=await refreshToken(b.refresh_token);
    }else return error(reply,'unsupported_grant_type');
    return tokens?reply.header('pragma','no-cache').send(tokens):error(reply,'invalid_grant');
  });
  app.post('/mcp/revoke',{bodyLimit:8192},async(req,reply)=>{
    if(!limit(req,reply,'token-ip:'+req.ip,90))return;
    const b=asStrings(req.body);
    if(b.client_id!==CLIENT)return error(reply,'invalid_client');
    if(secretPattern.test(b.token??''))await revoke(b.token);
    return reply.send({});
  });
  const handler=createMcpHandler(()=>{
    const server=new McpServer({name:'DentCast',version:'1.0.0'});
    const annotations={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
    server.registerTool('search',{description:'Search DentCast published titles, topics and hashtags (Persian or English). Returns titles, IDs and canonical source URLs.',inputSchema:z.object({query:z.string().min(1).max(200),limit:z.number().int().min(1).max(20).optional()}),annotations},async({query,limit})=>({content:[{type:'text',text:JSON.stringify({results:searchContent(query,limit)})}]}));
    server.registerTool('fetch',{description:'Read the published content of one DentCast page using the ID returned by search. Cite its source URL. No private PDFs or user data.',inputSchema:z.object({id:z.string().min(1).max(200)}),annotations},async({id})=>{
      try{return {content:[{type:'text',text:JSON.stringify(await fetchContent(id))}]};}
      catch{return {isError:true,content:[{type:'text',text:'Published article is unavailable.'}]};}
    });
    return server;
  },{legacy:'stateless',responseMode:'json',maxSubscriptions:1,maxRequestBodySize:65536});
  app.addHook('onClose',async()=>handler.close());
  app.route({method:['POST','GET','DELETE'],url:'/mcp',bodyLimit:65536,handler:async(req,reply)=>{
    if(req.headers.origin&&req.headers.origin!==MCP_ISSUER)return reply.code(403).send({error:'invalid_origin'});
    if(!limit(req,reply,'resource-ip:'+req.ip,180))return;
    const token=req.headers.authorization?.match(/^Bearer ([A-Za-z0-9_-]{43})$/i)?.[1];
    const userId=token?await authorizeBearer(token):null;
    if(!userId)return reply.header('WWW-Authenticate','Bearer resource_metadata="'+metadataUrl+'", scope="'+SCOPE+'"').code(401).send({error:'unauthorized'});
    if(!limit(req,reply,'resource-user:'+userId,90))return;
    if(req.method!=='POST')return reply.header('Allow','POST').code(405).send();
    const headers=new Headers();
    for(const k of ['accept','content-type','mcp-protocol-version','mcp-session-id']) {
      const v=req.headers[k];if(typeof v==='string')headers.set(k,v);
    }
    const webReq=new Request(MCP_RESOURCE,{method:'POST',headers,body:JSON.stringify(req.body)});
    const result=await handler.fetch(webReq,{parsedBody:req.body});
    reply.code(result.status);
    result.headers.forEach((v,k)=>reply.header(k,v));
    if(!result.body)return reply.send();
    return reply.send(Readable.fromWeb(result.body as any));
  }});
}
