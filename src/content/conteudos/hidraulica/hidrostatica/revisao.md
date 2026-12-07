---
title: "Hidrostática"
description: "Pressão em fluidos em repouso, colunas de água e instrumentos."
area: "hidraulica"
module: "hidrostatica"
slug: "revisao"
order: 1
type: "aula"
tool: "stevin"
---

## Objetivo da revisão

Pressão em fluidos em repouso, colunas de água e instrumentos. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 2.1. Conceito de pressão

Pressão é a força normal por unidade de área. Em um fluido em repouso, a pressão em um ponto é isotrópica; a força que atua sobre uma superfície é normal a ela.

## 2.2. Pressão atmosférica

A pressão atmosférica é exercida pelo ar. A atmosfera padrão vale 101,325 kPa, mas a pressão real depende da altitude e das condições meteorológicas. Em reservatórios abertos, ela atua na superfície livre.

## 2.3. Pressão absoluta e manométrica

Pressão absoluta é medida em relação ao vácuo; a manométrica, em relação à pressão atmosférica local: $p_{abs}=p_{atm}+p_{man}$. Uma pressão manométrica negativa não significa pressão absoluta negativa. Use pressão absoluta ao comparar com a pressão de vapor.

## 2.4. Teorema de Stevin

Para fluido homogêneo, incompressível e em repouso, com eixo $z$ positivo para cima, $dp/dz=-\rho g$. Integrando entre dois pontos, $p_2-p_1=\rho g(z_1-z_2)$. A pressão aumenta com a profundidade.

![Reservatório com profundidade h e aumento da pressão com a profundidade](/diagramas/stevin.svg)

## 2.5. Influência da altura da coluna de água

Em reservatório aberto, a pressão manométrica a profundidade $h$ é $p=\rho gh$. Para água, 10 m de desnível produzem aproximadamente 98,1 kPa em repouso. O formato do reservatório não altera a pressão no mesmo nível.

## 2.6. Princípio de Pascal

Uma variação de pressão aplicada a um fluido confinado em equilíbrio é transmitida através dele. Em um sistema ideal de dois pistões à mesma altura, $F_1/A_1=F_2/A_2$. O ganho de força é compensado pela diferença de deslocamento.

## 2.7. Vasos comunicantes

Em vasos comunicantes contendo o mesmo líquido em repouso, com superfícies sob a mesma pressão, os níveis livres se igualam. Se as pressões sobre as superfícies forem diferentes, pode existir diferença de altura.

## 2.8. Medição de pressão: manômetros, vacuômetros e manovacuômetros

Manômetros medem pressão (frequentemente manométrica), vacuômetros medem depressão em relação à atmosfera e manovacuômetros abrangem pressões acima e abaixo dela. Verifique faixa, referência, unidade, precisão e ponto de instalação.

## 2.9. Pressão de vapor da água e influência da temperatura

A pressão de vapor de saturação aumenta com a temperatura. Se a pressão absoluta local cair suficientemente, pode ocorrer vaporização. Para água próxima de 20 °C, a pressão de vapor é cerca de 2,34 kPa absolutos. Esse conceito fundamenta a análise de cavitação.

## Exemplo resolvido e exercício

**Problema.** Um reservatório aberto tem superfície livre 15 m acima de um manômetro. Qual a pressão manométrica sem escoamento?

<details><summary>Ver resolução</summary>

$$p=1000\cdot9{,}81\cdot15=147150\,\mathrm{Pa}=147{,}15\,\mathrm{kPa}$$

Equivale a 1,4715 bar. Com descarga, a leitura depende também das perdas e da energia cinética.

</details>

**Exercício.** Para 8 m de coluna de água, calcule a pressão em kPa.

<details><summary>Conferir resposta</summary>

78,48 kPa.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
