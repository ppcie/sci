export const padrao=Object.freeze({"u": 3, "v": 4, "t": 2});
export const limites=Object.freeze({"u": [0, 5], "v": [0, 5], "t": [0, 4]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {u,v,t}=entrada;
 return {vel:Math.hypot(u,v),x:u*t,y:v*t};
}
