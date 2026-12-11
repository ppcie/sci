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
const units={V2:'m/s',Q:'L/min',mdot:'kg/s'};
export function desenho(v){const a=v.D1*.38,b=v.D2*.38;const d=`M25 ${132-a}H118L212 ${132-b}H305V${132+b}H212L118 ${132+a}H25Z`;return svg('Equação da continuidade',`<path d="${d}" fill="#3d829d"/><path d="M25 ${132-a}H118L212 ${132-b}H305M25 ${132+a}H118L212 ${132+b}H305" stroke="#dce9f0" stroke-width="2" fill="none"/>`+line(80,132-a,80,132+a,'#a9dcea')+line(250,132-b,250,132+b,'#a9dcea')+`<g clip-path="url(#pipe)">${v.V1>0?arrows('a',5):''}</g>`+txt(80,29,'Seção 1',15)+txt(250,29,'Seção 2',15)+txt(80,231,fmt(v.D1)+' mm',14)+txt(250,231,fmt(v.D2)+' mm',14),`<clipPath id="pipe"><path d="${d}"/></clipPath>`);}
// Integra tempo de percurso ao longo do tubo: v(x)=V1*(D1/D(x))².
function animar(fig,v,r,t){if(!v.V1)return;const k=escala(v.V1,r.V2);const times=[0];for(let x=26;x<=305;x++){const p=Math.max(0,Math.min(1,(x-.5-118)/94));const d=v.D1+(v.D2-v.D1)*p;times.push(times.at(-1)+1/(k*v.V1*(v.D1/d)**2));}const total=times.at(-1);for(let j=0;j<5;j++){const s=mod(t+j*total/5,total);let lo=0,hi=times.length-1;while(hi-lo>1){const m=(hi+lo)>>1;if(times[m]<=s)lo=m;else hi=m;}move(fig.querySelector('#a-'+j),25+lo+(s-times[lo])/(times[hi]-times[lo]),132);}}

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
