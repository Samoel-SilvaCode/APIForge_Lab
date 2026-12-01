# Publicação e operação

## 1. GitHub

Crie um repositório público vazio chamado `APIForge-Lab` (sem README, .gitignore ou licença gerados pelo GitHub, pois já estão incluídos). Revise autoria e licença MIT antes de enviar. Extraia o ZIP e abra um terminal na pasta que contém `package.json`:

```powershell
git init
git add .
git status
git commit -m "Release APIForge Lab 3.0.0"
git branch -M main
git remote add origin https://github.com/Samoel-SilvaCode/APIForge-Lab.git
git push -u origin main
```

O endereço acima é o nome sugerido; use o remoto real se diferente. Se já existir um remoto, veja `git remote -v` e use `git remote set-url origin URL` somente se necessário. Autentique com Git Credential Manager ou GitHub CLI. Nunca inclua token em URL, código ou commit. Para futuras alterações, `git add .`, `git commit -m "Descrição"`, `git push`.

Descrição sugerida: Laboratório open source de engenharia de APIs: REST, Webhooks, WebSocket, SOAP e GraphQL em seis linguagens, com simuladores e cliente de rede real.

Topics: `api`, `rest-api`, `webhooks`, `websocket`, `soap`, `graphql`, `developer-tools`, `open-source`, `education`, `javascript`, `bootstrap`, `sass`.

## 2. Vercel

1. Acesse https://vercel.com/new e importe o repositório GitHub.
2. Framework Preset: Other. Root Directory: pasta que contém package.json (normalmente a raiz).
3. Build Command: `npm run build`. Output Directory: `dist`. Install Command: `npm install --omit=dev`. Os valores já estão no vercel.json; não selecione `public`.
4. Node.js: 22, se disponível. Nenhuma variável de ambiente obrigatória.
5. Deploy. Abra a URL HTTPS realmente atribuída. Novos pushes na branch de produção geram novos deployments conforme a integração configurada.

O build estático não executa Sass automaticamente; o CSS compilado faz parte do repositório. Ao editar estilos, execute `npm install`, `npm run build:css` e faça commit do SCSS e CSS. `npm run build` gera `dist` sem dependências. Não faça commit de `dist/`.

A Vercel publica o frontend e duas Functions (`api/index.mjs`, `api/ws.mjs`). O servidor didático local em `server/` não é publicado. Ative Fluid Compute em Settings → Functions se necessário; WebSockets têm duração limitada (demo fecha após 60 segundos). Nenhum domínio fixo ou variável de ambiente é obrigatório. Configure limites de uso e proteção WAF para `/api/*` no painel quando disponível; o limitador em memória do HTTP não é global. Não há proxy CORS ou compilação remota.

## 3. SEO e compartilhamento

Metadados title, description, author, Open Graph e Twitter estão no index.html. O build fornece robots.txt. A URL de produção não foi presumida. Depois de definir o domínio definitivo, adicione `link rel="canonical"`, `og:url` e uma imagem social pública absoluta (por exemplo, uma imagem 1200 × 630) em index.html. Configure sitemap com a URL canônica se desejado. As rotas hash não são páginas HTML independentes para indexação. Atualize README com o endereço de demonstração e o campo Website do GitHub. Confira o preview do LinkedIn antes de postar.

## 4. Verificação pós-publicação

- Abra `https://SEU-DOMINIO/api/health`: deve retornar `ok:true` e versão 3.0.0. Abra `/api/produtos`: deve retornar os dois produtos iniciais.
- Em Testar API real → Demo online, faça POST, GET do id retornado, PATCH, DELETE, GET (404), HEAD e OPTIONS; confirme persistência no navegador e isolamento em janela anônima.
- Teste Restaurar demo, Webhook (mesmo id duas vezes), SOAP (7+5), GraphQL (query e mutation) e WebSocket (conexão wss e echo).
- Se a URL retornar 404 de plataforma, confira Root Directory, Install Command e rewrites do `vercel.json`; examine os logs das Functions. Se GraphQL, SOAP ou WS retornarem erro, confira dependências instaladas.


- Abra homepage, menu mobile, tema claro/escuro e todas as cinco abas de laboratório.
- Abra diretamente `/#rest/demo` e `/#live`, recarregue e verifique navegação.
- Faça POST/PATCH/DELETE simulados, rode um desafio e exporte mock OpenAPI.
- Confirme que arquivos `/server/index.cjs`, `/package.json` e `/.env` não são publicados.
- Confira os headers de segurança e a resposta de um arquivo-fonte em `examples/`.
- Envie GET a uma API de teste autorizada com HTTPS e CORS correto; teste WSS se disponível.
- Confira console do navegador, CDN Bootstrap e ausência de erros CSP.

## 5. Diagnóstico

| Sintoma | Ação |
| --- | --- |
| STATIC_BUILD_NO_OUT_DIR | Rode npm run build; selecione dist como saída e root correto |
| CSS antigo | Recompile Sass e faça commit do CSS compilado |
| CORS / Failed to fetch | Autorize a origem exata do frontend no backend, incluindo esquema e porta; confira preflight, TLS e rede |
| HTTPS → HTTP bloqueado | Use HTTPS/WSS no servidor ou execute ambos localmente; regras do navegador variam para loopback/rede local |
| API retorna 401/403 | Revise credenciais e autorização do servidor; nunca desative a segurança para contornar o erro |
| WebSocket falha | Confira URL, protocolo, Origin permitido, certificado e suporte do host |
| 404 no clone | Crie o repositório público ou use a URL correta |

Referências: [Vercel build](https://vercel.com/docs/builds/configure-a-build), [vercel.json](https://vercel.com/docs/project-configuration/vercel-json), [GitHub — licenças](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).
