import type {Selecao} from './selecao-bombas.mjs';
export function geometriaCurva(r:Selecao):{maxQ:number;maxH:number;x:(q:number)=>number;y:(h:number)=>number;trechos:number[][][]}|null;
export function desenharCurva(svg:SVGSVGElement,r:Selecao):void;
export function rotulosReferencias(d:{x:(v:number)=>number;y:(v:number)=>number;q:number;alturas:{valor:number|null|undefined;cor:string;decimais?:number}[];topo:number;fundo:number}):{vazao:{pos:number;valor:number};alturas:{valor:number;cor:string;decimais?:number;pos:number;rotulo:number}[];mostrarQ:(pos:number)=>boolean;mostrarH:(pos:number)=>boolean};
