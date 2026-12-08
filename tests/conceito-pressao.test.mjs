import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/conceito-pressao/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.f-3000)<0.01, `resultado f: ${r.f}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"p": 0, "a": 10})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"p": 1000, "a": 500})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,p:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,p:-1})));
