import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/relacao-vazao-velocidade-area/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/relacao-vazao-velocidade-area/simulador.mjs';
test('3.6 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.V-3.013584721266657)<1e-6*Math.max(1,Math.abs(3.013584721266657)),"V: "+r.V);assert.ok(Math.abs(r.V2-1.2732395447351625)<1e-6*Math.max(1,Math.abs(1.2732395447351625)),"V2: "+r.V2);assert.ok(Math.abs(r.ratio-2.366863905325444)<1e-6*Math.max(1,Math.abs(2.366863905325444)),"ratio: "+r.ratio);});
test('3.6 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.6 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.6 relação física',()=>{assert.equal(calcular({...padrao,Q:0}).V,0);});
test('3.6 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
