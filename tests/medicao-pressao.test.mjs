import test from 'node:test';import assert from 'node:assert/strict';import {calcular,padrao} from '../public/laboratorios/hidraulica/medicao-pressao/calculo.mjs';
test('caso nominal',()=>{const r=calcular(padrao);assert.ok(Math.abs(r.dp-24.6231)<0.01, `resultado dp: ${r.dp}`);});
test('limites inferiores',()=>assert.ok(Object.values(calcular({"dh": -0.5, "rm": 1500})).every(Number.isFinite)));
test('limites superiores',()=>assert.ok(Object.values(calcular({"dh": 0.5, "rm": 13550})).every(Number.isFinite)));
test('entrada inválida',()=>assert.throws(()=>calcular({...padrao,dh:NaN})));
test('fora do domínio',()=>assert.throws(()=>calcular({...padrao,dh:-1.5})));
