export const padrao=Object.freeze({"D": 50, "V": 0.06, "nu": 1});
export const limites=Object.freeze({"D": [10, 100], "V": [0.01, 0.5], "nu": [0.5, 10]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {D,V,nu}=entrada;
 const Re=V*(D/1000)/(nu*1e-6);return {Re,regime:Re<2300?"Laminar":Re<4000?"Transição":"Turbulento"};
}
