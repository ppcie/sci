# v0.17.3 — Interface horizontal de tubulações

- Sucção acima; recalque abaixo. Seletores lado a lado em telas amplas, adaptáveis no celular.
- Seção transversal em SVG nativo: raio interno proporcional a Di/De. Sem escala entre bitolas.
- Espessura, diâmetros, velocidade, limite e estado no mesmo cartão, atualizados sem botão Calcular.
- Preserva catálogo de 30 combinações, filtros DN, ressalva DN50, regras de vazão e velocidade, seleção de reservatório e armazenamento schema 3.
- Não aplica limite de 3,35 mm (fundamentação não confirmada). Nenhuma homologação mecânica automática.
- Nenhum campo novo. Materiais, conexões e perdas de carga ficam para próxima etapa.
- Validação local: rodar npm test, npm run build e npm run dev; verificar as duas seleções, a troca de Schedule, a restauração após recarregar e a apresentação móvel.
