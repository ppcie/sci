# v0.17.7.1 — Potência automatizada

Fonte: AZEVEDO NETTO; FERNANDEZ Y FERNANDEZ; ARAUJO; ITO. Manual de Hidráulica, 8ª edição. Editora Edgard Blücher, p. 271–272, itens 11.4–11.5 (imagens fornecidas pelo usuário). Tabelas de rendimentos medianos para bombas centrífugas de 1.750 rpm e motores de determinado fabricante; não constituem requisito da IT nem curva de uma bomba específica.

- Interpolação linear entre pontos tabulados. Q em L/s. Abaixo de 5 L/s, 52% é hipótese ilustrativa de fronteira, não extrapolação nem garantia de conservadorismo. Acima de 200 L/s, bloqueia a estimativa. Não usa 67% global como rendimento isolado da bomba.
- Margens em função da potência no eixo convertida em HP; nos limites exatos usa a maior margem. Seleção preliminar pela série em HP da p. 271, convertendo a cv para o memorial. HP ≠ cv. Potência nominal atual depende de fabricante.
- Rendimento elétrico interpolado pela potência nominal, sem extrapolação; estimativa elétrica somente em carga nominal, não consumo no ponto de operação. Não influencia a potência mecânica da bomba.
- Remove os dois campos manuais da interface; a memória KaTeX conserva valores, referências e hipóteses. Mantém motor anterior e testes para compatibilidade, sem utilizar entradas antigas da sessão.
- A escolha definitiva depende da curva Q × H, potência absorvida, rendimento real, NPSH e requisitos da IT. Verificação das velocidades preservada. Não há seleção de modelo ou homologação de projeto.
