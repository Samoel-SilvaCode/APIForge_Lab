from fastapi import FastAPI, Request, Response, HTTPException
from pydantic import BaseModel
app = FastAPI()
import xml.etree.ElementTree as ET
@app.post("/soap")
async def soap(request: Request):
    try:
        root = ET.fromstring(await request.body())
        a = int(root.findtext(".//a")); b = int(root.findtext(".//b"))
    except (ET.ParseError, TypeError, ValueError):
        raise HTTPException(400, "XML inválido")
    xml = f'<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><SomarResponse><resultado>{a+b}</resultado></SomarResponse></soap:Body></soap:Envelope>'
    return Response(xml, media_type="text/xml")
