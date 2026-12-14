import type {Atividade,Motor,Entrada,Resultado,ReferenciaCI,Candidato} from './motor.mjs';
import type {BaseIBGE,ParHistorico} from './catalogo.mjs';
export type OrigemSimilar = 'historico'|'secundario'|'mesma_classe'|'mesmo_grupo'|'busca_manual';
export interface Sugestao {atividade:Atividade;origem:OrigemSimilar;origens:OrigemSimilar[];prioridade:number;elegivel:boolean;historico?:ParHistorico}
export interface PedidoSimilar {cnae:string;secundarios?:string[];termo?:string;pendente?:boolean;referencia?:ReferenciaCI;candidatos?:Candidato[]}
export function criarSimilaridade(a:Atividade[],b:BaseIBGE,m:Motor):{sugerir(cnae:string,secundarios?:string[],termo?:string):Sugestao[];avaliar(e:Entrada,p:PedidoSimilar):Resultado;inventario():unknown[]};
