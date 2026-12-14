import type {Motor, Entrada, Resultado, AlternativaHidrante} from './motor.mjs';
export interface Adicional {atividadeId:string; areaM2:number; relacao:string; usoConfirmado:boolean; blocoUnico?:boolean; areaComumCobertaM2?:number; leitos?:number; alturaArmazenamentoM?:number; armazenamentoConfirmado?:boolean}
export interface ResultadoMultiplo {estado:'pendente'|'preliminar'; classificacao:string; areaM2?:number; areaSubsidiariaM2:number|null; limiteSubsidiarioM2:number|null; linhas:(Adicional&{resultado:Resultado})[]; medidas:{exigidasNoRecorte:string[];pendentesDeConferencia:string[]}; fontes:string[]; motivo:string; origensMedidas:Record<string,{atividadeId:string;divisao:string;tabela:string}[]>; hidraulica:Consolidacao|null; saidas:ReferenciaSaidas|null}
export const fontesMultiplas:string[];
export function enquadrarMultiplas(motor:Motor,entrada:Entrada,principalArea:number,adicionais:Adicional[],areasConfirmadas:boolean,modo?:'conservador'|'subsidiarias'):ResultadoMultiplo;
export interface EscolhaHidraulica {rtiM3:number;pressaoMca:number;vazaoDoisJatosLmin:number|null}
export function envelopeHidraulico(escolhas:EscolhaHidraulica[]):{rtiM3:number;pressaoTerminalMaxMca:number;vazaoCenarioLmin:number|null}|null;

export interface ReferenciaHidraulica {atividadeId:string;divisao:string;ciMJm2:number;alternativas:AlternativaHidrante[];tiposMax:number;rtiMax:number;vazaoMax:number}
export interface Consolidacao {estado:'nao_exigido'|'referencia'|'a_confirmar';referencia:ReferenciaHidraulica|null;alternativas:AlternativaHidrante[];pressaoTerminalMaxMca:number|null;outras:ReferenciaHidraulica[];motivo:string}
export interface ReferenciaSaidas {referencia:string|null;motivo:string}
export function consolidarHidraulica(linhas:ResultadoMultiplo['linhas']):Consolidacao|null;
export function referenciaSaidas(linhas:ResultadoMultiplo['linhas']):ReferenciaSaidas;
