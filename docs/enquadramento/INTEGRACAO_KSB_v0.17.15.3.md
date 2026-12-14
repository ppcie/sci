# SCI v0.17.15.3 — Integração KSB

Base: snapshot `SCI_Fonte_Completa_v0.17.15.2.zip`, branch `enquadramento-normativo`. Alterações locais, não publicadas. `package.json` permanece 0.13.0. Layout .15.2 preservado. Não constitui seleção definitiva nem homologação normativa.

## Fontes e critérios

- `Housing_Catalogo_Baixa_170418.pdf`, Linha Housing, páginas impressas/PDF 16 (Firebloc), 18–20 (Megabloc), 8 (Hydrobloc P), 24 (Hydrobloc M, tabela raster) e 28 (Movitec). Transcrição da tabela por coordenadas dos cabeçalhos H e das células Q; inspeção dos quadros renderizados. Firebloc 3500 rpm, Megabloc 3450/1750 rpm, 60 Hz. Não extrapolar curva principal. Não preencher células vazias. Identidade: família, modelo, potência, rotação e rotor. Conservar referência de todas as páginas no JSON.
- Triagem principal: 137 configurações distintas após reunião das continuações; 17 excluídas por conflito de altura máxima, curva não estritamente decrescente, rotor com barra sem identificação inequívoca, menos de dois pontos, altura máxima incompatível ou potência hidráulica ideal igual/superior à nominal. Não corrigir por suposição. Exemplo de conflito: 040-025-160 5 cv Ø169 mm, 58/59 mca, p.18/19; 050-032-160 10 cv Ø174 mm, 49/58 mca. O caso 125-080-200 5 cv Ø180 mm a 1750 rpm foi rejeitado pelo limite físico de potência. A lista de 120 restantes não é uma homologação.
- Seleção da subamostra: preservar configurações Firebloc válidas e vencedoras econômicas KSB (menor potência, menor excedente de altura, ID estável) na grade Q=100–2000 L/min de 25 em 25, H=10–150 mca de 1 em 1; incluir os dez casos de referência e vencedoras nos pontos tabulados dentro da faixa. Resultado 105 principais; 636 pontos positivos. Os 15 registros válidos não priorizados não alteram os vencedores nem a cobertura da grade testada. Fora da faixa de triagem ou entre os pontos testados, não se garante equivalência a todo o catálogo. Configurações continuam candidatas preliminares; validar edição, disponibilidade, motor e curva de operação real.
- Jockey: 29 configurações de baixa vazão ou recortes próximos à altura máxima triados (Hydrobloc P, Hydrobloc M, Movitec V 2). A seleção usa o critério existente: referência abaixo da altura máxima, vazão positiva na referência, até 20 L/min na banda inferior de 10 mca. Pressões 20–250 mca a cada 0,25 mca e referências das principais cadastradas. Quatro vencedoras KSB: P 500 0,5 cv; P 1000 0,9 cv; Movitec V 2/14 e V 2/18, 3 cv. São 36 pontos positivos. Não afirmar que a triagem analisou todas as 76 configurações preliminares de jockey. Não há KSB compatível na referência de 81 mca nesse recorte.
- A altura máxima KSB não é medida explicitamente como shut-off nas tabelas. Usada apenas como referência preliminar, com aviso na seleção principal, jockey, resumo e automação. Para jockey, o trecho até Q=0 é hipótese linear conforme lógica anterior Thebe; requer curva real, não é dado medido. Não se atribui a KSB limite de sucção dos demais fabricantes. Pressão máxima de sucção em bar não equivale à altura geométrica de aspiração.

## NPSH

`CatalogoBOMBA_KSB.pdf`, manual A2740/42/44.4 P/E/S/5, PDF p.2: acréscimo de pelo menos 0,5 m aos valores lidos nas curvas. P.48 impressa (PDF p.50): tamanho 50-250, 1750 rpm, rotor 260 mm; correspondência preliminar com Housing p.20, Megabloc 080-050-250 10 cv, 1750 rpm, Ø260 mm. Leitura gráfica aproximada entre 15 e 60 m³/h. Associada exclusivamente pelo ID `ksb-megabloc-080-050-250-1750-10-260`. Não extrapolar nem atribuir o NPSHr a outros rotores, rotações ou modelos. Curvas antigas e tabela comercial não representam certificação da equivalência; confirmar versão, disponibilidade e NPSHr atual com fabricante. A margem inclusiva de 0,5 m só vale para esta referência. As demais KSB têm NPSHr e margem de fabricante pendentes, sem herdar 0,6 m Schneider ou 1 m Thebe. Critério normativo permanece independente. Não foram digitalizadas curvas de potência absorvida ou rendimento neste pacote.

## Cobertura e economicidade

63 principais e 18 jockey da base mantidas; novos totais 168 e 22. Na grade de 10.857 pontos, cobertura global 6.908 → 6.935, 27 pontos adicionais, 970 pontos com menor potência nominal; cobertura KSB 2.648. Sem regressão da cobertura anterior. Resultados apenas de compatibilidade Q/H, não de aprovação, custo de aquisição ou eficiência energética. Preservada escolha explícita compatível.

| Q L/min | H mca | Antes cv | KSB cv | Depois cv |
|---:|---:|---:|---:|---:|
|100|20|0,75|2|0,75|
|200|30|3|4|3|
|200|50|5|7,5|5|
|300|45|5|7,5|5|
|400|67,198|15|12,5|12,5|
|600|45|10|12,5|10|
|800|55|20|—|20|
|1200|65|40|—|40|
|1500|70|40|—|40|
|1800|65|40|—|40|

C-3 de referência: KSB Megabloc 050-032-200, 3450 rpm, 12,5 cv, Ø193 mm, H=70 mca a 24 m³/h; altura máxima 72 mca (shut-off não confirmado), Housing p.19. NPSHr desta configuração não cadastrado. Escolha Schneider do exemplo salvo continua preservada até opção explícita pela KSB.

## Validação e continuidade

`npm test`: 827/827 aprovados em Node 22.16.0, 7 novos testes. O Astro e o projeto exigem Node mais recente (projeto >=24); dependências indisponíveis no cache, `npm ci --offline` não completou. Build/check e validação visual real pendentes no ambiente do usuário. Verificar persistência JSON, seleção dos três fabricantes, avisos, simulação e resumo. Não alterar dist nem package-lock. Próximos passos propostos: v0.17.15.4 Dancor, v0.17.15.5 revisão multifabricante, v0.17.16 memoriais reais, v0.17.17 PDF, v0.18 consolidação. Não publicar antes da validação.
