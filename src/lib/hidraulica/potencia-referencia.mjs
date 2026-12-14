// Manual de Hidráulica, Azevedo Netto et al., 8ª ed., p. 271–272, itens 11.4–11.5.
import {calcularPotencia, POTENCIAS_REFERENCIA} from './potencia.mjs';
export const HP_KW=0.7456998715822702;
export const CV_KW=0.73549875;
export const RENDIMENTOS_BOMBA=Object.freeze([[5,52],[7.5,61],[10,66],[15,68],[20,71],[25,75],[30,80],[40,84],[50,85],[100,87],[200,88]].map(Object.freeze));
export const RENDIMENTOS_MOTOR=Object.freeze([[.5,64],[.75,67],[1,72],[1.5,73],[2,75],[3,77],[5,81],[10,84],[20,86],[30,87],[50,88],[100,90]].map(Object.freeze));
// Série comercial em cv fornecida pelo usuário; a unidade HP permanece nas tabelas do manual.
export const POTENCIAS_CV=POTENCIAS_REFERENCIA;
const positivo=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
export function interpolar(tabela,x){
 if(!positivo(x)||x<tabela[0][0]||x>tabela.at(-1)[0])return null;
 for(let i=0;i<tabela.length;i++){const [a,b]=tabela[i];if(x===a)return b;if(x<a){const [c,d]=tabela[i-1];return d+(x-c)*(b-d)/(a-c);}}
 return null;
}
export function margemPorHp(hp){if(!positivo(hp))return null;return hp<=2?50:hp<=5?30:hp<=10?20:hp<=20?15:10;}
export function calcularPotenciaReferencia({qLmin=null,hman=null}={}){
 const vazio={completo:false,faixa:'pendente',rendimento:null,margem:null,hidraulicaKw:null,eixoKw:null,eixoCv:null,eixoHp:null,projetoCv:null,projetoKw:null,projetoHp:null,referenciaHp:null,referenciaCv:null,referenciaKw:null,rendimentoMotor:null,entradaNominalKw:null};
 if(!positivo(qLmin)||!positivo(hman))return vazio;
 const qLs=qLmin/60;
 // Fora da faixa, não extrapolar. Para vazões menores, simulação com o menor ponto publicado.
 const faixa=qLs<5?'abaixo':qLs>200?'acima':'tabela';
 const rendimento=faixa==='abaixo'?52:interpolar(RENDIMENTOS_BOMBA,qLs);
 if(rendimento===null)return {...vazio,faixa};
 const base=calcularPotencia({qLmin,hman,rendimento,margem:0});
 if(!base.completo)return {...vazio,faixa};
 const eixoHp=base.eixoKw/HP_KW,margem=margemPorHp(eixoHp);
 const calc=calcularPotencia({qLmin,hman,rendimento,margem});
 if(!calc.completo)return {...vazio,faixa};
 const projetoHp=calc.projetoKw/HP_KW;
 const referenciaCv=calc.referenciaCv;
 const referenciaKw=referenciaCv===null?null:referenciaCv*CV_KW;
 const referenciaHp=referenciaKw===null?null:referenciaKw/HP_KW;
 const rendimentoMotor=referenciaHp===null?null:interpolar(RENDIMENTOS_MOTOR,referenciaHp);
 return {...calc,faixa,rendimento,margem,eixoHp,projetoHp,referenciaHp,referenciaKw,referenciaCv,rendimentoMotor,entradaNominalKw:rendimentoMotor===null?null:referenciaKw/(rendimentoMotor/100)};
}
