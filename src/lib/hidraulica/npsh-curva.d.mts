import type {SimulacaoSuccao} from './simulador-succao.mjs';
export interface FolhaNpsh {ids:string[];pontos:number[][]}
export function consultarNpsh(folha:FolhaNpsh,id:string,qM3h:number):number|null;
export function avaliarNpshReferencia(folha:FolhaNpsh,id:string,sim:SimulacaoSuccao):{q:number;requerido:number;folga:number;adicional:number;hsLimite:number;atende:boolean;verificacaoCompleta:false}|null;

export function localizarFolhaNpsh<T extends FolhaNpsh>(folhas:T[],id:string):T|null;
