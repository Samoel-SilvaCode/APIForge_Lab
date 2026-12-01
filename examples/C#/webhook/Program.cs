var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var recebidos = new System.Collections.Concurrent.ConcurrentDictionary<string, byte>();
app.MapPost("/webhook", (Evento e) => {
    if (string.IsNullOrEmpty(e.id)) return Results.BadRequest();
    return Results.Ok(new { duplicado = !recebidos.TryAdd(e.id, 0) });
});
app.Run("http://localhost:8080");
record Evento(string id, string type);
