export const stages=['Verstehen','Gemeinsam lösen','Selbstständig üben','Sicherheit gewinnen'];
export const areas=[
 ['laut','de','Lautdetektive','🔊','laut'],['silben','de','Silbendetektive','👏','laut'],['wort','de','Wortdetektive','🔤','gross'],['recht','de','Rechtschreibdetektive','✏️','laut'],['satz','de','Satzdetektive','📝','gross'],['lesen','de','Lesedetektive','📖','read'],['copy','de','Abschreibprofis','📋','copy'],['gram','de','Grammatikdetektive','🔍','nomen'],
 ['zahl','math','Zahlendetektive','🔢','mat-add'],['zer','math','Zahlenfreunde','🧩','mat-add'],['stelle','math','Stellenwertprofis','🧮','mat-steps'],['plus','math','Plusdetektive','➕','mat-add'],['minus','math','Minusdetektive','➖','mat-add'],['strategie','math','Rechenstrategien','💡','mat-mental'],['form','math','Formendetektive','🔷','mat-flat'],['sach','math','Sachaufgabendetektive','🎒','mat-mission']
].map(([id,subject,name,icon,world])=>({id,subject,name,icon,world}));
const words=[
 ['Maus','M','Maus'],['Sonne','S','Son–ne'],['Fisch','F','Fisch'],['Hase','H','Ha–se'],['Ball','B','Ball'],
 ['Lampe','L','Lam–pe'],['Nase','N','Na–se'],['Rose','R','Ro–se'],['Tasse','T','Tas–se'],['Wolke','W','Wol–ke'],
 ['Schule','Sch','Schu–le'],['Quark','Qu','Quark'],['Vogel','V','Vo–gel'],['Buch','B','Buch'],['Zebra','Z','Ze–bra'],
 ['Tomate','T','To–ma–te'],['Melone','M','Me–lo–ne'],['Rakete','R','Ra–ke–te'],['Banane','B','Ba–na–ne'],['Elefant','E','E–le–fant']];
const spelling=[
 ['__af','Schaf','Sch'],['Bu__','Buch','ch'],['Ta__i','Taxi','x'],['__ark','Quark','Qu'],['M__se','Mäuse','äu'],
 ['__ere','Schere','Sch'],['Mil__','Milch','ch'],['Bo__','Box','x'],['__elle','Quelle','Qu'],['H__ser','Häuser','äu'],
 ['__irm','Schirm','Sch'],['Kir__e','Kirche','ch'],['He__e','Hexe','x'],['__adrat','Quadrat','Qu'],['B__me','Bäume','äu'],
 ['__necke','Schnecke','Sch'],['Tei__','Teich','ch'],['Mi__er','Mixer','x'],['__alle','Qualle','Qu'],['Z__ne','Zäune','äu']];
const sentences=[
 ['Mia liest.','Mia','liest'],['Tom malt.','Tom','malt'],['Lina rennt.','Lina','rennt'],['Leo lacht.','Leo','lacht'],['Nina singt.','Nina','singt'],
 ['Der Hund bellt.','Der Hund','bellt'],['Die Katze schläft.','Die Katze','schläft'],['Das Kind spielt.','Das Kind','spielt'],['Der Vogel fliegt.','Der Vogel','fliegt'],['Die Maus frisst.','Die Maus','frisst'],
 ['Mia liest ein Buch.','Mia','liest'],['Tom malt ein Haus.','Tom','malt'],['Lina trägt einen Hut.','Lina','trägt'],['Leo findet einen Stein.','Leo','findet'],['Nina pflückt Blumen.','Nina','pflückt'],
 ['Am Morgen liest Mia.','Mia','liest'],['Im Garten spielt Tom.','Tom','spielt'],['Heute malt Lina.','Lina','malt'],['Am Bach sitzt Leo.','Leo','sitzt'],['Nach der Schule singt Nina.','Nina','singt']];
