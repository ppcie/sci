import type {Atividade} from './motor.mjs';
export interface Subclasse {cnae:string;descricao:string;paginaNotasPDF?:number;secao?:string;divisao?:string;grupo?:string;classe?:string}
export interface ParHistorico {cnae23:string;cnae22:string;parcial22?:boolean;parcial23?:boolean;observacao23para22?:string;observacao22para23?:string;preferencial?:boolean}
export interface BaseIBGE {subclasses:Subclasse[];correspondencias:ParHistorico[];fonte:string;coletadoEm:string;historicoImportado:boolean;fonteHistorica?:string;versao:string}
export interface ResultadoCNAE extends Subclasse {diretos:Atividade[];anteriores:(ParHistorico & {cnae:string;registros:Atividade[]})[];estado:string}
export const FONTE_IBGE:string;
export const FONTE_HISTORICA:string;
export function codigo(s:unknown):string|null;
export function combina(termo:unknown,descricao:unknown,cnae:unknown):boolean;
export function normalizarSubclasses(raw:unknown,quantidade?:number):Subclasse[];
export function lerHistorico(texto:string,subclasses:Subclasse[]):ParHistorico[];
export function criarCatalogo(atividades:Atividade[],base:BaseIBGE):{consultar(c:unknown):ResultadoCNAE|null;pesquisar(t:string):ResultadoCNAE[];pesquisarIT(t:string):Atividade[];diagnostico():{subclassesIBGE:number;cnaesIT:number;emAmbas:number;semCorrespondenciaDireta:string[];codigosITNaoLocalizadosNoIBGE:string[];multiplosRegistrosIT:string[];somenteRegistrosARevisar:string[];paresHistoricos:number}};
