// Catálogo dimensional piloto: tabela fornecida pelo usuário em 11/12/2026.
// Aço, SCH 10/40/80; não equiparar STD/XS para todas as bitolas.
import {lerDiametros} from './geometria.mjs';
import {validarContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const SCHEDULES=Object.freeze(['10','40','80']);
export const TUBOS=Object.freeze([
 ['2',50,60.3,2.77,3.91,5.54],['2½',65,73,3.05,5.16,7.01],
 ['3',80,88.9,3.05,5.49,7.62],['4',100,114.3,3.05,6.02,8.56],
 ['6',150,168.3,3.40,7.11,10.97],['8',200,219.1,3.76,8.18,12.70],
 ['10',250,273,4.19,9.27,15.09],['12',300,323.9,4.57,10.31,17.48],
 ['14',350,355.6,6.35,11.13,19.05],['16',400,406.4,6.35,12.70,21.44]
].map(([nps,dn,de,e10,e40,e80])=>Object.freeze({nps,dn,de,espessuras:Object.freeze({'10':e10,'40':e40,'80':e80})})));
export function bitolasPermitidas(tipo){return [1,2,3,4,5].includes(tipo)?TUBOS.filter(t=>t.dn>=65||tipo===1||tipo===2):[];}
export function selecionarTubo(tipo,dn,sch){
 if(!SCHEDULES.includes(sch))return null;
 const tubo=bitolasPermitidas(tipo).find(t=>String(t.dn)===dn);if(!tubo)return null;
 const espessura=tubo.espessuras[sch];
 const di=Math.round((tubo.de-2*espessura)*100)/100;
 return {nps:tubo.nps,dn:tubo.dn,de:tubo.de,sch,espessura,di,exigeLaudo:tubo.dn===50};
}
// Não inferir schedule a partir dos diâmetros manuais das versões anteriores.
export function lerTubulacoes(raw,ctx,posicao){
 try{const x=JSON.parse(raw??'null');if(!validarContextoHidraulico(ctx)||!x||x.contexto!==JSON.stringify(ctx)||x.posicao!==posicao)return null;
 if(x.schema===1||x.schema===2){const a=lerDiametros(raw,ctx,posicao);return a?{indice:a.indice,vazaoTipo5:a.vazaoTipo5,dnS:'',schS:'',dnR:'',schR:''}:null;}
 if(x.schema!==3||!x.campos)return null;
 const chaves=['indice','vazaoTipo5','dnS','schS','dnR','schR'];if(!chaves.every(k=>typeof x.campos[k]==='string'&&x.campos[k].length<=80))return null;
 const a=Object.fromEntries(chaves.map(k=>[k,x.campos[k]]));
 for(const lado of ['S','R']){if(!bitolasPermitidas(ctx.tipo).some(t=>String(t.dn)===a['dn'+lado]))a['dn'+lado]='';if(!SCHEDULES.includes(a['sch'+lado]))a['sch'+lado]='';}
 return a;}catch{return null;}
}
