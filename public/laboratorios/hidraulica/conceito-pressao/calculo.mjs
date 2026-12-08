export const padrao={"p": 250, "a": 120};
export function calcular({p,a}){
if(!Number.isFinite(p)||p<0||p>1000)throw new RangeError("p: fora do domínio");
if(!Number.isFinite(a)||a<10||a>500)throw new RangeError("a: fora do domínio");
return {f:p*a/10}
}
