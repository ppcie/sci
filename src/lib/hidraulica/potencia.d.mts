export const CHAVE_POTENCIA:string;
export const POTENCIAS_REFERENCIA:readonly number[];
export type EntradaPotencia={qLmin?:number|null;hman?:number|null;rendimento?:number|null;margem?:number|null};
export function calcularPotencia(d?:EntradaPotencia):{hidraulicaKw:number|null;eixoKw:number|null;eixoCv:number|null;projetoCv:number|null;projetoKw:number|null;referenciaCv:number|null;completo:boolean};
export function lerPotencia(raw:string|null,contexto:string,posicao:string):{rendimento:string;margem:string}|null;
