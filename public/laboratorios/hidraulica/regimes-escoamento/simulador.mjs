import {calcular,padrao} from './calculo.mjs';
const fmt=n=>typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:4}):String(n);
const txt=(x,y,s,size=13)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="${size}" fill="#f3f7fa">${s}</text>`;
const line=(x,y,X,Y,color='#dce9f0')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${color}" stroke-width="1.5"/>`;
const arrowShape='<path d="M-10 0H9M4 -4L10 0L4 4" fill="none" stroke="#f5cb72" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
const arrows=(id,n)=>Array.from({length:n},(_,i)=>`<g id="${id}-${i}">${arrowShape}</g>`).join('');
const svg=(title,body,defs='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 265" role="img" aria-labelledby="titulo descricao"><title id="titulo">${title}</title><desc id="descricao">Visualização didática; geometria e tempo de animação ilustrativos.</desc><defs>${defs}</defs><rect width="330" height="265" rx="10" fill="#10263e"/>${body}</svg>`;
const mod=(a,b)=>((a%b)+b)%b;
// Escala única por experimento, limita a rapidez gráfica sem alterar razões.
const escala=(...v)=>Math.min(32,100/Math.max(0.01,...v));
function move(el,x,y,angle=0){if(el)el.setAttribute('transform',`translate(${x} ${y}) rotate(${angle})`);}
function rectClip(id,x,y,w,h){return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;}
const units={Re:'',regime:''};
export function desenho(v){const r=calcular(v),dots=Array.from({length:24},(_,i)=>`<circle id="tr-${i}" r="2.2" fill="#f5cb72"/>`).join('');return svg('Regimes de escoamento',txt(165,25,'Traçador esquemático',15)+`<rect x="25" y="80" width="280" height="105" fill="#367b96"/>`+line(25,80,305,80)+line(25,185,305,185)+`<g clip-path="url(#pipe)">${[0,1,2].map(i=>`<path id="trace-${i}" fill="none" stroke="#f5cb72" stroke-width="1.2" opacity=".65"/>`).join('')}${dots}</g>`+`<g transform="translate(65 54)">${arrowShape}</g>`+txt(165,224,r.regime,18)+txt(165,247,'Re = '+fmt(Math.round(r.Re)),14),rectClip('pipe',25,80,280,105));}
function animar(fig,v,r,t){const speed=v.V*180,amp=r.regime==='Laminar'?0:r.regime==='Transição'?7:17;const y=(i,x)=>{const z=(x-25),gain=Math.min(1,Math.max(0,z/85));return 108+i*24+amp*gain*Math.sin(z*.068-t*speed*.068+i*1.8)*Math.cos(z*.027-t*speed*.027+i*.7);};for(let i=0;i<3;i++){let d='';for(let x=25;x<=305;x+=4)d+=(x===25?'M':'L')+x+' '+y(i,x)+' ';fig.querySelector('#trace-'+i).setAttribute('d',d);}for(let j=0;j<24;j++){const i=j%3,x=25+mod(Math.floor(j/3)*35+t*speed,280);const c=fig.querySelector('#tr-'+j);c.setAttribute('cx',x);c.setAttribute('cy',y(i,x));}}

if(typeof document!=='undefined'){
 const el=id=>document.getElementById(id),fig=el('figura');
 let v,r,t=0,frame=null,last=null,playing=false;
 const status=()=>{el('start').disabled=playing||!r;el('pause').disabled=!playing;el('estado').textContent=playing?'Em movimento':t>0?'Pausado':'Pronto para iniciar';};
 function parar(){playing=false;if(frame!==null)cancelAnimationFrame(frame);frame=null;last=null;status();}
 function step(now){if(!playing)return;if(last!==null)t+=Math.min((now-last)/1000,.1);last=now;animar(fig,v,r,t);frame=requestAnimationFrame(step);}
 function atualizar(){parar();t=0;r=null;v=Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));for(const k in v)el('out-'+k).textContent=fmt(v[k]);try{r=calcular(v);fig.innerHTML=desenho(v);animar(fig,v,r,0);for(const k in units)el('res-'+k).textContent=fmt(r[k])+(units[k]?' '+units[k]:'');el('erro').textContent='';}catch(e){r=null;fig.replaceChildren();for(const k in units)el('res-'+k).textContent='—';el('erro').textContent=e.message;}status();}
 for(const k in padrao)el(k).addEventListener('input',atualizar);
 el('start').addEventListener('click',()=>{if(!r||playing)return;playing=true;last=null;status();frame=requestAnimationFrame(step);});
 el('pause').addEventListener('click',parar);
 el('reset').addEventListener('click',()=>{for(const k in padrao)el(k).value=padrao[k];atualizar();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)parar();});
 atualizar();import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
