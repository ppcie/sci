import {calcular,padrao} from './calculo.mjs';
const fmt=n=>typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:4}):String(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${size}" fill="#f3f7fa">${esc(s)}</text>`;
const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const line=(x,y,X,Y,color='#dce9f0')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="1.4"/>`;
const dot=(x,y,c='#dce9f0')=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`;
const arrow=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="2" marker-end="url(#sci-arrow)"/>`;
const dim=(x,y,X,Y)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="#f5cb72" stroke-width="1.4" marker-start="url(#sci-arrow)" marker-end="url(#sci-arrow)"/>`;

export function desenho(v){const r=calcular(v);const grafico=()=>{const pos=n=>30+270*Math.log10(1+Math.max(0,n))/7;const x=Math.min(300,pos(r.Re));return rect(30,115,pos(2300)-30,18,'#3c9e9a')+rect(pos(2300),115,pos(4000)-pos(2300),18,'#e8b65a')+rect(pos(4000),115,300-pos(4000),18,'#5688ae')+line(x,92,x,148,'#fff')+dot(x,92,'#f5cb72')+txt(165,40,'Re = '+fmt(Math.round(r.Re)),20)+txt(165,65,r.regime)+line(pos(2300),133,pos(2300),171)+txt(pos(2300)-18,187,'2.300')+line(pos(4000),133,pos(4000)+25,151)+txt(pos(4000)+35,161,'4.000')+txt(165,224,'Escala logarítmica: log₁₀(1 + Re)')+txt(165,248,'Faixas indicativas para tubo circular');};return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">Número de Reynolds</title><desc id="descricao">Esquema didático sem escala, correspondente aos parâmetros do laboratório.</desc><defs><marker id="sci-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#f5cb72"/></marker></defs><rect width="330" height="265" rx="10" fill="#10263e"/>${grafico()}</svg>`;}
if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),units={"V": "m/s", "Re": "", "regime": "", "Q2300": "L/min", "Q4000": "L/min"};
 function atualizar(){const v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{const r=calcular(v);el('figura').innerHTML=desenho(v);for(const k in units)el('res-'+k).textContent=fmt(r[k])+(units[k]?' '+units[k]:'');el('erro').textContent='';}catch(e){el('figura').replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}}
 for(const k in padrao)el(k).addEventListener('input',atualizar);el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar()});atualizar();
 import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
