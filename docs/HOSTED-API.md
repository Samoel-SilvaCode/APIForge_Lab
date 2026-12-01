# API de demonstração hospedada — v3.0

Use o próprio domínio do laboratório. Não fixe a URL da Vercel no código. A interface usa `location.origin + '/api'` e `ws(s)://.../api/ws`. O frontend usa `credentials: same-origin` apenas na demo; APIs externas recebem `omit`. As rotas abaixo são reais; os registros são fictícios. A API de exemplo em Node não substitui o código em seis linguagens.

| Método | Caminho | Contrato |
|---|---|---|
| GET, HEAD | `/api/health` | Estado básico e versão |
| GET, HEAD | `/api/produtos` | Lista, `limit` e `offset` opcionais |
| POST | `/api/produtos` | `{ "nome": "Monitor", "preco": 899 }` → 201, Location |
| GET, HEAD | `/api/produtos/3` | Produto ou 404 |
| PUT | `/api/produtos/3` | Nome e preço obrigatórios |
| PATCH | `/api/produtos/3` | Um ou ambos os campos |
| DELETE | `/api/produtos/3` | 204; depois GET 404 |
| OPTIONS | endpoints HTTP acima | 204 e Allow |
| GET, POST | `/api/webhook` | Lista ids ou recebe `{ "id":"evt_001", "type":"payment.approved" }`; repetir id retorna duplicado |
| POST | `/api/soap` | SOAP 1.1, text/xml, operação Somar; Fault em XML inválido |
| POST | `/api/graphql` | `{ "query":"{ produtos { id nome preco } }" }` |
| POST | `/api/services` | `{ "produtoId":1,"quantidade":2 }`; orquestração didática, estoque/pedido simulados |
| POST | `/api/reset` | Descarta cookie e restaura catálogo |
| WS | `/api/ws` | Echo textual; 30 mensagens, 4 KiB, 60 segundos |

## Estado e limites

A demo não requer serviço de banco nem variáveis de ambiente. Um cookie HttpOnly, SameSite=Strict, Secure em HTTPS, expira em até 3600 segundos após a primeira alteração. Ele contém somente o catálogo fictício (até 12 produtos, nomes de até 60 caracteres) e até 12 IDs de evento. Há limite adicional de 3500 caracteres codificados. O cookie não é assinado nem uma credencial. O servidor valida o estado recebido e descarta inválidos; clientes podem manipular o próprio estado, sem acesso a um banco compartilhado. Mutações simultâneas podem sofrer last-write-wins. O webhook não é um inbox compartilhado entre um provedor externo e o navegador, nem implementa autenticação HMAC de produção. Para isso, Redis e tokens de sessão seriam a próxima etapa.

A API aceita corpos de até 16 KiB; retorna 400, 404, 405, 409, 413, 415 ou 429 conforme o erro. `Cache-Control: no-store` impede caching normal. A proteção por origem é restrição de browser, não autenticação. Rate limit HTTP aproximado 120/minuto por origem de IP/instância, não distribuído; configure WAF e limites financeiros da Vercel.

## Teste por terminal

```sh
# substitua pelo domínio publicado; cookie jar preserva as alterações
BASE=https://SEU-DOMINIO
curl -c demo.cookies -b demo.cookies "$BASE/api/produtos"
curl -c demo.cookies -b demo.cookies -X POST "$BASE/api/produtos" -H 'Content-Type: application/json' -d '{"nome":"Monitor","preco":899}'
curl -c demo.cookies -b demo.cookies "$BASE/api/produtos/3"
curl -c demo.cookies -b demo.cookies -X PATCH "$BASE/api/produtos/3" -H 'Content-Type: application/json' -d '{"preco":799}'
curl -c demo.cookies -b demo.cookies -X DELETE "$BASE/api/produtos/3"
curl -c demo.cookies -b demo.cookies -X POST "$BASE/api/reset"
```

O id 3 pressupõe uma sessão limpa. Consulte Location/id da resposta. O cURL copiado pelo workbench não exporta automaticamente o cookie HttpOnly; use um cookie jar independente.

## GraphQL

Query `query Q($id:Int!) { produto(id:$id) { nome preco } }`, variables `{"id":1}`. Mutation `mutation { criarProduto(nome:"Monitor",preco:899) { id } }`. A API aplica limites didáticos de tamanho, tokens, campos e profundidade; fragment spreads são recusados; subscriptions não implementadas. Erros GraphQL podem vir com HTTP 200. O estado é o mesmo do CRUD no navegador.

## Referências de plataforma

- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections
- https://vercel.com/changelog/websocket-support-is-now-generally-available
