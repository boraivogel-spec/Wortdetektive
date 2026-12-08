import test from 'node:test';
import assert from 'node:assert/strict';
import {createHandler} from '../netlify/handler.mjs';
const assigned=new Map();
const accounts=new Map(), sessions=new Map(), limits=new Map(), progress=new Map(), tasks=new Map();
const rows=(rows=[])=>({rows,rowCount:rows.length});
let failDelete=false;
const maps=[accounts,sessions,limits,progress,tasks,assigned];
const db={async connect(){
 let snapshot;
 return {release(){},async query(sql,p=[]){
  if(sql==='BEGIN'){snapshot=maps.map(m=>structuredClone(m));return rows()}
  if(sql==='COMMIT')return rows();
  if(sql==='ROLLBACK'){maps.forEach((m,i)=>{m.clear();for(const [k,v] of snapshot[i])m.set(k,v)});return rows()}
  return db.query(sql,p);
 }};
},async query(sql,p=[]){
 const [a,b,c]=p; const s=sql.replaceAll('public.','');
 if(s.startsWith('INSERT INTO wd_limits')){const attempts=(limits.get(a)||0)+1;limits.set(a,attempts);return rows([{attempts}])}
 if(s.startsWith('DELETE FROM wd_limits')){if(!s.includes('NOT EXISTS')||![...accounts.keys()].some(k=>k.toLowerCase()===b.toLowerCase()))limits.delete(a);return rows()}
 if(s.startsWith('SELECT * FROM wd_accounts'))return rows(accounts.has(a)&&(!s.includes('archived=false')||!accounts.get(a).archived)?[accounts.get(a)]:[]);
 if(s.startsWith('INSERT INTO wd_accounts')){if(accounts.has(a))return rows();accounts.set(a,{alias:a,hash:b,failures:0,archived:false});return rows([{alias:a}])}
 if(s.startsWith('UPDATE wd_accounts SET hash')){if(!accounts.has(a))return rows();accounts.set(a,{...accounts.get(a),hash:b,failures:0});return rows([{alias:a}])}
 if(s.startsWith('UPDATE wd_accounts SET archived')){accounts.get(a).archived=b;return rows()}
 if(s.startsWith('DELETE FROM wd_assignments')){assigned.delete(a);return rows()}
 if(s.startsWith('DELETE FROM wd_progress')){if(failDelete)throw Error('Simulated failure');for(const k of progress.keys())if(k.startsWith(a+'|'))progress.delete(k);return rows()}
 if(s.startsWith('DELETE FROM wd_accounts')){accounts.delete(a);return rows()}
 if(s.startsWith('UPDATE wd_accounts SET failures=0')){accounts.get(a).failures=0;return rows()}
 if(s.startsWith('UPDATE wd_accounts SET failures=')){accounts.get(a).failures++;return rows()}
 if(s.startsWith('INSERT INTO wd_sessions')){sessions.set(a,{alias:b,admin:c});return rows()}
 if(s.startsWith('SELECT * FROM wd_sessions'))return rows(sessions.has(a)?[sessions.get(a)]:[]);
 if(s.startsWith('DELETE FROM wd_sessions WHERE token')){sessions.delete(a);return rows()}
 if(s.startsWith('DELETE FROM wd_sessions WHERE alias')){for(const [k,v] of sessions)if(v.alias===a&&(!s.includes('admin=false')||!v.admin))sessions.delete(k);return rows()}
 if(s.startsWith('SELECT task FROM wd_assignments'))return rows((assigned.get(a)||[]).map(task=>({task})));
 if(s.startsWith('INSERT INTO wd_assignments')){assigned.set(a,[...(assigned.get(a)||[]),b]);return rows()}
 if(s.startsWith('SELECT task,item FROM wd_progress'))return rows([...progress].filter(([k])=>k.startsWith(a+'|')).map(([k,item])=>({task:k.split('|')[1],item})))
 if(s.startsWith('INSERT INTO wd_progress')){progress.set(a+'|'+b,c);return rows()}
 if(s.startsWith('SELECT task FROM wd_tasks'))return rows([...tasks.values()].map(task=>({task})));
 if(s.startsWith('INSERT INTO wd_tasks')){tasks.set(a,b);return rows()}
 if(s.startsWith('UPDATE wd_tasks')){if(!tasks.has(a))return rows();tasks.set(a,b);return rows([{id:a}])}
 if(s.startsWith('SELECT a.alias'))return rows([...accounts.values()].map(x=>({alias:x.alias,archived:x.archived,done:[...progress.keys()].filter(k=>k.startsWith(x.alias+"|")).length,correct:[...progress].filter(([k,v])=>k.startsWith(x.alias+"|")&&v.correct===true).length})));
 throw Error('Unexpected SQL '+s)
}};
const handler=createHandler(db,'Test-Only-Password-123456');
async function call(action,b={},cookie='',origin='https://example.test',ip='127.0.0.1'){
 const r=await handler(new Request('https://example.test/.netlify/functions/api',{method:'POST',headers:{origin,cookie,'Content-Type':'application/json'},body:JSON.stringify({action,...b})}),{ip});
 return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0],header:r.headers.get('set-cookie')}
}
test('authenticated workflows with simulated database',async()=>{
 assert.equal((await call('list')).status,401);
 assert.equal((await call('login',{alias:'Lehrkraft',pin:'wrong'},'','https://evil.test')).status,403);
 const admin=await call('login',{alias:'Lehrkraft',pin:'Test-Only-Password-123456'});
 assert.equal(admin.status,200);assert.match(admin.header,/HttpOnly; Secure; SameSite=Strict/);
 let bulk=await call('bulk',{aliases:['Silberfuchs','Leseluchs','Silberfuchs']},admin.cookie);
 assert.equal(bulk.status,200);assert.equal(bulk.data.created.length,2);
 let pin=bulk.data.created[0].pin;assert.match(pin,/^\d{4}$/);assert.notEqual(accounts.get('Silberfuchs').hash,pin);
 assert.equal((await call('bulk',{aliases:['Silberfuchs']},admin.cookie)).data.existing[0],'Silberfuchs');
 const child=await call('login',{alias:'Silberfuchs',pin});assert.equal(child.status,200);
 assert.equal((await call('list',{},child.cookie)).status,403);
 assert.equal((await call('bulk',{aliases:['Hack']},child.cookie)).status,403);
 assert.equal((await call('save',{id:'gross-1-1',item:{done:true,correct:true,hints:0},alias:'Leseluchs'},child.cookie)).status,200);
 assert.equal((await call('assign',{alias:'Silberfuchs',id:'mat-add-1'},child.cookie)).status,403);
 assert.equal((await call('assign',{alias:'Silberfuchs',id:'mat-add-1'},admin.cookie)).status,200);
 assert.equal((await call('save',{id:'mat-add-1',item:{done:true,correct:true,hints:0}},child.cookie)).status,200);
 assert.equal((await call('save',{id:'train-laut-1',item:{done:true,correct:false,hints:1}},child.cookie)).status,200);
 assert.equal((await call('save',{id:'mat-add-999',item:{done:true,correct:true,hints:0}},child.cookie)).status,400);
 const second=await call('login',{alias:'Silberfuchs',pin},'',undefined,'2.2.2.2');assert.equal(second.data.progress['gross-1-1'].done,true);assert.equal(second.data.progress['mat-add-1'].correct,true);assert.deepEqual(second.data.assignments,['mat-add-1']);
 const other=await call('login',{alias:'Leseluchs',pin:bulk.data.created[1].pin});assert.deepEqual(other.data.progress,{});
 const task={world:'laut',level:4,q:'Test',a:'Test',s:'Test',h:'Test',type:'text'};
 assert.equal((await call('addtask',{task},admin.cookie)).status,200);
 const id=[...tasks.keys()][0];assert.equal((await call('edittask',{id,task:{...task,q:'Neu'}},admin.cookie)).status,200);
 assert.equal((await call('session',{},child.cookie)).data.custom[0].q,'Neu');
 assert.equal((await call('resetpin',{alias:'Silberfuchs'},admin.cookie)).status,200);
 assert.equal((await call('session',{},child.cookie)).status,401);
 assert.equal((await call('session',{},second.cookie)).status,401);
 assert.equal((await call('logout',{},other.cookie)).status,200);
 assert.equal((await call('session',{},other.cookie)).status,401);
 for(let i=0;i<5;i++)assert.equal((await call('login',{alias:'Unbekannt',pin:'0000'},'',undefined,'ip'+i)).status,401);
 assert.equal((await call('login',{alias:'Unbekannt',pin:'0000'},'',undefined,'newip')).status,429);
});

