'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),registry=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
assert.equal(registry.target,284);assert.equal(new Set(registry.components.map(x=>x.tag)).size,registry.components.length);
const page=fs.readFileSync(path.join(root,'index.html'),'utf8');
const hero=path.join(root,'gallery-art','precision-workbench.webp'),heroBytes=fs.readFileSync(hero);assert.ok(page.includes('gallery-art/precision-workbench.webp'));assert.equal(heroBytes.subarray(0,4).toString(),'RIFF');assert.equal(heroBytes.subarray(8,12).toString(),'WEBP');assert.ok(heroBytes.length>1000);
for(const c of registry.components){
 assert.ok(page.includes(c.tag)&&page.includes(c.entry));const p=path.join(root,c.slug);
 for(const f of [c.slug+'.js',c.slug+'.css','index.html','README.md','API.md','types.d.ts','LICENSE','package.json'])assert.ok(fs.statSync(path.join(p,f)).isFile());
 assert.equal(JSON.parse(fs.readFileSync(path.join(p,'package.json'),'utf8')).private,true);
 const src=fs.readFileSync(path.join(root,c.entry),'utf8');assert.ok(src.includes(c.tag));assert.equal(cp.spawnSync(process.execPath,['--check',path.join(root,c.entry)]).status,0);
 const assets=fs.readdirSync(path.join(p,'art'));assert.ok(assets.length>=2);
 for(const f of assets){const buf=fs.readFileSync(path.join(p,'art',f));assert.equal(buf.subarray(0,4).toString(),'RIFF');assert.equal(buf.subarray(8,12).toString(),'WEBP');assert.ok(buf.length>1000)}
}
console.log('PASS actual component source and WebP inventory:',registry.components.length);
