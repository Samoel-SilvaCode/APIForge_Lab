#include <curl/curl.h>
#include <stdio.h>
int main(void) {
    curl_global_init(CURL_GLOBAL_DEFAULT);
    CURL *c=curl_easy_init(); if(!c)return 1;
    struct curl_slist *headers=NULL;
    headers=curl_slist_append(headers,"Content-Type: application/json");
    curl_easy_setopt(c,CURLOPT_URL,"http://localhost:8080/graphql");
    curl_easy_setopt(c,CURLOPT_HTTPHEADER,headers);
    curl_easy_setopt(c,CURLOPT_POSTFIELDS,"{\"query\":\"{ produtos { id nome } }\"}");
    CURLcode result=curl_easy_perform(c);
    curl_slist_free_all(headers);curl_easy_cleanup(c);curl_global_cleanup();
    return result==CURLE_OK?0:1;
}
