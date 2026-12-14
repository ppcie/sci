import type {ContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
export const CHAVE_RASCUNHO:string,CHAVE_COMPLEMENTOS:string,LIMITE_ARQUIVO:number;
export type EstadoPersistencia='local'|'sessao'|'falha'|'conflito'|'vazio'|'pendente';
export interface Arquivo {schema:1;atualizadoEm:number;dados:Record<string,string>}
export interface Complementos {contexto:string;posicao:string;saidas:string;hidrantes:string;elevado:string;bomba:string|null;jockey?:string|null}
export function armazenamentoNavegador(nome:'localStorage'|'sessionStorage'):Storage|null;
export function criarArquivo(ctx:ContextoHidraulico):Arquivo;
export function lerArquivo(raw:string):Arquivo;
export function lerComplementos(raw:string|null,ctx:ContextoHidraulico):Complementos|null;
export function exemploReferencia():Arquivo;
export function abrirPersistencia(local:Storage|null,sessao:Storage|null):{getItem(k:string):string|null;setItem(k:string,v:string):void;removeItem(k:string):void;flush():EstadoPersistencia;readonly estado:EstadoPersistencia;readonly atualizadoEm:number|null;readonly temDados:boolean;exportar():string|null;substituir(raw:string):EstadoPersistencia;limpar():boolean};
