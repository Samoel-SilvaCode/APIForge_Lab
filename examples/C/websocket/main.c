#include "civetweb.h"
#include <stdio.h>
#include <string.h>
static int connect_cb(const struct mg_connection *c, void *data) { (void)c; (void)data; return 0; }
static int message_cb(struct mg_connection *c, int bits, char *msg, size_t len, void *data) {
    (void)data;
    if ((bits & 15) == 1) mg_websocket_write(c, MG_WEBSOCKET_OPCODE_TEXT, msg, len);
    return 1;
}
int main(void) {
    const char *options[]={"listening_ports","127.0.0.1:8080",NULL};
    struct mg_context *ctx=mg_start(NULL,NULL,options); if(!ctx)return 1;
    mg_set_websocket_handler(ctx,"/ws",connect_cb,NULL,message_cb,NULL,NULL);
    puts("ws://localhost:8080/ws");getchar();mg_stop(ctx);return 0;
}
