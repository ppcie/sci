// IT 03 – Parte II, C.1.15 a C.1.15.2; critérios de projeto separados.
export function avaliarJockey({posicao,saidas=null,hidrantesAcima=null,elevado=null,shutoffMca=null}={}){
  const posValida=['superior','nivel','inferior'].includes(posicao);
  const quantidadeValida=Number.isInteger(saidas)&&saidas>0;
  const pratica=!posValida?'pendente':posicao==='inferior'?'adotar':posicao==='superior'?'dispensar':hidrantesAcima===true?'adotar':hidrantesAcima===false?'dispensar':'pendente';
  // A confirmação de reservatório elevado não é inferida de sucção afogada.
  const dispensaElevado=posicao==='superior'&&elevado===true;
  const normativa=!posValida?'pendente':dispensaElevado?'dispensada-elevado':!quantidadeValida?'pendente':saidas<=6?'nao-exigida-pelo-item':posicao==='superior'&&elevado!==false?'pendente':'exigida';
  const estado=pratica==='adotar'||normativa==='exigida'?'adotar':pratica==='pendente'||normativa==='pendente'?'pendente':'nao-indicada';
  const referencia=estado==='adotar'&&Number.isFinite(shutoffMca)&&shutoffMca>0?shutoffMca:null;
  return {pratica,normativa,estado,vazaoMaxLmin:estado==='adotar'?20:null,pressaoReferenciaMca:referencia,diferencialRecomendadoMca:estado==='adotar'?10:null};
}

// Opções de implantação da interface; nível do piso possui duas variantes.
export function interpretarOpcaoJockey(opcao){
  switch(opcao){
    case 'elevado':return {posicao:'superior',hidrantesAcima:null};
    case 'nivel-sem':return {posicao:'nivel',hidrantesAcima:false};
    case 'nivel-com':return {posicao:'nivel',hidrantesAcima:true};
    case 'subterraneo':return {posicao:'inferior',hidrantesAcima:null};
    default:return null;
  }
}
export function opcaoJockey(posicao,hidrantesAcima=null){
  if(posicao==='superior')return 'elevado';
  if(posicao==='inferior')return 'subterraneo';
  if(posicao==='nivel')return hidrantesAcima===true?'nivel-com':hidrantesAcima===false?'nivel-sem':null;
  return null;
}
