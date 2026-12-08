export const padrao={"z": 0};
export function calcular({z}){
if(!Number.isFinite(z)||z<0||z>5000)throw new RangeError("z: fora do domínio");
const p=101.325*(1-0.0065*z/288.15)**(9.80665/(287.05*0.0065));return {p,h:p*1000000/(13595*9.80665)}
}
