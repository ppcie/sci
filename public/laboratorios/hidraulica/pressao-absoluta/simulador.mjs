import {calcular,padrao} from './calculo.mjs';
const fmt=n=>Number(n).toLocaleString('pt-BR',{maximumFractionDigits:3});
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${size}" fill="#f3f7fa">${s}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
export function desenho(v){const r=calcular(v);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Pressão absoluta e manométrica</title><desc id="descricao">Esquema didático sem escala, com parâmetros de pressão e propriedades do fluido conforme os controles.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${txt(165,25,'Escala absoluta (kPa)')}<path d="M42 42V222" stroke="#b8c9d8" stroke-width="2"/>${[0,100,200,300,400].map(p=>`<path d="M37 ${222-p/410*180}H47" stroke="#c2d3df"/>${txt(22,226-p/410*180,p,10)}`).join('')}<path d="M48 ${222-v.atm/410*180}H282" stroke="#f5cb72" stroke-dasharray="5 4"/><path d="M48 ${222-r.abs/410*180}H282" stroke="#8de0e2" stroke-width="3"/>${txt(175,42,'Atmosfera: '+fmt(v.atm))}${txt(175,62,'Absoluta: '+fmt(r.abs))}${txt(165,246,'Manométrica: '+fmt(v.man)+' kPa')}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id), units={"abs": "kPa", "vac": "kPa"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+' '+units[k];el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
