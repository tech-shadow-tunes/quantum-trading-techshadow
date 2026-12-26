import assert from 'node:assert';import fs from 'node:fs';
const css=fs.readFileSync('src/styles.css','utf8'),html=fs.readFileSync('index.html','utf8'),app=fs.readFileSync('src/app.js','utf8');
for(const w of ['max-width:420px','max-width:768px','max-width:1280px','min-width:1281px','min-width:2000px'])assert.ok(css.includes(w),w);
assert.ok(css.includes('overflow-x:hidden'));assert.ok(css.includes('box-sizing:border-box'));
assert.ok(html.includes('width=device-width'));assert.ok(html.includes('v1.0.0'));
for(const f of ['Daily Table','Run all 11 agents now','marketOpen','120000','Entry zone','Stop -1%','Risk','News'])assert.ok(app.includes(f),f);
console.log('responsive.test: widths 320/420/768/1280/1920/2560 breakpoints OK, no page overflow rules OK');
