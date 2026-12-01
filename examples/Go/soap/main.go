package main
import("net/http";"encoding/xml";"fmt")
type Envelope struct { Body struct { Somar struct { A int `xml:"a"`; B int `xml:"b"` } `xml:"Somar"` } `xml:"Body"` }
func main(){
    http.HandleFunc("/soap",func(w http.ResponseWriter,r *http.Request){
        var e Envelope
        if xml.NewDecoder(r.Body).Decode(&e)!=nil {http.Error(w,"XML inválido",400);return}
        w.Header().Set("Content-Type","text/xml")
        fmt.Fprintf(w,`<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body><SomarResponse><resultado>%d</resultado></SomarResponse></soap:Body></soap:Envelope>`,e.Body.Somar.A+e.Body.Somar.B)
    })
    http.ListenAndServe(":8080",nil)
}
