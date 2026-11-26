# Arquitetura técnica

## Estado atual
Aplicação HTML autônoma em um único arquivo index.html, com CSS, JavaScript, imagens embutidas e PptxGenJS 4.0.1. O funcionamento conectado depende do runtime Claude.

Fluxo: SharePoint → conector Microsoft 365/read_resource → parser → modelo → filtro → renderização SVG e tabelas → PowerPoint.

| Componente lógico | Responsabilidade |
|---|---|
| parser.js | Conversão da leitura textual da planilha em modelo estruturado |
| charts.js | Gráficos e roscas em SVG |
| filtro.js | Janelas históricas de seis meses e agregações |
| app.js | Integração, atualização, estados, renderização e ações |
| ppt-gerador.js | Geração da apresentação a partir do modelo |

Identidade: Poppins; fundo #0b2018; card #103826; destaque #38d668; borda #2e8b57; laranja #ed7d31; azul #5b9bd5. Menu lateral responsivo e modo apresentação.

## Riscos e testes pendentes
Parser depende de títulos, ordem e formato textual da aba. Ausências e erros numéricos podem virar zero na conversão; revisar antes de evoluir, sem alterar comportamento silenciosamente. Validar integridade das agregações, filtros, acessibilidade, mensagens de falha e paridade com PowerPoint. Não houve teste de execução nesta etapa.
