---
title: "Escoamento através de orifícios"
description: "Descarga por orifícios, esguichos e chuveiros automáticos."
area: "hidraulica"
module: "orificios"
slug: "revisao"
order: 1
type: "aula"
tool: "fator-k"
---

## Objetivo da revisão

Descarga por orifícios, esguichos e chuveiros automáticos. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 6.1. Teorema de Torricelli

Para um reservatório grande aberto, descarga à atmosfera e perdas desprezíveis, a velocidade ideal de saída de um orifício a profundidade $h$ é $v=\sqrt{2gh}$. É uma aplicação de Bernoulli.

## 6.2. Relação entre pressão e velocidade de descarga

Se a diferença de pressão disponível for convertida em energia cinética ideal, sem desnível adicional, $v=\sqrt{2\Delta p/\rho}$. Use a diferença de pressão entre montante e jusante; a pressão absoluta isolada não determina a velocidade.

## 6.3. Coeficiente de descarga

O coeficiente de descarga $C_d$ corrige o produto da área geométrica pela velocidade ideal, considerando efeitos de contração e perdas. Deve ser compatível com a geometria e as condições de ensaio.

## 6.4. Vazão através de orifícios

$$Q=C_d A\sqrt{2\Delta p/\rho}$$

Para descarga incompressível quase estacionária, com diferença de pressão positiva e condições compatíveis com o coeficiente adotado. Para um reservatório aberto, pode-se substituir $\Delta p$ por $\rho gh$ no modelo correspondente.

## 6.5. Relação entre pressão e vazão nos esguichos

Para um esguicho de geometria fixa, a vazão tende a variar aproximadamente com a raiz quadrada da pressão diferencial disponível. Em esguichos reguláveis ou automáticos, consulte suas curvas características; o modelo de orifício fixo pode não ser adequado.

## 6.6. Fator K dos chuveiros automáticos

Em chuveiros automáticos, usa-se frequentemente $Q=K\sqrt p$, com $K$ especificado pelo fabricante. Se $Q$ estiver em L/min e $p$ em bar, $K$ deve ter unidade L/min/√bar. Não misture valores de K de sistemas de unidades diferentes.

## 6.7. Influência da pressão disponível na vazão de descarga

Para K constante, quadruplicar a pressão diferencial duplica a vazão. Em uma rede, elevar a vazão também aumenta as perdas e altera a pressão disponível; o balanço precisa ser resolvido de modo consistente.

## Exemplo resolvido e exercício

**Problema.** Um chuveiro hipotético tem K = 80 L/min/√bar. Determine a vazão a 2,25 bar de pressão diferencial.

<details><summary>Ver resolução</summary>

$$Q=80\sqrt{2{,}25}=120\,\mathrm{L/min}$$

O valor K é ilustrativo e não especifica um chuveiro real.

</details>

**Exercício.** Determine a pressão para 160 L/min usando o mesmo K.

<details><summary>Conferir resposta</summary>

$p=(160/80)^2=4$ bar.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
