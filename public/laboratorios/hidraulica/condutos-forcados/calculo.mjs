export const padrao=Object.freeze({"D": 100, "V": 2});
export const limites=Object.freeze({"D": [20, 200], "V": [0, 5]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {D,V}=entrada;
 const A=Math.PI*(D/1000)**2/4;return {A:A*1e4,Q:A*V*60000,Qmeia:A*V*30000};
}
