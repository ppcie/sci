export const padrao={"f": 200, "a1": 10, "a2": 100, "s": 10};
export function calcular({f,a1,a2,s}){
if(!Number.isFinite(f)||f<0||f>1000)throw new RangeError("f: fora do domínio");
if(!Number.isFinite(a1)||a1<5||a1>20)throw new RangeError("a1: fora do domínio");
if(!Number.isFinite(a2)||a2<40||a2>200)throw new RangeError("a2: fora do domínio");
if(!Number.isFinite(s)||s<0||s>20)throw new RangeError("s: fora do domínio");
return {p:f/a1*10,f2:f*a2/a1,s2:s*a1/a2}
}
