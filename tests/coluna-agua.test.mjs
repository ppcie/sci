import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/coluna-agua/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.h-25)<0.01, `resultado h: ${r.h}`);
assert.ok(Math.abs(r.p-245.25)<0.01, `resultado p: ${r.p}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"zs": 10, "zp": 0})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"zs": 60, "zp": 10})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,zs:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,zs:9})));
