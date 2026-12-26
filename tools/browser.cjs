'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{spawn}=require('node:child_process'),path=require('node:path');
const root=path.resolve(__dirname,'..'),server=spawn('python3',['-m','http.server','8764','--bind','127.0.0.1'],{cwd:root,stdio:'ignore'});
(async()=>{try{
 await new Promise(r=>setTimeout(r,350));const browser=await chromium.launch({headless:true});
 try{for(const [width,reducedMotion] of [[1280,'no-preference'],[390,'no-preference'],[320,'reduce']]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion});const errors=[];p.on('pageerror',e=>errors.push(e.stack));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  try{
   await p.goto('http://127.0.0.1:8764/');await p.waitForFunction(()=>['cg-crown-dial','cg-escapement-latch','cg-jewel-tray'].every(tag=>customElements.get(tag)));
   // All original mechanism parts must decode, not merely have paths.
   await p.waitForFunction(()=>['cg-crown-dial','cg-escapement-latch','cg-jewel-tray'].every(tag=>[...document.querySelector(tag).shadowRoot.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth>0)));
   assert.equal(await p.evaluate(()=>['cg-crown-dial','cg-escapement-latch'].every(tag=>[...document.querySelector(tag).shadowRoot.querySelectorAll('img')].every(img=>img.src.startsWith('data:image/webp;base64,'))&&document.querySelector(tag).shadowRoot.querySelector('style')&&!document.querySelector(tag).shadowRoot.querySelector('link[rel=stylesheet]'))),true,'standalone controls contain CSS and image layers');
   const overflow=await p.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,offenders:[...document.querySelectorAll('body *')].map(el=>({tag:el.tagName,cls:String(el.className||''),right:Math.round(el.getBoundingClientRect().right),left:Math.round(el.getBoundingClientRect().left)})).filter(x=>x.right>innerWidth+1||x.left< -1).slice(0,12)}));
   assert.equal(overflow.width<=overflow.viewport,true,'gallery overflow '+JSON.stringify(overflow));
   await p.waitForFunction(()=>{const i=document.querySelector('.workbench-photo');return i&&i.complete&&i.naturalWidth>0});
   assert.equal(await p.locator('#collection-total').innerText(),'07','Hero count accurately reflects source inventory');
   assert.equal(await p.locator('.workbench-photo').isVisible(),true,'The original workshop image is rendered');
   await p.waitForFunction(()=>['cg-optic-bench','cg-movement-jig'].every(tag=>customElements.get(tag)&&[...document.querySelector(tag).shadowRoot.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth>0)));
   await p.waitForFunction(()=>getComputedStyle(document.querySelector('cg-optic-bench').shadowRoot.querySelector('.viewer')).position==='absolute'&&getComputedStyle(document.querySelector('cg-movement-jig').shadowRoot.querySelector('.scene')).position==='relative');
   assert.equal(await p.evaluate(()=>['cg-optic-bench','cg-movement-jig'].every(tag=>document.querySelector(tag).getBoundingClientRect().width>=220)),true,'Both product exhibits retain usable width');
   const dial=p.locator('cg-crown-dial'),range=dial.getByRole('slider');await range.focus();await range.press('ArrowRight');assert.equal(await dial.evaluate(e=>e.value),1);assert.equal(await dial.locator('output').innerText(),'+'+1+' clicks');assert.equal(await dial.locator('.face').evaluate(e=>e.style.getPropertyValue('--turn')),'11deg');
   const rotor=dial.locator('.rotor'),box=await rotor.boundingBox();await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2+36,box.y+box.height/2,{steps:4});await p.mouse.up();assert.equal(await dial.evaluate(e=>e.value),5);
   await dial.getByRole('button',{name:'Return to zero'}).click();assert.equal(await dial.evaluate(e=>e.value),0);
   const latch=p.locator('cg-escapement-latch'),sw=latch.getByRole('switch');await sw.focus();await sw.press('Space');assert.equal(await latch.evaluate(e=>e.checked),true);assert.equal(await latch.locator('.machine').evaluate(e=>e.classList.contains('engaged')),true);await sw.press('Space');assert.equal(await latch.evaluate(e=>e.checked),false);
   const tray=p.locator('cg-jewel-tray');await tray.getByRole('checkbox',{name:'Ruby jewel'}).check();await tray.getByRole('checkbox',{name:'Blued gear'}).check();assert.deepEqual(await tray.evaluate(e=>e.value),['ruby','gear']);assert.equal(await tray.locator('.part.seated').count(),2);await tray.getByRole('checkbox',{name:'Ruby jewel'}).uncheck();assert.deepEqual(await tray.evaluate(e=>e.value),['gear']);await tray.getByRole('button',{name:'Empty tray'}).click();assert.deepEqual(await tray.evaluate(e=>e.value),[]);
   // Actual form values and reset for independent instances.
   await p.evaluate(()=>{const f=document.createElement('form');f.id='verify-form';f.innerHTML='<cg-crown-dial name="setting" value="3"></cg-crown-dial><cg-escapement-latch name="latch" checked></cg-escapement-latch><cg-jewel-tray name="parts" selected="ruby"></cg-jewel-tray>';document.body.append(f)});
   const form=p.locator('#verify-form');assert.deepEqual(await form.evaluate(f=>[...new FormData(f)]),[['setting','3'],['latch','engaged'],['parts','ruby']]);
   await form.evaluate(f=>{f.querySelector('cg-crown-dial').value=99;f.querySelector('cg-escapement-latch').checked=false;f.querySelector('cg-jewel-tray').value=['balance','ruby','balance','nonexistent']});assert.deepEqual(await form.evaluate(f=>[...new FormData(f)]),[['setting','12'],['latch','released'],['parts','ruby'],['parts','balance']]);
   await form.evaluate(f=>f.reset());assert.deepEqual(await form.evaluate(f=>[...new FormData(f)]),[['setting','3'],['latch','engaged'],['parts','ruby']]);
   await form.evaluate(f=>f.querySelectorAll('cg-crown-dial,cg-escapement-latch,cg-jewel-tray').forEach(e=>e.disabled=true));assert.deepEqual(await form.evaluate(f=>[...new FormData(f)]),[]);
   await form.evaluate(f=>f.remove());await p.locator('#search').fill('jewel');assert.equal(await p.locator('.entry:visible').count(),1);await p.locator('#reset').click();assert.equal(await p.locator('.entry:visible').count(),7);await p.locator('#category').selectOption('optics');assert.equal(await p.locator('.entry:visible').count(),1);assert.equal(await p.locator('.entry:visible h2').innerText(),'01 Optic Bench');await p.locator('#reset').click();assert.equal(await p.locator('.entry:visible').count(),7);await p.locator('#category').selectOption('measurement');assert.equal(await p.locator('.entry:visible').count(),1);assert.equal(await p.locator('.entry:visible h2').innerText(),'06 Micrometer Bench');await p.locator('#reset').click();await p.locator('#category').selectOption('timing');assert.equal(await p.locator('.entry:visible').count(),1);assert.equal(await p.locator('.entry:visible h2').innerText(),'07 Chronograph Station');await p.locator('#reset').click();assert.deepEqual(errors,[]);
   console.log('PASS value, pointer, keyboard, form, reset, disabled, art decode and gallery at',width,reducedMotion);
  }finally{await p.close()}
 }}finally{await browser.close()}
}catch(e){console.error(e);process.exitCode=1}finally{server.kill()}})();
