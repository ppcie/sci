export interface EntradaJockey {posicao?:string;saidas?:number|null;hidrantesAcima?:boolean|null;elevado?:boolean|null;shutoffMca?:number|null}
export interface ResultadoJockey {pratica:'pendente'|'adotar'|'dispensar';normativa:'pendente'|'dispensada-elevado'|'nao-exigida-pelo-item'|'exigida';estado:'adotar'|'pendente'|'nao-indicada';vazaoMaxLmin:number|null;pressaoReferenciaMca:number|null;diferencialRecomendadoMca:number|null}
export function avaliarJockey(e?:EntradaJockey):ResultadoJockey;

export type OpcaoJockey='elevado'|'nivel-sem'|'nivel-com'|'subterraneo';
export function interpretarOpcaoJockey(opcao:string):{posicao:'superior'|'nivel'|'inferior';hidrantesAcima:boolean|null}|null;
export function opcaoJockey(posicao:string,hidrantesAcima?:boolean|null):OpcaoJockey|null;
