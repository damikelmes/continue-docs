import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const [out,native]=process.argv.slice(2);
const read=f=>fs.readFileSync('dist/'+f,'utf8');
const keys=new Set();
function add(x){
 const s=String(x??'').trim();
 if(s&&s.length<1700&&/[a-zà-ú]{2}/i.test(s)&&! /^(?:https?:|#\/|#[a-f0-9]{3,8}$)/i.test(s)&&! /^[\w./-]+$/.test(s.replace(/^[a-z]+$/i,'!')) )keys.add(s);
}
function unesc(s){return s.replace(/&(amp|lt|gt|quot|#39);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"})[k]);}
function collect(html){
 const h=String(html).replace(/<(script|svg|code|kbd|style|option)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
 for(const m of h.matchAll(/(?:aria-label|title|placeholder)="([^"]+)"/gi))add(unesc(m[1]));
 h.split(/<[^>]*>/).forEach(s=>add(unesc(s)));
}
const window={CONTINUE_I18N:{text(x){add(x);return x;},initialize(){},localize(){}}}, callbacks={}, els=new Map();
const env=vm.createContext({window});
for(const n of ['reference','icons','guides','behaviors','examples','node-scenarios','node-fields'])if(fs.existsSync('dist/'+n+'.js'))vm.runInContext(read(n+'.js'),env);
function el(id){
 if(!els.has(id))els.set(id,{style:{},set innerHTML(v){collect(v);this.html=v;},get innerHTML(){return this.html||''},classList:{add(){},remove(){},contains(){return false;}},querySelectorAll(){return[];},addEventListener(){},setAttribute(){},removeAttribute(){},focus(){}});
 return els.get(id);
}
const doc={querySelector:el,querySelectorAll(){return[]},addEventListener(){},documentElement:{style:{},dataset:{theme:'dark'}},body:el('body')};
Object.assign(env,{document:doc,location:{hash:''},scrollY:0,requestAnimationFrame:f=>f(),matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout,clearTimeout});
Object.assign(window,{addEventListener:(e,f)=>callbacks[e]=f,scrollTo(){}});
vm.runInContext(read('app.js'),env);
const r=window.CONTINUE_REFERENCE;
const routes=['/','/acoes','/condicoes','/expressoes','/comportamentos',...window.CONTINUE_GUIDES.map(x=>'/guia/'+x.id),...r.nodes.map(x=>'/no/'+x.id),...r.behaviors.map(x=>'/comportamento/'+x.id),...r.expressions.map(x=>'/expressao/'+x.id)];
for(const route of routes){env.location.hash='#'+route;callbacks.hashchange();}
for(const e of [...r.nodes,...r.behaviors,...r.expressions,...r.categories,...r.expressionCategories]){add(e.title);add(e.description);}
collect(read('index.html'));
for(const m of read('app.js').matchAll(/(?:notify|translate)\('([^'\n]+)'\)/g))add(m[1]);
for(const s of ['Tudo','Guias','Guia','Ações','Ação','Condições','Condição','Comportamentos','Comportamento','Expressões','Expressão','Idioma','Referência','Buscar ações…','Buscar condições…','Buscar expressões…','Buscar comportamentos…','Buscar ações','Buscar condições','Buscar expressões','Buscar comportamentos','Escuro','Claro','Rosa suave','Cinza','Azul noturno','Fundo preto e superfícies neutras.','Branco com detalhes suaves.','Um tom rosado e acolhedor.','Neutro, com contraste equilibrado.','Azul profundo e detalhes claros.','Nenhum resultado.','Tente uma palavra como câmera, colisão ou variável.','Nenhum resultado para esta busca.','Tente outro nome ou uma palavra mais curta.'])add(s);
const dictionary={};
const dir=path.join(native,'editor-shared','src');
for(const f of ['editor_language.cpp',...fs.readdirSync(dir).filter(s=>s.endsWith('_translations.inc'))]){
 for(const line of fs.readFileSync(path.join(dir,f),'utf8').split(/\r?\n/)){
  const args=line.trim().startsWith('UI(')?line.match(/"(?:[^"\\]|\\.)*"/g):null;
  if(args?.length===6)try{const [pt,...translations]=args.map(JSON.parse);dictionary[pt]??=translations;}catch{}
 }
}
console.log(JSON.stringify({strings:keys.size,fromApp:[...keys].filter(w=>dictionary[w]).length,routes:routes.length}));
fs.writeFileSync(out,JSON.stringify({keys:[...keys],dictionary}));
