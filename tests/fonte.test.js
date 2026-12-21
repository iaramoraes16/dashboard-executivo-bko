// Teste da leitura do .xlsx (fonte.js) + parser.js, com uma planilha sintética (sem dados reais).
// Rodar: node tests/fonte.test.js (usa o vendor/xlsx.full.min.js do próprio repositório)
'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const vm = require('vm');
const XLSX = require(path.join(__dirname, '..', 'vendor', 'xlsx.full.min.js'));

// carrega fonte.js e parser.js direto do index.html (mesmo código da página)
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const bloco = (marca) => { const i = html.indexOf(`<script>// ${marca}`); return html.slice(i + 8, html.indexOf('</script>', i)); };
const ctx = { module: undefined };
vm.createContext(ctx);
vm.runInContext(`var raiz = this; ${bloco('fonte.js')}\n${bloco('parser.js')}`, ctx);
const { FonteBKO, ParserBKO } = ctx;
const igual = (a, b, msg) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), msg); // objetos de outro contexto vm

// planilha sintética: coluna A vazia, como a original
const ws = {};
const put = (ref, v, z) => { ws[ref] = typeof v === 'number' ? { t: 'n', v, z } : { t: 's', v }; };
put('B3', 'Mês de referência ▸'); put('C3', 'Nov/26'); put('D3', 'Monitoramento semestral | Jun/26 a Nov/26');
put('C6', 1223, '0'); put('D6', 123226, '"R$" #,##0');
put('C7', 'Contratos enviados no semestre'); put('D7', 'Declínes no semestre (R$)');
put('B10', 'SLA de Envios – Comercial (meta 1h)');
['Mês', 'Tempo médio', 'Meta', 'Envios', 'Transições', '% na meta'].forEach((t, i) => put(XLSX.utils.encode_cell({ r: 10, c: 1 + i }), t));
put('B12', 'Nov/26'); put('C12', 35 / 1440, '[h]:mm'); put('D12', 1 / 24, '[h]:mm'); put('E12', 127, '0'); put('F12', 410, '0'); put('G12', 0.97, '0%');
put('B13', 'Semestre'); put('C13', 34 / 1440, '[h]:mm'); put('D13', 1 / 24, '[h]:mm'); put('E13', 813, '0'); put('F13', 3130, '0'); put('G13', 0.91, '0%');
put('H14', 0.4868); // célula solta abaixo de "Semestre" (existe na planilha real, bloco de protocolo)
put('B15', 'Em Nov/26: tempo médio de 0:35 por tarefa');
put('B20', 'Texto com\nquebra de linha');
ws['!ref'] = 'A1:H20';
const wsH = {};
wsH.A1 = { t: 's', v: 'mes' }; wsH.B1 = { t: 's', v: 'rotulo' }; wsH.C1 = { t: 's', v: 'env_com' };
wsH.A2 = { t: 'n', v: 46327, z: 'dd/mm/yyyy' }; wsH.B2 = { t: 's', v: 'Nov/26' }; wsH.C2 = { t: 'n', v: 127 };
wsH['!ref'] = 'A1:C2';
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'KPIs Apresentação');
XLSX.utils.book_append_sheet(wb, wsH, 'KPI_Historico');
const dados = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });

const { texto, textoHist } = FonteBKO.extrair(XLSX, dados);
assert.match(texto.split('\n')[0], /^## Sheet: KPIs Apresentação \(B3:/, 'intervalo começa na primeira linha/coluna com conteúdo');
assert.ok(!/\tquebra/.test(texto) && /Texto com quebra de linha/.test(texto), 'quebras de linha viram espaço');

const m = ParserBKO.modelo(texto);
assert.strictEqual(m.ref, 'Nov/26');
igual(m.cards.map((c) => c.valor), ['1223', 'R$ 123,226']);
igual(m.slaCom.rotulos, ['Nov/26']);
assert.strictEqual(m.slaCom.meses[0].envios, 127);
assert.strictEqual(Math.round(m.slaCom.meses[0].tm * 1440), 35);
assert.strictEqual(m.slaCom.meses[0].pctMeta, 0.97);
assert.strictEqual(m.slaCom.periodo.transicoes, 3130);

const h = ParserBKO.historico(textoHist);
igual([h[0].ano, h[0].mes, h[0].rotulo, h[0].env_com], [2026, 11, 'Nov/26', 127], 'data do histórico vira AAAA-MM-DD');

const outra = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(outra, XLSX.utils.aoa_to_sheet([['x']]), 'Planilha1');
assert.throws(() => FonteBKO.extrair(XLSX, XLSX.write(outra, { type: 'array', bookType: 'xlsx' })), /KPIs Apresentação/, 'arquivo errado dá mensagem clara');
// aba com o nome em outra codificação de acentos (NFD) e espaço no fim também é aceita
const variante = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(variante, ws, 'KPIs Apresentação '.normalize('NFD'));
const v = FonteBKO.extrair(XLSX, XLSX.write(variante, { type: 'array', bookType: 'xlsx' }));
assert.strictEqual(ParserBKO.modelo(v.texto).ref, 'Nov/26');
assert.strictEqual(v.textoHist, '');
assert.throws(() => FonteBKO.extrair(XLSX, XLSX.write(outra, { type: 'array', bookType: 'xlsx' }), 'x.xlsx'), /Abas encontradas: "Planilha1"/);
// kpis-bko.json (Office Script do Power Automate): mesmas células, valores crus + formato → mesmo modelo
const celulas = [];
let l0 = Infinity, c0 = Infinity;
for (const ref of Object.keys(ws)) { if (ref[0] === '!') { continue; } const a = XLSX.utils.decode_cell(ref); l0 = Math.min(l0, a.r); c0 = Math.min(c0, a.c); }
for (const ref of Object.keys(ws)) { if (ref[0] === '!') { continue; } const a = XLSX.utils.decode_cell(ref); const x = ws[ref]; celulas.push(x.z ? [a.r - l0, a.c - c0, x.v, x.z] : [a.r - l0, a.c - c0, x.v]); }
const json = JSON.stringify({ formato: 'bko-kpis-1', geradoEm: '2026-12-07T12:00:00Z', abas: { 'KPIs Apresentação': { linha0: l0, coluna0: c0, celulas }, KPI_Historico: { linha0: 0, coluna0: 0, celulas: [[0, 0, 'mes'], [0, 1, 'rotulo'], [0, 2, 'env_com'], [1, 0, 46327, 'dd/mm/yyyy'], [1, 1, 'Nov/26'], [1, 2, 127]] } } });
const j = FonteBKO.extrairJson(XLSX, json);
igual(ParserBKO.modelo(j.texto), ParserBKO.modelo(texto), 'json e xlsx dão o mesmo modelo');
igual(ParserBKO.historico(j.textoHist)[0].ano, 2026);
assert.throws(() => FonteBKO.extrairJson(XLSX, '{"x":1}'), /Exportar KPIs BKO/);
console.log('ok — fonte.js + parser.js');
