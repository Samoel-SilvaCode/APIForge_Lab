from fastapi import FastAPI, Request, Response, HTTPException
from pydantic import BaseModel
app = FastAPI()
recebidos = set()
@app.post("/webhook")
async def webhook(request: Request):
    evento = await request.json()
    id = evento.get("id")
    if not id: raise HTTPException(400, "id obrigatório")
    if id in recebidos: return {"duplicado": True}
    recebidos.add(id)
    return {"recebido": True, "tipo": evento.get("type")}
