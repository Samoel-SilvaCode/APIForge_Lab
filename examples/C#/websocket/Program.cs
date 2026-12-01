using System.Net.WebSockets;
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.UseWebSockets();
app.Map("/ws", async context => {
    if (!context.WebSockets.IsWebSocketRequest) { context.Response.StatusCode=400; return; }
    using var ws = await context.WebSockets.AcceptWebSocketAsync();
    var buf = new byte[4096];
    while (ws.State == WebSocketState.Open) {
        var r = await ws.ReceiveAsync(new ArraySegment<byte>(buf), context.RequestAborted);
        if (r.MessageType == WebSocketMessageType.Close) {
            await ws.CloseAsync(WebSocketCloseStatus.NormalClosure, "", default); break;
        }
        await ws.SendAsync(new ArraySegment<byte>(buf,0,r.Count), r.MessageType,r.EndOfMessage,default);
    }
});
app.Run("http://localhost:8080");
