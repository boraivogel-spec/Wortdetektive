import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,base),'utf8');
const c=vm.createContext({});
vm.runInContext(read('public/tasks.js')+read('public/academy.js')+';globalThis.bank=tasks',c);
fs.writeFileSync(new URL('netlify/catalog.mjs',base),'export default '+JSON.stringify(c.bank)+';\n');