const stories=[
 ['Mia hat einen Ball.','Was hat Mia?','Ball'],['Tom sieht einen Hund.','Was sieht Tom?','Hund'],['Lina isst einen Apfel.','Was isst Lina?','Apfel'],['Leo trägt einen Hut.','Was trägt Leo?','Hut'],['Nina liest ein Buch.','Was liest Nina?','Buch'],
 ['Mia geht zum Bach. Dort sieht sie Enten.','Wo ist Mia?','Bach'],['Tom sitzt im Garten. Er malt.','Wo sitzt Tom?','Garten'],['Lina sucht im Zimmer. Sie findet einen Stift.','Was findet Lina?','Stift'],['Leo geht zur Schule. Er trägt einen Ranzen.','Was trägt Leo?','Ranzen'],['Nina ist im Park. Sie sieht einen Baum.','Wo ist Nina?','Park'],
 ['Mia hat einen roten Ball. Tom hat einen blauen.','Welche Farbe hat Mias Ball?','rot'],['Lina legt das Buch auf den Tisch. Dann geht sie hinaus.','Wo liegt das Buch?','Tisch'],['Leo findet zwei Steine. Einen gibt er ab.','Wie viele behält er?','1'],['Nina hört Regen. Sie nimmt einen Schirm.','Was nimmt Nina?','Schirm'],['Tom füttert erst die Katze, dann den Hund.','Wen füttert er zuerst?','Katze'],
 ['Mia will malen. Ihr Stift ist stumpf. Sie holt einen Spitzer.','Was hilft Mia?','Spitzer'],['Tom friert draußen. Er zieht seine Jacke an.','Was zieht Tom an?','Jacke'],['Lina hat Durst. Sie füllt ein Glas mit Wasser.','Was trinkt Lina?','Wasser'],['Leo hört ein Bellen hinter dem Zaun. Dort steht ein Hund.','Welches Tier hört Leo?','Hund'],['Nina hat zwei Bücher. Sie gibt Mia eines.','Wie viele Bücher bleiben bei Nina?','1']];
const grammar=[
 ['Hund','bellen','laut'],['Katze','schlafen','weich'],['Ball','rollen','rund'],['Blume','wachsen','bunt'],['Vogel','fliegen','klein'],
 ['Tisch','stehen','groß'],['Fisch','schwimmen','nass'],['Maus','laufen','leise'],['Sonne','scheinen','hell'],['Schnee','fallen','weiß'],
 ['Apfel','essen','süß'],['Wasser','trinken','kalt'],['Buch','lesen','dick'],['Stift','malen','rot'],['Schuh','gehen','neu'],
 ['Wolke','ziehen','grau'],['Berg','steigen','hoch'],['Bach','fließen','klar'],['Frosch','springen','grün'],['Wind','wehen','stark']];
