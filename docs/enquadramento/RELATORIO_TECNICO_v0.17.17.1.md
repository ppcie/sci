# SCI v0.17.17.1 — Gerador de relatório técnico em PDF

Base: v0.17.16.2.2. Referência visual: Modelo 02.1 — Bomba CAD, aprovado em 14/12/2026.

- Botão no final do resumo abre uma nova aba com os dados atuais.
- Impressão nativa do navegador (A4), destino Salvar como PDF. Sem bibliotecas adicionais ou transmissão de dados.
- Equações LaTeX convertidas pelo KaTeX já instalado em MathML nativo. Recomenda-se Chrome/Edge atualizado; habilitar gráficos de fundo e evitar cabeçalhos/rodapés automáticos do navegador.
- Esquema conceitual, SVGs de singularidades, curvas comerciais, NPSH, jockey, automação, conclusão e referências. O número de páginas depende dos dados.
- Não modifica os motores de cálculo, bancos de bombas, persistência JSON ou enquadramento. Resultados preliminares e dados ausentes explicitados. O relatório não constitui memorial oficial, aprovação nem licenciamento.

## Validação

Foram executados os 858 testes existentes e os sete testes novos do módulo. A prévia HTML com o exercício C-3 foi renderizada alternativamente em seis páginas A4, com equações em texto de teste; o Chromium do ambiente não iniciou o subsistema gráfico. Build Astro, integração real do KaTeX e exportação pelo navegador do usuário permanecem pendentes de validação local.

## Teste local

Carregar o exemplo de referência, conferir vazão de 400 L/min, altura 67,198 mca, NPSHd 4,344 mca no cenário de 3,5 m, bomba Schneider 15 cv e jockey Thebe 0,5 cv. Gerar o relatório. Conferir números, diagrama CAD, equações, paginação e salvar em PDF. Testar também acesso direto, reservatório elevado e dados incompletos.
