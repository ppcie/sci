# REN-09 — Equivalência de exigências por divisões alternativas

Versão 0.15 — primeiro incremento de notas e exceções. Decisão de 11/12/2026.

O escopo da primeira versão continua sendo uma ocupação de referência por edificação. Divisões alternativas de uma mesma linha normativa não constituem ocupação mista. Não reativar o motor de múltiplas ocupações.

## Auditoria
Foram pesquisados 1.446 registros da base v0.11, localizando quatro linhas com divisões separadas por barra. Conferência visual nas pp. PDF 54–55 da IT 02 Parte IV (2019), Anexo A, pp. impressas 2/97–2/98. Tabela A2 da IT 03 Parte II, p. PDF 12, e tabelas da IT 01 Parte I. A transcrição original permanece intacta; a lista explícita em criterios.piloto.json registra a decisão de liberar a comparação somente dessas quatro linhas.

| Linha | Divisões | CI (MJ/m²) | Resultado de referência (2.000 m², térrea, 200 pessoas) |
|---|---|---:|---|
| Lojas de departamento ou centro de compras | C-2/C-3 | 800 | 4C, Tipo 3, RTI 12 m³ |
| Escolas em geral | E-1/E-2/E-4/E-6 | 300 | 4E, Tipo 1 ou 2, RTI 5 ou 8 m³ |
| Estacionamentos | G-1/G-2 | 200 | 4G.1, Tipo 1 ou 2, RTI 5 ou 8 m³ |
| Hospitais em geral | H-1/H-3 | 300 | 4H.1 e 4H.3: análise complementar, parâmetros comuns apresentados |

## Regra
Para uma linha conferida e selecionada diretamente, testar cada divisão com a entrada original, sem mudar a carga, área, altura, população ou condições. Se alguma hipótese for bloqueada, preservar apenas a identificação e a carga/risco conhecidos. Se todas forem processadas, comparar tabela, medidas e pacote hidráulico integral. Igualdade permite resultado preliminar; divergência mantém resultado parcial, apresenta medidas comuns e sinaliza diferenças. Somente apresentar hidrantes se todos os resultados forem iguais, inclusive estado e configurações. Não misturar parâmetros. A divisão específica continua necessária para dimensionamentos dependentes da ocupação, e as notas pendentes não são dispensadas.

Não converter divergências, asteriscos, registros em revisão ou relações históricas em equivalência automática. A lista de exceções confere ID, descrição, divisão, carga e referência documental. Os flags de revisão originais continuam preservados. Sem alteração das regras de similaridade, ocupações múltiplas, base de atividades ou IBGE.

## Validação
350 testes normativos (328 anteriores, com o teste global de bloqueio ajustado à exceção explicitamente conferida, e 22 novos); tipagem TypeScript isolada; navegação Chromium isolada em 360 px, incluindo escolas e hospitais. Build completo e 519 testes do portal dependem de validação local. As demais notas e exceções normativas previstas na v0.15 permanecem pendentes. Não houve homologação profissional.
