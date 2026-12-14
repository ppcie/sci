export type PecaEntrada={id:string;qtd:number|null;le:number|null;fonte:string};
export type TuboSuccao={dn:number;di:number};
export const PECAS:ReadonlyArray<Readonly<{id:string;nome:string}>>;
export const MATERIAIS:ReadonlyArray<Readonly<{id:string;nome:string;c:number}>>;
export const CHAVE_SUCCAO:string;
export function comprimentoEquivalente(dn:number|undefined,id:string):number|null;
export function comprimentoTransicao(id:string,diSuccaoMm:number|null|undefined,diRecalqueMm:number|null|undefined):number|null;
export function hazenWilliams(qLmin:number|null,c:number|null,diMm:number|undefined):number|null;
export function calcularSuccao(d:{qLmin:number|null;tubo:TuboSuccao|null;material:string;lr:number|null;pecas:PecaEntrada[]}):{c:number|null;j:number|null;lr:number|null;linhas:{id:string;qtd:number|null;le:number|null;manual:boolean;total:number|null}[];le:number|null;lt:number|null;distribuida:number|null;localizada:number|null;total:number|null;completo:boolean};

export const CHAVE_RECALQUE:string;
export const calcularRecalque:typeof calcularSuccao;
