import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { one, query, withTransaction, type Queryable } from '../db.js';

export const MCP_RESOURCE = 'https://api.dentcast.org/mcp';
export const MCP_ISSUER = 'https://api.dentcast.org';
export const AUTH_ORIGIN = 'https://api.dentcast.ir';
export const CLIENT = 'dentcast-mcp-claude';
export const REDIRECT = 'https://claude.ai/api/mcp/auth_callback';
export const SCOPE = 'dentcast:read';
export const hash = (value: string) => createHash('sha256').update(value).digest('base64url');
const fresh = () => randomBytes(32).toString('base64url');
type Row = { user_id: string; challenge: string; state: string };
type TokenRow = { user_id: string; family: string; kind: string };

export async function premium(userId: string, db?: Queryable): Promise<boolean> {
  const row = await one<{active:boolean}>(`select exists (
    select 1 from profiles p where p.id=$1 and (
      exists(select 1 from subscriptions s where s.user_id=p.id and s.status='active'
        and (s.expires_at is null or s.expires_at>now()))
      or exists(select 1 from premium_grants g where g.user_id=p.id and g.revoked_at is null and g.expires_at>now())
    )) as active`, [userId], db);
  return row?.active === true;
}

export async function startConsent(userId: string, challenge: string, state: string) {
  const secret = fresh();
  await query("delete from mcp_oauth_requests where expires_at<=now()");
  await query("insert into mcp_oauth_requests values ($1,'consent',$2,$3,$4,now()+interval '10 minutes')",
    [hash(secret),userId,challenge,state]);
  return secret;
}
export async function finishConsent(userId:string, nonce:string, approved:boolean) {
  return withTransaction(async db => {
    const row = await one<Row>("delete from mcp_oauth_requests where hash=$1 and user_id=$2 and kind='consent' and expires_at>now() returning user_id,challenge,state",[hash(nonce),userId],db);
    if(!row) return null;
    if(!approved || !(await premium(userId,db))) return {state:row.state, code:null};
    const code=fresh();
    await query("insert into mcp_oauth_requests values ($1,'code',$2,$3,$4,now()+interval '3 minutes')",[hash(code),userId,row.challenge,row.state],db);
    return {state:row.state, code};
  });
}
async function issue(userId:string,family:string,db:Queryable) {
  const access=fresh(), refresh=fresh();
  await query(`insert into mcp_oauth_tokens values
    ($1,'access',$3,$4,now()+interval '15 minutes'),
    ($2,'refresh',$3,$4,now()+interval '30 days')`,[hash(access),hash(refresh),userId,family],db);
  return {access_token:access,refresh_token:refresh,token_type:'Bearer',expires_in:900,scope:SCOPE};
}
export async function exchangeCode(code:string, verifier:string) {
  return withTransaction(async db=>{
    const row=await one<Row>("delete from mcp_oauth_requests where hash=$1 and kind='code' and challenge=$2 and expires_at>now() returning user_id,challenge,state",[hash(code),hash(verifier)],db);
    if(!row || !(await premium(row.user_id,db))) return null;
    return issue(row.user_id,randomUUID(),db);
  });
}
export async function refreshToken(token:string) {
  return withTransaction(async db=>{
    const row=await one<TokenRow>("select user_id,family,kind from mcp_oauth_tokens where hash=$1 and expires_at>now() for update",[hash(token)],db);
    if(!row || row.kind==='access') return null;
    // Keep spent hashes until expiry; reuse revokes the whole token family.
    if(row.kind==='spent' || !(await premium(row.user_id,db))) {
      await query('delete from mcp_oauth_tokens where family=$1',[row.family],db);
      return null;
    }
    await query("update mcp_oauth_tokens set kind='spent' where hash=$1",[hash(token)],db);
    await query("delete from mcp_oauth_tokens where family=$1 and kind='access'",[row.family],db);
    await query("delete from mcp_oauth_tokens where expires_at<=now()",[],db);
    return issue(row.user_id,row.family,db);
  });
}
export async function revoke(token:string) {
  await query('delete from mcp_oauth_tokens where family=(select family from mcp_oauth_tokens where hash=$1)',[hash(token)]);
}
export async function authorizeBearer(token:string) {
  const row=await one<{user_id:string}>("select user_id from mcp_oauth_tokens where hash=$1 and kind='access' and expires_at>now()",[hash(token)]);
  return row && await premium(row.user_id) ? row.user_id : null;
}
