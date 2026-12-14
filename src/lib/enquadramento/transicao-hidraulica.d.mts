import type {Resultado, AlternativaHidrante, Risco} from './motor.mjs';
export interface ContextoEnquadrado {origem?:undefined;schema:1;uf:'PA';estado:'preliminar';versaoMotor:string;criadoEm:number;atividade:string;cnae:string;divisao:string;metodo:string;ciMJm2:number;risco:Risco;tabela:string;areaM2:number;alturaM:number;pavimentos:number;populacao:number;tipo:number;rtiM3:number;configuracoes:AlternativaHidrante['configuracoes'];pendencias:string[];observacao:string;}
export type OpcaoDireta='1'|'2'|'3'|'4'|'4-especial'|'5';
export interface ContextoDireto extends Omit<ContextoEnquadrado,'origem'|'divisao'|'metodo'|'ciMJm2'|'risco'|'tabela'|'alturaM'|'pavimentos'|'populacao'> {origem:'direto';opcaoDireta:OpcaoDireta;divisao:null;metodo:null;ciMJm2:null;risco:null;tabela:null;alturaM:null;pavimentos:null;populacao:null;}
export type ContextoHidraulico=ContextoEnquadrado|ContextoDireto;
export function criarContextoDireto(areaM2:number,opcao:OpcaoDireta):ContextoDireto;
export const CHAVE_HIDRAULICA:string;
export function validarContextoHidraulico(x:unknown):x is ContextoHidraulico;
export function criarContextoHidraulico(r:Resultado,tipo:number,meta:{atividade:string;cnae:string;pavimentos:number}):ContextoEnquadrado;
export function lerContextoHidraulico(raw:string|null):ContextoHidraulico|null;
