import {calcular,padrao} from './calculo.mjs';
const fmt=n=>typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:4}):String(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${size}" fill="#f3f7fa">${esc(s)}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const line=(x,y,X,Y,color='#dce9f0')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="1.4"/>`;
const dot=(x,y,c='#dce9f0')=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
const dim=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="1.4" marker-start="url(#sci-arrow)" marker-end="url(#sci-arrow)"/>`;

export function desenho(v){const r=calcular(v);const grafico=()=>{const R=85*v.De/200+25,ri=R*r.Di/v.De;return `<circle cx="165" cy="128" r="${R}" fill="#b5c4ce" stroke="#eef3f6" stroke-width="2"/><circle cx="165" cy="128" r="${ri}" fill="#3f91b0" stroke="#10263e" stroke-width="2"/>`+dim(165-ri,128,165+ri,128)+txt(165,116,'Di = '+fmt(r.Di)+' mm')+line(165+ri,128,165+R,128,'#f5cb72')+txt(165,249,'Área interna: '+fmt(r.A)+' cm²');};return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Área da seção transversal de uma tubulação</title><desc id="descricao">Esquema didático sem escala, correspondente aos parâmetros do laboratório.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${grafico()}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),units={"Di": "mm", "A": "cm²", "Aext": "cm²"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+(units[k]?' '+units[k]:'');el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
