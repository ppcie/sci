// v0.14.1 — camada de composição. O motor de ocupação única permanece intacto.
export const fontesMultiplas = [
  'Decreto 2.247/2022, art. 3º, XXXI–XXXIV; art. 7º, §§ 1º–5º.',
  'IT 03 Parte II, itens 5.8.5, 5.10.3 e 5.12.3: sistemas distintos e dimensionamento hidráulico.',
];
export function enquadrarMultiplas(motor, entrada, principalArea, adicionais, areasConfirmadas, modo = 'subsidiarias') {
  const total=entrada.areaM2;
  const linhas=[{atividadeId:entrada.atividadeId,areaM2:principalArea,relacao:'principal',usoConfirmado:entrada.usoConfirmado},...(Array.isArray(adicionais)?adicionais:[])];
  const conservador=modo==='conservador';
  if(conservador)for(let i=0;i<linhas.length;i++)linhas[i]=linhas[i]?{...linhas[i],areaM2:NaN,relacao:i===0?'principal':'a_confirmar'}:linhas[i];
  const base={estado:'pendente',classificacao:'a_confirmar',areaM2:total,areaSubsidiariaM2:null,limiteSubsidiarioM2:null,linhas:[],origensMedidas:{},hidraulica:null,saidas:null,medidas:{exigidasNoRecorte:[],pendentesDeConferencia:[]},fontes:fontesMultiplas};
  const parar=motivo=>({...base,motivo});
  if(!Array.isArray(adicionais)||!adicionais.length) return parar('Cadastre ao menos uma ocupação adicional.');
  if(!Number.isFinite(total)||total<=0)return parar('Informe a área total positiva.');
  if(!conservador && linhas.some(x=>!x||!Number.isFinite(x.areaM2)||x.areaM2<=0)) return parar('Informe áreas positivas para todas as ocupações.');
  if(linhas.some(x=>!x?.atividadeId||x.usoConfirmado!==true)||new Set(linhas.map(x=>x.atividadeId)).size!==linhas.length) return parar('Confirme todas as atividades e não repita o mesmo registro.');
  let apoio=false;
  if(!conservador){
    const cent=x=>Math.round(x*100);
    if([total,...linhas.map(x=>x.areaM2)].some(x=>Math.abs(x*100-cent(x))>1e-7))return parar('Informe áreas com no máximo duas casas decimais.');
    if(!areasConfirmadas||linhas.reduce((s,x)=>s+cent(x.areaM2),0)!==cent(total)) return parar('A soma das áreas individuais deve ser igual à área total, incluindo áreas comuns sem dupla contagem. Confirme a distribuição.');
    if(adicionais.some(x=>!['apoio','independente'].includes(x.relacao)))return parar('Confirme a relação de cada atividade com a predominante.');
    const soma=adicionais.filter(x=>x.relacao==='apoio').reduce((s,x)=>s+cent(x.areaM2),0);
    const limite=Math.min(cent(total)/10,93000);
    base.areaSubsidiariaM2=soma/100;base.limiteSubsidiarioM2=limite/100;
    apoio=adicionais.every(x=>x.relacao==='apoio')&&soma<=limite;
  }
  const cond=entrada.condicoes;
  if(!cond||['ocupacaoMista','subsolo','riscoEspecifico','areaRiscoExterna','isolamentoBlocos','reducaoPorChuveiros','outraExcecao'].some(k=>cond[k]!==false))return parar('Condições especiais ou ocupações não cadastradas exigem análise complementar.');
  if(!['direto','secundario_direto'].includes(entrada.metodo))return parar('Neste recorte, ocupações múltiplas exigem identificação direta na IT; similaridade conjunta ainda requer análise específica.');
  const entradas=[entrada,...adicionais.map(x=>({...entrada,metodo:'direto',atividadeId:x.atividadeId,usoConfirmado:x.usoConfirmado,cnaesSecundarios:[],blocoUnico:x.blocoUnico,areaComumCobertaM2:x.areaComumCobertaM2,leitos:x.leitos,alturaArmazenamentoM:x.alturaArmazenamentoM,armazenamentoConfirmado:x.armazenamentoConfirmado}))];
  // A área, altura e população totais são usadas em cada consulta; população total é triagem conservadora.
  base.linhas=linhas.map((x,i)=>({...x,resultado:motor.enquadrar(entradas[i])}));
  const divisoes=base.linhas.map(x=>x.resultado.ocupacao?.divisao??x.resultado.atividadeIndicativa?.divisao);
  
  base.classificacao=apoio?'predominante_com_subsidiarias':divisoes.every(Boolean)?new Set(divisoes).size>1?'mista':'multiplas_mesma_divisao':'a_confirmar';
  const aplicadas=apoio?base.linhas.slice(0,1):base.linhas;
  const exigidas=new Set(),pendencias=new Set();
  for(const l of aplicadas){const r=l.resultado;if(r.estado==='preliminar'){r.medidas.exigidasNoRecorte.forEach(m=>{exigidas.add(m);(base.origensMedidas[m]??=[]).push({atividadeId:l.atividadeId,divisao:r.ocupacao.divisao,tabela:r.tabela});});r.medidas.pendentesDeConferencia.forEach(m=>pendencias.add(`${r.ocupacao.divisao}: ${m}`));}else pendencias.add(`${r.ocupacao?.divisao??r.atividadeIndicativa?.divisao??l.atividadeId}: ${r.motivo}`);}
  base.medidas={exigidasNoRecorte:[...exigidas],pendentesDeConferencia:[...pendencias]};
  // Não declarar dispensa global enquanto existir qualquer ocupação com regra não resolvida.
  if(base.linhas.some(l=>l.resultado.estado!=='preliminar'))return {...base,motivo:'Há ocupações com análise específica pendente. Medidas listadas são parciais; não constituem dispensa das demais.'};
  base.hidraulica=consolidarHidraulica(aplicadas);
  base.saidas=referenciaSaidas(aplicadas);
  return {...base,estado:'preliminar',motivo:'REN-08: exigências por medida, com área e altura totais; população total usada conservadoramente na triagem. Notas e dimensionamento específico a conferir.'};
}
// Combina somente parâmetros de alternativas efetivamente escolhidas, sem calcular bomba.
export function envelopeHidraulico(escolhas) {
  if(!Array.isArray(escolhas)||!escolhas.length)return null;
  if(escolhas.some(x=>!x||!Number.isFinite(x.rtiM3)||x.rtiM3<0||!Number.isFinite(x.pressaoMca)||x.pressaoMca<=0))return null;
  return {rtiM3:Math.max(...escolhas.map(x=>x.rtiM3)),pressaoTerminalMaxMca:Math.max(...escolhas.map(x=>x.pressaoMca)),vazaoCenarioLmin:escolhas.every(x=>Number.isFinite(x.vazaoDoisJatosLmin)&&x.vazaoDoisJatosLmin>0)?Math.max(...escolhas.map(x=>x.vazaoDoisJatosLmin)):null};
}

