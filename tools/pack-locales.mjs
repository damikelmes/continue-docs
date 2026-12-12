import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const [origin='dist/locales',dest='dist/locales']=process.argv.slice(2);
const langs=['en','es','fr','de','it'];
const read=(f,ctx)=>vm.runInNewContext(fs.readFileSync(path.join(origin,f),'utf8'),ctx);
const dictionaries=langs.map(lang=>{
 const ctx={window:{}};
 if(fs.existsSync(path.join(origin,'keys.js')))read('keys.js',ctx);
 read(lang+'.js',ctx);
 const entries=ctx.window.CONTINUE_DICTIONARY;
 return Array.isArray(entries)?Object.fromEntries(ctx.window.CONTINUE_LOCALE_KEYS.flatMap((key,i)=>typeof entries[i]==='string'?[[key,entries[i]]]:[])):entries;
});
const keys=[...new Set(dictionaries.flatMap(d=>Object.keys(d)))];
fs.mkdirSync(dest,{recursive:true});
fs.writeFileSync(path.join(dest,'keys.js'),'window.CONTINUE_LOCALE_KEYS = '+JSON.stringify(keys)+';\n');
for(const [idx,lang] of langs.entries()){
 const values=keys.map(key=>Object.hasOwn(dictionaries[idx],key)?String(dictionaries[idx][key]).replace(/▁/g,' ').trim():null);
 fs.writeFileSync(path.join(dest,lang+'.js'),'window.CONTINUE_DICTIONARY = '+JSON.stringify(values)+';\n');
 console.log(lang,values.filter(v=>v!==null).length+'/'+keys.length);
}
