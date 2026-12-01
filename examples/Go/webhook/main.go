package main
import (
    "net/http"
    "encoding/json"
)
func main() {
    http.HandleFunc("/webhook",func(w http.ResponseWriter,r *http.Request){
        if r.Method!="POST" { w.WriteHeader(405);return }
        var e map[string]any
        if json.NewDecoder(r.Body).Decode(&e)!=nil || e["id"]==nil { http.Error(w,"id obrigatório",400);return }
        w.Header().Set("Content-Type","application/json")
        json.NewEncoder(w).Encode(map[string]any{"recebido":true,"tipo":e["type"]})
    })
    http.ListenAndServe(":8080",nil)
}
