import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/equacao-continuidade/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/equacao-continuidade/simulador.mjs';
test('3.7 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.V2-6)<1e-6*Math.max(1,Math.abs(6)),"V2: "+r.V2);assert.ok(Math.abs(r.Q-706.8583470577036)<1e-6*Math.max(1,Math.abs(706.8583470577036)),"Q: "+r.Q);assert.ok(Math.abs(r.mdot-11.780972450961727)<1e-6*Math.max(1,Math.abs(11.780972450961727)),"mdot: "+r.mdot);});
test('3.7 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.7 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.7 relação física',()=>{assert.equal(calcular({...padrao,D2:padrao.D1}).V2,padrao.V1);});
test('3.7 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
