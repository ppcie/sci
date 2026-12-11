import { calcular, padrao, limites } from './calculo.mjs';

const fmt = n => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const X0 = 64, Y0 = 326, escala = 14;
const px = x => X0 + escala*x;
const py = y => Y0 - escala*y;
const cor = { eixo:'#d5e3ee', malha:'#334b61', campo:'#f5cb72', traj:'#65d6df', proj:'#a3b9d0' };
const linha = (x,y,X,Y,stroke,extra='') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${stroke}" ${extra}/>`;
const texto = (x,y,s,extra='') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;
const seta = (x,y,X,Y,c,id) => linha(x,y,X,Y,c,`stroke-width="2" marker-end="url(#${id})"`);

// Função pura: produz um SVG autocontido, sem dependência do DOM.
export function desenho(entrada, mostrarProjecoes = true) {
  const r = calcular(entrada);
  const {u,v} = entrada;
  const X = px(r.x), Y = py(r.y);
  const ticks = [0,5,10,15,20];
  const malha = ticks.map(n =>
    linha(px(n),py(20),px(n),Y0,cor.malha) + linha(X0,py(n),px(20),py(n),cor.malha) +
    texto(px(n),Y0+19,n,'text-anchor="middle"') +
    (n ? texto(X0-10,py(n)+4,n,'text-anchor="end"') : '')).join('');
  const campo = [2.5,7.5,12.5,17.5].flatMap(i => [2.5,7.5,12.5,17.5].map(j => {
    const x=px(i), y=py(j);
    return r.vel ? seta(x-u*2.5,y+v*2.5,x+u*2.5,y-v*2.5,cor.campo,'seta-campo') : `<circle cx="${x}" cy="${y}" r="2" fill="${cor.campo}"/>`;
  })).join('');
  // A etiqueta muda de lado perto das bordas; sempre dentro do viewBox.
  const lx = X > 218 ? X-121 : X+9;
  const ly = Y < 77 ? Y+10 : Y-30;
  const proj = mostrarProjecoes ? `<path d="M${X} ${Y0}V${Y}H${X0}" fill="none" stroke="${cor.proj}" stroke-dasharray="4 4" stroke-width="1.3"/>` : '';
  // Triângulo de componentes em escala independente (10 unidades SVG por m/s).
  const a=62,b=478,dx=10*u,dy=10*v;
  const decomposicao = (u ? seta(a,b,a+dx,b,cor.proj,'seta-componente') : '') +
    (v ? seta(a+dx,b,a+dx,b-dy,cor.proj,'seta-componente') : '') +
    (r.vel ? seta(a,b,a+dx,b-dy,cor.campo,'seta-campo') : `<circle cx="${a}" cy="${b}" r="3" fill="${cor.campo}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 504" role="img" aria-labelledby="titulo descricao" font-family="system-ui,sans-serif" font-size="13" fill="${cor.eixo}">
    <title id="titulo">Campo de velocidades e trajetória</title>
    <desc id="descricao">Campo uniforme, rapidez ${fmt(r.vel)} metros por segundo; posição (${fmt(r.x)}; ${fmt(r.y)}) metros.</desc>
    <defs>
      <marker id="seta-campo" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${cor.campo}"/></marker>
      <marker id="seta-eixo" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${cor.eixo}"/></marker>
      <marker id="seta-componente" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${cor.proj}"/></marker>
    </defs>
    <rect width="440" height="504" rx="12" fill="#10263e"/>
    <text x="220" y="23" text-anchor="middle" font-size="14" font-weight="600">Campo uniforme · posição da partícula</text>
    <g aria-hidden="true">${malha}
      ${seta(X0,Y0,365,Y0,cor.eixo,'seta-eixo')}${seta(X0,Y0,X0,35,cor.eixo,'seta-eixo')}
      ${texto(374,Y0+4,'x (m)')}${texto(76,40,'y (m)')}
      ${campo}${proj}
      ${linha(X0,Y0,X,Y,cor.traj,'stroke-width="2.6" stroke-dasharray="6 4"')}
      <circle cx="${X}" cy="${Y}" r="9" fill="${cor.traj}" opacity=".19"/>
      <circle cx="${X}" cy="${Y}" r="4.5" fill="${cor.traj}" stroke="white" stroke-width="1.3"/>
      <rect x="${lx}" y="${ly}" width="112" height="23" rx="5" fill="#10263e" stroke="${cor.traj}" stroke-width=".8"/>
      ${texto(lx+56,ly+16,`(${fmt(r.x)}; ${fmt(r.y)}) m`,'text-anchor="middle" fill="#a4edf1" font-size="12"')}
      ${seta(24,367,45,367,cor.campo,'seta-campo')}${texto(54,371,'Campo de velocidades','font-size="12"')}
      ${linha(245,367,269,367,cor.traj,'stroke-width="2.4" stroke-dasharray="5 3"')}${texto(277,371,'Trajetória','font-size="12"')}
      <line x1="22" y1="389" x2="418" y2="389" stroke="${cor.malha}"/>
      ${texto(24,411,'Componentes da velocidade','font-size="13" font-weight="600"')}
      ${decomposicao}
      ${texto(157,438,`u = ${fmt(u)} m/s`,'fill="${cor.proj}"')}
      ${texto(157,458,`v = ${fmt(v)} m/s`,'fill="${cor.proj}"')}
      ${texto(157,478,`|V| = ${fmt(r.vel)} m/s`,'fill="${cor.campo}" font-weight="600"')}
    </g>
  </svg>`;
}

if (typeof document !== 'undefined') {
  const el=id=>document.getElementById(id);
  const units={vel:'m/s',x:'m',y:'m'};
  let frame=null, inicio=null, tempoInicial=0;
  const ler=()=>Object.fromEntries(Object.keys(padrao).map(k=>[k,el(k).valueAsNumber]));
  function atualizar() {
    const v=ler();
    for(const k in v) el('out-'+k).textContent=fmt(v[k]);
    try {
      const r=calcular(v);
      el('figura').innerHTML=desenho(v,el('projecoes').checked);
      for(const k in units) el('res-'+k).textContent=fmt(r[k])+' '+units[k];
      el('erro').hidden=true;
    } catch(e) {
      el('figura').replaceChildren();
      for(const k in units) el('res-'+k).textContent='—';
      el('erro').textContent=e.message; el('erro').hidden=false;
      parar('Animação interrompida.');
    }
  }
  function parar(msg='Animação pausada.') {
    if(frame!==null) cancelAnimationFrame(frame);
    frame=null; inicio=null;
    el('play').disabled=false; el('pause').disabled=true;
    el('estado').textContent=msg;
  }
  function passo(agora) {
    if(inicio===null) inicio=agora;
    const tempo=Math.min(limites.t[1],tempoInicial+(agora-inicio)/1000);
    const t=Math.round(tempo*20)/20;
    if(el('t').valueAsNumber!==t) {el('t').value=String(t);atualizar();}
    if(tempo>=limites.t[1]) {parar('Trajetória concluída em 4 s.');return;}
    if(frame!==null) frame=requestAnimationFrame(passo);
  }
  el('play').addEventListener('click',()=>{
    if(frame!==null)return;
    if(el('t').valueAsNumber>=limites.t[1])el('t').value=String(limites.t[0]);
    tempoInicial=el('t').valueAsNumber; inicio=null;
    el('play').disabled=true; el('pause').disabled=false;
    el('estado').textContent='Animação em execução.';
    atualizar(); frame=requestAnimationFrame(passo);
  });
  el('pause').addEventListener('click',()=>parar());
  el('reset').addEventListener('click',()=>{parar('Tempo reiniciado; velocidades preservadas.');el('t').value='0';atualizar();});
  el('defaults').addEventListener('click',()=>{parar('Valores iniciais restaurados.');for(const k in padrao)el(k).value=String(padrao[k]);el('projecoes').checked=true;atualizar();});
  for(const k in padrao) el(k).addEventListener('input',()=>{parar('Ajuste manual · animação pausada.');atualizar();});
  el('projecoes').addEventListener('change',atualizar);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame!==null)parar();});
  atualizar();
  import('../../ajustar-altura.mjs').then(m=>m.ajustarAltura()).catch(()=>{});
}
