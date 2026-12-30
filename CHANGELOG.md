# Histórico de alterações

## 2026-12-30 — Layout executivo (develop)
- Fontes menores, cabeçalho e menu mais compactos, bordas discretas; identidade Net Turbo (verde, Poppins, logo) mantida.
- Cards da visão geral agrupados em duas faixas: Volume e Prazos.
- Gráficos mais baixos e lado a lado (Comercial em cima, C.S. embaixo); quadro de ajustes ao lado de retrabalho e squads.
- Eixo secundário sem rótulos sobrepostos nem acima de 100%; rótulos inclinados não são mais cortados à esquerda.
- Tabela de conferência começa recolhida. Folha de impressão sem menu e botões.
- Leitura da planilha, filtros, regras de negócio e PowerPoint inalterados.

## 2026-12-07 — Arquivo leve via Power Automate (develop)
- Office Script `power-automate/exportar-kpis.ts` exporta só as abas KPIs Apresentação e KPI_Historico (valores + formatos) em JSON.
- Fluxo "Painel BKO - Exportar KPIs" criado e testado (a cada 15 min; regrava o mesmo arquivo em OneDrive › Painel BKO).
- Tabelas mensais param na linha "Semestre": uma célula solta abaixo dela (bloco de protocolo da planilha real) virava mês extra no gráfico.
- O painel aceita `kpis-bko.json` (Carregar planilha, arrastar, arquivo lembrado) e gera o mesmo modelo que o .xlsx (conferido com a planilha real e em `tests/fonte.test.js`).

## 2026-12-07 — Publicação no GitHub Pages (develop)
- Workflow `.github/workflows/pages.yml` publica index.html, config.js e vendor/ a cada push em develop (aprovado pela responsável BKO).

## 2026-12-07 — Leitura mais robusta (develop)
- Aba "KPIs Apresentação" encontrada mesmo com acentos em outra codificação, espaços extras ou maiúsculas diferentes.
- Erro de arquivo errado agora mostra o nome do arquivo e as abas encontradas; arquivo protegido tem mensagem própria.
- Orientação na tela e no README para usar a cópia sincronizada da pasta Relatórios (atualização automática sem TI).

## 2026-12-03 — Painel independente do Claude (develop)
- Removida a dependência de `window.claude` (conector Microsoft 365 e downloads).
- Nova leitura da planilha no navegador (SheetJS): botão Carregar planilha, arrastar e soltar, e arquivo local lembrado com releitura automática no Chrome/Edge.
- Leitura direta do SharePoint pelo Microsoft Graph, opcional, ativada por `config.js` (depende de registro de aplicativo pela TI; não testada).
- Última leitura guardada no navegador para abertura imediata.
- PowerPoint baixado direto pelo navegador.
- Regras de negócio, parser, filtro, gráficos e layout do PowerPoint inalterados.
- Validado com a planilha real (lida em 03/12/2026): parser sem avisos, 9 seções, filtro de semestre e PowerPoint gerados. Teste automatizado com planilha sintética em `tests/fonte.test.js`.

## 2026-11-26 — Estruturação inicial (develop)
- Importação do HTML original já realizada na main pelo responsável.
- Criação da branch develop a partir da main.
- Inclusão de documentação técnica e diretrizes de desenvolvimento.
- Nenhuma alteração funcional no index.html.
- Validação operacional com SharePoint e Claude ainda pendente.
