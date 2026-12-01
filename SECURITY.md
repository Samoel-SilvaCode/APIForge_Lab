# Segurança

## Escopo

A versão 2.1 é uma ferramenta educacional. O servidor de referência e os exemplos não são sistemas de produção; não exponha diretamente esses serviços à internet. O cliente real faz solicitações autorizadas diretamente do navegador, não de um proxy. Requisições POST, PUT, PATCH e DELETE podem alterar dados reais.

## Reportar problemas

Para vulnerabilidades, prefira a aba Security → Report a vulnerability no GitHub, se o mantenedor tiver habilitado private vulnerability reporting. Caso não esteja habilitada, solicite um canal privado por issue sem publicar detalhes exploráveis, credenciais ou dados pessoais. Descreva versão, ambiente, impacto e reprodução mínima em ambiente controlado. Não teste sistemas de terceiros sem autorização. Não há SLA de resposta garantido.

## Proteções e limites

- Build por lista permitida, sem backend ou segredos no diretório público.
- Headers defensivos na Vercel: CSP, nosniff, referrer policy e proteção contra framing; validar no host real.
- CORS não é autenticação. Não use wildcard para contornar problemas com credenciais.
- Não há execução remota de código; não adicione eval ou execução de comandos vindos do usuário.
- Mantenha dependências atualizadas; execute auditoria após instalar dependências do servidor e runtimes dos exemplos. A segurança de dependências não foi auditada integralmente nesta entrega.

## V3 / Functions hospedadas

O cookie contém dados fictícios, não assinados; não há isolamento de conta nem proteção contra adulteração pelo próprio cliente. O servidor limita tamanho e quantidade de dados, bloqueia origens externas de navegador, usa SameSite=Strict e não faz requisições a destinos arbitrários. O rate limit em memória é apenas por instância e não protege contra abuso distribuído. Habilite WAF/limites da hospedagem e monitore consumo. WebSocket é limitado a 4 KiB/mensagem, 30 mensagens e 60 s. Verifique a segurança das dependências (`npm audit`) após instalar, e confirme CI e deploy.
