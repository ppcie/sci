# v0.17.5 — Perdas de carga no recalque

- Reutiliza o catálogo de singularidades e materiais da sucção, o motor Hazen-Williams da IT 03 Parte II (5.8.7) e a interface KaTeX da v0.17.4.2.
- Sucção e recalque têm formulários e chaves de sessão independentes. Não altera o catálogo de tubulações nem o motor de enquadramento.
- Método inicial simplificado do memorial: percurso único de recalque, com material, diâmetro interno e vazão total do cenário constantes. Para dois jatos simples, usa a vazão total de referência ao longo do percurso; não representa equilíbrio hidráulico real da rede. Não some ramais paralelos.
- Ampliação gradual no recalque: Le = 12 × diâmetro interno do recalque (m), critério didático adotado pelo usuário, não exigência expressa da IT. Redução no recalque e ampliação na sucção continuam manuais. Para DN400 e peças sem coeficiente, exige valor e fonte técnica.
- A perda total não equivale à altura manométrica. Altura geométrica, pressão disponível e validações completas são etapas futuras. Os resultados de velocidade permanecem separados.
- Próxima etapa: altura geométrica total e altura manométrica.
