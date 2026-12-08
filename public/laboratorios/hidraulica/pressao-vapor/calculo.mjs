export const padrao={"t": 60, "p": 30};
export function calcular({t,p}){
if(!Number.isFinite(t)||t<0||t>100)throw new RangeError("t: fora do domínio");
if(!Number.isFinite(p)||p<1||p>150)throw new RangeError("p: fora do domínio");
const a=[.611,2.34,7.38,19.95,47.4,101.4],i=Math.min(4,Math.floor(t/20)),f=(t-i*20)/20,pv=Math.exp(Math.log(a[i])*(1-f)+Math.log(a[i+1])*f);return {pv,margin:p-pv}
}
