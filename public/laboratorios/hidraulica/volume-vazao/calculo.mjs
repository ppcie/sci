export function calcular({capacidade, vazao, diametro, tempo, rho=1000}) {
  for (const [k,v] of Object.entries({capacidade,vazao,diametro,tempo,rho})) {
    if (!Number.isFinite(v) || v < 0 || (['capacidade','diametro','rho'].includes(k) && v===0)) throw new RangeError(`Valor inválido: ${k}`);
  }
  const qSI=vazao/60000, area=Math.PI*(diametro/1000)**2/4;
  const tempoEnchimento=vazao>0?capacidade/vazao:Infinity;
  const volume=Math.min(capacidade,vazao*tempo);
  const cheio=volume>=capacidade;
  return {qSI,qHora:vazao*0.06,area,velocidade:qSI/area, vazaoMassica:rho*qSI, tempoEnchimento,volume,fracao:volume/capacidade,cheio, vazaoAtual:cheio?0:vazao};
}
