import type {EntradaResumo} from './resumo-dimensionamento.mjs';
import type {Selecao} from './selecao-bombas.mjs';
import type {FolhaNpsh} from './npsh-curva.mjs';
import type {selecionarJockey} from './selecao-jockey.mjs';
export const VERSAO_RELATORIO:string;
export function esquemaRelatorio(d:EntradaResumo):string;
export function criarRelatorio(d:EntradaResumo,opcoes?:{math?:(tex:string)=>string;data?:Date;selecao?:Selecao|null;folhaNpsh?:(FolhaNpsh&{fonte?:string;associacao?:string})|null;jockeyOpcoes?:ReturnType<typeof selecionarJockey>['opcoes'];fontesPecas?:Record<string,{fonte?:string}[]>}):string;
