// Fonte: Planilha para cálculos de hidrantes.xlsx, Comp. Equivalente (LE), C5:C14 (coeficientes D:V). Mapeamento por bitola em polegadas; sem extrapolação.
export const PECAS=Object.freeze([{"id": "gaveta", "nome": "Registro de gaveta aberto"}, {"id": "globo", "nome": "Registro globo aberto"}, {"id": "angulo", "nome": "Registro de ângulo aberto"}, {"id": "te-direto", "nome": "Tê de passagem direta"}, {"id": "te-lateral", "nome": "Tê de saída lateral"}, {"id": "te-bilateral", "nome": "Tê de saída bilateral"}, {"id": "pe-crivo", "nome": "Válvula de pé com crivo"}, {"id": "saida", "nome": "Saída da canalização"}, {"id": "retencao-leve", "nome": "Válvula de retenção leve"}, {"id": "retencao-pesada", "nome": "Válvula de retenção pesada"}, {"id": "cotovelo-longo", "nome": "Cotovelo 90° — raio longo"}, {"id": "cotovelo-medio", "nome": "Cotovelo 90° — raio médio"}, {"id": "cotovelo-curto", "nome": "Cotovelo 90° — raio curto"}, {"id": "cotovelo-45", "nome": "Cotovelo 45°"}, {"id": "curva-90-15", "nome": "Curva 90° — R/D 1,5"}, {"id": "curva-90-1", "nome": "Curva 90° — R/D 1"}, {"id": "curva-45", "nome": "Curva 45°"}, {"id": "entrada-normal", "nome": "Entrada normal"}, {"id": "entrada-borda", "nome": "Entrada de borda"}, {"id": "reducao", "nome": "Redução gradual — 6 × Di da sucção"}, {"id": "ampliacao", "nome": "Ampliação gradual — valor informado"}, {"id": "outra", "nome": "Outra singularidade — valor informado"}].map(Object.freeze));
const tabela={"50": [0.4, 17.4, 8.5, 1.1, 3.5, 3.5, 14.0, 1.5, 4.2, 6.4, 1.1, 1.4, 1.7, 0.8, 0.6, 0.9, 0.4, 0.7, 1.5], "65": [0.4, 21.0, 10.0, 1.3, 4.3, 4.3, 17.0, 1.9, 5.2, 8.1, 1.3, 1.7, 2.0, 0.9, 0.8, 1.0, 0.5, 0.9, 1.9], "80": [0.5, 26.0, 13.0, 1.6, 5.2, 5.2, 20.0, 2.2, 6.3, 9.7, 1.6, 2.1, 2.5, 1.2, 1.2, 1.3, 0.6, 1.1, 2.2], "100": [0.7, 34.0, 17.0, 2.1, 6.7, 6.7, 23.0, 3.2, 8.4, 12.9, 2.1, 2.8, 3.4, 1.5, 1.3, 1.6, 0.7, 1.6, 3.2], "150": [1.1, 51.0, 26.0, 3.4, 10.0, 10.0, 39.0, 5.0, 12.5, 19.3, 3.4, 4.3, 4.9, 2.3, 1.9, 2.5, 1.1, 2.5, 5.0], "200": [1.4, 67.0, 34.0, 4.3, 13.0, 13.0, 52.0, 6.0, 16.0, 25.0, 4.3, 5.5, 6.4, 3.0, 2.4, 3.3, 1.5, 3.5, 6.0], "250": [1.7, 85.0, 43.0, 5.5, 16.0, 16.0, 65.0, 7.5, 20.0, 32.0, 5.5, 6.7, 7.9, 3.8, 3.0, 4.1, 1.8, 4.5, 7.5], "300": [2.1, 102.0, 51.0, 6.1, 19.0, 19.0, 78.0, 9.0, 24.0, 38.0, 6.1, 7.9, 9.5, 4.6, 3.6, 4.8, 2.2, 5.5, 9.0], "350": [2.4, 120.0, 60.0, 7.3, 22.0, 22.0, 90.0, 11.0, 28.0, 45.0, 7.3, 9.5, 10.5, 5.3, 4.4, 5.4, 2.5, 6.2, 11.0]};
export function comprimentoEquivalente(dn,id){const i=PECAS.findIndex(p=>p.id===id);return i>=0&&i<19?tabela[dn]?.[i]??null:null;}
// IT 03 Parte II, 5.8.7, Eq. 02: Q L/min, D mm. Tabela 1: tubos novos.
export const MATERIAIS=Object.freeze([{id:'galvanizado',nome:'Aço galvanizado',c:120},{id:'aco-preto',nome:'Aço preto (sistema de tubo molhado)',c:120}].map(Object.freeze));
export const CHAVE_SUCCAO='sci:hidrantes:succao:v1';
export const CHAVE_RECALQUE='sci:hidrantes:recalque:v1';
const positivo=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
export function hazenWilliams(qLmin,c,diMm){if(!positivo(qLmin)||!positivo(c)||!positivo(diMm))return null;const j=605e4*qLmin**1.85*c**-1.85*diMm**-4.87;return positivo(j)?j:null;}
// Critérios de projeto adotados no roteiro didático (não são valores tabelados na IT).
// Diâmetros internos em mm; comprimento equivalente em m.
export function comprimentoTransicao(id,diSuccaoMm,diRecalqueMm){
 if(id==='reducao'&&positivo(diSuccaoMm))return 6*(diSuccaoMm/1000);
 if(id==='ampliacao'&&positivo(diRecalqueMm))return 12*(diRecalqueMm/1000);
 return null;
}
// Motor compartilhado para o percurso uniforme de cada trecho.
function calcularTrecho({qLmin,tubo,material,lr,pecas},trecho){
 const c=MATERIAIS.find(m=>m.id===material)?.c??null;
 const j=hazenWilliams(qLmin,c,tubo?.di);const real=positivo(lr)?lr:null;
 const linhas=(Array.isArray(pecas)?pecas:[]).map(p=>{
  const conhecida=PECAS.some(x=>x.id===p.id);
  const transicao=trecho==='succao'?p.id==='reducao':p.id==='ampliacao';
  const tabelado=conhecida?(transicao?comprimentoTransicao(p.id,trecho==='succao'?tubo?.di:null,trecho==='recalque'?tubo?.di:null):comprimentoEquivalente(tubo?.dn,p.id)):null;
  const manual=tabelado===null&&!transicao;const le=manual?(conhecida&&positivo(p.le)&&typeof p.fonte==='string'&&p.fonte.trim()?p.le:null):tabelado;
  const qtd=Number.isSafeInteger(p.qtd)&&p.qtd>0?p.qtd:null;
  return {id:p.id,qtd,le,manual,total:qtd!==null&&le!==null&&Number.isFinite(qtd*le)?qtd*le:null};
 });
 const completas=Array.isArray(pecas)&&linhas.every(l=>l.total!==null);
 const soma=linhas.reduce((a,l)=>a+(l.total??0),0);
 const le=completas&&Number.isFinite(soma)?soma:null;
 const lt=real!==null&&le!==null&&Number.isFinite(real+le)?real+le:null;
 const produto=(a,b)=>a!==null&&b!==null&&Number.isFinite(a*b)?a*b:null;
 return {c,j,lr:real,linhas,le,lt,distribuida:produto(j,real),localizada:produto(j,le),total:produto(j,lt),completo:produto(j,lt)!==null};
}

export function calcularSuccao(dados){return calcularTrecho(dados,'succao');}
export function calcularRecalque(dados){return calcularTrecho(dados,'recalque');}
