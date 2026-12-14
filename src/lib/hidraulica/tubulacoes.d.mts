import type {ContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const SCHEDULES:readonly string[];
export interface TuboCatalogo {nps:string;dn:number;de:number;espessuras:Readonly<Record<string,number>>;}
export const TUBOS:readonly TuboCatalogo[];
export interface TuboSelecionado {nps:string;dn:number;de:number;sch:string;espessura:number;di:number;exigeLaudo:boolean;}
export function bitolasPermitidas(tipo:number):TuboCatalogo[];
export function selecionarTubo(tipo:number,dn:string,sch:string):TuboSelecionado|null;
export function lerTubulacoes(raw:string|null,ctx:ContextoHidraulico,posicao:string):Record<string,string>|null;
