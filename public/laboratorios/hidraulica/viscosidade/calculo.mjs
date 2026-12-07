// Propriedades aproximadas a 20 °C e 1 atm (White, seção 1.9).
export const fluidos = Object.freeze({
  agua: Object.freeze({ nome: 'Água', mu: 0.001, rho: 998 }),
  alcool: Object.freeze({ nome: 'Álcool etílico', mu: 0.0012, rho: 789 }),
  oleo: Object.freeze({ nome: 'Óleo SAE 30 (exemplo)', mu: 0.29, rho: 891 }),
  glicerina: Object.freeze({ nome: 'Glicerina', mu: 1.5, rho: 1260 })
});
export function cisalhamento({ fluido='agua', velocidade=0.2, espessuraMM=1, area=0.1 } = {}) {
  if (!Object.hasOwn(fluidos, fluido)) throw new TypeError('Fluido inválido.');
  if (!Number.isFinite(velocidade) || velocidade < 0 || !Number.isFinite(espessuraMM) || espessuraMM <= 0 || !Number.isFinite(area) || area <= 0) throw new TypeError('Parâmetros inválidos.');
  const { nome, mu, rho } = fluidos[fluido];
  const h = espessuraMM / 1000;
  const gradiente = velocidade/h;
  const tau = mu*gradiente;
  const forca = tau*area;
  const nu = mu/rho;
  if (![h, gradiente, tau, forca, nu].every(Number.isFinite) || h <= 0) throw new RangeError('Resultado fora do intervalo numérico.');
  return { nome, mu, rho, nu, h, velocidade, area, gradiente, tau, forca };
}
