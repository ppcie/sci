import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {alturaNaVazao,selecionar} from '../src/lib/hidraulica/selecao-bombas.mjs';
const b=JSON.parse(readFileSync(new URL('../src/data/bombas/schneider-bpi-2025.piloto.json',import.meta.url))).configuracoes;
const near=(a,c)=>assert.ok(Math.abs(a-c)<1e-8,`${a} != ${c}`);
test('sete registros únicos, curvas monotônicas e sem cruzar células vedadas',()=>{assert.equal(b.length,7);assert.equal(new Set(b.map(x=>x.id)).size,7);for(const x of b){for(let i=1;i<x.curvaHQ.length;i++){assert.ok(x.curvaHQ[i].qM3h<x.curvaHQ[i-1].qM3h);assert.ok(x.curvaHQ[i].hMca>x.curvaHQ[i-1].hMca);}assert.equal(x.curvaNPSHr,null);for(const p of x.curvaHQ){assert.ok(!x.alturasSobrecargaMca.includes(p.hMca));assert.equal(alturaNaVazao(x,p.qM3h),p.hMca);}}});
test('interpolação 12,5 cv',()=>near(alturaNaVazao(b[4],24),63.2));
test('interpolação 15 cv',()=>near(alturaNaVazao(b[5],24),71.52));
test('exercício de referência',()=>{const r=selecionar(b,400,67.198);assert.equal(r.candidata.potenciaCv,15);assert.equal(r.resultados[4].status,'altura-insuficiente');assert.equal(r.candidata.verificacaoCompleta,false);});
test('sem extrapolação à direita, esquerda e ponto fechado',()=>{for(const q of [0,10,60])assert.equal(alturaNaVazao(b[5],q),null);});
test('cenário inferior',()=>assert.equal(selecionar(b,400,28).candidata.potenciaCv,5));
test('cenário sem solução',()=>assert.equal(selecionar(b,400,110).candidata,null));
test('rejeita entrada inválida',()=>assert.throws(()=>selecionar(b,0,30),RangeError));

import {geometriaCurva,desenharCurva} from '../src/lib/hidraulica/curva-bomba.mjs';
test('ordem econômica independe da ordem do banco',()=>{assert.equal(selecionar([...b].reverse(),400,67.198).candidata.potenciaCv,15);});
test('empate de potência prefere menor excedente',()=>{const outra={...b[5],id:'outra',curvaHQ:b[5].curvaHQ.map(p=>({...p,hMca:p.hMca+1})),alturasSobrecargaMca:[],alturasSemDadosMca:[]};assert.equal(selecionar([outra,b[5]],400,67.198).candidata.id,b[5].id);});
test('não interpola através de lacuna vedada',()=>{const t={...b[5],curvaHQ:[{qM3h:30,hMca:60},{qM3h:20,hMca:70}],alturasSobrecargaMca:[65],alturasSemDadosMca:[]};assert.equal(alturaNaVazao(t,25),null);});
test('geometria contém somente a curva selecionada e não extrapola',()=>{const r=selecionar(b,400,67.198),g=geometriaCurva(r);assert.equal(g.trechos.length,1);assert.equal(g.trechos[0].length,r.candidata.curvaHQ.length);assert.ok(g.x(r.qM3h)>=62&&g.x(r.qM3h)<=610);assert.ok(g.y(r.hRequerida)>=38&&g.y(r.hRequerida)<=322);assert.equal(geometriaCurva(selecionar(b,400,110)),null);});
test('SVG contém uma curva e um único ponto requerido, sem curvas alternativas',()=>{const make=tag=>({tag,attrs:{},children:[],setAttribute(k,v){this.attrs[k]=v;},append(e){this.children.push(e);},replaceChildren(){this.children=[];}});const svg=make('svg');svg.ownerDocument={createElementNS:(_,tag)=>make(tag)};const r=selecionar(b,400,67.198);desenharCurva(svg,r);assert.equal(svg.children.filter(n=>n.attrs.class==='curva178').length,1);assert.equal(svg.children.filter(n=>n.attrs.class==='ponto178').length,1);assert.match(svg.attrs['aria-label'],/15 cv/);desenharCurva(svg,selecionar(b,400,110));assert.equal(svg.children.length,0);});
