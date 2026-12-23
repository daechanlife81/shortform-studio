import sharp from 'sharp';
import {readFileSync, writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {films} from './src/films.mjs';
const base = '/shortform-studio/', site = 'https://daechanlife81.github.io'+base;
const groups = {start:'시작하기', production:'영상 제작', operations:'발행과 운영', analytics:'성과 읽기', discovery:'검색과 발견', watch:'영상 해설'};
const pages = [];
mkdirSync('public/covers',{recursive:true});
for (const [file,label] of Object.entries(groups)) {
  if (file === 'watch') continue;
  const raw = readFileSync('chapters/'+file+'.md','utf8');
  for (const part of raw.trim().split(/^# /m).filter(x=>x.trim())) {
    const [line, ...body] = part.split('\n');
    const [slug, title] = line.split(' | ');
    const text = body.join('\n').trim();
    if (!title || !/^[a-z-]+$/.test(slug) || !text.includes('## ') || text.length < 220) throw Error(line);
    pages.push({label, title, slug, text, desc:text.split('\n')[0]});
  }
}
for (const [slug,channel,title,id,date,duration,desc,guide,question,answer,ref,url,more] of films) {
  await sharp('src/assets/'+slug+'.jpg').resize(560).webp({quality:84}).toFile('public/covers/'+slug+'.webp');
  const embed='https://www.youtube-nocookie.com/embed/'+id;
  const text = `${desc}

<iframe title="${title}" src="${embed}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

[${channel} · YouTube에서 재생하기](https://www.youtube.com/watch?v=${id})

## 이 장면을 눈여겨보세요

${guide}

## ${question}

${answer}

## 자료와 제작 과정

- [${ref}](${url})
- [이 영상에 쓰인 제작 방법 읽기](${base}guide/${more}/)

영상 공개일 ${date.slice(0,10)} UTC · 해설 작성 및 자료 대조 2026-12-23`;
  pages.push({slug,title,desc,text,label:groups.watch,video:{'@type':'VideoObject',name:title,description:desc,thumbnailUrl:site+'covers/'+slug+'.webp',uploadDate:date,duration:'PT'+duration+'S',embedUrl:embed}});
}
const out='src/content/docs/guide';
rmSync(out,{recursive:true,force:true});
mkdirSync(out,{recursive:true});
const sidebar = Object.values(groups).map(label=>({label,items:[]}));
const seen = new Set();
for (const {label,slug,title,desc,text,video} of pages) {
  if(seen.has(slug)) throw Error(slug);
  seen.add(slug);
  const path = 'guide/'+slug;
  sidebar.find(g=>g.label===label).items.push({label:title,slug:path});
  const url=site+path+'/';
  const item = video ?? {'@type':'Article',headline:title,description:desc,author:{'@type':'Organization',name:'ShortForm Studio'},datePublished:'2026-12-23',url};
  const ld = {'@context':'https://schema.org','@graph':[item,{'@type':'BreadcrumbList',itemListElement:['ShortForm Studio',title].map((name,i)=>({'@type':'ListItem',position:i+1,name,item:i?url:site}))}]};
  const head=[{tag:'script',attrs:{type:'application/ld+json'},content:JSON.stringify(ld)}];
  if (video) head.push({tag:'meta',attrs:{property:'og:image',content:video.thumbnailUrl}});
  writeFileSync(out+'/'+slug+'.md', ['---','title: '+JSON.stringify(title),'description: '+JSON.stringify(desc),'head: '+JSON.stringify(head),'---','',text,''].join('\n'));
}
writeFileSync('nav.json',JSON.stringify(sidebar));
console.log(pages.length+' pages prepared');
