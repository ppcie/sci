# SCI v0.17.16.2 — Catálogo ilustrado de singularidades

14/12/2026. Base: v0.17.16.1.2 aprovada visualmente.

## Decisões
- Seletor ilustrado de sucção e recalque: SVGs conceituais de fundo transparente, nome textual e direção do escoamento. O mesmo desenho aparece na opção, na seleção e na peça adicionada. Outra singularidade não tem desenho.
- 17 opções novas (16 ilustradas). Permanecem os três tês e as denominações retenção leve (horizontal) e pesada (vertical), conforme convenção da interface solicitada pelo usuário. A orientação admissível real depende da especificação do fabricante; não é regra universal.
- Para novas inclusões, somente cotovelo 90° raio curto e curva 90° R/Ø 1, de maior comprimento equivalente dentre as respectivas categorias em todas as nove bitolas tabeladas. Também deixam de aparecer as opções de 45°. A representação de 90° é um critério de simplificação conservadora do catálogo, não equivalência geométrica entre conexões nem comprovação de segurança integral.
- Os cinco IDs retirados do seletor permanecem no motor, nos desenhos e na persistência: projetos anteriores preservam o cálculo e exibem identificação de peça de dimensionamento anterior. Nenhuma migração automática.
- As tabelas, as equações e os critérios hidráulicos existentes permanecem inalterados. Não se alteraram os dois valores divergentes da tabela 7.6 de Azevedo Netto identificados na discussão (curva R/D 1,5 em 3 pol e retenção leve em 4 pol); revisão específica pendente de decisão, evitando alterar resultados anteriores sem autorização. Sem extrapolação de bitolas.
- Nenhuma das propostas adiadas em 09_PENDENCIAS_DIMENSIONAMENTO.md foi incorporada. Próximo marco previsto: v0.17.17, relatório PDF.

## Validação
- 858 testes Node aprovados (854 anteriores + 4 novos); Node 22.16.0.
- Sintaxe TypeScript da página verificada com transpileModule.
- Chromium: teste isolado com trechos reais de HTML, CSS e JS do seletor/cartões e motores existentes (seleção, quantidade, SVG, remoção, recuperação de peça legada, opção manual sem imagem, teclado e largura de 375 px). Não equivale a build ou teste integral de Astro.
- Build, conferência da página completa e uso de JSON salvo no navegador local permanecem pendentes.
