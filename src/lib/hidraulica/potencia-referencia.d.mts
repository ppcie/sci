export const HP_KW:number;
export const CV_KW:number;
export const RENDIMENTOS_BOMBA:readonly (readonly number[])[];
export const RENDIMENTOS_MOTOR:readonly (readonly number[])[];
export const POTENCIAS_CV:readonly number[];
export function interpolar(tabela:readonly (readonly number[])[],x:number):number|null;
export function margemPorHp(hp:number):number|null;
export function calcularPotenciaReferencia(d?:{qLmin?:number|null;hman?:number|null}):{completo:boolean;faixa:'pendente'|'abaixo'|'acima'|'tabela';rendimento:number|null;margem:number|null;hidraulicaKw:number|null;eixoKw:number|null;eixoCv:number|null;eixoHp:number|null;projetoCv:number|null;projetoKw:number|null;projetoHp:number|null;referenciaHp:number|null;referenciaCv:number|null;referenciaKw:number|null;rendimentoMotor:number|null;entradaNominalKw:number|null};
