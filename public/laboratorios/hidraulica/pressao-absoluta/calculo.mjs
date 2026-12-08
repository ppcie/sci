export const padrao={"atm": 100, "man": -35};
export function calcular({atm,man}){
if(!Number.isFinite(atm)||atm<70||atm>110)throw new RangeError("atm: fora do domínio");
if(!Number.isFinite(man)||man<-70||man>300)throw new RangeError("man: fora do domínio");
const abs=atm+man;if(abs<0)throw Error("Pressão absoluta negativa");return {abs,vac:Math.max(0,-man)}
}
