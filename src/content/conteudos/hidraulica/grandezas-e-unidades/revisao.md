---
title: "Grandezas físicas e unidades de medida"
description: "Grandezas, dimensões e conversões utilizadas em instalações de incêndio."
area: "hidraulica"
module: "grandezas-e-unidades"
slug: "revisao"
order: 1
type: "aula"
tool: "conversor"
---

## Objetivo da revisão

Grandezas, dimensões e conversões utilizadas em instalações de incêndio. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 1.1. Massa e peso

Massa é uma medida da inércia de um corpo, expressa em kg. Peso é a força gravitacional, em N: $P=mg$. Uma massa de 100 kg pesa aproximadamente 981 N sob $g=9{,}81\,\mathrm{m/s^2}$. Em reservatórios, a massa de água interessa à estrutura e a altura da coluna interessa à pressão.

## 1.2. Massa específica, peso específico e densidade relativa

A massa específica é $\rho=m/V$ (kg/m³), o peso específico é $\gamma=\rho g$ (N/m³) e a densidade relativa é $d=\rho/\rho_{ref}$, adimensional. Para água, em cálculos didáticos, adota-se $\rho\approx1000\,\mathrm{kg/m^3}$ e $\gamma\approx9{,}81\,\mathrm{kN/m^3}$. Esses valores variam com a temperatura.

## 1.3. Viscosidade dinâmica e cinemática

A viscosidade dinâmica $\mu$ (Pa·s) mede a resistência ao cisalhamento de um fluido newtoniano: $\tau=\mu\,du/dy$. A cinemática é $\nu=\mu/\rho$ (m²/s). Para água próxima de 20 °C, $\nu\approx10^{-6}\,\mathrm{m^2/s}$. A viscosidade influencia o regime de escoamento e as perdas de carga.

## 1.4. Volume e vazão

Volume $V$ é medido em m³; vazão volumétrica $Q=dV/dt$ em m³/s. Para vazão constante, $V=Qt$. Um sistema que fornece 500 L/min durante 30 min consome 15.000 L. O tempo do exemplo é hipotético, não uma exigência normativa.

## 1.5. Força e pressão

Força é uma grandeza vetorial em N. A pressão média normal sobre uma área é $p=F_\perp/A$, em Pa (N/m²). Uma força de 1000 N uniformemente distribuída sobre 0,01 m² gera 100 kPa. Pressão não é sinônimo de força: a área é determinante.

## 1.6. Trabalho, energia e potência

Trabalho é a transferência de energia por ação de força ao longo de um deslocamento: $W=\int \vec F\cdot d\vec s$, em J. Potência é a taxa de transferência de energia, $\mathcal P=dW/dt$, em W. Em hidráulica, a potência ideal transmitida ao fluido é $\rho gQH$.

## 1.7. Sistemas de unidades e conversões

O SI permite utilizar kg, m, s, N, Pa e W de forma coerente. Antes de substituir valores nas equações, converta todos para unidades compatíveis. Para verificar uma equação, confira se as dimensões dos dois membros coincidem: $[p]=ML^{-1}T^{-2}$, por exemplo.

## 1.8. Unidades utilizadas nos sistemas hidráulicos de incêndio: mca, bar, psi, kPa, L/min, m³/h, cv, hp e kW

| Grandeza | Equivalência aproximada ou exata |
|---|---:|
| 1 mca (água a densidade de 1000 kg/m³, g = 9,81 m/s²) | 9,81 kPa |
| 1 bar | 100 kPa |
| 1 psi | 6,894757 kPa |
| 1 L/min | 0,06 m³/h |
| 1 m³/h | 16,6667 L/min |
| 1 cv | 0,735499 kW |
| 1 hp mecânico | 0,745700 kW |

Não confunda cv (cavalo-vapor métrico) com hp mecânico. Para comparar pressões em mca, explicite a densidade e a gravidade adotadas.

## Exemplo resolvido e exercício

**Problema.** Um sistema fornece 600 L/min. Determine a vazão em m³/s e m³/h e o volume consumido em 20 min.

<details><summary>Ver resolução</summary>

$$Q=\frac{600}{1000\cdot60}=0{,}010\,\mathrm{m^3/s}=36\,\mathrm{m^3/h}$$

$$V=600\cdot20=12000\,\mathrm L=12\,\mathrm{m^3}$$

O período é hipotético e não representa autonomia exigida por norma.

</details>

**Exercício.** Converta 250 kPa em bar e mca.

<details><summary>Conferir resposta</summary>

2,5 bar e aproximadamente 25,48 mca, adotando água e $g=9{,}81$ m/s².

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
