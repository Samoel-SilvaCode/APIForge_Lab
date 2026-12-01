# Privacidade e armazenamento

O APIForge Lab não exige conta, não possui banco de dados central e não implementa analytics ou telemetria próprios. O navegador guarda tema, linguagem, progresso, rascunhos, rotas mock e configurações do ambiente em localStorage. O workbench de rede real mantém dados e histórico em memória; recarregar descarta esse estado. Não coloque credenciais ou dados pessoais nos rascunhos/mocks, pois estes persistem localmente. A URL base salva também não deve conter segredos.

Requisições reais são enviadas diretamente para o endereço informado pelo usuário. O servidor de destino pode registrar IP, headers, corpo, horário e dados de autenticação. Bootstrap é carregado por jsDelivr, que recebe informações necessárias à entrega do recurso. O host de publicação pode manter logs técnicos próprios de acesso. Não há controle sobre as políticas desses terceiros.

Para apagar o estado do aplicativo, use as opções de reset disponíveis em Ambiente ou limpe os dados do site no navegador. Isso não apaga registros mantidos pelos servidores de destino ou hospedagem. Não use dados reais em exemplos públicos. Ao adicionar analytics, autenticação ou backend persistente, revise esta documentação e a política de privacidade antes de publicar.

## Demonstração hospedada

O cookie `apiforge_demo_v3` armazena os produtos fictícios e IDs de evento, sem conta. Tem duração de até uma hora, Path=/api, HttpOnly, SameSite=Strict e Secure em HTTPS. É um estado descartável e manipulável pelo cliente, não é autorização. O botão Restaurar demo expira esse cookie. Não use dados pessoais ou de produção. As Functions e a Vercel podem processar e registrar metadados técnicos. O limitador HTTP usa contadores temporários em memória por instância.
