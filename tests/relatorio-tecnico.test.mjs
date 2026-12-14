import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {exemploReferencia} from '../src/lib/hidraulica/persistencia.mjs';
import {criarContextoDireto,CHAVE_HIDRAULICA} from '../src/lib/enquadramento/transicao-hidraulica.mjs';
import {selecionarTubo} from '../src/lib/hidraulica/tubulacoes.mjs';
import {calcularDiametros} from '../src/lib/hidraulica/geometria.mjs';
import {calcularSuccao,calcularRecalque,CHAVE_SUCCAO,CHAVE_RECALQUE} from '../src/lib/hidraulica/perdas-succao.mjs';
import {calcularAlturaManometrica} from '../src/lib/hidraulica/altura-manometrica.mjs';
import {calcularPotenciaReferencia} from '../src/lib/hidraulica/potencia-referencia.mjs';
import {selecionar,adotarCandidataPreservada,referenciaShutoff} from '../src/lib/hidraulica/selecao-bombas.mjs';
import {simularSuccaoBomba} from '../src/lib/hidraulica/simulador-succao.mjs';
import {avaliarNpshReferencia,localizarFolhaNpsh} from '../src/lib/hidraulica/npsh-curva.mjs';
import {avaliarJockey} from '../src/lib/hidraulica/jockey.mjs';
import {selecionarJockey} from '../src/lib/hidraulica/selecao-jockey.mjs';
import {referenciasAutomacao} from '../src/lib/hidraulica/automacao-bombas.mjs';
import {criarRelatorio,esquemaRelatorio,VERSAO_RELATORIO} from '../src/lib/hidraulica/relatorio-tecnico.mjs';
const json=name=>JSON.parse(fs.readFileSync(new URL('../src/data/bombas/'+name+'.json',import.meta.url),'utf8'));
const banco=['schneider-bpi-2025.piloto','schneider-bpi-2025.ampliacao','thebe-p18-2020a.piloto','thebe-curvas.ampliacao','ksb-housing.principal','dancor-principal'].flatMap(name=>json(name).configuracoes);
const bancoJ=[...json('schneider-bt4-jockey-2025.piloto').configuracoes.map(b=>({...b,fabricante:'Schneider',catalogo:'Tabela de seleção 2025',pagina:61})),...['thebe-jockey.curvas','ksb-housing.jockey','dancor-jockey'].flatMap(name=>json(name).configuracoes)];
const folhas=[json('schneider-bc23-npsh-2012.piloto'),...json('thebe-npsh.ampliacao').folhas,...json('ksb-npsh.referencia').folhas];
function fixture({posicao='inferior',hg=13,direto=false,id='bpi-bc-23-r-1-1-4-15-208',incompleto=false}={}){
 const e=exemploReferencia(),ctx=direto?criarContextoDireto(8000,'3'):JSON.parse(e.dados[CHAVE_HIDRAULICA]);
 const s=selecionarTubo(3,'80','10'),r=selecionarTubo(3,'65','10');
 const diametros=calcularDiametros(ctx,{posicao,indice:0,diametroS:s.di,diametroR:r.di,vazaoTipo5:null});
 const ps=JSON.parse(e.dados[CHAVE_SUCCAO]),pr=JSON.parse(e.dados[CHAVE_RECALQUE]);
 const perdasS=calcularSuccao({qLmin:diametros.qLmin,tubo:s,material:ps.material,lr:incompleto?null:Number(ps.lr),pecas:ps.pecas}),perdasR=calcularRecalque({qLmin:diametros.qLmin,tubo:r,material:pr.material,lr:Number(pr.lr),pecas:pr.pecas});
 const altura=calcularAlturaManometrica({hg,perdaS:perdasS.total,perdaR:perdasR.total,pd:diametros.pressaoMca});
 const potencia=calcularPotenciaReferencia({qLmin:diametros.qLmin,hman:altura.total});
 const selecao=altura.total>0?adotarCandidataPreservada(selecionar(banco,diametros.qLmin,altura.total),id):null;
 const bomba=selecao?.candidata??null,succao=simularSuccaoBomba(bomba,{hs:posicao==='superior'?-2:posicao==='nivel'?0:3.5,qLmin:diametros.qLmin,perdaNominal:perdasS.total});
 const folhaNpsh=bomba?localizarFolhaNpsh(folhas,bomba.id):null,npsh=folhaNpsh&&succao?avaliarNpshReferencia(folhaNpsh,bomba.id,succao):null;
 const jockey=avaliarJockey({posicao,saidas:8,hidrantesAcima:posicao==='nivel',elevado:posicao==='superior',shutoffMca:referenciaShutoff(bomba)}),j=selecionarJockey(bancoJ,jockey.pressaoReferenciaMca),jc=jockey.estado==='adotar'?j.candidata:null;
 const d={ctx,posicao,hidrantesAcima:posicao==='nivel',saidas:8,config:ctx.configuracoes[0],diametros,trechos:{s:{tubo:s,material:'Aço galvanizado',perdas:perdasS},r:{tubo:r,material:'Aço galvanizado',perdas:perdasR}},altura,potencia,bomba,succao,npsh,jockey,jockeyComercial:jc,automacao:jc?referenciasAutomacao(jockey.pressaoReferenciaMca):null};
 return {d,options:{selecao,folhaNpsh,jockeyOpcoes:j.opcoes,fontesPecas:{s:ps.pecas,r:pr.pecas},data:new Date('2026-12-14T12:00:00Z')}};
}
test('relatório de referência usa resultados calculados, sem alterar dados',()=>{const {d,options}=fixture();const before=JSON.stringify(d);const h=criarRelatorio(d,options);assert.match(h,/67,198 mca/);assert.match(h,/Schneider BPI BC-23 R 1 1\/4/);assert.match(h,/4,344 mca/);assert.match(h,/TBO-0509/);assert.equal((h.match(/<article class="sheet">/g)||[]).length,6);assert.equal(JSON.stringify(d),before);});
test('dimensionamento direto não inventa ocupação nem carga de incêndio',()=>{const {d,options}=fixture({direto:true});const h=criarRelatorio(d,options);assert.match(h,/enquadramento normativo não verificado/);assert.doesNotMatch(h,/Centro de compras/);});
test('implantação elevada e ao nível são refletidas no esquema e jockey',()=>{for(const posicao of ['superior','nivel']){const {d,options}=fixture({posicao});const h=criarRelatorio(d,options);assert.match(h,posicao==='superior'?/Reservatório elevado/:/Reservatório ao nível do solo/);if(posicao==='superior')assert.match(h,/Dispensada para reservatório elevado confirmado/);}});
test('gravidade não apresenta páginas de bomba e NPSH',()=>{const {d,options}=fixture({hg:-100});const h=criarRelatorio(d,options);assert.match(h,/Avaliação por gravidade/);assert.doesNotMatch(h,/<h1 class="">Bomba principal<\/h1>/);assert.doesNotMatch(h,/<h1 class="">Verificação de NPSH<\/h1>/);});
test('incompleto sinaliza pendências sem números fictícios',()=>{const {d,options}=fixture({incompleto:true});const h=criarRelatorio(d,options);assert.match(h,/Seleção pendente/);assert.match(h,/NPSH requerido não confirmado/);assert.doesNotMatch(h,/NaN|undefined/);});
test('SVG de recalque centrado no corpo da bomba e no hidrante',()=>{const {d}=fixture();const h=esquemaRelatorio(d);assert.match(h,/M263 106 V/);assert.match(h,/x="249" y="106" width="28"/);assert.match(h,/V90 H531/);assert.match(h,/x="531" y="73" width="34"/);});
test('textos de entrada são escapados e equações encaminhadas para renderizador',()=>{const {d,options}=fixture();d.ctx.atividade='<script>alert(1)</script>';const tex=[];const h=criarRelatorio(d,{...options,math:s=>{tex.push(s);return '<math></math>';}});assert.doesNotMatch(h,/<script>alert/);assert.match(h,/&lt;script&gt;/);assert.ok(tex.some(s=>s.includes('\\frac')));assert.ok(tex.some(s=>s.includes('NPSH_d')));});
if(process.env.SCI_PREVIEW){const {d,options}=fixture();fs.writeFileSync(process.env.SCI_PREVIEW,criarRelatorio(d,options));}

