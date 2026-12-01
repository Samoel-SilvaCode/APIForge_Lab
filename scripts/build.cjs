'use strict';
// Static release: never copy the server, environment files, or local databases.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const files = ['index.html', 'assets/favicon.svg', 'assets/css/main.css', 'assets/js/content.js', 'assets/js/rest-examples.js', 'assets/js/app.js', 'assets/js/academy.js'];
const allowed = /^(?:README\.md|main\.(?:py|go|c|cpp|php)|index\.php|Program\.cs)$/;
for (const lang of ['Python','PHP','C','C++','C#','Go']) {
  for (const lab of ['rest','webhook','websocket','soap','graphql']) {
    const base = path.join('examples', lang, lab);
    for (const e of fs.readdirSync(path.join(root, base), {withFileTypes:true})) {
      if (e.isFile() && allowed.test(e.name)) files.push(path.join(base,e.name));
    }
  }
}
for (const file of files) if (!fs.statSync(path.join(root,file)).isFile()) throw Error('Missing file: '+file);
fs.rmSync(out,{recursive:true,force:true});
for (const file of files) {
  const dest = path.join(out,file);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.copyFileSync(path.join(root,file),dest);
}
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\n');
console.log(`Static build ready: ${files.length+1} files in dist/`);
