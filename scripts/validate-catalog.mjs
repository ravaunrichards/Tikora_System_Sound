import fs from 'node:fs';import path from 'node:path';
const d=JSON.parse(fs.readFileSync('catalog/catalog.json','utf8'));if(d.schemaVersion!==1||!Array.isArray(d.items)||!d.items.length)throw Error('Invalid catalog');
const ids=new Set();for(const x of d.items){if(!x.id||ids.has(x.id))throw Error('Duplicate/missing id '+x.id);ids.add(x.id);if(!x.name||!x.category||!x.asset||!x.asset.startsWith('assets/system/'))throw Error('Invalid item '+x.id);if(x.status==='ready'&&!fs.existsSync(path.join('.',x.asset)))throw Error('Missing ready asset '+x.asset)}
console.log('System sound catalog valid:',d.items.length,'entries');
