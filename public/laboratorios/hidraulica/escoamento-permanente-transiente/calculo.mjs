export const padrao=Object.freeze({"V0": 1, "a": 0.5, "t": 4, "A": 50});
export const limites=Object.freeze({"V0": [0, 4], "a": [0, 1], "t": [0, 10], "A": [10, 100]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {V0,a,t,A}=entrada;
 const V=V0+a*t;return {V,Q:A/1e4*V*60000,vol:A/1e4*(V0*t+a*t*t/2)*1000};
}
