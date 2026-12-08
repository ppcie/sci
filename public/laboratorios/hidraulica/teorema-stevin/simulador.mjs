import {calcular,padrao} from './calculo.mjs';
const fmt=n=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:3});
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" fill="#f3f7fa">${s}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
export function desenho(v){const r=calcular(v);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Teorema de Stevin</title><desc id="descricao">Esquema didático sem escala, com parâmetros de pressão e propriedades do fluido conforme os controles.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${rect(36,52,126,174,'#338fb3')}<path d="M36 40V226H162V40" fill="none" stroke="#b5cbd8" stroke-width="4"/>${[1,2,3,4].map(i=>arrow(164,52+i*43.5,164+i*25*v.rho/1400,52+i*43.5)).join('')}<path d="M164 52L${164+100*v.rho/1400} 226" stroke="#f5cb72" stroke-width="2" fill="none"/><path d="M29 ${52+v.h/10*174}H286" stroke="#8de0e2" stroke-dasharray="4 3"/>${txt(238,32,'Acréscimo de pressão',11)}${txt(97,245,'h = '+fmt(v.h)+' m')}${txt(234,245,fmt(r.p)+' kPa')}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id), units={"dp": "kPa", "p": "kPa"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+' '+units[k];el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
