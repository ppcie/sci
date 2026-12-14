# v0.17.7.2 — Série comercial de potência em cv

- Substitui a série histórica em HP do Manual de Hidráulica na seleção nominal pela lista fornecida pelo usuário em 11/12/2026: 1/4, 1/3, 1/2, 3/4, 1, 1,5, 2, 3, 4, 5, 7,5, 10, 12,5, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 175 e 200 cv.
- A série é compartilhada entre o cálculo anterior e o automatizado. Adota o menor valor comercial >= potência de projeto em cv, sem arredondamento intermediário. Acima de 200 cv, não sugere potência nominal; consultar fabricante. Nenhum valor extra é presumido.
- Preserva os rendimentos, a interpolação, os acréscimos do manual (faixas em HP, conversão interna) e as verificações hidráulicas. Rendimento elétrico interpolado pelo equivalente em HP da potência nominal escolhida em cv, sem extrapolação.
- Interface e memória apresentam a potência comercial em cv (1/3 exato quando aplicável). A escolha é preliminar e não substitui a curva da bomba e as verificações de potência absorvida, NPSH e adequação normativa.
- Instalação incremental a partir de v0.17.7.1 na branch enquadramento-normativo. Não altera o package.json, o motor de perdas, o enquadramento ou os arquivos dist.
