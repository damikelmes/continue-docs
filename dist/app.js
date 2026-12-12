(() => {
  'use strict';
  const locale=window.CONTINUE_I18N;
  const translate=s=>locale?.text(s)??s;
  const localize=el=>locale?.localize(el);
  const R=window.CONTINUE_REFERENCE,I=window.CONTINUE_ICONS,G=window.CONTINUE_GUIDES,B=window.CONTINUE_BEHAVIOR_DETAILS;
  const $=s=>document.querySelector(s),main=$('#main');
  if(!R||!I||!G||!B){main.innerHTML='<h1>Não foi possível abrir a documentação.</h1><p>Confira se os arquivos do site estão na mesma pasta e recarregue a página.</p>';return;}
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const slug=s=>normalize(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const rich=s=>esc(translate(s)).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  const href=route=>'#'+route;
  const gm=new Map(G.map(x=>[x.id,x])),nm=new Map(R.nodes.map(x=>[x.id,x])),bm=new Map(R.behaviors.map(x=>[x.id,x])),em=new Map(R.expressions.map(x=>[x.id,x]));
  const themeNames={dark:['Escuro','Fundo preto e superfícies neutras.'],light:['Claro','Branco com detalhes suaves.'],rose:['Rosa suave','Um tom rosado e acolhedor.'],gray:['Cinza','Neutro, com contraste equilibrado.'],midnight:['Azul noturno','Azul profundo e detalhes claros.']};
  const behaviorGroupTitles=['Visual e animação','Movimento e toque','Colisão e física','Iluminação','Dados'];
  function icon(key,color='',classes=''){const d=I[key]||I['common/object'];const v=d.viewport||24;return `<svg class="icon ${esc(classes)}" viewBox="0 0 ${v} ${v}" aria-hidden="true" focusable="false" style="color:${esc(color||d.color)}">${d.strokes.map(s=>`<path d="${esc(s.d)}" fill="${s.fill?esc(s.color||'currentColor'):'none'}" stroke="${s.fill?'none':esc(s.color||'currentColor')}" stroke-width="${s.width}" opacity="${s.opacity}" ${s.transform?`transform="${esc(s.transform)}"`:''} stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</svg>`;}
  function iconBadge(key,color='',classes=''){return `<span class="icon-badge ${esc(classes)}" style="--item-color:${esc(color||I[key]?.color||'#A78BFA')}">${icon(key,color)}</span>`;}
  const chevron=()=>icon('common/chevron','', 'chevron');
  function hydrate(root=document){root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);el.removeAttribute('data-icon');});}
  function guideLink(id){const g=gm.get(id);return g?row(g.title,g.description,g.icon,g.color,'/guia/'+g.id):'';}
  function row(title,description,key,color,route,meta=''){return `<a class="row-link" href="${href(route)}">${iconBadge(key,color,'row-icon')}<span class="row-copy"><span class="row-title">${esc(title)}</span>${description?`<span class="row-hint">${esc(description)}</span>`:''}</span>${meta?`<span class="row-meta">${esc(meta)}</span>`:''}${chevron()}</a>`;}
  function nodeCard(id,showField=false){const n=nm.get(id);if(!n)return '';return `<a class="node-card" href="${href('/no/'+id)}" style="display:block"><div class="node-kind">${icon('common/chevron','', 'caret')}${n.kind==='condition'?'CONDIÇÃO':'AÇÃO'}</div><div class="node-content">${icon(n.icon,n.color)}<div><div class="node-title">${esc(n.title)}</div><div class="node-desc">${n.kind==='condition'?'Executa o próximo nó':'Uma mudança no jogo'}</div></div></div>${showField?`<div class="node-field">${icon('common/object','#A78BFA')}<span><small>OBJETOS</small>Personagem</span>${chevron()}</div>`:''}</a>`;}
  function navigation(){const groups=[['COMEÇAR',['primeiro-projeto','editor','fluxos','expressoes','testar']],['ENTENDA O JOGO',['objetos-instancias','cenas','scripts','comportamentos','propriedades-visuais','camadas','camera','variaveis','recursos','mapa-de-blocos','salvamento']]];
    const navGuides=ids=>ids.map(id=>{const g=gm.get(id);return `<a class="nav-link" href="${href('/guia/'+id)}">${icon(g.icon)}<span>${esc(g.title)}</span></a>`;}).join('');
    $('#navigation').innerHTML=groups.map(([label,ids])=>`<div class="nav-heading">${label}</div>${navGuides(ids)}`).join('')+`<div class="nav-heading">REFERÊNCIA</div>${[['comportamentos','Comportamentos','behavior/property-animation'],['acoes','Ações','script-node/action-create-object'],['condicoes','Condições','script-node/condition-object-clicked'],['expressoes','Expressões','common/calculator']].map(([id,label,key])=>`<a class="nav-link" href="${href('/'+id)}">${icon(key)}<span>${label}</span>${chevron()}</a>`).join('')}<div class="nav-heading">PROJETOS E JOGOS</div>${navGuides(['projeto-editavel','exportar','loja','conta'])}`;
  }
  function home(){return `<section class="manual-intro">
    <p class="eyebrow">Primeiros passos</p>
    <h1>Seu primeiro projeto</h1>
    <p class="lead">Comece com uma cena simples e teste seu jogo ainda no editor.</p>
    <ol class="manual-steps">
      <li>Crie um projeto</li>
      <li>Adicione um objeto à cena</li>
      <li><span>Toque em <strong>Iniciar</strong> para testar</span></li>
    </ol>
    <a class="button primary" href="#/guia/primeiro-projeto">Abrir o guia ${icon('common/arrow-right','#FFFFFF')}</a>
  </section>
  <nav class="manual-mobile-guides" aria-labelledby="manual-guides-title">
    <h2 id="manual-guides-title">Explore os guias</h2>
    <div class="group-list">${['editor','objetos-instancias','scripts','fluxos','expressoes'].map(guideLink).join('')}</div>
  </nav>`;}
  function definitions(items){return `<div class="definition-list">${items.map(([title,description,key='common/object',color=''])=>`<div class="definition-item"><h3>${iconBadge(key,color,'heading-icon')}<span>${esc(title)}</span></h3><p>${rich(description)}</p></div>`).join('')}</div>`;}
  function section(s){return `<section id="${esc(s.id||slug(s.title))}"><h2>${esc(s.title)}</h2>${(s.paragraphs||[]).map(p=>`<p>${rich(p)}</p>`).join('')}${s.steps?`<ol class="step-list">${s.steps.map(([title,p])=>`<li><h3>${esc(title)}</h3><p>${rich(p)}</p></li>`).join('')}</ol>`:''}${s.items?definitions(s.items):''}${s.bullets?`<ul>${s.bullets.map(p=>`<li>${rich(p)}</li>`).join('')}</ul>`:''}${s.example?example(s.example):''}${s.examples?(referenceExamples(s.examples)):''}${s.flow?workedFlow({flow:s.flow}):''}${s.note?`<aside class="callout">${icon('common/check')}<p>${rich(s.note)}</p></aside>`:''}${s.content||''}</section>`;}
  function referenceExamples(items){
    if(!items.length)return '';
    return example(items[0])+(items.length>1?`<details class="extra-examples"><summary>Mais exemplos</summary>${items.slice(1).map(example).join('')}</details>`:'');
  }
  function workedFlow(e){
    const current=e.flow.at(-1);
    const cards=e.flow.filter(id=>nm.has(id)).map(id=>{
      const node=nm.get(id);
      const fields=(e.settings||[]).filter(field=>(field.length===3?field[0]:current)===id).map(field=>{
        const [label,value]=field.slice(-2);
        const display=Array.isArray(value)||typeof value==='number'?'<code>'+esc(Array.isArray(value)?value[0]:value)+'</code>':esc(value);
        return `<div><dt>${esc(label)}</dt><dd>${display}</dd></div>`;
      }).join('');
      return `<div class="worked-node"><a class="flow-step" href="${href('/no/'+id)}">${icon(node.icon,node.color)}${esc(node.title)}</a>${fields?'<dl>'+fields+'</dl>':''}</div>`;
    });
    if(e.noCondition)cards.unshift('<div class="worked-node"><span class="flow-step">Fluxo sem condição</span></div>');
    return '<div class="mini-flow worked-flow">'+cards.join(icon('common/arrow-right'))+'</div>';
  }
  function example(e){return `<div class="example-box">${e.title?`<h3>${esc(e.title)}</h3>`:''}${e.intro?`<p>${rich(e.intro)}</p>`:''}${e.flow?workedFlow(e):''}${e.formula?`<code class="formula">${esc(e.formula)}</code>`:''}${e.parts?.length?`<dl class="example-parts">${e.parts.map(([part,meaning])=>`<div><dt><code>${esc(part)}</code></dt><dd>${rich(meaning)}</dd></div>`).join('')}</dl>`:''}${e.text?`<p>${rich(e.text)}</p>`:''}${e.resultHtml||''}</div>`;}
  function article(page){return `<div class="article-layout" style="--page-accent:${esc(page.color||'#A78BFA')}"><article class="article"><header class="article-header"><div class="article-kicker">${page.tag?`<span class="article-tag">${esc(page.tag)}</span>`:''}<span>${esc(page.kicker||page.group||'Guia de uso')}</span></div><div class="article-title">${iconBadge(page.icon,page.color,'title-icon')}<h1>${esc(page.title)}</h1><button class="icon-button copy-link" data-copy-link aria-label="Copiar link desta página" title="Copiar link">${icon('common/link')}</button></div><p class="lead">${rich(page.description)}</p></header>${page.platform?`<div class="platform-note">${esc(page.platform)}</div>`:''}${page.sections.map(section).join('')}${page.related?.length?`<section class="related"><h2>Continue por aqui</h2><div class="group-list">${page.related.map(guideLink).join('')}</div></section>`:''}</article></div>`;}
  function behaviorPage(b){
    const d=B[b.id];
    const usedBy={
      text:'action-set-text',tilemap:'action-tilemap-remove-cell',
      'particle-emitter':'action-burst-particles','gravity-body':'action-jump-object',
      collision:'condition-collision-started',raycast:'condition-raycast-started'
    }[b.id];
    const demos=scenariosByNode.get(usedBy)||[];
    return article({...b,tag:'Comportamento',kicker:behaviorGroupTitles[b.category],description:b.id==='light-blocker'?'Bloqueia luz e projeta sombras com o contorno escolhido.':b.description,sections:[
      {title:'Como funciona',paragraphs:[d.intro]},{title:'Campos',items:d.fields},
      {title:'Exemplo',examples:[{text:d.example},...demos]},
      {title:'Regras',bullets:d.rules}
    ],related:d.related});
  }
  const objectNode=n=>['objects','movement','appearance','animation','collision','raycast','particles','behaviors','text','tilemap'].includes(n.category)||(n.category==='touch'&&!n.id.startsWith('condition-screen-'))||['action-center-camera-on-object','condition-object-in-camera','condition-object-entered-camera','condition-object-exited-camera'].includes(n.id);
  function positionXPage(n, category) {
    const how = `<ul class="position-operations">
      <li><strong>Definir como 120</strong> → vai para X = 120</li>
      <li><strong>Somar 24</strong> → desloca 24 px à direita</li>
      <li><strong>Subtrair 24</strong> → desloca 24 px à esquerda</li>
      <li><strong>Multiplicar por 2</strong> → se X = 100, vai para X = 200</li>
      <li><strong>Dividir por 2</strong> → se X = 100, vai para X = 50</li>
    </ul>
    <p>${rich("**Somar** e **Subtrair** aplicam o deslocamento a cada execução.")}</p>
    <p class="position-note">Para movimento contínuo com velocidade, use <a class="inline-link" href="#/no/action-move-object-x">Mover em X</a>.</p>`;

    const fields = `<dl class="position-fields">
      <div><dt>Repetição</dt><dd>
        ${rich("**Sempre** executa enquanto o fluxo estiver ativo. **Uma única vez** executa uma vez por ativação. **Quantidade** abre **Quantidade de vezes**. **Por tempo** abre **Tempo (s)**.")}
      </dd></div>
      <div><dt>Objetos</dt><dd>Escolha um ou mais objetos do projeto. O campo Instâncias define quais cópias deles vão mudar.</dd></div>
      <div><dt>Instâncias</dt><dd>
        Use <strong>Todas as instâncias</strong> para afetar todas as cópias ou <strong>Da condição</strong> para usar só as instâncias verificadas pela condição do fluxo.
        <details class="position-extra">
          <summary>Outras formas de selecionar instâncias</summary>
          <ul class="position-field-options">
            <li><strong>Instância específica</strong> e <strong>Exceto a instância</strong> usam o <strong>Número da instância</strong> para incluir ou excluir uma cópia.</li>
            <li><strong>Número menor que</strong>, <strong>Número menor ou igual a</strong>, <strong>Número maior que</strong> e <strong>Número maior ou igual a</strong> comparam com o valor informado em <strong>Número da instância</strong>.</li>
            <li><strong>Entre números</strong> e <strong>Fora do intervalo</strong> usam <strong>Número mínimo</strong> e <strong>Número máximo</strong>. Entre números inclui os limites.</li>
            <li><strong>Números específicos</strong> abre <strong>Números das instâncias</strong>. Separe os números ou expressões com ponto e vírgula, como <code>1; 3</code>.</li>
            <li><strong>Primeira instância</strong>, <strong>Última instância</strong> e <strong>Uma instância aleatória</strong> escolhem uma cópia da lista atual.</li>
          </ul>
        </details>
      </dd></div>
      <div><dt>Operação</dt><dd>${rich("**Definir como** troca a coordenada. **Somar**, **Subtrair**, **Multiplicar** e **Dividir** usam o X atual. Dividir por zero mantém o X atual.")}</dd></div>
      <div><dt>Posição X</dt><dd>${rich("Informe um número ou uma expressão. A lupa abre a busca de expressões. O valor funciona como coordenada em **Definir como**, deslocamento em **Somar** ou **Subtrair** e fator em **Multiplicar** ou **Dividir**.")}</dd></div>
    </dl>`;
    const settings = (object, repeat, value) => [
      ['Repetição', repeat], ['Objetos', object], ['Instâncias', 'Todas as instâncias'],
      ['Operação', 'Definir como'], ['Posição X', value]
    ];
    const atStart = ['condition-scene-started', n.id];
    const examples = [
      {
        title: 'Colocar o Personagem em X = 120',
        flow: atStart,
        settings: settings('Personagem', 'Uma única vez', 120),
        text: 'Quando a cena começa, o Personagem vai para **X = 120**. A altura (Y) permanece igual.'
      },
      {
        title: 'Manter um marcador perto da borda da câmera',
        flow: [n.id], noCondition: true,
        settings: settings('Marcador', 'Sempre', ['camera.left + 24']),
        resultHtml: `<p>O Marcador fica 24 px à direita da borda esquerda da câmera, mesmo com a câmera se movendo. A ação só ajusta X. Para um placar fixo na tela, use uma <a class="inline-link" href="#/guia/camadas">camada fixa na tela</a>.</p>`
      },
      {
        title: 'Posicionar um Aviso ao lado do Personagem',
        flow: atStart,
        settings: settings('Aviso', 'Uma única vez', ['personagem.right + 24']),
        resultHtml: `<p>Se a borda direita do Personagem estiver em <code>X = 100</code>, o Aviso começa em <code>X = 124</code>. Use o nome do seu objeto na expressão.</p>
          <p>Se quiser que o Aviso acompanhe o Personagem na horizontal, coloque a ação em um fluxo sem condição e use <strong>Repetição → Sempre</strong>.</p>`
      }
    ];
    return article({
      ...n, tag: 'Ação', kicker: category.title,
      description: 'Muda a coordenada horizontal de um objeto, em pixels. O eixo Y permanece igual.',
      sections: [
        {title: 'Como funciona', content: how},
        {title: 'Campos', content: fields},
        {title: 'Exemplo', examples}
      ],
      related: ['fluxos', 'expressoes']
    });
  }
  function nodeFields(n, context){
    const card=window.CONTINUE_NODE_CARD_FIELDS?.[n.id];
    if(!card)return {items:context};
    const lookup=new Map(context.map(([title,description])=>[normalize(title),description]));
    const rows=card.map(([title,description,when])=>[title,lookup.get(normalize(title))||description,when]);
    const show=items=>'<dl class="position-fields">'+items.map(([title,description,when])=>'<div><dt>'+esc(title)+'</dt><dd>'+rich(description)+(when?'<small class="field-when">'+esc(when)+'</small>':'')+'</dd></div>').join('')+'</dl>';
    const standard=rows.filter(([, ,when])=>!when), extra=rows.filter(([, ,when])=>when);
    const missing=context.filter(([title])=>!rows.some(([name])=>normalize(name)===normalize(title))&&
      !['Objetos','Instâncias','Verificação','Camada','Escolher tecla','Som e canal','Comparação e valor'].includes(title));
    return {
      items:[],
      paragraphs:rows.length||missing.length?[]:['Este nó não tem campos próprios.'],
      content:show(standard)+(extra.length?'<details class="extra-examples conditional-fields"><summary>Campos que aparecem conforme a opção</summary>'+show(extra)+'</details>':'')+
        (missing.length?'<details class="extra-examples conditional-fields"><summary>Mais detalhes de configuração</summary>'+definitions(missing)+'</details>':'')
    };
  }

  const scenariosByNode=new Map();
  for(const {pages,steps,...example} of window.CONTINUE_NODE_SCENARIOS||[]){
    const flow=steps.map(([id])=>id);
    const settings=steps.flatMap(([id,fields])=>Object.entries(fields).map(([name,value])=>[id,name,value]));
    const demo={...example,flow,settings};
    for(const id of pages){
      if(!scenariosByNode.has(id))scenariosByNode.set(id,[]);
      scenariosByNode.get(id).push(demo);
    }
  }

  function nodePage(n){const category=R.categories.find(c=>c.id===n.category),condition=n.kind==='condition';let fields=[];
    if(n.id==='action-set-object-x')return positionXPage(n,category);
    if(objectNode(n))fields=[n.category==='tilemap'?['Mapa','Escolha o objeto que tem o Mapa de blocos que deseja usar.','behavior/tilemap','#34D399']:['Objetos','Escolha o modelo de objeto que participa da regra. Nos campos com seleção múltipla, você pode escolher vários.','common/object','#A78BFA'],[condition?'Verificação':'Instâncias',condition?'Escolha quais instâncias devem atender à regra. Qualquer instância e Todas as instâncias têm resultados diferentes.':'Escolha quais instâncias recebem a mudança. Os filtros permitem usar números e expressões.','instance/all','#38BDF8']];
    if(n.id==='action-create-object')fields=[['Objetos','Escolha um ou mais modelos para criar novas cópias.','common/object','#A78BFA'],['Quantidade','Informe quantas instâncias serão criadas por execução.','common/quantity','#60A5FA'],['Posição X e Y','Defina onde as novas instâncias aparecem. Os campos também aceitam expressões.','property/x','#60A5FA'],['Camada','Escolha em qual camada as instâncias serão criadas.','layer/stack','#FB923C']];
    if(n.id==='condition-object-flipped')fields.push(['Verificar e direção','Escolha Objeto, Sprite, Forma ou Texto e depois Horizontal ou Vertical.','flip-axis/horizontal','#34D399']);
    if(n.category==='layers')fields.push(['Camada','Escolha a camada que será alterada ou verificada. Os valores do card definem a regra.','layer/stack','#FB923C']);
    if(n.category==='sounds')fields.push(['Som e canal','Escolha o som do projeto e, quando disponível, o canal. O número do canal pode usar expressão.','common/sound','#22D3EE']);
    if(n.category==='keyboard')fields.push(['Tecla','Abra o seletor para escolher a tecla ou combinação. Confira os campos de tempo quando a condição os pedir.','script-node/condition-key-pressed','#60A5FA']);
    if(n.category==='variables')fields.push(['Variável','Escolha a origem e configure a variável ou a coleção de acordo com os campos do nó.','expression/scene-variable','#60A5FA']);
    fields.push(...window.CONTINUE_NODE_FIELD_GROUPS.filter(([ids])=>ids.includes(n.id)).flatMap(([,items])=>items));
    const detailed=window.CONTINUE_WORKED_REFERENCES[n.id];
    const described=scenariosByNode.get(n.id)||[];
    const worked=detailed||described.length?{
      ...detailed,
      examples:[...(detailed?.examples||[]),...described,...(window.CONTINUE_NODE_FIELD_EXAMPLES[n.id]||[])]
    }:null;
    if(worked){
      const guide={tilemap:'mapa-de-blocos',saving:'salvamento',camera:'camera',layers:'camadas'}[n.category];
      const first=worked.examples[0];
      const how=worked.how||(first.intro?[first.intro]:[condition
        ?'Coloque esta condição acima dos nós que dependem dela. Os próximos nós continuam quando a verificação for atendida.'
        :'Coloque a ação abaixo da condição que deve dispará-la. Confira a opção Repetição para controlar quantas vezes ela roda.']);
      const examples=!worked.how&&first.intro?[{...first,intro:''},...worked.examples.slice(1)]:worked.examples;
      const operations=worked.calculations?.map(([label,value,result])=>`<li><strong>${esc(label)}</strong> <code>${esc(value)}</code> → <code>${esc(result)}</code></li>`).join('');
      return article({...n,tag:condition?'Condição':'Ação',kicker:category.title,platform:n.category==='window'?'Recurso específico de Windows. A exportação para Windows ainda não está disponível nesta versão.':'',sections:[
        {title:'Como funciona',paragraphs:how,content:operations?'<ul class="position-operations">'+operations+'</ul>':''},
        {title:'Campos',...nodeFields(n,[...fields,...Object.entries(worked.fields||{})])},
        {title:'Exemplo',examples}
      ],related:[guide||'fluxos',objectNode(n)?'instancias':'scripts','expressoes']});
    }
    const custom=window.CONTINUE_NODE_EXAMPLES[n.id];
    const linked=custom?.[2]&&nm.has(custom[2])?custom[2]:null;
    const continuous=['action-move-object-x','action-move-object-y','action-move-object-angle','action-follow-object','action-orbit-object'].includes(n.id);
    const examples=window.CONTINUE_NODE_FIELD_EXAMPLES[n.id]||(custom?[{
      title:custom[0],
      text:custom[1]+(continuous?' No script da cena, coloque a ação em um fluxo sem condição e use Repetição → Sempre.':'')
    }]:[]);
    const rules=[];
    if(condition&&n.id==='condition-object-visible')rules.push('Consulta o estado de visibilidade do objeto. Use a condição de câmera para verificar o enquadramento.');
    if(condition&&fields.some(([title])=>title==='Verificação'))rules.push('A opção de verificação define se basta uma instância, se todas precisam atender ou se somente as selecionadas serão verificadas.');
    if(n.category==='raycast')rules.push('Escolha um raio existente no objeto. O nome identifica qual raio consultar.');
    if(n.category==='particles')rules.push('Um objeto pode ter vários efeitos. Confira o nome do efeito escolhido.');
    const how=condition
      ?'Coloque esta condição acima dos nós que dependem dela. Os próximos nós continuam quando a verificação for atendida.'
      :'Coloque a ação abaixo da condição que deve dispará-la. Confira a opção Repetição para controlar quantas vezes ela roda.';
    const sections=[{title:'Como funciona',paragraphs:[how],bullets:rules},
      {title:'Campos',...nodeFields(n,fields)},
      ...(examples.length?[{title:'Exemplo',examples:examples.map((e,i)=>i===0&&linked&&!continuous&&!window.CONTINUE_NODE_FIELD_EXAMPLES[n.id]
        ?{...e,flow:condition?[n.id,linked]:[linked,n.id]}:e)}]:[])];

    const guide={tilemap:'mapa-de-blocos',saving:'salvamento'}[n.category];
    return article({...n,tag:condition?'Condição':'Ação',kicker:category.title,platform:n.category==='window'?'Recurso específico de Windows. A exportação para Windows ainda não está disponível nesta versão.':'',sections,related:[guide||'fluxos',objectNode(n)?'instancias':'scripts','expressoes']});
  }
  const expressionSources={camera:"Lê valores da câmera da cena.",screen:"Lê valores da tela do aparelho.",render:"Lê a resolução em que o jogo é desenhado.",time:"Lê o tempo de execução do jogo.",game:"Lê uma medida do jogo em execução.",touch:"Lê os dados do toque."};
  const rayUses={
    hit:"Use para decidir se o raio encontrou algo. Por exemplo, compare com `1` para saber se há chão abaixo do personagem.",
    x:"Use para obter a posição horizontal do impacto. Verifique a detecção antes de usar essa posição.",
    y:"Use para obter a posição vertical do impacto. Verifique a detecção antes de usar essa posição.",
    distance:"Use para medir a distância da origem do raio até o impacto. Verifique a detecção antes de usar essa distância.",
    instance:"Use para saber qual instância o raio atingiu. O resultado `0` indica que não houve detecção.",
    normal_x:"Use para ler a parte horizontal da direção perpendicular à superfície atingida. Pode ajudar a orientar um efeito de impacto.",
    normal_y:"Use para ler a parte vertical da direção perpendicular à superfície atingida. Pode ajudar a orientar um efeito de impacto."
  };
  function expressionExamples(e){
    if(e.category==='tilemap'){
      const column=e.id==='tilemap-column',axis=column?'coluna':'linha',method=column?'column':'row',field=column?'Coluna (X)':'Linha (Y)';
      return {use:`Converte um ponto da cena na ${axis} da grade de um Mapa de blocos, mesmo se a célula estiver vazia. Use o resultado no campo ${field}.`,examples:[
        {title:'Célula tocada',formula:`terreno.tilemap.${method}(touch.x, touch.y)`,parts:[['terreno','Objeto que tem o Mapa de blocos.'],['tilemap','Consulta a grade do mapa.'],[method,`Retorna a ${axis} da célula.`],['touch.x','Posição horizontal do toque na cena.'],['touch.y','Posição vertical do toque na cena.']]},
        {title:'Célula onde está o personagem',formula:`terreno.tilemap.${method}(personagem.x, personagem.y)`,text:'Use as duas coordenadas do personagem na cena. O resultado considera a posição e as transformações de Terreno.'}
      ]};
    }
    const math=window.CONTINUE_MATH_EXAMPLES[e.id];
    if(math){
      const argNames={
        "math-min":["Primeiro valor.","Segundo valor."],"math-max":["Primeiro valor.","Segundo valor."],
        "math-clamp":["Valor a limitar.","Limite mínimo.","Limite máximo."],
        "math-pow":["Base da potência.","Expoente."],"math-mod":["Número que será dividido.","Divisor."],
        "math-lerp":["Valor de partida.","Valor de destino.","Progresso: 0 para o início e 1 para o fim."],
        "math-sin":["Ângulo em graus."],"math-cos":["Ângulo em graus."],"math-tan":["Ângulo em graus."],
        "random-int":["Menor inteiro que pode sair.","Maior inteiro que pode sair."],
        "random-float":["Limite inferior.","Limite superior."]
      }[e.id]||["Valor numérico usado na conta."];
      const examples=math.map(([formula,text],i)=>{
        if(i>0)return {formula,text};
        const [name,args]=formula.match(/^([^(]+)\(([^()]*)\)$/).slice(1);
        return {formula,text,parts:[[name,"Nome da função."],...args.split(",").map((arg,j)=>[arg.trim(),argNames[j]])]};
      });
      return {examples};
    }
    const token=e.token||(e.objectVariable?"personagem.variable.vida":e.id==="scene-variable"?"scene.variable.pontos":e.id==="global-variable"?"global.variable.moedas":"personagem."+e.property);
    const segments=token.split("."),first=segments[0],last=segments.at(-1);
    const basic=(parts=[],text)=>({formula:token,parts,text});
    if(e.dynamic==="ray"){
      const parts=[["personagem","O objeto que tem o raio."],["ray","Indica que você quer consultar um raio desse objeto."],["chao","O nome do raio no exemplo: Chão."],[last,e.description]];
      const example=last==="hit"?{formula:token+" * 100",parts:[...parts,["*","Multiplica o resultado da detecção."],["100","Valor pelo qual o resultado é multiplicado."]],text:"O resultado é `100` quando o raio detecta algo e `0` quando não detecta. Você pode usar esse resultado num campo de opacidade."}:basic(parts);
      return {use:rayUses[last]+" Troque Personagem e Chão pelos nomes do seu projeto.",examples:[example]};
    }
    if(e.dynamic==="sound"||e.dynamic==="channel"){
      const channel=e.dynamic==="channel";
      return {use:channel?"Indique o número do canal que você quer consultar.":"Indique o nome do som no seu projeto.",examples:[basic([[first,channel?"Consulta a reprodução em um canal.":"Consulta a reprodução de um som."],[segments[1],channel?"Número do canal usado neste exemplo.":"Nome do som usado neste exemplo."],[last,e.description]])]};
    }
    if(e.id==="scene-variable-count")return {examples:[{formula:'"pontos_" + scene.variables.count',parts:[["\"pontos_\"","O começo do nome, escrito como texto."],["+", "Junta o texto com o número."],["scene","A cena atual."],["variables","As variáveis dessa cena."],["count","A quantidade de variáveis." ]],text:"Com 3 variáveis, o resultado é `pontos_3`. Como a contagem pode voltar a um número anterior, não use esse exemplo como garantia de nome único."}]};
    if(e.objectVariable||e.id==="scene-variable"||e.id==="global-variable"){
      const source=e.objectVariable?"O objeto Personagem.":first==="scene"?"A cena atual.":"O projeto inteiro.";
      return {use:"Substitua o nome da variável pelo nome que você criou. Use o valor em um campo que aceite o tipo da variável.",examples:[basic([[first,source],["variable","Indica que você quer ler uma variável."],[last,"Nome da variável usada no exemplo."]])]};
    }
    const parts=[[first,e.property?"O objeto Personagem, usado como exemplo.":expressionSources[first]],[last,e.description]];
    if(e.id==="object-x"||e.id==="object-y"){
      const horizontal=e.id==="object-x",sign=horizontal?"+":"-";
      return {use:horizontal?"Use para ler a posição horizontal, não para mover o objeto.":"Use para ler a posição vertical. Valores menores ficam mais acima.",examples:[basic(parts,"Se Personagem está na coordenada `100` nesse eixo, a expressão retorna `100`."),{formula:token+" "+sign+" 24",parts:[...parts,[sign,horizontal?"Soma um deslocamento para a direita.":"Subtrai um deslocamento para cima."],["24","Distância em pixels."]],text:horizontal?"Use no campo Posição X de outro objeto para colocá-lo 24 px à direita de Personagem.":"Use no campo Posição Y de um aviso para colocá-lo 24 px acima de Personagem."}]};
    }
    if(e.id==="text-content")return {examples:[{formula:'"Mensagem: " + '+token,parts:[["\"Mensagem: \"","Texto fixo que aparece antes do conteúdo."],["+","Junta os dois textos."],...parts],text:"Se o conteúdo for `Oi`, o resultado é `Mensagem: Oi`."}]};
    if(e.id==="time-delta")return {examples:[{formula:"240 * time.delta",parts:[["240","Velocidade em unidades por segundo."],["*","Multiplica a velocidade pelo intervalo."],...parts],text:"O resultado é o deslocamento desta atualização. Não multiplique pelo tempo de novo se a ação já recebe velocidade."}]};
    return {examples:[basic(parts)]};
  }
  function expressionPage(e){
    const {use,examples}=expressionExamples(e),objectReference=!!(e.property||e.objectVariable);
    return article({...e,kicker:"Expressões · "+R.expressionCategories.find(c=>c.id===e.category).title,color:I[e.icon]?.color||"#A78BFA",sections:[
      {title:"Como funciona",paragraphs:[use||(objectReference?"Use o valor atual do objeto numa comparação ou num campo compatível. Substitua Personagem pelo nome do seu objeto.":"Use o resultado em uma comparação ou em um campo que aceite esse tipo de valor. Confira a unidade antes de fazer cálculos.")]},
      {title:examples.length===1?"Exemplo":"Exemplos",examples}
    ],related:["expressoes",e.category==="tilemap"?"mapa-de-blocos":e.category==="variables"?"variaveis":e.category==="camera"?"camera":objectReference?"instancias":"fluxos"]});
  }
  const catalogInfo={comportamentos:['Comportamentos','Adicione funções e combine o que o objeto precisa.','behavior/property-animation','#2DD4BF'],acoes:['Ações','Escolha o que deve mudar no jogo.','script-node/action-create-object','#4ADE80'],condicoes:['Condições','Defina quando o próximo nó pode continuar.','script-node/condition-object-clicked','#38BDF8'],expressoes:['Expressões','Use valores do jogo e cálculos nos campos.','common/calculator','#A78BFA']};
  let activeCatalog='',catalogQuery='';
  function catalogItems(type){return type==='comportamentos'?R.behaviors:type==='expressoes'?R.expressions:R.nodes.filter(n=>n.kind===(type==='condicoes'?'condition':'action'));}
  function catalogRoute(type,item){return type==='comportamentos'?'/comportamento/'+item.id:type==='expressoes'?'/expressao/'+item.id:'/no/'+item.id;}
  function catalogGroups(type){if(type==='comportamentos')return behaviorGroupTitles.map((title,id)=>({id,title,description:'',icon:R.behaviors.find(b=>b.category===id)?.icon,color:R.behaviors.find(b=>b.category===id)?.color}));
    if(type==='expressoes')return R.expressionCategories;
    return [...R.categories].sort((a,b)=>type==='acoes'?a.actionOrder-b.actionOrder:a.conditionOrder-b.conditionOrder);}
  let visibleCatalog=new Map();
  function catalogBody(type,query=''){visibleCatalog=new Map();const q=normalize(query.trim()),tokens=q.split(/\s+/).filter(Boolean);const items=catalogItems(type).filter(n=>tokens.every(t=>normalize(translate(n.title)+' '+translate(n.description)+' '+(n.search||'')).includes(t)));if(!items.length)return `<div class="empty-results">${icon('common/search')}Nenhum resultado para esta busca.<p>Tente outro nome ou uma palavra mais curta.</p></div>`;
    return catalogGroups(type).map(c=>{const children=items.filter(n=>n.category===c.id);if(!children.length)return '';visibleCatalog.set(String(c.id),children);return `<details class="catalog-group" data-category="${esc(c.id)}" ${q?'open':''}><summary>${icon(c.icon,c.color)}<span class="row-copy"><span class="group-title">${esc(c.title)}</span>${c.description?`<span class="group-description">${esc(c.description)}</span>`:''}</span><span class="group-count">${children.length}</span>${chevron()}</summary><div class="catalog-children">${q?catalogRows(type,children):''}</div></details>`;}).join('');}
  function catalogRows(type,items){return items.map(n=>row(n.title,n.description,n.icon,n.color,catalogRoute(type,n))).join('');}
  function catalog(type){activeCatalog=type;catalogQuery='';const [title,description,key,color]=catalogInfo[type];return `<header class="catalog-header"><div class="eyebrow">REFERÊNCIA</div><div class="article-title">${icon(key,color)}<h1>${title}</h1></div><p style="margin-top:17px">${description} Abra uma categoria para ver os itens.</p></header><label class="local-search">${icon('common/search')}<input type="search" id="catalog-search" placeholder="Buscar ${title.toLowerCase()}…" aria-label="Buscar ${title.toLowerCase()}" autocomplete="off"></label><div id="catalog-body">${catalogBody(type)}</div>${type==='expressoes'?'<aside class="callout">'+icon('common/search')+'<div><h3>Valores do seu projeto</h3><p>Na lupa do app, raios, sons e variáveis aparecem conforme você cria esses recursos.</p></div></aside>':''}`;}
  const positions=new Map();let currentRoute='',searchKind='all',restoreFocus=null,toastTimer;
  function routePath(){let route=location.hash.slice(1)||'/';try{route=decodeURIComponent(route);}catch{return '/';}return route.replace(/\/$/,'')||'/';}
  function routeMeta(route){const parts=route.split('/').filter(Boolean);if(!parts.length)return ['Início'];if(parts[0]==='guia')return ['Guias',gm.get(parts[1])?.title||'Página'];if(catalogInfo[parts[0]])return ['Referência',catalogInfo[parts[0]][0]];if(parts[0]==='comportamento')return ['Comportamentos',bm.get(parts[1])?.title||'Página'];if(parts[0]==='expressao')return ['Expressões',em.get(parts[1])?.title||'Página'];if(parts[0]==='no'){const n=nm.get(parts[1]);return [n?.kind==='condition'?'Condições':'Ações',n?.title||'Nó'];}return ['Documentação'];}
  function render(){if(settingsOpen())setSettingsOpen(false);const route=routePath();if(currentRoute)positions.set(currentRoute,scrollY);currentRoute=route;activeCatalog='';const [kind,id]=route.split('/').filter(Boolean);let title='Documentação';
    if(route==='/')main.innerHTML=home();else if(kind==='guia'&&gm.has(id)){const g=gm.get(id);main.innerHTML=article(g);title=g.title;}else if(catalogInfo[kind]&&!id){main.innerHTML=catalog(kind);title=catalogInfo[kind][0];}else if(kind==='comportamento'&&bm.has(id)){main.innerHTML=behaviorPage(bm.get(id));title=bm.get(id).title;}else if(kind==='no'&&nm.has(id)){main.innerHTML=nodePage(nm.get(id));title=nm.get(id).title;}else if(kind==='expressao'&&em.has(id)){main.innerHTML=expressionPage(em.get(id));title=em.get(id).title;}else main.innerHTML=article({title:'Página não encontrada',description:'Esse endereço não corresponde a uma página desta documentação.',icon:'common/search',sections:[{title:'Encontre o assunto',paragraphs:['Use a busca ou o menu para escolher um guia.']}],related:['primeiro-projeto']});
    localize(main);document.title=translate(title)+' · Continue';const crumbs=routeMeta(route);$('#breadcrumb').innerHTML=`<a href="#/">Documentação</a>${route==='/'?'':crumbs.map(t=>chevron()+`<span>${esc(t)}</span>`).join('')}`;
    $('#navigation').querySelectorAll('a').forEach(a=>{if(a.hash==='#'+route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    localize($("#breadcrumb"));closeNavigation();main.style.animation='none';void main.offsetHeight;main.style.animation='';document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,positions.get(route)||0);requestAnimationFrame(()=>document.documentElement.style.scrollBehavior='');main.focus({preventScroll:true});
  }
  function closeNavigation(){document.body.classList.remove('nav-open');$('.site-shell').inert=false;$('#nav-scrim').hidden=true;$('#menu-button').setAttribute('aria-expanded','false');$('#sidebar').removeAttribute('aria-modal');$('#sidebar').removeAttribute('role');if(matchMedia('(max-width:700px)').matches)$('#sidebar').inert=true;}
  function openNavigation(){document.body.classList.add('nav-open');$('.site-shell').inert=true;$('#nav-scrim').hidden=false;$('#menu-button').setAttribute('aria-expanded','true');$('#sidebar').inert=false;$('#sidebar').setAttribute('role','dialog');$('#sidebar').setAttribute('aria-modal','true');$('#sidebar a').focus();}
  function notify(text){const t=$('#toast');t.textContent=translate(text);t.classList.add('shown');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('shown'),2200);}
  function openDialog(id){
    const active=document.activeElement;
    if(document.body.classList.contains('nav-open'))closeNavigation();
    restoreFocus=active?.closest('#sidebar')&&matchMedia('(max-width:700px)').matches?$('#menu-button'):active;
    const dialog=$('#'+id);
    dialog.showModal();
    if(id==='search-dialog'){
      $('#search-input').value='';
      searchKind='all';
      updateSearch();
      $('#search-input').focus();
    }
  }
  const settingsPanel=$('#theme-dialog');
  const settingsTrigger=$('[data-settings-button]');
  function settingsOpen(){return document.body.classList.contains('settings-open');}
  function setSettingsOpen(open){
    if(open===settingsOpen())return;
    if(open)closeNavigation();
    settingsPanel.inert=!open;
    $('.site-shell').inert=open;
    $('#sidebar').inert=open||matchMedia('(max-width:700px)').matches;
    $('.skip').inert=open;
    settingsTrigger.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('settings-open',open);
    (open?settingsPanel:settingsTrigger).focus({preventScroll:true});
  }
  function closeDialog(id){const d=$('#'+id);if(d.open)d.close();}
  function theme(){return document.documentElement.dataset.theme;}
  function renderThemeOptions(){
    const options=$('#theme-options');
    options.innerHTML=Object.entries(themeNames).map(([id,[title,hint]])=>
      `<button class="theme-option" role="radio" aria-checked="${theme()===id}" data-set-theme="${id}">${icon('theme/'+id,'var(--sub)')}<span><strong>${esc(translate(title))}</strong><small>${esc(translate(hint))}</small></span><span class="theme-radio" aria-hidden="true"></span></button>`
    ).join('');
  }
  function selectTheme(option){
    const value=option.dataset.setTheme;
    if(value===theme()||!Object.hasOwn(themeNames,value))return;
    $('#theme-options [aria-checked="true"]')?.setAttribute('aria-checked','false');
    option.setAttribute('aria-checked','true');
    document.documentElement.dataset.theme=value;
    $('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    try{localStorage.setItem('continue-docs-theme',value);}catch{}
    option.focus();
  }
  const searchPages=[...G.map(g=>({route:'/guia/'+g.id,title:g.title,description:g.description,icon:g.icon,color:g.color,kind:'guide',kindLabel:'Guia'})),...R.behaviors.map(b=>({...b,route:'/comportamento/'+b.id,kind:'behavior',kindLabel:'Comportamento'})),...R.nodes.map(n=>({...n,route:'/no/'+n.id,kindLabel:n.kind==='condition'?'Condição':'Ação'})),...R.expressions.map(e=>({...e,route:'/expressao/'+e.id,kind:'expression',kindLabel:'Expressão'}))];
  function updateSearch(){const q=normalize($('#search-input').value.trim()),tokens=q.split(/\s+/).filter(Boolean);$('#search-filters').innerHTML=[['all','Tudo'],['guide','Guias'],['behavior','Comportamentos'],['action','Ações'],['condition','Condições'],['expression','Expressões']].map(([id,title])=>`<button data-search-kind="${id}" aria-pressed="${searchKind===id}">${title}</button>`).join('');
    let results=searchPages.filter(p=>(searchKind==='all'||p.kind===searchKind)&&tokens.every(t=>normalize(translate(p.title)+' '+translate(p.description)+' '+(p.search||'')).includes(t)));
    if(q)results.sort((a,b)=>(normalize(translate(a.title))===q?-20:normalize(translate(a.title)).startsWith(q)?-10:normalize(translate(a.title)).includes(q)?-5:0)-(normalize(translate(b.title))===q?-20:normalize(translate(b.title)).startsWith(q)?-10:normalize(translate(b.title)).includes(q)?-5:0));
    else results=results.filter(p=>p.kind==='guide');
    $('#search-results').innerHTML=results.length?results.slice(0,14).map(p=>`<a class="search-result" href="${href(p.route)}">${icon(p.icon,p.color)}<span><strong>${esc(p.title)}</strong><small>${esc(translate(p.kindLabel))} · ${esc(translate(p.description))}</small></span>${chevron()}</a>`).join(''):`<div class="empty-results">${icon('common/search')}Nenhum resultado.<p>Tente uma palavra como câmera, colisão ou variável.</p></div>`;
    localize($("#search-filters"));localize($("#search-results"));
  }
  let searchTimer;
  document.addEventListener('click',async e=>{const target=e.target.closest('button,a');if(!target)return;
    if(target.classList.contains('skip')){e.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({behavior:'auto'});return;}
    if(target.hasAttribute('data-search')){openDialog('search-dialog');return;}
    if(target.hasAttribute('data-settings-button')){setSettingsOpen(true);return;}
    if(target.hasAttribute('data-close-settings')){setSettingsOpen(false);return;}
    if(target.dataset.closeDialog){closeDialog(target.dataset.closeDialog);return;}
    if(target.dataset.setTheme){selectTheme(target);return;}
    if(target.dataset.searchKind){searchKind=target.dataset.searchKind;updateSearch();$('#search-filters [data-search-kind="'+searchKind+'"]').focus();return;}
    if(target.hasAttribute('data-copy-link')){try{await navigator.clipboard.writeText(location.href);notify('Link copiado.');}catch{notify('Não foi possível copiar o link.');}return;}
    if(target.tagName==='A'&&target.hash.startsWith('#/')){if($('#search-dialog').open)closeDialog('search-dialog');if(target.hash==='#'+currentRoute){closeNavigation();document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,0);document.documentElement.style.scrollBehavior='';}}
  });
  document.addEventListener('input',e=>{if(e.target.id==='search-input'){clearTimeout(searchTimer);searchTimer=setTimeout(updateSearch,70);}if(e.target.id==='catalog-search'){catalogQuery=e.target.value;$('#catalog-body').innerHTML=catalogBody(activeCatalog,catalogQuery);localize($("#catalog-body"));}});
  document.addEventListener('toggle',e=>{if(!e.target.matches?.('details.catalog-group')||!e.target.open)return;const container=e.target.querySelector('.catalog-children');if(!container.children.length){container.innerHTML=catalogRows(activeCatalog,visibleCatalog.get(e.target.dataset.category)||[]);localize(container);}},true);
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!settingsOpen()){e.preventDefault();if($('#search-dialog').open)closeDialog('search-dialog');else openDialog('search-dialog');}
    if(settingsOpen()){
      if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();setSettingsOpen(false);return;}
      if(e.key==='Tab'){
        const controls=[...settingsPanel.querySelectorAll('button,select')];
        const edge=e.shiftKey?controls[0]:controls.at(-1);
        if(document.activeElement===edge||document.activeElement===settingsPanel){
          e.preventDefault();
          (e.shiftKey?controls.at(-1):controls[0]).focus();
        }
      }
    }
    if(e.key==='Escape'&&document.body.classList.contains('nav-open')){closeNavigation();$('#menu-button').focus();}
    if(settingsOpen()&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){const options=[...$('#theme-options').querySelectorAll('button')];const i=options.indexOf(document.activeElement);if(i>=0){e.preventDefault();const forward=e.key==='ArrowDown'||e.key==='ArrowRight';options[(i+(forward?1:options.length-1))%options.length].click();}}
    if($('#search-dialog').open&&['ArrowDown','ArrowUp'].includes(e.key)){const rows=[...$('#search-results').querySelectorAll('a')];if(rows.length){e.preventDefault();const i=rows.indexOf(document.activeElement),next=e.key==='ArrowDown'?Math.min(rows.length-1,i+1):i-1;if(next<0)$('#search-input').focus();else rows[next].focus();}}
    if(e.key==='Tab'&&document.body.classList.contains('nav-open')){const focusable=[...$('#sidebar').querySelectorAll('a,button,summary')].filter(el=>el.offsetParent!==null);const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
  });
  for(const d of document.querySelectorAll('dialog')){d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});d.addEventListener('close',()=>{restoreFocus?.focus?.({preventScroll:true});});}
  $('#settings-scrim').addEventListener('click',()=>setSettingsOpen(false));
  $('#menu-button').addEventListener('click',()=>document.body.classList.contains('nav-open')?closeNavigation():openNavigation());$('#nav-scrim').addEventListener('click',closeNavigation);
  matchMedia('(max-width:700px)').addEventListener('change',e=>{if(!settingsOpen()){closeNavigation();$('#sidebar').inert=e.matches;}});
  locale?.initialize();renderThemeOptions();window.addEventListener('hashchange',render);navigation();localize($("#navigation"));hydrate();render();
})();
