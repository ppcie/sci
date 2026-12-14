// Contrato v1: somente dados preliminares, sem dimensionar bomba ou tubulações.
import regras from '../../data/normativas/para/criterios.piloto.json' with {type:'json'};
export const CHAVE_HIDRAULICA='edriobranco.sci.hidrantes.contexto.v1';
const positivo=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
const naoNegativo=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
const texto=s=>typeof s==='string'&&s.trim().length>0;
// Acesso direto: parâmetros fechados das tabelas A1/A2; não equivale a enquadramento.
const avisoDireto='Enquadramento normativo não realizado. Confirmar exigência, tipo adotado, área, condições especiais e RTI com o responsável técnico.';
const notaDireto='Sem reduções por chuveiros. Vazão de dois jatos é cenário de referência; confirmar a demanda efetiva.';
export function criarContextoDireto(areaM2,opcao){
 if(!positivo(areaM2)||areaM2>regras.areaMaxPiloto||!['1','2','3','4','4-especial','5'].includes(opcao))throw Error('Informe uma área maior que zero e até 20.000 m² e uma opção de sistema válida.');
 const i=regras.faixasAreaMax.findIndex(a=>areaM2<=a),especial=opcao==='4-especial'||opcao==='5',tipo=opcao==='4-especial'?4:Number(opcao);
 if(i<0||(especial&&regras.colunaEspecialA2.tipos[i]!==tipo))throw Error('A coluna especial I-3/J-4 prevê tipo 4 até 5.000 m² e tipo 5 acima de 5.000 m², neste recorte.');
 return {schema:1,uf:'PA',estado:'preliminar',origem:'direto',opcaoDireta:opcao,versaoMotor:regras.versao,criadoEm:Date.now(),atividade:'Dimensionamento direto — enquadramento não realizado',cnae:'',divisao:null,metodo:null,ciMJm2:null,risco:null,tabela:null,areaM2,alturaM:null,pavimentos:null,populacao:null,tipo,rtiM3:especial?regras.colunaEspecialA2.rtiM3[i]:regras.rtiPorTipo[tipo][i],configuracoes:regras.configuracoes[tipo].map(c=>({...c,vazaoDoisJatosLmin:tipo===5?null:2*c.vazaoLmin})),pendencias:[avisoDireto],observacao:notaDireto};
}
function validarDireto(x){
 try{const ref=criarContextoDireto(x.areaM2,x.opcaoDireta);if(!Number.isFinite(x.criadoEm))return false;
 const iguais=(a,b)=>{if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const ks=Object.keys(b);return Object.keys(a).length===ks.length&&ks.every(k=>Object.hasOwn(a,k)&&iguais(a[k],b[k]));};
 return iguais(x,{...ref,criadoEm:x.criadoEm});}catch{return false;}
}
// Schema 1 guarda apenas o resultado do enquadramento, não todos os dados de origem.
// Conferir coerência com as tabelas vigentes, sem presumir autenticação do projeto
// ou reconstruir confirmações de campo que não foram persistidas (p. ex. área comum).
function validarParametrosEnquadrados(x){
 const {areaM2:a,alturaM:h,pavimentos:n,populacao:p,ciMJm2:q,tipo}=x;
 const faixa=(v,limites)=>{const i=limites.findIndex(m=>v<=m);return i<0?limites.length:i;};
 const i=faixa(a,regras.faixasAreaMax);
 if(a>regras.areaMaxPiloto||i>=regras.faixasAreaMax.length||(n===1?h!==0:h<=0))return false;
 if(!['direto','secundario_direto','similaridade','historico'].includes(x.metodo))return false;
 if(regras.matrizRisco[faixa(p,regras.faixasPopMax)][faixa(q,regras.faixasCiMax)]!==x.risco)return false;
 const ds=x.divisao.split('/');
 if(ds.length>1&&(x.metodo!=='direto'||!Object.values(regras.equivalenciasREN09??{}).some(e=>e.divisao===x.divisao&&e.ciMJm2===q)))return false;
 if(['similaridade','historico'].includes(x.metodo)&&!['C-1','C-2','I-1','I-2','I-3'].includes(x.divisao))return false;
 const col=n===1?0:h<=6?1:h<=12?2:h<=30?3:4;
 if(a<=regras.limitesTabela4.area&&h<=regras.limitesTabela4.altura)return false;
 for(const d of ds){
  if(!Object.hasOwn(regras.divisoes,d)||Object.hasOwn(regras.analisesEspecificas??{},d))return false;
  if((['C-1','I-1'].includes(d)&&q>300)||(d==='C-2'&&q<=300)||(d==='I-2'&&(q<=300||q>1200))||(d==='I-3'&&q<=1200))return false;
  const grupo=d[0],especifica=regras.tabelaPorDivisao?.[d],tabela=especifica??`4${grupo}`;
  if(x.tabela!==tabela)return false;
  const status=regras.tabelasPorGrupo[especifica?d:grupo]?.hidrantes?.[col];
  if(status!=='E'&&!(grupo==='A'&&status==='N3'&&a>1200))return false;
  if(grupo==='A'&&a<=regras.limitesTabela4A.area&&h<=regras.limitesTabela4A.altura)return false;
  const especial=regras.colunaEspecialA2.divisoes.includes(d),porCarga=regras.tiposPorCarga[d];
  const tipos=especial?[regras.colunaEspecialA2.tipos[i]]:d==='C-2'?[q<=regras.limiteTipo3C2?3:4]:porCarga?(q<=porCarga.limiteMJm2?porCarga.ate:porCarga.acima):regras.tiposPorDivisao[d];
  if(!tipos?.includes(tipo)||x.rtiM3!==(especial?regras.colunaEspecialA2.rtiM3[i]:regras.rtiPorTipo[tipo]?.[i]))return false;
 }
 const esperadas=regras.configuracoes[tipo];
 if(!esperadas||x.configuracoes.length!==esperadas.length)return false;
 return esperadas.every((ref,i)=>{
  const c=x.configuracoes[i];
  return ['dn','mangueiraM','vazaoLmin','pressaoMca'].every(k=>c[k]===ref[k])
   &&c.vazaoDoisJatosLmin===(tipo===5?null:2*ref.vazaoLmin)
   &&(tipo===5?c.expedicoes===ref.expedicoes:c.expedicoes===undefined||c.expedicoes==='simples');
 });
}
export function validarContextoHidraulico(x){
 if(x?.origem==='direto')return validarDireto(x);
 if(x?.origem!==undefined)return false;
 if(!x||x.schema!==1||x.uf!=='PA'||x.estado!=='preliminar'||!texto(x.versaoMotor)||!texto(x.atividade)||typeof x.cnae!=='string'||!texto(x.divisao)||!texto(x.tabela)||!texto(x.metodo)||!naoNegativo(x.ciMJm2)||!['baixo','medio','alto'].includes(x.risco)||!positivo(x.areaM2)||!naoNegativo(x.alturaM)||!Number.isInteger(x.pavimentos)||x.pavimentos<1||!Number.isInteger(x.populacao)||x.populacao<1||![1,2,3,4,5].includes(x.tipo)||!positivo(x.rtiM3)||!Array.isArray(x.configuracoes)||!x.configuracoes.length||!Array.isArray(x.pendencias)||!x.pendencias.every(t=>typeof t==='string')||!texto(x.observacao)||!Number.isFinite(x.criadoEm))return false;
 return x.configuracoes.every(c=>c&&positivo(c.dn)&&positivo(c.mangueiraM)&&positivo(c.vazaoLmin)&&positivo(c.pressaoMca))&&validarParametrosEnquadrados(x);
}
export function criarContextoHidraulico(r,tipo,meta){
 if(r?.estado!=='preliminar'||!r.hidrantes||!['exigido_base','selecao_tecnica_pendente'].includes(r.hidrantes.estado))throw Error('Enquadramento não habilitado para dimensionamento.');
 const a=r.hidrantes.alternativas.find(a=>a.tipo===tipo);if(!a)throw Error('Sistema não consta nas alternativas.');
 const x={schema:1,uf:'PA',estado:'preliminar',versaoMotor:r.versao,criadoEm:Date.now(),atividade:meta.atividade,cnae:meta.cnae,divisao:r.ocupacao.divisao,metodo:r.ocupacao.metodo,ciMJm2:r.ocupacao.ciAdotada,risco:r.risco,tabela:r.tabela,areaM2:r.areaM2,alturaM:r.alturaM,pavimentos:meta.pavimentos,populacao:r.populacao,tipo:a.tipo,rtiM3:a.rtiM3,configuracoes:a.configuracoes.map(c=>({...c})),pendencias:[...r.medidas.pendentesDeConferencia],observacao:r.hidrantes.observacao};
 if(!validarContextoHidraulico(x))throw Error('Contexto hidráulico inválido.');return x;
}
export function lerContextoHidraulico(raw){try{const x=JSON.parse(raw??'null');return validarContextoHidraulico(x)?x:null;}catch{return null;}}
