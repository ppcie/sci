import {calcular,padrao} from './calculo.mjs';
const fmt=n=>typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:4}):String(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${size}" fill="#f3f7fa">${esc(s)}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const line=(x,y,X,Y,color='#dce9f0')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="1.4"/>`;
const dot=(x,y,c='#dce9f0')=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
const dim=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="1.4" marker-start="url(#sci-arrow)" marker-end="url(#sci-arrow)"/>`;

export function desenho(v){const r=calcular(v);const grafico=()=>{const R=30+v.D*.15;return `<defs><clipPath id="half"><circle cx="245" cy="117" r="${R}"/></clipPath></defs><circle cx="85" cy="117" r="${R}" fill="#4299b4" stroke="#dae8ed" stroke-width="3"/><circle cx="245" cy="117" r="${R}" fill="#30495e" stroke="#dae8ed" stroke-width="3"/><rect x="${245-R}" y="117" width="${2*R}" height="${R}" fill="#4299b4" clip-path="url(#half)"/>`+line(245-R,117,245+R,117,'#f5cb72')+txt(85,205,'Seção cheia')+txt(245,205,'Meia seção')+txt(165,242,'Mesma velocidade média imposta');};return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Escoamento em condutos forçados</title><desc id="descricao">Esquema didático sem escala, correspondente aos parâmetros do laboratório.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${grafico()}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),units={"A": "cm²", "Q": "L/min", "Qmeia": "L/min"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+(units[k]?' '+units[k]:'');el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
