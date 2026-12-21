// Office Script "Exportar KPIs BKO" — roda na planilha Controle de Contratos.xlsx (Excel na Web › Automatizar).
// Devolve um JSON pequeno só com as abas "KPIs Apresentação" e "KPI_Historico" (valores + formato de número),
// que o fluxo do Power Automate grava em OneDrive › Painel BKO › kpis-bko.json. O painel lê esse arquivo.
function main(workbook: ExcelScript.Workbook): string {
  const nomes = ['KPIs Apresentação', 'KPI_Historico'];
  const abas: { [nome: string]: { linha0: number; coluna0: number; celulas: (string | number | boolean)[][] } } = {};
  for (const nome of nomes) {
    const ws = workbook.getWorksheet(nome);
    if (!ws) { continue; }
    const r = ws.getUsedRange(true);
    if (!r) { continue; }
    const valores = r.getValues();
    const formatos = r.getNumberFormats();
    const celulas: (string | number | boolean)[][] = [];
    for (let i = 0; i < valores.length; i++) {
      for (let j = 0; j < valores[i].length; j++) {
        const v = valores[i][j];
        if (v === '' || v === null) { continue; }
        const f = formatos[i][j];
        celulas.push(f && f !== 'General' ? [i, j, v, f] : [i, j, v]);
      }
    }
    abas[nome] = { linha0: r.getRowIndex(), coluna0: r.getColumnIndex(), celulas };
  }
  if (!abas['KPIs Apresentação']) { throw new Error('Aba "KPIs Apresentação" não encontrada.'); }
  return JSON.stringify({ formato: 'bko-kpis-1', geradoEm: new Date().toISOString(), abas });
}
