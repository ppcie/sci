import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/pressao-vapor/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.pv-19.95)<0.01, `resultado pv: ${r.pv}`);
assert.ok(Math.abs(r.margin-10.05)<0.01, `resultado margin: ${r.margin}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"t": 0, "p": 1})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"t": 100, "p": 150})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,t:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,t:-1})));
