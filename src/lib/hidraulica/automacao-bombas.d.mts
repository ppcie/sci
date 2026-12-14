export interface ReferenciasAutomacao {desligaJockey:number;ligaJockey:number;ligaPrincipal:number;escalaMax:number}
export interface EstadoAutomacao {pressao:number;jockey:boolean;principal:boolean;aviso:string}
export type EventoAutomacao = {tipo:'pressao';valor:number}|{tipo:'parar-principal'};
export function referenciasAutomacao(shutoffMca:number|null):ReferenciasAutomacao|null;
export function iniciarAutomacao(ref:ReferenciasAutomacao):EstadoAutomacao;
export function simularAutomacao(ref:ReferenciasAutomacao,anterior:EstadoAutomacao,evento:EventoAutomacao):EstadoAutomacao;
