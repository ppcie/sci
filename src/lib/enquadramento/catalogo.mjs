// Pesquisa cadastral independente do motor normativo. Nunca atribui carga ou divisão SCI.
export const FONTE_IBGE = 'https://servicodados.ibge.gov.br/api/v2/cnae/subclasses';
export const FONTE_HISTORICA = 'https://ftp.ibge.gov.br/Informacoes_Gerais_e_Referencia/Classificacoes/CNAE/cnae2_3/';
export function codigo(s) {
  const t=String(s??'').trim();
  if(!/^(?:\d{7}|\d{4}-\d\/\d{2}|\d{2}\.\d{2}-\d\/\d{2})$/.test(t)) return null;
  const d=t.replace(/\D/g,''); return `${d.slice(0,4)}-${d[4]}/${d.slice(5)}`;
}
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set(['de','da','do','das','dos','e','em','a','o','as','os','para']);
const tokens=s=>norm(s).split(/\s+/).filter(x=>x&&!stop.has(x));
export function combina(termo, descricao, cnae) {
  const t=String(termo??'').trim(); if(!t)return false;
  if(/^[\d./\-\s]+$/.test(t)){const d=t.replace(/\D/g,'');return d.length>0&&String(cnae??'').replace(/\D/g,'').startsWith(d);}
  const ts=tokens(t); const txt=norm(descricao); return ts.length>0&&ts.every(x=>txt.includes(x));
}
export function normalizarSubclasses(raw, quantidade=1332) {
  if(!Array.isArray(raw))throw Error('Resposta IBGE não é uma lista.');
  const mapa=new Map();
  for(const a of raw){
    // A API utiliza id textual de sete dígitos. Não reparar códigos incompletos silenciosamente.
    const c=codigo(a?.id);const d=typeof a?.descricao==='string'?a.descricao.trim():'';
    if(!c||!d)throw Error('Subclasse com id/descrição inválidos.');
    if(mapa.has(c))throw Error(`Subclasse duplicada: ${c}`);
    mapa.set(c,{cnae:c,descricao:d});
  }
  if(mapa.size!==quantidade)throw Error(`Esperadas ${quantidade} subclasses CNAE 2.3; recebidas ${mapa.size}. Confira a versão antes de prosseguir.`);
  return [...mapa.values()].sort((a,b)=>a.cnae.localeCompare(b.cnae));
}
// CSV semicolon/UTF-8 com cabeçalho explícito. Pares extraídos da correspondência oficial 2.3 -> 2.2.
export function lerHistorico(texto, subclasses) {
  const linhas=String(texto).replace(/^\uFEFF/,'').split(/\r?\n/).filter(x=>x.trim());
  if(linhas.shift()?.trim()!=='cnae23;cnae22')throw Error('Cabeçalho esperado: cnae23;cnae22 (UTF-8, ponto e vírgula).');
  const atuais=new Set(subclasses.map(x=>x.cnae));const pares=new Map();
  for(const l of linhas){const col=l.split(';').map(s=>s.trim().replace(/^"|"$/g,''));const a=codigo(col[0]),b=codigo(col[1]);if(col.length!==2||!a||!b||!atuais.has(a))throw Error(`Par histórico inválido: ${l}`);if(a!==b)pares.set(`${a}|${b}`,{cnae23:a,cnae22:b});}
  if(!linhas.length)throw Error('Arquivo histórico vazio.');
  return [...pares.values()].sort((a,b)=>(a.cnae23+a.cnae22).localeCompare(b.cnae23+b.cnae22));
}
export function criarCatalogo(atividades, base) {
  const porCodigo=new Map(), ibge=new Map(base.subclasses.map(x=>[x.cnae,x])), hist=new Map();
  for(const a of atividades){const c=codigo(a.cnae);if(c){if(!porCodigo.has(c))porCodigo.set(c,[]);porCodigo.get(c).push(a);}}
  for(const h of base.correspondencias){if(!hist.has(h.cnae23))hist.set(h.cnae23,[]);hist.get(h.cnae23).push(h);}
  const consultar=c=>{
    const key=codigo(c);const atual=ibge.get(key);if(!atual)return null;
    const diretos=porCodigo.get(key)??[];
    const anteriores=(hist.get(key)??[]).map(h=>({...h,cnae:h.cnae22,registros:porCodigo.get(h.cnae22)??[]}));
    return {...atual,diretos,anteriores,estado:diretos.length?diretos.every(a=>a.requerRevisao)?'conferir_fonte':'consta_na_it':anteriores.some(a=>a.registros.length)?'historico_a_conferir':'sem_correspondencia_direta'};
  };
  function pesquisar(termo){return base.subclasses.filter(a=>combina(termo,a.descricao,a.cnae)).map(a=>consultar(a.cnae));}
  function pesquisarIT(termo){const t=String(termo??'').trim();if(!t)return atividades;const codes=new Set(pesquisar(t).map(x=>x.cnae));return atividades.filter(a=>combina(t,a.atividade,a.cnae)||codes.has(codigo(a.cnae)));}
  function diagnostico(){const oficiais=[...ibge.keys()];const it=[...porCodigo.keys()];const sem=oficiais.filter(c=>!porCodigo.has(c));return {subclassesIBGE:oficiais.length,cnaesIT:it.length,emAmbas:oficiais.length-sem.length,semCorrespondenciaDireta:sem,codigosITNaoLocalizadosNoIBGE:it.filter(c=>!ibge.has(c)),multiplosRegistrosIT:oficiais.filter(c=>(porCodigo.get(c)??[]).length>1),somenteRegistrosARevisar:oficiais.filter(c=>(porCodigo.get(c)??[]).length&&(porCodigo.get(c)??[]).every(a=>a.requerRevisao)),paresHistoricos:base.correspondencias.length};}
  return {consultar,pesquisar,pesquisarIT,diagnostico};
}
