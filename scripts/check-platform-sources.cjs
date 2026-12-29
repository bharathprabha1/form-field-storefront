const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const Parser=require('php-parser');const engine=new Parser({parser:{phpVersion:'8.3'},ast:{withPositions:true}});
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const files=walk('extras').filter(p=>/\.(php|phtml)$/.test(p));
for(const file of files){engine.parseCode(fs.readFileSync(file,'utf8'),file);console.log('PHP syntax parsed:',file)}
const liquid=fs.readFileSync('extras/shopify/sections/form-field-collection.liquid','utf8');const schema=JSON.parse(liquid.match(/{% schema %}([\s\S]*?){% endschema %}/)[1]);assert.ok(schema.presets.length);assert.ok(schema.settings.some(x=>x.type==='collection'));console.log('Shopify schema JSON parsed');
console.log('Static checks only; not a PHP runtime lint or platform integration test.');
