export interface PontoHQ {hMca:number;qM3h:number}
export interface Bomba {id:string;modelo:string;potenciaCv:number;rotorMm:number|null;fabricante?:string;rotoresMm?:number[];estagios?:number;margemNpshMca?:number|null;margemNpshInclusiva?:boolean;shutoffInferido?:boolean;pressaoSemVazaoMca:number;alturaMaximaSuccaoCatalogoMca:number|null;bocalSuccaoPol:number;bocalRecalquePol:number;fonte:{catalogo:string;pagina:number;paginas?:number[];condicao:string};curvaHQ:PontoHQ[];alturasSobrecargaMca:number[];alturasSemDadosMca:number[]}
export interface ResultadoBomba extends Bomba {hNaVazaoMca:number|null;status:'fora-da-faixa'|'candidata'|'altura-insuficiente';folgaMca:number|null;verificacaoCompleta:false}
export interface Selecao {qM3h:number;hRequerida:number;resultados:ResultadoBomba[];candidatas:ResultadoBomba[];opcoesEconomicas:ResultadoBomba[];recomendada:ResultadoBomba|null;candidata:ResultadoBomba|null}
export function alturaNaVazao(bomba:Bomba,q:number):number|null;
export function selecionar(configuracoes:Bomba[],qLmin:number,hRequerida:number):Selecao;
export function adotarCandidata(r:Selecao,id:string|null):Selecao;
export function nomeFabricante(b:Bomba):string;
export function rotulosRotores(b:Bomba):string;

export function adotarCandidataPreservada(r:Selecao,id:string|null):Selecao;
export function opcoesParaEscolha(r:Selecao):ResultadoBomba[];

export function referenciaShutoff(b?:Bomba|null):number|null;
