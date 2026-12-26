'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{spawn}=require('node:child_process'),path=require('node:path');
const server=spawn('python3',['-m','http.server','8767','--bind','127.0.0.1'],{cwd:path.resolve(__dirname,'..'),stdio:'ignore'});
(async()=>{try{await new Promise(r=>setTimeout(r,350));const browser=await chromium.launch({headless:true});try{
for(const width of [1280,390,320]){
const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
try{
await page.goto('http://127.0.0.1:8767/micrometer-bench/');const mic=page.locator('cg-micrometer-bench[name=measurement]'),slider=mic.getByRole('slider'),handle=mic.getByRole('button',{name:/Move spindle/}),capture=mic.getByRole('button',{name:'Hold reading'});
await page.waitForFunction(()=>{const e=document.querySelector('cg-micrometer-bench');return e.shadowRoot&&[...e.shadowRoot.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0)&&getComputedStyle(e.shadowRoot.querySelector('.spindle')).position==='absolute'});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
assert.deepEqual(await mic.evaluate(e=>e.value),{gap:10,specimen:'shim',captured:null});assert.equal(await capture.isEnabled(),false);
await mic.evaluate(e=>{window.measureEvents=[];for(const t of ['input','change'])e.addEventListener(t,x=>window.measureEvents.push({type:t,value:x.detail}))});
const before=await mic.locator('.spindle').boundingBox();const b=await handle.boundingBox();await page.mouse.move(b.x+b.width*.5,b.y+b.height*.5);await page.mouse.down();await page.mouse.move(b.x+b.width*.5-35,b.y+b.height*.5,{steps:6});await page.mouse.up();
assert.ok((await mic.evaluate(e=>e.value.gap))<10);await page.waitForTimeout(190);assert.ok((await mic.locator('.spindle').boundingBox()).x<before.x);assert.equal((await page.evaluate(()=>measureEvents.filter(e=>e.type==='change'))).length,1);
await slider.focus();await slider.press('Home');assert.equal(await mic.evaluate(e=>e.value.gap),1.25);assert.equal(await capture.isEnabled(),true);assert.equal(await mic.locator('.stage').evaluate(e=>e.classList.contains('contact')),true);
await capture.click();assert.deepEqual(await mic.evaluate(e=>e.value.captured),{specimen:'shim',reading:1.25});await mic.getByRole('button',{name:'Open jaws'}).click();assert.equal(await mic.evaluate(e=>e.value.gap),10);assert.deepEqual(await mic.evaluate(e=>e.value.captured),{specimen:'shim',reading:1.25});
await mic.getByLabel('Specimen').selectOption('collar');assert.equal(await mic.evaluate(e=>e.value.captured),null);await handle.focus();await handle.press('Home');assert.equal(await mic.evaluate(e=>e.value.gap),4.5);await mic.getByRole('button',{name:/Open by/}).click();assert.equal(await mic.evaluate(e=>e.value.gap),4.55);await mic.getByRole('button',{name:/Close by/}).click();await capture.click();assert.deepEqual(await page.locator('form').evaluate(f=>JSON.parse(new FormData(f).get('measurement'))),{gap:4.5,specimen:'collar',captured:{specimen:'collar',reading:4.5}});
await mic.evaluate(e=>{e.value={gap:-99,specimen:'spacer',captured:null};let x=e.value;x.gap=99});assert.deepEqual(await mic.evaluate(e=>e.value),{gap:2.8,specimen:'spacer',captured:null});
await page.getByRole('button',{name:'Reset form'}).click();assert.deepEqual(await mic.evaluate(e=>e.value),{gap:10,specimen:'shim',captured:null});
await mic.evaluate(e=>{let a=document.createElement('cg-micrometer-bench');a.setAttribute('gap','5');a.setAttribute('specimen','empty');document.body.append(a)});assert.deepEqual(await page.locator('cg-micrometer-bench').nth(1).evaluate(e=>e.value),{gap:5,specimen:'empty',captured:null});assert.equal(await mic.evaluate(e=>e.value.gap),10);
await mic.evaluate(e=>e.disabled=true);assert.equal(await slider.isEnabled(),false);assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);assert.deepEqual(errors,[]);console.log('PASS micrometer art, spindle motion, contact, hold, form, independent instances and keyboard at',width);
}finally{await page.close()}
}
}finally{await browser.close()}}catch(e){console.error(e);process.exitCode=1}finally{server.kill()}})();
