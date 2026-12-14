# SCI v0.17.15.5 — Auditoria computacional do banco multifabricante

Data: 14/12/2026. Escopo: triagem de bombas para fins didáticos e apoio técnico. Não equivale à homologação de dados comerciais, projeto executivo ou aprovação pelo CBMPA.

## Base e reprodução

O snapshot entregue com nome SCI_Fonte_Completa_v0.17.15.4.1.zip continha a base KSB (.15.3.1): sem os JSON da Dancor e com 827 testes aprovados. A instalação preventiva e a aplicação dos pacotes originais .15.4 e .15.4.1 em cópia isolada, com Git local criado apenas para testar os instaladores, passaram nas verificações SHA-256; 839 testes aprovados na base reconstruída. Não foi possível determinar por que a cópia enviada não continha as últimas alterações. O novo pacote é cumulativo, reconhecendo hashes das bases .15.3.1, .15.4 e .15.4.1; não modifica Git nem arquivos compilados. Preserve o JSON atual antes de aplicar.

## Inventário

| Marca | Principais | Pontos H×Q | Jockey | Pontos H×Q jockey |
|---|---:|---:|---:|---:|
| Schneider | 41 | 437 | 2 | 11 |
| Thebe | 22 | 177 | 16 | 129 |
| KSB | 105 | 636 | 4 | 36 |
| Dancor | 50 | 423 | 3 | 49 |
| Total | 218 | 1673 | 25 | 225 |

Foram verificados todos os 243 registros e 1898 pontos quanto a estrutura, IDs únicos, ordenação, positividade, unidades de entrada, presença das referências das principais, limites da interpolação e potência hidráulica mínima das principais. A potência hidráulica mínima não excede a nominal em nenhum ponto tabulado das principais. Isso não comprova potência absorvida, fator de serviço ou adequação do motor. Patamares de vazão em 8 pares de pontos Thebe jockey não constituem erro por si (arredondamento do catálogo). Não houve exclusão de registros.

## Correções

1. Conversão L/min ↔ m³/h: nove pontos tabulados de curvas principais podiam ser rejeitados em função de representação binária. Tolerância absoluta de 1e-9 m³/h na comparação com ponto existente; igualdade de altura requerida tratada com tolerância absoluta de 1e-9 mca. Não se trata de margem de engenharia, não permite extensão hidráulica material da curva.
2. Thebe P-18/2, IDs `thebe-p18-2-15-150-165` e `thebe-p18-2-20-150-179`: a referência de 85 mca tem ponto de 16,1 m³/h nessa mesma altura; a referência de 95 mca tem ponto de 11,5 m³/h. A fonte indicada é edição 2020A p.38 (PDF 40), não disponível entre os cinco PDFs atuais. Não foi possível decidir qual valor original deve ser corrigido. A função `referenciaShutoff` retorna nulo diante dessa inconsistência, impedindo uso da referência na jockey e automação e explicitando a pendência no resumo. Os dados originais H×Q permanecem disponíveis exclusivamente para triagem preliminar. Não inferir que a altura máxima seja shut-off certificado.
3. Jockey: impedir interpolação ou seleção de uma faixa que atravesse pontos explicitamente proibidos (`faixaProibidaMca`). Mantido o tratamento anterior de pontos tabulados e de shut-off de referência, inclusive a política mais restrita Dancor.

## Matriz de seleção principal

100–2000 L/min em passos de 5 e 10–150 mca em passos de 0,5, 107061 combinações. O teste executa a seleção real e compara por marca com interpolação independente (forma baricêntrica, ordenação inversa de pontos, sem cruzar lacunas), potência e excedente. Também verifica o ranking global dentre as opções por marca.

- 74155 demandas com ao menos uma opção (69,26%); 32906 sem opção (30,74%). Não são porcentagens de edificações reais nem requisito normativo.
- 216 de 218 configurações aparecem como primeira opção de sua marca em ao menos uma demanda; 196 aparecem como recomendação global. Não excluir os demais só pela matriz finita.

