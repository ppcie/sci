# v0.17.15.4.1 — Critério NPSH por fabricante

Decisão do usuário: aplicar automaticamente à bomba principal selecionada Schneider > NPSHr + 0,6; Thebe > NPSHr + 1,0; KSB ≥ NPSHr + 0,5; Dancor > NPSHr + 1,0 (mca). A margem Dancor é política conservadora do projeto, não declaração do fabricante. Para as outras marcas, a aplicação a configurações sem associação confirmada é também política de projeto, sujeita à confirmação da referência específica. A IT 03-II 5.8.12 permanece referência normativa independente (NPSHd ≥ NPSHr).

O cálculo do limite admissível de NPSHr é atualizado pela seleção, inclusive restaurada. Não se altera NPSHd, curvas, dados comerciais, critérios econômicos ou jockey. A margem não substitui NPSHr: sem curva associada ou fora do intervalo digitalizado, resultado pendente (ou desfavorável se não houver margem positiva/limite geométrico excedido). Sem extrapolação. O resumo inclui a origem do critério e o limite admissível. A simulação permanece independente da implantação real e não é homologação profissional.

Base v0.17.15.4. Instalação incremental, com verificação de hashes e backup. Build/validação no ambiente local necessários.
