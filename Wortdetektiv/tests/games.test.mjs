import test from 'node:test';
import assert from 'node:assert/strict';
import {games,gameKey,gameKeys,makeRound} from '../public/games.mjs';
test('12 games, 48 levels, valid generated rounds',()=>{
 assert.equal(games.length,12);assert.equal(gameKeys.size,48);
 for(const g of games)for(let l=1;l<=4;l++)for(let i=0;i<100;i++){
  const r=makeRound(g.id,l);assert.ok(r.prompt);assert.ok(gameKeys.has(gameKey(g.id,l)));
  if(r.steps)for(const s of r.steps){
   const [a,op,b]=s.q.split(' ').map((x,i)=>i===1?x:Number(x));
   assert.equal(s.a,op==='+'?a+b:a-b);assert.ok(s.a>=0&&s.a<=100);
   if(s.options)assert.ok(s.options.includes(String(s.a)));
  }
  if(r.kind==='domino')assert.equal(new Set(r.options).size,r.steps.length);
  if(r.kind==='mirror')assert.deepEqual(r.answer,r.cells.map(x=>[...x].reverse()));
  if(r.kind==='combo')assert.equal(r.total,r.a.length*r.b.length);
  if(r.kind==='letters')assert.equal([...r.answer].sort().join(''),r.letters.sort().join(''));
  if(r.kind==='choice')assert.ok(r.options.includes(r.answer));
  if(r.kind==='data'&&l>1)assert.ok(+r.answer>=0&&+r.answer<=100);
 }
 assert.throws(()=>makeRound('wort',5));
});

import {nextRound,startSignature} from '../public/games.mjs';
test('all 48 levels: no identical consecutive starts, including reload and fixed RNG',()=>{
 const values=new Map(),storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)};
 for(const g of games)for(let l=1;l<=4;l++){
  let prior;
  for(let i=0;i<30;i++){
   const round=nextRound(g.id,l,{storage,history:new Map(),rng:i%2?()=>0.5:Math.random});
   assert.notEqual(startSignature(round),prior,g.id+' '+l);
   prior=startSignature(round);
  }
 }
 assert.equal(values.size,48);
});
test('rounds are varied, solvable, with no repeated calculations and valid shuffled options',()=>{
 for(const g of games)for(let l=1;l<=4;l++){
  const signatures=new Set();
  for(let i=0;i<100;i++){
   const r=makeRound(g.id,l);signatures.add(startSignature(r));
   if(r.steps){
    assert.equal(new Set(r.steps.map(s=>s.q)).size,r.steps.length);
    for(const s of r.steps)if(s.options){assert.equal(s.options.length,4);assert.equal(new Set(s.options).size,4);assert.ok(s.options.every(o=>+o>=0&&+o<=[20,50,100,100][l-1]))}
   }
   if(r.kind==='letters')assert.notEqual(r.letters.join(''),r.answer);
   if(r.kind==='sort'){assert.equal(new Set(r.items.map(x=>x.word)).size,6);for(let j=0;j<3;j++)assert.equal(r.items.filter(x=>x.group===j).length,2)}
   if(r.kind==='error')assert.notEqual(r.tokens[r.index].replace(/\.$/,''),r.answer);
   if(r.kind==='data'){assert.equal(new Set(r.values).size,r.values.length);const v=r.values;assert.equal(r.answer,l===1?r.labels[v.indexOf(Math.max(...v))]:String(l===2?v.reduce((a,b)=>a+b,0):l===3?Math.max(...v)-Math.min(...v):v[0]+v[1]-v[2]))}
  }
  assert.ok(signatures.size>=5,g.id+' '+l+' insufficient variety');
 }
});
test('unavailable storage does not prevent repeat protection in current session',()=>{
 const storage={getItem(){throw Error()},setItem(){throw Error()}},history=new Map();
 const a=nextRound('wort',1,{storage,history,rng:()=>0});
 const b=nextRound('wort',1,{storage,history,rng:()=>0});
 assert.notEqual(startSignature(a),startSignature(b));
});
