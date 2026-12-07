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
