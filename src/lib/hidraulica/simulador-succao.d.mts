export const CHAVE_SIM_SUCCAO:string;
export const HIPOTESES:Readonly<{hatm:number;hvap:number;temperaturaC:number;altitudeM:number;margem:number;fatorVazao:number;expoente:number}>;
export interface SimulacaoSuccao {criterio?:CriterioNpsh;margem:number|null;margemInclusiva?:boolean;hs:number;qVerificacao:number;perda150:number;npshd:number;limiteNpshr:number;limite:number|null;geometria:'desconhecida'|'excedida'|'limite'|'dentro';estado:'desfavoravel'|'atencao'|'pendente';verificacaoCompleta:false}
export function simularSuccao(x:{hs:number;qLmin:number|null;perdaNominal:number|null;alturaMaxCatalogo:number|null;margemFabricante?:number|null;margemInclusiva?:boolean}):SimulacaoSuccao|null;
export function alturaInicial(pos:string):number;
export function lerAlturaSimulada(raw:string|null,contexto:string,posicao:string):number|null;

export interface CriterioNpsh {fabricante:string;margemFabricante:number|null;margemInclusiva:boolean;origem:string}
export function criterioNpshFabricante(fabricante?:string|null):CriterioNpsh;
export function simularSuccaoBomba(bomba:{fabricante?:string;alturaMaximaSuccaoCatalogoMca:number|null}|null|undefined,entradas:{hs:number;qLmin:number|null;perdaNominal:number|null}):SimulacaoSuccao|null;
export function rotuloCriterioNpsh(criterio?:CriterioNpsh|null):string;
