# Arquitetura e manutenção

## 1. Decisões de projeto

Aplicação de página única (SPA) com rotas hash, sem React ou bundler; backend Node para a demonstração online. HTML define a estrutura fixa; JavaScript renderiza as páginas em `#main`; Sass/CSS define componentes, layout e tema; Bootstrap oferece estilos utilitários e de formulário. O conteúdo didático fica versionado junto ao código. A separação entre simuladores e rede real evita exigir um backend apenas para aprender.

```mermaid
flowchart TD
    H[index.html] --> C[content.js]
    C --> R[rest-examples.js]
    R --> A[app.js]
    A --> AC[academy.js]
    AC --> UI[Interface / #main]
    UI --> SIM[Simulador local]
    UI --> ST[localStorage]
    UI --> NET[Fetch / WebSocket]
    NET --> EXT[API autorizada do usuário]
    NET --> DEMO[Functions hospedadas /api]
    DEMO --> COOKIE[Cookie descartável]
    NET --> REF[Servidor didático local opcional]
```

## 2. Arquivos e responsabilidades

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Metadados, sidebar, cabeçalho, breadcrumb, main, rodapé, toast e inclusão dos scripts clássicos |
| `content.js` | `window.LAB_DATA`, `window.EXAMPLES` e `window.LANGS`; aulas, contratos, desafios, dicas e fontes embutidas |
| `rest-examples.js` | Sobrescreve `window.EXAMPLES.rest` com CRUD atualizado em seis linguagens |
| `app.js` | Estado, armazenamento, roteamento, páginas, modais/controles, simulação, editor, ferramentas e ações |
| `academy.js` | Extende funções anteriores, sete métodos HTTP, conteúdo aprofundado, cliente de rede real, presets e homepage animada |
| `scss/main.scss` | Variáveis, tokens, componentes, responsividade, temas, animações e overrides da v2 |
| `assets/css/main.css` | Artefato Sass compilado incluído no Git; atualizar ao modificar SCSS |
| `dev-server.cjs` | Servidor HTTP local de frontend + Functions na porta 5173, ligado a 127.0.0.1 |
| `server/index.cjs` | Backend independente de referência, HTTP/WS, ligado a 127.0.0.1:8080 |
| `scripts/build.cjs` | Recria `dist/` por lista explícita; inclui somente arquivos necessários e exemplos autorizados |
| `tests/project.test.cjs` | Testa catálogo, equivalência fonte/código embutido, build e ordem de scripts |

Os scripts são clássicos e compartilham o escopo global. A ordem **content → rest-examples → app → academy** é obrigatória. `academy.js` reutiliza e redefine funções do app, então não converta individualmente para módulos ES sem refatorar suas dependências. Uma migração para módulos é uma melhoria futura.

## 3. Navegação e renderização

`route()` interpreta `location.hash`, valida a página, seleciona a aba, fecha a conexão do simulador conforme necessário e chama `render()`. Páginas: `#home`, `#languages`, `#challenges`, `#rest`, `#webhook`, `#websocket`, `#soap`, `#graphql`, `#soa`, `#client`, `#live`, `#builder`, `#format`, `#settings`. Abas dos laboratórios: `/learn`, `/example`, `/demo`, `/challenge`. Exemplo: `#rest/demo`.

`render()` atualiza o HTML do main, item ativo, breadcrumb e progresso. Os controles gerados dinamicamente usam atributos `data-action`, `data-tab`, `data-lang` e delegação de eventos no documento. As extensões de academia usam também `data-preset`, `data-live-preset`, `data-live`, `data-protocol` e `data-signal`. O menu mobile utiliza `toggleMenu()`; `setTheme()` altera `data-bs-theme` no documento. `esc()` protege interpolação de texto não confiável no HTML; respostas da rede devem continuar usando `textContent` e nunca HTML não sanitizado.

## 4. Estado e persistência

| Estado | Onde vive | Finalidade |
| --- | --- | --- |
| `state.page`, `state.tab` | Memória | Página/aba atual |
| `state.lang` | Memória + `apiforge:lang` | Linguagem ativa |
| `state.done` | `apiforge:done` | Desafios revisados (não certificação) |
| `state.drafts` | `apiforge:drafts` | Rascunhos por `protocolo:linguagem` |
| `state.rules` | `apiforge:rules` | Rotas mock fixas |
| `state.settings` | `apiforge:settings-v3` | Modo e URL base |
| Tema | `apiforge:theme` | Preferência visual |
| Produtos, eventos, logs, socket | Memória da sessão | Dados didáticos e comunicação |
| `liveState` | Memória | Método, URL, headers, corpo, asserções, histórico e socket real |

