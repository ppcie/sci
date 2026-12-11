import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/conceito-escoamento/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/conceito-escoamento/simulador.mjs';
test('3.1 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.vel-5)<1e-6*Math.max(1,Math.abs(5)),"vel: "+r.vel);assert.ok(Math.abs(r.x-6)<1e-6*Math.max(1,Math.abs(6)),"x: "+r.x);assert.ok(Math.abs(r.y-8)<1e-6*Math.max(1,Math.abs(8)),"y: "+r.y);});
test('3.1 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.1 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.1 relação física',()=>{assert.equal(calcular({...padrao,t:0}).x,0);});
test('3.1 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
