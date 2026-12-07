import { calcular } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';
const el=id=>document.getElementById(id);const fmt=(x,d=3)=>x.toLocaleString('pt-BR',{maximumFractionDigits:d});
const keys=["f", "d"], defaults={"f": 2000, "d": 100};
function atualizar(){const v=Object.fromEntries(keys.map(k=>[k,Number(el(k).value)]));for(const k of keys)el(k+'Out').textContent=fmt(v[k],2);const r=calcular(v.f,v.d);
el('r0').textContent=fmt(r.a,6)+' m²';
el('r1').textContent=fmt(r.p/1000,3)+' kPa';
el('r2').textContent=fmt(r.p/1e5,4)+' bar';
el('r3').textContent=fmt(v.f,0)+' N';
const w=100+v.d*.9;for(const id of ['chamber','piston']){el(id).setAttribute('x',360-w/2);el(id).setAttribute('width',w)}el('force').style.opacity=v.f===0?'0':'1';el('tag').textContent=`F = ${fmt(v.f,0)} N · D = ${fmt(v.d,0)} mm`;el('ptext').textContent=`${fmt(r.p/1000,2)} kPa`;
el('formula').textContent='A = πD²/4 · p = Fₙ/A';
}
for(const k of keys)el(k).addEventListener('input',atualizar);el('resetar').addEventListener('click',()=>{for(const k of keys)el(k).value=defaults[k];atualizar()});atualizar();ajustarAltura();
