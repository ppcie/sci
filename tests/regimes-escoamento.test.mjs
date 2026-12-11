import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/regimes-escoamento/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/regimes-escoamento/simulador.mjs';
test('3.9 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.Re-3000)<1e-6*Math.max(1,Math.abs(3000)),"Re: "+r.Re);assert.equal(r.regime,"Transição");});
test('3.9 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.9 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.9 relação física',()=>{assert.equal(calcular({...padrao,V:.02}).regime,"Laminar");assert.equal(calcular({...padrao,V:.2}).regime,"Turbulento");});
test('3.9 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
