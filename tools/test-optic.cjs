'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{spawn}=require('node:child_process'),path=require('node:path');
const server=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1'],{cwd:path.resolve(__dirname,'..'),stdio:'ignore'});
(async()=>{try{await new Promise(r=>setTimeout(r,350));const browser=await chromium.launch({headless:true});try{
 for(const width of [1280,390,320]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
  const errors=[],requests=[];p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.stack));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  try{
   await p.goto('http://127.0.0.1:8766/optic-bench/');
   const bench=p.locator('cg-optic-bench[name=inspection]'),viewer=bench.getByRole('button',{name:/Inspect specimen/}),turret=bench.getByRole('button',{name:/Change objective/});
   await p.waitForFunction(()=>{const e=document.querySelector('cg-optic-bench');return customElements.get('cg-optic-bench')&&e.shadowRoot&&[...e.shadowRoot.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth>0)&&getComputedStyle(e.shadowRoot.querySelector('.viewer')).position==='absolute'});
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.ok(requests.some(r=>r.endsWith('/standalone.js')));assert.ok(!requests.some(r=>r.endsWith('.css')||r.endsWith('.webp')),'standalone loads no separate default assets');
   assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:50,y:50});
   assert.equal(await viewer.evaluate(e=>e.style.getPropertyValue('--scale')),'2');
   assert.equal(await bench.locator('.turret').evaluate(e=>e.style.getPropertyValue('--turn')),'120deg');
   await bench.evaluate(e=>{window.opticEvents=[]; for(const type of ['input','change'])e.addEventListener(type,event=>window.opticEvents.push({type,value:event.detail}))});
   await viewer.scrollIntoViewIfNeeded();
   let box=await viewer.boundingBox();await p.mouse.move(box.x+box.width*.5,box.y+box.height*.5);await p.mouse.down();await p.mouse.move(box.x+box.width*.65,box.y+box.height*.38,{steps:8});await p.mouse.up();
   let v=await bench.evaluate(e=>e.value);assert.ok(v.x<50&&v.y>50,'physical drag changes normalized field');assert.equal(await viewer.evaluate(e=>e.style.getPropertyValue('--origin-x')),v.x+'%');assert.equal(await viewer.evaluate(e=>e.style.getPropertyValue('--origin-y')),v.y+'%');
   const events=await p.evaluate(()=>window.opticEvents);assert.ok(events.some(e=>e.type==='input'));assert.equal(events.filter(e=>e.type==='change').length,1);
   await turret.click();assert.equal(await bench.evaluate(e=>e.value.magnification),4);assert.equal(await viewer.evaluate(e=>e.style.getPropertyValue('--scale')),'4');assert.equal(await turret.evaluate(e=>e.style.getPropertyValue('--turn')),'240deg');
   await bench.getByRole('radio',{name:'1×'}).check();assert.equal(await bench.evaluate(e=>e.value.magnification),1);
   await turret.focus();await turret.press('ArrowRight');assert.equal(await bench.evaluate(e=>e.value.magnification),2);
   await viewer.focus();await viewer.press('Home');await viewer.press('ArrowRight');assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:55,y:50});
   assert.deepEqual(await p.locator('form').evaluate(f=>[...new FormData(f)]),[['inspection',JSON.stringify({magnification:2,x:55,y:50})]]);
   await bench.getByRole('button',{name:'Center'}).click();assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:50,y:50});
   const n=await p.evaluate(()=>window.opticEvents.length);
   await bench.evaluate(e=>{e.value={magnification:99,x:-20,y:200};const copy=e.value;copy.x=10000});
   assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:0,y:100});assert.equal(await p.evaluate(()=>window.opticEvents.length),n);
   await p.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:50,y:50});
   await bench.evaluate(e=>{const f=document.createElement('form');f.hidden=true;f.innerHTML='<cg-optic-bench name="second" magnification="4" x="25" y="75"></cg-optic-bench>';document.body.append(f);});
   assert.deepEqual(await p.locator('cg-optic-bench').nth(1).evaluate(e=>e.value),{magnification:4,x:25,y:75});
   assert.deepEqual(await bench.evaluate(e=>e.value),{magnification:2,x:50,y:50});
   await bench.evaluate(e=>e.disabled=true);assert.equal(await viewer.isEnabled(),false);assert.deepEqual(await p.locator('form').first().evaluate(f=>[...new FormData(f)]),[]);assert.deepEqual(errors,[]);
   console.log('PASS optic bench specimen decode, true image pan, objective rotation, keyboard, independent events, form, reset and disable at',width);
  }finally{await p.close()}
 }
}finally{await browser.close()}}catch(e){console.error(e);process.exitCode=1}finally{server.kill()}})();
