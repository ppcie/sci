// v0.17.2: triagem geométrica e de velocidade; não é verificação integral do projeto.
import {validarContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const CHAVE_GEOMETRIA='edriobranco.sci.hidrantes.geometria.v1';
const fin=n=>typeof n==='number'&&Number.isFinite(n);
const positivo=n=>fin(n)&&n>0;
export function desnivel(sentido,magnitude){
 if(sentido==='nivel')return 0;
 if(!['acima','abaixo'].includes(sentido)||!positivo(magnitude))return null;
 return sentido==='acima'?magnitude:-magnitude;
}
export function calcularGeometria(ctx,entrada){
 if(!validarContextoHidraulico(ctx))throw Error('Contexto hidráulico inválido.');
 const {posicao,sentidoSucao,moduloHs,sentidoRecalque,moduloHr,indice,diametroS,diametroR,vazaoTipo5}=entrada;
 const sentido=posicao==='superior'?'acima':posicao==='inferior'?'abaixo':posicao==='nivel'?sentidoSucao:null;
 const delta=desnivel(sentido,moduloHs), hs=delta===null?null:delta===0?0:-delta;
 const hr=desnivel(sentidoRecalque,moduloHr);
 const {qLmin,qSI,pressaoMca,succao,recalque}=calcularTubos(ctx,{indice,diametroS,diametroR,vazaoTipo5},hs===null?null:hs<0?3:2);
 const hg=hs!==null&&hr!==null&&fin(hs+hr)?hs+hr:null;
 return {hs,hr,hg,qLmin,qSI,pressaoMca,succao,recalque};
}
export function lerGeometria(raw,ctx,posicao){
 try{const x=JSON.parse(raw??'null');if(!validarContextoHidraulico(ctx)||!x||x.schema!==1||x.contexto!==JSON.stringify(ctx)||x.posicao!==posicao||!x.campos||typeof x.campos!=='object')return null;
 const chaves=['sentidoSucao','moduloHs','sentidoRecalque','moduloHr','indice','diametroS','diametroR','vazaoTipo5'];
 if(!chaves.every(k=>typeof x.campos[k]==='string'&&x.campos[k].length<=80))return null;return x.campos;}catch{return null;}
}

// v0.17.2.1: diâmetros independentes das alturas; triagem conservadora.
function calcularTubos(ctx,{indice,diametroS,diametroR,vazaoTipo5},limiteS){
 const c=Number.isInteger(indice)?ctx.configuracoes[indice]:undefined;
 // Tipo 5: não duplicar a vazão da válvula dupla. Exigir cenário informado pelo RT.
 const q=!c?null:ctx.tipo===5?(positivo(vazaoTipo5)&&vazaoTipo5>=c.vazaoLmin?vazaoTipo5:null):c.vazaoDoisJatosLmin;
 const qSI=q===null?null:q/60000;
 const verificar=(d,limite)=>{
  const a=positivo(d)?Math.PI*(d/1000)**2/4:null;
  const v=qSI!==null&&a!==null&&positivo(a)?qSI/a:null;
  const velocidade=fin(v)?v:null;
  const dMin=qSI!==null&&limite!==null?Math.sqrt(4*qSI/(Math.PI*limite))*1000:null;
  return {areaM2:fin(a)?a:null,velocidade,limite,diametroMinMm:fin(dMin)?dMin:null,atende:velocidade===null||limite===null?null:velocidade<=limite};
 };
 return {qLmin:q,qSI,pressaoMca:c?.pressaoMca??null,succao:verificar(diametroS,limiteS),recalque:verificar(diametroR,5)};
}
export function calcularDiametros(ctx,entrada){
 if(!validarContextoHidraulico(ctx))throw Error('Contexto hidráulico inválido.');
 const limiteS=entrada.posicao==='superior'?3:['nivel','inferior'].includes(entrada.posicao)?2:null;
 return calcularTubos(ctx,entrada,limiteS);
}
export function lerDiametros(raw,ctx,posicao){
 try{const x=JSON.parse(raw??'null');if(!validarContextoHidraulico(ctx)||!x||![1,2].includes(x.schema)||x.contexto!==JSON.stringify(ctx)||x.posicao!==posicao||!x.campos||typeof x.campos!=='object')return null;
 const chaves=['indice','diametroS','diametroR','vazaoTipo5'];
 if(!chaves.every(k=>typeof x.campos[k]==='string'&&x.campos[k].length<=80))return null;
 return Object.fromEntries(chaves.map(k=>[k,x.campos[k]]));}catch{return null;}
}
