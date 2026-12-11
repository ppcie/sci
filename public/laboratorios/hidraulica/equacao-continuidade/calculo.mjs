export const padrao=Object.freeze({"D1": 100, "D2": 50, "V1": 1.5});
export const limites=Object.freeze({"D1": [50, 150], "D2": [20, 150], "V1": [0, 4]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {D1,D2,V1}=entrada;
 const q=Math.PI*(D1/1000)**2/4*V1;return {V2:V1*(D1/D2)**2,Q:q*60000,mdot:q*1000};
}
