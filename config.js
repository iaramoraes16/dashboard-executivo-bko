// config.js — configuração do painel (sem senhas nem segredos: nada aqui é sigiloso).
//
// Por padrão o painel funciona SEM configurar nada: clique em "Abrir planilha" e escolha o arquivo
// Controle de Contratos.xlsx (de preferência a cópia sincronizada do SharePoint/OneDrive no seu computador).
//
// Leitura direta do SharePoint (opcional): peça à TI um "registro de aplicativo" no Microsoft Entra ID
// (tipo SPA, permissão delegada Files.Read.All, URL de redirecionamento = endereço onde o painel fica
// hospedado) e preencha clientId e tenantId abaixo. Passo a passo no README.
window.BKO_CONFIG = {
  // minutos entre releituras automáticas (SharePoint ou arquivo local)
  atualizarMinutos: 15,

  // link "Abrir planilha no SharePoint" do menu lateral
  linkPlanilha: 'https://braservicoscomunicacao.sharepoint.com/:x:/r/sites/equipe.backoffice/_layouts/15/Doc.aspx?sourcedoc=%7Bacdfdec7-30be-4261-9381-a193724e03ee%7D&action=edit',

  microsoft365: {
    clientId: '',   // ID do aplicativo (cliente) — vazio = leitura direta desligada
    tenantId: '',   // ID do diretório (locatário) da Net Turbo
    redirectUri: '', // vazio = o próprio endereço da página
    // arquivo Controle de Contratos.xlsx no site equipe.backoffice (IDs do Microsoft Graph)
    driveId: 'b!yeucghL5E0ys9t5RHuFnAfWZE6jYXqVOudnZ64cnMB5v35jXsu79RYUfTareZcP6',
    itemId: '01AKBRHBWH33P2ZPRQMFBJHANBSNZE4A7O',
  },
};
