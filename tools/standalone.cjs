'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
for(const slug of process.argv.slice(2)){
 const dir=path.join(root,slug),css=fs.readFileSync(path.join(dir,slug+'.css'),'utf8');
 const files=fs.readdirSync(path.join(dir,'art')).filter(f=>f.endsWith('.webp'));
 const map=Object.fromEntries(files.map(f=>[f.slice(0,-5),'data:image/webp;base64,'+fs.readFileSync(path.join(dir,'art',f)).toString('base64')]));
 let js=fs.readFileSync(path.join(dir,slug+'.js'),'utf8');
 const assetLine=js.split('\n')[0];
 assert.match(assetLine,/^const (asset|file|src|art|img)\s*=/);const name=assetLine.match(/^const (asset|file|src|art|img)\s*=/)[1];
 js=js.replace(assetLine,'const images=Object.freeze('+JSON.stringify(map)+');\nconst '+name+'=name=>images[name];');
 const styleTag='<link rel="stylesheet" href="${new URL(\'./'+slug+'.css\',import.meta.url)}">';
 assert.ok(js.includes(styleTag));js=js.replace(styleTag,'<style>'+css.replaceAll('`','\\`').replaceAll('${','\\${')+'</style>');
 assert.ok(!js.includes('import.meta.url'));
 const header='/* Original Crown & Gauge UI. Single-file browser runtime; no external dependency. MIT applies to original code only; embedded original artwork is separate, see repository NOTICE. */\n';
 fs.writeFileSync(path.join(dir,'standalone.js'),header+js);
 console.log('Compiled self-contained',slug,fs.statSync(path.join(dir,'standalone.js')).size,'bytes');
}
