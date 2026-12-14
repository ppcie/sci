import { PECAS } from './perdas-succao.mjs';

// O catálogo de cálculo permanece completo para os projetos já salvos.
const legadas = new Set(['cotovelo-longo','cotovelo-medio','cotovelo-45','curva-90-15','curva-45']);
export const pecasSelecionaveis = Object.freeze(PECAS.filter(p => !legadas.has(p.id)));
export const pecaLegada = id => legadas.has(id);

// Símbolos conceituais: contorno, corpo e sentido de escoamento. Sem escala.
const path = (d,stroke,width,fill='none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const contorno='#53697c', corpo='#dbe6ee', fluxo='#0d766e';
const tubo = d => path(d,contorno,22)+path(d,corpo,17);
const seta = (d,ponta) => path(d,fluxo,2.5)+path(ponta,fluxo,2.5);
const forma = d => path(d,contorno,2,corpo);
const reta = tubo('M8 36 H116');
const setaReta = seta('M7 36 H117','M110 30 L117 36 L110 42');
const te = tubo('M10 19 H114 M62 19 V61');
const curva = (r,angulo=90) => {
 const d=angulo===45?`M12 16 H${45-r/3} Q${45+r/3} 16 ${65+r/3} 36 L108 62`:`M20 5 V${54-r} Q20 54 ${20+r} 54 H113`;
 return tubo(d)+seta(d,angulo===45?'M98 60 L108 62 L105 52':'M106 48 L113 54 L106 60');
};
const registro = tipo => {
 if(tipo==='angulo')return tubo('M9 38 H62 V65')+forma('M43 23 H81 V51 H43 Z')+path('M62 23 V8 M44 8 H80',contorno,3)+seta('M8 38 H62 V65','M56 58 L62 65 L68 58');
 return reta+forma('M39 19 H85 V53 H39 Z')+path('M62 19 V5 M44 5 H80',contorno,3)+(tipo==='globo'?path('M48 49 L76 23 M62 12 V30',contorno,3):path('M48 22 H76 M62 10 V22',contorno,3))+setaReta;
};
const desenhos = {
 gaveta:registro('gaveta'), globo:registro('globo'), angulo:registro('angulo'),
 'te-direto':te+seta('M7 19 H117','M110 13 L117 19 L110 25'),
 'te-lateral':te+seta('M7 19 H49 Q62 19 62 33 V65','M56 58 L62 65 L68 58'),
 'te-bilateral':te+seta('M62 65 V33 Q62 19 48 19 H7','M14 13 L7 19 L14 25')+seta('M62 33 Q62 19 76 19 H117','M110 13 L117 19 L110 25'),
 'pe-crivo':forma('M52 3 H72 V24 H52 Z')+forma('M44 23 H80 L88 43 H36 Z')+path('M36 43 H88 V73 H36 Z M36 53 H88 M36 63 H88 M49 43 V73 M62 43 V73 M75 43 V73',contorno,2.2)+path('M49 31 H75',contorno,2)+seta('M62 42 V5','M56 12 L62 5 L68 12'),
 saida:forma('M5 24 H57 V7 H118 V65 H57 V48 H5 Z')+seta('M6 36 H57 Q83 21 115 21','M108 15 L115 21 L108 27')+seta('M57 36 Q83 51 115 51','M108 45 L115 51 L108 57'),
 'retencao-leve':reta+forma('M40 17 H84 V55 H40 Z')+path('M53 21 L75 49',contorno,4)+setaReta,
 'retencao-pesada':forma('M51 1 H73 V74 H51 Z')+forma('M29 12 H95 V61 H29 Z')+path('M36 44 H88 M62 42 V21 M49 21 H75 M46 30 H78',contorno,3)+seta('M62 74 V1','M55 8 L62 1 L69 8'),
 'cotovelo-longo':curva(42),'cotovelo-medio':curva(30),'cotovelo-curto':curva(16),'cotovelo-45':curva(16,45),
 'curva-90-15':curva(46),'curva-90-1':curva(33),'curva-45':curva(42,45),
 'entrada-normal':path('M9 7 V65 H56 V47 H119 M56 7 V25 H119',contorno,3)+seta('M16 17 Q39 36 59 36 H117','M110 30 L117 36 L110 42')+path('M16 55 Q39 36 59 36',fluxo,2.5),
 'entrada-borda':path('M9 7 V65 H70 V47 M70 7 V25 M38 25 H119 M38 47 H119',contorno,3)+seta('M16 17 Q29 36 42 36 H117','M110 30 L117 36 L110 42')+path('M16 55 Q29 36 42 36',fluxo,2.5),
 reducao:forma('M6 12 H32 L82 27 H118 V45 H82 L32 60 H6 Z')+setaReta,
 ampliacao:forma('M6 27 H42 L92 12 H118 V60 H92 L42 45 H6 Z')+setaReta,
};
export function svgPeca(id) {
 const desenho=Object.hasOwn(desenhos,id)?desenhos[id]:null;
 return desenho?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -8 132 88" aria-hidden="true" focusable="false" class="icone-peca162">${desenho}</svg>`:'';
}
