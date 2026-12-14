import type {ContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export type PosicaoReservatorio='superior'|'nivel'|'inferior';
export interface ConfiguracaoReservatorio {schema:1;contexto:string;posicao:PosicaoReservatorio;alturaSucaoM:null;}
export const CHAVE_RESERVATORIO:string;
export const POSICOES:readonly PosicaoReservatorio[];
export function criarConfiguracaoReservatorio(contexto:ContextoHidraulico,posicao:unknown):ConfiguracaoReservatorio;
export function lerConfiguracaoReservatorio(raw:string|null,contexto:ContextoHidraulico):ConfiguracaoReservatorio|null;
export function alturaGeometricaSucao(zBomba:number,zNivelMinimo:number):number;
