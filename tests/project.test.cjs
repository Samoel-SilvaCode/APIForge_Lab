'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname,'..');
const read = f => fs.readFileSync(path.join(root,f),'utf8');
const context = vm.createContext({window:{}});
for (const f of ['content','rest-examples']) vm.runInContext(read(`assets/js/${f}.js`),context);
const {LAB_DATA,LANGS,EXAMPLES} = context.window;
test('five protocols, six languages, 30 examples',()=>{
  assert.deepEqual(Object.keys(LAB_DATA).sort(),['graphql','rest','soap','webhook','websocket']);
  assert.equal(LANGS.length,6);
  for(const lab of Object.keys(LAB_DATA)) assert.equal(Object.keys(EXAMPLES[lab]).length,6);
});
for(const [lab,entries] of Object.entries(EXAMPLES)) for(const [lang,e] of Object.entries(entries)) test(`${lab} / ${lang}: embedded example matches source`,()=>{
  assert.ok(e.file.startsWith('examples/'));
  assert.equal(read(e.file).trim(),e.code.trim());
  assert.ok(fs.existsSync(path.join(root,path.dirname(e.file),'README.md')));
});
test('static build contains only intended public files',()=>{
  execFileSync(process.execPath,['scripts/build.cjs'],{cwd:root});
  for(const f of ['index.html','assets/css/main.css','assets/js/academy.js','robots.txt']) assert.ok(fs.existsSync(path.join(root,'dist',f)));
  for(const f of ['server','scripts','tests','.github','.env','package.json','scss','docs']) assert.ok(!fs.existsSync(path.join(root,'dist',f)));
  for(const entries of Object.values(EXAMPLES)) for(const e of Object.values(entries)) assert.ok(fs.existsSync(path.join(root,'dist',e.file)));
  assert.equal(JSON.parse(read('vercel.json')).outputDirectory,'dist');
});
test('entrypoint loads scripts in dependency order',()=>{
  const html=read('index.html');let previous=-1;
  for(const f of ['content','rest-examples','app','academy']) {const pos=html.indexOf(`src="assets/js/${f}.js"`);assert.ok(pos>previous);previous=pos;}
});
