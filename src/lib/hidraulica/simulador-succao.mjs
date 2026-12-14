// Triagem de sucção: IT 03-II, 5.8.12; Schneider 2025, pp. 4, 59–60, 96.
export const CHAVE_SIM_SUCCAO='sci:hidrantes:sim-succao:v1';
export const HIPOTESES=Object.freeze({hatm:10.33,hvap:0.323,temperaturaC:25,altitudeM:0,margem:0.6,fatorVazao:1.5,expoente:1.85});
export function simularSuccao({hs,qLmin,perdaNominal,alturaMaxCatalogo,margemFabricante=0.6,margemInclusiva=false}){
 if(![hs,qLmin,perdaNominal].every(Number.isFinite)||qLmin<=0||perdaNominal<0)return null;
 const a=HIPOTESES, qVerificacao=qLmin*a.fatorVazao,perda150=perdaNominal*a.fatorVazao**a.expoente;
 const npshd=a.hatm-a.hvap-hs-perda150,margem=Number.isFinite(margemFabricante)&&margemFabricante>=0?margemFabricante:null,limiteNpshr=npshd-(margem??0);
 const limite=Number.isFinite(alturaMaxCatalogo)&&alturaMaxCatalogo>=0?alturaMaxCatalogo:null;
 const geometria=limite===null?'desconhecida':hs>limite?'excedida':hs===limite?'limite':'dentro';
 const estado=geometria==='excedida'||limiteNpshr<=0?'desfavoravel':geometria==='limite'||geometria==='desconhecida'?'atencao':'pendente';
 return {margem,margemInclusiva:margem!==null&&margemInclusiva===true,hs,qVerificacao,perda150,npshd,limiteNpshr,limite,geometria,estado,verificacaoCompleta:false};
}
export function alturaInicial(pos){return pos==='superior'?-2:pos==='inferior'?2:0;}
export function lerAlturaSimulada(raw,contexto,posicao){try{const x=JSON.parse(raw??'null');return x?.contexto===contexto&&x.posicao===posicao&&typeof x.hs==='number'&&Number.isFinite(x.hs)&&x.hs>=-5&&x.hs<=10&&Number.isInteger(x.hs*2)?x.hs:null;}catch{return null;}}

// Política de projeto por marca, independente da disponibilidade/associação de NPSHr.
// Não modifica os dados publicados de cada configuração no catálogo.
export function criterioNpshFabricante(fabricante){
 const nome=String(fabricante??'Schneider').trim().toLowerCase();
 switch(nome){
  case 'schneider':return {fabricante:'Schneider',margemFabricante:0.6,margemInclusiva:false,origem:'Critério adotado por marca — referência Schneider'};
  case 'thebe':return {fabricante:'Thebe',margemFabricante:1,margemInclusiva:false,origem:'Critério adotado por marca — referência Thebe'};
  case 'ksb':return {fabricante:'KSB',margemFabricante:0.5,margemInclusiva:true,origem:'Critério adotado por marca — referência KSB'};
  case 'dancor':return {fabricante:'Dancor',margemFabricante:1,margemInclusiva:false,origem:'Critério conservador do projeto — margem do fabricante não identificada'};
  default:return {fabricante:String(fabricante),margemFabricante:null,margemInclusiva:true,origem:'Somente critério normativo — margem de projeto não definida'};
 }
}
export function simularSuccaoBomba(bomba,entradas){
 if(!bomba)return null;
 const criterio=criterioNpshFabricante(bomba.fabricante);
 const x=simularSuccao({...entradas,alturaMaxCatalogo:bomba.alturaMaximaSuccaoCatalogoMca,...criterio});
 return x?{...x,criterio}:null;
}
export function rotuloCriterioNpsh(criterio){
 if(!criterio)return 'Não definido';
 const m=criterio.margemFabricante;
 return criterio.fabricante+' · NPSHd '+(criterio.margemInclusiva?'≥':'>')+' NPSHr'+(m===null?'':' + '+m.toFixed(1).replace('.',',')+' mca')+' · '+criterio.origem;
}
