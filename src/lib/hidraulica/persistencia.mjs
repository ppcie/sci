// Um rascunho por origem do navegador. Apenas entradas, nunca resultados calculados.
import {CHAVE_HIDRAULICA,lerContextoHidraulico,validarContextoHidraulico} from '../enquadramento/transicao-hidraulica.mjs';
import {CHAVE_RESERVATORIO,lerConfiguracaoReservatorio,criarConfiguracaoReservatorio} from './reservatorio.mjs';
import {CHAVE_GEOMETRIA,calcularDiametros} from './geometria.mjs';
import {lerTubulacoes,selecionarTubo} from './tubulacoes.mjs';
import {CHAVE_SUCCAO,CHAVE_RECALQUE,PECAS,MATERIAIS} from './perdas-succao.mjs';
import {CHAVE_ALTURA} from './altura-manometrica.mjs';
import {CHAVE_SIM_SUCCAO,lerAlturaSimulada} from './simulador-succao.mjs';
export const CHAVE_RASCUNHO='edriobranco.sci.hidrantes.rascunho.v1';
export const CHAVE_COMPLEMENTOS='edriobranco.sci.hidrantes.complementos.v1';
export const LIMITE_ARQUIVO=2_000_000;
const CHAVE_FALLBACK=CHAVE_RASCUNHO+'.sessao';
const CHAVES=[CHAVE_HIDRAULICA,CHAVE_RESERVATORIO,CHAVE_GEOMETRIA,CHAVE_SUCCAO,CHAVE_RECALQUE,CHAVE_ALTURA,CHAVE_SIM_SUCCAO,CHAVE_COMPLEMENTOS];
const posicoes=['superior','nivel','inferior'];
const parse=s=>{try{return JSON.parse(s??'null');}catch{return null;}};
const objeto=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const texto=(x,n=200)=>typeof x==='string'&&x.length<=n;
const numeroOuNulo=x=>x===null||typeof x==='number'&&Number.isFinite(x);
const op=(x)=>['','sim','nao'].includes(x);
const ler=(s,k)=>{try{return s?.getItem(k)??null;}catch{return null;}};
export function armazenamentoNavegador(nome){try{return window[nome];}catch{return null;}}
export function lerComplementos(raw,ctx){const a=parse(raw);if(!objeto(a)||a.contexto!==JSON.stringify(ctx)||!texto(a.saidas,80)||!op(a.hidrantes)||!op(a.elevado)||!(a.bomba===null||texto(a.bomba,150))||!(a.jockey===undefined||a.jockey===null||texto(a.jockey,150))||!posicoes.includes(a.posicao))return null;return a;}
function validarRegistro(k,raw,ctx){
 if(!texto(raw,LIMITE_ARQUIVO))return false;
 if(k===CHAVE_HIDRAULICA)return JSON.stringify(lerContextoHidraulico(raw))===JSON.stringify(ctx);
 const a=parse(raw);if(!objeto(a)||a.contexto!==JSON.stringify(ctx))return false;
 if(k===CHAVE_COMPLEMENTOS)return !!lerComplementos(raw,ctx);
 if(k===CHAVE_RESERVATORIO)return !!lerConfiguracaoReservatorio(raw,ctx);
 if(k===CHAVE_GEOMETRIA)return posicoes.includes(a.posicao)&&!!lerTubulacoes(raw,ctx,a.posicao);
 if(k===CHAVE_ALTURA)return posicoes.includes(a.posicao)&&texto(a.hg,80)&&(a.hg===''||Number.isFinite(Number(a.hg)));
 if(k===CHAVE_SIM_SUCCAO)return posicoes.includes(a.posicao)&&lerAlturaSimulada(raw,JSON.stringify(ctx),a.posicao)!==null;
 if(k===CHAVE_SUCCAO||k===CHAVE_RECALQUE){const s=parse(a.assinatura);return Array.isArray(s)&&s.length===4&&s.slice(0,3).every(n=>typeof n==='number'&&Number.isFinite(n)&&n>0)&&posicoes.includes(s[3])&&texto(a.lr,80)&&(a.lr===''||Number.isFinite(Number(a.lr)))&&typeof a.material==='string'&&(a.material===''||MATERIAIS.some(m=>m.id===a.material))&&Array.isArray(a.pecas)&&a.pecas.length<=200&&a.pecas.every(p=>objeto(p)&&PECAS.some(m=>m.id===p.id)&&numeroOuNulo(p.qtd)&&numeroOuNulo(p.le)&&texto(p.fonte,200));}
 return false;
}
export function criarArquivo(ctx){if(!validarContextoHidraulico(ctx))throw Error('Contexto inválido.');return {schema:1,atualizadoEm:Date.now(),dados:{[CHAVE_HIDRAULICA]:JSON.stringify(ctx)}};}
export function lerArquivo(raw){
 if(!texto(raw,LIMITE_ARQUIVO))throw Error('Arquivo ausente ou acima do limite de 2 MB.');
 const x=parse(raw);if(!objeto(x)||x.schema!==1||!Number.isFinite(x.atualizadoEm)||!objeto(x.dados))throw Error('Formato de dimensionamento não reconhecido.');
 const ctx=lerContextoHidraulico(x.dados[CHAVE_HIDRAULICA]);if(!ctx)throw Error('Enquadramento inválido ou incompatível.');
 for(const [k,v] of Object.entries(x.dados))if(!CHAVES.includes(k)||!validarRegistro(k,v,ctx))throw Error('Dados inválidos ou incompatíveis: '+k);
 return {schema:1,atualizadoEm:x.atualizadoEm,dados:{...x.dados}};
}
function sessaoLegada(sessao,ctx){const x=criarArquivo(ctx);for(const k of CHAVES){if(k===CHAVE_HIDRAULICA)continue;const v=ler(sessao,k);if(validarRegistro(k,v,ctx))x.dados[k]=v;}return x;}
const seguro=raw=>{try{return lerArquivo(raw);}catch{return null;}};
export function abrirPersistencia(local,sessao){
 let base=ler(local,CHAVE_RASCUNHO),salvo=seguro(base),sctx=lerContextoHidraulico(ler(sessao,CHAVE_HIDRAULICA));
 const lctx=salvo?lerContextoHidraulico(salvo.dados[CHAVE_HIDRAULICA]):null;
 const fallback=seguro(ler(sessao,CHAVE_FALLBACK));
 let atual=fallback&&(!salvo||fallback.atualizadoEm>salvo.atualizadoEm)&&(!sctx||sctx.criadoEm<=fallback.atualizadoEm)?fallback:sctx&&(!lctx||sctx.criadoEm>lctx.criadoEm)?sessaoLegada(sessao,sctx):salvo??(sctx?sessaoLegada(sessao,sctx):null);
 const invalidos=new Set();
 let sujo=!!atual&&atual!==salvo,estado=salvo&&atual===salvo?'local':atual?'pendente':'vazio';
 function limparSessao(){if(!sessao)return;try{for(const k of [...CHAVES,CHAVE_FALLBACK])sessao.removeItem(k);}catch{/* local já confirmado */}}
 function flush(){if(invalidos.size){estado='falha';return estado;}if(!atual)return estado;if(!sujo){if(estado==='local'){if(ler(local,CHAVE_RASCUNHO)!==base)estado='conflito';else limparSessao();}return estado;}
  const raw=JSON.stringify(atual);if(raw.length>LIMITE_ARQUIVO){estado='falha';return estado;}
  try{if(!local)throw Error('localStorage indisponível');if(local.getItem(CHAVE_RASCUNHO)!==base){estado='conflito';return estado;}local.setItem(CHAVE_RASCUNHO,raw);base=raw;sujo=false;estado='local';limparSessao();}
  catch{try{if(!sessao)throw Error('sessionStorage indisponível');sessao.setItem(CHAVE_FALLBACK,raw);estado='sessao';}catch{estado='falha';}}return estado;
 }
 function alterar(k,v){if(!atual||!CHAVES.includes(k)||k===CHAVE_HIDRAULICA)return;if(v===null){invalidos.delete(k);if(!(k in atual.dados))return;delete atual.dados[k];}else{if(atual.dados[k]===v){if(invalidos.delete(k))sujo=true;return;}const ctx=lerContextoHidraulico(atual.dados[CHAVE_HIDRAULICA]);if(!validarRegistro(k,v,ctx)){invalidos.add(k);estado='falha';throw Error('Entrada não armazenada: '+k);}invalidos.delete(k);atual.dados[k]=v;}atual.atualizadoEm=Date.now();sujo=true;}
 return {getItem:k=>atual?.dados[k]??null,setItem:(k,v)=>alterar(k,v),removeItem:k=>alterar(k,null),flush,
  get estado(){return estado;},get atualizadoEm(){return atual?.atualizadoEm??null;},get temDados(){return !!atual;},
  exportar(){return atual?JSON.stringify(atual):null;},
  substituir(raw){const novo=lerArquivo(raw);if(local&&ler(local,CHAVE_RASCUNHO)!==base)return 'conflito';const anterior=atual,pendente=sujo,erros=[...invalidos];invalidos.clear();atual=novo;atual.atualizadoEm=Date.now();sujo=true;const resultado=flush();if(resultado==='falha'||resultado==='conflito'){atual=anterior;sujo=pendente;for(const k of erros)invalidos.add(k);}return resultado;},
  limpar(){try{if(local){if(local.getItem(CHAVE_RASCUNHO)!==base)return false;local.removeItem(CHAVE_RASCUNHO);}if(sessao)for(const k of [...CHAVES,CHAVE_FALLBACK])sessao.removeItem(k);atual=null;sujo=false;invalidos.clear();base=null;estado='vazio';return true;}catch{return false;}}
 };
}
// Exemplo de referência do projeto. População e quantidade de saídas são dados ilustrativos do teste.
export function exemploReferencia(){
 const ctx={schema:1,uf:'PA',estado:'preliminar',versaoMotor:'0.15.1',criadoEm:Date.now(),atividade:'Centro de compras (shopping center) — exemplo de referência',cnae:'',divisao:'C-3',metodo:'direto',ciMJm2:800,risco:'medio',tabela:'4C',areaM2:8000,alturaM:6,pavimentos:3,populacao:200,tipo:3,rtiM3:25,configuracoes:[{dn:40,mangueiraM:30,vazaoLmin:200,pressaoMca:40,expedicoes:'simples',vazaoDoisJatosLmin:400}],pendencias:[],observacao:'Exemplo de referência; população e quantidade de saídas ilustrativas.'};
 const x=criarArquivo(ctx),contexto=JSON.stringify(ctx),posicao='inferior',campos={indice:'0',vazaoTipo5:'',dnS:'80',schS:'10',dnR:'65',schR:'10'};
 const s=selecionarTubo(3,'80','10'),r=selecionarTubo(3,'65','10'),q=calcularDiametros(ctx,{posicao,indice:0,diametroS:s.di,diametroR:r.di,vazaoTipo5:null}).qLmin;
 const material=MATERIAIS.find(m=>m.nome==='Aço galvanizado').id;
 const perdas=(t,lr,lista)=>JSON.stringify({contexto,assinatura:JSON.stringify([t.dn,t.di,q,posicao]),material,lr,pecas:lista.map(([id,qtd])=>({id,qtd,le:null,fonte:''}))});
 Object.assign(x.dados,{[CHAVE_RESERVATORIO]:JSON.stringify(criarConfiguracaoReservatorio(ctx,posicao)),[CHAVE_GEOMETRIA]:JSON.stringify({schema:3,contexto,posicao,campos}),[CHAVE_SUCCAO]:perdas(s,'5.5',[['pe-crivo',1],['gaveta',2],['te-lateral',2],['cotovelo-curto',1],['reducao',1]]),[CHAVE_RECALQUE]:perdas(r,'126.5',[['ampliacao',1],['retencao-pesada',1],['gaveta',1],['cotovelo-curto',6],['te-direto',7],['te-bilateral',1],['globo',1]]),[CHAVE_ALTURA]:JSON.stringify({contexto,posicao,hg:'13'}),[CHAVE_SIM_SUCCAO]:JSON.stringify({contexto,posicao,hs:3.5}),[CHAVE_COMPLEMENTOS]:JSON.stringify({contexto,posicao,saidas:'8',hidrantes:'',elevado:'',bomba:'bpi-bc-23-r-1-1-4-15-208'})});
 return x;
}
