import test from 'node:test';
import assert from 'node:assert/strict';
import {basisCards,basisById,areas,correct,recommend,summary} from '../public/basis.mjs';
test('320 stable cards, 160 per subject, five per stage and area',()=>{
 assert.equal(basisCards.length,320);assert.equal(basisById.size,320);
 for(const subject of ['de','math'])assert.equal(basisCards.filter(c=>c.subject===subject).length,160);
 for(const a of areas)for(let l=1;l<=4;l++)assert.equal(basisCards.filter(c=>c.area===a.id&&c.level===l).length,5);
 for(const c of basisCards){assert.ok(c.q&&c.a&&c.h&&c.example);assert.ok(correct(c,c.a));assert.ok(!correct(c,'__falsch__'));if(c.options.length)assert.ok(c.options.includes(c.a));}
});
test('recommendations prioritize assignments, mistakes, and unlock advanced stages',()=>{
 const c=basisCards.find(c=>c.subject==='math'&&c.level===4);
 assert.equal(recommend('math',{},[c.id])[0].id,c.id);
 assert.ok(recommend('math',{}).every(c=>c.level===1));
 const p={[c.id]:{done:true,correct:false}};assert.equal(recommend('math',p)[0].id,c.id);
 assert.deepEqual(summary(p,'math'),{done:1,correct:0,total:160});
});
