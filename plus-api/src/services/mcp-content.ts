import { parse, type DefaultTreeAdapterTypes as T } from 'parse5';
import { getIndex,getContentInfo } from '../content-index.js';

const normalize=(s:string)=>s.normalize('NFKC').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064b-\u065f\u0670]/g,'').replace(/[\u200c\u200d_-]/g,' ').replace(/\s+/g,' ').trim();
const publicPath=/^\/(?:episodes|insight|glossary|sharehub|chairside|notecast|dentai|metanotes|litecast|dentcast-plus|plak-sefr|taraz|photocast)\/[a-zA-Z0-9_-]+\.html$/;
export function publicUrl(path:string) {
  if(!publicPath.test(path)) return null;
  return (path.startsWith('/litecast/')?'https://dentcast.ir':'https://dentcast.org')+path;
}
export function searchContent(query:string,limit=10) {
  const terms=normalize(query).split(' ').filter(Boolean);
  if(!terms.length) return [];
  const idx=getIndex();
  const topics=new Map(idx.clusters.flatMap(c=>[[c.key,c.fa] as const,...c.subtopics.map(s=>[c.key+'/'+s.key,s.fa] as const)]));
  const tags=new Map<string,string[]>();
  for(const tag of idx.tags) for(const id of tag.contentIds) {
    const list=tags.get(id)??[]; list.push(tag.fa,tag.key); tags.set(id,list);
  }
  return Object.entries(idx.byContent).flatMap(([id,c])=>{
    const url=publicUrl(c.url); if(!url)return [];
    const title=normalize(c.title), other=normalize([c.cluster,c.subtopic,topics.get(c.cluster??''),topics.get(c.cluster+'/'+c.subtopic),...(c.names??[]),...(tags.get(id)??[])].filter(Boolean).join(' '));
    if(!terms.every(t=>title.includes(t)||other.includes(t)))return [];
    const score=terms.reduce((s,t)=>s+(title.includes(t)?3:1),0)+(title.includes(normalize(query))?5:0);
    return [{id,title:c.title,url,type:c.type,score}];
  }).sort((a,b)=>b.score-a.score).slice(0,Math.max(1,Math.min(20,limit))).map(({score:_,...c})=>c);
}
type Node=T.Node;
function elements(root:Node) {
  const stack=[root], result:T.Element[]=[]; let seen=0;
  while(stack.length && seen++<100000) {
    const n=stack.pop()!;
    if('tagName' in n)result.push(n);
    if('childNodes'in n)for(let i=n.childNodes.length-1;i>=0;i--)stack.push(n.childNodes[i]);
  }
  return result;
}
const skip=new Set(['script','style','nav','footer','header','aside','template','noscript','iframe','button','form','svg']);
export function extractArticle(html:string) {
  const doc=parse(html);
  const all=elements(doc);
  const root=all.find(n=>n.tagName==='article')??all.find(n=>n.tagName==='main')??all.find(n=>n.tagName==='body');
  if(!root)return '';
  const chunks:string[]=[]; const stack:Node[]=[root]; let size=0,seen=0;
  while(stack.length && size<32000 && seen++<100000) {
    const n=stack.pop()!;
    if('tagName'in n && (skip.has(n.tagName)||n.attrs.some(a=>a.name==='hidden'||(a.name==='aria-hidden'&&a.value==='true'))))continue;
    if(n.nodeName==='#text' && 'value'in n) {const t=n.value.trim();if(t){chunks.push(t);size+=t.length+1;}}
    if('childNodes'in n)for(let i=n.childNodes.length-1;i>=0;i--)stack.push(n.childNodes[i]);
  }
  return chunks.join('\n').slice(0,32000);
}
export async function fetchContent(id:string) {
  const item=getContentInfo(id); const url=item&&publicUrl(item.url);
  if(!item||!url)throw new Error('Article not found');
  const response=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(12000),headers:{accept:'text/html'}});
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html')||!response.body)throw new Error('Article unavailable');
  const reader=response.body.getReader(), chunks:Uint8Array[]=[];let total=0;
  try {while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>2500000)throw new Error('Article too large');chunks.push(value);}}
  finally {await reader.cancel().catch(()=>{});}
  return {id,title:item.title,url,text:extractArticle(Buffer.concat(chunks).toString('utf8'))};
}
