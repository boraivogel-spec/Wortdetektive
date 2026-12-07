const originalTasks=tasks.slice();
const mathWorlds=[
["add","Zahlentresor","➕","Plus und Minus bis 100",40],
["mental","Kopfrechenzentrale","🧠","Geschickte Rechenstrategien",40],
["steps","Rechenwerkstatt","🧮","Halbschriftlich rechnen",40],
["flat","Formenatelier","🔷","Ebene Figuren und Symmetrie",25],
["solid","Körperlabor","🧊","Würfel, Quader und weitere Körper",25],
["combo","Codekammer","🔐","Systematisch kombinieren",25],
["data","Datenarchiv","📊","Tabellen und Diagramme",25],
["mission","Meisterfälle","🏆","Mehrschrittige Sachaufgaben",20]];
mathWorlds.forEach(([id,name,icon,desc])=>worlds.push({id:"mat-"+id,name,icon,desc}));
function newTask(id,world,level,q,a,h,s="",type="text",extra={}){return {id,world,level,q,a:String(a),h,s,type,...extra}}
const germanWords=[
["der","Kompass","Kompasse","Ein Kompass zeigt den Weg."],["die","Laterne","Laternen","Die Laterne leuchtet im Hof."],["das","Fernglas","Ferngläser","Das Fernglas liegt auf dem Tisch."],["der","Schatz","Schätze","Der Schatz bleibt in der Truhe."],["die","Spur","Spuren","Die Spur führt zum Bach."],["das","Rätsel","Rätsel","Das Rätsel ist noch ungelöst."],["der","Schlüssel","Schlüssel","Der Schlüssel passt ins Schloss."],["die","Karte","Karten","Die Karte zeigt einen geheimen Weg."],["das","Gespenst","Gespenster","Das Gespenst trägt einen Hut."],["der","Baum","Bäume","Der Baum steht neben der Hütte."]];
const soundBank=[
["__ark","Quark","qu"],["__adrat","Quadrat","qu"],["A__arium","Aquarium","qu"],["__itte","Quitte","qu"],["__al","Qual","qu"],["Ta__i","Taxi","x"],["Bo__","Box","x"],["Lu__us","Luxus","x"],["Mi__er","Mixer","x"],["Si__","Six","x"],["Tr__me","Träume","au → äu"],["Z__ne","Zäune","au → äu"],["Str__cher","Sträucher","au → äu"],["L__fer","Läufer","au → äu"],["H__tchen","Häutchen","au → äu"],["__ere","Schere","sch"],["__aukel","Schaukel","sch"],["__necke","Schnecke","sch"],["__irm","Schirm","sch"],["__iff","Schiff","sch"],["Kir__e","Kirche","ch"],["Mil__","Milch","ch"],["Tei__","Teich","ch"],["Lo__","Loch","ch"],["Di__ter","Dichter","ch"],["Brü__e","Brücke","ck"],["Mü__e","Mütze","tz"],["bli__en","blitzen","tz"],["Wa__er","Wasser","ss"],["Stra__e","Straße","ß"]];
soundBank[9]=["A__el","Axel","x"]; soundBank[29]=["Stra__e","Straße","ß"];
const places=["am Bach","im Keller","auf dem Dachboden","in der Bücherei","vor dem Tor","im Garten","unter der Bank","neben der Brücke","im Schuppen","auf dem Schulhof"];
const objects=["eine Feder","einen Brief","eine Münze","einen Zettel","eine Karte","einen Schlüssel","ein Band","eine Lupe","einen Stein","ein Foto"];
const names=["Mila","Noah","Lina","Emil","Ida","Finn","Nora","Leo","Jana","Tom"];
const germanTraining=[];
for(const w of worlds.filter(w=>!w.id.startsWith("mat-")))for(let i=0;i<30;i++){
 const l=1+Math.floor(i/10), j=i%10, [article,noun,plural,sentence]=germanWords[j], name=names[j], place=places[(j+l)%10], object=objects[(j+l*2)%10], story=name+" findet "+object+" "+place+". Danach bringt "+name+" den Fund ins Detektivbüro.";
 let q,a,h,s="",type="text";
 switch(w.id){
 case "gross": a=l===1?sentence:l===2?name+" findet "+object+" "+place+".":story; s=a.toLowerCase();q="Schreibe richtig: Satzanfänge, Namen und Nomen.";h="Prüfe Satzanfang und Artikelprobe.";break;
 case "nomen":s=l===1?noun:l===2?article+" "+noun:sentence;q=l===1?"Schreibe das Nomen mit passendem Artikel.":l===2?"Schreibe die Mehrzahl mit Artikel.":"Schreibe das erste Nomen im Satz mit Artikel (Grundform).";a=l===2?"die "+plural:article+" "+noun;h="Artikelprobe: der, die, das; Mehrzahlprobe: die.";break;
 case "copy":s=l===1?sentence:l===2?name+" findet "+object+" "+place+".":story;a=s;q="Lies in Wortgruppen, verdecke, schreibe und vergleiche.";h="Achte auf Wortgrenzen, Großschreibung und Satzzeichen.";type="copy";break;
 case "read":s=story;q=l===1?"Wer entdeckt den Fund?":l===2?"Wo findet "+name+" den Gegenstand?":"Wohin bringt "+name+" den Fund?";a=l===1?name:l===2?place:"ins Detektivbüro";h="Suche die passende Stelle im Text.";break;
 case "laut":[s,a,h]=soundBank[i];q="Ergänze die Lücke und schreibe das ganze Wort.";h="Achte auf "+h+".";break;
 default:s=story;q=l===1?"Schreibe den Namen und das letzte Nomen des Textes mit Komma dazwischen.":l===2?"Schreibe den ersten Satz richtig ab.":"Schreibe den zweiten Satz richtig ab.";a=l===1?name+", Detektivbüro":l===2?story.split(". ")[0]+".":story.split(". ")[1];h="Prüfe die gesuchte Textstelle und alle Nomen.";if(l>1){s=a;type="copy"};break;
 }
 germanTraining.push(newTask("train-"+w.id+"-"+(i+1),w.id,l,q,a,h,s,type,{mode:"train"}));
}
function mathTask(w,i,level,seed=i){
 const k=seed%97, a=12+(k*7)%38,b=3+(k*11)%37, x=45+(k*3)%55,y=2+(k*7)%40, plus=(i%2===0);
 let q,answer,h,s="",extra={};
 switch(w){
 case "add":{let A=plus?a:x,B=plus?b:y,R=plus?A+B:A-B,op=plus?"+":"−";q=level===1?A+" "+op+" "+B+" = ?":level===2?A+" "+op+" ? = "+R:level===3?"Im Archiv liegen "+A+" Karten. "+B+" werden "+(plus?"hinzugelegt":"entnommen")+". Wie viele sind es jetzt?":"Welche Zahl ergibt "+R+", wenn man "+B+" "+(plus?"addiert":"abzieht")+"?";answer=level===2?B:level===4?A:R;h="Zerlege in Zehner und Einer.";break}
 case "mental":{let n=20+(k*3)%60,d=1+k%9;let v=level===1?10:level===2?9:level===3?19:29; q=n+" "+(plus?"+":"−")+" "+v+" = ?";if(!plus&&n<v)n+=30;q=n+" "+(plus?"+":"−")+" "+v+" = ?";answer=plus?n+v:n-v;if(answer>100){n-=20;q=n+" + "+v+" = ?";answer=n+v}h="Rechne zunächst "+(v===10?10:v+1)+" und gleiche "+(v===10?"nichts":"1")+" aus.";break}
 case "steps":{let A=plus?a:x,B=plus?b:y,z=Math.floor(B/10)*10,e=B%10,mid=plus?A+z:A-z,res=plus?mid+e:mid-e;q="Rechne "+A+" "+(plus?"+":"−")+" "+B+" halbschriftlich. "+(["Ergebnis nach dem Zehnerschritt?","Endergebnis?","Welche Einer fehlen im zweiten Schritt?","Welche Zahl muss an die Stelle des Fragezeichens?"][level-1]);s=level===3?A+" "+(plus?"+":"−")+" "+z+" = "+mid+"\n"+mid+" "+(plus?"+":"−")+" ? = "+res:level===4?A+" "+(plus?"+":"−")+" ? = "+mid+"\n"+mid+" "+(plus?"+":"−")+" "+e+" = "+res:A+" "+(plus?"+":"−")+" "+z+" = ?\nDanach "+(plus?"+":"−")+" "+e;answer=[mid,res,e,z][level-1];h="Zerlege "+B+" in "+z+" und "+e+".";break}
 case "flat":{let shapes=[["Quadrat",4,4],["Rechteck",4,4],["Dreieck",3,3],["Kreis",0,0],["Fünfeck",5,5]],p=shapes[(i+Math.floor(i/5))%5]; extra.shape=p[0];q=level===1?"Wie heißt die dargestellte Figur?":level===2?"Wie viele Ecken hat die Figur?":level===3?"Wie viele gerade Seiten hat die Figur?":"Wähle die Figur mit "+p[1]+" Ecken"+(p[1]===4?" und "+(p[0]==="Quadrat"?"vier gleich langen Seiten":"zwei langen und zwei kurzen Seiten"):"")+".";answer=level===1||level===4?p[0]:p[1];if(level===4)delete extra.shape;
 if(i===5){extra.shape="Quadrat";q="Welche Figur entsteht, wenn du ein Quadrat um eine Vierteldrehung drehst?";answer="Quadrat"}
 if(i===6){extra.shape="Dreieck";q="Wie viele Ecken bleiben nach einer Drehung?";answer=3}
 if(i===10){extra.shape="Rechteck";q="Wie viele Seiten haben dieselbe Länge wie die lange Seite (einschließlich dieser)?";answer=2}
 if(i===11){extra.shape="Quadrat";q="Wie viele Seiten sind gleich lang?";answer=4}
 if(i===12){extra.shape="Fünfeck";q="Wie viele Ecken hat die Figur nach einer Drehung?";answer=5}
 if(i===18){extra.shape="Dreieck";q="Zwei Dreiecke liegen getrennt. Wie viele gerade Seiten haben sie zusammen?";answer=6}
 if(i===24){q="Welche Figur hat weder Ecken noch gerade Seiten und sieht von allen Seiten gleich aus?";answer="Kreis"}
 h="Zähle Ecken und gerade Seiten; ein Kreis hat keine.";break}
 case "solid":{let shapes=[["Würfel",8,6],["Quader",8,6],["Kugel",0,0],["Zylinder",0,2],["Kegel",1,1]],p=shapes[(i+Math.floor(i/5))%5];extra.shape=p[0];q=level===1?"Wie heißt der Körper?":level===2?"Wie viele Ecken oder Spitzen hat der Körper?":level===3?"Wie viele ebene Flächen hat er?":"Welcher Körper passt zu diesem Gegenstand?";answer=level===1||level===4?p[0]:p[level===2?1:2];if(level===4){s=["Spielwürfel","Schuhkarton","Ball","Konservendose","Eistüte (idealisiert)"][(i+Math.floor(i/5))%5];delete extra.shape}if(i===5){extra.shape="Kugel";q="Welcher Körper kann in jede Richtung rollen?";answer="Kugel"}
 if(i===6){extra.shape="Würfel";q="Wie viele Ecken bleiben bei einer Drehung?";answer=8}
 if(i===10){extra.shape="Kegel";q="Wie viele Spitzen hat dieser Körper?";answer=1}
 if(i===11){extra.shape="Quader";q="Wie viele Ecken hat ein zweiter, gleich großer Quader?";answer=8}
 if(i===12){extra.shape="Zylinder";q="Wie viele kreisförmige ebene Flächen hat dieser Körper?";answer=2}
 if(i===18){extra.shape="Würfel";q="Zwei Würfel liegen getrennt. Wie viele ebene Flächen haben sie zusammen?";answer=12}
 if(i===24){s="Ein gleich großer Spielwürfel von jeder Seite.";q="Welcher Körper hat genau sechs quadratische Flächen?";answer="Würfel"}
 h="Unterscheide ebene und gekrümmte Flächen.";break}
 case "combo":{let A=2+k%3,B=2+(k*3)%4,C=2+k%2;q=level===1?"Wie viele verschiedene Paare sind möglich?":level===2?"Wie viele Kombinationen bleiben, wenn ein Paar verboten ist?":level===3?"Wie viele Kombinationen aus drei Gruppen sind möglich?":"Wie viele Möglichkeiten fehlen noch, wenn "+(A-1)+" bereits gefunden sind?";s=A+" Farben, "+B+" Formen"+(level===3?", "+C+" Größen":"")+". Wähle je eine pro Gruppe.";answer=level===1?A*B:level===2?A*B-1:level===3?A*B*C:A*B-(A-1);h="Ordne jeder Farbe alle Formen zu.";extra.groups=[A,B,...(level===3?[C]:[])];break}
 case "data":{let A=5+k%12,B=18+k%10,C=3+k%8;extra.table=[["Rot",A],["Blau",B],["Grün",C]];q=level===1?"Wie viele blaue Karten gibt es?":level===2?"Wie viele Karten gibt es insgesamt?":level===3?"Wie viele blaue Karten gibt es mehr als rote?":"Wie viele fehlen bis 60 Karten insgesamt?";answer=level===1?B:level===2?A+B+C:level===3?B-A:60-A-B-C;h="Lies die Tabelle und wähle die passende Rechnung.";break}
 default:{let A=20+k%20,B=10+k%12,C=2+k%8;q="Im Museum gibt es "+A+" Hinweise. "+B+" kommen hinzu, "+C+" werden aussortiert. "+(level===1?"Wie viele bleiben?":level===2?"Wie viele sind es vor dem Aussortieren?":level===3?"Wie viele mehr als am Anfang bleiben?":"Wie viele fehlen am Ende bis 60?");answer=level===1?A+B-C:level===2?A+B:level===3?B-C:60-A-B+C;h="Rechne in zwei Schritten. Achte darauf, wonach gefragt wird.";break}
 }
 return newTask("mat-"+w+"-"+(i+1),"mat-"+w,level,q,answer,h,s,"text",extra)
}
const mathTasks=mathWorlds.flatMap(([w,,,,count])=>Array.from({length:count},(_,i)=>mathTask(w,i,Math.floor(i*4/count)+1)));
tasks.push(...germanTraining,...mathTasks);
function subjectOf(t){return t.world.startsWith("mat-")?"math":"de"}
function variableSeries(world,level){if(world.startsWith("mat-"))return Array.from({length:8},(_,i)=>({...mathTask(world.slice(4),i+level*10,level,Math.floor(Math.random()*10000)),id:"variable-"+world+"-"+i,variable:true}));return germanTraining.filter(t=>t.world===world&&t.level===Math.min(3,level)).map(t=>({t,r:Math.random()})).sort((a,b)=>a.r-b.r).slice(0,8).map(x=>x.t)}
function interval(item,old={}){let streak=item.correct===true?(old.streak||0)+1:0;return {...item,streak,attempts:(old.attempts||0)+1,due:new Date(Date.now()+([1,3,7,14,30][Math.min(4,Math.max(0,streak-1))])*86400000).toISOString()}}

function freshGerman(t){let n=names.find(n=>t.s.includes(n)||t.a.includes(n)); if(!n)return {...t,variable:true};let other=names.filter(x=>x!==n)[Math.floor(Math.random()*9)];let change=s=>s.replaceAll(n,other).replaceAll(n.toLowerCase(),other.toLowerCase());return {...t,id:"variable-"+t.id,q:change(t.q),s:change(t.s),a:change(t.a),variable:true}}
