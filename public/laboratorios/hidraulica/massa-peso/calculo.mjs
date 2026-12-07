export function massaPeso(capacidadeL, percentual, gravidade, rho = 1000) {
  if (![capacidadeL, percentual, gravidade, rho].every(Number.isFinite) || capacidadeL < 0 || percentual < 0 || percentual > 100 || gravidade < 0 || rho <= 0) throw new RangeError('Parâmetros fora do domínio do modelo.');
  const volumeL = capacidadeL * percentual / 100;
  const volumeM3 = volumeL / 1000;
  const massaKg = rho * volumeM3;
  const pesoN = massaKg * gravidade;
  if (![volumeL, volumeM3, massaKg, pesoN].every(Number.isFinite)) throw new RangeError('Resultado fora do intervalo numérico.');
  return { volumeL, volumeM3, massaKg, pesoN, pesoKN: pesoN / 1000 };
}
