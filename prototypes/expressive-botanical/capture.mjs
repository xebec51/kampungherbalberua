import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
const output=path.resolve('tmp/expressive-phase2/shots');
fs.mkdirSync(output,{recursive:true});
const browser=await chromium.launch();
const results=[];
for(const concept of ['a','b','c']){
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:width===390?844:1000},reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
  await page.goto(`http://127.0.0.1:4173/${concept}.html`,{waitUntil:'networkidle'});
  await page.evaluate(async()=>{
   document.querySelectorAll('img').forEach(image=>image.loading='eager');
   await document.fonts.ready;
   await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));
  });
  const audit=await page.evaluate(()=>({
   width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,
   h1:document.querySelectorAll('h1').length,main:document.querySelectorAll('main').length,
   brokenImages:[...document.images].filter(image=>!image.naturalWidth).map(image=>image.getAttribute('src')),
   fonts:[document.fonts.check('400 24px Lora'),document.fonts.check('400 16px Poppins')],
   quickTop:Math.round(document.querySelector('.quick').getBoundingClientRect().top),
   outside:[...document.querySelectorAll('body *')].filter(element=>{
    const rect=element.getBoundingClientRect();return element.checkVisibility()&&rect.width>0&&(rect.left<-.5||rect.right>innerWidth+.5)&&getComputedStyle(element).position!=='absolute';
   }).map(element=>({tag:element.tagName,cls:element.className})).slice(0,10)
  }));
  await page.screenshot({path:path.join(output,`${concept}-${width}.png`),fullPage:true});
  await page.screenshot({path:path.join(output,`${concept}-${width}-top.png`)});
  results.push({concept,...audit,errors});
  await page.close();
 }
}
await browser.close();
fs.writeFileSync(path.resolve(output,'../capture.json'),JSON.stringify(results,null,2));
console.log(JSON.stringify(results,null,2));
