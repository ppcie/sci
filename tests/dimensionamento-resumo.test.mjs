import test from 'node:test';
import assert from 'node:assert/strict';
import {montarResumo} from '../src/lib/hidraulica/resumo-dimensionamento.mjs';
import {calcularDiametros} from '../src/lib/hidraulica/geometria.mjs';
import {selecionarTubo} from '../src/lib/hidraulica/tubulacoes.mjs';
import {calcularAlturaManometrica} from '../src/lib/hidraulica/altura-manometrica.mjs';
import {calcularPotenciaReferencia} from '../src/lib/hidraulica/potencia-referencia.mjs';
import {selecionar,adotarCandidata} from '../src/lib/hidraulica/selecao-bombas.mjs';
import {simularSuccao} from '../src/lib/hidraulica/simulador-succao.mjs';
import {avaliarNpshReferencia} from '../src/lib/hidraulica/npsh-curva.mjs';
import {avaliarJockey} from '../src/lib/hidraulica/jockey.mjs';
import {selecionarJockeyBT4} from '../src/lib/hidraulica/selecao-jockey.mjs';
import {referenciasAutomacao} from '../src/lib/hidraulica/automacao-bombas.mjs';
import fs from 'node:fs';
const json=n=>JSON.parse(fs.readFileSync(new URL('../src/data/bombas/'+n,import.meta.url),'utf8'));
const sch=json('schneider-bpi-2025.piloto.json'),thebe=json('thebe-p18-2020a.piloto.json'),curva=json('schneider-bc23-npsh-2012.piloto.json'),bt4=json('schneider-bt4-jockey-2025.piloto.json');
const ctx={schema:1,uf:'PA',estado:'preliminar',versaoMotor:'0.15.1',criadoEm:1000,atividade:'Shopping center',cnae:'',divisao:'C-3',metodo:'direto',ciMJm2:800,risco:'medio',tabela:'4C',areaM2:8000,alturaM:13,pavimentos:3,populacao:200,tipo:3,rtiM3:25,configuracoes:[{dn:40,mangueiraM:30,vazaoLmin:200,pressaoMca:40,expedicoes:'simples',vazaoDoisJatosLmin:400}],pendencias:[],observacao:'Exercício de validação'};
function caso({fab='sch',hs=4,posicao='inferior',saidas=8}={}){
 const s=selecionarTubo(3,'80','10'),r=selecionarTubo(3,'65','10');
 const diametros=calcularDiametros(ctx,{posicao,indice:0,diametroS:s.di,diametroR:r.di,vazaoTipo5:null});
 const altura=calcularAlturaManometrica({hg:13,perdaS:1.021,perdaR:13.177,pd:40});
 const potencia=calcularPotenciaReferencia({qLmin:diametros.qLmin,hman:altura.total});
 const sel=selecionar([...sch.configuracoes,...thebe.configuracoes],400,altura.total);
 const b=sel.opcoesEconomicas.find(x=>fab==='sch'?x.id.startsWith('bpi'):x.id.startsWith('thebe'));
 assert.ok(b);const bomba=adotarCandidata(sel,b.id).candidata;
 const succao=simularSuccao({hs,qLmin:400,perdaNominal:1.021,alturaMaxCatalogo:bomba.alturaMaximaSuccaoCatalogoMca,margemFabricante:bomba.margemNpshMca===undefined?.6:bomba.margemNpshMca});
 const npsh=avaliarNpshReferencia(curva,bomba.id,succao);
 const jockey=avaliarJockey({posicao,saidas,shutoffMca:bomba.pressaoSemVazaoMca,elevado:posicao==='superior'});
 return {ctx,posicao,hidrantesAcima:null,saidas,config:ctx.configuracoes[0],diametros,trechos:{s:{tubo:s,material:'Aço galvanizado',perdas:{c:120,lr:5.5,le:34.3968,lt:39.8968,total:1.021}},r:{tubo:r,material:'Aço galvanizado',perdas:{c:120,lr:126.5,le:55.7028,lt:182.2028,total:13.177}}},altura,potencia,bomba,succao,npsh,jockey,jockeyComercial:selecionarJockeyBT4(bt4.configuracoes,jockey.pressaoReferenciaMca).candidata,automacao:jockey.estado==='adotar'?referenciasAutomacao(jockey.pressaoReferenciaMca):null};
}
const campo=(r,k)=>r.secoes.flatMap(s=>s.linhas).find(a=>a[0]===k)?.[1];
test('exercício C-3: consolida dados sem recalcular',()=>{const r=montarResumo(caso());assert.equal(campo(r,'Ocupação'),'C-3');assert.equal(campo(r,'Altura manométrica requerida'),'67,198 mca');assert.equal(campo(r,'Potência comercial'),'12,50 cv');assert.match(campo(r,'Candidata selecionada'),/15,00 cv/);assert.match(campo(r,'Sugestão comercial'),/BT4/);assert.equal(campo(r,'Partida da principal (simulação)'),'61,0 mca');});
test('troca de fabricante atualiza shut-off e pressostatos, sem reutilizar NPSHr',()=>{const r=montarResumo(caso({fab:'thebe'}));assert.match(campo(r,'Candidata selecionada'),/Thebe/);assert.equal(campo(r,'NPSH requerido'),'Não disponível');assert.equal(campo(r,'Partida da principal (simulação)'),'56,8 mca');});
test('cenário de sucção desfavorável destacado',()=>{const r=montarResumo(caso({hs:8}));assert.equal(r.estado,'revisar');assert.ok(r.pendencias.some(p=>p.nivel==='revisar'&&p.texto.startsWith('NPSH:')));});
test('BT4 com sucção simulada acima do limite alerta condicionalmente',()=>{const r=montarResumo(caso({hs:3.5}));assert.ok(r.pendencias.some(p=>p.texto.includes('se instaladas na mesma cota')));});
test('jockey dispensada não exibe dados comerciais ou pressostatos antigos',()=>{const r=montarResumo(caso({posicao:'superior',hs:-2}));assert.match(campo(r,'Necessidade da jockey'),/Não indicada/);assert.equal(campo(r,'Sugestão comercial'),undefined);assert.equal(campo(r,'Partida da jockey (simulação)'),undefined);});
test('dados incompletos não são convertidos em zero',()=>{const d=caso();Object.assign(d,{diametros:null,altura:null,potencia:null,bomba:null,succao:null,npsh:null,jockeyComercial:null,automacao:null});d.trechos.s={tubo:null,material:'',perdas:null};const r=montarResumo(d);assert.equal(campo(r,'Altura manométrica requerida'),'—');assert.equal(campo(r,'NPSH disponível'),'—');assert.ok(r.pendencias.some(p=>p.texto.startsWith('Sucção: completar')));});
test('velocidade inadequada sinaliza revisão e bloqueia indicação teórica',()=>{const d=caso();d.diametros.succao.atende=false;d.bomba=null;const r=montarResumo(d);assert.equal(r.estado,'revisar');assert.equal(campo(r,'Potência comercial'),'Revisar tubulações');});
test('cenário divergente e verificação normativa pendente permanecem explícitos',()=>{const d=caso({hs:-2,saidas:null});const r=montarResumo(d);assert.ok(r.pendencias.some(p=>p.texto.includes('difere da implantação')));assert.ok(r.pendencias.some(p=>p.texto.startsWith('Jockey: completar')));});
test('resumo nunca declara aprovação completa',()=>{const r=montarResumo(caso({hs:2}));assert.equal(r.estado,'preliminar');assert.ok(r.pendencias.some(p=>p.texto.includes('projeto executivo')));});

