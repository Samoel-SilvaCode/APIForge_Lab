# C++ / REST CRUD

```sh
# obtenha civetweb.c/.h e cJSON.c/.h dos projetos oficiais
cc -c civetweb.c -DNO_SSL -pthread -o civetweb.o
cc -c cJSON.c -o cJSON.o
c++ main.cpp civetweb.o cJSON.o -pthread -ldl -lm -o lab
./lab
```

Contrato didático: nome e preco obrigatórios na criação e PUT; PATCH aceita um ou ambos. Dados locais de demonstração; não use em produção sem autenticação, persistência e controle de concorrência. Exemplo compatível C/C++, com CivetWeb e cJSON (Linux/WSL); um worker didático. C++ usa interoperabilidade com bibliotecas C.
