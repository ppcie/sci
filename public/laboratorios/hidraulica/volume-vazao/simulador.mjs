import { calcular } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';
const $=id=>document.getElementById(id);
const fmt=(n,d=2)=>Number.isFinite(n)?n.toLocaleString('pt-BR',{maximumFractionDigits:d}):'—';
let timer=null;
// Escala visual deliberadamente não linear e limitada para legibilidade.
const espessuras = {50:10,65:13,75:16,100:21,150:28};
const percurso = $('tuboInterno');
const comprimento = percurso.getTotalLength();
const setas = [...document.querySelectorAll('.seta-fluxo')];
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let fase = 0, quadro = null, ultimo = null, velocidadeVisual = 0;
function desenharSetas(){
  const inicio=10, fim=comprimento-9, trecho=fim-inicio;
  setas.forEach((seta,i)=>{
    const d=inicio+(fase+i*trecho/setas.length)%trecho;
    const p=percurso.getPointAtLength(d);
    const a=percurso.getPointAtLength(Math.max(0,d-1));
    const b=percurso.getPointAtLength(Math.min(comprimento,d+1));
    const angulo=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
    seta.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${angulo})`);
    // Suaviza a entrada e a saída das setas no percurso.
    seta.setAttribute('opacity',Math.min(1,(d-inicio+2)/10,(fim-d+2)/10));
  });
}
function pararFluxo(){
  if(quadro!==null)cancelAnimationFrame(quadro);
  quadro=null;ultimo=null;
}
function animarFluxo(t){
  if(timer===null||reduzMovimento.matches||velocidadeVisual===0){pararFluxo();return;}
  if(ultimo!==null)fase=(fase+velocidadeVisual*Math.min((t-ultimo)/1000,.1))%(comprimento-19);
  ultimo=t;desenharSetas();quadro=requestAnimationFrame(animarFluxo);
}
function iniciarFluxo(){
  if(quadro===null&&timer!==null&&!reduzMovimento.matches&&velocidadeVisual>0)quadro=requestAnimationFrame(animarFluxo);
}
reduzMovimento.addEventListener('change',()=>{if(reduzMovimento.matches)pararFluxo();else iniciarFluxo();});
function parar(){if(timer!==null)clearInterval(timer);timer=null;pararFluxo();$('play').textContent='Iniciar animação';}
function atualizar(){
 const capacidade=Number($('capacidade').value),vazao=Number($('vazao').value),diametro=Number($('diametro').value),tempo=Number($('tempo').value);
 const r=calcular({capacidade,vazao,diametro,tempo});
 $('qLabel').textContent=fmt(vazao,0)+' L/min';$('tLabel').textContent=fmt(tempo,1)+' min';
 $('nivel').setAttribute('height',158*r.fracao);$('nivel').setAttribute('y',224-158*r.fracao);
 $('svgQ').textContent=fmt(r.vazaoAtual,0)+' L/min';$('svgV').textContent=fmt(r.volume,0)+' L';$('svgPct').textContent=fmt(r.fracao*100,1)+'% cheio';
 const largura=espessuras[diametro]??16;
 $('tuboInterno').setAttribute('stroke-width',largura);
 $('tuboExterno').setAttribute('stroke-width',largura+7);
 $('fluxo').style.opacity=r.vazaoAtual>0?'1':'0';
 velocidadeVisual=r.vazaoAtual>0?Math.min(150,24+34*Math.sqrt(r.velocidade)):0;
 desenharSetas();
 $('volume').textContent=fmt(r.volume/1000,3)+' m³';$('enchimento').textContent=Number.isFinite(r.tempoEnchimento)?fmt(r.tempoEnchimento,2)+' min':'Não enche';
 $('qHora').textContent=fmt(r.qHora,2)+' m³/h';$('velocidade').textContent=fmt(r.velocidade,3)+' m/s';$('massica').textContent=fmt(r.vazaoMassica,3)+' kg/s';$('area').textContent=fmt(r.area,6)+' m²';
 $('status').textContent=r.cheio?'Reservatório cheio · entrada interrompida':vazao===0?'Sem abastecimento':'Enchimento: '+fmt(r.fracao*100,1)+'%';
 $('formula').textContent='V = mín(capacidade, Q × t) = '+fmt(r.volume,0)+' L · v̄ = Q/A = '+fmt(r.velocidade,3)+' m/s';
 if(r.cheio||vazao===0||tempo>=Number($('tempo').max))parar();
 return r;
}
for(const id of ['capacidade','vazao','diametro','tempo'])$(id).addEventListener('input',()=>{parar();atualizar();});
$('play').addEventListener('click',()=>{if(timer!==null){parar();return;}let r=atualizar();if(r.cheio||Number($('vazao').value)===0||Number($('tempo').value)>=60){$('tempo').value='0';r=atualizar();}if(Number($('vazao').value)===0)return; $('play').textContent='Pausar animação';timer=setInterval(()=>{$('tempo').value=String(Math.min(60,Number($('tempo').value)+0.5));atualizar();},250);iniciarFluxo();});
$('reset').addEventListener('click',()=>{parar();$('capacidade').value='10000';$('vazao').value='500';$('diametro').value='75';$('tempo').value='0';fase=0;atualizar();});
atualizar();ajustarAltura();
