import { ajustarAltura } from '../../ajustar-altura.mjs';
import { massaPeso } from './calculo.mjs';
const el = id => document.getElementById(id);
const format = n => n.toLocaleString('pt-BR', {maximumFractionDigits: 3});
function atualizar() {
  const f = Number(el('fill').value), g = Number(el('gravity').value);
  const r = massaPeso(Number(el('capacity').value), f, g);
  const height = 133 * f / 100, cy = 150 - height / 2;
  el('fill-value').textContent = `${f}%`;
  el('water-level').setAttribute('y', String(150-height));
  el('water-level').setAttribute('height', String(height));
  el('center').setAttribute('cy', String(cy));
  el('force').setAttribute('y1', String(cy));
  el('force').setAttribute('y2', String(cy + 60 * r.pesoN / 294300));
  el('force').style.display = r.pesoN ? '' : 'none';
  el('center').style.display = f ? '' : 'none';
  el('mass-bar').setAttribute('width', String(94*r.massaKg/30000));
  el('weight-bar').setAttribute('width', String(94*r.pesoN/294300));
  for (const id of ['mass','svg-mass']) el(id).textContent = `${format(r.massaKg/1000)} t`;
  for (const id of ['weight','svg-weight']) el(id).textContent = `${format(r.pesoKN)} kN`;
  el('volume').textContent = `${format(r.volumeM3)} m³`;
  el('equation').textContent = `P = 1.000 × ${format(r.volumeM3)} × ${format(g)} = ${format(r.pesoN)} N`;
}
el('controls').addEventListener('input', atualizar);
el('controls').addEventListener('reset', () => requestAnimationFrame(atualizar));
atualizar();
ajustarAltura();
