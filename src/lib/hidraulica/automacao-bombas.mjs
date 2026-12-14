// Simulação de lógica de comando, não modelo hidráulico ou regulagem de campo.
// C.1.15.1: shut-off de referência e ~10 mca entre partidas.
// A histerese de 10 mca da jockey é hipótese didática (não exigência da IT).
export function referenciasAutomacao(shutoffMca) {
  if (!Number.isFinite(shutoffMca) || shutoffMca <= 20) return null;
  return {desligaJockey: shutoffMca, ligaJockey: shutoffMca - 10,
    ligaPrincipal: shutoffMca - 20, escalaMax: Math.ceil(shutoffMca / 20) * 20};
}
export function iniciarAutomacao(ref) {
  return {pressao: ref.desligaJockey, jockey: false, principal: false, aviso: ''};
}
export function simularAutomacao(ref, anterior, evento) {
  if (evento.tipo === 'parar-principal') {
    if (!anterior.principal) return {...anterior, aviso: 'A bomba principal já está desligada.'};
    if (anterior.pressao <= ref.ligaPrincipal) return {...anterior, aviso: 'A pressão permanece na faixa de partida automática. No cenário simulado, a demanda de partida persiste; recomponha a pressão antes de demonstrar a parada.'};
    return {...anterior, principal: false, aviso: 'Desligamento manual simulado no painel da principal.'};
  }
  if (evento.tipo !== 'pressao' || !Number.isFinite(evento.valor)) return anterior;
  const pressao = Math.max(0, Math.min(ref.escalaMax, evento.valor));
  const jockey = pressao <= ref.ligaJockey ? true : pressao >= ref.desligaJockey ? false : anterior.jockey;
  const principal = anterior.principal || pressao <= ref.ligaPrincipal;
  return {pressao, jockey, principal, aviso: principal && !anterior.principal ? 'Partida automática da principal: o comando permanece retido até a parada manual.' : ''};
}
