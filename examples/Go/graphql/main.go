package main
import("net/http";"encoding/json";"github.com/graphql-go/graphql")
func main(){
    produto:=graphql.NewObject(graphql.ObjectConfig{Name:"Produto",Fields:graphql.Fields{"id":&graphql.Field{Type:graphql.Int},"nome":&graphql.Field{Type:graphql.String}}})
    query:=graphql.NewObject(graphql.ObjectConfig{Name:"Query",Fields:graphql.Fields{"produtos":&graphql.Field{Type:graphql.NewList(produto),Resolve:func(p graphql.ResolveParams)(interface{},error){return []map[string]interface{}{{"id":1,"nome":"Teclado"}},nil}}}})
    schema,err:=graphql.NewSchema(graphql.SchemaConfig{Query:query});if err!=nil{panic(err)}
    http.HandleFunc("/graphql",func(w http.ResponseWriter,r *http.Request){
        var b struct{Query string `json:"query"`};if json.NewDecoder(r.Body).Decode(&b)!=nil{w.WriteHeader(400);return}
        w.Header().Set("Content-Type","application/json");json.NewEncoder(w).Encode(graphql.Do(graphql.Params{Schema:schema,RequestString:b.Query}))
    })
    http.ListenAndServe(":8080",nil)
}
