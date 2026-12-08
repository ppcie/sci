export const padrao={"zs": 35, "zp": 10};
export function calcular({zs,zp}){
if(!Number.isFinite(zs)||zs<10||zs>60)throw new RangeError("zs: fora do domínio");
if(!Number.isFinite(zp)||zp<0||zp>10)throw new RangeError("zp: fora do domínio");
const h=zs-zp;return {h,p:9.81*h}
}
