// Pontos H (mca), Q (m³/h), tabela Schneider 2025 p. 61, sucção 0 mca.
// Interpolação linear aproximada entre pontos válidos e shut-off explícito.
export function vazaoJockeyLmin(bomba, h){
 if(!Number.isFinite(h)||!bomba||!Array.isArray(bomba.pontos))return null;
 const pts=bomba.somentePontosTabulados===true?bomba.pontos:[...bomba.pontos,[bomba.shutoffMca,0]];
 if(!pts.length||h<pts[0][0]||h>pts.at(-1)[0]||(bomba.faixaProibidaMca??[]).includes(h))return null;
 for(let i=0;i<pts.length;i++){
  const [hi,qi]=pts[i];if(h===hi)return qi/0.06;
  if(i>0&&h<hi){const [ha,qa]=pts[i-1];if((bomba.faixaProibidaMca??[]).some(v=>v>=ha&&v<=hi))return null;return (qa+(qi-qa)*(h-ha)/(hi-ha))/0.06;}
 }
 return null;
}
export function selecionarJockeyBT4(bombas, referencia){
 if(!Number.isFinite(referencia)||referencia<=0)return {estado:'pendente',candidata:null};
 // Banda de triagem ilustrativa; não define pressostatos nem certifica vazão efetiva.
 const inferior=referencia-10;
 const candidatos=[];
 for(const bomba of bombas){
  if(bomba.shutoffMca<=referencia||(bomba.faixaProibidaMca??[]).some(h=>h>=inferior&&h<=referencia))continue;
  const qReferenciaLmin=vazaoJockeyLmin(bomba,referencia),qInferiorLmin=vazaoJockeyLmin(bomba,inferior);
  if(qReferenciaLmin===null||qInferiorLmin===null||qReferenciaLmin<=0||qInferiorLmin>20+1e-9||qReferenciaLmin>20+1e-9||bomba.pontos.some(([h,q])=>h>inferior&&h<referencia&&q/0.06>20+1e-9))continue;
  candidatos.push({bomba,qReferenciaLmin,qInferiorLmin});
 }
 candidatos.sort((a,b)=>a.bomba.potenciaCv-b.bomba.potenciaCv||a.bomba.shutoffMca-b.bomba.shutoffMca||a.bomba.modelo.localeCompare(b.bomba.modelo));
 return {estado:candidatos.length?'preliminar':'sem-candidata',candidata:candidatos[0]??null};
}

// Sugestões econômicas por fabricante; escolha anterior só se ainda compatível.
export function idJockey(b){return b.id??'schneider-'+b.modelo;}
export function selecionarJockey(bombas,referencia,id=null){
 const grupos=new Map();
 for(const b of bombas){const f=b.fabricante??'Schneider';if(!grupos.has(f))grupos.set(f,[]);grupos.get(f).push(b);}
 const opcoes=[...grupos.values()].map(g=>selecionarJockeyBT4(g,referencia).candidata).filter(Boolean).sort((a,b)=>a.bomba.potenciaCv-b.bomba.potenciaCv||a.bomba.shutoffMca-b.bomba.shutoffMca||idJockey(a.bomba).localeCompare(idJockey(b.bomba)));
 const candidata=opcoes.find(c=>idJockey(c.bomba)===id)??opcoes[0]??null;
 return {estado:!Number.isFinite(referencia)||referencia<=0?'pendente':candidata?'preliminar':'sem-candidata',opcoes,candidata};
}
