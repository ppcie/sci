export const padrao=Object.freeze({"Q": 600, "D": 65, "D2": 100});
export const limites=Object.freeze({"Q": [0, 1200], "D": [25, 150], "D2": [25, 150]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {Q,D,D2}=entrada;
 const V=4*(Q/60000)/(Math.PI*(D/1000)**2);return {V,V2:4*(Q/60000)/(Math.PI*(D2/1000)**2),ratio:(D2/D)**2};
}
