# Testes e critérios de aceite

## Automação local e CI

`npm run check` verifica sintaxe dos scripts JavaScript. `npm test` executa 39 testes Node: 6 testes do backend hospedado e 33 testes de integridade: 1 teste de catálogo, 30 de equivalência entre código do site e fonte, 1 de build/isolamento e 1 de ordem de carregamento. O workflow `.github/workflows/ci.yml` roda checks, testes e build em push e pull request. Ele não compila todas as linguagens e não executa browser real. Configure proteção da branch se quiser exigir aprovação de CI.

## Roteiro funcional manual

| Área | Ação | Aceite |
| --- | --- | --- |
| Interface | 390px e desktop, alternar tema, abrir menu, teclado | Sem sobreposição importante; controles acessíveis |
| REST | Criar, ler, PUT, PATCH, DELETE e ler removido | 201, 200, 200, 200, 204, 404 no simulador |
| REST | Enviar JSON inválido / preço negativo / filtros | Erro de validação e paginação esperados |
| Webhook | Repetir identificador | Sinal de duplicidade no simulador |
| WebSocket | Conectar, enviar, desconectar | Estado e mensagem echo |
| SOAP | Somar 7 e 5; XML inválido | Resultado 12; erro controlado |
| GraphQL | Selecionar nome | Projeção de campos no simulador |
| SOA | Recusar pagamento | Fluxo de compensação |
| Editor | Salvar rascunho e recarregar | Rascunho preservado e revisão textual |
| API Builder | Criar GET /clientes e exportar OpenAPI | Mock retornado e JSON exportado |
| Rede | URL autorizada, headers, status esperado, cancelamento | Resposta real ou diagnóstico coerente |

## Servidor de referência

Em outro terminal: `cd server`, `npm install`, `npm start`. Abra http://localhost:8080/health. Use os contratos de API-GUIDE.md, repetindo a sequência com cliente HTTP e WebSocket. Não execute ao mesmo tempo um exemplo que ocupa a porta 8080. Para testar CORS, compare uma requisição OPTIONS com Origin `http://localhost:5173` e outra de origem não autorizada. Teste JSON inválido e corpo acima de 64 KiB.

## Registro histórico da versão 2.1

- Testes de integridade (33) e sintaxe Node passaram; build local gerou 68 arquivos públicos.
- As notas da v2 registram verificação anterior do CRUD Python, do Chromium e de mobile; ver NOTAS-V2.md.
- Não foi realizado deploy na Vercel nem teste de rede ponta a ponta nesta versão. Os exemplos C/C++, C#, Go, PHP e as dependências do servidor devem ser verificados nos runtimes correspondentes. A política de headers/CSP precisa ser conferida no deploy real.
- Os testes de integridade comparam texto, não semântica ou segurança dos exemplos. Não anuncie cobertura total de execução.

## Registro v3.0

36 aprovados, 3 ignorados por falta de dependências (npm DNS indisponível). Os três testes são GraphQL, SOAP e WebSocket; o CI instala dependências antes de executá-los. REST, webhook, SOA, validação, limites e isolamento foram verificados. Build gera 68 arquivos. Não houve deploy nem teste real em Vercel.
