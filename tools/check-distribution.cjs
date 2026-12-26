'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),r=JSON.parse(fs.readFileSync(path.join(root,'registry.json'),'utf8'));
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
for(const c of r.components){
 const standalone=path.join(root,c.slug,'standalone.js');
 assert.equal(c.entry,c.slug+'/standalone.js','registry entry must reference actual self-contained runtime');
 const old=sha(standalone);
 const build=cp.spawnSync(process.execPath,[path.join(root,'tools/standalone.cjs'),c.slug],{encoding:'utf8'});
 assert.equal(build.status,0,build.stderr);assert.equal(sha(standalone),old,'standalone drift: '+c.slug);
 const src=fs.readFileSync(standalone,'utf8');assert.ok(!src.includes('import.meta.url'));assert.ok(!/^\s*import\s/m.test(src));assert.ok(src.includes('data:image/webp;base64,'));assert.ok(!src.includes('<link rel="stylesheet"'));
 const demo=fs.readFileSync(path.join(root,c.demo),'utf8');assert.ok(demo.includes('src="standalone.js"'));assert.ok(!demo.includes('<link rel="stylesheet"'));
}
console.log('PASS exact standalone regeneration and independent demos:',r.components.length);
const docs=['README.md','SUPPORT.md','CODE_OF_CONDUCT.md','docs/ACCESSIBILITY.md','docs/DISTRIBUTION.md'];
for(const f of docs){const p=path.join(root,f),s=fs.readFileSync(p,'utf8');for(const match of s.matchAll(/\]\(([^)]+)\)/g)){const target=match[1];if(/^(https?:|mailto:|#)/.test(target))continue;const relative=target.split('#')[0];if(relative)assert.ok(fs.existsSync(path.resolve(path.dirname(p),relative)),f+' broken link '+target)}}
for(const f of ['.github/ISSUE_TEMPLATE/bug.yml','.github/ISSUE_TEMPLATE/control.yml','.github/ISSUE_TEMPLATE/config.yml','.github/pull_request_template.md','SECURITY.md','CONTRIBUTING.md','LICENSE','NOTICE.md'])assert.ok(fs.existsSync(path.join(root,f)),f);
console.log('PASS maintainability files and relative links');
