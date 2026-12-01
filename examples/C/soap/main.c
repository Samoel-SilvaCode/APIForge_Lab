#include "civetweb.h"
#include <stdio.h>
#include <string.h>
static int handler(struct mg_connection *c, void *data) {
    (void)data;
    char body[4096];int n=mg_read(c,body,sizeof(body)-1);
    if(n<1) return 400;body[n]=0;
    /* Exercício: substitua esta leitura por libxml2 para XML geral. */
    char *a=strstr(body,"<a>");char *b=strstr(body,"<b>");int x,y;
    if(!a||!b||sscanf(a,"<a>%d",&x)!=1||sscanf(b,"<b>%d",&y)!=1){mg_printf(c,"HTTP/1.1 400 Bad Request\r\nContent-Length: 0\r\n\r\n");return 400;}
    mg_printf(c,"HTTP/1.1 200 OK\r\nContent-Type: text/xml\r\nConnection: close\r\n\r\n<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\"><soap:Body><SomarResponse><resultado>%lld</resultado></SomarResponse></soap:Body></soap:Envelope>",(long long)x+y);
    return 200;
}
int main(void) {
    const char *options[] = {"listening_ports", "127.0.0.1:8080", NULL};
    struct mg_context *ctx = mg_start(NULL, NULL, options);
    if (!ctx) return 1;
    mg_set_request_handler(ctx, "/soap", handler, NULL);
    puts("Servidor em http://localhost:8080. Enter para parar.");
    getchar(); mg_stop(ctx); return 0;
}
