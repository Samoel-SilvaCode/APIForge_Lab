# Guia prático de protocolos e APIs

## REST: contrato do catálogo

Use uma API sua ou o exemplo REST Python/servidor de referência. A URL local padrão é `http://localhost:8080`. O simulador usa caminhos relativos e estado independente. O exemplo PHP começa com SQLite vazio; os demais dados iniciais variam. Status e recursos adicionais dependem da implementação.

| Método | Caminho | Corpo | Resultado esperado |
| --- | --- | --- | --- |
| GET | `/produtos` | — | 200, coleção |
| GET | `/produtos/{id}` | — | 200 ou 404 |
| POST | `/produtos` | nome e preco | 201, produto criado |
| PUT | `/produtos/{id}` | nome e preco | 200, substituição completa |
| PATCH | `/produtos/{id}` | nome ou preco | 200, atualização parcial |
| DELETE | `/produtos/{id}` | — | 204 ou 404 |
| HEAD | `/produtos` | — | 200 sem corpo quando implementado |
| OPTIONS | `/produtos` | — | métodos/preflight, varia por servidor |

```bash
curl -i http://localhost:8080/produtos
curl -i -X POST http://localhost:8080/produtos -H 'Content-Type: application/json' -d '{"nome":"Monitor","preco":899}'
```

Use o ID real da criação em vez de assumir um número. Exemplo com ID 2:

```bash
curl -i -X PUT http://localhost:8080/produtos/2 -H 'Content-Type: application/json' -d '{"nome":"Monitor 24","preco":799}'
curl -i -X PATCH http://localhost:8080/produtos/2 -H 'Content-Type: application/json' -d '{"preco":699}'
curl -i -X DELETE http://localhost:8080/produtos/2
curl -i http://localhost:8080/produtos/2
```

No Windows PowerShell, use `curl.exe` ou `Invoke-RestMethod` em vez do alias `curl` de versões antigas. Para evitar problemas de aspas com executáveis, exemplo de criação:

```powershell
$body = @{ nome = 'Monitor'; preco = 899 } | ConvertTo-Json
$p = Invoke-RestMethod -Uri 'http://localhost:8080/produtos' -Method Post -ContentType 'application/json' -Body $body
$p
```

GET/HEAD são métodos seguros; PUT e DELETE têm semântica idempotente; POST normalmente não, e PATCH depende do formato e da operação. Idempotência significa mesmo efeito pretendido no servidor, não necessariamente mesmo status. Simule preço negativo e JSON inválido; FastAPI usa 422 para erros de validação do modelo, outros exemplos usam 400. Teste 404 após DELETE. A paginação `?limit=2&offset=0` é suportada no simulador, mas não por todos os servidores.

## Webhook

No cliente real, POST `/webhook`, body JSON e Content-Type application/json:

```json
{"id":"evt_001","type":"payment.approved","data":{"orderId":123}}
```

No servidor de referência, a primeira entrega responde 200 com `duplicado: false`; reenviar o mesmo id retorna `duplicado: true`. Isso só demonstra idempotência em memória. Em produção, valide a assinatura sobre o corpo bruto, timestamp, janela de replay e persistência do ID. Use chaves de teste, não pagamentos reais. O laboratório envia chamadas, mas não hospeda URL pública receptora de webhooks.

## WebSocket

Inicie o servidor de referência ou exemplo echo e conecte `ws://localhost:8080/ws` em Testar API real → WebSocket. Envie `Olá` e observe a resposta. Encerre a conexão. Em produção, use `wss://`, autorização, validação de Origin, limites, heartbeat e reconexão. O echo não implementa broadcast multiusuário. Use o endereço documentado em cada exemplo.

## SOAP 1.1

POST `/soap`, Content-Type `text/xml; charset=utf-8`, header `SOAPAction: Somar` se exigido pelo servidor. Corpo:

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body><Somar><a>7</a><b>5</b></Somar></soap:Body>
</soap:Envelope>
```

Resultado didático esperado: `<resultado>12</resultado>`. Teste campos inválidos e operação inexistente. O serviço de referência pode retornar erros JSON; ele não implementa WSDL/WS-Security completos. SOA é arquitetura; SOAP é protocolo. Desabilite entidades externas em parsers XML e valide o contrato XSD em produção.

## GraphQL

POST `/graphql`, Content-Type `application/json`:

```json
{"query":"{ produtos { id nome } }"}
```

O servidor de referência retorna `data.produtos`. Solicite apenas `nome` e compare. Envie campo inexistente para observar `errors`. HTTP 200 não significa necessariamente operação GraphQL bem-sucedida. O simulador só projeta campos básicos. Mutations/subscriptions são ensinadas como conceitos e exigem uma implementação adequada; não estão disponíveis no schema de referência.

## Matriz de linguagens

| Linguagem | REST | Webhook | WebSocket | SOAP | GraphQL |
| --- | --- | --- | --- | --- | --- |
| Python | FastAPI | FastAPI | FastAPI | FastAPI | Strawberry |
| PHP | PDO SQLite | PHP | Ratchet | SimpleXML | webonyx |
| C | CivetWeb/cJSON | CivetWeb | CivetWeb | CivetWeb | libcurl (cliente) |
| C++ | CivetWeb/cJSON | CivetWeb | CivetWeb | CivetWeb | libcurl (cliente) |
| C# | Minimal APIs | ASP.NET Core | ASP.NET Core | ASP.NET Core | Hot Chocolate |
| Go | net/http | net/http | Gorilla | net/http | graphql-go |

Cada uma das 30 pastas em `examples/` contém o código e instruções específicas. Execute um servidor por vez se todos usam a porta 8080. Para C/C++, use Linux/WSL e dependências dos projetos oficiais. Para C#, confira o endereço impresso pelo `dotnet run` e adapte a URL ou configure a porta. Não instale as seis linguagens apenas para navegar no site.

## Referências técnicas

- [HTTP (MDN)](https://developer.mozilla.org/pt-BR/docs/Web/HTTP)
- [RFC 9110 — HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110)
- [OpenAPI 3.0.3](https://spec.openapis.org/oas/v3.0.3)
- [WebSocket API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Webhooks (GitHub)](https://docs.github.com/en/webhooks)
- [SOAP 1.1 (W3C)](https://www.w3.org/TR/2000/NOTE-SOAP-20000508/)
- [GraphQL Learn](https://graphql.org/learn/)
- [CORS (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
