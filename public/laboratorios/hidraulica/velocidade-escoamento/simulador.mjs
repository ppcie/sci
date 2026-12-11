import {calcular,padrao} from './calculo.mjs';
const fmt=n=>typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:4}):String(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${size}" fill="#f3f7fa">${esc(s)}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const line=(x,y,X,Y,color='#dce9f0')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="1.4"/>`;
const dot=(x,y,c='#dce9f0')=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
const dim=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="1.4" marker-start="url(#sci-arrow)" marker-end="url(#sci-arrow)"/>`;

export function desenho(v){const r=calcular(v);const grafico=()=>{const half=42+v.D*.38;const scale=100;return line(35,132-half,295,132-half)+line(35,132+half,295,132+half)+line(75,132-half,75,132+half,'#9db6c7')+Array.from({length:9},(_,i)=>{const z=(i-4)/4,y=132+z*half;return (1-z*z)>0?arrow(75,y,75+scale*(1-z*z),y):dot(75,y);}).join('')+`<path d="M75 ${132-half}Q${75+2*scale} 132 75 ${132+half}" fill="none" stroke="#f5cb72" stroke-width="2"/>`+txt(165,18,'Perfil laminar idealizado')+txt(165,229,'Perfil normalizado')+txt(165,248,'u máx = '+fmt(v.um)+' m/s');};return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Velocidade de escoamento</title><desc id="descricao">Esquema didático sem escala, correspondente aos parâmetros do laboratório.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${grafico()}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),units={"Vm": "m/s", "Q": "L/min"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+(units[k]?' '+units[k]:'');el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
