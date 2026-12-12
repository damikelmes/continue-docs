# Manutenção do site

Esta pasta é separada de Continue-Native. Nada daqui entra no APK da engine ou dos jogos.

## Abrir e conferir

```sh
npm run preview
```

Abra http://127.0.0.1:4173 e encerre com Ctrl+C. Não é preciso instalar pacotes. A raiz abre a Vitrine. A documentação está em dist/docs.html e os links antigos com #/ continuam funcionando.

```sh
npm run check
```

A verificação cobre o catálogo, os arquivos públicos, os links, os ícones e a renderização das rotas. Depois de mudar o visual, confira também celular e computador.

## Conteúdo

- dist/guides.js: guias para usuários.
- dist/behaviors.js: explicações dos comportamentos.
- dist/examples.js: exemplos de nós e expressões.
- dist/node-fields.js: rótulos, descrições e campos condicionais dos cartões de ações e condições.
- dist/i18n.js e dist/locales/: seletor e textos da documentação em português, inglês, espanhol, francês, alemão e italiano. O português fica no conteúdo de origem.
- dist/app.js e dist/app.css: navegação e visual compartilhados.
- dist/reference.js e dist/icons.js: catálogo e vetores da engine atual.
- dist/assets/inter-latin.woff2: fonte Inter local. Sua licença acompanha o arquivo.

Para atualizar apenas o catálogo, com Continue-Native na pasta ao lado:

```sh
npm run sync
```

Os guias e exemplos são revisados separadamente. A sincronização não copia implementações da engine e não altera a engine.

## Campos e idiomas

Para atualizar o inventário dos cartões, use tools/extract-node-fields.cpp com as bibliotecas de host de Continue-Native. Passe o JSON extraído a node tools/sync-node-fields.mjs <arquivo>. A ferramenta só atualiza dist/node-fields.js. Confirme separadamente as opções condicionais quando adicionar um novo ramo ao editor.

Para atualizar as traduções, tools/collect-localization.mjs reúne os textos das rotas e as traduções do catálogo da engine. Os arquivos em dist/locales podem ser revisados diretamente. Revise em especial rótulos do editor, nomes de objetos e variáveis e trechos com expressões. O site serve os dicionários locais e não chama um serviço de tradução.

## Publicação manual

Repositório: https://github.com/damikelmes/continue-docs

Site: https://damikelmes.github.io/continue-docs/

Antes de enviar uma versão da documentação, rode `npm run prepare-release` e inclua o `dist/docs.html` atualizado no commit. O comando atualiza a versão dos arquivos na URL quando o conteúdo muda. A verificação da publicação aponta se alguma referência estiver desatualizada.

O fluxo Publicar documentação continua sendo manual, por workflow_dispatch. Ele verifica os arquivos e publica somente dist/. Não instala dependências, não compila Android e não publica a cada commit.

O repositório contém apenas o site e suas ferramentas. Nunca envie o código ou os arquivos particulares de Continue-Native. A fonte Inter é usada apenas pelo site e não altera os APKs.

## Padrão visual

Preserve a barra lateral nova. A fonte e as proporções de leitura seguem a documentação anterior; os ícones e as cores vêm do aplicativo atual. Não use as antigas fontes de ícones.

O tema fica somente no topo. Não recrie o rodapé lateral com frases nem o índice Nesta página.
