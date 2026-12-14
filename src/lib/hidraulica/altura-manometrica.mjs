// Balanço de energia simplificado. Hg em m; demais parcelas em mca.
export const CHAVE_ALTURA='sci:hidrantes:altura-manometrica:v1';
const finito=n=>typeof n==='number'&&Number.isFinite(n);
const naoNegativo=n=>finito(n)&&n>=0?n:null;
export function calcularAlturaManometrica(d={}) {
  const hg=finito(d.hg)?d.hg:null;
  const perdaS=naoNegativo(d.perdaS),perdaR=naoNegativo(d.perdaR),pd=finito(d.pd)&&d.pd>0?d.pd:null;
  const soma=[hg,perdaS,perdaR,pd].every(n=>n!==null)?hg+perdaS+perdaR+pd:null;
  const total=finito(soma)?soma:null;
  return {hg,perdaS,perdaR,pd,total,completo:total!==null};
}
export function lerAlturaGeometrica(raw,contexto,posicao){
  try{const d=JSON.parse(raw);return d?.contexto===contexto&&d.posicao===posicao&&typeof d.hg==='string'&&d.hg.trim()!==''&&Number.isFinite(Number(d.hg))?d.hg:null;}catch{return null;}
}
