# dashboard-executivo-bko
Dashboard Executivo do BackOffice Comercial — Net Turbo Telecom.

O painel é uma página HTML que roda sozinha no navegador (Chrome ou Edge recomendados), **sem depender do claude.ai**. Ele lê a planilha **Controle de Contratos.xlsx** (abas `KPIs Apresentação` e `KPI_Historico`) e gera cards, gráficos, o filtro de semestre e o PowerPoint mensal.

## Como usar (sem configurar nada)
1. Baixe o repositório (ou só `index.html`, `config.js` e a pasta `vendor/`) para uma pasta do computador.
2. Abra `index.html` no Chrome ou Edge (duplo clique funciona).
3. Clique em **Carregar planilha** e escolha `Controle de Contratos.xlsx` — ou arraste o arquivo para a página.

### Atualização automática (sem TI): Power Automate + arquivo leve (recomendado)
A planilha inteira é grande demais para sincronizar bem. Um fluxo do Power Automate copia só as abas de KPI para um arquivo pequeno (`kpis-bko.json`, ~60 KB) no seu OneDrive, que sincroniza sem problema:

1. **Script** — abra `Controle de Contratos.xlsx` no Excel na Web › guia **Automatizar** › **Novo script**, apague o exemplo, cole o conteúdo de `power-automate/exportar-kpis.ts` e salve com o nome **Exportar KPIs BKO**.
2. **Fluxo** — em make.powerautomate.com › **Criar** › **Fluxo da nuvem agendado**, a cada **15 minutos**, com 2 ações:
   - **Excel Online (Business) › Executar script**: Local = site equipe.backoffice, Biblioteca = Documentos, Arquivo = `/Back Office/Back office/Relatórios/Controle de Contratos.xlsx`, Script = Exportar KPIs BKO.
   - **OneDrive for Business › Criar arquivo**: Caminho da pasta = `/Painel BKO`, Nome = `kpis-bko.json`, Conteúdo = *result* (da etapa anterior).
   Salve e clique em **Testar** › **Manualmente**.
3. **Painel** — clique em **Carregar planilha** e escolha `OneDrive › Painel BKO › kpis-bko.json` (uma vez só). No Chrome/Edge o painel lembra o arquivo e relê sozinho a cada 15 min.

Se na 2ª execução o fluxo der erro de "arquivo já existe", troque a ação **Criar arquivo** por **OneDrive for Business › Atualizar arquivo**, escolhendo o `kpis-bko.json` criado.

### Alternativa: sincronizar a pasta do SharePoint
1. No SharePoint, abra o site **equipe.backoffice › Documentos › Back Office › Back office › Relatórios**.
2. Clique em **Sincronizar** (ou **Adicionar atalho a Meus arquivos**). O OneDrive passa a manter uma cópia sempre atualizada no computador, em `C:\Users\<usuário>\B R A SERVICOS DE COMUNICACAO LTDA\...Relatórios\Controle de Contratos.xlsx` (ou dentro da pasta OneDrive, no caso do atalho).
3. No painel, clique em **Carregar planilha** e escolha **esse** arquivo (não uma cópia baixada nem outra versão, como "Backup" ou "CORRIGIDO").

Daí em diante, no Chrome/Edge, o painel lembra o arquivo e relê sozinho quando o OneDrive traz uma versão nova (a cada 15 min e sempre que você volta para a aba). Depois de fechar o navegador, basta um clique em **Reabrir Controle de Contratos.xlsx** (o Chrome pode oferecer "Permitir sempre").

Se aparecer "o arquivo não tem a aba KPIs Apresentação", o painel mostra quais abas encontrou: provavelmente foi escolhido outro arquivo.

A última leitura fica guardada no navegador, então o painel abre na hora com os últimos números, mesmo antes de reler a planilha.

## Leitura direta do SharePoint (opcional, precisa da TI)
Para o painel ler a planilha direto do SharePoint com o login Microsoft de quem abre a página:
1. A TI cria um **registro de aplicativo** no Microsoft Entra ID: plataforma **SPA (aplicativo de página única)**, permissão delegada do Microsoft Graph **Files.Read.All**, e URL de redirecionamento igual ao endereço onde o painel ficará hospedado.
2. Preencha `clientId` e `tenantId` em `config.js` (não são senhas). `driveId` e `itemId` do arquivo já estão preenchidos.
3. O painel é publicado no GitHub Pages pelo workflow `.github/workflows/pages.yml` (Settings › Pages › Source = GitHub Actions), em `https://iaramoraes16.github.io/dashboard-executivo-bko/`. Use esse endereço como URL de redirecionamento (plataforma SPA) no registro do aplicativo. A página não contém dados: eles só aparecem após o login Microsoft.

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
