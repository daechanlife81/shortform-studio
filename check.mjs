import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {films} from './src/films.mjs';
const root='dist', base='/shortform-studio/';
const check=(ok, why)=>{if(!ok)throw Error(why)};
const pages=readdirSync(root+'/guide');
check(pages.length>=50 && films.length===5,'missing pages');
for(const page of ['', ...pages.map(p=>'guide/'+p+'/')]){
  const html=readFileSync(root+'/'+page+'index.html','utf8');
  check(!/\/Users\/|\/Volumes\/|youtube_token|refresh_token|-----BEGIN PRIVATE|github_pat_|AIza[\w-]{35}|@gmail\.com|\.sqlite3/i.test(html),page+' private text');
  check(html.includes('rel="canonical"') && html.includes('name="description"'),page+' metadata');
  for(const [,path] of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)){
    if(path.startsWith('//')) continue;
    check(path.startsWith(base) && existsSync(root+'/'+path.slice(base.length)),page+' broken '+path);
  }
  if(page){
    const schema=html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s);
    const graph=JSON.parse(schema?.[1])['@graph'];
    check(graph.length===2,page+' schema');
    if(graph[0]['@type']==='VideoObject') check(html.includes('<iframe') && html.includes(graph[0].embedUrl),page);
  }
}
check(existsSync('dist/pagefind/pagefind.js') && existsSync('dist/sitemap-index.xml'),'index');
console.log(pages.length+' guide pages, local assets, structured data and privacy checks passed');
