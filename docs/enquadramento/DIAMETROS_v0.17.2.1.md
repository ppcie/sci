# v0.17.2.1 — Sequência de cálculo revisada

- Base v0.17.2, branch enquadramento-normativo. Os três SVGs e o enquadramento são preservados.
- Referência didática: Questão aula dia 04-08, páginas 1–4. Nesta etapa só se determinam diâmetros e velocidades. Não se solicita Hs, Hr ou Hg. O exercício adota 400 L/min, 75 mm na sucção e 63 mm no recalque. O título do PDF não substitui a análise da posição real da bomba.
- Limites preliminares: 3 m/s para reservatório superior, 2 m/s conservadores para intermediário e inferior; 5 m/s no recalque. IT 03 Parte II 5.8.8 e 5.8.9; verificação de C.1.12 pendente. Não é aprovação de projeto.
- Comprimentos reais incluem segmentos verticais e horizontais; as perdas de carga serão calculadas nas etapas seguintes. Hg é desnível líquido entre a referência de água e o hidrante de cálculo, solicitado diretamente na etapa de altura manométrica. Hs = zB − zNA será medido para NPSH, não inferido do piso ou do comprimento da sucção. Hs = 0 do SVG intermediário é apenas hipótese gráfica.
- Sequência: diâmetros → material/conexões/comprimentos e perdas na sucção → perdas no recalque → Hg → Hman → potência → NPSH → memorial. Os valores antigos de altura não são reutilizados implicitamente. Mantêm-se as funções geométricas anteriores e seus testes para futura utilização.
- Sessão schema 2 preserva apenas índice, diâmetros e vazão Tipo 5, vinculados ao contexto e posição. Migra os quatro campos válidos da sessão schema 1.
- Dados de teste do exercício devem ser recalculados antes da homologação; nenhum valor de perda de carga foi incorporado nesta revisão.
