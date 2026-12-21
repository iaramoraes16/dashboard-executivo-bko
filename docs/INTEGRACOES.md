# Integrações e operação

## Atual (independente do Claude)
Fonte: Controle de Contratos.xlsx no SharePoint; abas KPIs Apresentação e KPI_Historico. O painel não usa mais `window.claude` (nem conector nem downloads). A planilha é lida no próprio navegador com SheetJS (`vendor/xlsx.full.min.js`) e convertida, por `fonte.js`, no mesmo texto por aba que o parser já interpretava.

Formas de leitura, em ordem de prioridade na abertura:
1. **Microsoft Graph** (opcional): ativo quando `config.js` tem `clientId` (registro de aplicativo SPA no Entra ID, permissão delegada Files.Read.All). Login pela MSAL (`vendor/msal-browser.min.js`), `GET /drives/{driveId}/items/{itemId}` para conferir o eTag e `/content` só quando o arquivo mudou. Exige hospedagem https privada; não funciona por `file://`.
2. **Arquivo local lembrado** (Chrome/Edge, File System Access API): o identificador do arquivo fica no IndexedDB; relê quando a data de modificação muda (a cada `atualizarMinutos` e ao voltar para a aba). Ao reabrir o navegador, o acesso precisa ser reconfirmado com um clique.
3. **Envio manual** (botão Carregar planilha ou arrastar e soltar), em qualquer navegador; sem releitura automática.

A última leitura (texto das duas abas, sem o arquivo inteiro) fica no `localStorage` do navegador e é exibida na abertura. Exportação PowerPoint usa download nativo do navegador.

Nenhum segredo no repositório: `clientId`, `tenantId`, `driveId` e `itemId` são identificadores, não credenciais. O acesso aos dados depende da permissão de cada usuário no SharePoint (Graph) ou de ter o arquivo.

## Limitações conhecidas
- Leitura pelo Microsoft Graph implementada, mas **não testada** de ponta a ponta: depende do registro de aplicativo pela TI.
- Arquivo local lembrado testado apenas pelo envio manual em ambiente automatizado; o seletor de arquivo do Chrome/Edge precisa de validação manual.
- Os valores vêm do último cálculo salvo na planilha (valores em cache das fórmulas). Rodar "Atualizar KPIs" e salvar antes de ler, como antes.
- SheetJS 0.18.5 (última versão no npm) tem avisos de segurança para arquivos maliciosos; aqui lê apenas a planilha da própria equipe. Para atualizar, substituir `vendor/xlsx.full.min.js` pela versão 0.20.x de cdn.sheetjs.com.

## GitHub
Hospedagem aprovada em 07/12/2026: GitHub Pages via `.github/workflows/pages.yml` (a cada push em develop, ou manual). Publica só index.html, config.js e vendor/. A página não contém dados da planilha; eles só são lidos após o login Microsoft. Endereço esperado: https://iaramoraes16.github.io/dashboard-executivo-bko/ (é a URL de redirecionamento do registro de aplicativo). Nunca enviar planilhas ou exportações ao repositório.