test('cartões de potência exibem cv e kW, distinguem potência útil e potência estimada do motor',()=>{
 const {d,options}=fixture();const h=criarRelatorio(d,options);
 assert.match(h,/<small>Potência hidráulica útil<\/small><strong>5,97 cv<\/strong><small>4,393 kW<\/small><small>Potência transferida à água<\/small>/);
 assert.match(h,/<small>Potência do motor<\/small><strong>10,30 cv<\/strong><small>7,57 kW<\/small><small>Potência mecânica estimada no eixo. Rendimento da bomba: 58,0 %<\/small>/);
 assert.doesNotMatch(h,/Estimativa do motor/);assert.equal(VERSAO_RELATORIO,'0.18.0');
});
test('cartões de potência não exibem equivalências fictícias quando os dados estão pendentes',()=>{
 const {d,options}=fixture({incompleto:true});const h=criarRelatorio(d,options);
 assert.match(h,/<small>Potência hidráulica útil<\/small><strong>—<\/strong><small>Potência transferida à água<\/small>/);
 assert.match(h,/<small>Potência do motor<\/small><strong>—<\/strong>/);assert.doesNotMatch(h,/NaN|undefined|0,00 cv/);
});

test('comparação comercial omite marcas sem candidata, mantém as opções compatíveis',()=>{
 const {d,options}=fixture();const h=criarRelatorio(d,options);
 assert.doesNotMatch(h,/Sem candidata cadastrada|<td>Dancor<\/td>/);
 for(const fab of ['KSB','Schneider','Thebe'])assert.ok(h.includes(`<td>${fab}</td>`));
});
test('curvas exibem valores projetados nos eixos, sem inventar referências',()=>{
 const {d,options}=fixture();const h=criarRelatorio(d,options);
 const hq=h.match(/<svg class="chart"[\s\S]*?<\/svg>/)[0];
 const nh=h.match(/<svg class="chart npsh"[\s\S]*?<\/svg>/)[0];
 for(const v of ['24,00','67,20','71,52'])assert.ok(hq.includes(`>${v}</text>`),v);
 for(const v of ['36,00','4,34'])assert.ok(nh.includes(`>${v}</text>`),v);
 const pend=criarRelatorio({...d,npsh:null},options).match(/<svg class="chart npsh"[\s\S]*?<\/svg>/)[0];
 assert.equal((pend.match(/data-ref="h"/g)||[]).length,1);
});

