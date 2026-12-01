# APIForge Lab v2 — Field Guide

Laboratório de engenharia de APIs em português, com frontend estático em HTML, CSS, JavaScript, Bootstrap 5 e Sass. Não há cadastro nem coleta de dados pelo aplicativo. Rascunhos, tema, mocks e progresso são armazenados no navegador.

## Início rápido

Abra `index.html` ou execute, na raiz do projeto (Node.js 18+):

```sh
npm run dev
```

Acesse http://localhost:5173. Bootstrap é carregado via CDN; o CSS próprio mantém o layout básico mesmo sem internet. Para recompilar Sass: `npm install` e `npm run build`. O CSS compilado acompanha o projeto.

## O que mudou na v2

- Identidade de laboratório: grafite, marfim e verde-lima, painel interativo de protocolos com tráfego animado, navegação editorial e layout responsivo.
- REST: sete métodos HTTP, CRUD com nome e preço nas seis linguagens, explicação de contrato, segurança, paginação, erros e testes. HEAD/OPTIONS são ensinados e simulados; o suporte real depende do framework.
- Webhook, WebSocket, SOAP e GraphQL: capítulos adicionais com exemplos de mensagens, segurança, falhas e exercícios. Os simuladores continuam restritos aos contratos didáticos originais.
- Cliente **Testar API real** independente da configuração do simulador: URL absoluta, métodos HTTP, headers JSON, corpo bruto, GraphQL, SOAP, webhook, WebSocket, status, tempo, tamanho, headers expostos, cancelamento, histórico em memória, cURL e asserções simples.

## Teste sua implementação

1. Execute o exemplo da linguagem escolhida ou sua própria API. Exemplo: `cd examples/Python/rest`, `pip install fastapi uvicorn`, `uvicorn main:app --port 8080`.
2. Na raiz do laboratório execute `npm run dev` e abra http://localhost:5173.
3. Abra **Testar API real**, informe `http://localhost:8080/produtos` e envie GET. Para POST, envie `{"nome":"Monitor","preco":899}` com Content-Type application/json e espere 201.
4. Use o id da resposta em PUT/PATCH/DELETE. PUT exige nome e preço; PATCH aceita um ou ambos. O segundo GET após DELETE deve retornar 404.
5. O campo de status esperado e a busca de texto são asserções básicas, não uma suíte automatizada completa.

A API deve autorizar a origem do site por CORS. Quando publicado, configure a origem HTTPS real do laboratório no seu backend. Algumas APIs não aceitam requisições feitas diretamente pelo browser; restrições de CORS, rede local, TLS e conteúdo misto são aplicadas pelo navegador. Não há proxy para contorná-las. Use apenas APIs próprias ou autorizadas. O frontend não salva tokens, corpos ou headers do cliente real no armazenamento persistente. O envio pode alterar dados reais. O laboratório não fornece URL pública de recebimento de webhooks e não executa código de servidor dos alunos.

## Servidor de referência real (opcional)

Em um segundo terminal:

```sh
cd server
npm install
npm start
```

O servidor de referência usa Node.js, graphql, ws e fast-xml-parser. É restrito ao loopback e aceita CORS de http://localhost:5173 e http://127.0.0.1:5173. No frontend, abra **Ambiente**, selecione Servidor real e mantenha a URL `http://localhost:8080`. O servidor é independente dos códigos de exemplo e não compila código dos alunos. Os dados são efêmeros e o webhook não implementa autenticação nem assinatura. Não publique o servidor didático diretamente na internet.

## Laboratórios

- REST: GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS no simulador, com dados temporários e filtros limit/offset.
- Webhook: evento de pagamento fictício, duplicidade e idempotência em memória.
- WebSocket: cliente, conexão e mensagens echo (simulação ou rede real).
- SOAP: operação Somar com envelope XML didático; não é uma implementação completa de WSDL/WS-Security.
- GraphQL: projeção simples de campos no navegador; runtime GraphQL completo para queries do schema de referência no servidor opcional.
- SOA: orquestração de pedidos com caminhos de falha e compensação; módulo conceitual adicional.

Cada um dos cinco labs inclui cinco etapas de teoria, código por linguagem, exemplo executável localmente conforme dependências e desafio com dicas. Em C e C++, GraphQL é um **cliente** libcurl; os outros quatro módulos usam a API C do CivetWeb, com exemplos mínimos. Os exemplos são independentes e têm escopos diferentes; os README individuais explicam limitações. Não é necessário instalar todas as linguagens para estudar.

## Editor e validação

O editor salva código por laboratório/linguagem, permite baixar o rascunho e aplicar revisão de requisitos por padrões textuais. A revisão **não é compilador, teste unitário ou execução remota**. Para testar a implementação própria, baixe e execute com o runtime indicado; use cURL/Postman ou cliente do site se o servidor permitir CORS. O API Builder cria rotas simuladas configuráveis, exportáveis em OpenAPI 3.0.3.

## Publicação

O frontend pode ser publicado como site estático (GitHub Pages, Hostinger ou Vercel), sem build obrigatório. Publique `index.html`, `assets/` e `examples/`. O arquivo `vercel.json` configura a raiz como saída. A pasta `server/` é opcional e precisa de uma hospedagem Node própria para uso remoto; o frontend estático não oferece execução de código nem servidor WebSocket. Em produção use HTTPS/WSS, configuração CORS restrita, autenticação, validação de entradas e limites. Nunca execute código arbitrário de visitantes diretamente no host. Um futuro executor necessita isolamento forte, limites de memória/CPU/tempo, rede bloqueada e filas.

## Estrutura

```text
index.html
assets/css/main.css
assets/js/content.js
assets/js/app.js
scss/main.scss
examples/<linguagem>/<laboratorio>/
server/index.cjs
dev-server.cjs
```

## Referências

- HTTP: https://developer.mozilla.org/pt-BR/docs/Web/HTTP
- WebSocket: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- SOAP 1.1: https://www.w3.org/TR/2000/NOTE-SOAP-20000508/
- GraphQL: https://graphql.org/learn/
- Webhooks: https://docs.github.com/en/webhooks
- CivetWeb: https://github.com/civetweb/civetweb

## Testes

`npm run check` verifica sintaxe JavaScript. Para validação manual: crie e exclua um produto; reenvie o mesmo evento; conecte e envie mensagem WebSocket; altere a soma SOAP; teste GraphQL apenas com nome; crie uma rota mock e consulte-a no cliente HTTP; revise um desafio e recarregue. Repita no modo real com servidor ativo. Exemplos das seis linguagens requerem ferramentas distintas e não foram todos compilados/testados em conjunto.

## Validação v2

- Sintaxe JavaScript, Python e PHP verificada.
- CRUD FastAPI verificado via TestClient (GET/POST/PUT/PATCH/DELETE, 404, 422 e preflight CORS).
- Interface renderizada no Chromium com os arquivos locais embutidos para teste; navegação, sete métodos, POST/PATCH simulados, presets do cliente real e viewport de 390 px verificados. A navegação HTTP local foi bloqueada pelo ambiente, portanto a conexão real ponta a ponta não foi validada.
- C/C++, C#, Go, PHP SQLite e dependências do servidor Node não foram validados integralmente neste ambiente.
