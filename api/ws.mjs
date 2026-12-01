import http from 'node:http';
import { WebSocketServer } from 'ws';
const server=http.createServer((req,res)=>{res.writeHead(426,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({erro:'Use WebSocket'}));});
const wss=new WebSocketServer({server,maxPayload:4096,perMessageDeflate:false,verifyClient:({origin,req})=>{try{return !origin||new URL(origin).host===req.headers.host}catch{return false}}});
wss.on('connection',ws=>{let count=0;const timer=setTimeout(()=>ws.close(1000,'Sessão de demonstração encerrada'),60000);ws.on('error',()=>{});ws.on('close',()=>clearTimeout(timer));ws.on('message',(data,binary)=>{if(++count>30||binary){ws.close(1008,'Limite didático');return;}if(ws.readyState===1)ws.send('Echo: '+data.toString());});});
export default server;