test('protected student lifecycle, deletion and rollback',async()=>{
 const admin=await call('login',{alias:'Lehrkraft',pin:'Test-Only-Password-123456'});
 const bulk=await call('bulk',{aliases:['Testfuchs','Testluchs']},admin.cookie);
 const [{alias,pin},{alias:otherAlias,pin:otherPin}]=bulk.data.created;
 const child=await call('login',{alias,pin}), child2=await call('login',{alias,pin});
 const other=await call('login',{alias:otherAlias,pin:otherPin});
 const manage=(operation,aliases,confirmation,c=admin.cookie)=>call('manageStudents',{operation,aliases,confirmation},c);
 assert.equal((await manage('archive',[alias],'ARCHIVIEREN',child.cookie)).status,403);
 assert.equal((await manage('archive',[alias],'ARCHIVIEREN','')).status,401);
 assert.equal((await manage('archive',[alias,'Lehrkraft'],'ARCHIVIEREN')).status,400);
 assert.equal((await manage('delete',[alias],'LÖSCHEN')).status,409);
 assert.equal((await manage('archive',[alias,'Fehlt'],'ARCHIVIEREN')).status,404);
 assert.equal(accounts.get(alias).archived,false);
 for(const id of ['gross-1-1','mat-add-1'])assert.equal((await call('save',{id,item:{done:true,correct:true,hints:0}},child.cookie)).status,200);
 await call('assign',{alias,id:'mat-add-1'},admin.cookie);
 const originalHash=accounts.get(alias).hash;
 assert.equal((await manage('archive',[alias],'ARCHIVIEREN')).status,200);
 assert.equal((await call('session',{},child.cookie)).status,401);
 assert.equal((await call('save',{id:'gross-1-1',item:{done:true,correct:true,hints:0}},child2.cookie)).status,401);
 assert.equal((await call('login',{alias,pin})).status,401);
 assert.equal((await call('session',{},other.cookie)).status,200);
 assert.equal((await call('list',{},admin.cookie)).data.accounts.find(a=>a.alias===alias).archived,true);
 assert.equal((await manage('restore',[alias],'REAKTIVIEREN')).status,200);
 const restored=await call('login',{alias,pin});
 assert.equal(restored.status,200);assert.equal(accounts.get(alias).hash,originalHash);
 assert.equal(Object.keys(restored.data.progress).length,2);assert.deepEqual(restored.data.assignments,['mat-add-1']);
 assert.equal((await manage('archive',[alias],'ARCHIVIEREN')).status,200);
 assert.equal((await manage('delete',[alias],'wrong')).status,400);
 failDelete=true;assert.equal((await manage('delete',[alias],'LÖSCHEN')).status,500);failDelete=false;
 assert.equal(accounts.has(alias),true);assert.deepEqual(assigned.get(alias),['mat-add-1']);
 assert.equal((await manage('delete',[alias],'LÖSCHEN')).status,200);
 assert.equal(accounts.has(alias),false);assert.equal(assigned.has(alias),false);
 assert.equal([...progress.keys()].some(k=>k.startsWith(alias+'|')),false);
 assert.equal([...sessions.values()].some(v=>v.alias===alias),false);
 assert.equal((await call('session',{},other.cookie)).status,200);
 assert.equal((await call('session',{},admin.cookie)).status,200);
});

