import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/distribuicao-vazoes/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/distribuicao-vazoes/simulador.mjs';
test('3.8 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.Q1-240)<1e-6*Math.max(1,Math.abs(240)),"Q1: "+r.Q1);assert.ok(Math.abs(r.Q2-360)<1e-6*Math.max(1,Math.abs(360)),"Q2: "+r.Q2);assert.ok(Math.abs(r.V1-2.03718327157626)<1e-6*Math.max(1,Math.abs(2.03718327157626)),"V1: "+r.V1);assert.ok(Math.abs(r.V2-3.05577490736439)<1e-6*Math.max(1,Math.abs(3.05577490736439)),"V2: "+r.V2);});
test('3.8 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.8 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.8 relação física',()=>{const r=calcular({...padrao,f:100});assert.equal(r.Q2,0);assert.equal(r.Q1,padrao.Q);});
test('3.8 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
