# Arquitetura técnica

## Estado atual
Aplicação HTML autônoma: index.html (CSS, JavaScript, imagens embutidas e PptxGenJS 4.0.1) + config.js + vendor/ (SheetJS e MSAL). Não depende do runtime Claude.

Fluxo: planilha .xlsx (Microsoft Graph, arquivo local ou envio) → fonte.js (SheetJS → texto por aba) → parser → modelo → filtro → renderização SVG e tabelas → PowerPoint (download do navegador).

| Componente lógico | Responsabilidade |
|---|---|
| fonte.js | Leitura do .xlsx no navegador e conversão das abas no texto que o parser interpreta |
| parser.js | Conversão da leitura textual da planilha em modelo estruturado |
| charts.js | Gráficos e roscas em SVG |
| filtro.js | Janelas históricas de seis meses e agregações |
| app.js | Fontes de dados (Graph, arquivo local, envio), cache, atualização, estados, renderização e ações |
| ppt-gerador.js | Geração da apresentação a partir do modelo |

Identidade: Poppins; fundo #0b2018; card #103826; destaque #38d668; borda #2e8b57; laranja #ed7d31; azul #5b9bd5. Menu lateral responsivo e modo apresentação.

## Riscos e testes pendentes
Parser depende de títulos, ordem e formato textual da aba. Ausências e erros numéricos podem virar zero na conversão; revisar antes de evoluir, sem alterar comportamento silenciosamente. Validar integridade das agregações, filtros, acessibilidade, mensagens de falha e paridade com PowerPoint. Não houve teste de execução nesta etapa.
