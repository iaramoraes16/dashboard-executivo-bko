# dashboard-executivo-bko
Dashboard Executivo do BackOffice Comercial — Net Turbo Telecom.

O painel é uma página HTML que roda sozinha no navegador (Chrome ou Edge recomendados), **sem depender do claude.ai**. Ele lê a planilha **Controle de Contratos.xlsx** (abas `KPIs Apresentação` e `KPI_Historico`) e gera cards, gráficos, o filtro de semestre e o PowerPoint mensal.

## Como usar (sem configurar nada)
1. Baixe o repositório (ou só `index.html`, `config.js` e a pasta `vendor/`) para uma pasta do computador.
2. Abra `index.html` no Chrome ou Edge (duplo clique funciona).
3. Clique em **Carregar planilha** e escolha `Controle de Contratos.xlsx` — ou arraste o arquivo para a página.

Dica: use a cópia **sincronizada do SharePoint/OneDrive** no seu computador (botão "Sincronizar" ou "Adicionar atalho a Meus arquivos" na biblioteca do site equipe.backoffice). No Chrome/Edge o painel lembra o arquivo e o relê sozinho quando ele muda (a cada 15 min e sempre que você volta para a aba). Na próxima abertura, basta confirmar o acesso no botão **Reabrir**.

A última leitura fica guardada no navegador, então o painel abre na hora com os últimos números, mesmo antes de reler a planilha.

## Leitura direta do SharePoint (opcional, precisa da TI)
Para o painel ler a planilha direto do SharePoint com o login Microsoft de quem abre a página:
1. A TI cria um **registro de aplicativo** no Microsoft Entra ID: plataforma **SPA (aplicativo de página única)**, permissão delegada do Microsoft Graph **Files.Read.All**, e URL de redirecionamento igual ao endereço onde o painel ficará hospedado.
2. Preencha `clientId` e `tenantId` em `config.js` (não são senhas). `driveId` e `itemId` do arquivo já estão preenchidos.
3. Hospede a pasta num endereço `https://` **privado** da empresa (ex.: servidor web interno ou Azure Static Web Apps com acesso restrito). Não use GitHub Pages público: a página e a configuração ficariam abertas a qualquer pessoa.

Com isso, o painel mostra **Entrar com Microsoft**, lê a planilha pelo Microsoft Graph, só baixa o arquivo de novo quando ele muda, e se atualiza a cada 15 minutos. Cada pessoa só vê os dados se tiver acesso ao arquivo no SharePoint.

## Estrutura
| Arquivo | O que é |
|---|---|
| `index.html` | Painel (CSS, parser, filtro, gráficos, app, gerador de PowerPoint e PptxGenJS embutidos) |
| `config.js` | Configuração (intervalo de atualização, link da planilha, dados opcionais do Microsoft 365) |
| `vendor/xlsx.full.min.js` | SheetJS 0.18.5 (leitura do .xlsx no navegador) |
| `vendor/msal-browser.min.js` | MSAL 4.30 (login Microsoft; só carrega se `clientId` estiver preenchido) |
| `tests/fonte.test.js` | Teste da leitura do .xlsx + parser com planilha sintética: `node tests/fonte.test.js` |

A planilha continua sendo o contrato: os títulos dos blocos da aba `KPIs Apresentação` precisam se manter (ver `docs/ARQUITETURA.md`).
