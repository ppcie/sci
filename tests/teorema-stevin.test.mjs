import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/teorema-stevin/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.dp-39.24)<0.01, `resultado dp: ${r.dp}`);
assert.ok(Math.abs(r.p-39.24)<0.01, `resultado p: ${r.p}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"h": 0, "rho": 600, "ps": 0})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"h": 10, "rho": 1400, "ps": 100})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,h:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,h:-1})));
