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
const validTask=t=>t&&['gross','nomen','copy','read','master','laut'].includes(t.world)&&Number.isInteger(t.level)&&t.level>=1&&t.level<=99&&['text','open','copy'].includes(t.type)&&['q','a','s','h'].every(k=>typeof t[k]==='string'&&t[k].length<=5000)&&t.q.trim()&&t.a.trim()&&t.h.trim();
const taskFields=t=>({world:t.world,level:t.level,q:t.q,a:t.a,s:t.s,h:t.h,type:t.type});
const taskKey=t=>JSON.stringify(Object.values(taskFields(t)).map(v=>typeof v==='string'?v.trim():v));
async function transaction(db,fn){
 const client=await db.connect();
 try{await client.query('BEGIN');const result=await fn((s,p=[])=>client.query(s,p));await client.query('COMMIT');return result}
 catch(e){await client.query('ROLLBACK');throw e}
 finally{client.release()}
}
async function handle(req,context,db,adminPassword){
if(req.method!=='POST')return out(405,{error:'Nur POST'});
if(!db||!adminPassword||adminPassword.length<14)return out(503,{error:'Server noch nicht eingerichtet. Nutze die Demo.'});
if(req.headers.get('origin')!==new URL(req.url).origin)return out(403,{error:'Anfrage nicht erlaubt'});
try{
let raw=await req.text();if(raw.length>1000000)return out(413,{error:'Zu groß'});let b;try{b=JSON.parse(raw)}catch{return out(400,{error:'Ungültige Anfrage'})}if(!b||typeof b!=='object'||Array.isArray(b))return out(400,{error:'Ungültige Anfrage'});let q=(s,p=[])=>db.query(s,p);
let token=req.headers.get('cookie')?.match(/(?:^|; )wd_session=([a-f0-9]{64})(?:;|$)/)?.[1],session=token?(await q('SELECT * FROM public.wd_sessions WHERE token=$1 AND expires>now() AND (admin OR EXISTS (SELECT 1 FROM public.wd_accounts a WHERE a.alias=wd_sessions.alias))',[digest(token)])).rows[0]:null;
const getCustom=async()=>(await q('SELECT task FROM public.wd_tasks ORDER BY id')).rows.map(x=>x.task);
if(b.action==='login'){
if(!validAlias(b.alias)||typeof b.pin!=='string'||b.pin.length>200)return out(400,{error:'Ungültige Anmeldung'});
b.alias=b.alias.trim();if(!validAlias(b.alias))return out(400,{error:'Ungültige Anmeldung'});return await transaction(db,async q=>{let key=digest('alias|'+b.alias.toLowerCase()),ipkey=digest('ip|'+(context.ip||'unknown'));
const limit=async key=>(await q("INSERT INTO public.wd_limits VALUES($1,1,now()+interval '15 minutes') ON CONFLICT(key) DO UPDATE SET attempts=CASE WHEN wd_limits.until_at<now() THEN 1 ELSE wd_limits.attempts+1 END,until_at=CASE WHEN wd_limits.until_at<now() THEN now()+interval '15 minutes' ELSE wd_limits.until_at END RETURNING attempts",[key])).rows[0];
let lim=await limit(key),iplim=await limit(ipkey);if(lim.attempts>5||iplim.attempts>80)return out(429,{error:'Bitte 15 Minuten warten'});
let admin=b.alias.toLowerCase()==='lehrkraft',a=admin?null:(await q('SELECT * FROM public.wd_accounts WHERE alias=$1 FOR UPDATE',[b.alias])).rows[0];
if(!admin&&a?.locked_until&&new Date(a.locked_until)>new Date())return out(429,{error:'Bitte 15 Minuten warten'});
let ok=admin?timingSafeEqual(Buffer.from(digest(b.pin)),Buffer.from(digest(adminPassword))):a&&verify(b.pin,a.hash);
if(!ok){if(a)await q("UPDATE public.wd_accounts SET failures=CASE WHEN locked_until<now() THEN 1 ELSE failures+1 END,locked_until=CASE WHEN locked_until<now() THEN NULL WHEN failures>=4 THEN now()+interval '15 minutes' ELSE locked_until END WHERE alias=$1",[b.alias]);return out(401,{error:'Alias oder PIN falsch'})}
if(token)await q('DELETE FROM public.wd_sessions WHERE token=$1',[digest(token)]);if(a)await q('UPDATE public.wd_accounts SET failures=0,locked_until=NULL WHERE alias=$1',[b.alias]);await q('DELETE FROM public.wd_limits WHERE key=$1',[key]);let t=randomBytes(32).toString('hex');await q("INSERT INTO public.wd_sessions VALUES($1,$2,$3,now()+interval '8 hours')",[digest(t),b.alias,admin]);let progress=Object.fromEntries((await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[b.alias])).rows.map(x=>[x.task,x.item]));return out(200,{user:{alias:b.alias,admin},progress,custom:(await q('SELECT task FROM public.wd_tasks ORDER BY id')).rows.map(x=>x.task)},cookie(t))
});
}
if(!session)return out(401,{error:'Bitte anmelden'});
if(b.action==='session'){let progress=session.admin?{}:Object.fromEntries((await q('SELECT task,item FROM public.wd_progress WHERE alias=$1',[session.alias])).rows.map(x=>[x.task,x.item]));return out(200,{user:{alias:session.alias,admin:session.admin},progress,custom:await getCustom()})}
if(b.action==='logout'){await q('DELETE FROM public.wd_sessions WHERE token=$1',[digest(token)]);return out(200,{},cookie('',0))}
if(b.action==='save'&&!session.admin){if(typeof b.id!=='string'||!(/^(gross|nomen|copy|read|laut)-[1-3]-(?:[1-9]|10)$/.test(b.id)||/^master-[1-3]-[1-5]$/.test(b.id)||(/^custom-[a-f0-9]{24}$/.test(b.id)&&(await getCustom()).some(t=>t.id===b.id)))||!b.item||b.item.done!==true||![true,false,null].includes(b.item.correct)||!Number.isInteger(b.item.hints)||b.item.hints<0||b.item.hints>100)return out(400,{error:'Ungültiger Spielstand'});const save=async q=>{await q('INSERT INTO public.wd_progress VALUES($1,$2,$3) ON CONFLICT(alias,task) DO UPDATE SET item=excluded.item',[session.alias,b.id,{done:true,correct:b.item.correct,hints:b.item.hints}]);return out(200,{})};if(b.id.startsWith('custom-'))return await transaction(db,async q=>{await q('LOCK TABLE public.wd_tasks IN SHARE MODE');if(!(await q('SELECT id FROM public.wd_tasks WHERE id=$1',[b.id])).rowCount)return out(400,{error:'Aufgabe nicht mehr verfügbar'});return save(q)});return save(q)}
if(!session.admin)return out(403,{error:'Nur Lehrkraft'});
if(b.action==='bulk'){
if(!Array.isArray(b.aliases)||b.aliases.length<1||b.aliases.length>60||!b.aliases.every(a=>validAlias(a)&&a===a.trim()&&a.toLowerCase()!=='lehrkraft'))return out(400,{error:'Ungültige Alias-Liste (maximal 60)'});
let aliases=[...new Set(b.aliases)],created=[],existing=[];
for(let alias of aliases){let pin=String(randomInt(0,10000)).padStart(4,'0');let r=await q('INSERT INTO public.wd_accounts(alias,hash) VALUES($1,$2) ON CONFLICT(alias) DO NOTHING RETURNING alias',[alias,hash(pin)]);if(r.rowCount)created.push({alias,pin});else existing.push(alias)}
return out(200,{created,existing})
}
if(b.action==='resetpin'){
if(!validAlias(b.alias))return out(400,{error:'Ungültiger Alias'});
let pin=String(randomInt(0,10000)).padStart(4,'0');let r=await q('UPDATE public.wd_accounts SET hash=$2,failures=0,locked_until=NULL WHERE alias=$1 RETURNING alias',[b.alias,hash(pin)]);if(!r.rowCount)return out(404,{error:'Alias nicht gefunden'});await q('DELETE FROM public.wd_limits WHERE key=$1',[digest('alias|'+b.alias.toLowerCase())]);await q('DELETE FROM public.wd_sessions WHERE alias=$1',[b.alias]);return out(200,{alias:b.alias,pin})
}
if(b.action==='account'){if(!validAlias(b.alias)||b.alias.toLowerCase()==='lehrkraft'||!/^\d{4}$/.test(b.pin))return out(400,{error:'Ungültiger Alias oder PIN'});let r=await q('INSERT INTO public.wd_accounts(alias,hash) VALUES($1,$2) ON CONFLICT(alias) DO NOTHING RETURNING alias',[b.alias,hash(b.pin)]);return r.rowCount?out(200,{}):out(409,{error:'Alias existiert bereits. Nutze PIN zurücksetzen.'})}
if(b.action==='diagnostics'){let role=(await q('SELECT current_user AS role')).rows[0]?.role;let tables=(await q("SELECT tablename,has_table_privilege(current_user,format('%I.%I',schemaname,tablename),'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER') AS access FROM pg_tables WHERE schemaname='public'")).rows;return out(200,{restrictedRole:role==='wortdetektive_app',otherTableAccess:tables.some(t=>!t.tablename.startsWith('wd_')&&t.access),wordTables:tables.filter(t=>t.tablename.startsWith('wd_')&&t.access).length})}
if(b.action==='list'){let accounts=(await q("SELECT a.alias,count(p.task)::int AS done,count(*) FILTER(WHERE p.item->>'correct'='true')::int AS correct FROM public.wd_accounts a LEFT JOIN public.wd_progress p ON a.alias=p.alias GROUP BY a.alias ORDER BY a.alias")).rows;return out(200,{accounts,custom:await getCustom()})}
if(b.action==='deleteaccount'){
 if(!validAlias(b.alias)||b.alias.toLowerCase()==='lehrkraft')return out(400,{error:'Ungültiger Alias'});
 return await transaction(db,async q=>{
  await q('DELETE FROM public.wd_limits WHERE key=$1',[digest('alias|'+b.alias.toLowerCase())]);
  const r=await q('SELECT alias FROM public.wd_accounts WHERE alias=$1 FOR UPDATE',[b.alias]);
  if(!r.rowCount)return out(404,{error:'Alias nicht gefunden'});
  await q('DELETE FROM public.wd_progress WHERE alias=$1',[b.alias]);
  await q('DELETE FROM public.wd_sessions WHERE alias=$1',[b.alias]);
  await q('DELETE FROM public.wd_accounts WHERE alias=$1',[b.alias]);
  return out(200,{});
 });
}
if(b.action==='deletetask'){
 if(typeof b.id!=='string'||!/^custom-[a-f0-9]{24}$/.test(b.id))return out(400,{error:'Nur eigene Aufgaben können gelöscht werden'});
 return await transaction(db,async q=>{
  await q('LOCK TABLE public.wd_tasks IN SHARE ROW EXCLUSIVE MODE');
  const r=await q('DELETE FROM public.wd_tasks WHERE id=$1 RETURNING id',[b.id]);
  if(!r.rowCount)return out(404,{error:'Aufgabe nicht gefunden'});
  await q('DELETE FROM public.wd_progress WHERE task=$1',[b.id]);
  return out(200,{});
 });
}
if(b.action==='edittask'){
 if(typeof b.id!=='string'||!/^custom-[a-f0-9]{24}$/.test(b.id)||!validTask(b.task))return out(400,{error:'Ungültige Aufgabe'});
 return await transaction(db,async q=>{
  await q('LOCK TABLE public.wd_tasks IN SHARE ROW EXCLUSIVE MODE');
  const existing=(await q('SELECT task FROM public.wd_tasks ORDER BY id')).rows.map(x=>x.task);
  if(existing.some(t=>t.id!==b.id&&taskKey(t)===taskKey(b.task)))return out(409,{error:'Diese Aufgabe existiert bereits.'});
  const r=await q('UPDATE public.wd_tasks SET task=$2 WHERE id=$1 RETURNING id',[b.id,{id:b.id,...taskFields(b.task)}]);
  return r.rowCount?out(200,{}):out(404,{error:'Aufgabe nicht gefunden'});
 });
}
if(b.action==='addtask'||b.action==='import'){
 const list=b.action==='addtask'?[b.task]:b.tasks;
 if(!Array.isArray(list)||list.length>200||!list.every(validTask))return out(400,{error:'Ungültige Aufgabendaten'});
 return await transaction(db,async q=>{
  await q('LOCK TABLE public.wd_tasks IN SHARE ROW EXCLUSIVE MODE');
  const seen=new Set((await q('SELECT task FROM public.wd_tasks ORDER BY id')).rows.map(x=>taskKey(x.task)));
  let added=0,skipped=0;
  for(const t of list){
   const key=taskKey(t);
   if(seen.has(key)){skipped++;continue}
   const id='custom-'+randomBytes(12).toString('hex');
   await q('INSERT INTO public.wd_tasks VALUES($1,$2)',[id,{id,...taskFields(t)}]);
   seen.add(key);added++;
  }
  return out(200,{added,skipped});
 });
}
return out(400,{error:'Unbekannte Aktion'});
}catch(e){console.error('API error',e.code||e.name);return out(500,{error:'Serverfehler. Bitte später erneut versuchen.'})}
};

