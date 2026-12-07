// Spielwerkstatt – unabhängig von Aufgabenbank und Anmeldung.
export const games=[
 ['fehler','de','🔎','Der Fehlerdieb','Fehler entdecken und berichtigen.'],
 ['wort','de','🔐','Das Wortschloss','Buchstaben in die richtige Reihenfolge bringen.'],
 ['memory','de','🃏','Sprach-Memory','Passende Wortpaare aufdecken.'],
 ['sort','de','🧰','Wortsortiermaschine','Wörter nach Wortarten sortieren.'],
 ['fall','de','📖','Der geheime Kriminalfall','Hinweise lesen und logisch folgern.'],
 ['nachricht','de','✉️','Die verschwundene Nachricht','Merken, verdecken und schreiben.'],
 ['tresor','math','🔒','Der Zahlentresor','Mit Rechnungen den Code knacken.'],
 ['domino','math','🁢','Rechendomino','Rechnungen an passende Ergebnisse anlegen.'],
 ['form','math','🔷','Formenbaumeister','Spiegelbilder und Formen ergänzen.'],
 ['labyrinth','math','🗺️','Rechenlabyrinth','Den richtigen Zahlenweg finden.'],
 ['kombination','math','👕','Kombinationskammer','Alle Möglichkeiten finden.'],
 ['daten','math','📊','Daten-Spürhund','Tabellen und Diagramme auswerten.']
].map(([id,subject,icon,title,description])=>({id,subject,icon,title,description}));
export const gameKey=(id,level)=>'spiel-'+id+'-'+level;
export const gameKeys=new Set(games.flatMap(g=>[1,2,3,4].map(l=>gameKey(g.id,l))));
const shuffle=(xs,r=Math.random)=>{let a=[...xs];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(xs,r)=>xs[Math.floor(r()*xs.length)];
const words=[
 ['Quelle','Qualle','Fuchs','Hexe','Schule','Dach','Pferd','Spur'],
 ['Quark','Quatsch','Wachs','Büchse','Schatz','Kirche','Pflaume','Stift'],
 ['Häuser','Mäuse','Bäume','Träume','Sträucher','Fächer','Läufer','Zäune'],
 ['Fuchsbau','Quellwasser','Schlüssel','Wäschekorb','Pflanzentopf','Schneeflocke','Bücherregal','Frühstück']
];
const pairs=[
 [['Hund','Hunde'],['Katze','Katzen'],['Baum','Bäume'],['Haus','Häuser'],['Kind','Kinder'],['Buch','Bücher'],['Ball','Bälle']],
 [['Fuchs','Füchse'],['Maus','Mäuse'],['Schatz','Schätze'],['Wald','Wälder'],['Zahn','Zähne'],['Hand','Hände'],['Nacht','Nächte']],
 [['laufen','Läufer'],['träumen','Traum'],['backen','Bäcker'],['fahren','Fahrer'],['schreiben','Schreiber'],['lesen','Leser'],['spielen','Spiel']],
 [['Schloss','Schlösser'],['Boden','Böden'],['Vogel','Vögel'],['Garten','Gärten'],['kalt','Kälte'],['warm','Wärme'],['stark','Stärke']]
];
const sorts=[
 ['Hund','laufen','rot','Baum','springen','klein'],
 ['Schlüssel','leuchten','dunkel','Spur','suchen','schnell'],
 ['Freude','entdecken','mutig','Angst','flüstern','leise'],
 ['Geheimnis','verschwinden','geheim','Hoffnung','beobachten','vorsichtig']
];
const errors=[
 [['Der','hund','läuft','zum','Teich.'],1,'Hund'],
 [['Im','Wald','liegt','ein','schaz.'],4,'Schatz'],
 [['Die','Mäuse','suchen','ihre','heuser.'],4,'Häuser.'],
 [['Am','Morgen','packt','der','Detektiv','seinen','schlüsel','ein.'],6,'Schlüssel']
];
export function makeRound(id,l,r=Math.random){
 if(!gameKeys.has(gameKey(id,l)))throw Error('Unbekanntes Spiel');
 const int=(a,b)=>a+Math.floor(r()*(b-a+1));
 const name=pick(['Mira','Toni','Nuri','Jona','Lina','Sam'],r);
 const noun=pick(words[l-1],r);
 const calc=()=>{let max=[20,50,100,100][l-1],a=int(l===4?40:5,max-2),b=int(1,max-a);if(l>=2&&r()<.5)return {q:(a+b)+' − '+b,a};return {q:a+' + '+b,a:a+b}};
 const options=(a,others)=>shuffle([...new Set([String(a),...others.map(String)])],r);
 switch(id){
 case 'fehler':{
 let [tokens,index,answer]=errors[l-1];
 if(r()<.5){tokens=[name,'schreibt','das','Wort',noun.toLowerCase(), 'auf.'];index=4;answer=noun;}
 return {kind:'error',prompt:'Tippe das falsche Wort an und schreibe es richtig.',tokens,index,answer:answer.replace(/\.$/,'')};}
 case 'wort':return {kind:'letters',prompt:'Bringe die Buchstaben in die richtige Reihenfolge. Das Wort beginnt mit '+noun[0]+'.',letters:shuffle([...noun],r),answer:noun};
 case 'memory':return {kind:'memory',prompt:'Decke zwei passende Karten auf.',pairs:shuffle(pairs[l-1],r).slice(0,l+2)};
 case 'sort':return {kind:'sort',prompt:'Ordne jedes Wort seiner Wortart zu.',items:shuffle(sorts[l-1].map((w,i)=>({word:w,group:i%3})),r),groups:['Nomen','Verb','Adjektiv']};
 case 'fall':{
 const place=pick(['Bibliothek','Turnhalle','Werkstatt','Garten'],r),other=pick(['Keller','Flur','Musikraum'],r);
 const key=pick(['Kompass','Schlüssel','Brief'],r);
 let story=name+' sucht den Gegenstand mit der Aufschrift „'+key+'“. '+(l===1?'Auf dem Zettel steht: '+place+'.':l===2?'Beim Ort „'+other+'“ ist nur eine Lampe. Der Zettel führt zu diesem Ort: '+place+'.':l===3?'Ein Zeuge sagt, der Gegenstand sei nicht am Ort „'+other+'“. Auf einer Karte ist dieser Ort markiert: '+place+'.':'Auf der Karte sind '+other+' und '+place+' markiert. Am Ort „'+other+'“ wurde schon gesucht. Die zweite Spur wurde noch nicht geprüft.');
 return {kind:'choice',prompt:'Wo sollte '+name+' als Nächstes suchen?',story,answer:place,options:options(place,[other,'Schulhof','Küche'])};}
 case 'nachricht':return {kind:'copy',prompt:'Präge dir die Nachricht ein. Verdecke sie selbst.',answer:l===1?noun:l===2?name+' findet '+(noun==='Quark'?'Quark':'das Wort '+noun)+'.':l===3?'Auf dem Zettel steht: '+noun+'. '+name+' liest genau.':name+' liest die Nachricht mit dem Wort '+noun+' und schreibt sie sorgfältig ab.'};
 case 'tresor':case 'labyrinth':{
 let steps=Array.from({length:l+2},calc);
 return {kind:'chain',prompt:id==='tresor'?'Öffne alle Schlösser.':'Wähle an jeder Kreuzung den richtigen Weg.',steps:steps.map(x=>({...x,options:options(x.a,[Math.max(0,x.a-1),Math.min(100,x.a+2),Math.min(100,x.a+5)])}))};}
 case 'domino':{
 let ps=[],used=new Set();for(let i=0;i<100&&ps.length<l+2;i++){let x=calc();if(!used.has(x.a)){used.add(x.a);ps.push(x)}}for(let a=2;ps.length<l+2;a++)if(!used.has(a)){used.add(a);ps.push({q:'1 + '+(a-1),a})}return {kind:'domino',prompt:'Lege das Ergebnis an die offene Rechnung.',steps:ps,options:shuffle(ps.map(x=>String(x.a)),r)};}
 case 'form':{
 let size=l+2, cells=Array.from({length:size},()=>Array.from({length:size},()=>r()<.42));
 if(!cells.flat().some(Boolean))cells[0][0]=true;
 return {kind:'mirror',prompt:'Spiegele das Muster an der senkrechten Achse.',size,cells,answer:cells.map(row=>[...row].reverse())};}
 case 'kombination':{
 let a=shuffle(['Rot','Blau','Grün','Gelb','Orange','Lila'],r).slice(0,l===1?2:l===2?3:4),b=shuffle(['Mütze','Hut','Krone','Helm','Kappe'],r).slice(0,l<3?2:l===3?3:4);
 return {kind:'combo',prompt:'Finde alle unterschiedlichen Kombinationen aus Farbe und Kopfbedeckung.',a,b,total:a.length*b.length};}
 case 'daten':{
 let labels=['Rot','Blau','Grün','Gelb'].slice(0,l===1?3:4),values=shuffle([int(1,5),int(6,10),int(11,15),int(16,20)],r).slice(0,labels.length);
 let answer=l===1?labels[values.indexOf(Math.max(...values))]:l===2?String(values.reduce((a,b)=>a+b,0)):l===3?String(Math.max(...values)-Math.min(...values)):String(values[0]+values[1]-values[2]);
 if(l===4&&+answer<0){values.sort((a,b)=>b-a);answer=String(values[0]+values[1]-values[2])}
 return {kind:'data',prompt:l===1?'Welche Farbe hat die meisten Stimmen?':l===2?'Wie viele Stimmen gibt es insgesamt?':l===3?'Wie viele Stimmen mehr hat die häufigste als die seltenste Farbe?':'Wie viele Stimmen haben Rot und Blau zusammen mehr als Grün?',labels,values,answer};}
 }
}
const el=(tag,text,props={})=>Object.assign(document.createElement(tag),text==null?props:{textContent:text,...props});
const button=(text,fn)=>el('button',text,{type:'button',onclick:fn});
const same=(a,b)=>a.trim().replace(/\s+/g,' ')===b.trim().replace(/\s+/g,' ');
export function openGames(host,subject,progress,save,back){
 const visible=games.filter(g=>g.subject===subject);
 const menu=()=>{
 host.replaceChildren();
 const heading=el('section',null,{className:'hero'});
 heading.append(el('div','Spielwerkstatt',{className:'tag'}),el('h1','🎮 Spiele'),el('p','Entdecke die Lernspiele – ganz ohne Zeitdruck.'));
 host.append(heading);
 const grid=el('div',null,{className:'grid'});
 for(const g of visible){
 const card=el('article',null,{className:'card'});
 card.append(el('div',g.icon,{className:'icon'}),el('h2',g.title),el('p',g.description));
 let levels=[1,2,3,4];
 let recommended=levels.find(l=>!progress[gameKey(g.id,l)]?.correct)||4;
 for(const l of levels){let p=progress[gameKey(g.id,l)];card.append(button('Level '+l+((p?.badge||p?.correct)?' ⭐':'')+(l===recommended?' · Tipp':''),()=>play(g,l)))}
 grid.append(card);
 }
 host.append(grid,button('Zur Lernübersicht',back));
 };
 function play(g,l){
 const round=makeRound(g.id,l);
 host.replaceChildren();
 const section=el('section',null,{className:'card'});
 const status=el('p','',{className:'feedback'});status.setAttribute('aria-live','polite');
 const panel=el('div'); const controls=el('div');
 section.append(el('div',g.icon+' Level '+l,{className:'badge'}),el('h2',g.title),el('p',round.prompt),panel,status,controls);
 host.append(section,button('Zur Spielauswahl',menu),button('Zur Lernübersicht',back));
 let mistakes=0,finished=false,saving=false;
 const say=t=>status.textContent=t;
 const wrong=t=>{mistakes++;say(t||'Noch nicht ganz. Probiere es erneut!')};
 const finish=()=>{
 if(finished)return;finished=true;
 panel.querySelectorAll('button,input,textarea,select').forEach(x=>x.disabled=true);
 say(mistakes?'Fall gelöst! Du bist drangeblieben.':'⭐ Fantastisch! Alle Spuren richtig gelöst.');
 const store=button('Ergebnis speichern',async()=>{
 if(saving)return;saving=true;store.disabled=true;
 try{await save(gameKey(g.id,l),{done:true,correct:mistakes===0,hints:Math.min(100,mistakes)});if(!host.contains(section))return;say('🏅 Runde gespeichert! '+(mistakes?'Weiter so!':'Detektivstern verdient!'));controls.replaceChildren(button('Neue Runde',()=>play(g,l)),button('Zur Spielauswahl',menu))}
 catch(e){if(host.contains(section)){say('Nicht gespeichert: '+e.message);store.disabled=false;saving=false}}
 });
 controls.replaceChildren(store);
 };
 const answerBox=(answer,container=panel,numeric=false)=>{
 const label=el('label','Deine Lösung');const input=el('input',null,{autocomplete:'off'});input.style.maxWidth=numeric?'8ch':'28rem';if(numeric)input.inputMode='numeric';
 label.append(input);container.append(label,button('Prüfen',()=>{if(same(input.value,String(answer)))finish();else wrong('Vergleiche genau und versuche es erneut.')}));
 };
 const choose=(options,answer,container=panel,onRight=finish)=>options.forEach(o=>container.append(button(o,()=>{if(String(o)===String(answer))onRight();else wrong()})));
 switch(round.kind){
 case 'error':{
 const correction=el('div');round.tokens.forEach((w,i)=>panel.append(button(w,()=>{if(i!==round.index){wrong('Dieses Wort ist richtig. Suche weiter.');return}say('Fehler entdeckt! Jetzt berichtigen.');correction.replaceChildren();answerBox(round.answer,correction)})));panel.append(correction);break;}
 case 'letters':{
 const picked=[];const output=el('p','');const tiles=el('div');const update=()=>output.textContent=picked.map(i=>round.letters[i]).join('');
 let buttons=round.letters.map((c,i)=>button(c,()=>{picked.push(i);buttons[i].disabled=true;update()}));tiles.append(...buttons);
 panel.append(output,tiles,button('Zurücksetzen',()=>{picked.length=0;buttons.forEach(b=>b.disabled=false);update()}),button('Prüfen',()=>same(output.textContent,round.answer)?finish():wrong()));break;}
 case 'memory':{
 const cards=shuffle(round.pairs.flatMap((p,i)=>p.map((word,side)=>({word,i,side}))));
 const board=el('div',null,{className:'grid'});board.style.gridTemplateColumns='repeat(auto-fit,minmax(100px,1fr))';
 let first=null,second=null,solved=0;
 const bs=cards.map((c,i)=>button('❔ Karte '+(i+1),()=>{
 if(second!==null||first===i)return;
 bs[i].textContent=c.word;
 if(first===null){first=i;return}second=i;
 if(cards[first].i===c.i){bs[first].disabled=bs[i].disabled=true;first=second=null;solved++;say('Paar gefunden! '+solved+' / '+round.pairs.length);if(solved===round.pairs.length)finish()}
 else{wrong('Kein Paar. Merke dir die Karten und decke sie wieder zu.');controls.replaceChildren(button('Karten verdecken',()=>{for(const k of [first,second])bs[k].textContent='❔ Karte '+(k+1);first=second=null;controls.replaceChildren()}))}
 }));
 board.append(...bs);panel.append(board);break;}
 case 'sort':{
 let i=0;const draw=()=>{panel.replaceChildren(el('h2',round.items[i].word));choose(round.groups,round.groups[round.items[i].group],panel,()=>{if(++i===round.items.length)finish();else{say('Richtig!');draw()}})};draw();break;}
 case 'choice':panel.append(el('p',round.story,{className:'story'}));choose(round.options,round.answer);break;
 case 'copy':{
 const story=el('p',round.answer,{className:'story'});let covered=false;const area=el('div');const cover=button('Nachricht verdecken',()=>{covered=!covered;story.textContent=covered?'🔒 Nachricht verdeckt':round.answer;cover.textContent=covered?'Noch einmal ansehen':'Nachricht verdecken';area.replaceChildren();if(covered)answerBox(round.answer,area)});panel.append(story,cover,area);break;}
 case 'chain':case 'domino':{
 let i=0;let remaining=[...(round.options||[])],trail=[];const draw=()=>{
 panel.replaceChildren(el('p',trail.length?'🔓 '+trail.join(' → '):'🚪 Start'),el('h2',round.steps[i].q+' = ?'));
 choose(round.kind==='domino'?remaining:round.steps[i].options,round.steps[i].a,panel,()=>{let a=round.steps[i].a;trail.push(a);remaining=remaining.filter(x=>x!==String(a));if(++i===round.steps.length){panel.replaceChildren(el('h2','🔓 '+trail.join(' → ')));finish()}else{say('Spur gefunden!');draw()}})};
 draw();break;}
 case 'mirror':{
 const selected=round.cells.map(row=>row.map(()=>false));
 const board=el('div');board.style.cssText='display:grid;grid-template-columns:repeat('+2*round.size+',minmax(22px,40px));gap:2px;max-width:100%;overflow:auto';
 const color=(b,on)=>{b.style.background=on?'#18545a':'#fff';b.style.color=on?'#fff':'#193b40'};
 for(let y=0;y<round.size;y++){
 for(let x=0;x<round.size;x++){let b=el('span',round.cells[y][x]?'■':'□');b.style.cssText='display:grid;place-items:center;aspect-ratio:1;border:1px solid #9baead';color(b,round.cells[y][x]);board.append(b)}
 for(let x=0;x<round.size;x++){let b=button('□',()=>{selected[y][x]=!selected[y][x];b.textContent=selected[y][x]?'■':'□';b.setAttribute('aria-pressed',String(selected[y][x]));color(b,selected[y][x])});b.style.cssText='margin:0;padding:0;min-height:32px;border:1px solid #9baead;border-radius:2px;'+(x===0?'border-left:3px solid #ce8b29;':'');b.setAttribute('aria-label','Zeile '+(y+1)+', Spalte '+(x+1));b.setAttribute('aria-pressed','false');color(b,false);board.append(b)}
 }panel.append(board,button('Spiegelbild prüfen',()=>JSON.stringify(selected)===JSON.stringify(round.answer)?finish():wrong('Achte auf den Abstand zur Spiegelachse.')));break;}
 case 'combo':{
 const list=el('p','0 / '+round.total+' Kombinationen');const a=el('select'),b=el('select');for(const x of round.a)a.append(el('option',x,{value:x}));for(const x of round.b)b.append(el('option',x,{value:x}));const la=el('label','Farbe'),lb=el('label','Kopfbedeckung');la.append(a);lb.append(b);const found=new Set();
 panel.append(la,lb,button('Kombination hinzufügen',()=>{let k=a.value+' + '+b.value;if(found.has(k)){say('Diese Kombination hast du schon gefunden.');return}found.add(k);list.textContent=found.size+' / '+round.total+' · '+[...found].join(' · ');if(found.size===round.total)finish()}),list);break;}
 case 'data':{
 const table=el('table');for(let i=0;i<round.labels.length;i++){let tr=el('tr');const td=el('td',round.labels[i]),num=el('td',String(round.values[i]));const bar=el('div');bar.style.cssText='height:14px;background:#338775;border-radius:4px;width:'+round.values[i]*5+'%';num.append(bar);tr.append(td,num);table.append(tr)}panel.append(table);if(l===1)choose(round.labels,round.answer);else answerBox(round.answer,panel,true);break;}
 }
 }
 menu();
}

