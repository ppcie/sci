import { cisalhamento } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';
const $ = id => document.getElementById(id);
const fmt = (n, max=4) => n.toLocaleString('pt-BR',{maximumFractionDigits:max});
function atualizar(){
  const r=cisalhamento({fluido:$('fluido').value,velocidade:Number($('vel').value),espessuraMM:Number($('gap').value)});
  $('velOut').textContent=fmt(r.velocidade,2)+' m/s'; $('gapOut').textContent=fmt(r.h*1000,1)+' mm';
  $('speedText').textContent='U = '+$('velOut').textContent; $('gapText').textContent='h = '+$('gapOut').textContent;
  $('mu').textContent=fmt(r.mu*1000,3)+' mPa·s'; $('nu').textContent=fmt(r.nu*1e6,3)+' mm²/s'; $('rho').textContent=fmt(r.rho)+' kg/m³';
  $('grad').textContent=fmt(r.gradiente,2)+' s⁻¹'; $('tau').textContent=fmt(r.tau)+' Pa'; $('forca').textContent=fmt(r.forca)+' N';
  $('formula').textContent=`τ = μU/h = ${fmt(r.mu,6)} × ${fmt(r.velocidade,2)} / ${fmt(r.h,6)} = ${fmt(r.tau)} Pa`;
  const len=145*r.velocidade;
  $('topArrow').setAttribute('d',`M142 20H${142+len}`); $('topArrow').style.visibility=len>0?'visible':'hidden';
  $('profile').setAttribute('d',`M125 173L${125+len} 53`);
  for(let i=1;i<=5;i++){const a=$('a'+i),y=173-i*24; a.setAttribute('d',`M125 ${y}H${125+len*i/5}`);a.style.visibility=len>0?'visible':'hidden';}
}
for(const id of ['fluido','vel','gap']) $(id).addEventListener('input',atualizar);
$('resetar').addEventListener('click',()=>{$('fluido').value='agua';$('vel').value='0.2';$('gap').value='1';atualizar();});
atualizar(); ajustarAltura();
