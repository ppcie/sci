# v0.17.9 — Simulador de sucção

- Herda candidata do banco piloto, vazão e perda nominal na sucção.
- Slider de −5 a +10 m (0,5 m), com SVG dinâmico. Cenário independente; não muda os dados de dimensionamento anteriores. Valores iniciais ilustrativos: −2, 0 ou +2 m, conforme posição.
- Hs = z_bomba − z_NA mínimo. Perda150 = perda nominal × 1,5^1,85 (mesma tubulação).
- Hipóteses: reservatório aberto, nível do mar, água a 25 °C, Hatm = 10,33 mca, Hvap ≈ 0,323 mca.
- IT 03-II 5.8.12: cálculo do disponível a 150% da vazão, NPSHd ≥ NPSHr. C.1.12: referência X e Figura C1 requerem avaliação separada.
- Schneider 2025 pp. 4, 59–60, 96: limite geométrico de referência e margem de 0,6 mca. Não comparar soma Hs + perdas diretamente aos 8 m como requisito comprovado; não inferir NPSHr do limite geométrico. Sem curva de NPSHr não há aprovação definitiva.
- A animação da curva e o motor de seleção permanecem intactos. Persistência do slider por contexto e posição em sessionStorage; não garante recuperação após fechar o navegador. Exportação/armazenamento persistente do projeto pendente.
- Próximas etapas: NPSHr real, condições ambientais efetivas, curva do sistema e ponto de operação, memorial.
