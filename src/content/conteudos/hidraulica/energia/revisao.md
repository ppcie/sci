---
title: "Energia nos sistemas hidráulicos"
description: "Conservação de energia, Bernoulli e cargas hidráulicas."
area: "hidraulica"
module: "energia"
slug: "revisao"
order: 1
type: "aula"
tool: "energia"
---

## Objetivo da revisão

Conservação de energia, Bernoulli e cargas hidráulicas. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 4.1. Princípio da conservação da energia

A energia não é criada nem destruída; pode ser transferida ou transformada. O balanço mecânico de um escoamento considera energia de posição, pressão, movimento, trabalho de máquinas e dissipação.

## 4.2. Energia potencial gravitacional

Energia potencial gravitacional de uma massa é $E_g=mgz$, em relação a um plano de referência. Por unidade de peso, a carga de posição é $z$, em metros.

## 4.3. Energia de pressão

A energia associada ao trabalho de pressão por unidade de massa é $p/\rho$; por unidade de peso é $p/(\rho g)$. Não confundir pressão (Pa) com carga de pressão (m).

## 4.4. Energia cinética

A energia cinética de uma massa é $E_c=mv^2/2$. Na equação de energia, a carga cinética é $v^2/(2g)$ quando se adota perfil uniforme ou fator de correção unitário.

## 4.5. Carga de posição, carga de pressão e carga cinética

A carga mecânica total é $H=z+p/(\rho g)+\alpha v^2/(2g)$, com $\alpha$ fator de correção cinética. Todas as parcelas são expressas em metros de fluido. O datum de posição e a referência de pressão devem ser consistentes.

## 4.6. Equação de Bernoulli para fluidos ideais

Para escoamento permanente de fluido incompressível e invíscido ao longo de uma linha de corrente, sem trabalho de máquinas:

$$z_1+\frac{p_1}{\rho g}+\frac{v_1^2}{2g}=z_2+\frac{p_2}{\rho g}+\frac{v_2^2}{2g}$$

A forma não inclui perdas nem bombas.

## 4.7. Equação da energia aplicada a fluidos reais

Para uma instalação real em regime permanente, com fator cinético unitário e sem turbina:

$$z_1+\frac{p_1}{\rho g}+\frac{v_1^2}{2g}+H_b=z_2+\frac{p_2}{\rho g}+\frac{v_2^2}{2g}+h_L$$

$H_b$ é a carga adicionada pela bomba e $h_L$ a perda total. Havendo turbina, subtraia a carga extraída do lado de entrada.

## 4.8. Linha piezométrica e linha de energia

A linha piezométrica representa $z+p/(\rho g)$. A linha de energia acrescenta a carga cinética. Em trechos passivos, a energia total diminui no sentido do escoamento; uma bomba pode elevá-la.

## 4.9. Pressão estática e pressão residual durante o escoamento

Pressão estática é a pressão local do fluido, inclusive quando em movimento. Na terminologia de ensaios de incêndio, costuma-se chamar pressão estática a leitura sem descarga e pressão residual a leitura durante uma descarga especificada. Registre a vazão e o ponto de medição ao comparar leituras.

## 4.10. Energia adicionada por uma bomba hidráulica

Uma bomba fornece carga ao fluido. A potência hidráulica é $\mathcal P_h=\rho gQH_b$. A carga requerida depende do desnível, da pressão desejada no ponto final, das velocidades e das perdas de carga.

## Exemplo resolvido e exercício

**Problema.** A superfície de um reservatório aberto está 5 m abaixo de uma saída que exige 25 m de carga de pressão. A carga cinética na saída é 1 m e as perdas são 7 m. Determine a carga adicionada pela bomba, desprezando a velocidade na superfície.

<details><summary>Ver resolução</summary>

$$H_b=5+25+1+7=38\,\mathrm m$$

A pressão na superfície aberta é zero manométrica. As condições de pressão são hipotéticas, não critérios normativos.

</details>

**Exercício.** Se a perda aumentar para 10 m, mantendo as demais hipóteses, determine a carga.

<details><summary>Conferir resposta</summary>

41 m.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
