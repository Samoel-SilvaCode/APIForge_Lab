# C++ / websocket

Baixe civetweb.c e civetweb.h do projeto CivetWeb (src/ e include/).
cc -c civetweb.c -DNO_SSL -DUSE_WEBSOCKET -pthread -o civetweb.o
c++ main.cpp civetweb.o -pthread -ldl -o lab
./lab

Echo de quadros de texto; use biblioteca para mensagens fragmentadas e produção.
