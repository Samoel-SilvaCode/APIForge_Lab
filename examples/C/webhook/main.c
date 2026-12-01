#include "civetweb.h"
#include <stdio.h>
#include <string.h>
static int handler(struct mg_connection *c, void *data) {
    (void)data;
    if (strcmp(mg_get_request_info(c)->request_method,"POST") != 0) {
        mg_printf(c,"HTTP/1.1 405 Method Not Allowed\r\nContent-Length: 0\r\n\r\n"); return 405;
    }
    char body[4096]; int n = mg_read(c,body,sizeof(body)-1);
    if (n < 1) {mg_printf(c,"HTTP/1.1 400 Bad Request\r\nContent-Length: 0\r\n\r\n");return 400;}
    body[n]=0; printf("Evento: %s\n",body);
    mg_printf(c,"HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nConnection: close\r\n\r\n{\"recebido\":true}");
    return 200;
}
int main(void) {
    const char *options[] = {"listening_ports", "127.0.0.1:8080", NULL};
    struct mg_context *ctx = mg_start(NULL, NULL, options);
    if (!ctx) return 1;
    mg_set_request_handler(ctx, "/webhook", handler, NULL);
    puts("Servidor em http://localhost:8080. Enter para parar.");
    getchar(); mg_stop(ctx); return 0;
}
