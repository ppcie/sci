/** Consulta de referência gráfica, não certificação da bomba BPI. */
export function consultarNpsh(folha,id,qM3h){
 if(!folha.ids.includes(id)||!Number.isFinite(qM3h))return null;
 const p=folha.pontos;
 for(let i=0;i<p.length;i++){
  const [q,n]=p[i];if(qM3h===q)return n;
  const b=p[i+1];if(b&&qM3h>q&&qM3h<b[0])return n+(qM3h-q)*(b[1]-n)/(b[0]-q);
 }
 return null;
}
export function avaliarNpshReferencia(folha,id,sim){
 const q=sim.qVerificacao*.06;
 const requerido=consultarNpsh(folha,id,q);
 if(requerido===null)return null;
 const folga=sim.npshd-requerido,adicional=sim.margem??0;
 const hsLimite=sim.hs+folga-adicional;
 const atende=sim.geometria!=='excedida'&&(sim.margem===null?sim.npshd>=requerido:sim.margemInclusiva===true?sim.npshd+1e-9>=requerido+adicional:sim.npshd>requerido+adicional+1e-9);
 return {q,requerido,folga,adicional,hsLimite,atende,verificacaoCompleta:false};
}

/** Associação exata pelo ID de configuração; não usa curva de outro rotor. */
export function localizarFolhaNpsh(folhas,id){return folhas.find(f=>f.ids.includes(id))??null;}
