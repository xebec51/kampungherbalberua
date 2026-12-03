import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await chromium.launch();
const results=[];
try{
 for(const concept of ['a','b','c']){
  const page=await browser.newPage({reducedMotion:'reduce'});
  await page.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
  for(const width of [360,390,768,1024,1440,1920]){
   await page.setViewportSize({width,height:900});
   await page.goto(`http://127.0.0.1:4173/${concept}.html`,{waitUntil:'networkidle'});
   await page.evaluate(()=>document.fonts.ready);
   for(const scale of [100,200]){
    await page.evaluate(scale=>document.documentElement.style.fontSize=`${scale}%`,scale);
    const overflow=await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(element=>{
     const box=element.getBoundingClientRect();const style=getComputedStyle(element);
     return element.checkVisibility()&&box.width>0&&(box.right>innerWidth+.5||box.left<-.5)&&style.position!=='absolute';
    }).map(element=>`${element.tagName}.${element.className}`).slice(0,8));
    results.push({concept,width,textScale:scale,overflow});
   }
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(`http://127.0.0.1:4173/${concept}.html`);
  const menu=page.getByRole('button',{name:'Buka menu navigasi'});
  await menu.focus();await page.keyboard.press('Enter');
  assert.equal(await menu.getAttribute('aria-expanded'),'true');
  assert.equal(await page.locator('.mobile-links a').count(),14);
  await page.keyboard.press('Escape');
  assert.equal(await menu.getAttribute('aria-expanded'),'false');
  assert.equal(await menu.evaluate(element=>element===document.activeElement),true);
  const map=page.locator('[data-open-map]').first();
  await map.click();assert.equal(await page.locator('dialog').evaluate(element=>element.open),true);
  await page.keyboard.press('Escape');assert.equal(await page.locator('dialog').evaluate(element=>element.open),false);
  assert.equal(await map.evaluate(element=>element===document.activeElement),true);
  await page.setViewportSize({width:1440,height:1000});
  const summary=page.locator('.nav-group summary').first();
  await summary.focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('.nav-group').first().getAttribute('open'),'');
  await page.keyboard.press('Escape');assert.equal(await page.locator('.nav-group').first().getAttribute('open'),null);
  await page.setViewportSize({width:1024,height:900});
  for(const group of await page.locator('.nav-group').all()){
   await group.locator('summary').click();
   const box=await group.locator('.nav-popover').boundingBox();
   assert.ok(box.x>=0&&box.x+box.width<=1024,'Open navigation must stay inside the viewport');
   await page.keyboard.press('Escape');
  }
  if(concept==='b'){
   await page.locator('[data-street="2"]').click();
   assert.match(await page.locator('.street-feature').getAttribute('src'),/glycemia/);
   assert.match(await page.locator('#street-caption').innerText(),/Glycemia/);
  }
  await page.route('**/storage/**',route=>route.abort());
  await page.reload();
  await page.evaluate(()=>document.querySelectorAll('img').forEach(image=>image.loading='eager'));
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.image-unavailable').count()>0);
  results.push({concept,menuKeyboard:'pass',desktopMenu:'pass',mapKeyboard:'pass',imageFailure:'pass',streetSelection:concept==='b'?'pass':'not applicable'});
  await page.close();
 }
}finally{
 await browser.close();
 fs.mkdirSync('tmp/expressive-phase2',{recursive:true});
 fs.writeFileSync('tmp/expressive-phase2/verification.json',JSON.stringify(results,null,2));
}
const failed=results.filter(result=>result.overflow?.length);
console.log(JSON.stringify({cases:results.length,overflowFailures:failed,interactions:results.filter(result=>result.menuKeyboard)},null,2));
assert.equal(failed.length,0,'Some visible elements exceed viewport bounds; inspect verification.json');
