export const padrao=Object.freeze({"Q": 600, "f": 40, "D1": 50, "D2": 50});
export const limites=Object.freeze({"Q": [0, 1200], "f": [0, 100], "D1": [25, 100], "D2": [25, 100]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {Q,f,D1,D2}=entrada;
 const Q1=Q*f/100,Q2=Q-Q1;return {Q1,Q2,V1:4*Q1/60000/(Math.PI*(D1/1000)**2),V2:4*Q2/60000/(Math.PI*(D2/1000)**2)};
}
