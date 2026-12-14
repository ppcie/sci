// Motor puro: sem DOM, rede, Astro ou estado global. A base é injetada.
export function criarMotor(atividades, regras) {
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const dig = s => String(s).replace(/\D/g,'');
  const byId = new Map(atividades.map(a => [a.id,a]));
  const faixa = (v, limites) => { const i=limites.findIndex(x=>v<=x); return i<0?limites.length:i; };
  const ciValida = q => typeof q==='number' && Number.isFinite(q) && q>=0;
  const faixaCi = q => ciValida(q) ? ['baixa','media','alta'][faixa(q,regras.faixasCiMax)] : null;
  function pesquisar(termo) {
    const t=String(termo??'').trim(); if(!t) return [];
    return atividades.filter(a=>/^[\d./\-\s]+$/.test(t) ? dig(t).length>0&&dig(a.cnae).includes(dig(t)) : norm(a.atividade).includes(norm(t)));
  }
  function classificarRisco(q,p) {
    if(!ciValida(q)||!Number.isInteger(p)||p<1) return null;
    return regras.matrizRisco[faixa(p,regras.faixasPopMax)][faixa(q,regras.faixasCiMax)];
  }
  const pendente=(motivo,extra={})=>({estado:'pendente',motivo,...extra});
  const texto=s=>typeof s==='string'&&s.trim().length>0;
  const coerente=(d,q)=>d==='C-1'?q<=300:d==='C-2'?q>300:d==='I-1'?q<=300:d==='I-2'?q>300&&q<=1200:d==='I-3'?q>1200:false;
  function resolverOcupacao(e) {
    const metodo=e.metodo;
    if(!['direto','secundario_direto','similaridade','historico'].includes(metodo)) return pendente('Método não implementado ou ausente.');
    if(e.usoConfirmado!==true) return pendente('Confirmar a atividade efetivamente exercida (REN-02).');
    if(metodo==='direto'||metodo==='secundario_direto') {
      const a=byId.get(e.atividadeId);
      if(!a) return pendente('Registro não localizado na base parcial (REN-05).');
      if(metodo==='secundario_direto'&&(!Array.isArray(e.cnaesSecundarios)||!e.cnaesSecundarios.some(c=>dig(a.cnae).length===7&&dig(c)===dig(a.cnae)))) return pendente('Confirmar CNAE secundário cadastrado (REN-03).');
      if(a.requerRevisao) return pendente(a.observacao??'Registro extraído requer conferência técnica (REN-05).',{atividadeIndicativa:a,fontes:regras.fontes.legal});
      if(a.armazenamento){
        if(metodo!=='direto'||e.armazenamentoConfirmado!==true) return pendente('Confirme depósito coberto com material e embalagem correspondentes à linha do Anexo B; misturas exigem análise complementar.');
        const h=e.alturaArmazenamentoM, {alturasM:hs,cargasMJm2:qs,incombustivelSemEmbalagem}=a.armazenamento;
        if(typeof h!=='number'||!Number.isFinite(h)||h<hs[0]||h>hs.at(-1)) return pendente('Informe altura de armazenamento entre 1 e 10 m; fora da tabela, análise complementar (Anexo B).');
        const i=hs.findIndex(x=>x>=h);const q= i===0||hs[i]===h?qs[i]:qs[i-1]+(qs[i]-qs[i-1])*(h-hs[i-1])/(hs[i]-hs[i-1]);
        const divisao=incombustivelSemEmbalagem?'J-1':q<=300?'J-2':q<=1200?'J-3':'J-4';
        return {estado:'resolvido',metodo,divisao,ciReferencia:q,ciAdotada:q,origem:[{...a,divisao,ciMJm2:q}],alturaArmazenamentoM:h,ren:['REN-02','REN-06']};
      }
      if(!ciValida(a.ciMJm2)){
        const especial=regras.analisesEspecificas?.[a.divisao];
        return pendente(especial?.motivo??'Carga de incêndio não determinada (REN-05).',{atividadeIndicativa:a,tabelaIndicativa:especial?.tabela,fontes:[...regras.fontes.legal,regras.fontes.ocupacao,...(especial?.fonte?[especial.fonte]:[])]});
      }
      return {estado:'resolvido',metodo,divisao:a.divisao,ciReferencia:a.ciMJm2,ciAdotada:a.ciMJm2,origem:[a],ren:['REN-02','REN-06',...(metodo==='secundario_direto'?['REN-03']:[])]};
    }
    // Similaridade não cria uma carga de referência inexistente. Exige evidência externa ao candidato.
    const r=e.referencia;
    if(r&& !['C-1','C-2','I-1','I-2','I-3'].includes(r.divisao)) return pendente('Similaridade e correspondência histórica automatizadas somente para C-1/C-2 e I-1/I-2/I-3 neste piloto (REN-01/07).');
    if(!r||!ciValida(r.ciMJm2)||!texto(r.fundamento)||!coerente(r.divisao,r.ciMJm2)) return pendente('Carga e divisão de referência independentes e fundamentadas são necessárias (REN-01/05).');
    if(metodo==='historico'&&!texto(e.fonteCorrespondencia)) return pendente('Tabela de correspondência histórica ainda não integrada; informar fonte conferida (REN-04).');
    if(!Array.isArray(e.candidatos)||!e.candidatos.length) return pendente('Selecionar candidatos tecnicamente justificáveis.');
    const encontrados=[];
    for(const c of e.candidatos){
      const a=byId.get(c.id);
      if(!a||a.requerRevisao||!ciValida(a.ciMJm2)||c.compatibilidadeConfirmada!==true||!texto(c.justificativa)) return pendente('Confirmar e justificar cada candidato (REN-02/05).');
      if(c.origem==='secundario'&&(!Array.isArray(e.cnaesSecundarios)||!e.cnaesSecundarios.some(x=>dig(a.cnae).length===7&&dig(x)===dig(a.cnae)))) return pendente('CNAE secundário não confirmado (REN-03).');
      if(a.divisao!==r.divisao||faixaCi(a.ciMJm2)!==faixaCi(r.ciMJm2)) return pendente('Divisão ou faixa de carga divergente: análise específica (REN-01).');
      encontrados.push({...a,justificativa:c.justificativa,origemCandidato:c.origem??'similar'});
    }
    const adotada=Math.max(r.ciMJm2,...encontrados.map(a=>a.ciMJm2));
    return {estado:'resolvido',metodo,divisao:r.divisao,ciReferencia:r.ciMJm2,ciAdotada:adotada,referencia:r,origem:encontrados,ren:['REN-01','REN-02','REN-05','REN-06','REN-07',...(metodo==='historico'?['REN-04']:[]),...(encontrados.some(a=>a.origemCandidato==='secundario')?['REN-03']:[])]};
  }
  // REN-09: somente linhas genéricas conferidas na fonte, não a remoção global de requerRevisao.
  function divisoesEquivalencia(a) {
    const v=regras.equivalenciasREN09?.[a?.id];
    if(!v||a.atividade!==v.atividade||a.divisao!==v.divisao||a.ciMJm2!==v.ciMJm2||!ciValida(a.ciMJm2)||a.fonte?.documento!=='IT 02 Parte IV'||a.fonte?.dispositivo!=='Anexo A'||a.fonte?.paginaPDF!==v.paginaPDF||a.fonte?.edicao!==2019||a.cnae!==''||a.armazenamento) return [];
    const ds=a.divisao.split('/');
    return ds.length>1&&ds.every(d=>Object.hasOwn(regras.divisoes,d))?ds:[];
  }
  function avaliarEquivalencia(e,a,ds){
    // As divisões são hipóteses alternativas de UM uso, nunca ocupações simultâneas.
    const ocupacao={estado:'resolvido',metodo:'direto',divisao:a.divisao,ciReferencia:a.ciMJm2,ciAdotada:a.ciMJm2,origem:[a],ren:['REN-02','REN-06','REN-09']};
    const parcial={ocupacao,areaM2:e.areaM2,alturaM:e.alturaM,populacao:e.populacao,faixaCi:faixaCi(a.ciMJm2),risco:classificarRisco(a.ciMJm2,e.populacao),equivalencia:{divisoes:ds,observacao:'Um único uso com divisões alternativas na IT. Confirme a divisão específica antes dos dimensionamentos que dependam da ocupação.'}};
    const rs=ds.map(divisao=>criarMotor([{...a,divisao,requerRevisao:false}],regras).enquadrar(e));
    const fonte='REN-09 (regra interna): IT 02 Parte IV, Anexo A, p. PDF '+a.fonte.paginaPDF+'; comparação das tabelas aplicáveis da IT 01 e das Tabelas A1/A2 da IT 03 Parte II.';
    if(rs.some(x=>x.estado!=='preliminar')) return pendente('REN-09: '+[...new Set(rs.filter(x=>x.estado!=='preliminar').map(x=>x.motivo))].join(' | '),{...parcial,fontes:[...regras.fontes.legal,fonte]});
    const primeiro=rs[0];
    const unicos=xs=>[...new Set(xs)];
    const igual=(xs)=>xs.every(x=>JSON.stringify(x)===JSON.stringify(xs[0]));
    const tabelas=unicos(rs.map(x=>x.tabela));
    const exigidas=primeiro.medidas.exigidasNoRecorte.filter(m=>rs.every(x=>x.medidas.exigidasNoRecorte.includes(m)));
    const todas=unicos(rs.flatMap(x=>x.medidas.exigidasNoRecorte));
    const pendencias=unicos(rs.flatMap(x=>x.medidas.pendentesDeConferencia));
    const divergentes=todas.filter(m=>!exigidas.includes(m));
    const orientacoes=unicos(rs.flatMap((r,i)=>(r.medidas.orientacoes??[]).map(t=>rs.every(z=>z.medidas.orientacoes?.includes(t))?t:`${ds[i]}: ${t}`)));
    const medidas={exigidasNoRecorte:exigidas,pendentesDeConferencia:unicos([...pendencias,...divergentes.map(m=>m+' (depende da divisão)')]),orientacoes};
    // Comparar o pacote inteiro: tipo, RTI, vazões, pressões, configurações e estado.
    const hidroIgual=igual(rs.map(x=>x.hidrantes));
    const medidasIguais=igual(rs.map(x=>({e:[...x.medidas.exigidasNoRecorte].sort(),p:[...x.medidas.pendentesDeConferencia].sort()})));
    const fontes=unicos([...rs.flatMap(x=>Object.values(x.fontes).flat().filter(Boolean)),fonte]);
    if(tabelas.length===1&&medidasIguais&&hidroIgual) return {...primeiro,...parcial,medidas,fontes:{...primeiro.fontes,ren09:fonte}};
    return pendente('As divisões alternativas têm tabelas ou exigências diferentes. Confirme a divisão específica; apenas os resultados comuns foram apresentados.',{...parcial,tabelaIndicativa:tabelas.join(' / '),medidas,...(hidroIgual?{hidrantes:primeiro.hidrantes}:{}),fontes});
  }
  function enquadrar(e={}) {
    const {areaM2:a,alturaM:h,populacao:p,pavimentos:n}=e;
    if(!(typeof a==='number'&&Number.isFinite(a)&&a>0&&typeof h==='number'&&Number.isFinite(h)&&h>=0&&Number.isInteger(n)&&n>=1&&(n===1?h===0:h>0)&&Number.isInteger(p)&&p>0)) return pendente('Área, altura normativa, pavimentos e população válidos são necessários.');
    const aGenerica=byId.get(e.atividadeId);
    const divisoesPossiveis=divisoesEquivalencia(aGenerica);
    if(e.metodo==='direto'&&e.usoConfirmado===true&&divisoesPossiveis.length) return avaliarEquivalencia(e,aGenerica,divisoesPossiveis);
    const o=resolverOcupacao(e);
    if(o.estado!=='resolvido') return {...o,areaM2:a,alturaM:h,populacao:p};
    const grupo=o.divisao[0];
    const parcial={ocupacao:o,faixaCi:faixaCi(o.ciAdotada),risco:classificarRisco(o.ciAdotada,p),areaM2:a,alturaM:h,populacao:p};
    const rotaEspecial=regras.analisesEspecificas?.[o.divisao];
    if(rotaEspecial) return pendente(rotaEspecial.motivo,{...parcial,tabelaIndicativa:rotaEspecial.tabela,fontes:[...regras.fontes.legal,regras.fontes.ocupacao,rotaEspecial.fonte]});
    if(e.uf!=='PA'||e.situacao!=='nova'||e.aplicabilidadeConfirmada!==true) return pendente('Piloto restrito a construção nova no Pará, com aplicabilidade legal confirmada.',{...parcial,fontes:regras.fontes.legal});
    const especiais={ocupacaoMista:'Ocupação mista ou subsidiária: análise complementar (Decreto 2.247/2022, art. 7º, §§ 4º e 5º).',subsolo:'Subsolo: conferir compartimentação e medidas adicionais da Tabela 5 da IT 01 Parte I.',riscoEspecifico:'Risco específico: consultar a IT pertinente ao risco efetivo.',areaRiscoExterna:'Área de risco externa: verificar exigências próprias, inclusive notas gerais dos depósitos quando aplicáveis.',isolamentoBlocos:'Isolamento de risco: confirmar condições e áreas de cada bloco (Decreto 2.247/2022, art. 7º, § 2º).',reducaoPorChuveiros:'Redução por chuveiros: conferir critérios e notas da Tabela A2 da IT 03 Parte II; nenhuma redução presumida.',outraExcecao:'Outra condição especial: análise técnica necessária.'};
    if(!e.condicoes||Object.keys(especiais).some(k=>typeof e.condicoes[k]!=='boolean'))return pendente('Condições especiais ausentes ou não avaliadas: análise complementar.',parcial);
    const presentes=Object.keys(especiais).filter(k=>e.condicoes[k]===true);
    if(presentes.length)return pendente(presentes.map(k=>especiais[k]).join(' '),parcial);
    if(a>regras.areaMaxPiloto) return pendente('Área acima do limite do piloto; faixas da Tabela A2 precisam de revisão.',parcial);
    if(!Object.hasOwn(regras.divisoes,o.divisao)||((['C-1','C-2'].includes(o.divisao)||grupo==='I')&&!coerente(o.divisao,o.ciAdotada))) return pendente('Ocupação identificada, mas ainda não abrangida pelo piloto ou com carga incoerente.',parcial);
    const leitos=e.leitos;
    if((o.divisao==='A-3'||o.origem.some(x=>['b-est','b-albergue'].includes(x.id)))&&(!Number.isInteger(leitos)||leitos<1||(o.divisao==='A-3'?leitos>16:leitos<=16))) return pendente('Confirme a capacidade de leitos: A-3 até 16; B-1 para os usos coletivos acima de 16. Revise a ocupação se necessário.',parcial);
    const pequena=a<=regras.limitesTabela4.area&&h<=regras.limitesTabela4.altura;
    const intervaloA=grupo==='A'&&!pequena&&a<=regras.limitesTabela4A.area&&h<=regras.limitesTabela4A.altura;
    const a2SemHidro=o.divisao==='A-2'&&a<=regras.criterioOperacionalA2.areaMaxSemHidrantesM2&&h<=regras.criterioOperacionalA2.alturaMaxSemHidrantesM;
    if(grupo==='A'&&e.blocoUnico!==true) return pendente('Para prosseguir no Grupo A, confirme que a área informada corresponde a um único bloco. Empreendimentos com vários blocos requerem análise específica.',parcial);
    if(intervaloA&&a2SemHidro){
      // Apenas a exigência hidráulica foi definida para o intervalo: não extrapolar outras medidas.
      const fontes={legal:regras.fontes.legal,ocupacao:regras.fontes.ocupacao,risco:regras.fontes.risco,pequena:regras.fontes.pequena,residencial:regras.fontes.residencial,criterioA2:regras.criterioOperacionalA2.fonte};
      const faixaAltura=n===1?'terrea':h<=6?'H ≤ 6':'6 < H ≤ 12';
      return {estado:'preliminar',versao:regras.versao,...parcial,areaM2:a,alturaM:h,populacao:p,faixaAlturaTabela4C:faixaAltura,tabela:'4/4A (análise parcial)',medidas:{exigidasNoRecorte:[],pendentesDeConferencia:['Demais medidas de segurança: conferência específica da faixa 750 < A ≤ 1.200 m², H ≤ 12 m']},fontes,uso:'didático; vigência e aplicação profissional não homologadas',hidrantes:{estado:'nao_exigido_na_tabela_geral',observacao:'Não exigido pelo critério operacional A-2 adotado no portal (A ≤ 1.200 m² e H ≤ 12 m). Demais medidas ainda não concluídas nesta faixa.'}};
    }
    if(intervaloA) return pendente('Grupo A: faixa entre 750 e 1.200 m² e altura até 12 m não coberta expressamente pelos cabeçalhos 4 e 4A. Necessária conferência normativa.',parcial);
    const col=n===1?0:h<=6?1:h<=12?2:h<=30?3:4;
    const faixaAltura=['terrea','H ≤ 6','6 < H ≤ 12','12 < H ≤ 30','H > 30'][col];
    const exigidas=pequena?[...(['A','B','F','H'].includes(grupo)?regras.medidasTabela4AB:regras.medidasTabela4)]:[];
    const pendencias=[];
    const orientacoes=[];
    const tabelaChave=regras.tabelaPorDivisao?.[o.divisao]?o.divisao:grupo;
    if(pequena&&o.divisao==='F-6'){exigidas.push('brigada');if(p>regras.notasAutomatizadas.planoEmergenciaF6PequenaPopAcima) exigidas.push('plano_emergencia');}
    if(pequena&&grupo==='E'&&p>regras.notasAutomatizadas.planoEmergenciaEPequenaPopAcima) exigidas.push('plano_emergencia');
    const tabelaNota=pequena?'4':(regras.tabelaPorDivisao?.[o.divisao]??`4${grupo}`);
    const notaFonte=regras.notasIT01?.tabelas[tabelaNota];
    const referenciaNota=(n,texto)=>`IT 01 Parte I, Tabela ${tabelaNota}, nota ${n} (p. PDF ${notaFonte.paginaPDF}): ${texto}`;
    function registrarNota(status){
      if(!notaFonte)return;
      for(const n of status.match(/\d+/g)??[]){const texto=notaFonte.especificas[n];if(texto)orientacoes.push(referenciaNota(n,texto));}
    }
    function resolverNota(medida,status){
      const r=regras.notasIT01?.regras[`${tabelaNota}|${medida}|${status}`];
      if(!r)return false;
      if(r.modo==='base'){exigidas.push(medida);return true;}
      if(r.modo==='acima'){const valor=e[r.campo];if(!Number.isFinite(valor))return false;if(valor>r.limite)exigidas.push(medida);return true;}
      if(r.modo==='divisao'){if(r.divisoes.includes(o.divisao))exigidas.push(medida);return true;}
      if(r.modo==='recomendacao')return true;
      if(r.modo==='limite_comercial'){
        if(!r.divisoes.includes(o.divisao))return true;
        if(a>=r.limite){exigidas.push(medida);orientacoes.push(`${medida}: adotada exigência conservadora a partir de ${r.limite} m², inclusive; redação da nota não explicita o operador do limite.`);return true;}
        return false; // Não presumir dispensa abaixo de redação ambígua.
      }
      return false;
    }
    if(notaFonte){
      for(const [n,t] of Object.entries(notaFonte.gerais))orientacoes.push(referenciaNota('geral '+n,t));
      if(pequena){if(o.divisao==='F-6'){registrarNota('N1');registrarNota('N3');}if(grupo==='E')registrarNota('N2');}
    }
    const tab=regras.tabelasPorGrupo[tabelaChave];
    if(!pequena&&(!tab||!tab.hidrantes||!['E','-',...(grupo==='A'?['N3']:[])].includes(tab.hidrantes[col]))) return pendente('Exigência hidráulica ainda não resolvida na tabela específica.',parcial);
    let hidroExigida=!pequena&&tab.hidrantes[col]!=='-';
    if(!pequena){
      for(const [medida,celulas] of Object.entries(regras.tabelasPorGrupo[tabelaChave])){
        const status=celulas[col];
        if(status==='E') exigidas.push(medida);
        else if(status.startsWith('N')) {
          registrarNota(status);
          if(resolverNota(medida,status))continue;
          if(['F-3','F-9'].includes(o.divisao)&&['PSIE','plano_emergencia'].includes(medida)&&status==='N6'){if(p>10000)exigidas.push(medida);}
          else if(o.divisao==='F-1'&&medida==='controle_fumaca'&&status==='N9'){if(h>60)exigidas.push(medida);}
          else if(grupo==='I'&&['I-1','I-2'].includes(o.divisao)&&['brigada','plano_emergencia'].includes(medida)&&status==='N4'){if(a>2000)exigidas.push(medida);}
          else if(o.divisao==='J-2'&&medida==='brigada'&&status==='N3'){if(a>2500)exigidas.push(medida);}
          else if(['J-3','J-4'].includes(o.divisao)&&medida==='supressao'&&status==='N2'){if(o.alturaArmazenamentoM>10)exigidas.push(medida);}
          else if(['J-3','J-4'].includes(o.divisao)&&medida==='plano_emergencia'&&status==='N4'){if(o.divisao==='J-4'||a>2000)exigidas.push(medida);}
          else if((o.divisao==='H-3'&&medida==='plano_emergencia'&&status==='N5')||(o.divisao==='I-3'&&medida==='plano_emergencia'&&status==='N4')){exigidas.push(medida);if(a>(grupo==='H'?10000:5000))pendencias.push('Simulado com o Corpo de Bombeiros (nota '+(grupo==='H'?5:4)+') — exigido; verificar execução');}
          else if(o.divisao==='F-5'&&medida==='chuveiros'&&status==='N3'){if(p>regras.notasAutomatizadas.chuveirosF5PopAcima)exigidas.push(medida);}
          else if(o.divisao==='F-6'&&medida==='chuveiros'&&status==='N3'){if(p>regras.notasAutomatizadas.chuveirosF6PopAcima)exigidas.push(medida);}
          else if(o.divisao==='F-6'&&medida==='plano_emergencia'&&status==='N11'){if(p>regras.notasAutomatizadas.planoEmergenciaF6PopAcima)exigidas.push(medida);}
          else if((o.divisao==='F-2'&&medida==='plano_emergencia'&&status==='N5')||(o.divisao==='F-5'&&['PSIE','plano_emergencia'].includes(medida)&&status==='N9')||(o.divisao==='F-8'&&['PSIE','plano_emergencia'].includes(medida)&&status==='N6')){if(parcial.risco==='alto')exigidas.push(medida);}
          else if(grupo==='E'&&medida==='PSIE'&&status==='N6'){
            if(regras.notasAutomatizadas.psieERiscos.includes(parcial.risco)) exigidas.push(medida);
          } else if(grupo==='A'&&medida==='hidrantes'&&col===0){
            const comum=e.areaComumCobertaM2;
            if(typeof comum!=='number'||!Number.isFinite(comum)||comum<0||comum>a) return pendente('Tabela 4A, nota 3: informe a área comum e coberta para verificar a exigência de mangotinhos.',parcial);
            hidroExigida=comum>1200;
            if(hidroExigida) exigidas.push(medida);
          } else pendencias.push(`${medida} (${status.replace('N','nota ')})`);
        }
      }
    }
    const fontes={...regras.fontes};
    if(grupo!=='J')delete fontes.depositos;delete fontes.residencial;delete fontes.hospedagem;delete fontes.comercial;delete fontes.grupoA;delete fontes.leitos;delete fontes.opcaoTipos12;delete fontes.profissional;delete fontes.educacional;
    if(!pequena&&regras.tabelaPorDivisao?.[o.divisao]){fontes.tabelaEspecifica=regras.notasTabelas[o.divisao];}
    else if(!pequena){const chave={A:'residencial',B:'hospedagem',C:'comercial',D:'profissional',E:'educacional'}[grupo];fontes[chave]=regras.fontes[chave];fontes.notas=regras.notasTabelas[grupo];}
    if(grupo==='A') fontes.grupoA=regras.fontes.grupoA;
    if(o.divisao==='A-2') fontes.criterioA2=regras.criterioOperacionalA2.fonte;
    if(o.divisao==='A-3'||grupo==='B') fontes.leitos=regras.fontes.leitos;
    const resultado={estado:'preliminar',versao:regras.versao,...parcial,areaM2:a,alturaM:h,populacao:p,faixaAlturaTabela4C:faixaAltura,tabela:pequena?'4':(regras.tabelaPorDivisao?.[o.divisao]??`4${grupo}`),medidas:{exigidasNoRecorte:exigidas,pendentesDeConferencia:pendencias,orientacoes:[...new Set(orientacoes)]},fontes,uso:'didático; vigência e aplicação profissional não homologadas'};
    if(!hidroExigida) return {...resultado,hidrantes:{estado:'nao_exigido_na_tabela_geral',...(grupo==='A'&&!pequena?{observacao:'Tabela 4A, nota 3: edificação térrea com área comum e coberta de até 1.200 m².'}:a2SemHidro?{observacao:'A-2: área até 1.200 m² e altura até 12 m, conforme critério operacional do portal.'}:{})}};
    const i=faixa(a,regras.faixasAreaMax);
    const porCarga=regras.tiposPorCarga[o.divisao];
    const especial=regras.colunaEspecialA2.divisoes.includes(o.divisao);
    const tipos=especial?[regras.colunaEspecialA2.tipos[i]]:o.divisao==='C-2'?[o.ciAdotada<=regras.limiteTipo3C2?3:4]:porCarga?(o.ciAdotada<=porCarga.limiteMJm2?porCarga.ate:porCarga.acima):regras.tiposPorDivisao[o.divisao];
    if(!tipos?.length) return pendente('Tipos hidráulicos não contemplados na base parcial.',parcial);
    if(tipos.length>1) fontes.opcaoTipos12=regras.fontes.opcaoTipos12;
    const alternativas=tipos.map(tipo=>({tipo,rtiM3:especial?regras.colunaEspecialA2.rtiM3[i]:regras.rtiPorTipo[tipo][i],configuracoes:regras.configuracoes[tipo].map(c=>({...c,vazaoDoisJatosLmin:tipo===5?null:c.vazaoLmin*2}))}));
    return {...resultado,hidrantes:{estado:tipos.length>1?'selecao_tecnica_pendente':'exigido_base',alternativas,observacao:(grupo==='A'?'Tabela 4A denomina o sistema mangotinhos; A2 agrupa tipos 1 e 2. Pelo critério operacional do portal, o RT pode selecionar a alternativa tecnicamente aplicável, sem misturar seus parâmetros. Proteção nas áreas comuns; RTI pelo bloco único. ':'')+(especial&&tipos[0]===5?'Tipo 5: expedição dupla, 600 L/min e 60 mca na válvula segundo A1. Item 5.8.3 trata de hidrantes simples; vazão final requer análise hidráulica. Redução facultativa da nota 1 de A2 não aplicada. ':'')+'Vazão para dois jatos é cenário do item 5.8.3 quando houver mais de um hidrante simples; não é vazão final da bomba. Sem reduções por chuveiros.'}};
  }
  return {pesquisar,faixaCi,classificarRisco,resolverOcupacao,enquadrar,divisoesEquivalencia};
}
