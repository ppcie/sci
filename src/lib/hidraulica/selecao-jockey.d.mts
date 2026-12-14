export interface BombaJockey {id?:string;fabricante?:string;catalogo?:string;pagina?:number;shutoffInferido?:boolean;modelo:string;potenciaCv:number;estagios:number|null;somentePontosTabulados?:boolean;shutoffMca:number;succaoMaxMca:number|null;rotorMm:number|null;bocalSuccao:string;bocalRecalque:string;pontos:number[][];faixaProibidaMca:number[]}
export function vazaoJockeyLmin(bomba:BombaJockey,h:number):number|null;
export function selecionarJockeyBT4(bombas:BombaJockey[],referencia:number|null):{estado:'pendente'|'preliminar'|'sem-candidata';candidata:{bomba:BombaJockey;qReferenciaLmin:number;qInferiorLmin:number}|null};

export function idJockey(b:BombaJockey):string;
export function selecionarJockey(bombas:BombaJockey[],referencia:number|null,id?:string|null):ReturnType<typeof selecionarJockeyBT4>&{opcoes:NonNullable<ReturnType<typeof selecionarJockeyBT4>['candidata']>[]};
