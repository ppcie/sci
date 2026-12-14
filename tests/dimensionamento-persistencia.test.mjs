import test from 'node:test';
import assert from 'node:assert/strict';
import {abrirPersistencia,criarArquivo,lerArquivo,lerComplementos,exemploReferencia,CHAVE_COMPLEMENTOS,CHAVE_RASCUNHO} from '../src/lib/hidraulica/persistencia.mjs';
import {CHAVE_HIDRAULICA,lerContextoHidraulico} from '../src/lib/enquadramento/transicao-hidraulica.mjs';
import {CHAVE_RESERVATORIO} from '../src/lib/hidraulica/reservatorio.mjs';
import {CHAVE_GEOMETRIA} from '../src/lib/hidraulica/geometria.mjs';
import {CHAVE_SUCCAO,CHAVE_RECALQUE,calcularSuccao,calcularRecalque} from '../src/lib/hidraulica/perdas-succao.mjs';
import {CHAVE_ALTURA,calcularAlturaManometrica} from '../src/lib/hidraulica/altura-manometrica.mjs';
import {CHAVE_SIM_SUCCAO} from '../src/lib/hidraulica/simulador-succao.mjs';
import {selecionarTubo} from '../src/lib/hidraulica/tubulacoes.mjs';
class Memoria{constructor(d={}){this.m=new Map(Object.entries(d));}getItem(k){return this.m.get(k)??null;}setItem(k,v){this.m.set(k,String(v));}removeItem(k){this.m.delete(k);}}
class Bloqueado extends Memoria{setItem(){throw Error('quota');}}
const exemplo=()=>exemploReferencia();
const ctx=x=>lerContextoHidraulico(x.dados[CHAVE_HIDRAULICA]);
const raw=JSON.stringify;
const iniciar=(local=new Memoria(),sessao=new Memoria())=>{const p=abrirPersistencia(local,sessao);assert.equal(p.substituir(raw(exemplo())),'local');return p;};
test('reabertura em nova sessão preserva todas as entradas e a bomba selecionada',()=>{const l=new Memoria(),p=iniciar(l);const a=lerArquivo(p.exportar());const q=abrirPersistencia(l,new Memoria());assert.equal(q.estado,'local');assert.deepEqual(lerArquivo(q.exportar()).dados,a.dados);assert.equal(lerComplementos(q.getItem(CHAVE_COMPLEMENTOS),ctx(a)).bomba,'bpi-bc-23-r-1-1-4-15-208');});
test('migra dados de sessão anteriores, com contexto e geometria correspondentes',()=>{const a=exemplo(),s=new Memoria(a.dados),l=new Memoria();const p=abrirPersistencia(l,s);assert.equal(p.flush(),'local');assert.deepEqual(lerArquivo(l.getItem(CHAVE_RASCUNHO)).dados,a.dados);assert.equal(s.getItem(CHAVE_HIDRAULICA),null);});
test('alterações e remoções persistem e não recriam altura excluída',()=>{const l=new Memoria(),p=iniciar(l);const a=lerArquivo(p.exportar()),c=lerComplementos(p.getItem(CHAVE_COMPLEMENTOS),ctx(a));p.setItem(CHAVE_COMPLEMENTOS,raw({...c,saidas:'19',bomba:'thebe'}));p.removeItem(CHAVE_ALTURA);assert.equal(p.flush(),'local');const q=abrirPersistencia(l,new Memoria());assert.equal(lerComplementos(q.getItem(CHAVE_COMPLEMENTOS),ctx(a)).saidas,'19');assert.equal(q.getItem(CHAVE_ALTURA),null);});
test('um contexto novo nunca herda perdas ou bomba do contexto anterior',()=>{const l=new Memoria(),p=iniciar(l);const a=lerArquivo(p.exportar()),c={...ctx(a),criadoEm:ctx(a).criadoEm+100,areaM2:9000};const s=new Memoria({...a.dados,[CHAVE_HIDRAULICA]:raw(c)});const q=abrirPersistencia(l,s);assert.equal(q.getItem(CHAVE_SUCCAO),null);assert.equal(q.getItem(CHAVE_COMPLEMENTOS),null);assert.equal(q.flush(),'local');assert.equal(ctx(lerArquivo(q.exportar())).areaM2,9000);});
test('importação de arquivo válido substitui o estado inteiro inclusive se mais antigo',()=>{const l=new Memoria(),p=iniciar(l);const a=exemplo(),c={...ctx(a),criadoEm:1,areaM2:4000,rtiM3:18};assert.equal(p.substituir(raw(criarArquivo(c))),'local');const q=abrirPersistencia(l,new Memoria());assert.equal(ctx(lerArquivo(q.exportar())).areaM2,4000);assert.equal(q.getItem(CHAVE_GEOMETRIA),null);});
test('JSON inválido, schema incorreto ou chave estranha não alteram o salvo',()=>{const l=new Memoria(),p=iniciar(l),antes=l.getItem(CHAVE_RASCUNHO);for(const a of ['{',raw({...exemplo(),schema:99}),raw({...exemplo(),dados:{...exemplo().dados,senha:'x'}})])assert.throws(()=>p.substituir(a));assert.equal(l.getItem(CHAVE_RASCUNHO),antes);});
test('arquivo com dados associados a outro contexto é rejeitado',()=>{const a=exemplo(),c={...ctx(a),areaM2:123};a.dados[CHAVE_HIDRAULICA]=raw(c);assert.throws(()=>lerArquivo(raw(a)));});
test('arquivo com peças desconhecidas ou valor inválido é rejeitado',()=>{const a=exemplo(),d=JSON.parse(a.dados[CHAVE_SUCCAO]);d.pecas[0].id='inexistente';a.dados[CHAVE_SUCCAO]=raw(d);assert.throws(()=>lerArquivo(raw(a)));});
test('campo em branco e singularidade incompleta são recuperáveis sem inventar valores',()=>{const a=exemplo(),d=JSON.parse(a.dados[CHAVE_SUCCAO]);d.pecas[0].qtd=null;d.lr='';a.dados[CHAVE_SUCCAO]=raw(d);const l=new Memoria(),p=abrirPersistencia(l,new Memoria());assert.equal(p.substituir(raw(a)),'local');assert.equal(JSON.parse(abrirPersistencia(l,new Memoria()).getItem(CHAVE_SUCCAO)).pecas[0].qtd,null);});
test('duas abas não sobrescrevem automaticamente o rascunho mais recente',()=>{const l=new Memoria(),p=iniciar(l),q=abrirPersistencia(l,new Memoria());p.removeItem(CHAVE_ALTURA);assert.equal(p.flush(),'local');const antes=l.getItem(CHAVE_RASCUNHO);q.removeItem(CHAVE_SIM_SUCCAO);assert.equal(q.flush(),'conflito');assert.equal(l.getItem(CHAVE_RASCUNHO),antes);assert.equal(q.getItem(CHAVE_SIM_SUCCAO),null);assert.equal(q.limpar(),false);});
test('falha local mantém cópia de sessão e alerta; nova sessão não promete recuperar',()=>{const l=new Bloqueado(),s=new Memoria(),p=abrirPersistencia(l,s);assert.equal(p.substituir(raw(exemplo())),'sessao');const q=abrirPersistencia(l,s);assert.equal(q.flush(),'sessao');assert.ok(q.temDados);assert.equal(abrirPersistencia(l,new Memoria()).temDados,false);});
test('falha total de gravação não substitui o estado anterior em memória',()=>{const l=new Memoria(),p=iniciar(l,new Bloqueado()),antes=p.exportar();l.setItem=()=>{throw Error('quota');};assert.equal(p.substituir(raw(criarArquivo({...ctx(lerArquivo(antes)),areaM2:1111,rtiM3:12}))),'falha');assert.equal(p.exportar(),antes);});
test('sem armazenamento disponível o arquivo não é declarado salvo',()=>{const p=abrirPersistencia(null,null);assert.equal(p.substituir(raw(exemplo())),'falha');assert.equal(p.temDados,false);});
test('limpeza é restrita às chaves do dimensionamento',()=>{const l=new Memoria({outro:'preservado'}),s=new Memoria({outro:'preservado'}),p=iniciar(l,s);assert.equal(p.limpar(),true);assert.equal(l.getItem('outro'),'preservado');assert.equal(s.getItem('outro'),'preservado');assert.equal(abrirPersistencia(l,s).temDados,false);});
test('exemplo C-3 reproduz as perdas de referência e altura manométrica com o motor existente',()=>{const a=lerArquivo(raw(exemplo())),d=a.dados;const s=JSON.parse(d[CHAVE_SUCCAO]),r=JSON.parse(d[CHAVE_RECALQUE]);const q=400;const S=calcularSuccao({qLmin:q,tubo:selecionarTubo(3,'80','10'),material:s.material,lr:+s.lr,pecas:s.pecas});const R=calcularRecalque({qLmin:q,tubo:selecionarTubo(3,'65','10'),material:r.material,lr:+r.lr,pecas:r.pecas});assert.equal(S.total.toFixed(3),'1.021');assert.equal(R.total.toFixed(3),'13.177');assert.equal(calcularAlturaManometrica({hg:13,pd:40,perdaS:S.total,perdaR:R.total}).total.toFixed(3),'67.198');});

test('importação rejeita contexto enquadrado adulterado mesmo sem registros dependentes e preserva rascunho',()=>{
 const local=new Memoria(),p=iniciar(local),antes=p.exportar(),a=exemplo(),c=ctx(a);
 for(const alteracao of [{rtiM3:1},{configuracoes:[{...c.configuracoes[0],pressaoMca:1}]},{configuracoes:[{...c.configuracoes[0],vazaoLmin:1,vazaoDoisJatosLmin:2}]}]){
  const b={...a,dados:{[CHAVE_HIDRAULICA]:raw({...c,...alteracao})}};
  assert.throws(()=>lerArquivo(raw(b)));assert.throws(()=>p.substituir(raw(b)));assert.equal(p.exportar(),antes);
 }
});
