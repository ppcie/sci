---
title: "Perdas de carga"
description: "Atrito, acessórios e métodos de cálculo de perdas."
area: "hidraulica"
module: "perdas-de-carga"
slug: "revisao"
order: 1
type: "aula"
tool: "darcy"
---

## Objetivo da revisão

Atrito, acessórios e métodos de cálculo de perdas. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 5.1. Conceito físico de perda de carga

Perda de carga é a redução de energia mecânica por unidade de peso do fluido devida à dissipação. Não significa necessariamente diminuição de pressão local, pois a cota e a velocidade podem variar.

## 5.2. Atrito entre o fluido e as paredes da tubulação

A condição de não deslizamento junto à parede e os gradientes de velocidade geram tensões de cisalhamento. No escoamento turbulento, a transferência de quantidade de movimento também contribui para a resistência.

## 5.3. Influência da rugosidade, vazão, diâmetro e comprimento

As perdas dependem do comprimento, diâmetro interno, vazão, propriedades do fluido e rugosidade. Reduzir o diâmetro a vazão fixa aumenta fortemente a perda. Evite comparar tubulações apenas pelo diâmetro nominal.

## 5.4. Perdas de carga distribuídas

Perdas distribuídas ocorrem ao longo de trechos de tubulação. Para tubo de seção constante e escoamento desenvolvido, podem ser calculadas por Darcy-Weisbach com fator de atrito apropriado.

## 5.5. Equação de Darcy-Weisbach

$$h_f=f\frac{L}{D}\frac{v^2}{2g}$$

$f$ é o fator de atrito de Darcy (não o de Fanning), $L$ o comprimento, $D$ o diâmetro interno e $v$ a velocidade média. A relação vale para escoamento incompressível permanente sob as hipóteses adequadas.

## 5.6. Fator de atrito e diagrama de Moody

Em regime laminar plenamente desenvolvido em tubo circular, $f=64/Re$. Para turbulência, o fator depende de Reynolds e da rugosidade relativa $\varepsilon/D$; pode ser obtido no diagrama de Moody ou pela relação de Colebrook. O regime de transição é mais incerto.

## 5.7. Equação de Hazen-Williams

Para água em unidades SI, uma forma empírica usual é

$$h_f=10{,}67\frac{LQ^{1{,}852}}{C^{1{,}852}D^{4{,}87}}$$

com $L$ e $D$ em m, $Q$ em m³/s e resultado em m. O coeficiente $C$ é empírico; não extrapole indiscriminadamente a outros fluidos ou regimes.

## 5.8. Coeficiente de rugosidade de Hazen-Williams

O coeficiente $C$ de Hazen-Williams caracteriza a resistência empírica da tubulação. Em geral, maior $C$ significa menor perda na equação. Depende do material, estado de conservação e fonte adotada. Não é equivalente à rugosidade absoluta usada em Darcy-Weisbach.

## 5.9. Perdas de carga localizadas

Curvas, tês, reduções, entradas, saídas e válvulas introduzem perdas localizadas por mudanças de direção, seção e condições de escoamento.

## 5.10. Método dos coeficientes de perda localizada (K)

$$h_{loc}=K\frac{v^2}{2g}$$

$K$ é o coeficiente adimensional de perda associado à velocidade de referência indicada pela fonte. Em acessórios com seções diferentes, não some coeficientes sem verificar a referência.

## 5.11. Método dos comprimentos equivalentes

O comprimento equivalente $L_e=KD/f$ converte uma perda localizada em um comprimento fictício de tubo sob a mesma velocidade, diâmetro e fator de atrito. Utilize tabelas coerentes com a metodologia escolhida.

## 5.12. Perdas de carga em mangueiras, válvulas e acessórios

Mangueiras e acessórios podem apresentar características específicas de perda de pressão. Utilize dados de ensaios ou do fabricante compatíveis com vazão, comprimento, diâmetro e configuração real. Considere a posição de abertura das válvulas.

## 5.13. Determinação da perda de carga total

A perda de carga total ao longo de um percurso é a soma das perdas distribuídas e localizadas de cada trecho. Em redes ramificadas, cada trecho pode ter vazão e velocidade diferentes; não se deve usar indiscriminadamente a vazão total em todos eles.

## Exemplo resolvido e exercício

**Problema.** Um tubo de 50 m, diâmetro interno 0,08 m, velocidade 2 m/s e fator Darcy 0,025 tem acessórios com K total 3 (mesma velocidade de referência).

<details><summary>Ver resolução</summary>

$$h_f=0{,}025\frac{50}{0{,}08}\frac{2^2}{2\cdot9{,}81}=3{,}19\,\mathrm m$$

$$h_{loc}=3\frac{2^2}{2\cdot9{,}81}=0{,}61\,\mathrm m$$

Perda total ≈ 3,80 m.

</details>

**Exercício.** Qual a perda localizada para K = 5 e v = 2 m/s?

<details><summary>Conferir resposta</summary>

Aproximadamente 1,02 m.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