// REN-08: maior CI como referência, sem descartar parâmetros mais rigorosos de outra ocupação.
export function consolidarHidraulica(linhas){
  if(linhas.some(l=>l.resultado.estado!=='preliminar'))return null;
  const exigidas=linhas.filter(l=>l.resultado.hidrantes.estado!=='nao_exigido_na_tabela_geral');
  if(!exigidas.length)return {estado:'nao_exigido',referencia:null,alternativas:[],pressaoTerminalMaxMca:null,outras:[],motivo:'Não exigido nas tabelas consultadas, no recorte.'};
  const dados=exigidas.map(l=>{const r=l.resultado,a=r.hidrantes.alternativas;return {atividadeId:l.atividadeId,divisao:r.ocupacao.divisao,ciMJm2:r.ocupacao.ciAdotada,alternativas:a,tiposMax:Math.max(...a.map(x=>x.tipo)),rtiMax:Math.max(...a.map(x=>x.rtiM3)),vazaoMax:Math.max(...a.flatMap(x=>x.configuracoes.map(c=>c.vazaoLmin)))};});
  const maiorCI=[...dados].sort((a,b)=>b.ciMJm2-a.ciMJm2||b.tiposMax-a.tiposMax||b.rtiMax-a.rtiMax||b.vazaoMax-a.vazaoMax||a.atividadeId.localeCompare(b.atividadeId))[0];
  // Se maior carga não dominar os critérios de tipo, reserva e vazão de outra atividade,
  // só propõe outra referência se esta dominar todos; nunca reduz a proteção por causa da CI.
  const domina=d=>dados.every(x=>d.tiposMax>=x.tiposMax&&d.rtiMax>=x.rtiMax&&d.vazaoMax>=x.vazaoMax);
  const ref=domina(maiorCI)?maiorCI:[...dados].sort((a,b)=>b.ciMJm2-a.ciMJm2).find(domina);
  const pressao=Math.max(...dados.flatMap(x=>x.alternativas.flatMap(a=>a.configuracoes.map(c=>c.pressaoMca))));
  return {estado:ref?'referencia':'a_confirmar',referencia:ref??maiorCI,alternativas:ref?.alternativas??[],pressaoTerminalMaxMca:pressao,outras:dados,motivo:!ref?'Parâmetros conflitantes: conferir os sistemas individualmente.':ref!==maiorCI?'Outra ocupação apresenta exigência hidráulica superior à de maior CI.':'Referência pela maior carga de incêndio entre as ocupações com proteção exigida; pressão e demais condições dos sistemas permanecem em conferência.'};
}
// Referência qualitativa de abandono apenas no caso C/J, sem assumir lotação, larguras ou caminhamentos.
export function referenciaSaidas(linhas){
  const divisoes=[...new Set(linhas.map(l=>l.resultado.ocupacao?.divisao).filter(Boolean))];
  if(divisoes.includes('C-2')&&divisoes.includes('J-4')&&divisoes.every(d=>d==='C-2'||d==='J-4'))return {referencia:'C-2',motivo:'Referência conservadora para presença de público (C-2/J-4); conferir também perfil de risco à vida, população atendida, caminhamentos e rotas do depósito.'};
  return {referencia:null,motivo:'Verificar o perfil de risco à vida, a população atendida e os critérios de abandono de todas as ocupações; não selecionar somente pela carga de incêndio.'};
}
