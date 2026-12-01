# Como contribuir

Obrigado pelo interesse! O objetivo é tornar o aprendizado de APIs mais acessível, com exemplos corretos e experimentação segura.

1. Abra uma issue com contexto e escopo para mudanças maiores. Faça fork, clone e crie uma branch `feat/nome` ou `fix/nome`.
2. Execute `npm run dev`; mantenha a identidade visual, responsividade, linguagem didática e distinção entre simulação e rede real.
3. Alterações em `examples/` precisam ser sincronizadas com `content.js`/`rest-examples.js`. Inclua dependências, instruções, porta, contrato, limitações e teste no README correspondente.
4. Não adicione tokens, arquivos de banco, dados pessoais ou dependências sem revisar licença e segurança. Nunca execute código arbitrário no host.
5. Rode `npm run check`, `npm test`, `npm run build`. Para Sass, use `npm run build:css` antes e versione CSS. Registre testes funcionais e o que não conseguiu testar.
6. Abra PR para main com motivação, mudanças, passos de reprodução, evidências e limitações. Prefira commits pequenos e descritivos.

Estilo: JavaScript sem framework, nomes claros, escapes de HTML, `textContent` para respostas externas, layout acessível, sem adicionar bibliotecas sem necessidade. Evite reformatar o projeto inteiro em uma correção. Respeite o código de conduta e as licenças de terceiros. Ao contribuir, confirme que possui direito de licenciar o material nos termos MIT do projeto.
