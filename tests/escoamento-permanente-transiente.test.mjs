import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/escoamento-permanente-transiente/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/escoamento-permanente-transiente/simulador.mjs';
test('3.2 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.V-3)<1e-6*Math.max(1,Math.abs(3)),"V: "+r.V);assert.ok(Math.abs(r.Q-900)<1e-6*Math.max(1,Math.abs(900)),"Q: "+r.Q);assert.ok(Math.abs(r.vol-40)<1e-6*Math.max(1,Math.abs(40)),"vol: "+r.vol);});
test('3.2 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.2 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.2 relação física',()=>{assert.equal(calcular({...padrao,a:0}).V,padrao.V0);});
test('3.2 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
