import strawberry
from fastapi import FastAPI
from strawberry.fastapi import GraphQLRouter
@strawberry.type
class Produto:
    id: int
    nome: str
@strawberry.type
class Query:
    @strawberry.field
    def produtos(self) -> list[Produto]:
        return [Produto(id=1, nome="Teclado")]
schema = strawberry.Schema(query=Query)
app = FastAPI()
app.include_router(GraphQLRouter(schema), prefix="/graphql")
