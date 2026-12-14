import test from 'node:test';
import assert from 'node:assert/strict';
import {motor} from '../src/lib/enquadramento/para-piloto.mjs';
import regras from '../src/data/normativas/para/criterios.piloto.json' with {type:'json'};
const condicoes=Object.fromEntries(['ocupacaoMista','subsolo','riscoEspecifico','areaRiscoExterna','isolamentoBlocos','reducaoPorChuveiros','outraExcecao'].map(k=>[k,false]));
const base={uf:'PA',situacao:'nova',aplicabilidadeConfirmada:true,condicoes,metodo:'direto',usoConfirmado:true,areaM2:2000,alturaM:0,pavimentos:1,populacao:200,atividadeId:'c-esporte'};
const run=p=>motor.enquadrar({...base,...p});
const has=(r,m)=>r.medidas.exigidasNoRecorte.includes(m);
for(const [id,nota] of [['d-adv',8],['e-fund',7],['f-biblioteca',9],['f-igreja',6],['f-cinema',10],['f-rest',7],['h-hospital',6]]){
 test(`${id}: limite de fumaça 60 m`,()=>{for(const alturaM of [60,60.01]){const r=run({atividadeId:id,alturaM,pavimentos:21});assert.equal(r.estado,'preliminar');assert.equal(has(r,'controle_fumaca'),alturaM>60);assert.ok(r.medidas.orientacoes.some(t=>t.includes('nota '+nota+' (')));}});
}
for(const alturaM of [80,80.01])test(`A2 nota 4: ${alturaM}`,()=>{const r=run({atividadeId:'a-cond',alturaM,pavimentos:27,blocoUnico:true});for(const m of ['deteccao','PSIE','plano_emergencia'])assert.equal(has(r,m),alturaM>80);});
for(const areaM2 of [5000,5000.01])test(`B nota 6 alarme: ${areaM2}`,()=>{const r=run({atividadeId:'b-hotel',areaM2});assert.equal(has(r,'alarme'),areaM2>5000);});
for(const [atividadeId,expected] of [['c-eletro',false],['c-esporte',false],['c-shopping',true]])test(`CMAR nota 4 ${atividadeId}`,()=>{const r=run({atividadeId});assert.equal(has(r,'CMAR'),expected);assert.ok(r.medidas.orientacoes.some(t=>t.includes('nota 4 (')));});
for(const [areaM2,alturaM,pavimentos,limite] of [[4999,0,1,5000],[5000,0,1,5000],[5001,0,1,5000],[2999,9,4,3000],[3000,9,4,3000],[3001,9,4,3000]])test(`C2 triagem conservadora ${areaM2}/${alturaM}`,()=>{const r=run({areaM2,alturaM,pavimentos});assert.equal(has(r,'chuveiros'),areaM2>=limite);assert.equal(has(r,'alarme'),areaM2>=limite);if(areaM2<limite)assert.ok(r.medidas.pendentesDeConferencia.some(t=>t.startsWith('chuveiros (nota ')));else assert.ok(r.medidas.orientacoes.some(t=>t.includes('exigência conservadora')));});
test('C1 notas 5 e 6 não se aplicam, mas células incondicionais mantidas',()=>{const r=run({atividadeId:'c-eletro',areaM2:8000});assert.ok(!has(r,'chuveiros'));assert.ok(!has(r,'alarme'));const alta=run({atividadeId:'c-eletro',alturaM:31,pavimentos:12});assert.ok(has(alta,'chuveiros'));assert.ok(has(alta,'alarme'));});
test('F6 iluminação obrigatória e orientação 20 lux',()=>{const r=run({atividadeId:'f-boate'});assert.ok(has(r,'iluminacao'));assert.ok(r.medidas.orientacoes.some(t=>t.includes('20 lux')));});
test('C compartimentação original mantida, alternativa não automática',()=>{const r=run({});assert.ok(has(r,'compartimentacao_horizontal'));assert.ok(r.medidas.orientacoes.some(t=>t.includes('Pode ser substituído')));});
test('C detecção depende área do depósito: não presume ausência',()=>{const r=run({});assert.ok(r.medidas.pendentesDeConferencia.includes('deteccao (nota 7)'));});
for(const [k,ref] of [['subsolo','Tabela 5'],['ocupacaoMista','Ocupação mista'],['reducaoPorChuveiros','Tabela A2'],['isolamentoBlocos','Isolamento de risco']])test(`condição ${k} continua bloqueada com motivo`,()=>{const r=run({condicoes:{...condicoes,[k]:true}});assert.equal(r.estado,'pendente');assert.ok(r.motivo.includes(ref));assert.equal(r.hidrantes,undefined);});
test('inventário: cada regra tem nota e célula na matriz',()=>{const d=regras.notasIT01;for(const [k,r] of Object.entries(d.regras)){const [t,m,n]=k.split('|');assert.ok(d.tabelas[t].especificas[n.slice(1)],k);assert.ok(Object.entries(regras.tabelasPorGrupo).some(([g,tab])=>(regras.tabelaPorDivisao[g]??'4'+g)===t&&tab[m]?.includes(n)),k);}});
