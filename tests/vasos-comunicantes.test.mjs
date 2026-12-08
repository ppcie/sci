import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/vasos-comunicantes/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.h2-0.4)<0.01, `resultado h2: ${r.h2}`);
assert.ok(Math.abs(r.delta-0.1)<0.01, `resultado delta: ${r.delta}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"h1": 0, "rho": 600})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"h1": 1, "rho": 1000})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,h1:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,h1:-1})));
