# Python / graphql

pip install fastapi uvicorn strawberry-graphql
uvicorn main:app --port 8080

Envie {"query":"{ produtos { id nome } }"} para POST /graphql.
