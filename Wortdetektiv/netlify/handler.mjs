import {basisById} from '../public/basis.mjs';
import {gameKeys} from '../public/games.mjs';
import catalog from './catalog.mjs';
const byId=new Map(catalog.map(t=>[t.id,t]));
import {randomBytes,randomInt,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
export const createHandler=(db,adminPassword)=>async (req,context={})=>{
return handle(req,context,db,adminPassword);
};
const digest=s=>createHash('sha256').update(s).digest('hex');
const hash=s=>{let salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(s,salt,32).toString('hex')};
const verify=(s,h)=>{try{let [salt,v]=h.split(':');return timingSafeEqual(Buffer.from(v,'hex'),scryptSync(s,salt,32))}catch{return false}};
const out=(status,data,cookie)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store',...(cookie?{'Set-Cookie':cookie}:{})}});
const cookie=(token,max=28800)=>'wd_session='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+max;
const validAlias=a=>typeof a==='string'&&/^[\p{L}\p{N} _-]{2,40}$/u.test(a);
const validTask=t=>t&&['gross','nomen','copy','read','master','laut','mat-add','mat-mental','mat-steps','mat-flat','mat-solid','mat-combo','mat-data','mat-mission'].includes(t.world)&&Number.isInteger(t.level)&&t.level>=1&&t.level<=99&&['text','open','copy'].includes(t.type)&&['q','a','s','h'].every(k=>typeof t[k]==='string'&&t[k].length<=5000)&&t.q.trim()&&t.a.trim()&&t.h.trim();
async function handle(req,context,db,adminPassword){
if(req.method!=='POST')return out(405,{error:'Nur POST'});
if(!db||!adminPassword||adminPassword.length<14)return out(503,{error:'Server noch nicht eingerichtet. Nutze die Demo.'});
if(req.headers.get('origin')!==new URL(req.url).origin)return out(403,{error:'Anfrage nicht erlaubt'});
let client;
try{
let raw=await req.text();if(raw.length>1000000)return out(413,{error:'Zu groß'});let b;try{b=JSON.parse(raw)}catch{return out(400,{error:'Ungültige Anfrage'})}if(!b||typeof b!=='object'||Array.isArray(b))return out(400,{error:'Ungültige Anfrage'});client=await db.connect();await client.query("BEGIN");let q=(s,p=[])=>client.query(s,p);
const result=await (async()=>{
let token=req.headers.get('cookie')?.match(/(?:^|; )wd_session=([a-f0-9]{64})(?:;|$)/)?.[1],session=token?(await q('SELECT * FROM public.wd_sessions WHERE token=$1 AND expires>now()',[digest(token)])).rows[0]:null;
if(b.action!=='login'&&session&&!session.admin){
const a=(await q('SELECT * FROM public.wd_accounts WHERE alias=$1 FOR UPDATE',[session.alias])).rows[0];
if(!a||a.archived)session=null;
else session=(await q('SELECT * FROM public.wd_sessions WHERE token=$1 AND expires>now()',[digest(token)])).rows[0];
}
const getAssignments=async alias=>(await q('SELECT task FROM public.wd_assignments WHERE alias=$1',[alias])).rows.map(x=>x.task);
const getCustom=async()=>(await q('SELECT task FROM public.wd_tasks ORDER BY id')).rows.map(x=>x.task);
if(b.action==='login'){
if(!validAlias(b.alias)||typeof b.pin!=='string'||b.pin.length>200)return out(400,{error:'Ungültige Anmeldung'});
b.alias=b.alias.trim();if(!validAlias(b.alias))return out(400,{error:'Ungültige Anmeldung'});let admin=b.alias.toLowerCase()==='lehrkraft',a=admin?null:(await q('SELECT * FROM public.wd_accounts WHERE alias=$1 FOR UPDATE',[b.alias])).rows[0];let key=digest('alias|'+b.alias.toLowerCase()),ipkey=digest('ip|'+(context.ip||'unknown'));
const limit=async key=>(await q("INSERT INTO public.wd_limits VALUES($1,1,now()+interval '15 minutes') ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN wd_limits.until_at<now() THEN 1 ELSE wd_limits.attempts+1 END,until_at=CASE WHEN wd_limits.until_at<now() THEN now()+interval '15 minutes' ELSE wd_limits.until_at END RETURNING attempts",[key])).rows[0];
let lim=await limit(key),iplim=await limit(ipkey);if(lim.attempts>5||iplim.attempts>80)return out(429,{error:'Bitte 15 Minuten warten'});
if(a?.archived)return out(401,{error:'Alias oder PIN falsch'});
if(!admin&&a?.locked_until&&new Date(a.locked_until)>new Date())return out(429,{error:'Bitte 15 Minuten warten'});
let ok=admin?timingSafeEqual(Buffer.from(digest(b.pin)),Buffer.from(digest(adminPassword))):a&&verify(b.pin,a.hash);
if(!ok){if(a)await q("UPDATE public.wd_accounts SET failures=CASE WHEN locked_until<now() THEN 1 ELSE failures+1 END,locked_until=CASE WHEN locked_until<now() THEN NULL WHEN failures>=4 THEN now()+interval '15 minutes' ELSE locked_until END WHERE alias=$1",[b.alias]);return out(401,{error:'Alias oder PIN falsch'})}
if(token)await q('DELETE FROM public.wd_sessions WHERE token=$1',[digest(token)]);if(a)await q('UPDATE public.wd_accounts SET failures=0,locked_until=NULL WHERE alias=$1',[b.alias]);await q('DELETE FROM public.wd_limits WHERE key=$1',[key]);let t=randomBytes(32).toString('hex');await q("INSERT INTO public.wd_sessions VALUES($1,$2,$3,now()+interval '8 hours')",[digest(t),b.alias,admin]);let progress=Object.fromEntries((await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[b.alias])).rows.map(x=>[x.task,x.item]));return out(200,{user:{alias:b.alias,admin},progress,custom:await getCustom(),assignments:admin?[]:await getAssignments(b.alias)},cookie(t))
}
if(!session)return out(401,{error:'Bitte anmelden'});
if(b.action==='session'){let progress=session.admin?{}:Object.fromEntries((await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[session.alias])).rows.map(x=>[x.task,x.item]));return out(200,{user:{alias:session.alias,admin:session.admin},progress,custom:await getCustom(),assignments:session.admin?[]:await getAssignments(session.alias)})}
if(b.action==='logout'){await q('DELETE FROM public.wd_sessions WHERE token=$1',[digest(token)]);return out(200,{},cookie('',0))}
if(b.action==='save'&&!session.admin){
let t=basisById.has(b.id)||gameKeys.has(b.id)||byId.get(b.id)||(await getCustom()).find(t=>t.id===b.id);
if(!t||!b.item||b.item.done!==true||![true,false,null].includes(b.item.correct)||!Number.isInteger(b.item.hints)||b.item.hints<0||b.item.hints>100)return out(400,{error:'Ungültiger Spielstand'});
let old=(await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[session.alias])).rows.find(x=>x.task===b.id)?.item||{};
let streak=b.item.correct===true?(old.streak||0)+1:0;
let item={done:true,correct:b.item.correct,hints:b.item.hints,streak,attempts:(old.attempts||0)+1,due:new Date(Date.now()+([1,3,7,14,30][Math.min(4,Math.max(0,streak-1))])*86400000).toISOString()};
if(gameKeys.has(b.id))item.badge=old.badge===true||item.correct===true;
await q('INSERT INTO public.wd_progress VALUES($1,$2,$3) ON CONFLICT(alias,task) DO UPDATE SET item=excluded.item',[session.alias,b.id,item]);return out(200,{item})}
if(!session.admin)return out(403,{error:'Nur Lehrkraft'});
if(b.action==='manageStudents'){
const {operation,aliases,confirmation}=b;
if(!['archive','restore','delete'].includes(operation)||!Array.isArray(aliases)||aliases.length<1||aliases.length>60||!aliases.every(a=>validAlias(a)&&a===a.trim()&&a.toLowerCase()!=='lehrkraft'))return out(400,{error:'Ungültige Auswahl (maximal 60)'});
if(confirmation!==({archive:'ARCHIVIEREN',restore:'REAKTIVIEREN',delete:'LÖSCHEN'}[operation]))return out(400,{error:'Bestätigung fehlt'});
const selected=[...new Set(aliases)].sort();
for(const alias of selected){
const account=(await q('SELECT * FROM public.wd_accounts WHERE alias=$1 FOR UPDATE',[alias])).rows[0];
if(!account)return out(404,{error:'Alias nicht gefunden: '+alias});
if(operation==='delete'&&!account.archived)return out(409,{error:'Bitte zuerst alle ausgewählten Konten archivieren.'});
}
for(const alias of selected){
if(operation==='delete'){
await q('DELETE FROM public.wd_assignments WHERE alias=$1',[alias]);
await q('DELETE FROM public.wd_progress WHERE alias=$1',[alias]);
await q('DELETE FROM public.wd_sessions WHERE alias=$1 AND admin=false',[alias]);
await q('DELETE FROM public.wd_accounts WHERE alias=$1',[alias]);
await q("DELETE FROM public.wd_limits WHERE key=$1 AND NOT EXISTS (SELECT 1 FROM public.wd_accounts WHERE lower(alias)=lower($2))",[digest('alias|'+alias.toLowerCase()),alias]);
}else{
await q('UPDATE public.wd_accounts SET archived=$2 WHERE alias=$1',[alias,operation==='archive']);
await q('DELETE FROM public.wd_sessions WHERE alias=$1 AND admin=false',[alias]);
}
}
return out(200,{changed:selected.length});
}
if(b.action==='bulk'){
if(!Array.isArray(b.aliases)||b.aliases.length<1||b.aliases.length>60||!b.aliases.every(a=>validAlias(a)&&a===a.trim()&&a.toLowerCase()!=='lehrkraft'))return out(400,{error:'Ungültige Alias-Liste (maximal 60)'});
let aliases=[...new Set(b.aliases)],created=[],existing=[];
for(let alias of aliases){let pin=String(randomInt(0,10000)).padStart(4,'0');let r=await q('INSERT INTO public.wd_accounts(alias,hash) VALUES($1,$2) ON CONFLICT(alias) DO NOTHING RETURNING alias',[alias,hash(pin)]);if(r.rowCount)created.push({alias,pin});else existing.push(alias)}
return out(200,{created,existing})
}
if(b.action==='resetpin'){
if(!validAlias(b.alias)||b.alias.toLowerCase()==='lehrkraft')return out(400,{error:'Ungültiger Alias'});
let pin=String(randomInt(0,10000)).padStart(4,'0');let r=await q('UPDATE public.wd_accounts SET hash=$2,failures=0,locked_until=NULL WHERE alias=$1 RETURNING alias',[b.alias,hash(pin)]);if(!r.rowCount)return out(404,{error:'Alias nicht gefunden'});await q('DELETE FROM public.wd_limits WHERE key=$1',[digest('alias|'+b.alias.toLowerCase())]);await q('DELETE FROM public.wd_sessions WHERE alias=$1 AND admin=false',[b.alias]);return out(200,{alias:b.alias,pin})
}
if(b.action==='account'){if(!validAlias(b.alias)||b.alias.toLowerCase()==='lehrkraft'||!/^\d{4}$/.test(b.pin))return out(400,{error:'Ungültiger Alias oder PIN'});let r=await q('INSERT INTO public.wd_accounts(alias,hash) VALUES($1,$2) ON CONFLICT(alias) DO NOTHING RETURNING alias',[b.alias,hash(b.pin)]);return r.rowCount?out(200,{}):out(409,{error:'Alias existiert bereits. Nutze PIN zurücksetzen.'})}
if(b.action==='diagnostics'){let role=(await q('SELECT current_user AS role')).rows[0]?.role;let tables=(await q("SELECT tablename,has_table_privilege(current_user,format('%I.%I',schemaname,tablename),'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') AS access FROM pg_tables WHERE schemaname='public'")).rows;return out(200,{restrictedRole:role==='wortdetektive_app',otherTableAccess:tables.some(t=>!t.tablename.startsWith('wd_')&&t.access),wordTables:tables.filter(t=>t.tablename.startsWith('wd_')&&t.access).length})}
if(b.action==='assign'){if(!validAlias(b.alias)||!(basisById.has(b.id)||byId.has(b.id)||(await getCustom()).some(t=>t.id===b.id)))return out(400,{error:'Ungültiger Auftrag'});if(!(await q('SELECT * FROM public.wd_accounts WHERE alias=$1 AND archived=false FOR UPDATE',[b.alias])).rows.length)return out(404,{error:'Alias nicht gefunden'});await q('INSERT INTO public.wd_assignments(alias,task) VALUES($1,$2) ON CONFLICT DO NOTHING',[b.alias,b.id]);return out(200,{})}
if(b.action==='list'){let accounts=(await q("SELECT a.alias,a.archived,count(p.task)::int AS done,count(*) FILTER(WHERE p.item->>'correct'='true')::int AS correct FROM public.wd_accounts a LEFT JOIN public.wd_progress p ON a.alias=p.alias GROUP BY a.alias,a.archived ORDER BY a.alias")).rows;let custom=await getCustom(), map=new Map([...catalog,...custom].map(t=>[t.id,t]));for(let a of accounts){a.de=0;a.math=0;a.profile={};a.games={};a.basis={};for(let p of (await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[a.alias])).rows){if(basisById.has(p.task)){a.basis[p.task]=p.item;a.done--;if(p.item.correct===true)a.correct--;continue}if(gameKeys.has(p.task)){a.games[p.task]=p.item;a.done--;if(p.item.correct===true)a.correct--;continue}let t=map.get(p.task);if(!t)continue;a[t.world.startsWith('mat-')?'math':'de']++;let x=a.profile[t.world]||={done:0,correct:0};x.done++;if(p.item.correct===true)x.correct++}}return out(200,{accounts,custom})}
if(b.action==='edittask'){if(!/^custom-[a-f0-9]{24}$/.test(b.id)||!validTask(b.task))return out(400,{error:'Ungültige Aufgabe'});let t=b.task;let r=await q('UPDATE public.wd_tasks SET task=$2 WHERE id=$1 RETURNING id',[b.id,{id:b.id,world:t.world,level:t.level,q:t.q,a:t.a,s:t.s,h:t.h,type:t.type}]);return r.rowCount?out(200,{}):out(404,{error:'Aufgabe nicht gefunden'})}
if(b.action==='addtask'||b.action==='import'){let list=b.action==='addtask'?[b.task]:b.tasks;if(!Array.isArray(list)||list.length>200||!list.every(validTask))return out(400,{error:'Ungültige Aufgabendaten'});for(let t of list){let id='custom-'+randomBytes(12).toString('hex');await q('INSERT INTO public.wd_tasks VALUES($1,$2)',[id,{id,world:t.world,level:t.level,q:t.q,a:t.a,s:t.s,h:t.h,type:t.type}])}return out(200,{})}
return out(400,{error:'Unbekannte Aktion'});
})();await client.query('COMMIT');return result;
}catch(e){if(client)try{await client.query('ROLLBACK')}catch{}console.error('API error',e.code||e.name);return out(500,{error:'Serverfehler. Bitte später erneut versuchen.'})}finally{client?.release()}
};

