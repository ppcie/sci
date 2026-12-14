# v0.17.8 — Banco piloto e seleção preliminar de bombas

Base: versão v0.17.7.4 aprovada. Catálogo Schneider Tabela de seleção 2025, páginas 59–60, sete configurações BPI e 68 pontos H × Q, com faixas proibidas e células ausentes preservadas. Dados de vazão do catálogo válidos para sucção de 0 mca. O banco é independente da interface e pode ser expandido.

A seleção usa a vazão e a altura manométrica calculadas anteriormente, sem novos campos. Filtra a altura disponível na vazão requerida, por interpolação linear entre pontos publicados contíguos, sem extrapolação. Ordena por menor potência nominal, menor excedente de altura e identificador. O cálculo de potência pelo manual permanece como estimativa distinta; não é filtro de potência real. A menor potência nominal é um critério econômico preliminar, não prova de menor custo total. A comparação completa fica recolhida. O SVG mostra somente a curva candidata e o ponto requerido; não confundir com a interseção da curva do sistema. Animação de traçado, guias e ponto, com botão de repetição e respeito a prefers-reduced-motion. Nenhuma curva complementar foi inventada.

Exemplo: Q=400 L/min (24 m³/h), H=67,198 mca. BPI BC-23 R 1¼, 12,5 cv: 63,20 mca, insuficiente; 15 cv, rotor 208 mm: 71,52 mca, candidata; excedente de 4,322 mca. Dados incompletos, velocidade inadequada ou altura não positiva suspendem a sugestão. Sem candidata no banco, consultar outros modelos.

Pendências: curva real de NPSH requerido, potência absorvida, rendimento, verificação de pressões, limites de sucção, condições de operação e demais requisitos normativos. Altura máxima de sucção do catálogo armazenada para etapa futura, sem inferir NPSHr. Não usar a triagem como seleção definitiva.

Testes: node --test tests/dimensionamento-selecao-bombas.test.mjs. Validar também npm test, npm run build e npm run dev no ambiente SCI. Conferir o caso de referência, alterar altura para uma seleção diferente, apagar altura, testar ausência de candidata, abrir comparação, repetir animação, visualizar em smartphone. Motor de potência e cálculos anteriores preservados.
