import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/principio-pascal/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.p-200)<0.01, `resultado p: ${r.p}`);
assert.ok(Math.abs(r.f2-2000)<0.01, `resultado f2: ${r.f2}`);
assert.ok(Math.abs(r.s2-1)<0.01, `resultado s2: ${r.s2}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"f": 0, "a1": 5, "a2": 40, "s": 0})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"f": 1000, "a1": 20, "a2": 200, "s": 20})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,f:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,f:-1})));
