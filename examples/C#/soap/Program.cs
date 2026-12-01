using System.Xml.Linq;
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapPost("/soap", async (HttpRequest request) => {
    try {
        using var reader = new StreamReader(request.Body);
        var doc = XDocument.Parse(await reader.ReadToEndAsync());
        int a = int.Parse(doc.Descendants().First(x=>x.Name.LocalName=="a").Value);
        int b = int.Parse(doc.Descendants().First(x=>x.Name.LocalName=="b").Value);
        return Results.Text($"<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><SomarResponse><resultado>{a+b}</resultado></SomarResponse></soap:Body></soap:Envelope>", "text/xml");
    } catch { return Results.BadRequest(); }
});
app.Run("http://localhost:8080");
