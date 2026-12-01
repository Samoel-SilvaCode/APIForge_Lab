var builder = WebApplication.CreateBuilder(args);
builder.Services.AddGraphQLServer().AddQueryType<Query>();
var app = builder.Build();
app.MapGraphQL();
app.Run("http://localhost:8080");
public record Produto(int Id, string Nome);
public class Query {
    public Produto[] GetProdutos() => new[] { new Produto(1,"Teclado") };
}
