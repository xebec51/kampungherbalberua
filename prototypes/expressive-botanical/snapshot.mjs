import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1'));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
await page.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
const archived=fs.readFileSync('tmp/unslop-preview/home.html','utf8');
await page.setContent(archived.replace(/<script\b[^>]*\bsrc="[^"]*"[^>]*><\/script>/g,''),{waitUntil:'domcontentloaded'});
await page.waitForTimeout(500);
const data=await page.evaluate(()=>{
 const clean=e=>e?.textContent?.replace(/\s+/g,' ').trim()??'';
 const image=img=>{if(!img)return null;const src=img.getAttribute('src');const parsed=new URL(src,'http://127.0.0.1:3000');return {src:parsed.pathname==='/_next/image'?parsed.searchParams.get('url'):src,alt:img.alt};};
 return {capturedAt:new Date().toISOString(),source:'Homepage publik lokal pada commit 0562853',title:document.title,metrics:[...document.querySelectorAll('main dl dt')].slice(0,3).map(dt=>({label:clean(dt),value:clean(dt.nextElementSibling)})),streets:[...document.querySelectorAll('main a[href^="/jalan/"]')].filter(a=>a.querySelector('img')).map(a=>({title:clean(a.querySelector('h3')),paragraphs:[...a.querySelectorAll('p')].map(clean),image:image(a.querySelector('img')),href:a.getAttribute('href')})),sections:[...document.querySelector('main').children].filter(e=>e.tagName==='SECTION').map(s=>({heading:clean(s.querySelector('h2')),paragraphs:[...s.querySelectorAll('p')].map(clean),text:clean(s),images:[...s.querySelectorAll('img')].map(image),links:[...s.querySelectorAll('a')].map(a=>({text:clean(a),href:a.getAttribute('href')})),articles:[...s.querySelectorAll('article')].map(a=>({title:clean(a.querySelector('h3')),paragraphs:[...a.querySelectorAll('p')].map(clean),spans:[...a.querySelectorAll('span')].map(clean).filter(Boolean),image:image(a.querySelector('img')),href:a.querySelector('a')?.getAttribute('href')}))})),footer:document.querySelector('footer')?.innerText};
});
const frames=[...archived.matchAll(/<script>(self\.__next_f\.push\([\s\S]*?)<\/script>/g)].flatMap(match=>{try{const a=JSON.parse(match[1].slice('self.__next_f.push('.length,-1));return typeof a[1]==='string'?[a[1]]:[];}catch{return [];}}).join('');
// Keep the separately verified public rights metadata when refreshing the HTML snapshot.
data.media=JSON.parse(fs.readFileSync(path.join(root,'snapshot.json'),'utf8')).media??[];
for(const match of frames.matchAll(/"imageMedia":(\{[^}]*\})/g)){try{const m=JSON.parse(match[1]);if(!data.media.some(a=>a.id===m.id))data.media.push(m);}catch{ /* Non-asset frame */ }}
const {teamMembers}=await import('../../src/data/team.ts');
data.team=teamMembers.map(member=>({name:member.name,studyProgram:member.studyProgram,text:member.contribution,image:{src:member.photoPath,alt:`Foto ${member.name}`}}));
data.source='Snapshot HTML Preview 0562853, dibaca saat smoke test 3 Desember 2026; angka tidak dibuat ulang oleh prototipe';
await fs.promises.writeFile(path.join(root,'snapshot.json'),JSON.stringify(data,null,2));
await browser.close();console.log(JSON.stringify({sections:data.sections.map(s=>({heading:s.heading,articles:s.articles.length,images:s.images.length})),metrics:data.metrics}));
