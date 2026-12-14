/** Somente geometria de apresentação, sem extrapolar a curva. */
export function geometriaCurva(r){
  const b=r.candidata;if(!b)return null;
  const maxQ=Math.ceil(Math.max(r.qM3h,...b.curvaHQ.map(p=>p.qM3h))*1.08/10)*10;
  const maxH=Math.ceil(Math.max(r.hRequerida,...b.curvaHQ.map(p=>p.hMca))*1.08/10)*10;
  const x=q=>62+q/maxQ*548,y=h=>322-h/maxH*284;
  const trechos=[];let atual=[];
  for(const p of b.curvaHQ){const a=atual.at(-1);if(a&&[...b.alturasSobrecargaMca,...b.alturasSemDadosMca].some(h=>h>a.hMca&&h<p.hMca)){trechos.push(atual);atual=[];}atual.push(p);}
  if(atual.length)trechos.push(atual);
  return {maxQ,maxH,x,y,trechos:trechos.map(t=>t.map(p=>[x(p.qM3h),y(p.hMca)]))};
}
/** Posições de rótulos especiais nos eixos; a grade permanece na posição original.
 * Dois rótulos próximos podem ser deslocados verticalmente, com linha de chamada.
 */
export function rotulosReferencias({x,y,q,alturas,topo,fundo}){
 const vazao={pos:x(q),valor:q};
 const hs=alturas.filter(a=>Number.isFinite(a.valor)).map(a=>({...a,pos:y(a.valor),rotulo:y(a.valor)})).sort((a,b)=>a.pos-b.pos);
 const passo=16;
 for(let i=1;i<hs.length;i++)hs[i].rotulo=Math.max(hs[i].rotulo,hs[i-1].rotulo+passo);
 if(hs.length){const excesso=Math.max(0,hs.at(-1).rotulo-fundo);if(excesso)for(const a of hs)a.rotulo-=excesso;const falta=Math.max(0,topo-hs[0].rotulo);if(falta)for(const a of hs)a.rotulo+=falta;}
 return {vazao,alturas:hs,mostrarQ:pos=>Math.abs(pos-vazao.pos)>=38,mostrarH:pos=>hs.every(a=>Math.abs(pos-a.rotulo)>=15)};
}
export function desenharCurva(svg,r){
  svg.replaceChildren();const g=geometriaCurva(r);if(!g)return;
  const {x,y,maxQ,maxH,trechos}=g;const b=r.candidata;
  const f=(n,d=2)=>n.toLocaleString('pt-BR',{maximumFractionDigits:d});
  const refs=rotulosReferencias({x,y,q:r.qM3h,alturas:[{valor:r.hRequerida,cor:'#10263e'},{valor:b.hNaVazaoMca,cor:'#0d766e',decimais:2}],topo:38,fundo:322});
  const node=(tag,attrs={},text)=>{const e=svg.ownerDocument.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;svg.append(e);return e;};
  svg.setAttribute('aria-label',`Curva ${b.modelo}, ${f(b.potenciaCv)} cv; ponto requerido ${f(r.qM3h)} metros cúbicos por hora e ${f(r.hRequerida,3)} mca.`);
  for(let i=0;i<=5;i++){const q=maxQ*i/5,h=maxH*i/5;node('path',{d:`M${x(q)} 38V322 M62 ${y(h)}H610`,stroke:'#dbe3ea','stroke-width':1,fill:'none'});if(refs.mostrarQ(x(q)))node('text',{x:x(q),y:344,'text-anchor':'middle','font-size':13,fill:'#526577'},f(q,1));if(refs.mostrarH(y(h)))node('text',{x:52,y:y(h)+4,'text-anchor':'end','font-size':13,fill:'#526577'},f(h,1));}
  node('path',{d:'M62 38V322H610',stroke:'#526577','stroke-width':1.5,fill:'none'});
  node('text',{x:62,y:22,'font-size':15,fill:'#10263e'},'Altura manométrica (mca)');node('text',{x:336,y:369,'text-anchor':'middle','font-size':15,fill:'#10263e'},'Vazão (m³/h)');
  for(const t of trechos){if(t.length===1){node('circle',{cx:t[0][0],cy:t[0][1],r:3,fill:'#0d766e'});continue;}node('polyline',{class:'curva178',points:t.map(p=>p.join(',')).join(' '),pathLength:1,stroke:'#0d766e','stroke-width':4,fill:'none','stroke-linejoin':'round','stroke-linecap':'round'});}
  node('path',{class:'guias178',d:`M${x(r.qM3h)} 322V${y(r.hRequerida)}H62`,fill:'none',stroke:'#10263e','stroke-width':2,'stroke-dasharray':'6 5'});
  node('circle',{class:'ponto178',cx:x(r.qM3h),cy:y(r.hRequerida),r:6,fill:'#10263e',stroke:'#fff','stroke-width':1.5});
  if(Number.isFinite(b.hNaVazaoMca)){
    node('path',{d:`M62 ${y(b.hNaVazaoMca)}H${x(r.qM3h)}`,stroke:'#0d766e','stroke-width':1.2,'stroke-dasharray':'4 4',fill:'none'});
    node('circle',{cx:x(r.qM3h),cy:y(b.hNaVazaoMca),r:4,fill:'#0d766e',stroke:'#fff','stroke-width':1});
  }
  node('text',{x:refs.vazao.pos,y:344,'text-anchor':'middle','font-size':13,'font-weight':700,fill:'#10263e'},f(r.qM3h,2));
  for(const a of refs.alturas){node('path',{d:`M62 ${a.pos} L57 ${a.rotulo} H54`,stroke:a.cor,fill:'none','stroke-width':1});node('text',{x:52,y:a.rotulo+4,'text-anchor':'end','font-size':12,'font-weight':700,fill:a.cor},f(a.valor,a.decimais??3));}
  node('text',{x:604,y:22,'text-anchor':'end','font-size':15,'font-weight':700,fill:'#0d766e'},`${f(b.potenciaCv)} cv`);
}