test('game progress remains private and separate and is deleted with the account',async()=>{
 const admin=await call('login',{alias:'Lehrkraft',pin:'Test-Only-Password-123456'});
 const bulk=await call('bulk',{aliases:['Spieletest','Spielnachbar']},admin.cookie);
 const [a,b]=bulk.data.created;
 const child=await call('login',a),other=await call('login',b);
 const item={done:true,correct:true,hints:0};
 const id='spiel-wort-4';
 assert.equal((await call('save',{id,item})).status,401);
 assert.equal((await call('save',{id:'spiel-wort-5',item},child.cookie)).status,400);
 assert.equal((await call('save',{id,item,alias:b.alias},child.cookie)).status,200);
 assert.equal((await call('save',{id,item},child.cookie)).data.item.attempts,2);
 assert.equal((await call('session',{},child.cookie)).data.progress[id].attempts,2);
 assert.equal((await call('session',{},other.cookie)).data.progress[id],undefined);
 assert.equal((await call('list',{},admin.cookie)).data.accounts.find(x=>x.alias===a.alias).games[id].correct,true);
 assert.equal((await call('manageStudents',{operation:'archive',aliases:[a.alias],confirmation:'ARCHIVIEREN'},admin.cookie)).status,200);
 assert.equal((await call('save',{id,item},child.cookie)).status,401);
 assert.equal((await call('manageStudents',{operation:'delete',aliases:[a.alias],confirmation:'LÖSCHEN'},admin.cookie)).status,200);
 assert.equal(progress.has(a.alias+'|'+id),false);
});

test('basis cards: assignment, access isolation, separate progress and deletion',async()=>{
 const admin=await call('login',{alias:'Lehrkraft',pin:'Test-Only-Password-123456'});
 const bulk=await call('bulk',{aliases:['Basistest','Basisnachbar']},admin.cookie);
 const [a,b]=bulk.data.created;
 const child=await call('login',a),other=await call('login',b);
 const id='basis-math-plus-1-1',item={done:true,correct:true,hints:1};
 assert.equal((await call('assign',{alias:a.alias,id},child.cookie)).status,403);
 assert.equal((await call('assign',{alias:a.alias,id},admin.cookie)).status,200);
 assert.ok((await call('session',{},child.cookie)).data.assignments.includes(id));
 assert.equal((await call('save',{id,item},child.cookie)).status,200);
 assert.equal((await call('save',{id:'basis-math-plus-5-1',item},child.cookie)).status,400);
 assert.equal((await call('session',{},other.cookie)).data.progress[id],undefined);
 const profile=(await call('list',{},admin.cookie)).data.accounts.find(x=>x.alias===a.alias);
 assert.equal(profile.basis[id].correct,true);assert.equal(profile.done,0);
 assert.equal((await call('manageStudents',{operation:'archive',aliases:[a.alias],confirmation:'ARCHIVIEREN'},admin.cookie)).status,200);
 assert.equal((await call('save',{id,item},child.cookie)).status,401);
 assert.equal((await call('manageStudents',{operation:'delete',aliases:[a.alias],confirmation:'LÖSCHEN'},admin.cookie)).status,200);
 assert.equal(progress.has(a.alias+'|'+id),false);
});
