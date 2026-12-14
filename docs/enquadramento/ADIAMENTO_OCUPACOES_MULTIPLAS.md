# Decisão de escopo — Enquadramento v0.14.2 (11/12/2026)

A primeira versão funcional do assistente considera uma única ocupação de referência por enquadramento. A atividade deve corresponder ao uso real informado pelo usuário ou RT. CNAEs históricos, secundários ou similares são referências para identificar essa única atividade, não ocupações adicionais. A pesquisa por nome e o catálogo IBGE permanecem ativos.

## Ocupações mistas e subsidiárias — implementação adiada

- Preservar os módulos `src/lib/enquadramento/multiplas.mjs`, `multiplas.d.mts` e `tests/enquadramento-multiplas.test.mjs` da v0.14.1, bem como os pacotes v0.14 e v0.14.1.
- Retirar a seleção de múltiplas ocupações e o painel de subsidiárias do assistente público; manter a condição especial que encaminha usos múltiplos à análise complementar. Não interpretar o adiamento como dispensa normativa.
- Preservar como pendência de produto: consolidação de exigências por medida (REN-08), regras de subsidiariedade (Decreto 2.247/2022, art. 7º, §§ 3º–5º), isolamento de risco, critérios hidráulicos e de abandono por ocupação, revisão da interface e testes.
- Caso de referência para retomada: atacarejo C-2/J-4, com referência de abandono C-2 e hidráulica J-4 no cenário discutido; validar as particularidades da IT 03 e da IT 05, sem generalizar o exemplo a todas as edificações.
- Retomar após observação do uso real da ferramenta e avaliação das necessidades do público. Não reativar automaticamente as regras experimentais.

## Roadmap

Próxima etapa: v0.15 — notas, exceções e condições especiais no recorte de ocupação única. Seguem planejadas a metodologia determinística, integração hidráulica, ficha exportável, Modo Aula e homologação. Numeração do módulo independente da versão geral SCI. Manter trabalho na branch `enquadramento-normativo` até validação.