| Marca | Demandas atendidas pela marca | Primeira opção global |
|---|---:|---:|
| Schneider | 60552 | 20442 |
| Thebe | 39214 | 14626 |
| KSB | 25841 | 14397 |
| Dancor | 55623 | 24690 |

As ofertas por marca se sobrepõem; as vitórias globais somam 74155. A recomendação de menor potência nominal e desempate por menor excedente não é orçamento comercial nem avaliação de eficiência energética. No exemplo C-3, 400 L/min e 67,198 mca: KSB Megabloc 050-032-200 (3450 rpm), 12,5 cv, H=70 mca; Thebe P-18/2, 15 cv, H≈68,261; Schneider BPI BC-23 R 1 1/4, 15 cv, H=71,52. Sem candidata Dancor. Os modelos são candidatos preliminares.

## Jockey

1161 referências de pressão (10–300 mca, passo 0,25), 1056 com pelo menos uma candidata, 105 sem. Oferta por marca: Schneider 86; Thebe 1032; KSB 78; Dancor 478. 18 configurações aparecem como melhor opção de sua marca no recorte. A seleção em ambas as pressões de referência foi comparada com interpolação independente e validada quanto aos limites de vazão e troca manual. Não são ajustes de campo. 23 de 25 jockey e 155 de 218 principais registram altura máxima como referência inferida de shut-off. Confirmar a pressão real antes de dimensionar pressostatos. O limite de 20 L/min e a banda de 10 mca foram tratados conforme a lógica didática existente; não equivalem à vazão de projeto de toda instalação.

## NPSH, persistência e integração

8 configurações principais possuem associação preliminar a referência gráfica NPSHr (6 folhas; 3 Schneider, 4 Thebe, 1 KSB). As outras 210 não têm curva associada. Conferidas as associações por ID, limites de consulta e critérios de marca em todos os 218 modelos, incluindo fronteira de igualdade: Schneider >0,6 mca; Thebe >1,0; KSB ≥0,5; Dancor >1,0 por decisão conservadora do projeto. Sem extrapolação nem preenchimento artificial. A referência Schneider de 2012 não consta como PDF separado no acervo atual; sua equivalência e as leituras das demais curvas ainda requerem verificação documental completa. O caso de sucção a 150% é uma hipótese do simulador existente; conferir aplicabilidade a cada projeto. Não há certificado de aprovação integral. Exportação/importação JSON testada para escolhas dos quatro fabricantes; demais testes anteriores de persistência e automação continuam ativos.

## Conferência documental amostral

Os seguintes registros tiveram suas linhas tabuladas conferidas contra páginas renderizadas e texto extraído dos PDFs do projeto: Schneider 2025 p.60, BC-23 R 1 1/4 15 cv rotor 208 (10 pontos); Thebe p.57 (PDF 58), TBO-0509 0,5 cv (7 pontos); KSB Housing p.16, Firebloc 32-125 4 cv rotor 119 (7 pontos); Dancor p.79 (PDF 78), CAM-W10 com flange 0,75 cv rotor 125 (7 pontos). Os 31 pontos dessas quatro linhas coincidem com o cadastro. Não foi executada uma reconferência visual célula a célula de todos os catálogos, nem verificação de disponibilidade comercial atual, nem homologação normativa. O manual KSB é digitalizado, e associações de curvas gráficas a rotores demandam revisão específica. A validação documental integral dos 1898 pontos permanece pendente.

## Resultado e limites

847 testes aprovados, zero falhas em Node 22.16.0 (839 anteriores + 8 novos); o projeto requer Node >=24. A sintaxe do script TypeScript da página foi conferida por transpileModule (zero diagnósticos sintáticos), não equivale a verificação integral do Astro. Tentativa de build indisponível: `astro: not found`, dependências não instaladas neste ambiente. Rodar build e conferir a interface no navegador, testar a troca de fabricante, verificar mensagens de shut-off e exportar/importar JSON. Só avançar para v0.17.16 após validação local; a conferência documental integral e as curvas comerciais ausentes são pendências de engenharia explícitas. A versão pública não foi alterada.
