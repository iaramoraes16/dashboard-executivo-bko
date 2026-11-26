# Dicionário inicial de indicadores

Fonte: index.html (parser e renderização); não substitui a política oficial nem a validação da planilha.

| Indicador | Regra implementada / origem |
|---|---|
| SLA Comercial | Meta 1h por tarefa; tempo médio, envios, transições e percentual na meta |
| SLA C.S. | Meta 8h por tarefa; mesmas dimensões |
| Tarefas dentro/fora da meta | Dados exatos quando colunas de apoio existem; fallback estimado: arredondar transições × percentual na meta, fora = transições − dentro |
| Retorno Comercial/C.S. | Tempo médio, contratos com retorno e retornos |
| Retrabalho | Histórico: soma ret_total / soma env_total; válidos = env_total − ret_total |
| Ajustes contratuais | Contagem por tipo no mês de referência |
| Squads | Contratos, retornos, tempo médio |
| New Adds | Volume mensal; colaborador e insígnia |
| Solicitações | Volume mensal; colaborador, motivo, categoria e área |
| Produtividade | Envios e solicitações diários; média por dia útil |
| Protocolos | Venda → protocolo, meta 4h; média histórica = soma prot_h / soma prot_n; percentual = prot_ok / prot_n |
| Declínes | Valor e quantidade mensal; motivos |

## Cuidados
Um contrato pode ter múltiplas tarefas. Não confundir contratos, tarefas e transições. Para histórico, agregar numeradores e denominadores, não calcular média simples de percentuais. A tolerância operacional de SLA e demais políticas externas precisam de confirmação na planilha e com o BKO. Preservar distinção entre dados estimados e exatos.

## Pendências
Completar rastreabilidade das fórmulas e células da planilha, confirmar denominadores e validar totais com o fechamento oficial. Não foram validados dados reais nesta etapa.
