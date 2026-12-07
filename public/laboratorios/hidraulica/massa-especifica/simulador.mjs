import { propriedades } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';

const $ = s => document.querySelector(s);
const els = {
  fluido: $('#fluido'), volume: $('#volume'), gravidade: $('#gravidade'), resetar: $('#resetar'),
  rho: $('#rho'), d: $('#d'), massa: $('#massa'), gamma: $('#gamma'), peso: $('#peso'),
  volOut: $('#volOut'), nome: $('#nome'), ref: $('#ref'), formula: $('#formula'), volumeLabel: $('#volumeLabel')
};

const fmt = (n, dec = 2) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: dec, minimumFractionDigits: dec }).format(n);
function atualizar() {
  const volume = Number(els.volume.value);
  const g = Number(els.gravidade.value);
  els.volumeLabel.textContent = `${fmt(volume,1)} m³`;
  const r = propriedades({ fluido: els.fluido.value, volume, g });
  els.rho.textContent = `${fmt(r.rho,0)} kg/m³`;
  els.d.textContent = fmt(r.d,2);
  els.massa.textContent = `${fmt(r.massa,0)} kg`;
  els.gamma.textContent = `${fmt(r.gamma/1000,3)} kN/m³`;
  els.peso.textContent = `${fmt(r.peso/1000,3)} kN`;
  els.volOut.textContent = `${fmt(r.volume,1)} m³`;
  els.nome.textContent = r.nome;
  els.ref.textContent = r.referencia;
  els.formula.innerHTML = `ρ = <strong>${fmt(r.rho,0)}</strong> kg/m³ &nbsp;·&nbsp; γ = ρg = <strong>${fmt(r.gamma/1000,3)}</strong> kN/m³ &nbsp;·&nbsp; d = ρ/ρ<sub>ref</sub> = <strong>${fmt(r.d,2)}</strong>`;
}
for (const el of [els.fluido, els.volume, els.gravidade]) el.addEventListener('input', atualizar);
els.resetar.addEventListener('click', () => {
  els.fluido.value = 'agua'; els.volume.value = '1.5'; els.gravidade.value = '9.81'; atualizar();
});
atualizar();
ajustarAltura();
