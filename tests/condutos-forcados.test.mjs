import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/condutos-forcados/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/condutos-forcados/simulador.mjs';
test('3.3 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.A-78.53981633974483)<1e-6*Math.max(1,Math.abs(78.53981633974483)),"A: "+r.A);assert.ok(Math.abs(r.Q-942.4777960769379)<1e-6*Math.max(1,Math.abs(942.4777960769379)),"Q: "+r.Q);assert.ok(Math.abs(r.Qmeia-471.23889803846896)<1e-6*Math.max(1,Math.abs(471.23889803846896)),"Qmeia: "+r.Qmeia);});
test('3.3 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.3 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.3 relação física',()=>{const r=calcular(padrao);assert.equal(r.Qmeia,r.Q/2);});
test('3.3 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
