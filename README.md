# APIForge Lab

**Engenharia de APIs na prática.** Estude protocolos, entenda contratos, construa suas próprias implementações e teste requisições em um ambiente web.

![Versão 3.0.0](https://img.shields.io/badge/version-3.0.0-151A16) ![Licença MIT](https://img.shields.io/badge/license-MIT-83B34B) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E)

![Visão geral do APIForge Lab](docs/images/home.png)

## Sobre

APIForge Lab é um projeto open source de aprendizagem prática para estudantes de engenharia de software, desenvolvedores e profissionais de integração. Ele reúne cinco laboratórios, um módulo de arquitetura SOA, 30 exemplos em seis linguagens, um editor de desafios e um cliente de APIs reais. A interface está em português e funciona sem cadastro, banco de dados central ou chave de API.

## O que você pode fazer

| Área | Recursos |
| --- | --- |
| REST | GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS; CRUD, status HTTP, contratos, validação, filtros e paginação no simulador |
| Webhook | Eventos, entrega, assinatura e idempotência; envio de POST e simulação de duplicidade |
| WebSocket | Handshake, conexão bidirecional, mensagens echo e cliente de rede |
| SOAP | Envelopes XML, operação Somar, namespaces, contratos WSDL/XSD e falhas |
| GraphQL | Schema, resolvers, queries, variáveis, mutations e subscriptions (teoria); exemplos de consulta |
| SOA | Arquitetura orientada a serviços e simulação de orquestração/compensação |
| Ferramentas | Cliente HTTP real, mock HTTP, exportação OpenAPI 3.0.3, formatação JSON e validação XML |
| Desafios | Rascunhos locais, dicas progressivas, checklist de revisão estrutural e download do código |

**Linguagens:** Python, PHP, C, C++, C# e Go. Os exemplos GraphQL de C/C++ são clientes libcurl, não servidores. Os demais exemplos têm escopo didático e não implementam necessariamente todos os conceitos do respectivo módulo.

## Início rápido

Pré-requisito: Node.js 20 ou superior (CI usa Node 22). Instale as dependências para usar todos os endpoints online/localmente. O visitante do site não instala nada.

```bash
git clone https://github.com/Samoel-SilvaCode/APIForge-Lab.git
cd APIForge-Lab
npm install
npm run dev
```

O endereço do clone é o **nome de repositório proposto**: use o endereço real caso tenha publicado com outro nome. Abra <http://localhost:5173>. A folha de estilos compilada está versionada. Bootstrap 5.3.3 é carregado via CDN; o CSS próprio cobre o layout básico.

```bash
npm run check   # sintaxe JavaScript
npm test        # integridade do conteúdo e do build
npm run build   # gera dist/ para publicação
```

Para editar o Sass:

```bash
npm install
npm run build:css
npm run build
```

## Experimente sem instalação

Abra **Testar API real → Demo online**. O endereço padrão é `location.origin + '/api/produtos'`. Faça GET, POST, PUT, PATCH, DELETE, HEAD e OPTIONS. A demo mantém um catálogo descartável por navegador por até uma hora, via cookie; use Restaurar demo para voltar aos dados iniciais. Não insira dados pessoais. Os 30 exemplos continuam disponíveis e não são compilados remotamente.

A API hospedada usa Node.js, com GraphQL, XML e WebSocket implementados por bibliotecas. O modo offline permanece disponível em Ambiente. Leia [contratos da demo online](docs/HOSTED-API.md).

## Teste a sua própria API

![Cliente de rede real (imagem da versão 2.1)](docs/images/workbench.png)

1. Abra o laboratório, escolha uma linguagem e consulte **Código-fonte**.
2. Execute o exemplo ou sua implementação localmente seguindo seu README.
3. Abra **Testar API real → Minha API** (ou Servidor local). Informe método, URL absoluta, headers e body conforme o contrato.
4. Use a resposta, os headers expostos, o tempo decorrido e as asserções básicas para validar o comportamento.

Exemplo com Python (em outro terminal, a partir da raiz):

```bash
cd examples/Python/rest
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\python.exe -m pip install fastapi uvicorn
# Linux/macOS: .venv/bin/python -m pip install fastapi uvicorn
# Windows PowerShell: .\.venv\Scripts\python.exe -m uvicorn main:app --port 8080
# Linux/macOS: .venv/bin/python -m uvicorn main:app --port 8080
```

No cliente real, envie `GET http://localhost:8080/produtos`. Para criar, selecione POST e informe `{"nome":"Monitor","preco":899}` com `Content-Type: application/json`. Use o ID retornado para GET, PUT, PATCH e DELETE. Consulte o [guia de APIs](docs/API-GUIDE.md) para os contratos e erros.

> O cliente usa Fetch e WebSocket do navegador, sem proxy. O servidor precisa permitir a origem do laboratório por CORS, quando aplicável. HTTPS, TLS, rede local e headers proibidos pelo browser podem impedir requisições. O editor não compila nem executa código; o mock não cria uma API pública. Use somente servidores autorizados e dados de teste.

## Publicação na Vercel

Importe o repositório GitHub na Vercel. O `vercel.json` define o preset estático, o comando `npm run build` e a saída `dist`. O build copia apenas a aplicação e exemplos de código para `dist`. A Vercel empacota `api/index.mjs` e `api/ws.mjs` separadamente como Functions; o servidor de referência local não é publicado. O Install Command agora é `npm install --omit=dev`. Não há variável de ambiente obrigatória. Consulte [DEPLOY.md](docs/DEPLOY.md) para configuração, testes após deploy e solução de problemas.

## Estrutura

```text
APIForge-Lab/
├── index.html                  # shell da aplicação e SEO
├── assets/
│   ├── css/main.css            # CSS compilado, versionado
│   ├── favicon.svg
│   └── js/
│       ├── content.js          # catálogo e exemplos originais
│       ├── rest-examples.js    # exemplos CRUD atualizados
│       ├── app.js              # navegação, simuladores, editor e ferramentas
│       └── academy.js          # aulas ampliadas, workbench e identidade visual
├── scss/main.scss              # fonte de estilos
├── examples/                   # 30 exemplos com README por linguagem/protocolo
├── api/                        # funções HTTP e WebSocket na Vercel
├── backend/demo.cjs            # contratos, validação e estado da demo
├── server/                     # servidor Node didático, somente local
├── scripts/build.cjs           # build estático por lista de arquivos permitidos
├── tests/project.test.cjs      # testes de integridade
├── docs/                       # documentação e imagens
├── .github/                    # CI e modelos de contribuição
├── dev-server.cjs              # servidor local frontend + demo
├── package.json
└── vercel.json
```

## Documentação

- [Arquitetura, arquivos e fluxo de dados](docs/ARCHITECTURE.md)
- [Guia dos protocolos, exemplos e testes reais](docs/API-GUIDE.md)
- [Deploy GitHub/Vercel e diagnóstico](docs/DEPLOY.md)
- [Plano de testes e limites de validação](docs/TESTING.md)
- [Roadmap](docs/ROADMAP.md)
- [Contribuição](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Privacidade](docs/PRIVACY.md) · [Histórico](CHANGELOG.md)

## Estado do projeto

Versão 3.0: 39 testes definidos, 36 aprovados e 3 pendentes de instalação de dependências (GraphQL, SOAP e WebSocket). Sintaxe e build verificados. Deploy Vercel ainda não realizado. A demonstração não é um serviço de produção nem um banco compartilhado; as mutações concorrentes do mesmo navegador podem sobrescrever alterações. Recomenda-se confirmar CI e testes pós-deploy antes da divulgação.

## Contribua

Issues e pull requests são bem-vindos: ampliação de exemplos, revisão de conceitos, testes, acessibilidade, documentação, tradução e correções. Consulte [CONTRIBUTING.md](CONTRIBUTING.md) antes de enviar mudanças.

## Licença e autoria

MIT — consulte [LICENSE](LICENSE). Projeto de Samoel Silva ([GitHub](https://github.com/Samoel-SilvaCode/)). Bibliotecas externas mantêm suas próprias licenças. O projeto é educacional e não é afiliado a Postman, Stripe, Swagger ou outros fornecedores.
