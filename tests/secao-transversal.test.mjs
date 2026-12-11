import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/secao-transversal/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/secao-transversal/simulador.mjs';
test('3.4 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.Di-100)<1e-6*Math.max(1,Math.abs(100)),"Di: "+r.Di);assert.ok(Math.abs(r.A-78.53981633974483)<1e-6*Math.max(1,Math.abs(78.53981633974483)),"A: "+r.A);assert.ok(Math.abs(r.Aext-95.03317777109125)<1e-6*Math.max(1,Math.abs(95.03317777109125)),"Aext: "+r.Aext);});
test('3.4 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.4 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.4 relação física',()=>{assert.ok(calcular({...padrao,e:10}).A<calcular(padrao).A);});
test('3.4 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
