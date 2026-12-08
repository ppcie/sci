export const padrao={"h1": 0.5, "rho": 800};
export function calcular({h1,rho}){
if(!Number.isFinite(h1)||h1<0||h1>1)throw new RangeError("h1: fora do domínio");
if(!Number.isFinite(rho)||rho<600||rho>1000)throw new RangeError("rho: fora do domínio");
const h2=rho*h1/1000;return {h2,delta:h1-h2}
}
