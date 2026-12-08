import {calcular,padrao} from './calculo.mjs';
const fmt=n=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:3});
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" fill="#f3f7fa">${s}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
export function desenho(v){const r=calcular(v);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Conceito de pressão</title><desc id="descricao">Esquema didático sem escala, com parâmetros de pressão e propriedades do fluido conforme os controles.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${txt(165,30,'Pressão isotrópica em um ponto')}${rect(34,52,262,168,'#397c9c')}<rect x="135" y="106" width="60" height="60" rx="2" fill="#c5d6e0" stroke="#e8f1f6" stroke-width="2"/>${v.p>0?[150,180].map(x=>arrow(x,106-25-25*v.p/1000,x,103)+arrow(x,166+25+25*v.p/1000,x,169)).join('')+[121,151].map(y=>arrow(135-25-25*v.p/1000,y,132,y)+arrow(195+25+25*v.p/1000,y,198,y)).join(''):''}${txt(165,140,'p',18)}${txt(165,243,fmt(v.p)+' kPa · '+fmt(r.f)+' N por face')}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id), units={"f": "N"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+' '+units[k];el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
