package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"sync"
)

type Produto struct {
	ID    int     `json:"id"`
	Nome  string  `json:"nome"`
	Preco float64 `json:"preco"`
}
type Entrada struct {
	Nome  *string  `json:"nome"`
	Preco *float64 `json:"preco"`
}

var mu sync.Mutex
var dados = map[int]Produto{1: {1, "Teclado", 120}}
var next = 2

func reply(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if status != 204 {
		json.NewEncoder(w).Encode(body)
	}
}
func erro(w http.ResponseWriter, status int, msg string) {
	reply(w, status, map[string]string{"erro": msg})
}
func handler(w http.ResponseWriter, r *http.Request) {
	o := r.Header.Get("Origin")
	if o == "http://localhost:5173" || o == "http://127.0.0.1:5173" {
		w.Header().Set("Access-Control-Allow-Origin", o)
		w.Header().Set("Vary", "Origin")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	}
	if r.Method == "OPTIONS" {
		reply(w, 204, nil)
		return
	}
	mu.Lock()
	defer mu.Unlock()
	id := 0
	collection := r.URL.Path == "/produtos"
	if !collection {
		var err error
		id, err = strconv.Atoi(strings.TrimPrefix(r.URL.Path, "/produtos/"))
		if !strings.HasPrefix(r.URL.Path, "/produtos/") || err != nil || id <= 0 {
			erro(w, 404, "Rota inexistente")
			return
		}
	}
	old, exists := dados[id]
	switch r.Method {
	case "GET":
		if collection {
			list := []Produto{}
			for _, p := range dados {
				list = append(list, p)
			}
			reply(w, 200, list)
		} else if exists {
			reply(w, 200, old)
		} else {
			erro(w, 404, "Não encontrado")
		}
		return
	case "DELETE":
		if collection {
			erro(w, 405, "Método inválido")
			return
		}
		if !exists {
			erro(w, 404, "Não encontrado")
			return
		}
		delete(dados, id)
		reply(w, 204, nil)
		return
	case "POST", "PUT", "PATCH":
		if (r.Method == "POST") != collection {
			erro(w, 405, "Método inválido")
			return
		}
		if !collection && !exists {
			erro(w, 404, "Não encontrado")
			return
		}
		var b Entrada
		if json.NewDecoder(http.MaxBytesReader(w, r.Body, 65536)).Decode(&b) != nil {
			erro(w, 400, "JSON inválido")
			return
		}
		if r.Method != "PATCH" && (b.Nome == nil || b.Preco == nil) || b.Nome == nil && b.Preco == nil {
			erro(w, 400, "Campos obrigatórios")
			return
		}
		if b.Nome != nil {
			if strings.TrimSpace(*b.Nome) == "" {
				erro(w, 400, "Nome inválido")
				return
			}
			old.Nome = *b.Nome
		}
		if b.Preco != nil {
			if *b.Preco < 0 {
				erro(w, 400, "Preço inválido")
				return
			}
			old.Preco = *b.Preco
		}
		status := 200
		if collection {
			id = next
			next++
			status = 201
			w.Header().Set("Location", "/produtos/"+strconv.Itoa(id))
		}
		old.ID = id
		dados[id] = old
		reply(w, status, old)
	default:
		erro(w, 405, "Método não permitido")
	}
}
func main() {
	http.HandleFunc("/produtos", handler)
	http.HandleFunc("/produtos/", handler)
	if err := http.ListenAndServe("127.0.0.1:8080", nil); err != nil {
		panic(err)
	}
}
