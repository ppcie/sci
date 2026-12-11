export const padrao=Object.freeze({"Q": 300, "D": 65, "rho": 1000, "mu": 1});
export const limites=Object.freeze({"Q": [0, 1200], "D": [20, 150], "rho": [800, 1300], "mu": [0.5, 100]});
export function calcular(entrada){
 if(!entrada||typeof entrada!=="object")throw new TypeError("Informe os parâmetros do laboratório.");
 for(const [k,[min,max]] of Object.entries(limites)){if(typeof entrada[k]!=="number"||!Number.isFinite(entrada[k])||entrada[k]<min||entrada[k]>max)throw new RangeError(`Valor inválido para ${k}: esperado ${min} a ${max}.`);}
 const {Q,D,rho,mu}=entrada;
 const d=D/1000,nu=mu/1000/rho,q=Q/60000,V=4*q/(Math.PI*d*d),Re=V*d/nu;return {V,Re,regime:Re===0?"Sem escoamento":Re<2300?"Laminar":Re<4000?"Transição":"Turbulento",Q2300:2300*Math.PI*nu*d/4*60000,Q4000:4000*Math.PI*nu*d/4*60000};
}
