import { calcular, GRUPOS } from './calculo.mjs';
import { ajustarAltura } from '../../ajustar-altura.mjs';
const el=id=>document.getElementById(id);
const fmt=x=>{if(!Number.isFinite(x))return '—';return x!==0&&(Math.abs(x)<0.000001||Math.abs(x)>=1e9)?x.toExponential(5).replace('.',','):x.toLocaleString('pt-BR',{maximumSignificantDigits:9})};
function op(sel,values){sel.replaceChildren(...values.map(x=>new Option(x,x)))}
function texto(id,s){el(id).textContent=s; if(['entrada','saida'].includes(id))el(id).setAttribute('font-size',s.length>16?'17':s.length>12?'21':'27')}
function atualizar(){const g=el('grupo').value,a=el('origem').value,b=el('destino').value,v=el('valor').valueAsNumber;texto('tipo',g);texto('un1',a);texto('un2',b);texto('entrada',fmt(v));try{const r=calcular(g,a,b,v);texto('resultado',fmt(r.resultado)+' '+b);texto('si',fmt(r.si)+' '+Object.keys(GRUPOS[g])[0]);texto('saida',fmt(r.resultado));texto('formula',`${fmt(v)} ${a} = ${fmt(r.resultado)} ${b}`)}catch{for(const id of ['resultado','si','saida'])texto(id,'—');texto('formula','Informe um valor numérico válido.')}}
function grupo(){const u=Object.keys(GRUPOS[el('grupo').value]);op(el('origem'),u);op(el('destino'),u);el('destino').selectedIndex=1;atualizar()}
function resetar(){el('grupo').selectedIndex=0;el('valor').value=1;grupo()}
op(el('grupo'),Object.keys(GRUPOS));el('grupo').addEventListener('change',grupo);for(const id of ['origem','destino','valor'])el(id).addEventListener('input',atualizar);el('trocar').addEventListener('click',()=>{const a=el('origem').value;el('origem').value=el('destino').value;el('destino').value=a;atualizar()});el('resetar').addEventListener('click',resetar);resetar();ajustarAltura();
