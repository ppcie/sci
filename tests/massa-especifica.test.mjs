import test from 'node:test';
import assert from 'node:assert/strict';
import { propriedades } from '../public/laboratorios/hidraulica/massa-especifica/calculo.mjs';

test('água com 2 m³', () => {
  const r = propriedades({ fluido: 'agua', volume: 2, g: 9.81 });
  assert.equal(r.massa, 2000);
  assert.equal(r.gamma, 9810);
  assert.equal(r.d, 1);
});

test('óleo tem densidade relativa menor que 1', () => {
  const r = propriedades({ fluido: 'oleo', volume: 1, g: 9.81 });
  assert.equal(r.rho, 850);
  assert.equal(r.d, 0.85);
});

test('glicerina com 0,5 m³', () => {
  const r = propriedades({ fluido: 'glicerina', volume: 0.5, g: 9.81 });
  assert.equal(r.massa, 630);
  assert.equal(r.peso, 6180.3);
});

test('alterar gravidade não muda massa específica', () => {
  const a = propriedades({ fluido: 'alcool', volume: 1, g: 9.81 });
  const b = propriedades({ fluido: 'alcool', volume: 1, g: 1.62 });
  assert.equal(a.rho, b.rho);
  assert.notEqual(a.gamma, b.gamma);
});

test('volume zero', () => {
  const r = propriedades({ fluido: 'agua', volume: 0, g: 9.81 });
  assert.equal(r.massa, 0);
  assert.equal(r.peso, 0);
});

test('entrada inválida', () => {
  assert.throws(() => propriedades({ fluido: 'agua', volume: -1, g: 9.81 }));
  assert.throws(() => propriedades({ fluido: 'x', volume: 1, g: 9.81 }));
});
