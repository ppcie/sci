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
const units={Q1:'L/min',Q2:'L/min',V1:'m/s',V2:'m/s'};
// Diâmetro de entrada fixo, apenas para a representação da velocidade de entrada.
const D0=75;
const v0=v=>4*(v.Q/60000)/(Math.PI*(D0/1000)**2);
export function desenho(v){const r=calcular(v),a=D0*.22,b=v.D1*.22,c=v.D2*.22;
 // Contorno único: nenhum segmento transversal na junção; extremidades abertas.
 const top=`M25 ${132-a}H112 C149 ${132-a} 153 ${65-b} 202 ${65-b}H305`;
 const bottom=`M25 ${132+a}H112 C149 ${132+a} 153 ${199+c} 202 ${199+c}H305`;
 const inside=`M305 ${65+b}H202 C178 ${65+b} 171 117 158 132 C171 147 178 ${199-c} 202 ${199-c}H305`;
 const fill=`${top}V${65+b}H202 C178 ${65+b} 171 117 158 132 C171 147 178 ${199-c} 202 ${199-c}H305V${199+c}H202 C153 ${199+c} 149 ${132+a} 112 ${132+a}H25Z`;
 const paths=[['p0','M25 132H125',v0(v)],['p1','M125 132 C153 132 162 65 202 65H305',r.V1],['p2','M125 132 C153 132 162 199 202 199H305',r.V2]];
 const body=`<path d="${fill}" fill="#3d829d"/><path d="${top} ${bottom} ${inside}" fill="none" stroke="#dce9f0" stroke-width="2" stroke-linejoin="round"/>`+paths.map(([id,d,s])=>`<path id="${id}" d="${d}" fill="none" stroke="none"/>`).join('')+`<g clip-path="url(#pipe)">${paths.map(([id,d,s],i)=>s>0?arrows(id+'a',i===0?2:3):'').join('')}</g>`+txt(82,95,'Q₀ = '+fmt(v.Q)+' L/min',13)+txt(82,178,'D₀ = 75 mm*',11)+txt(244,28,'Q₁ = '+fmt(r.Q1)+' L/min',13)+txt(244,249,'Q₂ = '+fmt(r.Q2)+' L/min',13);
 return svg('Distribuição de vazões em ramificações',body,`<clipPath id="pipe"><path d="${fill}"/></clipPath>`);}
function animar(fig,v,r,t){const k=escala(v0(v),r.V1,r.V2);for(const [i,s] of [[0,v0(v)],[1,r.V1],[2,r.V2]]){const path=fig.querySelector('#p'+i);if(!s||!path)continue;const len=path.getTotalLength(),n=i===0?2:3;for(let j=0;j<n;j++){const x=mod(j*len/n+t*k*s,len),p=path.getPointAtLength(x),q=path.getPointAtLength(Math.min(len,x+.3)),h=path.getPointAtLength(Math.max(0,x-.3));move(fig.querySelector(`#p${i}a-${j}`),p.x,p.y,Math.atan2(q.y-h.y,q.x-h.x)*180/Math.PI);}}}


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
