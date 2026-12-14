# v0.17.4.1 — Simplificação da sucção

- Retira cartões repetidos de vazão e bitola e transfere a explicação de percurso único para Memória de cálculo e referências.
- Retira checkbox e sua persistência. O estado `completo` indica somente que o cálculo numérico é possível; não atesta completude física ou aprovação normativa. Lista vazia exibe aviso de perda localizada zero.
- Redução gradual: Le = 6 × Di da sucção em metros. Usa o diâmetro interno calculado pelo catálogo, não o DN; ignora valores manuais antigos.
- Ampliação gradual: helper reutilizável Le = 12 × Di do recalque em metros, para a próxima etapa. Na sucção, a ampliação continua manual e requer referência. Esses multiplicadores são critérios didáticos/de projeto definidos pelo responsável pelo portal, não afirmações de exigência da IT.
- Mantidos catálogo comercial, coeficientes tabelados, Hazen-Williams, seleção de peças e armazenamento de sessão. Peças não tabeladas continuam a requerer valor e fonte técnica.
- Instalação somente sobre a v0.17.4 reconhecida, na branch enquadramento-normativo, com backup.
