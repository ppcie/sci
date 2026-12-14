import type {ContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const CHAVE_GEOMETRIA:string;
export function desnivel(sentido:unknown,magnitude:unknown):number|null;
export interface EntradaGeometria {posicao:string;sentidoSucao:string;moduloHs:number|null;sentidoRecalque:string;moduloHr:number|null;indice:number;diametroS:number|null;diametroR:number|null;vazaoTipo5:number|null;}
export interface Verificacao {areaM2:number|null;velocidade:number|null;limite:number|null;diametroMinMm:number|null;atende:boolean|null;}
export interface ResultadoGeometria {hs:number|null;hr:number|null;hg:number|null;qLmin:number|null;qSI:number|null;pressaoMca:number|null;succao:Verificacao;recalque:Verificacao;}
export function calcularGeometria(ctx:ContextoHidraulico,entrada:EntradaGeometria):ResultadoGeometria;
export function lerGeometria(raw:string|null,ctx:ContextoHidraulico,posicao:string):Record<string,string>|null;

export type EntradaDiametros = Pick<EntradaGeometria,'posicao'|'indice'|'diametroS'|'diametroR'|'vazaoTipo5'>;
export type ResultadoDiametros = Omit<ResultadoGeometria,'hs'|'hr'|'hg'>;
export function calcularDiametros(ctx:ContextoHidraulico,entrada:EntradaDiametros):ResultadoDiametros;
export function lerDiametros(raw:string|null,ctx:ContextoHidraulico,posicao:string):Record<string,string>|null;
