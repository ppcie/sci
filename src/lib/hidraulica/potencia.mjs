// Água: rho=1000 kg/m³; g convencional=9,80665 m/s²; 1 cv=735,49875 W.
export const CHAVE_POTENCIA='sci:hidrantes:potencia:v1';
export const POTENCIAS_REFERENCIA=Object.freeze([0.25,1/3,0.5,0.75,1,1.5,2,3,4,5,7.5,10,12.5,15,20,25,30,40,50,60,75,100,125,150,175,200]);
const finito=n=>typeof n==='number'&&Number.isFinite(n);
export function calcularPotencia({qLmin=null,hman=null,rendimento=null,margem=0}={}){
 const vazio={hidraulicaKw:null,eixoKw:null,eixoCv:null,projetoCv:null,projetoKw:null,referenciaCv:null,completo:false};
 if(![qLmin,hman,rendimento,margem].every(finito)||qLmin<=0||hman<=0||rendimento<=0||rendimento>100||margem<0)return vazio;
 const q=qLmin/60000,eta=rendimento/100;
 const hidraulicaKw=1000*9.80665*q*hman/1000,eixoCv=1000*q*hman/(75*eta),eixoKw=eixoCv*0.73549875;
 const projetoCv=eixoCv*(1+margem/100),projetoKw=projetoCv*0.73549875;
 if(![hidraulicaKw,eixoCv,eixoKw,projetoCv,projetoKw].every(n=>finito(n)&&n>0))return vazio;
 return {hidraulicaKw,eixoKw,eixoCv,projetoCv,projetoKw,referenciaCv:POTENCIAS_REFERENCIA.find(n=>n>=projetoCv)??null,completo:true};
}
export function lerPotencia(raw,contexto,posicao){try{const x=JSON.parse(raw);if(x?.contexto!==contexto||x.posicao!==posicao||typeof x.rendimento!=='string'||typeof x.margem!=='string')return null;return {rendimento:x.rendimento,margem:x.margem};}catch{return null;}}
