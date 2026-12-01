#include "civetweb.h"
#include "cJSON.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
static cJSON *items; static int next_id=2;
static int reply(struct mg_connection *c,int status,cJSON *value){
 const struct mg_request_info *r=mg_get_request_info(c);
 const char *origin=mg_get_header(c,"Origin");
 char *body=value?cJSON_PrintUnformatted(value):NULL;
 const char *reason=status==200?"OK":status==201?"Created":status==204?"No Content":status==400?"Bad Request":status==404?"Not Found":"Method Not Allowed";
 mg_printf(c,"HTTP/1.1 %d %s\r\nContent-Type: application/json\r\nConnection: close\r\n",status,reason);
 if(origin&&(!strcmp(origin,"http://localhost:5173")||!strcmp(origin,"http://127.0.0.1:5173"))) mg_printf(c,"Access-Control-Allow-Origin: %s\r\nVary: Origin\r\nAccess-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS\r\nAccess-Control-Allow-Headers: Content-Type, Authorization\r\n",origin);
 (void)r; mg_printf(c,"Content-Length: %zu\r\n\r\n",body?strlen(body):0);if(body){mg_write(c,body,strlen(body));cJSON_free(body);}cJSON_Delete(value);return status;
}
static int fail(struct mg_connection*c,int status,const char*msg){cJSON *o=cJSON_CreateObject();cJSON_AddStringToObject(o,"erro",msg);return reply(c,status,o);}
static cJSON *item(int id,const char*name,double price){cJSON *p=cJSON_CreateObject();cJSON_AddNumberToObject(p,"id",id);cJSON_AddStringToObject(p,"nome",name);cJSON_AddNumberToObject(p,"preco",price);return p;}
static int handler(struct mg_connection*c,void*unused){
 (void)unused; const struct mg_request_info*r=mg_get_request_info(c); const char*m=r->request_method; const char*path=r->local_uri; int id=0,idx=-1,n=0; int collection=!strcmp(path,"/produtos");
 if(!strcmp(m,"OPTIONS"))return reply(c,204,NULL);
 if(!collection&&(sscanf(path,"/produtos/%d%n",&id,&n)!=1||path[n]||id<=0))return fail(c,404,"Rota inexistente");
 cJSON *old=NULL;for(int i=0;i<cJSON_GetArraySize(items);i++){cJSON*p=cJSON_GetArrayItem(items,i);if(cJSON_GetObjectItem(p,"id")->valueint==id){idx=i;old=p;break;}}
 if(!strcmp(m,"GET")){if(collection)return reply(c,200,cJSON_Duplicate(items,1));return old?reply(c,200,cJSON_Duplicate(old,1)):fail(c,404,"Nao encontrado");}
 if(!strcmp(m,"DELETE")){if(collection)return fail(c,405,"Metodo invalido");if(!old)return fail(c,404,"Nao encontrado");cJSON_DeleteItemFromArray(items,idx);return reply(c,204,NULL);}
 int post=!strcmp(m,"POST"),patch=!strcmp(m,"PATCH"),put=!strcmp(m,"PUT");if(!(post||patch||put)||post!=collection)return fail(c,405,"Metodo invalido");if(!collection&&!old)return fail(c,404,"Nao encontrado");
 char buf[8193];size_t used=0;int got;while(used<sizeof(buf)-1&&(got=mg_read(c,buf+used,sizeof(buf)-1-used))>0)used+=(size_t)got;if(used==sizeof(buf)-1)return fail(c,400,"Corpo grande");buf[used]=0;
 cJSON*b=cJSON_Parse(buf);if(!cJSON_IsObject(b)){cJSON_Delete(b);return fail(c,400,"JSON invalido");}
 cJSON*name=cJSON_GetObjectItemCaseSensitive(b,"nome"),*price=cJSON_GetObjectItemCaseSensitive(b,"preco");
 if((!patch&&(!name||!price))||(!name&&!price)||(name&&(!cJSON_IsString(name)||!name->valuestring[0]))||(price&&(!cJSON_IsNumber(price)||price->valuedouble<0||!isfinite(price->valuedouble)))){cJSON_Delete(b);return fail(c,400,"Campos invalidos");}
 cJSON*p=item(post?next_id++:id,name?name->valuestring:cJSON_GetObjectItem(old,"nome")->valuestring,price?price->valuedouble:cJSON_GetObjectItem(old,"preco")->valuedouble);cJSON_Delete(b);
 if(post)cJSON_AddItemToArray(items,p);else cJSON_ReplaceItemInArray(items,idx,p);return reply(c,post?201:200,cJSON_Duplicate(p,1));
}
int main(void){items=cJSON_CreateArray();cJSON_AddItemToArray(items,item(1,"Teclado",120));const char*opts[]={"listening_ports","127.0.0.1:8080","num_threads","1",NULL};struct mg_context*ctx=mg_start(NULL,NULL,opts);if(!ctx){cJSON_Delete(items);return 1;}mg_set_request_handler(ctx,"/produtos",handler,NULL);puts("Enter para parar");getchar();mg_stop(ctx);cJSON_Delete(items);return 0;}
