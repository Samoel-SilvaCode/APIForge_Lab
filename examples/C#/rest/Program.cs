var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173").AllowAnyMethod().AllowAnyHeader()));
var app = builder.Build();
app.UseCors();
var dados = new Dictionary<int, Produto> { [1] = new(1,"Teclado",120) };
var gate = new object();
int next = 2;
app.MapGet("/produtos", () => { lock(gate) return Results.Ok(dados.Values.ToArray()); });
app.MapGet("/produtos/{id:int}", (int id) => { lock(gate) return dados.TryGetValue(id,out var p)?Results.Ok(p):Results.NotFound(); });
app.MapPost("/produtos", (Entrada b) => {
    if (string.IsNullOrWhiteSpace(b.nome)||b.preco is null||b.preco<0) return Results.BadRequest();
    lock(gate) { var p=new Produto(next++,b.nome,b.preco.Value);dados[p.id]=p;return Results.Created($"/produtos/{p.id}",p); }
});
app.MapPut("/produtos/{id:int}", (int id, Entrada b) => {
    if (string.IsNullOrWhiteSpace(b.nome)||b.preco is null||b.preco<0) return Results.BadRequest();
    lock(gate) {if(!dados.ContainsKey(id))return Results.NotFound();var p=new Produto(id,b.nome,b.preco.Value);dados[id]=p;return Results.Ok(p);}
});
app.MapPatch("/produtos/{id:int}", (int id, Entrada b) => {
    if ((b.nome is null&&b.preco is null)||(b.nome is not null&&string.IsNullOrWhiteSpace(b.nome))||b.preco<0) return Results.BadRequest();
    lock(gate) {if(!dados.TryGetValue(id,out var p))return Results.NotFound();var updated=p with {nome=b.nome??p.nome,preco=b.preco??p.preco};dados[id]=updated;return Results.Ok(updated);}
});
app.MapDelete("/produtos/{id:int}", (int id) => {lock(gate) return dados.Remove(id)?Results.NoContent():Results.NotFound();});
app.Run("http://localhost:8080");
record Produto(int id,string nome,decimal preco);
record Entrada(string? nome,decimal? preco);
