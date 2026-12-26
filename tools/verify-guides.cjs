'use strict';
// Dependency-free handbook/inventory check; distinct from runtime and package publishing.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'registry.json'), 'utf8'));
const skip = new Set(['.git', '_site', 'node_modules', 'dist', 'coverage']);
const read = relative => fs.readFileSync(path.resolve(root, relative), 'utf8');
const docs = [];
function walk(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes:true})) {
    const absolute = path.join(dir,item.name);
    if (skip.has(item.name)) continue;
    if (item.isDirectory()) walk(absolute);
    else if (item.isFile() && item.name.endsWith('.md')) docs.push(absolute);
  }
}
walk(root);
const rootReadme = read('README.md');
assert.ok(rootReadme.includes('## Contents'), 'README must maintain contents');
assert.ok(rootReadme.includes('mermaid'), 'README interaction diagram required');
assert.ok(rootReadme.includes('Nine distinct components'), 'README inventory must explicitly identify current nine controls');
assert.equal(registry.components.length,9,'guide inventory describes the nine source controls');
for (const item of registry.components) {
  const base = item.slug;
  for (const file of ['README.md','API.md','TESTING.md']) {
    const text = read(path.join(base,file));
    assert.ok(text.length > 100, base + ' missing substantive ' + file);
  }
  assert.ok(read(path.join(base,'API.md')).includes(item.tag),base+' API tag absent');
  assert.ok(rootReadme.includes(base+'/API.md'),base+' API not in README');
  assert.ok(rootReadme.includes(base+'/TESTING.md'),base+' tests not in README');
}
for (const required of ['docs/INTEGRATION.md','docs/ACCESSIBILITY.md','docs/DISTRIBUTION.md','docs/ARTWORK.md','SECURITY.md','CONTRIBUTING.md','SUPPORT.md','CODE_OF_CONDUCT.md','.github/ISSUE_TEMPLATE/documentation.yml']) {
  assert.ok(fs.existsSync(path.join(root,required)), 'missing '+required);
}
for (const file of docs) {
  const source = fs.readFileSync(file,'utf8');
  for(const entry of source.matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = entry[1];
    if(/^(https?:|mailto:|#)/.test(href)) continue;
    const target = href.split('#')[0];
    if(!target) continue;
    assert.ok(!path.isAbsolute(target),'absolute local guide path '+target);
    const resolved = path.resolve(path.dirname(file),target);
    const relative = path.relative(root,resolved);
    assert.ok(!relative.startsWith('..'+path.sep) && relative!=='..','outside repository link '+target);
    assert.ok(fs.existsSync(resolved),path.relative(root,file)+' broken link '+target);
  }
}
console.log('Verified '+docs.length+' Markdown files, nine API and testing guides, contribution/security policies and repository-local links. No runtime or publication claims.');