test('rótulos profissionais preservam valores e pendências',()=>{const r=montarResumo(caso());assert.equal(campo(r,'Vazão de verificação da sucção'),'600,00 L/min');assert.match(campo(r,'NPSH requerido'),/≈ 2,8/);assert.equal(campo(r,'Compatibilidade hidráulica'),'Bomba principal compatível com a demanda hidráulica do sistema.');assert.equal(campo(r,'Limite de sucção'),'3,0 m');assert.ok(r.pendencias.some(p=>p.texto.includes('equivalência BC/BPI')));assert.ok(r.pendencias.some(p=>p.texto.includes('validação em campo')));});
test('compatibilidade não afirmada com altura insuficiente',()=>{const d=caso();d.altura.total=100;assert.equal(campo(montarResumo(d),'Compatibilidade hidráulica'),'Confirmar compatibilidade hidráulica.');});

test('saídas informadas são o número inteiro fornecido, inclusive quando a jockey é dispensada',()=>{for(const posicao of ['superior','nivel','inferior'])for(const saidas of [1,6,7,18])assert.equal(campo(montarResumo(caso({posicao,saidas})),'Saídas informadas'),String(saidas));});
test('quantidade de saídas ausente ou inválida nunca é inferida de vazão ou posição',()=>{for(const saidas of [null,0,-1,2.5,NaN,Infinity])assert.equal(campo(montarResumo(caso({saidas})),'Saídas informadas'),'Não informadas');});
test('perda total é consolidada das perdas já calculadas',()=>{const d=caso();assert.equal(campo(montarResumo(d),'Perda total de carga'),'14,198 mca');d.altura=null;assert.equal(campo(montarResumo(d),'Perda total de carga'),'—');});
