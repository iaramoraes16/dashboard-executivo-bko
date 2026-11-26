# Integrações e operação

## Atual
Fonte: Controle de Contratos.xlsx no SharePoint; abas KPIs Apresentação e KPI_Historico. O código usa window.claude.use('mcp'), servidor Microsoft 365 e ferramenta read_resource. Exportação usa window.claude.use('downloads'). A autenticação é mediada pelo ambiente Claude. Não inserir segredos no HTML.

Configuração observada: cache fresco por 10 min, retenção configurada de 7 dias, intervalo de atualização 15 min; atualização manual solicita nova leitura. O código trata falhas de acesso e conversão, com novas tentativas. Sem runtime Claude, a leitura conectada e exportação não estão disponíveis na implementação atual.

## GitHub
Repositório privado; código não equivale a hospedagem. Claude e ChatGPT devem trabalhar com o mesmo repositório e revisar a versão antes de editar. Sincronização/publicação no Claude requer configuração própria; ainda não validada.

## Evolução proposta (não implementada)
Avaliar autenticação Microsoft Entra ID e Microsoft Graph, com permissões mínimas e autorização da TI. Separar adaptador de dados do modelo, validar acesso à planilha e definir hospedagem corporativa privada. Avaliar download nativo do navegador para PPTX. Não habilitar Pages público nem expor base corporativa.
