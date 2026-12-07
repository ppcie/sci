export const FLUIDOS = {
  agua: { nome: 'Água', rho: 1000, referencia: 'Água (referência)' },
  oleo: { nome: 'Óleo leve', rho: 850, referencia: 'Água' },
  glicerina: { nome: 'Glicerina', rho: 1260, referencia: 'Água' },
  alcool: { nome: 'Álcool etílico', rho: 790, referencia: 'Água' }
};

export function propriedades({ fluido = 'agua', volume = 1, g = 9.81 } = {}) {
  if (!Number.isFinite(volume) || volume < 0) throw new TypeError('volume inválido');
  if (!Number.isFinite(g) || g < 0) throw new TypeError('gravidade inválida');
  const item = FLUIDOS[fluido];
  if (!item) throw new TypeError('fluido inválido');
  const rho = item.rho;
  const massa = rho * volume;
  const peso = massa * g;
  const gamma = rho * g;
  const d = rho / FLUIDOS.agua.rho;
  return { ...item, volume, g, rho, massa, peso, gamma, d };
}
