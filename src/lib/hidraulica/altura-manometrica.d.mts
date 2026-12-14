export const CHAVE_ALTURA:string;
export type EntradaAltura={hg:number|null;perdaS:number|null;perdaR:number|null;pd:number|null};
export function calcularAlturaManometrica(d?:EntradaAltura):EntradaAltura & {total:number|null;completo:boolean};
export function lerAlturaGeometrica(raw:string|null,contexto:string,posicao:string):string|null;
