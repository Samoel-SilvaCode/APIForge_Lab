# C++ / webhook

Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).
cc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o
c++ main.cpp civetweb.o -pthread -ldl -o lab
./lab

Recepção HTTP real, sem parser JSON ou verificação de assinatura. Limite didático de corpo; não publicar em produção.
