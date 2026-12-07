export function calcular(f,d){if(!Number.isFinite(f)||f<0||!Number.isFinite(d)||d<=0)throw new RangeError('Dados inválidos');const a=Math.PI*(d/1000)**2/4;return {a,p:f/a};}
