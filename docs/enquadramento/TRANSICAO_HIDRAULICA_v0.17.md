# v0.17 — Integração hidráulica (incremento 1)

- Base: v0.15.1 homologada localmente pelo usuário. v0.16 (calculadora determinística de carga de incêndio) adiada por decisão do usuário; preservar a metodologia do Anexo C para futura implementação. Casos que dependem dela continuam sujeitos a análise complementar, sem carga inventada.
- Ocupação única permanece no escopo inicial. Ocupações mistas e subsidiárias e REN-08 permanecem adiadas.
- Cada alternativa exigida em um enquadramento preliminar tem botão Dimensionar rede. O clique seleciona seu tipo; os parâmetros são enviados sem nova digitação via sessionStorage, na mesma aba. Contexto versionado, sem dados pessoais, sem servidor. A página de destino valida estrutura; a sessão não constitui fonte normativa nem proteção contra alteração manual dos dados.
- Tipo 4: configurações preservadas separadamente. Tipo 5: não multiplicar automaticamente a vazão da válvula por dois. Cenário de dois jatos não é vazão final da bomba.
- Resultado pendente: não permite transferência; não exigido: não oferece botão. Notas pendentes permanecem visíveis. O botão não certifica o enquadramento.
- Próximas etapas: reservatório/abastecimento, dados geométricos, continuidade e diâmetros, perdas de carga, altura manométrica, bomba e verificações. Não implementadas neste incremento.
- Rota nova: /ferramentas/dimensionamento-hidrantes/. Nenhuma alteração no menu, na página inicial, nas bases normativas, nos motores existentes ou nos módulos de hidráulica.
