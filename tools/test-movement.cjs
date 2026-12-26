'use strict';
const assert=require('node:assert/strict'),{chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright'),{spawn}=require('node:child_process'),path=require('node:path');
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{cwd:path.resolve(__dirname,'..'),stdio:'ignore'});
(async()=>{try{await new Promise(r=>setTimeout(r,350));const browser=await chromium.launch({headless:true});try{
 for(const width of [1280,390,320]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:width===320?'reduce':'no-preference'});const errors=[],requests=[];page.on('request',r=>requests.push(r.url()));page.on('pageerror',e=>errors.push(e.stack));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});try{
  await page.goto('http://127.0.0.1:8765/movement-jig/');const jig=page.locator('cg-movement-jig');await page.waitForFunction(()=>customElements.get('cg-movement-jig')&&[...document.querySelector('cg-movement-jig').shadowRoot.querySelectorAll('img')].every(i=>i.complete&&i.naturalWidth>0));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.ok(requests.some(r=>r.endsWith('/standalone.js')));assert.ok(!requests.some(r=>r.endsWith('.css')||r.endsWith('.webp')),'standalone loads no separate default assets');
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('cg-movement-jig')).paddingBlockStart!=='0px');
  assert.equal(await jig.evaluate(e=>e.shadowRoot.querySelector('.arm').getBoundingClientRect().top>=e.getBoundingClientRect().top),true,'Elevated arm must stay below the component top');
  const bridge=jig.getByRole('button',{name:'Select Gear bridge'}),main=jig.getByRole('button',{name:'Select Mainplate'}),rotor=jig.getByRole('button',{name:'Select Winding rotor'}),socket=jig.getByRole('button',{name:'Install selected part'});
  await bridge.click();await socket.click();assert.equal(await jig.evaluate(e=>e.value),0);assert.match(await jig.getByRole('status').innerText(),/Mainplate first/i);
  await main.focus();await main.press('Space');await socket.focus();await socket.press('Enter');assert.deepEqual(await jig.evaluate(e=>e.installed),['mainplate']);assert.equal(await jig.locator('.part-art.installed').count(),1);
  await bridge.scrollIntoViewIfNeeded();const b=await bridge.boundingBox(),t=await socket.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.mouse.move(t.x+t.width/2,t.y+t.height/2,{steps:9});await page.mouse.up();assert.equal(await jig.evaluate(e=>e.value),2);
  await rotor.click();await socket.click();assert.deepEqual(await jig.evaluate(e=>e.installed),['mainplate','bridge','rotor']);assert.equal(await jig.getByRole('progressbar').getAttribute('aria-valuenow'),'3');assert.equal(await jig.locator('.part-art.installed').count(),3);
  await jig.getByRole('button',{name:'Undo last'}).click();assert.equal(await jig.evaluate(e=>e.value),2);assert.equal(await rotor.isVisible(),true);
  assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[['layers','2']]);await page.getByRole('button',{name:'Reset form'}).click();assert.equal(await jig.evaluate(e=>e.value),0);
  await jig.evaluate(e=>{e.value=99});assert.equal(await jig.evaluate(e=>e.value),3);await jig.evaluate(e=>{e.disabled=true});assert.deepEqual(await page.locator('form').evaluate(f=>[...new FormData(f)]),[]);assert.deepEqual(errors,[]);
  console.log('PASS movement jig, invalid order, native selection, real pointer drag, progress, undo/reset, art decode and form at',width);
 }finally{await page.close()}}
}finally{await browser.close()}}catch(e){console.error(e);process.exitCode=1}finally{server.kill()}})();
