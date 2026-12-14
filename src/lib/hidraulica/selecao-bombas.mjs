export function alturaNaVazao(bomba,q) {
  if (!Number.isFinite(q)||q<=0) return null;
  const p=bomba.curvaHQ;
  for(let i=0;i<p.length;i++) {
    const a=p[i];
    if(Math.abs(q-a.qM3h)<=1e-9)return a.hMca;
    const b=p[i+1];
    if(b&&q<a.qM3h&&q>b.qM3h) {
      if([...bomba.alturasSobrecargaMca,...bomba.alturasSemDadosMca].some(h=>h>a.hMca&&h<b.hMca))return null;
      return a.hMca+(a.qM3h-q)/(a.qM3h-b.qM3h)*(b.hMca-a.hMca);
    }
  }
  return null;
}
export function selecionar(configuracoes,qLmin,hRequerida){
  if(!Number.isFinite(qLmin)||qLmin<=0||!Number.isFinite(hRequerida)||hRequerida<=0)throw new RangeError('Informe vazão e altura positivas.');
  const q=qLmin*0.06;
  const resultados=configuracoes.map(b=>{
    const hBruta=alturaNaVazao(b,q);
    // Neutraliza somente erro de ponto flutuante na igualdade hidráulica.
    const h=hBruta!==null&&Math.abs(hBruta-hRequerida)<=1e-9?hRequerida:hBruta;
    const status=h===null?'fora-da-faixa':h>=hRequerida?'candidata':'altura-insuficiente';
    return {...b,hNaVazaoMca:h,status,folgaMca:h===null?null:h-hRequerida,verificacaoCompleta:false};
  });
  const candidatas=resultados.filter(b=>b.status==='candidata').sort((a,b)=>a.potenciaCv-b.potenciaCv||a.folgaMca-b.folgaMca||a.id.localeCompare(b.id));
  // A ordenação econômica global já foi aplicada. Manter só a primeira de cada fabricante.
  const vistos=new Set();
  const opcoesEconomicas=candidatas.filter(b=>{const chave=nomeFabricante(b).trim().toLowerCase();if(vistos.has(chave))return false;vistos.add(chave);return true;});
  return {qM3h:q,hRequerida,resultados,candidatas,opcoesEconomicas,recomendada:opcoesEconomicas[0]??null,candidata:opcoesEconomicas[0]??null};
}

/** A escolha fica restrita às opções econômicas de cada fabricante. */
export function adotarCandidata(r,id){return {...r,candidata:r.opcoesEconomicas.find(b=>b.id===id)??r.recomendada};}
export function nomeFabricante(b){return b.fabricante??'Schneider';}
export function rotulosRotores(b){return b.rotoresMm?.length?b.rotoresMm.map(x=>String(x)).join(' + ')+' mm':b.rotorMm===null?'Não cadastrado':b.rotorMm+' mm';}

/** Retém seleção explícita se ainda atende; não altera a recomendação econômica. */
export function adotarCandidataPreservada(r,id){return {...r,candidata:r.candidatas.find(b=>b.id===id)??r.recomendada};}
export function opcoesParaEscolha(r){return r.candidata&&!r.opcoesEconomicas.some(b=>b.id===r.candidata.id)?[...r.opcoesEconomicas,r.candidata]:r.opcoesEconomicas;}

/** Altura de fechamento utilizável apenas como referência preliminar.
 * Se o catálogo/banco mostra vazão positiva nessa altura ou acima,
 * não usar o número em jockey ou automação até esclarecimento. */
export function referenciaShutoff(b){
 if(!b||!Number.isFinite(b.pressaoSemVazaoMca)||b.pressaoSemVazaoMca<=0||!Array.isArray(b.curvaHQ)||!b.curvaHQ.length)return null;
 return b.curvaHQ.some(p=>p.qM3h>0&&p.hMca>=b.pressaoSemVazaoMca)?null:b.pressaoSemVazaoMca;
}
