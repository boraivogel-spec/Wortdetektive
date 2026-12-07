import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import catalog from '../netlify/catalog.mjs';
const old=fs.readFileSync(new URL('../public/tasks.js',import.meta.url),'utf8');
const extra=fs.readFileSync(new URL('../public/academy.js',import.meta.url),'utf8');
const run=s=>{let c=vm.createContext({});vm.runInContext(s+';globalThis.bank=tasks',c);return JSON.parse(JSON.stringify(c.bank))};
test('165 original + 180 German training + 240 mathematics, unique stable identifiers',()=>{
 const original=run(old),full=run(old+extra);
 assert.equal(original.length,165);assert.deepEqual(full.slice(0,165),original);assert.deepEqual(full,catalog);
 assert.equal(full.length,585);assert.equal(new Set(full.map(t=>t.id)).size,585);
 const german=full.filter(t=>t.mode==='train'),math=full.filter(t=>t.world.startsWith('mat-'));
 assert.equal(german.length,180);assert.equal(math.length,240);
 for(const w of new Set(german.map(t=>t.world)))assert.equal(german.filter(t=>t.world===w).length,30);
 assert.equal(new Set(math.map(t=>t.world)).size,8);
 for(const w of new Set(math.map(t=>t.world)))assert.equal(new Set(math.filter(t=>t.world===w).map(t=>t.level)).size,4);
 for(const t of full)for(const k of ['id','world','q','a','h'])assert.ok(t[k]);
 for(const t of math)if(/^\d+$/.test(t.a))assert.ok(+t.a<=100&&+t.a>=0,t.id);
});
test('adaptive intervals and variable mathematics stay in range',()=>{
 let c=vm.createContext({});vm.runInContext(old+extra+';globalThis.generate=variableSeries;globalThis.repeat=interval',c);
 for(const w of ['add','mental','steps','flat','solid','combo','data','mission'])for(let l=1;l<=4;l++)for(let i=0;i<20;i++)for(const t of c.generate('mat-'+w,l)){assert.ok(t.q&&t.a);if(/^[-\d]+$/.test(t.a))assert.ok(+t.a>=0&&+t.a<=100,t.id+' '+t.a)}
 assert.equal(c.repeat({correct:true},{streak:2}).streak,3);
 assert.equal(c.repeat({correct:false},{streak:4}).streak,0);
});
