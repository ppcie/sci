import test from 'node:test';import assert from 'node:assert/strict';
import {calcular,padrao,limites} from '../public/laboratorios/hidraulica/velocidade-escoamento/calculo.mjs';
import {desenho} from '../public/laboratorios/hidraulica/velocidade-escoamento/simulador.mjs';
test('3.5 caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.Vm-0.02)<1e-6*Math.max(1,Math.abs(0.02)),"Vm: "+r.Vm);assert.ok(Math.abs(r.Q-2.356194490192345)<1e-6*Math.max(1,Math.abs(2.356194490192345)),"Q: "+r.Q);});
test('3.5 limites inferiores e superiores',()=>{for(const idx of [0,1]){const v=Object.fromEntries(Object.entries(limites).map(([k,l])=>[k,l[idx]]));assert.ok(Object.values(calcular(v)).every(x=>typeof x==='string'||Number.isFinite(x)));assert.ok(!/NaN|Infinity/.test(desenho(v)));}});
test('3.5 entradas inválidas',()=>{for(const k of Object.keys(padrao))for(const invalido of [NaN,Infinity,undefined,'2',limites[k][0]-1,limites[k][1]+1])assert.throws(()=>calcular({...padrao,[k]:invalido}));});
test('3.5 relação física',()=>{assert.equal(calcular({...padrao,um:.08}).Vm,.04);});
test('3.5 diagrama vetorial',()=>{const s=desenho(padrao);assert.match(s,/^<svg /);assert.match(s,/<title /);assert.doesNotMatch(s,/<image|NaN|Infinity/);});
