# Python / REST CRUD

```sh
pip install fastapi uvicorn
uvicorn main:app --port 8080
```

Contrato didático: nome e preco obrigatórios na criação e PUT; PATCH aceita um ou ambos. Dados locais de demonstração; não use em produção sem autenticação, persistência e controle de concorrência. FastAPI retorna 422 para erros de validação do modelo. Acesse /docs.
