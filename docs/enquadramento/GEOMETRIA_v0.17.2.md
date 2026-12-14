# v0.17.2 — Geometria, diâmetros e velocidades

- Base: v0.17.1, com ajuste gráfico v0.17.1.1. Branch enquadramento-normativo.
- Mantém os três cartões de posição e a ficha normativa. O novo SVG varia a posição do hidrante e as cotas, sem escala. Os campos numéricos começam vazios; resultados ausentes não são interpretados como zero.
- Hs = zB − zNA (negativo acima; positivo abaixo); Hr = zH − zB (negativo abaixo). Hg = Hs + Hr. No mesmo piso, Hs = 0 é hipótese inicial explicitamente identificada, substituível pelo desnível do nível mínimo real. Recalque pode estar no mesmo nível. Magnitudes de desnível são positivas.
- Q de referência dos tipos 1–4 vem do cenário de dois jatos (não é a vazão final da bomba). Tipo 4 exige escolher uma alternativa sem misturar pressão e mangueira. Tipo 5 exige vazão total fundamentada pelo RT, no mínimo igual à vazão mínima da válvula dupla, sem duplicação automática. A quantidade de hidrantes e a simultaneidade real serão verificadas nas etapas seguintes.
- Q em m³/s = Q em L/min / 60.000; D interno em m = D em mm / 1000; v = Q / (πD²/4); Dmín = √(4Q/(πvmax)).
- IT 03 Parte II, itens 5.8.8, 5.8.9: limites 3 m/s em sucção positiva, 2 m/s em negativa e 5 m/s em recalque. Conservadoramente aplica 2 m/s se Hs ≥ 0; classificação completa do Anexo C, C.1.12, fica pendente. O diâmetro mínimo por velocidade não substitui mínimos normativos, requisitos de componentes, perdas de carga ou NPSH. Não há homologação de projeto.
- Rascunho vinculado ao contexto normativo e à configuração, salvo em sessionStorage; recarregar a página restaura os campos, novo enquadramento invalida rascunho. Trocar a configuração na mesma sessão conserva as magnitudes para exploração; o RT deve ajustar os dados à instalação.
- Exemplo de validação: Tipo 3, 400 L/min, Hs=-3 m, Hr=-12 m, Ds=75 mm, Dr=63 mm. Hg=-15 m; velocidades 1,509 e 2,139 m/s. Limites 3 e 5 m/s. Com Ds=63 mm, a troca para inferior supera limite conservador de 2 m/s.
- Pendências: biblioteca de materiais/conexões, comprimentos, perdas, altura manométrica, NPSH (1,5 Q nominal na sucção), bomba, memorial, cenários de gravidade e equilíbrio hidráulico.
