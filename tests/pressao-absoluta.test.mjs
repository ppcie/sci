import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/pressao-absoluta/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.abs-65)<0.01, `resultado abs: ${r.abs}`);
assert.ok(Math.abs(r.vac-35)<0.01, `resultado vac: ${r.vac}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"atm": 70, "man": -70})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"atm": 110, "man": 300})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,atm:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,atm:69})));
