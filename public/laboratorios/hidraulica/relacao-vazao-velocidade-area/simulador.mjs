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
const units={V:'m/s',V2:'m/s',ratio:''};
export function desenho(v){const r=calcular(v);let defs='',body='';for(const [i,y,d,vel] of [[1,83,v.D,r.V],[2,181,v.D2,r.V2]]){const h=d*.44;defs+=rectClip('clip'+i,35,y-h/2,260,h);body+=`<rect x="35" y="${y-h/2}" width="260" height="${h}" fill="#3d829d"/>`+line(35,y-h/2,295,y-h/2)+line(35,y+h/2,295,y+h/2)+txt(165,y-h/2-9,`Tubo ${i} · ${fmt(d)} mm`,14)+`<g clip-path="url(#clip${i})">${vel>0?arrows('a'+i,4):''}</g>`;}return svg('Relação entre vazão, velocidade e área',body+txt(165,251,'Vazão comum: '+fmt(v.Q)+' L/min',14),defs);}
function animar(fig,v,r,t){const k=escala(r.V,r.V2);for(const [i,y,vel] of [[1,83,r.V],[2,181,r.V2]])for(let j=0;j<4;j++)move(fig.querySelector(`#a${i}-${j}`),23+mod(j*71+t*k*vel,284),y);}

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
