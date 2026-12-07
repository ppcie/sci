import { calcular } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';
const el=id=>document.getElementById(id);const fmt=(x,d=3)=>x.toLocaleString('pt-BR',{maximumFractionDigits:d});
const keys=["q", "h", "eta"], defaults={"q": 600, "h": 20, "eta": 75};
function atualizar(){const v=Object.fromEntries(keys.map(k=>[k,Number(el(k).value)]));for(const k of keys)el(k+'Out').textContent=fmt(v[k],2);const r=calcular(v.q,v.h,v.eta);
el('r0').textContent=fmt(r.util/1000,3)+' kW';
el('r1').textContent=fmt(r.eixo/1000,3)+' kW';
el('r2').textContent=fmt(r.perda/1000,3)+' kW';
el('r3').textContent=fmt(v.eta,0)+' %';
const y=245-160*v.h/60;el('pipe').setAttribute('d',`M160 245H187M239 245H320V${y}H520`);el('tank').setAttribute('y',y-32);el('dim').setAttribute('d',`M480 245V${y}`);el('head').setAttribute('y',(245+y)/2-5);el('head').textContent=`Δz = ${v.h} m`;el('power').textContent=`Potência útil: ${fmt(r.util/1000,3)} kW`;
el('formula').textContent='Pₕ = ρgQΔz · Pₑᵢₓₒ = Pₕ/η';
}
for(const k of keys)el(k).addEventListener('input',atualizar);el('resetar').addEventListener('click',()=>{for(const k of keys)el(k).value=defaults[k];atualizar()});atualizar();ajustarAltura();
