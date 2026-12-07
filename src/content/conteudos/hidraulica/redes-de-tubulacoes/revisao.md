---
title: "Redes de tubulações"
description: "Associação de tubulações e balanços de massa e energia."
area: "hidraulica"
module: "redes-de-tubulacoes"
slug: "revisao"
order: 1
type: "aula"
tool: "paralelo"
---

## Objetivo da revisão

Associação de tubulações e balanços de massa e energia. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 7.1. Tubulações em série

Em tubulações em série sem derivações, a mesma vazão atravessa todos os trechos em regime permanente. As perdas de carga somam-se ao longo do percurso.

## 7.2. Tubulações em paralelo

Tubulações em paralelo ligam os mesmos nós. Para ramos passivos, a diferença de carga total entre os nós é comum, e a vazão total é a soma das vazões de cada ramo. As vazões dependem das resistências, não apenas do número de ramais.

## 7.3. Redes ramificadas

Uma rede ramificada distribui água em caminhos sem circuitos fechados. A vazão de cada trecho é obtida a partir das demandas a jusante e do balanço de massa, quando estas são conhecidas.

## 7.4. Redes em malha

Uma rede em malha possui circuitos fechados e caminhos alternativos. Além dos balanços de massa nos nós, é preciso satisfazer a conservação de energia nos circuitos; as vazões podem exigir solução iterativa.

## 7.5. Conservação de massa nos nós da rede

Em regime permanente, sem acúmulo no nó, $\sum Q_{in}-\sum Q_{out}=q_d$, sendo $q_d$ a demanda retirada do nó. Use uma convenção de sinais consistente.

## 7.6. Distribuição de vazões e pressões

As vazões e pressões são acopladas pelas relações de perda de carga, pelas condições de contorno e pelas demandas. Em saídas dependentes de pressão, como orifícios, a própria vazão varia com a pressão local.

## 7.7. Simultaneidade de funcionamento

A simultaneidade é a seleção de saídas que operam juntas no cenário estudado. O cenário de dimensionamento deve ser definido pelas regras aplicáveis e pelo projeto; não se deduz apenas da física.

## 7.8. Identificação dos pontos hidraulicamente mais desfavoráveis

O ponto mais desfavorável não é necessariamente o mais distante em planta. Desnível, diâmetros, acessórios, demandas simultâneas e perdas podem tornar outro ponto crítico. Compare os cenários relevantes.

## 7.9. Determinação do percurso hidráulico de cálculo

Identifique fonte, nós, trechos, cotas, vazões e saídas. Aplique o balanço de energia ao percurso, incluindo perdas e carga adicionada por bombas. Em malhas, a solução deve considerar todos os caminhos acoplados.

## Exemplo resolvido e exercício

**Problema.** Dois ramais passivos paralelos possuem relações $h_1=R_1Q_1^2$ e $h_2=R_2Q_2^2$. A vazão total é 300 L/min e $R_2=4R_1$.

<details><summary>Ver resolução</summary>

Como $h_1=h_2$, $Q_1=2Q_2$. Então $3Q_2=300$, resultando em $Q_1=200$ e $Q_2=100$ L/min.

</details>

**Exercício.** Se as resistências forem iguais, como se divide a mesma vazão?

<details><summary>Conferir resposta</summary>

150 L/min em cada ramal, para as hipóteses do modelo.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
