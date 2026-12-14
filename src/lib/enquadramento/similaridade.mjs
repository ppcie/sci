// Sugestões cadastrais não são enquadramentos. A decisão continua no motor normativo.
import {codigo,combina,criarCatalogo} from './catalogo.mjs';
export function criarSimilaridade(atividades,base,motor){
 const catalogo=criarCatalogo(atividades,base), byId=new Map(atividades.map(a=>[a.id,a]));
 const oficiais=new Map(base.subclasses.map(a=>[a.cnae,a]));
 const elegivel=a=>!!a&&!a.requerRevisao&&!a.armazenamento&&typeof a.ciMJm2==='number'&&Number.isFinite(a.ciMJm2)&&a.ciMJm2>=0&&['C-1','C-2','I-1','I-2','I-3'].includes(a.divisao)&& (a.divisao.endsWith('-1')?a.ciMJm2<=300:a.divisao==='I-2'?a.ciMJm2>300&&a.ciMJm2<=1200:a.divisao==='I-3'?a.ciMJm2>1200:a.ciMJm2>300);
 const listaSec=s=>[...new Set((Array.isArray(s)?s:[]).map(codigo).filter(Boolean))];
 function sugerir(cnae,secundarios=[],termo=''){
  const alvo=catalogo.consultar(cnae);if(!alvo||alvo.diretos.length)return [];
  const sec=listaSec(secundarios);const mapa=new Map();
  const incluir=(a,origem,prioridade,historico)=>{if(!a)return;const anterior=mapa.get(a.id);if(anterior){if(!anterior.origens.includes(origem))anterior.origens.push(origem);return;}mapa.set(a.id,{atividade:a,origem,origens:[origem],prioridade,elegivel:elegivel(a),...(historico?{historico}:{} )});};
  for(const h of alvo.anteriores)for(const a of h.registros)incluir(a,'historico',1,h);
  for(const a of atividades)if(sec.includes(codigo(a.cnae)))incluir(a,'secundario',2);
  for(const a of atividades){const o=oficiais.get(codigo(a.cnae));if(o&&o.classe===alvo.classe)incluir(a,'mesma_classe',3);}
  // Grupo econômico e busca textual são pistas de menor confiança, nunca equivalência.
  for(const a of atividades){const o=oficiais.get(codigo(a.cnae));if(o&&o.grupo===alvo.grupo)incluir(a,'mesmo_grupo',4);if(String(termo).trim()&&combina(termo,a.atividade,a.cnae))incluir(a,'busca_manual',5);}
  return [...mapa.values()].sort((a,b)=>a.prioridade-b.prioridade||Number(b.elegivel)-Number(a.elegivel)||a.atividade.atividade.localeCompare(b.atividade.atividade,'pt-BR')||a.atividade.id.localeCompare(b.atividade.id));
 }
 function avaliar(entrada,pedido){
  const alvo=catalogo.consultar(pedido?.cnae);const pend=motivo=>({estado:'pendente',motivo,areaM2:entrada.areaM2,alturaM:entrada.alturaM,populacao:entrada.populacao,fontes:['IT 02 Parte IV, item 5.3 (similaridade); REN-01 a REN-07 — critérios internos do portal.']});
  if(!alvo||alvo.diretos.length)return pend('Selecione um CNAE IBGE sem correspondência direta na IT.');
  if(!entrada.usoConfirmado)return pend('Confirme o uso efetivo da edificação.');
  if(pedido.pendente)return pend('Carga de incêndio não determinada. Consulte o item 5.3 da IT 02 Parte IV ou metodologia específica aplicável. Ausência de código não implica dispensa.');
  const cs=pedido.candidatos; if(!Array.isArray(cs)||!cs.length)return pend('Selecione pelo menos uma referência normativa tecnicamente compatível.');
  const permitidos=new Map(sugerir(alvo.cnae,pedido.secundarios,pedido.termo).map(c=>[c.atividade.id,c]));
  for(const c of cs){const p=permitidos.get(c.id);if(!p||!p.elegivel||!byId.has(c.id)||!p.origens.includes(c.origem)||c.compatibilidadeConfirmada!==true||typeof c.justificativa!=='string'||!c.justificativa.trim())return pend('Candidato não elegível ou sem justificativa individual. Confira a origem e a compatibilidade.');}
  const historico=cs.some(c=>c.origem==='historico');
  return motor.enquadrar({...entrada,metodo:historico?'historico':'similaridade',referencia:pedido.referencia,cnaesSecundarios:listaSec(pedido.secundarios),candidatos:cs,fonteCorrespondencia:historico?'IBGE/CONCLA, CNAE 2.3 ↔ 2.2, publicação 2020, Parte 4; correspondência cadastral conferida pelo usuário.':undefined});
 }
 function inventario(){return catalogo.diagnostico().semCorrespondenciaDireta.map(cnae=>{const a=catalogo.consultar(cnae);const cs=sugerir(cnae);return {cnae,descricao:a.descricao,estado:'a_validar',ciAdotada:null,candidatos:cs.map(c=>({id:c.atividade.id,cnae:c.atividade.cnae,divisao:c.atividade.divisao,ciMJm2:c.atividade.ciMJm2,origens:c.origens,elegivel:c.elegivel,fonte:c.atividade.fonte,...(c.historico?{parcial22:c.historico.parcial22??false,parcial23:c.historico.parcial23??false}: {})}))};});}
 return {sugerir,avaliar,inventario};
}
