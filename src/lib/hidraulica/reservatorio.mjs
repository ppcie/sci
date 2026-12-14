// v0.17.1 — geometria da instalação, não classificação normativa da sucção.
import {validarContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const CHAVE_RESERVATORIO='edriobranco.sci.hidrantes.reservatorio.v1';
export const POSICOES=Object.freeze(['superior','nivel','inferior']);
export function criarConfiguracaoReservatorio(contexto,posicao){
 if(!validarContextoHidraulico(contexto))throw Error('Contexto hidráulico inválido.');
 if(!POSICOES.includes(posicao))throw Error('Posição de reservatório inválida.');
 // Vincula a escolha a todos os dados de partida, inclusive ao instante da transferência.
 return {schema:1,contexto:JSON.stringify(contexto),posicao,alturaSucaoM:null};
}
export function lerConfiguracaoReservatorio(raw,contexto){
 try{const x=JSON.parse(raw??'null');if(!validarContextoHidraulico(contexto)||!x||x.schema!==1||x.contexto!==JSON.stringify(contexto)||!POSICOES.includes(x.posicao)||x.alturaSucaoM!==null)return null;return criarConfiguracaoReservatorio(contexto,x.posicao);}catch{return null;}
}
// Convenção para a próxima etapa. A posição no terreno não implica Hs=0.
export function alturaGeometricaSucao(zBomba,zNivelMinimo){
 if(!Number.isFinite(zBomba)||!Number.isFinite(zNivelMinimo))throw Error('Cotas inválidas.');
 const h=zBomba-zNivelMinimo;if(!Number.isFinite(h))throw Error('Desnível inválido.');return h===0?0:h;
}