test('rótulos especiais próximos não sobrepõem rótulos da grade',async()=>{
 const {rotulosReferencias}=await import('../src/lib/hidraulica/curva-bomba.mjs');
 for(const [a,b] of [[67,68],[0,0],[100,100],[50,50]]){
  const r=rotulosReferencias({x:q=>q*5,y:h=>322-h*2.84,q:24,alturas:[{valor:a,cor:'a'},{valor:b,cor:'b'}],topo:38,fundo:322});
  assert.ok(r.alturas[1].rotulo-r.alturas[0].rotulo>=15.99);assert.ok(r.alturas.every(a=>a.rotulo>=38&&a.rotulo<=322));assert.equal(r.mostrarH(r.alturas[0].rotulo),false);assert.equal(r.mostrarQ(120),false);
 }
});

test('curva interativa inclui projeções e valores das alturas e da vazão',async()=>{
 const {desenharCurva}=await import('../src/lib/hidraulica/curva-bomba.mjs');
 const {options}=fixture();const nodes=[];
 const svg={ownerDocument:{createElementNS:(_,tag)=>({tag,attrs:{},setAttribute(k,v){this.attrs[k]=v;}})},replaceChildren(){nodes.length=0;},setAttribute(){},append(e){nodes.push(e);}};
 desenharCurva(svg,options.selecao);const textos=nodes.filter(e=>e.tag==='text').map(e=>e.textContent);
 for(const v of ['24','67,198','71,52'])assert.ok(textos.includes(v),v);
 assert.equal(nodes.filter(e=>e.tag==='circle'&&e.attrs.fill==='#0d766e').length,1);
});


