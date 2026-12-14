import type {ContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
import type {ResultadoDiametros} from './geometria.mjs';
import type {TuboSelecionado} from './tubulacoes.mjs';
import type {calcularSuccao} from './perdas-succao.mjs';
import type {calcularAlturaManometrica} from './altura-manometrica.mjs';
import type {calcularPotenciaReferencia} from './potencia-referencia.mjs';
import type {ResultadoBomba} from './selecao-bombas.mjs';
import type {SimulacaoSuccao} from './simulador-succao.mjs';
import type {avaliarNpshReferencia} from './npsh-curva.mjs';
import type {ResultadoJockey} from './jockey.mjs';
import type {selecionarJockeyBT4} from './selecao-jockey.mjs';
import type {ReferenciasAutomacao} from './automacao-bombas.mjs';
export interface TrechoResumo {tubo:TuboSelecionado|null;material:string;perdas:ReturnType<typeof calcularSuccao>|null}
export interface EntradaResumo {ctx:ContextoHidraulico;posicao:string;hidrantesAcima:boolean|null;saidas:number|null;config:ContextoHidraulico['configuracoes'][number]|null;diametros:ResultadoDiametros|null;trechos:{s:TrechoResumo;r:TrechoResumo};altura:ReturnType<typeof calcularAlturaManometrica>|null;potencia:ReturnType<typeof calcularPotenciaReferencia>|null;bomba:ResultadoBomba|null;succao:SimulacaoSuccao|null;npsh:ReturnType<typeof avaliarNpshReferencia>;jockey:ResultadoJockey|null;jockeyComercial:ReturnType<typeof selecionarJockeyBT4>['candidata'];automacao:ReferenciasAutomacao|null}
export function montarResumo(d:EntradaResumo):{estado:'revisar'|'preliminar';secoes:{titulo:string;linhas:[string,string][]}[];pendencias:{nivel:'pendente'|'revisar';texto:string}[]};
