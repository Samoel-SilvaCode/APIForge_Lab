package main
import (
    "net/http"
    "github.com/gorilla/websocket"
)
func main() {
    u := websocket.Upgrader{}
    http.HandleFunc("/ws",func(w http.ResponseWriter,r *http.Request){
        c,err:=u.Upgrade(w,r,nil);if err!=nil{return};defer c.Close()
        for { t,msg,err:=c.ReadMessage();if err!=nil{return};if c.WriteMessage(t,msg)!=nil{return} }
    })
    http.ListenAndServe(":8080",nil)
}