const shapes=['Kreis','Quadrat','Dreieck','Rechteck','Fünfeck'];
const corners=[0,4,3,4,5];
const cards=[];
for(const area of areas) for(let level=1;level<=4;level++) for(let j=0;j<5;j++){
 const i=(level-1)*5+j,[w,initial,syllables]=words[i];let q,a,h,s='',options=[],visual=null,example='',copy=false;
 const n=[2,7,12,23][level-1]+j, b=j+1;
 switch(area.id){
 case 'laut':q=level===4?'Schreibe den Anfangslaut.': 'Mit welchem Laut beginnt das Wort?';s=w;a=initial;options=[initial,...['M','S','F','H','B','Sch','Qu','V','Z','T','E'].filter(x=>x!==initial).slice(0,2)];h='Sprich das Wort langsam. Höre auf den Anfang.';example='Mond beginnt mit M.';break;
 case 'silben':q='Wie viele Silben hat das Wort?';s=w;a=String(syllables.split('–').length);options=['1','2','3','4'];h='Sprich und klatsche: '+syllables;example='Ha–se: zwei Silben.';break;
 case 'wort':q='Welches Wort ist richtig geschrieben?';s='Lies die Wörter.';a=w;options=[w,w.toLowerCase(),w.slice(0,-1)+'x'];h='Namenwörter beginnen groß.';example='Die Maus: Maus wird großgeschrieben.';break;
 case 'recht':{const [gap,full,part]=spelling[i];q='Setze die fehlenden Buchstaben ein.';s=gap;a=part;options=[part,...['Sch','ch','x','Qu','äu','ck'].filter(x=>x!==part).slice(0,3)];h='Lies das ganze Wort: '+full;example='Sch + uh = Schuh.';break;}
 case 'satz':{const [sentence]=sentences[i];q='Wähle den richtig geschriebenen Satz.';a=sentence;options=[sentence,sentence[0].toLowerCase()+sentence.slice(1),sentence.slice(0,-1)];h='Ein Satz beginnt groß und endet hier mit einem Punkt.';example='Mia lacht.';break;}
 case 'lesen':{[s,q,a]=stories[i];h='Lies den Text noch einmal. Suche die Stelle, die zur Frage passt.';example='Mia hat einen Hut. Was hat sie? Einen Hut.';options=[a,...['Ball','Hund','Buch','Garten','Schirm','1','rot'].filter(x=>x!==a).slice(0,2)];break;}
 case 'copy':s=sentences[i][0];q='Lies, merke dir den Satz und schreibe ihn ab.';a=s;h='Prüfe jedes Wort, den Satzanfang und den Punkt.';example='Lesen – merken – verdecken – schreiben – prüfen.';copy=true;break;
 case 'gram':{const [noun,verb,adj]=grammar[i];s=[noun,verb,adj].join(' · ');const k=level===1?0:level===2?1:level===3?2:j%3;q=['Welches Wort ist ein Nomen?','Welches Wort ist ein Verb?','Welches Wort ist ein Adjektiv?'][k];a=[noun,verb,adj][k];options=[noun,verb,adj];h=['Nomen: Dinge, Tiere und Menschen.','Verben sagen, was jemand tut.','Adjektive sagen, wie etwas ist.'][k];example=['der Tisch','laufen','klein'][k];break;}
 case 'zahl':q=level<3?'Wie viele Punkte siehst du?':'Welche Zahl ist um eins größer?';s=level<3?'Zähle die Punkte.':String(n);a=String(level<3?n:n+1);visual={kind:'dots',n};h=level<3?'Tippe jeden Punkt einmal an.':'Zähle eins weiter.';example='● ● ● sind 3 Punkte.';break;
 case 'zer':{const total=[5,10,20,30][level-1];q='Wie viel fehlt bis '+total+'?';s=b+' + ? = '+total;a=String(total-b);visual={kind:'dots',n:b,total};h='Zähle die freien Felder.';example='3 + 2 = 5.';break;}
 case 'stelle':{const v=10*(level+j)+b;q=level%2?'Wie viele Zehner?':'Wie viele Einer?';s=String(v);a=String(level%2?Math.floor(v/10):v%10);visual={kind:'place',n:v};h='Ein Zehner besteht aus zehn Einern.';example='24 hat 2 Zehner und 4 Einer.';break;}
 case 'plus':q='Rechne zusammen.';s=n+' + '+b+' = ?';a=String(n+b);visual={kind:'dots',n,b};h='Lege zuerst die erste Menge, dann die zweite dazu.';example='3 + 2 = 5.';break;
 case 'minus':q='Wie viel bleibt übrig?';s=n+' − '+b+' = ?';a=String(n-b);visual={kind:'dots',n,remove:b};h='Streiche die weggenommenen Punkte an.';example='5 − 2 = 3.';break;
 case 'strategie':{const v=[2,5,8,12][level-1]+j;if(level<=2){q=level===1?'Verdopple die Zahl.':'Halbiere die Zahl.';s=String(level===1?v:2*v);a=String(level===1?2*v:v);visual={kind:'dots',n:v,b:v};h='Zwei gleich große Mengen gehören zusammen.';example='Doppelt 4 ist 8; die Hälfte von 8 ist 4.';}else{const first=level===3?8:28,second=3+j;q='Rechne über den nächsten Zehner.';s=first+' + '+second+' = ?';a=String(first+second);visual={kind:'dots',n:first,b:second};h='Ergänze zuerst 2 bis '+(first+2)+', dann addiere den Rest.';example='8 + 5 = 8 + 2 + 3 = 13.';}break;}
 case 'form':{const k=level>=3?(j+2)%5:j;q=level===1||level===3?'Wie heißt die Figur?':level===2?'Wie viele Ecken hat die Figur?':'Wie viele gerade Seiten hat die Figur?';s='';a=level%2?shapes[k]:String(corners[k]);visual={kind:'shape',index:k,rotate:level>=3?25:0};options=level%2?shapes:['0','3','4','5'];h='Fahre mit dem Finger am Rand entlang. Beim Kreis gibt es keine geraden Seiten und keine Ecken.';example='Ein Dreieck hat drei Ecken und drei gerade Seiten.';break;}
 case 'sach':{const minus=level%2===0;q='Wie viele Stifte sind es jetzt?';s='Mia hat '+n+' Stifte. '+(minus?'Sie verschenkt '+b+'.':'Sie bekommt '+b+' dazu.');a=String(minus?n-b:n+b);visual={kind:'dots',n,...(minus?{remove:b}:{b})};h=minus?'Verschenken bedeutet wegnehmen.':'Dazubekommen bedeutet zusammenzählen.';example='3 Stifte und 2 dazu ergeben 5.';break;}
 }
 if(level>=3&&!['form','gram'].includes(area.id))options=[];
 if(level>=3&&area.id==='wort'){q='Schreibe das Namenwort richtig ab.';s=w.toLowerCase();}
 if(level>=3&&area.id==='satz'){q='Verbessere den Satzanfang und ergänze den Punkt.';s=a[0].toLowerCase()+a.slice(1,-1);}
 if(!options.length&&!copy&&level<=2&&area.subject==='math')options=[a,String(+a+1),String(Math.max(0,+a-1))];
 options=[...new Set(options)];if(options.length)options=options.slice(j%options.length).concat(options.slice(0,j%options.length));
 cards.push(Object.freeze({id:'basis-'+area.subject+'-'+area.id+'-'+level+'-'+(j+1),area:area.id,subject:area.subject,level,q,a,s,h,options,visual,example,copy}));
}
export const basisCards=Object.freeze(cards);
export const basisById=new Map(cards.map(c=>[c.id,c]));
const norm=s=>String(s).trim().replace(/\s+/g,' ');
export function correct(c,value){return c.area==='lesen'?norm(value).toLowerCase()===c.a.toLowerCase():norm(value)===c.a}
export function recommend(subject,progress={},assignments=[],existing=[]){
 const eligible=cards.filter(c=>c.subject===subject);
 const score=c=>{const p=progress[c.id];let related=existing.filter(t=>t.world===areas.find(a=>a.id===c.area).world&&progress[t.id]?.correct===false).length;return (assignments.includes(c.id)&&p?.correct!==true?1000:0)+(p?.correct===false?200:0)+(p?.due&&Date.parse(p.due)<=Date.now()?100:0)+(!p?40:0)+Math.min(related,10)*3-c.level*5};
 return eligible.filter(c=>{if(assignments.includes(c.id)&&progress[c.id]?.correct!==true)return true;if(progress[c.id])return progress[c.id].correct!==true||Date.parse(progress[c.id].due)<=Date.now();return c.level===1||eligible.filter(x=>x.area===c.area&&x.level===c.level-1&&progress[x.id]?.correct===true).length>=4}).sort((a,b)=>score(b)-score(a)).slice(0,5);
}
export function summary(progress,subject){const rows=cards.filter(c=>!subject||c.subject===subject);return {done:rows.filter(c=>progress[c.id]?.done).length,correct:rows.filter(c=>progress[c.id]?.correct===true).length,total:rows.length}}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function openBasis(root,subject,progress,assignments,existing,save,back){
 let selected=null,queue=[],index=0,hints=0,covered=false,busy=false;
 const put=html=>{root.innerHTML=html;window.scrollTo(0,0)},get=id=>root.querySelector('#'+id);
 const menu=()=>{
  const stats=summary(progress,subject), rec=recommend(subject,progress,assignments,existing);
  const assigned=cards.filter(c=>c.subject===subject&&assignments.includes(c.id)&&progress[c.id]?.correct!==true);
  put('<section class="hero"><div class="tag">🌱 Basiswerkstatt</div><h1>Schritt für Schritt</h1><p>'+stats.correct+' von '+stats.total+' Karten zuletzt richtig gelöst. Du lernst in deinem Tempo.</p></section><section class="card"><button id="basis-rec">Meine empfohlenen Karten</button><button id="basis-assigned" class="secondary">Aufträge ('+assigned.length+')</button></section><div class="grid">'+areas.filter(a=>a.subject===subject).map(a=>'<article class="card"><div class="icon">'+a.icon+'</div><h2>'+a.name+'</h2>'+stages.map((s,i)=>{let group=cards.filter(c=>c.area===a.id&&c.level===i+1);return '<button class="secondary" data-area="'+a.id+'" data-level="'+(i+1)+'">'+s+' · '+group.filter(c=>progress[c.id]?.correct===true).length+'/5</button>'}).join('')+'</article>').join('')+'</div><button id="basis-back" class="secondary">Zurück zum Detektivbüro</button>');
  get('basis-back').onclick=back;get('basis-rec').onclick=()=>launch(rec);get('basis-assigned').disabled=!assigned.length;get('basis-assigned').onclick=()=>launch(assigned);
  root.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>launch(cards.filter(c=>c.area===b.dataset.area&&c.level===+b.dataset.level)));
 };
 function launch(list){if(!list.length)return;queue=list;index=0;render()}
 function diagram(v){
  if(!v)return '';
  if(v.kind==='shape'){const paths=['<circle cx="70" cy="60" r="38"/>','<rect x="35" y="25" width="70" height="70"/>','<polygon points="70,15 120,100 20,100"/>','<rect x="15" y="35" width="110" height="50"/>','<polygon points="70,12 118,46 100,105 40,105 22,46"/>'];return '<svg viewBox="0 0 140 120" width="180" role="img" aria-label="Geometrische Figur" style="max-width:100%" fill="#a6d4c8" stroke="#18545a" stroke-width="3"><g transform="rotate('+v.rotate+' 70 60)">'+paths[v.index]+'</g></svg>';}
  if(v.kind==='place')return '<div style="display:flex;gap:8px;flex-wrap:wrap" aria-label="Zehner und Einer">'+Array.from({length:Math.floor(v.n/10)},()=>'<button type="button" class="secondary basis-dot" aria-pressed="false" style="padding:4px">▥ 10</button>').join('')+Array.from({length:v.n%10},()=>'<button type="button" class="secondary basis-dot" aria-pressed="false">●</button>').join('')+'</div>';
  const total=v.total??(v.n+(v.b||0));
  return '<div style="display:grid;grid-template-columns:repeat(5,minmax(30px,48px));gap:5px" aria-label="Punkte zum Antippen">'+Array.from({length:total},(_,i)=>'<button type="button" class="secondary basis-dot" aria-pressed="false" aria-label="Feld '+(i+1)+'" style="padding:4px;color:'+(i<v.n?'#17688a':'#a04b19')+'">'+(i<v.n||v.b?'●':'○')+'</button>').join('')+'</div>';
 }
 function render(){
  selected=queue[index];hints=0;covered=false;busy=false;const c=selected;
  put('<section class="card"><div class="badge">'+esc(stages[c.level-1])+' · Karte '+(index+1)+' / '+queue.length+'</div><h2>'+esc(c.q)+'</h2><p class="muted">'+(c.copy?'Lies den Text, verdecke ihn und schreibe ihn aus dem Kopf.':c.options.length?'Tippe auf die passende Antwort. Tippe danach auf Prüfen.':'Lies die Frage und schreibe deine Lösung ins Feld. Tippe danach auf Prüfen.')+'</p><p id="basis-story" class="story">'+esc(c.s)+'</p>'+(c.level<=2?'<p class="feedback">Beispiel: '+esc(c.example)+'</p>':'')+'<div id="basis-diagram">'+(c.level<=2||c.area==='form'?diagram(c.visual):'')+'</div>'+(c.copy?'<button id="basis-cover" class="secondary">Text verdecken</button>':'')+'<button id="basis-speak" class="secondary">🔊 Vorlesen</button>'+(c.options.length?'<div class="row" id="basis-options">'+c.options.map((o,i)=>'<button type="button" class="secondary" data-choice="'+i+'" aria-pressed="false">'+esc(o)+'</button>').join('')+'</div>':'<label>Deine Lösung<input id="basis-value" '+(c.subject==='math'&&/^\d+$/.test(c.a)?'inputmode="numeric" style="width:8ch"':'')+' autocomplete="off"></label>')+'<button id="basis-check">Prüfen</button><button id="basis-help" class="secondary">💡 Hilfe</button><div id="basis-hint" aria-live="polite"></div><div id="basis-result" role="status"></div></section><button id="basis-menu" class="secondary">Zur Basiswerkstatt</button>');
  let value='',wrong=false;
  function dots(){root.querySelectorAll('.basis-dot').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',String(!on));b.style.opacity=on?'1':'.45';b.style.textDecoration=on?'none':'line-through'})}
  dots();
  if(c.copy){get('basis-value').disabled=true;get('basis-cover').onclick=()=>{covered=!covered;get('basis-story').textContent=covered?'🔒 Text verdeckt':c.s;get('basis-cover').textContent=covered?'Text zeigen':'Text verdecken';get('basis-value').disabled=!covered;if(covered)get('basis-value').focus()}}
  root.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{value=c.options[+b.dataset.choice];root.querySelectorAll('[data-choice]').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('secondary',x!==b)})});
  get('basis-speak').disabled=!('speechSynthesis' in window);get('basis-speak').onclick=()=>{const u=new SpeechSynthesisUtterance(c.q+' '+(covered?'':c.s));u.lang='de-DE';window.speechSynthesis.cancel();window.speechSynthesis.speak(u)};
  get('basis-help').onclick=()=>{hints=Math.min(100,hints+1);get('basis-hint').textContent=c.h;if(c.visual&&!get('basis-diagram').innerHTML){get('basis-diagram').innerHTML=diagram(c.visual);dots()}};
  get('basis-menu').onclick=()=>{if(!busy)menu()};
  async function submit(ok){
   busy=true;get('basis-check').disabled=true;
   const anchor=get('basis-check');try{await save(c.id,{done:true,correct:ok,hints});if(!root.contains(anchor))return;if(++index<queue.length)render();else menu()}
   catch(e){if(!root.contains(anchor))return;busy=false;get('basis-check').disabled=false;get('basis-result').textContent='Nicht gespeichert: '+e.message}
  }
  get('basis-check').onclick=()=>{
   if(busy)return;if(c.copy&&!covered){get('basis-hint').textContent='Tippe zuerst auf Text verdecken.';return}const input=get('basis-value');if(input)value=input.value;if(!value.trim()){get('basis-hint').textContent=c.options.length?'Wähle zuerst eine Antwort aus.':'Schreibe zuerst deine Lösung in das Feld.';input?.focus();return}
   const ok=correct(c,value);if(ok){get('basis-result').innerHTML='<p>⭐ Richtig! Gut gemacht.'+(wrong?' Diese Karte wiederholen wir später.':'')+'</p><button id="basis-next">Weiter</button>';get('basis-check').disabled=true;get('basis-next').onclick=()=>submit(!wrong);return}
   wrong=true;get('basis-result').innerHTML='<p>Du kannst es noch einmal probieren. '+esc(c.h)+'</p><button id="basis-solution" class="secondary">Lösung zeigen und später wiederholen</button>';
   get('basis-solution').onclick=()=>{get('basis-result').innerHTML='<p>So geht es: '+esc(c.a)+'</p><button id="basis-next">Weiter</button>';get('basis-next').onclick=()=>submit(false)};
  };
 }
 menu();
}