`store.get()` e `store.set()` serializam JSON e tratam falhas do localStorage. Não há sincronização entre dispositivos. Não salve tokens, credenciais ou dados reais nos rascunhos ou mocks. As informações da área de rede real não são deliberadamente persistidas pelo aplicativo.

## 5. Simulação e rede real

`simulate()` resolve rotas mock personalizadas antes do CRUD simulado. A camada de academia implementa GET/POST/PUT/PATCH/DELETE/HEAD/OPTIONS, validação nome/preço e filtros limit/offset. `gqlSim()` faz projeção simples de campos, não interpreta GraphQL completo. `soapSim()` trata o envelope didático; `parseXML()` usa DOMParser. O webhook mantém IDs em memória e o WebSocket simulado usa mensagens locais. `soa()` demonstra orquestração e compensação.

`real()` é o caminho de rede associado ao modo selecionado em Ambiente. `live()` é o workbench independente; `captureLive()` lê campos, `liveInput()` valida URL e headers JSON e `liveSend()` executa Fetch. O workbench usa credenciais omitidas para APIs externas e same-origin para a demo, redirecionamento bloqueado e timeout de 20 segundos; permite cancelar via AbortController. Mede tempo até ler o corpo, calcula tamanho UTF-8, formata JSON quando possível e avalia status e texto esperado. Resposta, tokens e headers não devem ser enviados a serviços de telemetria. A leitura de headers obedece às regras de exposição CORS. O WebSocket nativo aceita ws/wss e não suporta headers arbitrários no handshake.

## 6. Editor, mocks e conteúdo

`challenge()` mostra rascunho, dicas e critérios; a ação de revisão é textual, não compilação nem teste funcional. `download()` cria um Blob e baixa texto. `builder()` registra método, caminho, status e corpo JSON; exporta especificação OpenAPI básica. Os mocks são respostas locais fixas, sem hospedagem ou persistência remota.

Para alterar exemplo existente: edite o arquivo em `examples/<linguagem>/<protocolo>/`, sincronize a propriedade `code` e os metadados em `content.js` (ou `rest-examples.js` para REST), atualize seu README e rode `npm test`. Para acrescentar conteúdo, confira `LAB_DATA`, `EXAMPLES`, `LANGS`, navegação, regras de progresso e matriz do build/testes. Os totais atuais de 5 e 6 estão codificados em alguns pontos; amplie-os conscientemente ao adicionar módulos.

## 7. Backend de referência

Node HTTP, `graphql`, `ws` e `fast-xml-parser`; sem banco de dados, sem autenticação de usuários. `body()` limita o corpo a 64 KiB, `json()` trata JSON inválido, `reply()` serializa respostas. CORS aceita as duas origens locais da porta 5173. O servidor expõe `/health`, `/produtos`, `/produtos/:id`, `/webhook`, `/soap`, `/graphql` e `/ws`; os dados ficam em memória. O XML rejeita DOCTYPE/ENTITY, mas não representa um serviço SOAP corporativo. O schema GraphQL oferece query de produtos. Use exclusivamente em ambiente local de demonstração.

## 8. Build e fronteiras

`npm run build` usa o CSS compilado do repositório, limpa `dist`, copia sete arquivos da aplicação e 60 arquivos dos exemplos e escreve robots.txt. Não instala dependências, não inclui README geral, screenshots, SCSS, servidor ou testes. As rotas hash dispensam rewrites da SPA. O `vercel.json` inclui headers de defesa em profundidade e permite conexões HTTP(S)/WS(S) iniciadas pelo browser; a CSP não elimina limitações CORS. As regras de headers para exemplos procuram entregá-los como texto. Verifique os headers no deploy real. Não há executor de código remoto; qualquer implementação futura exige isolamento, quotas, controle de rede, fila e auditoria.

## 9. Backend hospedado v3

`api/index.mjs` exporta um handler Web Request/Response; rewrites encaminham os endpoints HTTP. `backend/demo.cjs` valida corpo, método, origem e estado, cria respostas sem cache e mantém um cookie HTTP-only limitado. `api/ws.mjs` exporta servidor HTTP com WebSocketServer, echo, limites e encerramento automático. `dev-server.cjs` adapta os mesmos handlers para testes locais. Consulte [HOSTED-API.md](HOSTED-API.md). O estado da demo não é assinado nem serve como autenticação: todos os dados são fictícios e controlados pelo próprio cliente. Não há Redis nesta versão.
