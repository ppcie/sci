import test from 'node:test';
import assert from 'node:assert/strict';
import {motor} from '../src/lib/enquadramento/para-piloto.mjs';
import {criarContextoHidraulico as criar, validarContextoHidraulico as validar, lerContextoHidraulico as ler} from '../src/lib/enquadramento/transicao-hidraulica.mjs';
const base={uf:'PA',situacao:'nova',aplicabilidadeConfirmada:true,usoConfirmado:true,metodo:'direto',atividadeId:'it02-a-p055-r020',areaM2:15000,alturaM:0,pavimentos:1,populacao:200,condicoes:{ocupacaoMista:false,subsolo:false,riscoEspecifico:false,areaRiscoExterna:false,isolamentoBlocos:false,reducaoPorChuveiros:false,outraExcecao:false}};
const run=(p={})=>motor.enquadrar({...base,...p});
const meta={atividade:'Escolas em geral',cnae:'',pavimentos:1};
const ctx=()=>criar(run(),1,meta);
for(const [tipo,rti,q,h,d] of [[1,18,100,80,25],[2,25,150,30,40]])test(`escola: escolha tipo ${tipo}`,()=>{const x=criar(run(),tipo,meta);assert.equal(x.tipo,tipo);assert.equal(x.rtiM3,rti);assert.equal(x.configuracoes[0].vazaoLmin,q);assert.equal(x.configuracoes[0].pressaoMca,h);assert.equal(x.configuracoes[0].dn,d);assert.equal(x.ciMJm2,300);assert.equal(x.areaM2,15000);assert.equal(x.tabela,'4E');assert.equal(x.divisao,'E-1/E-2/E-4/E-6');assert.deepEqual(ler(JSON.stringify(x)),x);});
test('tipo 3 mantém dados do motor',()=>{const x=criar(run({atividadeId:'c-esporte',areaM2:8000}),3,{...meta,atividade:'Artigos esportivos',cnae:'4763-6/02'});assert.equal(x.rtiM3,25);assert.equal(x.configuracoes[0].vazaoDoisJatosLmin,400);assert.equal(x.cnae,'4763-6/02');});
test('tipo 4 não combina alternativas',()=>{const x=criar(run({atividadeId:'i-plastico',areaM2:2000}),4,{...meta,atividade:'Artefatos plásticos'});assert.deepEqual(x.configuracoes.map(c=>[c.dn,c.pressaoMca]),[[40,65],[65,30]]);});
test('tipo 5 sem duplicação automática',()=>{const x=criar(run({atividadeId:'i-colchao',areaM2:8000}),5,{...meta,atividade:'Colchões'});assert.equal(x.rtiM3,64);assert.equal(x.configuracoes[0].vazaoLmin,600);assert.equal(x.configuracoes[0].vazaoDoisJatosLmin,null);assert.equal(x.configuracoes[0].expedicoes,'dupla');});
test('não transfere tipo não admitido',()=>assert.throws(()=>criar(run(),5,meta)));
test('não transfere quando hidrantes não exigidos',()=>assert.throws(()=>criar(run({areaM2:750}),1,meta)));
test('não transfere resultado pendente ainda que tenha parâmetros comuns',()=>assert.throws(()=>criar(run({atividadeId:'it02-a-p055-r039',areaM2:2000}),1,meta)));
test('não transfere ocupação mista',()=>assert.throws(()=>criar(run({condicoes:{...base.condicoes,ocupacaoMista:true}}),1,meta)));
test('preserva notas pendentes e não modifica resultado',()=>{const r=run(),antes=structuredClone(r),x=criar(r,1,meta);assert.deepEqual(x.pendencias,r.medidas.pendentesDeConferencia);x.configuracoes[0].dn=999;assert.deepEqual(r,antes);});
test('sessão ausente, inválida ou esquema desconhecido',()=>{for(const v of [null,'','{','{}',JSON.stringify({...ctx(),schema:2})])assert.equal(ler(v),null);});
test('rejeita valores inválidos ou incompletos',()=>{const x=ctx();for(const p of [{rtiM3:-1},{alturaM:-1},{areaM2:0},{pavimentos:0},{configuracoes:[]},{risco:'?'},{tipo:6},{ciMJm2:null}])assert.equal(validar({...x,...p}),false);});

test('validação normativa: rejeita adulterações coerentes apenas na forma do JSON',()=>{
 const x=criar(run({atividadeId:'c-esporte',areaM2:8000}),3,meta);
 for(const p of [{rtiM3:1},{areaM2:20001},{areaM2:2500},{alturaM:2},{risco:'baixo'},{tabela:'4D'},{divisao:'C-1'},{metodo:'outro'},
 {configuracoes:[{...x.configuracoes[0],pressaoMca:1}]},
 {configuracoes:[{...x.configuracoes[0],vazaoLmin:1,vazaoDoisJatosLmin:2}]},
 {configuracoes:[{...x.configuracoes[0],dn:25}]},
 {configuracoes:[{...x.configuracoes[0],mangueiraM:15}]},
 {configuracoes:[{...x.configuracoes[0],expedicoes:'inexistente'}]},
 {configuracoes:[x.configuracoes[0],x.configuracoes[0]]}]){
  assert.equal(validar({...x,...p}),false,JSON.stringify(p));
  assert.equal(ler(JSON.stringify({...x,...p})),null);
 }
 assert.equal(validar(x),true);
});
test('validação normativa: tipo 4 especial e tipo 5 mantêm as RTIs próprias e configurações completas',()=>{
 for(const [area,tipo,rti] of [[2500,4,32],[5000,4,48],[5000.01,5,64],[10000.01,5,96]]){
  const x=criar(run({atividadeId:'i-colchao',areaM2:area}),tipo,meta);assert.equal(x.rtiM3,rti);assert.deepEqual(ler(JSON.stringify(x)),x);
  assert.equal(validar({...x,rtiM3:rti-1}),false);
  if(tipo===4){assert.equal(validar({...x,configuracoes:x.configuracoes.slice(0,1)}),false);assert.equal(validar({...x,configuracoes:[...x.configuracoes].reverse()}),false);}
 }
});

test('compatibilidade: resultados hidráulicos reais do motor atravessam o novo validador',async()=>{
 const {default:atividades}=await import('../src/data/normativas/para/atividades.piloto.json',{with:{type:'json'}});
 let total=0;const tipos=new Set();
 for(const atividade of atividades){
  for(const [areaM2,alturaM,pavimentos] of [[2500,0,1],[8000,6,3],[20000,32,10]]){
   const r=run({atividadeId:atividade.id,areaM2,alturaM,pavimentos,blocoUnico:true,areaComumCobertaM2:areaM2,leitos:atividade.divisao==='A-3'?10:20,armazenamentoConfirmado:true,alturaArmazenamentoM:6});
   if(r.estado!=='preliminar'||!r.hidrantes?.alternativas)continue;
   for(const a of r.hidrantes.alternativas){
    const x=criar(r,a.tipo,{atividade:atividade.atividade,cnae:atividade.cnae??'',pavimentos});
    assert.deepEqual(ler(JSON.stringify(x)),x,`${atividade.id} / ${areaM2} / ${a.tipo}`);total++;tipos.add(a.tipo);
   }
  }
 }
 assert.ok(total>1000,`resultados validados: ${total}`);assert.deepEqual([...tipos].sort(),[1,2,3,4,5]);
});
