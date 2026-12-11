export const padrao=Object.freeze({"De": 110, "e": 5});
export const limites=Object.freeze({"De": [40, 200], "e": [1, 15]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {De,e}=entrada;
 const Di=De-2*e;if(Di<=0)throw new RangeError("Diâmetro interno deve ser positivo.");return {Di,A:Math.PI*Di**2/400,Aext:Math.PI*De**2/400};
}
