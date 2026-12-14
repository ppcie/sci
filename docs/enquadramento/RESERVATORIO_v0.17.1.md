# v0.17.1 — Caracterização do reservatório

- Base: v0.17, branch `enquadramento-normativo`, SCI v0.13.0.
- Três configurações gráficas: superior, mesmo piso (sucção horizontal), inferior. Os SVGs são conceituais, sem escala; o recalque ilustrado não fixa a geometria da rede.
- A configuração é salva em sessionStorage vinculada aos dados de partida. Um novo contexto não reutiliza a configuração anterior. A escolha não implica dimensionamento.
- Convenção: Hs = zB − zNA,min. Hs negativo favorece a bomba; positivo desfavorece. A água acima do eixo no desenho intermediário não significa Hs=0, e o nível ilustrado não representa um nível mínimo medido. Todos os casos iniciam com alturaSucaoM=null.
- A classificação normativa da sucção é separada da geometria e será avaliada conforme IT 03 Parte II, item C.1.12; os limites de velocidade (5.8.8) e NPSH (5.8.12) são etapas futuras.
- O método determinístico de carga de incêndio (v0.16) permanece adiado. As ocupações mistas e subsidiárias continuam fora do escopo inicial.
- Próxima etapa: cotas de sucção e recalque, antes do dimensionamento de diâmetros. Alimentação exclusivamente por gravidade ainda não implementada.
