window.LAB_DATA = {
  "rest": {
    "title": "REST API",
    "icon": "REST",
    "level": "Fundamentos",
    "desc": "Construa recursos HTTP, rotas, CRUD e contratos JSON.",
    "intro": "REST é um estilo arquitetural orientado a recursos. O cliente envia uma requisição HTTP; o servidor responde com uma representação e um código de status. Cada requisição deve carregar o contexto necessário.",
    "flow": [
      "Cliente HTTP",
      "GET /produtos",
      "Servidor REST"
    ],
    "steps": [
      [
        "Defina o recurso",
        "Escolha um substantivo no plural, por exemplo /produtos. Identifique cada item por id."
      ],
      [
        "Projete o contrato",
        "GET consulta, POST cria, PUT substitui, PATCH altera parcialmente e DELETE remove."
      ],
      [
        "Implemente a rota",
        "Leia a entrada, valide os campos, acesse os dados e retorne JSON."
      ],
      [
        "Escolha status",
        "200 para sucesso, 201 criação, 204 sem corpo, 400 entrada inválida, 404 recurso ausente."
      ],
      [
        "Teste o comportamento",
        "Envie GET, crie um item com POST e consulte novamente. Teste entrada inválida."
      ]
    ],
    "challenge": "Monte uma rota de consulta e uma operação de criação de produtos. Declare a rota /produtos, trate GET e POST, devolva JSON e represente o status 201.",
    "hints": [
      "Comece definindo o modelo de produto: id e nome.",
      "Separe a leitura da criação: GET não altera dados.",
      "Na criação valide nome, gere id e retorne 201."
    ],
    "checks": [
      [
        "Rota /produtos",
        "/produtos"
      ],
      [
        "Leitura GET",
        "GET|get|MapGet"
      ],
      [
        "Criação POST",
        "POST|post|MapPost"
      ],
      [
        "Resposta JSON",
        "json|JSON|Json|FastAPI|Results"
      ],
      [
        "Status de criação",
        "201|Created"
      ]
    ],
    "ref": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP"
  },
  "webhook": {
    "title": "Webhook",
    "icon": "HOOK",
    "level": "Intermediário",
    "desc": "Receba eventos de pagamento e automatize integrações.",
    "intro": "Webhook é uma notificação ativa enviada por um sistema a uma URL registrada quando um evento acontece. O receptor deve responder rapidamente, validar origem e lidar com reenvios.",
    "flow": [
      "Emissor",
      "POST evento",
      "Receptor"
    ],
    "steps": [
      [
        "Defina um evento",
        "Use um identificador único e um tipo estável, como payment.approved."
      ],
      [
        "Registre a URL",
        "O sistema emissor recebe o endereço HTTPS do receptor."
      ],
      [
        "Receba o JSON",
        "Crie POST /webhook e valide os campos esperados."
      ],
      [
        "Proteja o contrato",
        "Em produção, verifique HMAC sobre os bytes brutos, com comparação segura e proteção contra replay."
      ],
      [
        "Garanta idempotência",
        "Persista o id do evento e não repita efeitos quando o mesmo evento chegar novamente."
      ]
    ],
    "challenge": "Crie um receptor POST /webhook que leia um evento JSON, identifique seu id e retorne sucesso. Explique como evitar processamento duplicado.",
    "hints": [
      "O emissor envia POST, não é o receptor que consulta.",
      "Valide id e type antes de processar.",
      "Use um conjunto ou banco com restrição única para deduplicar."
    ],
    "checks": [
      [
        "Endpoint",
        "/webhook|webhook"
      ],
      [
        "Recepção POST",
        "POST|post|MapPost"
      ],
      [
        "Identificador",
        "id|Id"
      ],
      [
        "JSON",
        "json|JSON|Json"
      ],
      [
        "Resposta de sucesso",
        "200|Ok|recebido"
      ]
    ],
    "ref": "https://docs.github.com/en/webhooks"
  },
  "websocket": {
    "title": "WebSocket",
    "icon": "WS",
    "level": "Intermediário",
    "desc": "Crie conexões persistentes e mensagens em tempo real.",
    "intro": "WebSocket inicia uma conexão com handshake HTTP e passa a transportar mensagens em ambos os sentidos. Diferente de requisições HTTP independentes, a conexão fica aberta até ser encerrada.",
    "flow": [
      "Cliente",
      "↔ mensagens",
      "Servidor WS"
    ],
    "steps": [
      [
        "Abra o endpoint",
        "Defina /ws e aceite o handshake WebSocket."
      ],
      [
        "Mantenha a sessão",
        "Após a conexão, mantenha o socket disponível para mensagens."
      ],
      [
        "Leia mensagens",
        "Use um loop ou callback para receber mensagens de texto."
      ],
      [
        "Responda ao cliente",
        "Envie uma mensagem de volta; um echo é um primeiro exercício."
      ],
      [
        "Trate desconexão",
        "Encerre recursos, limite tamanho e frequência de mensagens e valide origem."
      ]
    ],
    "challenge": "Implemente um servidor echo com endpoint /ws, aceite conexão, leia uma mensagem e devolva o conteúdo recebido.",
    "hints": [
      "Use a biblioteca WebSocket da linguagem.",
      "O loop de leitura deve parar em erro ou desconexão.",
      "A resposta via socket não usa uma nova requisição HTTP."
    ],
    "checks": [
      [
        "Endpoint",
        "/ws"
      ],
      [
        "Socket",
        "websocket|WebSocket|web_socket"
      ],
      [
        "Recebimento",
        "receive|Receive|ReadMessage|message|Message"
      ],
      [
        "Envio",
        "send|Send|write|Write"
      ],
      [
        "Encerramento",
        "close|Close|Disconnect|return"
      ]
    ],
    "ref": "https://developer.mozilla.org/en-US/docs/Web/API/WebSocket"
  },
  "soap": {
    "title": "SOAP API",
    "icon": "XML",
    "level": "Intermediário",
    "desc": "Integre serviços corporativos com envelopes XML.",
    "intro": "SOAP é um protocolo de mensagens XML. O envelope contém Header opcional e Body obrigatório. WSDL descreve operações, tipos e endpoints; SOA é uma arquitetura mais ampla, não sinônimo de SOAP.",
    "flow": [
      "Cliente SOAP",
      "POST XML",
      "Serviço SOAP"
    ],
    "steps": [
      [
        "Modele a operação",
        "Defina Somar com entradas a e b e saída resultado."
      ],
      [
        "Monte o envelope",
        "Use namespace SOAP 1.1 e elemento Body com a operação."
      ],
      [
        "Leia o XML",
        "Use parser XML adequado, valide tipos e namespace."
      ],
      [
        "Execute a operação",
        "Calcule a soma e crie SomarResponse no envelope de resposta."
      ],
      [
        "Documente e trate falhas",
        "Defina WSDL e SOAP Fault em uma implementação completa."
      ]
    ],
    "challenge": "Implemente a operação Somar em /soap, leia o envelope XML, some a e b e gere um envelope com resultado.",
    "hints": [
      "O Content-Type SOAP 1.1 é text/xml.",
      "Procure a operação no Body; não use JSON.",
      "A resposta também deve conter Envelope e Body."
    ],
    "checks": [
      [
        "Endpoint",
        "/soap|soap"
      ],
      [
        "Envelope",
        "Envelope|envelope"
      ],
      [
        "Corpo",
        "Body|body"
      ],
      [
        "Resultado",
        "resultado|SomarResponse"
      ],
      [
        "XML",
        "xml|XML|Xml"
      ]
    ],
    "ref": "https://www.w3.org/TR/2000/NOTE-SOAP-20000508/"
  },
  "graphql": {
    "title": "GraphQL",
    "icon": "GQL",
    "level": "Avançado",
    "desc": "Modele schemas, resolvers e consultas por campos.",
    "intro": "GraphQL é uma linguagem de consulta e um sistema de execução baseado em tipos. O cliente escolhe campos e o servidor executa resolvers conforme o schema. O uso comum é POST /graphql com uma query.",
    "flow": [
      "Cliente",
      "query { campos }",
      "Schema + resolver"
    ],
    "steps": [
      [
        "Defina o schema",
        "Crie Produto com id e nome e uma Query produtos que retorna uma lista."
      ],
      [
        "Implemente o resolver",
        "Associe produtos a uma fonte de dados, por exemplo uma lista em memória."
      ],
      [
        "Exponha o endpoint",
        "Receba JSON com query, variables e operationName quando necessários."
      ],
      [
        "Execute a query",
        "O runtime valida o schema e retorna apenas os campos solicitados."
      ],
      [
        "Trate erros",
        "A resposta pode conter data e errors; limite profundidade e custo em produção."
      ]
    ],
    "challenge": "Crie um schema Produto e uma query produtos que devolva id e nome. Em C/C++, implemente um cliente que consuma essa query em um servidor GraphQL real.",
    "hints": [
      "Schema e resolver são responsabilidades distintas.",
      "Teste pedindo somente nome e observe a projeção.",
      "Em C e C++ use libcurl para chamar um servidor GraphQL."
    ],
    "checks": [
      [
        "GraphQL",
        "graphql|GraphQL"
      ],
      [
        "Produtos",
        "produtos|Produtos"
      ],
      [
        "Campo id",
        "id|Id"
      ],
      [
        "Campo nome",
        "nome|Nome"
      ],
      [
        "Query/schema",
        "query|Query|schema|Schema"
      ]
    ],
    "ref": "https://graphql.org/learn/"
  }
};
window.EXAMPLES = {
  "rest": {
    "Python": {
      "file": "examples/Python/rest/main.py",
      "name": "main.py",
      "code": "from fastapi import FastAPI, Request, Response, HTTPException\nfrom pydantic import BaseModel\napp = FastAPI()\nclass Produto(BaseModel):\n    nome: str\nprodutos = {1: {\"id\": 1, \"nome\": \"Teclado\"}}\n@app.get(\"/produtos\")\ndef listar():\n    return list(produtos.values())\n@app.post(\"/produtos\", status_code=201)\ndef criar(p: Produto):\n    i = max(produtos, default=0) + 1\n    produtos[i] = {\"id\": i, \"nome\": p.nome}\n    return produtos[i]\n@app.get(\"/produtos/{id}\")\ndef buscar(id: int):\n    if id not in produtos: raise HTTPException(404, \"Não encontrado\")\n    return produtos[id]",
      "run": "pip install fastapi uvicorn\nuvicorn main:app --port 8080",
      "notes": "Acesse /docs para testar. Dados em memória; reiniciar perde os registros."
    },
    "PHP": {
      "file": "examples/PHP/rest/index.php",
      "name": "index.php",
      "code": "<?php\nheader('Content-Type: application/json');\n$method = $_SERVER['REQUEST_METHOD'];\n$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);\nif ($path !== '/produtos') { http_response_code(404); exit; }\nif ($method === 'GET') {\n    echo json_encode([['id'=>1,'nome'=>'Teclado']]);\n} elseif ($method === 'POST') {\n    $body = json_decode(file_get_contents('php://input'), true);\n    if (empty($body['nome'])) { http_response_code(400); exit; }\n    http_response_code(201);\n    echo json_encode(['id'=>2,'nome'=>$body['nome']]);\n} else { http_response_code(405); }",
      "run": "php -S localhost:8080 index.php",
      "notes": "Exemplo sem persistência: POST demonstra o contrato e não altera o GET."
    },
    "C#": {
      "file": "examples/C#/rest/Program.cs",
      "name": "Program.cs",
      "code": "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\nvar produtos = new List<Produto> { new(1, \"Teclado\") };\napp.MapGet(\"/produtos\", () => produtos);\napp.MapPost(\"/produtos\", (NovoProduto p) => {\n    var item = new Produto(produtos.Count + 1, p.nome);\n    produtos.Add(item);\n    return Results.Created($\"/produtos/{item.id}\", item);\n});\napp.Run(\"http://localhost:8080\");\nrecord Produto(int id, string nome);\nrecord NovoProduto(string nome);",
      "run": "dotnet new web --no-https (em outra pasta)\nSubstitua Program.cs pelo arquivo de exemplo.\ndotnet run",
      "notes": "Lista em memória; para concorrência real utilize banco ou sincronização."
    },
    "Go": {
      "file": "examples/Go/rest/main.go",
      "name": "main.go",
      "code": "package main\nimport (\n    \"net/http\"\n    \"encoding/json\"\n)\nfunc main() {\n    http.HandleFunc(\"/produtos\", func(w http.ResponseWriter,r *http.Request) {\n        w.Header().Set(\"Content-Type\",\"application/json\")\n        switch r.Method {\n        case \"GET\": json.NewEncoder(w).Encode([]map[string]any{{\"id\":1,\"nome\":\"Teclado\"}})\n        case \"POST\":\n            var p map[string]any\n            if json.NewDecoder(r.Body).Decode(&p)!=nil || p[\"nome\"]==nil { http.Error(w,\"Dados inválidos\",400);return }\n            p[\"id\"]=2;w.WriteHeader(201);json.NewEncoder(w).Encode(p)\n        default: w.WriteHeader(405)\n        }\n    })\n    http.ListenAndServe(\":8080\",nil)\n}",
      "run": "go run main.go",
      "notes": "Exemplo de contrato GET/POST, sem persistência."
    },
    "C": {
      "file": "examples/C/rest/main.c",
      "name": "main.c",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    const struct mg_request_info *r = mg_get_request_info(c);\n    if (strcmp(r->request_method,\"GET\") == 0) {\n        mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: application/json\\r\\nConnection: close\\r\\n\\r\\n[{\\\"id\\\":1,\\\"nome\\\":\\\"Teclado\\\"}]\");\n        return 200;\n    }\n    mg_printf(c,\"HTTP/1.1 405 Method Not Allowed\\r\\nContent-Length: 0\\r\\nConnection: close\\r\\n\\r\\n\");\n    return 405;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/produtos\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\ncc main.c civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "GET real; desafio: implemente POST com parser JSON (ex. cJSON). Compilação indicada para Linux/WSL."
    },
    "C++": {
      "file": "examples/C++/rest/main.cpp",
      "name": "main.cpp",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    const struct mg_request_info *r = mg_get_request_info(c);\n    if (strcmp(r->request_method,\"GET\") == 0) {\n        mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: application/json\\r\\nConnection: close\\r\\n\\r\\n[{\\\"id\\\":1,\\\"nome\\\":\\\"Teclado\\\"}]\");\n        return 200;\n    }\n    mg_printf(c,\"HTTP/1.1 405 Method Not Allowed\\r\\nContent-Length: 0\\r\\nConnection: close\\r\\n\\r\\n\");\n    return 405;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/produtos\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\nc++ main.cpp civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "GET real; desafio: implemente POST com parser JSON (ex. cJSON). Compilação indicada para Linux/WSL."
    }
  },
  "webhook": {
    "Python": {
      "file": "examples/Python/webhook/main.py",
      "name": "main.py",
      "code": "from fastapi import FastAPI, Request, Response, HTTPException\nfrom pydantic import BaseModel\napp = FastAPI()\nrecebidos = set()\n@app.post(\"/webhook\")\nasync def webhook(request: Request):\n    evento = await request.json()\n    id = evento.get(\"id\")\n    if not id: raise HTTPException(400, \"id obrigatório\")\n    if id in recebidos: return {\"duplicado\": True}\n    recebidos.add(id)\n    return {\"recebido\": True, \"tipo\": evento.get(\"type\")}",
      "run": "pip install fastapi uvicorn\nuvicorn main:app --port 8080",
      "notes": "Exemplo didático; em produção valide assinatura e persista a chave idempotente."
    },
    "PHP": {
      "file": "examples/PHP/webhook/index.php",
      "name": "index.php",
      "code": "<?php\nheader('Content-Type: application/json');\nif ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }\n$evento = json_decode(file_get_contents('php://input'), true);\nif (empty($evento['id'])) { http_response_code(400); exit; }\necho json_encode(['recebido'=>true,'tipo'=>$evento['type'] ?? null]);",
      "run": "php -S localhost:8080 index.php",
      "notes": "Adicione armazenamento de ids e assinatura HMAC em produção."
    },
    "C#": {
      "file": "examples/C#/webhook/Program.cs",
      "name": "Program.cs",
      "code": "var builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\nvar recebidos = new System.Collections.Concurrent.ConcurrentDictionary<string, byte>();\napp.MapPost(\"/webhook\", (Evento e) => {\n    if (string.IsNullOrEmpty(e.id)) return Results.BadRequest();\n    return Results.Ok(new { duplicado = !recebidos.TryAdd(e.id, 0) });\n});\napp.Run(\"http://localhost:8080\");\nrecord Evento(string id, string type);",
      "run": "dotnet new web --no-https (em outra pasta)\nSubstitua Program.cs.\ndotnet run",
      "notes": "Exemplo de idempotência em memória."
    },
    "Go": {
      "file": "examples/Go/webhook/main.go",
      "name": "main.go",
      "code": "package main\nimport (\n    \"net/http\"\n    \"encoding/json\"\n)\nfunc main() {\n    http.HandleFunc(\"/webhook\",func(w http.ResponseWriter,r *http.Request){\n        if r.Method!=\"POST\" { w.WriteHeader(405);return }\n        var e map[string]any\n        if json.NewDecoder(r.Body).Decode(&e)!=nil || e[\"id\"]==nil { http.Error(w,\"id obrigatório\",400);return }\n        w.Header().Set(\"Content-Type\",\"application/json\")\n        json.NewEncoder(w).Encode(map[string]any{\"recebido\":true,\"tipo\":e[\"type\"]})\n    })\n    http.ListenAndServe(\":8080\",nil)\n}",
      "run": "go run main.go",
      "notes": "Adicione assinatura e persistência idempotente em produção."
    },
    "C": {
      "file": "examples/C/webhook/main.c",
      "name": "main.c",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    if (strcmp(mg_get_request_info(c)->request_method,\"POST\") != 0) {\n        mg_printf(c,\"HTTP/1.1 405 Method Not Allowed\\r\\nContent-Length: 0\\r\\n\\r\\n\"); return 405;\n    }\n    char body[4096]; int n = mg_read(c,body,sizeof(body)-1);\n    if (n < 1) {mg_printf(c,\"HTTP/1.1 400 Bad Request\\r\\nContent-Length: 0\\r\\n\\r\\n\");return 400;}\n    body[n]=0; printf(\"Evento: %s\\n\",body);\n    mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: application/json\\r\\nConnection: close\\r\\n\\r\\n{\\\"recebido\\\":true}\");\n    return 200;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/webhook\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\ncc main.c civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Recepção HTTP real, sem parser JSON ou verificação de assinatura. Limite didático de corpo; não publicar em produção."
    },
    "C++": {
      "file": "examples/C++/webhook/main.cpp",
      "name": "main.cpp",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    if (strcmp(mg_get_request_info(c)->request_method,\"POST\") != 0) {\n        mg_printf(c,\"HTTP/1.1 405 Method Not Allowed\\r\\nContent-Length: 0\\r\\n\\r\\n\"); return 405;\n    }\n    char body[4096]; int n = mg_read(c,body,sizeof(body)-1);\n    if (n < 1) {mg_printf(c,\"HTTP/1.1 400 Bad Request\\r\\nContent-Length: 0\\r\\n\\r\\n\");return 400;}\n    body[n]=0; printf(\"Evento: %s\\n\",body);\n    mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: application/json\\r\\nConnection: close\\r\\n\\r\\n{\\\"recebido\\\":true}\");\n    return 200;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/webhook\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\nc++ main.cpp civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Recepção HTTP real, sem parser JSON ou verificação de assinatura. Limite didático de corpo; não publicar em produção."
    }
  },
  "websocket": {
    "Python": {
      "file": "examples/Python/websocket/main.py",
      "name": "main.py",
      "code": "from fastapi import FastAPI, WebSocket, WebSocketDisconnect\napp = FastAPI()\n@app.websocket(\"/ws\")\nasync def socket(ws: WebSocket):\n    await ws.accept()\n    try:\n        while True:\n            msg = await ws.receive_text()\n            await ws.send_text(\"Echo: \" + msg)\n    except WebSocketDisconnect:\n        pass",
      "run": "pip install fastapi \"uvicorn[standard]\"\nuvicorn main:app --port 8080",
      "notes": "Conecte ws://localhost:8080/ws no cliente WebSocket."
    },
    "PHP": {
      "file": "examples/PHP/websocket/main.php",
      "name": "main.php",
      "code": "<?php\nrequire 'vendor/autoload.php';\nuse Ratchet\\MessageComponentInterface;\nuse Ratchet\\ConnectionInterface;\nclass EchoServer implements MessageComponentInterface {\n    public function onOpen(ConnectionInterface $conn) {}\n    public function onMessage(ConnectionInterface $from, $msg) {\n        $from->send('Echo: ' . $msg);\n    }\n    public function onClose(ConnectionInterface $conn) {}\n    public function onError(ConnectionInterface $conn, \\Exception $e) { $conn->close(); }\n}\n$app = new Ratchet\\App('localhost', 8080, '127.0.0.1');\n$app->route('/ws', new EchoServer(), ['*']);\n$app->run();",
      "run": "composer require cboden/ratchet\nphp main.php",
      "notes": "Conecte ws://localhost:8080/ws."
    },
    "C#": {
      "file": "examples/C#/websocket/Program.cs",
      "name": "Program.cs",
      "code": "using System.Net.WebSockets;\nvar builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.UseWebSockets();\napp.Map(\"/ws\", async context => {\n    if (!context.WebSockets.IsWebSocketRequest) { context.Response.StatusCode=400; return; }\n    using var ws = await context.WebSockets.AcceptWebSocketAsync();\n    var buf = new byte[4096];\n    while (ws.State == WebSocketState.Open) {\n        var r = await ws.ReceiveAsync(new ArraySegment<byte>(buf), context.RequestAborted);\n        if (r.MessageType == WebSocketMessageType.Close) {\n            await ws.CloseAsync(WebSocketCloseStatus.NormalClosure, \"\", default); break;\n        }\n        await ws.SendAsync(new ArraySegment<byte>(buf,0,r.Count), r.MessageType,r.EndOfMessage,default);\n    }\n});\napp.Run(\"http://localhost:8080\");",
      "run": "dotnet new web --no-https (em outra pasta)\nSubstitua Program.cs.\ndotnet run",
      "notes": "Servidor echo WebSocket."
    },
    "Go": {
      "file": "examples/Go/websocket/main.go",
      "name": "main.go",
      "code": "package main\nimport (\n    \"net/http\"\n    \"github.com/gorilla/websocket\"\n)\nfunc main() {\n    u := websocket.Upgrader{}\n    http.HandleFunc(\"/ws\",func(w http.ResponseWriter,r *http.Request){\n        c,err:=u.Upgrade(w,r,nil);if err!=nil{return};defer c.Close()\n        for { t,msg,err:=c.ReadMessage();if err!=nil{return};if c.WriteMessage(t,msg)!=nil{return} }\n    })\n    http.ListenAndServe(\":8080\",nil)\n}",
      "run": "go mod init lab\ngo get github.com/gorilla/websocket\ngo run main.go",
      "notes": "Use um cliente da mesma origem ou sem Origin; configure uma política de origem explícita em produção."
    },
    "C": {
      "file": "examples/C/websocket/main.c",
      "name": "main.c",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int connect_cb(const struct mg_connection *c, void *data) { (void)c; (void)data; return 0; }\nstatic int message_cb(struct mg_connection *c, int bits, char *msg, size_t len, void *data) {\n    (void)data;\n    if ((bits & 15) == 1) mg_websocket_write(c, MG_WEBSOCKET_OPCODE_TEXT, msg, len);\n    return 1;\n}\nint main(void) {\n    const char *options[]={\"listening_ports\",\"127.0.0.1:8080\",NULL};\n    struct mg_context *ctx=mg_start(NULL,NULL,options); if(!ctx)return 1;\n    mg_set_websocket_handler(ctx,\"/ws\",connect_cb,NULL,message_cb,NULL,NULL);\n    puts(\"ws://localhost:8080/ws\");getchar();mg_stop(ctx);return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\ncc main.c civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Echo de quadros de texto; use biblioteca para mensagens fragmentadas e produção."
    },
    "C++": {
      "file": "examples/C++/websocket/main.cpp",
      "name": "main.cpp",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int connect_cb(const struct mg_connection *c, void *data) { (void)c; (void)data; return 0; }\nstatic int message_cb(struct mg_connection *c, int bits, char *msg, size_t len, void *data) {\n    (void)data;\n    if ((bits & 15) == 1) mg_websocket_write(c, MG_WEBSOCKET_OPCODE_TEXT, msg, len);\n    return 1;\n}\nint main(void) {\n    const char *options[]={\"listening_ports\",\"127.0.0.1:8080\",NULL};\n    struct mg_context *ctx=mg_start(NULL,NULL,options); if(!ctx)return 1;\n    mg_set_websocket_handler(ctx,\"/ws\",connect_cb,NULL,message_cb,NULL,NULL);\n    puts(\"ws://localhost:8080/ws\");getchar();mg_stop(ctx);return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\nc++ main.cpp civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Echo de quadros de texto; use biblioteca para mensagens fragmentadas e produção."
    }
  },
  "soap": {
    "Python": {
      "file": "examples/Python/soap/main.py",
      "name": "main.py",
      "code": "from fastapi import FastAPI, Request, Response, HTTPException\nfrom pydantic import BaseModel\napp = FastAPI()\nimport xml.etree.ElementTree as ET\n@app.post(\"/soap\")\nasync def soap(request: Request):\n    try:\n        root = ET.fromstring(await request.body())\n        a = int(root.findtext(\".//a\")); b = int(root.findtext(\".//b\"))\n    except (ET.ParseError, TypeError, ValueError):\n        raise HTTPException(400, \"XML inválido\")\n    xml = f'<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><SomarResponse><resultado>{a+b}</resultado></SomarResponse></soap:Body></soap:Envelope>'\n    return Response(xml, media_type=\"text/xml\")",
      "run": "pip install fastapi uvicorn\nuvicorn main:app --port 8080",
      "notes": "SOAP 1.1 didático: operação Somar, sem WSDL completo e sem WS-Security. Em produção use parser XML endurecido."
    },
    "PHP": {
      "file": "examples/PHP/soap/index.php",
      "name": "index.php",
      "code": "<?php\nheader('Content-Type: text/xml; charset=utf-8');\nlibxml_use_internal_errors(true);\n$xml = simplexml_load_string(file_get_contents('php://input'), 'SimpleXMLElement', LIBXML_NONET);\nif ($xml === false) { http_response_code(400); exit; }\n$a = $xml->xpath('//*[local-name()=\"a\"]');\n$b = $xml->xpath('//*[local-name()=\"b\"]');\nif (!$a || !$b) { http_response_code(400); exit; }\n$r = (int)$a[0] + (int)$b[0];\necho '<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><SomarResponse><resultado>'.$r.'</resultado></SomarResponse></soap:Body></soap:Envelope>';",
      "run": "php -S localhost:8080 index.php",
      "notes": "Requer extensão SimpleXML. Exemplo de envelope SOAP sem WSDL."
    },
    "C#": {
      "file": "examples/C#/soap/Program.cs",
      "name": "Program.cs",
      "code": "using System.Xml.Linq;\nvar builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\napp.MapPost(\"/soap\", async (HttpRequest request) => {\n    try {\n        using var reader = new StreamReader(request.Body);\n        var doc = XDocument.Parse(await reader.ReadToEndAsync());\n        int a = int.Parse(doc.Descendants().First(x=>x.Name.LocalName==\"a\").Value);\n        int b = int.Parse(doc.Descendants().First(x=>x.Name.LocalName==\"b\").Value);\n        return Results.Text($\"<soap:Envelope xmlns:soap=\\\"http://schemas.xmlsoap.org/soap/envelope/\\\"><soap:Body><SomarResponse><resultado>{a+b}</resultado></SomarResponse></soap:Body></soap:Envelope>\", \"text/xml\");\n    } catch { return Results.BadRequest(); }\n});\napp.Run(\"http://localhost:8080\");",
      "run": "dotnet new web --no-https (em outra pasta)\nSubstitua Program.cs.\ndotnet run",
      "notes": "Exemplo SOAP 1.1 simplificado."
    },
    "Go": {
      "file": "examples/Go/soap/main.go",
      "name": "main.go",
      "code": "package main\nimport(\"net/http\";\"encoding/xml\";\"fmt\")\ntype Envelope struct { Body struct { Somar struct { A int `xml:\"a\"`; B int `xml:\"b\"` } `xml:\"Somar\"` } `xml:\"Body\"` }\nfunc main(){\n    http.HandleFunc(\"/soap\",func(w http.ResponseWriter,r *http.Request){\n        var e Envelope\n        if xml.NewDecoder(r.Body).Decode(&e)!=nil {http.Error(w,\"XML inválido\",400);return}\n        w.Header().Set(\"Content-Type\",\"text/xml\")\n        fmt.Fprintf(w,`<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><SomarResponse><resultado>%d</resultado></SomarResponse></soap:Body></soap:Envelope>`,e.Body.Somar.A+e.Body.Somar.B)\n    })\n    http.ListenAndServe(\":8080\",nil)\n}",
      "run": "go run main.go",
      "notes": "Exemplo simplificado de SOAP 1.1."
    },
    "C": {
      "file": "examples/C/soap/main.c",
      "name": "main.c",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    char body[4096];int n=mg_read(c,body,sizeof(body)-1);\n    if(n<1) return 400;body[n]=0;\n    /* Exercício: substitua esta leitura por libxml2 para XML geral. */\n    char *a=strstr(body,\"<a>\");char *b=strstr(body,\"<b>\");int x,y;\n    if(!a||!b||sscanf(a,\"<a>%d\",&x)!=1||sscanf(b,\"<b>%d\",&y)!=1){mg_printf(c,\"HTTP/1.1 400 Bad Request\\r\\nContent-Length: 0\\r\\n\\r\\n\");return 400;}\n    mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: text/xml\\r\\nConnection: close\\r\\n\\r\\n<soap:Envelope xmlns:soap=\\\"http://schemas.xmlsoap.org/soap/envelope/\\\"><soap:Body><SomarResponse><resultado>%lld</resultado></SomarResponse></soap:Body></soap:Envelope>\",(long long)x+y);\n    return 200;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/soap\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\ncc main.c civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Apenas envelope didático exato com tags a/b; não é parser XML completo."
    },
    "C++": {
      "file": "examples/C++/soap/main.cpp",
      "name": "main.cpp",
      "code": "#include \"civetweb.h\"\n#include <stdio.h>\n#include <string.h>\nstatic int handler(struct mg_connection *c, void *data) {\n    (void)data;\n    char body[4096];int n=mg_read(c,body,sizeof(body)-1);\n    if(n<1) return 400;body[n]=0;\n    /* Exercício: substitua esta leitura por libxml2 para XML geral. */\n    char *a=strstr(body,\"<a>\");char *b=strstr(body,\"<b>\");int x,y;\n    if(!a||!b||sscanf(a,\"<a>%d\",&x)!=1||sscanf(b,\"<b>%d\",&y)!=1){mg_printf(c,\"HTTP/1.1 400 Bad Request\\r\\nContent-Length: 0\\r\\n\\r\\n\");return 400;}\n    mg_printf(c,\"HTTP/1.1 200 OK\\r\\nContent-Type: text/xml\\r\\nConnection: close\\r\\n\\r\\n<soap:Envelope xmlns:soap=\\\"http://schemas.xmlsoap.org/soap/envelope/\\\"><soap:Body><SomarResponse><resultado>%lld</resultado></SomarResponse></soap:Body></soap:Envelope>\",(long long)x+y);\n    return 200;\n}\nint main(void) {\n    const char *options[] = {\"listening_ports\", \"127.0.0.1:8080\", NULL};\n    struct mg_context *ctx = mg_start(NULL, NULL, options);\n    if (!ctx) return 1;\n    mg_set_request_handler(ctx, \"/soap\", handler, NULL);\n    puts(\"Servidor em http://localhost:8080. Enter para parar.\");\n    getchar(); mg_stop(ctx); return 0;\n}",
      "run": "Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).\ncc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o\nc++ main.cpp civetweb.o -pthread -ldl -o lab\n./lab",
      "notes": "Apenas envelope didático exato com tags a/b; não é parser XML completo."
    }
  },
  "graphql": {
    "Python": {
      "file": "examples/Python/graphql/main.py",
      "name": "main.py",
      "code": "import strawberry\nfrom fastapi import FastAPI\nfrom strawberry.fastapi import GraphQLRouter\n@strawberry.type\nclass Produto:\n    id: int\n    nome: str\n@strawberry.type\nclass Query:\n    @strawberry.field\n    def produtos(self) -> list[Produto]:\n        return [Produto(id=1, nome=\"Teclado\")]\nschema = strawberry.Schema(query=Query)\napp = FastAPI()\napp.include_router(GraphQLRouter(schema), prefix=\"/graphql\")",
      "run": "pip install fastapi uvicorn strawberry-graphql\nuvicorn main:app --port 8080",
      "notes": "Envie {\"query\":\"{ produtos { id nome } }\"} para POST /graphql."
    },
    "PHP": {
      "file": "examples/PHP/graphql/index.php",
      "name": "index.php",
      "code": "<?php\nrequire 'vendor/autoload.php';\nuse GraphQL\\GraphQL;\nuse GraphQL\\Type\\Definition\\{ObjectType, Type};\nuse GraphQL\\Type\\Schema;\n$produto = new ObjectType(['name'=>'Produto','fields'=>['id'=>Type::int(),'nome'=>Type::string()]]);\n$query = new ObjectType(['name'=>'Query','fields'=>[\n    'produtos'=>['type'=>Type::listOf($produto),'resolve'=>fn()=>[['id'=>1,'nome'=>'Teclado']]]\n]]);\n$input = json_decode(file_get_contents('php://input'), true);\n$result = GraphQL::executeQuery(new Schema(['query'=>$query]), $input['query'] ?? '');\nheader('Content-Type: application/json');\necho json_encode($result->toArray());",
      "run": "composer require webonyx/graphql-php\nphp -S localhost:8080 index.php",
      "notes": "POST /graphql com JSON contendo query."
    },
    "C#": {
      "file": "examples/C#/graphql/Program.cs",
      "name": "Program.cs",
      "code": "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddGraphQLServer().AddQueryType<Query>();\nvar app = builder.Build();\napp.MapGraphQL();\napp.Run(\"http://localhost:8080\");\npublic record Produto(int Id, string Nome);\npublic class Query {\n    public Produto[] GetProdutos() => new[] { new Produto(1,\"Teclado\") };\n}",
      "run": "dotnet new web --no-https (em outra pasta)\ndotnet add package HotChocolate.AspNetCore\nSubstitua Program.cs.\ndotnet run",
      "notes": "O pacote Hot Chocolate deve ser compatível com a versão do .NET instalada."
    },
    "Go": {
      "file": "examples/Go/graphql/main.go",
      "name": "main.go",
      "code": "package main\nimport(\"net/http\";\"encoding/json\";\"github.com/graphql-go/graphql\")\nfunc main(){\n    produto:=graphql.NewObject(graphql.ObjectConfig{Name:\"Produto\",Fields:graphql.Fields{\"id\":&graphql.Field{Type:graphql.Int},\"nome\":&graphql.Field{Type:graphql.String}}})\n    query:=graphql.NewObject(graphql.ObjectConfig{Name:\"Query\",Fields:graphql.Fields{\"produtos\":&graphql.Field{Type:graphql.NewList(produto),Resolve:func(p graphql.ResolveParams)(interface{},error){return []map[string]interface{}{{\"id\":1,\"nome\":\"Teclado\"}},nil}}}})\n    schema,err:=graphql.NewSchema(graphql.SchemaConfig{Query:query});if err!=nil{panic(err)}\n    http.HandleFunc(\"/graphql\",func(w http.ResponseWriter,r *http.Request){\n        var b struct{Query string `json:\"query\"`};if json.NewDecoder(r.Body).Decode(&b)!=nil{w.WriteHeader(400);return}\n        w.Header().Set(\"Content-Type\",\"application/json\");json.NewEncoder(w).Encode(graphql.Do(graphql.Params{Schema:schema,RequestString:b.Query}))\n    })\n    http.ListenAndServe(\":8080\",nil)\n}",
      "run": "go mod init lab\ngo get github.com/graphql-go/graphql\ngo run main.go",
      "notes": "POST /graphql com query."
    },
    "C": {
      "file": "examples/C/graphql/main.c",
      "name": "main.c",
      "code": "#include <curl/curl.h>\n#include <stdio.h>\nint main(void) {\n    curl_global_init(CURL_GLOBAL_DEFAULT);\n    CURL *c=curl_easy_init(); if(!c)return 1;\n    struct curl_slist *headers=NULL;\n    headers=curl_slist_append(headers,\"Content-Type: application/json\");\n    curl_easy_setopt(c,CURLOPT_URL,\"http://localhost:8080/graphql\");\n    curl_easy_setopt(c,CURLOPT_HTTPHEADER,headers);\n    curl_easy_setopt(c,CURLOPT_POSTFIELDS,\"{\\\"query\\\":\\\"{ produtos { id nome } }\\\"}\");\n    CURLcode result=curl_easy_perform(c);\n    curl_slist_free_all(headers);curl_easy_cleanup(c);curl_global_cleanup();\n    return result==CURLE_OK?0:1;\n}",
      "run": "cc main.c -lcurl -o lab\n./lab",
      "notes": "Cliente GraphQL real via libcurl; inicie primeiro um servidor GraphQL (Python, Go, PHP ou C#). Não implementa um servidor GraphQL nativo em C/C++."
    },
    "C++": {
      "file": "examples/C++/graphql/main.cpp",
      "name": "main.cpp",
      "code": "#include <curl/curl.h>\n#include <stdio.h>\nint main(void) {\n    curl_global_init(CURL_GLOBAL_DEFAULT);\n    CURL *c=curl_easy_init(); if(!c)return 1;\n    struct curl_slist *headers=NULL;\n    headers=curl_slist_append(headers,\"Content-Type: application/json\");\n    curl_easy_setopt(c,CURLOPT_URL,\"http://localhost:8080/graphql\");\n    curl_easy_setopt(c,CURLOPT_HTTPHEADER,headers);\n    curl_easy_setopt(c,CURLOPT_POSTFIELDS,\"{\\\"query\\\":\\\"{ produtos { id nome } }\\\"}\");\n    CURLcode result=curl_easy_perform(c);\n    curl_slist_free_all(headers);curl_easy_cleanup(c);curl_global_cleanup();\n    return result==CURLE_OK?0:1;\n}",
      "run": "c++ main.cpp -lcurl -o lab\n./lab",
      "notes": "Cliente GraphQL real via libcurl; inicie primeiro um servidor GraphQL (Python, Go, PHP ou C#). Não implementa um servidor GraphQL nativo em C/C++."
    }
  }
};
window.LANGS = ["Python", "PHP", "C", "C++", "C#", "Go"];
