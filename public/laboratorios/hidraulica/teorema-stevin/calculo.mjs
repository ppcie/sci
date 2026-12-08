export const padrao={"h": 4, "rho": 1000, "ps": 0};
export function calcular({h,rho,ps}){
if(!Number.isFinite(h)||h<0||h>10)throw new RangeError("h: fora do domínio");
if(!Number.isFinite(rho)||rho<600||rho>1400)throw new RangeError("rho: fora do domínio");
if(!Number.isFinite(ps)||ps<0||ps>100)throw new RangeError("ps: fora do domínio");
return {dp:rho*9.81*h/1000,p:ps+rho*9.81*h/1000}
}
