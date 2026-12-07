# Diretrizes para agentes de desenvolvimento — BKO

- GitHub é a fonte oficial do código; main é a versão estável e develop é a branch de trabalho.
- Trabalhar em develop ou feature/*, revisar diferenças e abrir pull request antes de integrar a main.
- Preservar identidade Net Turbo, nomenclatura, funcionalidades e regras de negócio. Não modificar metas, fórmulas ou fontes sem aprovação do responsável BKO.
- Não usar dados fictícios como oficiais; distinguir estimativas, ausência de dados e valores reais. Conciliar com a planilha antes de aprovar.
- Hospedagem: GitHub Pages aprovado pela responsável BKO em 07/12/2026 (workflow .github/workflows/pages.yml, publica a partir de develop). A página não contém dados; eles só aparecem após login Microsoft de quem tem acesso à planilha.
- Não registrar credenciais, tokens, dados pessoais ou exportações de produção no GitHub. Manter acesso privado.
- Testar filtros, atualização, falhas de acesso, responsividade, gráficos e exportação PowerPoint. Registrar limitações e mudanças em CHANGELOG.md.
- Ler docs/ARQUITETURA.md, docs/INDICADORES.md e docs/INTEGRACOES.md antes de alterar o painel.
- A integração Claude não implica publicação automática; não afirmar que sincronização ou testes foram feitos sem evidência.
