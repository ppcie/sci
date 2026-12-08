export const padrao={"dh": 0.2, "rm": 13550};
export function calcular({dh,rm}){
if(!Number.isFinite(dh)||dh<-0.5||dh>0.5)throw new RangeError("dh: fora do domínio");
if(!Number.isFinite(rm)||rm<1500||rm>13550)throw new RangeError("rm: fora do domínio");
return {dp:(rm-1000)*9.81*dh/1000}
}
