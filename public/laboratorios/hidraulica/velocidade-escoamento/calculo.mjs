export const padrao=Object.freeze({"D": 50, "um": 0.04});
export const limites=Object.freeze({"D": [10, 100], "um": [0.01, 0.2]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {D,um}=entrada;
 const Vm=um/2;return {Vm,Q:Math.PI*(D/1000)**2/4*Vm*60000};
}
