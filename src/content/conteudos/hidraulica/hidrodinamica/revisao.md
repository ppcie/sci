---
title: "Hidrodinâmica"
description: "Vazão, velocidade, continuidade e regimes de escoamento."
area: "hidraulica"
module: "hidrodinamica"
slug: "revisao"
order: 1
type: "aula"
tool: "velocidade"
---

## Objetivo da revisão

Vazão, velocidade, continuidade e regimes de escoamento. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 3.1. Conceito de escoamento

Escoamento é o movimento de um fluido. O campo de velocidades pode variar no espaço e no tempo. Em instalações de incêndio, o objetivo usual é transportar água com vazão e pressão suficientes no ponto de uso.

## 3.2. Escoamento permanente e transiente

No escoamento permanente, as propriedades em cada posição não variam no tempo. No transiente, variam, como durante partida de bombas ou fechamento de válvulas. As equações estacionárias não descrevem diretamente golpe de aríete.

## 3.3. Escoamento em condutos forçados

Conduto forçado é uma tubulação cuja seção está inteiramente preenchida pelo fluido e cujo escoamento é governado por diferenças de energia. A pressão pode ser superior ou inferior à atmosférica.

## 3.4. Área da seção transversal de uma tubulação

Para tubo circular, $A=\pi D^2/4$. Use o diâmetro interno, não o nominal. Em um tubo de 50 mm internos, a área é aproximadamente 0,001963 m².

## 3.5. Velocidade de escoamento

A velocidade média é a vazão dividida pela área: $v=Q/A$. O perfil local de velocidade não precisa ser uniforme. O cálculo de perdas normalmente usa a velocidade média.

## 3.6. Relação entre vazão, velocidade e área

$$Q=Av$$

Para água incompressível, a vazão volumétrica em um trecho sem derivações é constante em regime permanente. Ao reduzir o diâmetro mantendo a vazão, a velocidade aumenta proporcionalmente a $1/D^2$.

## 3.7. Equação da continuidade

A conservação de massa em regime permanente exige $\sum \dot m_{in}=\sum \dot m_{out}$. Em um conduto sem derivações com líquido incompressível, $A_1v_1=A_2v_2$.

## 3.8. Distribuição de vazões em ramificações

Em uma ramificação sem acúmulo de água, $Q_{entrada}=\sum Q_{saídas}$. Uma linha que recebe 600 L/min e fornece 250 L/min em um ramal conduz os 350 L/min restantes ao outro, se não houver outras saídas.

## 3.9. Regimes de escoamento laminar, de transição e turbulento

O escoamento laminar apresenta movimento ordenado; no turbulento há flutuações e mistura intensa. Para tubos circulares, regimes usuais: laminar abaixo de Re ≈ 2300, transição entre aproximadamente 2300 e 4000 e turbulento acima de 4000. As fronteiras são aproximadas.

## 3.10. Número de Reynolds

O número de Reynolds é $Re=\rho vD/\mu=vD/\nu$, adimensional. Ele compara efeitos de inércia e viscosidade. Para água a 20 °C, $D=0{,}05$ m e $v=2$ m/s, $Re\approx100000$, indicativo de escoamento turbulento.

## Exemplo resolvido e exercício

**Problema.** Um tubo de 65 mm de diâmetro interno transporta 400 L/min. Determine a velocidade média.

<details><summary>Ver resolução</summary>

$$Q=0{,}006667\,\mathrm{m^3/s},\quad A=\frac{\pi(0{,}065)^2}{4}$$

$$v\approx2{,}01\,\mathrm{m/s}$$

</details>

**Exercício.** Para a mesma vazão, quanto vale a velocidade se o diâmetro interno for 100 mm?

<details><summary>Conferir resposta</summary>

Aproximadamente 0,85 m/s.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
