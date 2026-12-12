window.CONTINUE_NODE_EXAMPLES = {
  "action-create-object":["Crie um inimigo no começo da fase.","Escolha Inimigo no campo de objetos, informe X e Y e use quantidade 1. Conecte a ação depois de Cena começou.","condition-scene-started"],
  "action-delete-object":["Remova uma moeda ao coletá-la.","Use uma condição de contato para identificar a coleta e exclua a instância da moeda escolhida no card.","condition-collision-started"],
  "action-persist-object":["Mantenha o personagem ao trocar de cena.","Escolha o objeto e as instâncias que devem ser levados entre as cenas. Use a ação antes da troca.","condition-scene-started"],
  "action-set-object-x":["Coloque o objeto no centro horizontal da câmera.","Escolha o objeto e use camera.x no campo de posição X. Essa ação define uma posição, não uma velocidade.","condition-scene-started"],
  "action-set-object-y":["Alinhe um objeto com uma posição vertical.","Escolha o objeto e informe o valor do campo Y. Uma expressão como camera.y usa o centro vertical da câmera.","condition-scene-started"],
  "action-move-object-x":["Mova uma plataforma para a direita.","Escolha Plataforma e defina uma velocidade positiva. Ajuste aceleração e desaceleração para mudar a resposta do movimento.","condition-scene-started"],
  "action-move-object-y":["Faça um elevador se mover na vertical.","Escolha o objeto e ajuste a velocidade no eixo Y. Use o sinal da velocidade para escolher o sentido.","condition-scene-started"],
  "action-move-object-angle":["Mova um projétil em uma direção.","Escolha o projétil, o ângulo e a velocidade. O card calcula o deslocamento na direção informada.","condition-scene-started"],
  "action-rotate-object":["Gire a imagem de uma roda.","Escolha Roda e selecione Sprite como alvo. Assim, apenas a imagem gira; a transformação principal e a colisão não precisam girar.","condition-scene-started"],
  "action-follow-object":["Faça um companheiro acompanhar o personagem.","Escolha o objeto que segue, o objeto seguido e a distância. Use o seletor de direção para limitar o movimento quando precisar.","condition-scene-started"],
  "action-orbit-object":["Faça uma lua girar em volta de um planeta.","Escolha a lua como objeto e o planeta como centro. Ajuste o raio e a velocidade angular da órbita.","condition-scene-started"],
  "action-shake-object":["Dê uma resposta visual a um impacto.","Em Colisão começou, selecione Caixa e Chão. Depois, escolha Caixa no tremor e configure uma única execução para dar resposta ao contato.","condition-collision-started"],
  "action-set-gravity-direction":["Mude a gravidade durante a fase.","Escolha os objetos com física e a direção da gravidade. Use Personalizado quando precisar informar um ângulo.","condition-object-clicked"],
  "action-apply-body-force":["Empurre uma caixa fisicamente.","Escolha a caixa com Objeto com física e defina os componentes da força em X e Y.","condition-object-pressed"],
  "action-apply-body-impulse":["Dê um empurrão instantâneo em uma bola.","Escolha a bola com física e informe o impulso. Use quando quiser uma mudança física pontual, em vez de uma força contínua.","condition-object-clicked"],
  "action-apply-body-torque":["Aplique uma força de rotação.","Escolha um objeto com física e informe o torque. Confira se a rotação do corpo não está travada.","condition-object-pressed"],
  "action-set-object-opacity":["Deixe uma imagem parcialmente transparente.","Escolha o objeto e defina uma opacidade como 40. O valor 100 mantém a opacidade completa.","condition-scene-started"],
  "action-set-object-tint":["Mude a tonalidade de um objeto.","Escolha o objeto e a cor. Nos campos de expressão RGB, use três componentes separados por ponto e vírgula.","condition-object-clicked"],
  "action-set-object-width":["Aumente a largura de uma plataforma.","Escolha a plataforma e ajuste apenas a largura. Confira o resultado visual e a colisão usada por ela.","condition-scene-started"],
  "action-set-object-height":["Ajuste a altura de um elemento.","Escolha o objeto e informe a altura desejada. Para multiplicar o tamanho, use as ações de escala.","condition-scene-started"],
  "action-set-object-scale":["Amplie um objeto por igual.","Escolha o objeto e informe a escala geral. As ações Escala X e Escala Y ajustam um único eixo.","condition-object-clicked"],
  "action-flip-object":["Vire um personagem para o outro lado.","Escolha Objeto, Sprite, Forma ou Texto, ajuste a direção e o lado. Use a animação instantânea ou uma opção animada.","condition-object-clicked"],
  "action-set-object-sprite":["Troque a imagem de um botão.","Escolha o objeto e a imagem das Imagens do projeto. Use outra imagem para representar o novo estado.","condition-object-clicked"],
  "action-show-object":["Mostre uma mensagem escondida.","Escolha a instância do objeto de aviso. Ela passa a ter o estado visível.","condition-object-clicked"],
  "action-hide-object":["Esconda um aviso depois de uma interação.","Escolha o objeto de aviso. A instância continua existindo na cena, mas seu estado de visibilidade muda.","condition-object-clicked"],
  "action-transition-object-property":["Faça uma propriedade chegar a outro valor.","Escolha o objeto, a propriedade, os valores inicial e final e o tipo de animação. Ajuste os campos de movimento mostrados pelo card.","condition-object-clicked"],
  "action-center-camera-on-object":["Faça a câmera acompanhar o personagem.","Escolha o personagem e a instância. No acompanhamento, escolha Fixo no objeto, Suave, Mola ou Velocidade constante.","condition-scene-started"],
  "action-set-camera-zoom":["Aproxime o enquadramento.","Altere o zoom da câmera e escolha uma mudança instantânea ou animada. A velocidade controla a aproximação na opção animada.","condition-object-clicked"],
  "action-shake-camera":["Faça a tela tremer após um impacto.","Em Colisão começou, selecione Personagem e Chão. Depois, ajuste a intensidade do tremor da câmera e execute uma vez por contato.","condition-collision-started"],
  "action-change-scene":["Abra a fase ao tocar em Jogar.","Escolha a cena de destino e a transição. Conecte a ação a uma condição de toque do botão.","condition-object-clicked"],
  "action-restart-scene":["Recomece a fase atual.","Use esta ação em uma regra de tentar novamente. Confira as opções do card para o estado da cena.","condition-object-clicked"],
  "action-play-sound":["Toque um efeito de botão.","Escolha o som da biblioteca e um canal. Ajuste a repetição e as opções de reprodução conforme precisar.","condition-object-clicked"],
  "action-fade-sound-volume":["Diminua a música aos poucos.","Escolha o som ou canal e ajuste a transição de volume. Use para uma saída de cena sem cortar a música de repente.","condition-object-clicked"],
  "action-set-text":["Atualize a pontuação na tela.","Escolha o objeto com Texto e altere seu conteúdo. Use o modo de valor adequado para um texto fixo ou uma expressão.","condition-object-clicked"],
  "condition-scene-started":["Monte a fase quando a cena começar.","Conecte Criar objeto abaixo para colocar uma instância no início da cena.","action-create-object"],
  "condition-object-visible":["Verifique se algum aviso está visível.","Escolha Aviso e Qualquer instância. Depois, conecte Mudar opacidade e use 40 para destacar o resultado. Se quiser exigir todas as cópias, escolha Todas as instâncias.","action-set-object-opacity"],
  "condition-object-flipped":["Confira se o sprite está virado.","Escolha Personagem, selecione Sprite em Verificar e escolha Horizontal ou Vertical. Em seguida, conecte Mostrar objeto com o alvo Indicador.","action-show-object"],
  "condition-object-exists":["Só continue se o inimigo ainda existir.","Escolha Inimigo e deixe Qualquer instância. Conecte Mostrar objeto para exibir o Indicador enquanto houver um inimigo.","action-show-object"],
  "condition-object-clicked":["Responda ao começo de um toque.","Escolha um botão. Conecte a ação que deve acontecer quando o toque começar, como tocar um som.","action-play-sound"],
  "condition-object-pressed":["Mantenha uma ação enquanto o botão está pressionado.","Escolha o botão Direita na condição. Em Mover em X, selecione Personagem, use uma velocidade positiva e deixe Repetição em Sempre.","action-move-object-x"],
  "condition-object-dragging":["Mostre uma ajuda durante o arrasto.","Escolha Peça, que tem Arrastar e soltar. Conecte Mostrar objeto e selecione Ajuda para exibi-la durante o arrasto.","action-show-object"],
  "condition-compare-numbers":["Compare uma pontuação com uma meta.","Use a expressão da pontuação em Valor A, escolha a comparação e informe a meta em Valor B.","action-show-object"],
  "condition-every-seconds":["Crie algo em intervalos.","Defina o intervalo e conecte Criar objeto abaixo. Confira a quantidade para não criar mais instâncias do que pretende.","action-create-object"],
  "condition-object-property-compare":["Veja se um objeto chegou a uma posição.","Escolha Personagem, selecione Posição X e use Maior ou igual a 120. Conecte Mostrar objeto para exibir o Aviso quando ele chegar ao ponto.","action-show-object"],
  "condition-object-property-changed":["Responda quando uma propriedade mudar.","Observe a propriedade Posição X de Personagem. Conecte Mostrar objeto com o alvo Indicador para ver quando X mudar.","action-show-object"],
  "condition-object-in-camera":["Verifique se um inimigo aparece no enquadramento.","Escolha Inimigo e use o modo Qualquer parte. Conecte Mostrar objeto para exibir um Aviso quando alguma parte do Inimigo estiver no enquadramento.","action-show-object"],
  "condition-group":["Exija duas regras ao mesmo tempo.","Escolha Todas (E) e adicione duas condições ao grupo. Os nós abaixo continuam quando as duas forem verdadeiras.","action-show-object"]
};
window.CONTINUE_MATH_EXAMPLES = {
  "math-trunc":[["math.trunc(7.9)","Retorna 7, removendo as casas decimais."],["math.trunc(-7.9)","Retorna -7. Truncar não é o mesmo que arredondar para baixo."]],
  "math-round":[["math.round(7.8)","Retorna 8, o inteiro mais próximo."],["math.round(7.2)","Retorna 7."]],
  "math-floor":[["math.floor(7.8)","Retorna 7."],["math.floor(-7.2)","Retorna -8, que não ultrapassa o valor."]],
  "math-ceil":[["math.ceil(7.2)","Retorna 8."],["math.ceil(-7.2)","Retorna -7."]],
  "math-abs":[["math.abs(-12)","Retorna 12, sem o sinal negativo."],["math.abs(personagem.x - camera.x)","Obtém a distância horizontal em relação ao centro da câmera, sem considerar o lado."]],
  "math-min":[["math.min(30, 50)","Retorna 30, o menor valor."],["math.min(global.variable.pontos, 100)","Limita o valor de cima em 100. Use a referência inserida pela lupa no seu projeto."]],
  "math-max":[["math.max(30, 50)","Retorna 50, o maior valor."],["math.max(personagem.variable.vida - 1, 0)","Calcula uma perda de vida sem deixar o resultado abaixo de zero."]],
  "math-clamp":[["math.clamp(140, 0, 100)","Retorna 100, porque o valor ultrapassou o máximo."],["math.clamp(-10, 0, 100)","Retorna 0, porque o valor ficou abaixo do mínimo."]],
  "math-sqrt":[["math.sqrt(81)","Retorna 9."],["math.sqrt(16 + 9)","Calcula a raiz de 25 e retorna 5."]],
  "math-pow":[["math.pow(2, 3)","Retorna 8."],["math.pow(5, 2)","Retorna 25, o quadrado de 5."]],
  "math-mod":[["math.mod(11, 4)","Retorna 3, o resto da divisão."],["math.mod(8, 4)","Retorna 0, porque a divisão é exata."]],
  "math-sin":[["math.sin(90)","Retorna 1. O ângulo é informado em graus."],["math.sin(time.elapsed * 90) * 20","Produz uma oscilação entre -20 e 20 ao longo do tempo."]],
  "math-cos":[["math.cos(0)","Retorna 1."],["math.cos(time.elapsed * 90) * 40","Produz uma oscilação que pode ser usada em uma posição."]],
  "math-tan":[["math.tan(0)","Retorna 0."],["math.tan(45)","Retorna aproximadamente 1. Evite ângulos em que a tangente não tem um valor finito."]],
  "math-lerp":[["math.lerp(0, 100, 0.5)","Retorna 50, o ponto no meio do caminho."],["math.lerp(20, 60, 0.25)","Retorna 30. O progresso de 0 a 1 escolhe a posição entre os dois valores."]],
  "random-int":[["random.int(1, 6)","Sorteia um número inteiro de 1 a 6."],["random.int(0, 100)","Sorteia um inteiro incluindo 0 e 100."]],
  "random-float":[["random.float(0, 1)","Sorteia um valor decimal entre os limites."],["random.float(80, 120)","Pode variar uma velocidade ou outro valor numérico."]]
};
window.CONTINUE_NODE_FIELD_GROUPS = [
  [['action-set-object-x'], [['Posição X', 'Define a coordenada horizontal. Use um número, como `120`, ou uma expressão como `personagem.x + 24` para posicionar o alvo 24 px à direita de Personagem.', 'property/x']]],
  [['action-set-object-y'], [['Posição Y', 'Define a coordenada vertical. Use um número, como `80`, ou `personagem.y - 24` para colocar o alvo 24 px acima de Personagem.', 'property/y']]],
  [['action-move-object-x','action-move-object-y','action-move-object-angle','action-follow-object'], [['Velocidade', 'Controla quanto o objeto se move por segundo. Nas ações por eixo, o sinal indica o sentido.', 'property/speed'],['Aceleração', 'Controla a rapidez com que o movimento ganha velocidade.', 'property/acceleration'],['Desaceleração', 'Controla a rapidez com que o movimento perde velocidade.', 'property/speed']]],
  [['action-move-object-angle'], [['Ângulo', 'Define a direção do movimento em graus. Use uma expressão se a direção precisar mudar durante o jogo.', 'expression/object-movement-angle']]],
  [['action-set-object-width','action-set-object-height'], [['Medida em pixels', 'Define a largura ou a altura, conforme a ação. Use um número fixo ou a medida de outro objeto, como `personagem.width`.', 'property/width']]],
  [['action-set-object-scale','action-set-object-scale-x','action-set-object-scale-y'], [['Escala', 'Multiplicador do tamanho: `1` mantém o tamanho original, `0.5` reduz à metade e `2` dobra. Os campos X e Y mudam somente o eixo escolhido.', 'property/scale']]],
  [['action-set-object-opacity','action-set-text-opacity'], [['Opacidade', 'Vai de `0` (invisível) a `100` (opaco). Use uma expressão quando a opacidade depender de outra propriedade, variável ou condição do jogo.', 'property/opacity']]],
  [['action-rotate-object'], [['Alvo da rotação', 'Escolha se a rotação afeta o Objeto, o Sprite ou a Forma. A rotação apenas do Sprite não gira a colisão do objeto.', 'property/rotation'],['Rotação', 'Valor em graus. Confira o operador do campo: somar `1` a cada atualização faz girar; definir `1` mantém o mesmo ângulo.', 'expression/object-movement-angle']]],
  [['action-set-object-z-index'], [['Ordem Z', 'Define a ordem do objeto em relação a outros objetos da camada. Um valor maior fica na frente, respeitando a ordem das camadas.', 'layer/stack']]],
  [['condition-compare-numbers'], [['Valor A', 'É o número do lado esquerdo da comparação. Pode ser fixo ou vir de uma expressão, como `personagem.x`.', 'script-node/condition-compare-numbers'],['Comparação', 'Escolha a relação a verificar: igual, diferente, maior, menor, maior ou igual ou menor ou igual.', 'script-node/condition-compare-numbers'],['Valor B', 'É o número do lado direito. Pode ser um limite fixo, uma variável ou uma propriedade, como `camera.right`.', 'script-node/condition-compare-numbers']]],
  [['condition-object-property-compare','condition-object-property-changed'], [['Propriedade', 'Escolha qual valor do objeto a condição vai ler. O campo não altera o objeto.', 'common/object']]],
  [['condition-object-property-compare'], [['Comparação e valor', 'Escolha a relação e informe com o que a propriedade será comparada. Um campo numérico pode usar uma expressão. Para tonalidade, a comparação é por cor igual ou diferente.', 'script-node/condition-compare-numbers']]],
  [['condition-every-seconds'], [['Intervalo', 'Tempo em segundos entre as execuções. Use `2` para liberar os nós abaixo de dois em dois segundos.', 'execution/duration']]],
  [['condition-wait-seconds'], [['Tempo de espera', 'Tempo em segundos antes de continuar. Use `0.5` para esperar meio segundo.', 'execution/duration']]],
  [['condition-random-chance'], [['Chance', 'Probabilidade de a condição ser atendida, de `0` a `100`. Com `25`, cada avaliação tem 25% de chance; não significa que uma a cada quatro vai acontecer.', 'script-node/condition-random-chance']]],
  [['action-set-text'], [['Texto', 'Escreva o texto fixo entre aspas. Use `+` para juntar uma frase a um valor da cena, como `"Pontos: " + scene.variable.pontos`.', 'behavior/text']]],
  [['action-set-text-font'], [['Fonte', 'Escolha a fonte que o comportamento Texto vai usar.', 'behavior/text']]],
  [['condition-group'], [['Liberar quando', 'Escolha se todas as condições precisam ser verdadeiras ou se basta que uma delas seja verdadeira. Adicione as condições dentro do grupo.', 'common/flow']]],
  [['action-tilemap-place-cell','action-tilemap-remove-cell','action-tilemap-set-cell-collision','condition-tilemap-has-cell','condition-tilemap-cell-is','condition-tilemap-cell-collision-enabled'], [
    ['Coluna (X)', 'Coordenada horizontal da célula. Use um inteiro, como `-2`, ou uma expressão, como `terreno.tilemap.column(touch.x, touch.y)`.', 'expression/tilemap-column'],
    ['Linha (Y)', 'Coordenada vertical da célula. Use um inteiro, como `0`, ou a expressão `terreno.tilemap.row(touch.x, touch.y)`. Não informe a posição em pixels diretamente.', 'expression/tilemap-row']]],
  [['action-tilemap-place-cell','condition-tilemap-cell-is'], [
    ['Origem do bloco', 'Escolha um tileset ou um bloco individual do mapa selecionado.', 'behavior/tilemap'],
    ['ID do bloco', 'Aparece quando a origem é um tileset. Aceita um ID numérico, um nome entre aspas ou uma expressão. Só procura no tileset selecionado.', 'behavior/tilemap']]],
  [['action-tilemap-set-cell-collision'], [['Colisão do bloco', 'Escolha Usar a do bloco para restaurar a configuração original ou Desativada para desligar a colisão dessa célula.', 'behavior/collision']]],
  [['action-save-scene','action-load-saved-scene','action-save-value','action-load-value','action-delete-saved-scene','action-delete-saved-value','condition-saved-scene-exists','condition-saved-value-exists','condition-scene-saved','condition-saved-scene-loaded','condition-value-saved','condition-value-loaded'], [
    ['Salvamento', 'Nome com que você identifica o registro. Pode escrever Principal sem aspas ou calcular um nome, como `"Partida_" + scene.variable.numero`. Use o mesmo nome ao consultar, carregar ou excluir.', 'script-node/action-save-scene']]],
  [['action-save-value','action-load-value','action-delete-saved-value','condition-saved-value-exists','condition-value-saved','condition-value-loaded'], [
    ['Nome do valor', 'Identifica um valor dentro do salvamento, por exemplo Recorde. Use o mesmo nome em todos os nós que acessam esse valor.', 'expression/scene-variable']]],
  [['action-save-value'], [['Valor', 'Informe o que guardar, como `120`, `"Fase 2"`, `true` ou uma referência como `global.variable.recorde`. Para guardar uma lista ou matriz, informe a referência da coleção.', 'common/calculator']]],
  [['action-load-value'], [
    ['Origem da variável', 'Escolha onde colocar o resultado: Cena, Global ou Objeto. Para Objeto, selecione também os objetos e instâncias que recebem o valor.', 'expression/global-variable'],
    ['Variável', 'Escolha uma variável já existente do mesmo tipo do valor salvo. Listas e matrizes também precisam do mesmo tipo de item.', 'expression/scene-variable']]]
];
window.CONTINUE_NODE_FIELD_EXAMPLES = {
  'action-set-object-x': [{title:'Posição fixa',formula:'120',text:'Com o operador de definir, o alvo vai para X = 120; Y não muda.'},{title:'Posição relativa a outro objeto',formula:'personagem.x + 24',parts:[['personagem','Objeto usado como referência.'],['x','Posição horizontal desse objeto.'],['+','Soma um deslocamento.'],['24','Distância em pixels para a direita.']],text:'Se Personagem está em X = 100, o alvo vai para X = 124.'}],
  'action-set-object-y': [{title:'Acompanhar a altura do personagem',formula:'personagem.y - 24',parts:[['personagem','Objeto que serve de referência.'],['y','Posição vertical desse objeto.'],['-','Subtrai o deslocamento.'],['24','Distância em pixels para cima.']],text:'Em um fluxo sem condição, selecione Aviso e use Definir como com Repetição em Sempre. O Aviso acompanha o Personagem a 24 px acima no eixo Y.'}],
  'condition-compare-numbers': [{title:'Detectar quando o personagem sai pela direita',formula:'personagem.x > camera.right',parts:[['personagem.x','Use esta expressão no Valor A. Ela lê a posição X de Personagem.'],['>','Escolha Maior que no seletor Comparação.'],['camera.right','Use esta expressão no Valor B. Ela lê a posição da borda direita da câmera.']],text:'O sinal é uma ilustração da regra. No card, preencha os dois campos separados; não cole a fórmula inteira em um deles.'}],
  'action-set-text': [{title:'Mostrar a pontuação',formula:'"Pontos: " + scene.variable.pontos',parts:[['"Pontos: "','Texto fixo, com um espaço no fim.'],['+','Junta o texto à pontuação.'],['scene','A cena atual.'],['variable','Indica que a próxima parte é uma variável.'],['pontos','Nome da variável de cena.']],text:'Se a variável vale 12, o objeto mostra `Pontos: 12`.'}],
  'action-create-object': [{title:'Criar um projétil à frente do personagem',formula:'personagem.right + 8',parts:[['personagem.right','Borda direita do personagem. Use a expressão no campo Posição X.'],['+ 8','Acrescenta um espaço de 8 px à direita.']],text:'No campo Posição Y, use `personagem.y` para partir da altura do personagem. Use Quantidade = 1 para criar um único projétil.'}],
  'action-set-object-opacity': [{title:'Mostrar um aviso quando o raio detectar algo',formula:'personagem.ray.chao.hit * 100',text:'Use no campo Opacidade. O resultado é 100 ao detectar e 0 quando o raio está livre. A expressão Raio está detectando explica cada parte.'}],
  'action-tilemap-place-cell': [{title:'Colocar grama',text:'Escolha Terreno como mapa, o tileset Piso como origem e o ID `0`. Com coluna `-2` e linha `1`, a ação coloca ou substitui o bloco dessa célula.'}],
  'action-tilemap-remove-cell': [{title:'Apagar o bloco tocado',text:'Em Tela foi tocada, use as expressões Coluna na posição e Linha na posição para preencher os dois campos. A ação esvazia a célula e remove sua colisão.'}],
  'action-tilemap-set-cell-collision': [{title:'Abrir uma passagem',text:'Escolha a célula da passagem e Colisão do bloco → Desativada. O bloco continua visível, mas a colisão dessa célula deixa de bloquear.'}],
  'condition-tilemap-has-cell': [{title:'Verificar se o espaço está livre',text:'Consulte a coluna e a linha do toque. Use a negação da condição para só colocar um bloco se a célula estiver vazia.'}],
  'condition-tilemap-cell-is': [{title:'Detectar um tipo de piso',text:'Use a célula onde está o personagem. Escolha o tileset Terreno e o ID `"Lama"` para liberar uma ação apenas quando ela contiver esse bloco.'}],
  'condition-tilemap-cell-collision-enabled': [{title:'Verificar se a passagem está bloqueada',text:'Consulte a célula da passagem. O resultado depende de a colisão estar ativa, mesmo se nenhum personagem estiver no local.'}],
  'action-save-scene': [{title:'Guardar a fase atual',text:'No botão Salvar, execute a ação uma vez com Salvamento = Principal. Para confirmar, use Cena foi salva com o mesmo nome.'}],
  'action-load-saved-scene': [{title:'Continuar do ponto salvo',text:'Ao apertar Continuar, verifique Cena salva existe para Principal. Use Carregar cena salva com o mesmo nome para restaurar o estado guardado.'}],
  'action-save-value': [{title:'Guardar um recorde',formula:'global.variable.recorde',text:'Use no campo Valor. Em Salvamento, escreva Principal; em Nome do valor, Recorde. Execute quando o recorde aumentar.'}],
  'action-load-value': [{title:'Ler um recorde no início',text:'Use Principal e Recorde, escolha Global e a variável numérica Recorde. Se essa entrada ainda não existir, a variável recebe 0. Use Valor foi carregado para atualizar o placar depois da leitura.'}],
  'action-delete-saved-scene': [{title:'Começar uma partida do zero',text:'Depois de pedir confirmação, exclua a cena salva em Principal. Os valores guardados separadamente, como o recorde, continuam disponíveis.'}],
  'action-delete-saved-value': [{title:'Apagar só o recorde salvo',text:'Use Principal em Salvamento e Recorde em Nome do valor. O restante do salvamento não é apagado.'}],
  'condition-saved-scene-exists': [{title:'Exibir o botão Continuar',text:'Verifique se existe uma cena salva com o nome Principal. Mostre Continuar quando a cena existir.'}],
  'condition-saved-value-exists': [{title:'Ver se um recorde já foi salvo',text:'Verifique Principal e Recorde. Um recorde salvo como 0 existe; um recorde nunca salvo, não.'}],
  'condition-scene-saved': [{title:'Confirmar um ponto de controle',text:'Escolha Principal e mostre “Progresso salvo” quando a condição disparar. Ela ocorre depois da gravação.'}],
  'condition-saved-scene-loaded': [{title:'Confirmar a volta à fase',text:'Escolha Principal. Use a condição para tocar um som ou atualizar a interface uma vez após restaurar a cena.'}],
  'condition-value-saved': [{title:'Confirmar o recorde',text:'Use Principal e Recorde. Mostre “Recorde salvo” só depois que a gravação terminar.'}],
  'condition-value-loaded': [{title:'Atualizar a pontuação exibida',text:'Use Principal e Recorde. Quando disparar, atualize o texto com o valor que já foi colocado na variável.'}],
  'condition-save-failed': [{title:'Avisar que a operação falhou',text:'Esta condição não pede um nome de salvamento. Use-a para mostrar um aviso se uma operação falhar, por exemplo por tipo incompatível em Carregar valor.'}]
};

