import concurrent.futures as futures
import json, re, sys, time
from pathlib import Path
scratch, dest = (Path(x) for x in sys.argv[1:3])
sys.path.insert(0,str(scratch/'packages'))
import ctranslate2, sentencepiece as spm
model_dir=scratch/'modelo'
model=ctranslate2.Translator(str(model_dir),device='cpu',compute_type='int8',intra_threads=2,inter_threads=3)
sp=spm.SentencePieceProcessor(model_file=str(model_dir/'sentencepiece.bpe.model'))
src=json.loads((scratch/'prosa.json').read_text(encoding='utf-8'))
keys, glossary=src['keys'],src['dictionary']
langs=['en','es','fr','de','it']
glossary.update({
 'Documentação':['Documentation','Documentación','Documentation','Dokumentation','Documentazione'],
 'Como funciona':['How it works','Cómo funciona','Fonctionnement','So funktioniert es','Come funziona'],
 'Campos':['Fields','Campos','Champs','Felder','Campi'],
 'Regras':['Rules','Reglas','Règles','Regeln','Regole'],
 'Exemplo':['Example','Ejemplo','Exemple','Beispiel','Esempio'],
 'Mais exemplos':['More examples','Más ejemplos','Autres exemples','Weitere Beispiele','Altri esempi'],
 'Operação':['Operation','Operación','Opération','Operation','Operazione'],
 'Ações':['Actions','Acciones','Actions','Aktionen','Azioni'],
 'Condições':['Conditions','Condiciones','Conditions','Bedingungen','Condizioni'],
 'Ação':['Action','Acción','Action','Aktion','Azione'],
 'Condição':['Condition','Condición','Condition','Bedingung','Condizione'],
 'Posição X':['X position','Posición X','Position X','X-Position','Posizione X'],
 'Posição Y':['Y position','Posición Y','Position Y','Y-Position','Posizione Y'],
 'Continue por aqui':['Keep exploring','Sigue explorando','Poursuivre','Weiterlesen','Continua a esplorare'],
 'Idioma da documentação':['Documentation language','Idioma de la documentación','Langue de la documentation','Sprache der Dokumentation','Lingua della documentazione'],
 'Idioma':['Language','Idioma','Langue','Sprache','Lingua'],
 'Personagem':['Player','Personaje','Personnage','Spielfigur','Personaggio'],
 'Marcador':['Marker','Marcador','Marqueur','Markierung','Indicatore'],
 'Aviso':['Notice','Aviso','Message','Hinweis','Avviso'],
 'Como usar':['How to use it','Cómo usarlo','Utilisation','Verwendung','Come si usa'],
 'Continue':['Continue']*5,
})
case_keys={k.casefold():k for k in glossary}
protected=re.compile(r'\x60[^\x60]+\x60|\b(?:camera|screen|personagem|scene|global|touch|game|time|math|render|random|terreno|system|sound|channel)\.\w+(?:\.\w+)*(?:\([^\n]*?\))?',re.I)
def prepare(s):
    saved=[]
    def park(m):
        saved.append(m.group(0))
        return f' [Z{len(saved)}] '
    return protected.sub(park,s),saved
def restore(output, tokens):
    for i,t in enumerate(tokens,1):
        form=rf'\[\s*[Zz]\s*{i}\s*\]'
        if not re.search(form,output):
            return None
        output=re.sub(form,lambda _:t,output,count=1)
    return output.strip()
def translate(lang):
    index=langs.index(lang)
    folder=dest/'locales'
    folder.mkdir(exist_ok=True)
    file=folder/(lang+'.js')
    cache={}
    if file.exists():
        prev=file.read_text(encoding='utf-8').partition('=')[2].strip().rstrip(';')
        cache=json.loads(prev)
    output={}
    pending=[]
    for original in keys:
        found=glossary.get(original) or glossary.get(case_keys.get(original.casefold()))
        if found:
            value=found[index]
            output[original]=value.upper() if original.isupper() else value
        elif original in cache:
            output[original]=cache[original]
        else:pending.append((original,*prepare(original)))
    print(lang,'glossary',len(output),'pending',len(pending),flush=True)
    pending.sort(key=lambda item: len(item[1]))
    start=time.monotonic()
    total_omitted=0
    def write():
        draft=file.with_suffix('.tmp')
        draft.write_text('window.CONTINUE_DICTIONARY = '+json.dumps(output,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
        draft.replace(file)
    for off in range(0,len(pending),72):
        batch=pending[off:off+72]
        encoded=[['__pt__',*sp.encode(text,out_type=str),'</s>'] for _,text,_ in batch]
        results=model.translate_batch(encoded,target_prefix=[[f'__{lang}__']]*len(batch),beam_size=1,batch_type='tokens',max_batch_size=1400,max_decoding_length=min(150,max(map(len,encoded))+24))
        for (original,_,tokens),result in zip(batch,results):
            text=restore(sp.decode(result.hypotheses[0][1:]),tokens)
            if text and (len(original)<=50 or len(text)>.31*len(original)):
                output[original]=text
            else: total_omitted+=1
        write()
        if off%216==0:print(lang,off+len(batch),round(time.monotonic()-start),'s',flush=True)
    write()
    print(lang,'complete',len(output),'omitted',total_omitted,flush=True)
with futures.ThreadPoolExecutor(max_workers=3) as pool:
    list(pool.map(translate,sys.argv[3:] or langs))
