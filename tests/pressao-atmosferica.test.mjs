import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/pressao-atmosferica/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.p-101.325)<0.01, `resultado p: ${r.p}`);
assert.ok(Math.abs(r.h-760.003)<0.01, `resultado h: ${r.h}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"z": 0})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"z": 5000})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,z:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,z:-1})));