window.CONTINUE_WORKED_REFERENCES = {
"action-set-object-y": {
  "how": [
    "A posição Y aumenta para baixo. Em **Definir como**, o valor indica o destino. Em **Somar** ou **Subtrair**, ele indica a distância do deslocamento."
  ],
  "calculations": [
    [
      "Definir como",
      "120",
      "Y = 120"
    ],
    [
      "Somar",
      "24",
      "Y: 100 → 124"
    ],
    [
      "Subtrair",
      "24",
      "Y: 100 → 76"
    ],
    [
      "Multiplicar",
      "2",
      "Y: 100 → 200"
    ],
    [
      "Dividir",
      "2",
      "Y: 100 → 50"
    ]
  ],
  "fields": {
    "Operação": "Definir como troca a coordenada. Somar, Subtrair, Multiplicar e Dividir usam o Y atual. Dividir por zero mantém o valor atual.",
    "Posição Y": "Informe um número ou uma expressão. A ação ajusta a coordenada vertical em pixels e mantém X."
  },
  "examples": [
    {
      "title": "Colocar o Personagem em Y = 120",
      "flow": [
        "condition-scene-started",
        "action-set-object-y"
      ],
      "settings": [
        [
          "Repetição",
          "Uma única vez"
        ],
        [
          "Objetos",
          "Personagem"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Operação",
          "Definir como"
        ],
        [
          "Posição Y",
          120
        ]
      ],
      "text": "Quando a cena começa, o Personagem vai para Y = 120. A posição X fica igual."
    },
    {
      "title": "Manter um marcador abaixo do topo da câmera",
      "flow": [
        "action-set-object-y"
      ],
      "settings": [
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Marcador"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Operação",
          "Definir como"
        ],
        [
          "Posição Y",
          [
            "camera.top + 24"
          ]
        ]
      ],
      "text": "O Marcador acompanha o topo da câmera com 24 px de distância vertical.",
      "intro": null,
      "noCondition": true
    },
    {
      "title": "Colocar um aviso acima do Personagem",
      "flow": [
        "condition-scene-started",
        "action-set-object-y"
      ],
      "settings": [
        [
          "Repetição",
          "Uma única vez"
        ],
        [
          "Objetos",
          "Aviso"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Operação",
          "Definir como"
        ],
        [
          "Posição Y",
          [
            "personagem.top - 24"
          ]
        ]
      ],
      "text": "Se a borda superior do Personagem estiver em Y = 100, o Aviso começa em Y = 76. Use o nome do seu objeto na expressão."
    }
  ]
},
"action-move-object-x": {
  "how": [
    "Velocidade positiva move para a direita. Velocidade negativa move para a esquerda. O valor é em pixels por segundo.",
    "Com a condição ativa, o objeto acelera até a velocidade escolhida. Quando a condição deixa de valer, ele desacelera até parar.",
    "Para manter o movimento enquanto a condição estiver ativa, use **Sempre**."
  ],
  "fields": {
    "Velocidade": "Velocidade positiva move para a direita. Velocidade negativa move para a esquerda. O valor é em pixels por segundo.",
    "Aceleração": "Aumente o valor para atingir a velocidade escolhida mais depressa. O valor é em pixels por segundo ao quadrado.",
    "Desaceleração": "Aumente o valor para frear em menos tempo quando o fluxo interromper o movimento."
  },
  "examples": [
    {
      "title": "Mover o Personagem ao segurar Direita",
      "flow": [
        "condition-object-pressed",
        "action-move-object-x"
      ],
      "settings": [
        [
          "condition-object-pressed",
          "Objetos",
          "Botão Direita"
        ],
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Personagem"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Velocidade",
          180
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "O Personagem acelera para a direita enquanto você segura o botão e freia ao soltá-lo.",
      "intro": "Use a condição Objeto pressionado com o botão indicado no exemplo. Escolha o objeto que se move na ação."
    },
    {
      "title": "Mover uma plataforma para a esquerda",
      "flow": [
        "action-move-object-x"
      ],
      "settings": [
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Plataforma"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Velocidade",
          -90
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "A Plataforma acelera até 90 px/s para a esquerda.",
      "intro": "Use um fluxo sem condição para manter o movimento desde o começo da cena.",
      "noCondition": true
    }
  ]
},
"action-move-object-y": {
  "how": [
    "Velocidade positiva move para baixo. Velocidade negativa move para cima. O valor é em pixels por segundo.",
    "Com a condição ativa, o objeto acelera até a velocidade escolhida. Quando a condição deixa de valer, ele desacelera até parar.",
    "Para manter o movimento enquanto a condição estiver ativa, use **Sempre**."
  ],
  "fields": {
    "Velocidade": "Velocidade positiva move para baixo. Velocidade negativa move para cima. O valor é em pixels por segundo.",
    "Aceleração": "Aumente o valor para atingir a velocidade escolhida mais depressa. O valor é em pixels por segundo ao quadrado.",
    "Desaceleração": "Aumente o valor para frear em menos tempo quando o fluxo interromper o movimento."
  },
  "examples": [
    {
      "title": "Subir um elevador enquanto o botão está pressionado",
      "flow": [
        "condition-object-pressed",
        "action-move-object-y"
      ],
      "settings": [
        [
          "condition-object-pressed",
          "Objetos",
          "Botão Subir"
        ],
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Elevador"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Velocidade",
          -120
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "O Elevador sobe enquanto o botão está pressionado e freia ao soltá-lo.",
      "intro": "Use a condição Objeto pressionado com o botão indicado no exemplo. Escolha o objeto que se move na ação."
    },
    {
      "title": "Descer uma plataforma automaticamente",
      "flow": [
        "action-move-object-y"
      ],
      "settings": [
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Plataforma"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Velocidade",
          80
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "A Plataforma acelera para baixo até 80 px/s. X permanece igual.",
      "intro": "Use um fluxo sem condição para manter o movimento desde o começo da cena.",
      "noCondition": true
    }
  ]
},
"action-move-object-angle": {
  "how": [
    "Informe o ângulo em graus. Com velocidade positiva, 0° aponta para a direita e 90° aponta para baixo.",
    "Com a condição ativa, o objeto acelera até a velocidade escolhida. Quando a condição deixa de valer, ele desacelera até parar.",
    "Para manter o movimento enquanto a condição estiver ativa, use **Sempre**."
  ],
  "fields": {
    "Velocidade": "Velocidade em pixels por segundo. Um valor negativo inverte o sentido do ângulo.",
    "Aceleração": "Aumente o valor para atingir a velocidade escolhida mais depressa. O valor é em pixels por segundo ao quadrado.",
    "Desaceleração": "Aumente o valor para frear em menos tempo quando o fluxo interromper o movimento.",
    "Ângulo": "Informe o ângulo em graus. Com velocidade positiva, 0° aponta para a direita e 90° aponta para baixo."
  },
  "examples": [
    {
      "title": "Mover um projétil na diagonal",
      "flow": [
        "action-move-object-angle"
      ],
      "settings": [
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Projétil"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Ângulo",
          315
        ],
        [
          "Velocidade",
          260
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "O Projétil se move para cima e para a direita enquanto o fluxo roda.",
      "intro": "Use um fluxo sem condição para manter o movimento desde o começo da cena.",
      "noCondition": true
    },
    {
      "title": "Mover o Personagem para cima e para a esquerda",
      "flow": [
        "condition-object-pressed",
        "action-move-object-angle"
      ],
      "settings": [
        [
          "condition-object-pressed",
          "Objetos",
          "Botão Impulso"
        ],
        [
          "Repetição",
          "Sempre"
        ],
        [
          "Objetos",
          "Personagem"
        ],
        [
          "Instâncias",
          "Todas as instâncias"
        ],
        [
          "Ângulo",
          225
        ],
        [
          "Velocidade",
          180
        ],
        [
          "Aceleração",
          900
        ],
        [
          "Desaceleração",
          1100
        ]
      ],
      "text": "Com 225°, o Personagem vai para cima e para a esquerda enquanto o botão está pressionado.",
      "intro": "Use a condição Objeto pressionado com o botão indicado no exemplo. Escolha o objeto que se move na ação."
    }
  ]
}
};
