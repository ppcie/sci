/** Contrato TypeScript do motor normativo piloto 0.11.
 *  Declara os tipos da implementação motor.mjs, sem alterar suas regras.
 */
export interface FonteAtividade {
  documento: string;
  edicao: number;
  dispositivo: string;
  paginaPDF: number;
  paginaImpressa?: string;
}
export interface Atividade {
  id: string;
  cnae: string;
  atividade: string;
  divisao: string;
  ciMJm2: number | null;
  armazenamento?: {alturasM:number[]; cargasMJm2:number[]; incombustivelSemEmbalagem:boolean};
  fonte: FonteAtividade;
  observacao?: string;
  requerRevisao?: boolean;
}
export type FaixaCI = 'baixa' | 'media' | 'alta';
export type Risco = 'baixo' | 'medio' | 'alto';
export type Metodo = 'direto' | 'secundario_direto' | 'similaridade' | 'historico';
export interface ReferenciaCI {
  divisao: string;
  ciMJm2: number;
  fundamento: string;
}
export interface Candidato {
  id: string;
  compatibilidadeConfirmada: boolean;
  justificativa: string;
  origem?: string;
}
export interface Entrada {
  uf?: string;
  situacao?: string;
  aplicabilidadeConfirmada?: boolean;
  usoConfirmado?: boolean;
  areaM2?: number;
  alturaM?: number;
  pavimentos?: number;
  leitos?: number;
  alturaArmazenamentoM?: number;
  armazenamentoConfirmado?: boolean;
  blocoUnico?: boolean;
  areaComumCobertaM2?: number;
  populacao?: number;
  metodo?: string;
  atividadeId?: string;
  cnaesSecundarios?: string[];
  condicoes?: Record<string, boolean>;
  referencia?: ReferenciaCI;
  fonteCorrespondencia?: string;
  candidatos?: Candidato[];
}
export type Fontes = Record<string, string | string[]>;
export interface OcupacaoResolvida {
  estado: 'resolvido';
  metodo: Metodo;
  divisao: string;
  ciReferencia: number;
  ciAdotada: number;
  origem: (Atividade & { justificativa?: string; origemCandidato?: string })[];
  ren: string[];
  alturaArmazenamentoM?: number;
  referencia?: ReferenciaCI;
}
export interface Equivalencia { divisoes: string[]; observacao: string; }
export interface Pendente {
  equivalencia?: Equivalencia;
  medidas?: Preliminar['medidas'];
  hidrantes?: Hidrantes;
  estado: 'pendente';
  motivo: string;
  ocupacao?: OcupacaoResolvida;
  atividadeIndicativa?: Atividade;
  tabelaIndicativa?: string;
  fontes?: string[];
  risco?: Risco;
  faixaCi?: FaixaCI;
  areaM2?: number;
  alturaM?: number;
  populacao?: number;
}
export interface Configuracao {
  dn: number;
  mangueiraM: number;
  vazaoLmin: number;
  pressaoMca: number;
  expedicoes?: string;
}
export interface AlternativaHidrante {
  tipo: number;
  rtiM3: number;
  configuracoes: (Configuracao & { vazaoDoisJatosLmin: number | null })[];
}
export type Hidrantes =
  | { estado: 'nao_exigido_na_tabela_geral'; observacao?: string }
  | { estado: 'selecao_tecnica_pendente' | 'exigido_base'; alternativas: AlternativaHidrante[]; observacao: string };
export interface Preliminar {
  equivalencia?: Equivalencia;
  estado: 'preliminar';
  versao: string;
  ocupacao: OcupacaoResolvida;
  areaM2: number;
  alturaM: number;
  populacao: number;
  faixaAlturaTabela4C: string;
  faixaCi: FaixaCI;
  risco: Risco;
  tabela: '4' | '4A' | '4B' | '4C' | '4D' | '4E' | '4F.1' | '4F.2' | '4F.3' | '4F.4' | '4F.5' | '4F.6' | '4F.8' | '4G.1' | '4G.3' | '4/4A (análise parcial)' | '4H.1' | '4H.2' | '4H.3' | '4H.4' | '4H.5' | '4H.6' | '4I.1' | '4I.2' | '4I.3' | '4J.1' | '4J.2' | '4J.3';
  medidas: { exigidasNoRecorte: string[]; pendentesDeConferencia: string[]; orientacoes?: string[] };
  fontes: Fontes;
  uso: string;
  hidrantes: Hidrantes;
}
export type Resultado = Pendente | Preliminar;
export interface Regras {
  notasIT01?: {fonte:string; tabelas:Record<string,{paginaPDF:number;especificas:Record<string,string>;gerais:Record<string,string>}>; regras:Record<string,{modo:string;campo?:string;limite?:number;divisoes?:string[]}>};
  equivalenciasREN09?: Record<string,{atividade:string;divisao:string;ciMJm2:number;paginaPDF:number}>;
  versao: string;
  fontes: Fontes & { legal: string[] };
  divisoes: Record<string, string>;
  faixasCiMax: number[];
  faixasPopMax: number[];
  matrizRisco: string[][];
  limitesTabela4: { area: number; altura: number };
  areaMaxPiloto: number;
  faixasAreaMax: number[];
  rtiPorTipo: Record<number, number[]>;
  limiteTipo3C2: number;
  colunaEspecialA2: {divisoes:string[]; tipos:number[]; rtiM3:number[]};
  configuracoes: Record<number, Configuracao[]>;
  medidasTabela4: string[];
  medidas4CSemNota: string[];
  medidas4CRevisar: string[];
  tabelasPorGrupo: Record<string, Record<string, string[]>>;
  limitesTabela4A: {area:number; altura:number};
  medidasTabela4AB: string[];
  criterioOperacionalA2: {areaMaxSemHidrantesM2:number; alturaMaxSemHidrantesM:number; fonte:string};
  tiposPorDivisao: Record<string,number[]>;
  tabelaPorDivisao: Record<string,string>;
  notasTabelas: Record<string,string>;
  tiposPorCarga: Record<string,{limiteMJm2:number;ate:number[];acima:number[]}>;
  analisesEspecificas: Record<string,{tabela:string;motivo:string;fonte:string}>;
  notasAutomatizadas: {planoEmergenciaEPequenaPopAcima:number;psieERiscos:string[];planoEmergenciaF6PequenaPopAcima:number;chuveirosF5PopAcima:number;chuveirosF6PopAcima:number;planoEmergenciaF6PopAcima:number};
}
export interface Motor {
  divisoesEquivalencia(a?: Atividade): string[];
  pesquisar(termo: string): Atividade[];
  faixaCi(q: number): FaixaCI | null;
  classificarRisco(q: number, p: number): Risco | null;
  resolverOcupacao(e: Entrada): Pendente | OcupacaoResolvida;
  enquadrar(e?: Entrada): Resultado;
}
export function criarMotor(atividades: Atividade[], regras: Regras): Motor;
