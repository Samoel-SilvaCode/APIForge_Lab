from fastapi import FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], allow_methods=["*"], allow_headers=["*"])
class Produto(BaseModel):
    nome: str = Field(min_length=1)
    preco: float = Field(ge=0, allow_inf_nan=False)
class Parcial(BaseModel):
    nome: Optional[str] = Field(default=None, min_length=1)
    preco: Optional[float] = Field(default=None, ge=0, allow_inf_nan=False)
produtos = {1: {"id": 1, "nome": "Teclado", "preco": 120}}
proximo = 2

def buscar(id):
    if id not in produtos:
        raise HTTPException(404, "Produto não encontrado")
    return produtos[id]

@app.get("/produtos")
async def listar():
    return list(produtos.values())

@app.get("/produtos/{id}")
async def obter(id: int):
    return buscar(id)

@app.post("/produtos", status_code=201)
async def criar(p: Produto, response: Response):
    global proximo
    item = {"id": proximo, **p.model_dump()}
    produtos[proximo] = item
    response.headers["Location"] = f"/produtos/{proximo}"
    proximo += 1
    return item

@app.put("/produtos/{id}")
async def substituir(id: int, p: Produto):
    buscar(id)
    produtos[id] = {"id": id, **p.model_dump()}
    return produtos[id]

@app.patch("/produtos/{id}")
async def alterar(id: int, p: Parcial):
    item = buscar(id)
    campos = p.model_dump(exclude_unset=True)
    if not campos or any(v is None for v in campos.values()):
        raise HTTPException(400, "Informe campos válidos")
    item.update(campos)
    return item

@app.delete("/produtos/{id}", status_code=204)
async def remover(id: int):
    buscar(id)
    del produtos[id]
    return Response(status_code=204)