test('jockey: tabela e resumo identificam as pressões efetivamente consultadas',()=>{
 const {d,options}=fixture(); const h=criarRelatorio(d,options);
 assert.match(h,/<th>Q a 81 mca \(L\/min\)<\/th><th>Q a 71 mca \(L\/min\)<\/th>/);
 assert.match(h,/Vazões da selecionada \(81 mca \/ 71 mca\)/);
 assert.match(h,/<td>Thebe<\/td><td>TBO-0509<\/td><td>0,5<\/td><td>2,29<\/td><td>10,83<\/td>/);
 assert.match(h,/<td>Schneider<\/td><td>BPI BT4-0505E7<\/td><td>0,5<\/td><td>5,33<\/td><td>14,17<\/td>/);
 assert.doesNotMatch(h,/<th>Q ref\. \(L\/min\)<\/th>|<th>Q a −10 mca<\/th>/);
});
test('jockey: títulos acompanham a referência variável e não arredondam para inteiro',()=>{
 const {d,options}=fixture();const pressao=79.5;
 const selecaoJ=selecionarJockey(bancoJ,pressao);assert.ok(selecaoJ.candidata);
 d.jockey=avaliarJockey({posicao:'inferior',saidas:8,shutoffMca:pressao});
 d.jockeyComercial=selecaoJ.candidata;d.automacao=referenciasAutomacao(pressao);
 const before=JSON.stringify(d);const h=criarRelatorio(d,{...options,jockeyOpcoes:selecaoJ.opcoes});
 assert.match(h,/<th>Q a 79,5 mca \(L\/min\)<\/th><th>Q a 69,5 mca \(L\/min\)<\/th>/);
 assert.match(h,/Vazões da selecionada \(79,5 mca \/ 69,5 mca\)/);
 assert.equal(JSON.stringify(d),before);
});
test('jockey: sem candidata ou dispensada não cria tabela comercial',()=>{
 for(const args of [{incompleto:true},{posicao:'superior'}]){
  const {d,options}=fixture(args);const h=criarRelatorio(d,options);
  assert.doesNotMatch(h,/<th>Q a [^<]*mca \(L\/min\)<\/th>|Vazões da selecionada \(/);
 }
});


test('jockey: relatório identifica a bomba adotada e centraliza exclusivamente as duas colunas de vazão',()=>{
 const {d,options}=fixture();const h=criarRelatorio(d,options);
 assert.match(h,/<td>Bomba jockey selecionada<\/td>/);assert.doesNotMatch(h,/<td>Sugestão comercial<\/td>/);
 assert.match(h,/<table class="jockey-comercial"><thead><tr><th>Fabricante/);
 assert.match(h,/\.jockey-comercial th:nth-child\(n\+4\),\.jockey-comercial td:nth-child\(n\+4\)\{text-align:center\}/);
 const pend=criarRelatorio({...d,jockeyComercial:null},options);assert.doesNotMatch(pend,/<td>Bomba jockey selecionada<\/td>/);
});
test('automação: cores de cada estado, geometria e pressões preservadas; desligamento manual explícito',()=>{
 const {d,options}=fixture();const before=JSON.stringify(d);const h=criarRelatorio(d,options);
 const svg=h.match(/<svg viewBox="0 0 620 90"[\s\S]*?<\/svg>/)[0];
 for(const [pressao,cor,rotulo] of [[d.automacao.ligaPrincipal,'#b45353','Liga principal'],[d.automacao.ligaJockey,'#a57a33','Liga jockey'],[d.automacao.desligaJockey,'#0d766e','Desliga jockey']]){
  const x=30+pressao/d.automacao.escalaMax*550;assert.ok(svg.includes(`d="M${x} 35 V55" stroke="${cor}"`));
  assert.ok(svg.includes(`fill="${cor}">${rotulo} · ${pressao.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})}</text>`));
 }
 assert.match(h,/Após o acionamento automático, a bomba principal de incêndio deve ser desligada exclusivamente por comando manual em seu próprio painel\./);
 assert.equal(JSON.stringify(d),before);
});


test('principal: shut-off de cada alternativa, sem extrapolar; quatro colunas numéricas centralizadas',()=>{
 const {d,options}=fixture();const before=JSON.stringify(d);const h=criarRelatorio(d,options);
 const table=h.match(/<table class="bomba-principal-comercial">[\s\S]*?<\/table>/)[0];
 assert.match(table,/<th>cv<\/th><th>H \(mca\)<\/th><th>Shut-off \(mca\)<\/th><th>Exced\. \(mca\)<\/th>/);
 assert.match(h,/\.bomba-principal-comercial th:nth-child\(n\+3\),\.bomba-principal-comercial td:nth-child\(n\+3\)\{text-align:center\}/);
 const alternativas=options.selecao.opcoesEconomicas;
 const rows=[...table.matchAll(/<tr><td>([\s\S]*?)<\/tr>/g)].map(m=>[...m[0].matchAll(/<td>(.*?)<\/td>/g)].map(c=>c[1]));
 for(const c of alternativas){const row=rows.find(r=>r[0]===(c.fabricante??'Schneider')&&r[1].startsWith(c.modelo));assert.ok(row);assert.equal(row.length,6);const v=referenciaShutoff(c);assert.equal(row[4],Number.isFinite(v)?v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})+(c.shutoffInferido?'*':''):'—');}
 const invalid={...alternativas[0],pressaoSemVazaoMca:null};const h2=criarRelatorio(d,{...options,selecao:{...options.selecao,opcoesEconomicas:[invalid,...alternativas.slice(1)]}});assert.match(h2.match(/<table class="bomba-principal-comercial">[\s\S]*?<\/table>/)[0],/<td>—<\/td>/);
 const inferred={...alternativas[0],pressaoSemVazaoMca:200,shutoffInferido:true};const h3=criarRelatorio(d,{...options,selecao:{...options.selecao,opcoesEconomicas:[inferred,...alternativas.slice(1)]}});assert.match(h3,/<td>200,00\*<\/td>/);assert.match(h3,/Altura máxima de catálogo usada como referência de shut-off/);
 assert.equal(JSON.stringify(d),before);
});
test('NPSH: fator de Hazen-Williams usa renderizador LaTeX em linha',()=>{
 const {d,options}=fixture();const tex=[];const h=criarRelatorio(d,{...options,math:s=>{tex.push(s);return '<math display="block"><msup><mn>1,5</mn><mn>1,85</mn></msup></math>';}});
 const note=h.match(/<aside><b>Método adotado\.<\/b>[\s\S]*?<\/aside>/)[0];assert.ok(tex.includes('1{,}5^{1{,}85}'));assert.match(note,/<span class="math-inline"><math display="inline"><msup>/);assert.doesNotMatch(note,/1,5\^1,85|display="block"/);
});


test('singularidades: transições com índice subscrito, colunas numéricas centralizadas e título correto',()=>{
 const {d,options}=fixture();const antes=JSON.stringify(d);const h=criarRelatorio(d,options);
 const tabelas=[...h.matchAll(/<table class="parts">[\s\S]*?<\/table>/g)].map(m=>m[0]);assert.equal(tabelas.length,2);
 assert.match(tabelas[0],/Redução gradual — 6 × Ø<sub>i<\/sub> da sucção/);
 assert.match(tabelas[1],/Ampliação gradual — 12 × Ø<sub>i<\/sub> do recalque/);
 assert.match(tabelas[0],/<td>1<\/td><td>0,497<\/td><td>0,497<\/td>/);
 assert.match(tabelas[1],/<td>1<\/td><td>0,803<\/td><td>0,803<\/td>/);
 assert.match(h,/\.parts th:nth-child\(n\+3\),\.parts td:nth-child\(n\+3\)\{text-align:center\}/);
 assert.match(h,/Singularidades do recalque/);assert.doesNotMatch(h,/Singularidades da recalque/);
 assert.equal(JSON.stringify(d),antes);
});
