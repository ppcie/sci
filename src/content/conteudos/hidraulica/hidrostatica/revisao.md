---
title: "Hidrostática"
description: "Pressão em fluidos em repouso, colunas de água e instrumentos."
area: "hidraulica"
module: "hidrostatica"
slug: "revisao"
order: 1
type: "aula"
references:
  - author: "HIBBELER, R. C."
    title: "Fluid Mechanics in SI Units"
    publication: "Pearson."
  - author: "WHITE, Frank M."
    title: "Mecânica dos Fluidos"
    publication: "6. ed. Porto Alegre: AMGH, 2011."
---

## Objetivo da revisão

Pressão em fluidos em repouso, colunas de água e instrumentos. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 2.1. Conceito de pressão

No Módulo 01, definimos a pressão média como a razão entre força normal e área. Em um fluido em repouso, a pressão local é uma grandeza escalar: em um mesmo ponto, seu valor não depende da orientação da superfície. A força de pressão, entretanto, atua perpendicularmente à superfície e é compressiva.

$$p=\lim_{\Delta A\to0}\frac{\Delta F_n}{\Delta A},\qquad [p]=ML^{-1}T^{-2}$$

Para uma área plana submetida a pressão uniforme, $F_n=pA$. Se a pressão varia sobre a superfície, a força resulta da integração das contribuições locais. Não confunda a pressão de um ponto com a força total sobre uma parede.

### Fundamentação física

Considere um pequeno elemento de fluido em equilíbrio. As forças de superfície são normais porque o fluido em repouso não sustenta tensão de cisalhamento. No limite de dimensões infinitesimais, o equilíbrio de forças em um elemento triangular demonstra que as pressões nas faces orientadas em direções diferentes são iguais. Isso não significa que a pressão seja igual em pontos com alturas distintas.

### Exemplo resolvido

Uma tampa de área $0{,}012\,\mathrm{m^2}$ recebe pressão manométrica uniforme de 250 kPa, com a outra face exposta à atmosfera. A força líquida é $250000\cdot0{,}012=3000\,\mathrm N$. A pressão atmosférica comum às duas faces cancela-se.

### Diagrama e laboratório virtual

![Conceito de pressão — esquema didático](/diagramas/hidraulica/conceito-pressao/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/conceito-pressao/index.html" title="Laboratório 2.1 — Conceito de pressão" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/conceito-pressao/index.html).

### Exercícios de fixação

**1.** Uma superfície de 0,008 m² suporta pressão diferencial uniforme de 400 kPa. Determine a força.

<details><summary>Ver resolução</summary><p>400 000 × 0,008 = <strong>3 200 N</strong>.</p></details>

**2.** A pressão em um ponto de água em repouso muda se girarmos uma pequena superfície de medição nesse ponto?

<details><summary>Ver resolução</summary><p>Não. A intensidade da pressão permanece igual; a direção da força normal muda com a orientação da superfície.</p></details>

## 2.2. Pressão atmosférica

A atmosfera possui massa e, sob a ação da gravidade, exerce pressão sobre superfícies e líquidos. Ao nível médio do mar, a atmosfera padrão adota $p_{\mathrm{atm}}=101325\,\mathrm{Pa}$. O valor local depende da altitude e das condições meteorológicas.

### Barômetro

Em um barômetro de mercúrio, a pressão atmosférica sustenta uma coluna líquida. Se a pressão de vapor no topo for desprezível,

$$p_{\mathrm{atm}}\approx\rho_{Hg}gh$$

A altura não depende do diâmetro do tubo idealizado. A pressão de vapor e os efeitos capilares podem exigir correções em instrumentos de precisão.

### Altitude

Na troposfera padrão, para altitude geométrica moderada aproximada pela geopotencial, pode-se usar

$$p(z)=p_0\left(1-\frac{Lz}{T_0}\right)^{g/(RL)}$$

com $T_0=288{,}15\,\mathrm K$, $L=0{,}0065\,\mathrm{K/m}$ e $R=287{,}05\,\mathrm{J/(kg\,K)}$. É um modelo atmosférico, não uma previsão meteorológica.

### Exemplo resolvido

Para 101,325 kPa, adotando mercúrio com massa específica de 13 595 kg/m³ e gravidade padrão, $h\approx0{,}760\,\mathrm m$. Em água, a coluna correspondente seria cerca de 10,33 m. Esse limite teórico ajuda a entender por que a sucção de uma bomba não pode elevar água indefinidamente.

### Diagrama e laboratório virtual

![Pressão atmosférica — esquema didático](/diagramas/hidraulica/pressao-atmosferica/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/pressao-atmosferica/index.html" title="Laboratório 2.2 — Pressão atmosférica" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/pressao-atmosferica/index.html).

### Exercícios de fixação

**1.** Uma coluna barométrica de 700 mmHg corresponde a qual pressão (1 mmHg ≈ 133,322 Pa)?

<details><summary>Ver resolução</summary><p>700 × 133,322 ≈ <strong>93,33 kPa</strong>.</p></details>

**2.** Em condições padrão, a pressão atmosférica aumenta ou diminui com a altitude?

<details><summary>Ver resolução</summary><p>Diminui, pois há menor peso da coluna de ar acima do ponto considerado.</p></details>

## 2.3. Pressão absoluta e manométrica

A pressão absoluta tem como referência o vácuo ideal. A pressão manométrica compara a pressão do fluido à pressão atmosférica local.

$$p_{abs}=p_{atm}+p_{man}$$

Uma leitura manométrica negativa indica pressão inferior à atmosférica. A magnitude do vácuo relativo, quando positiva, é $p_{vac}=p_{atm}-p_{abs}=-p_{man}$. A pressão absoluta não pode ser negativa no modelo ordinário de fluidos.

### Aplicação à SCI

Um manômetro convencional na descarga da bomba mede normalmente pressão relativa; para avaliar a proximidade da vaporização na sucção precisamos de pressão absoluta. Verifique sempre a referência do instrumento e a pressão atmosférica local.

### Exemplo resolvido

Com pressão atmosférica de 100 kPa e leitura de sucção de −35 kPa, a pressão absoluta vale $100-35=65\,\mathrm{kPa}$. O vácuo relativo é 35 kPa. Isso não representa vácuo perfeito.

### Diagrama e laboratório virtual

![Pressão absoluta e manométrica — esquema didático](/diagramas/hidraulica/pressao-absoluta/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/pressao-absoluta/index.html" title="Laboratório 2.3 — Pressão absoluta e manométrica" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/pressao-absoluta/index.html).

### Exercícios de fixação

**1.** A pressão absoluta vale 330 kPa e a atmosférica 98 kPa. Qual é a pressão manométrica?

<details><summary>Ver resolução</summary><p>330 − 98 = <strong>232 kPa</strong>.</p></details>

**2.** Um instrumento indica −60 kPa manométricos, em ambiente de 100 kPa. Determine a pressão absoluta.

<details><summary>Ver resolução</summary><p>100 − 60 = <strong>40 kPa absolutos</strong>.</p></details>

## 2.4. Teorema de Stevin

Em um fluido em repouso submetido à gravidade, o equilíbrio de uma lâmina horizontal de área $A$ e espessura $dz$ (eixo $z$ para cima) exige

$$pA-(p+dp)A-\rho g A\,dz=0$$

Logo, $dp/dz=-\rho g$. Para massa específica constante e gravidade uniforme, a integração fornece

$$p_2-p_1=\rho g(z_1-z_2)$$

Se $h$ representa a profundidade abaixo da superfície livre, $p=p_s+\rho gh$. A pressão cresce linearmente com a profundidade. Em camadas imiscíveis, soma-se a contribuição de cada camada, respeitando a continuidade da pressão nas interfaces (desprezada tensão superficial).

### Exemplo resolvido

Em um reservatório aberto, água a 4 m de profundidade exerce pressão manométrica $1000\cdot9{,}81\cdot4=39{,}24\,\mathrm{kPa}$. A pressão absoluta é esse valor mais a pressão atmosférica local.

### Diagrama e laboratório virtual

![Teorema de Stevin — esquema didático](/diagramas/hidraulica/teorema-stevin/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/teorema-stevin/index.html" title="Laboratório 2.4 — Teorema de Stevin" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/teorema-stevin/index.html).

### Exercícios de fixação

**1.** Dois pontos de um tanque de água estão separados verticalmente por 6 m. Determine a diferença de pressão.

<details><summary>Ver resolução</summary><p>1 000 × 9,81 × 6 = <strong>58,86 kPa</strong>, maior no ponto inferior.</p></details>

**2.** Um tanque tem 2 m de óleo (800 kg/m³) sobre 3 m de água. Determine a pressão manométrica no fundo, com superfície aberta.

<details><summary>Ver resolução</summary><p>9,81 × (800 × 2 + 1 000 × 3) = <strong>45,126 kPa</strong>.</p></details>

## 2.5. Influência da altura da coluna de água

A pressão estática disponível em um ponto ligado a um reservatório aberto depende da diferença de cota entre a superfície livre e o ponto considerado, não do comprimento da tubulação ou do volume total do reservatório.

$$H=\frac{p_{man}}{\rho g}=z_s-z_p$$

Para água com massa específica aproximada de 1000 kg/m³ e $g=9{,}81\,\mathrm{m/s^2}$, cada metro de desnível produz 9,81 kPa. A unidade convencional mca utiliza 9,80665 kPa por metro. Diferencie altura geométrica, carga de pressão e unidade convencional.

### Aplicação à SCI

Em uma instalação com reservatório elevado, pontos mais baixos tendem a ter maior pressão estática. Durante o combate, o escoamento gera perdas de carga e a pressão residual não é necessariamente igual à pressão estática. Bombas, válvulas redutoras e descontinuidades podem alterar essa distribuição.

### Exemplo resolvido

A superfície do reservatório está na cota 35 m e um hidrante na cota 10 m. Sem escoamento e com comunicação hidráulica, $H=25\,\mathrm m$ e $p=245{,}25\,\mathrm{kPa}$. Isso não demonstra conformidade normativa nem vazão disponível.

### Diagrama e laboratório virtual

![Influência da altura da coluna de água — esquema didático](/diagramas/hidraulica/coluna-agua/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/coluna-agua/index.html" title="Laboratório 2.5 — Influência da altura da coluna de água" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/coluna-agua/index.html).

### Exercícios de fixação

**1.** Superfície livre na cota 42 m; ponto de consumo na cota 12 m. Calcule a pressão estática.

<details><summary>Ver resolução</summary><p>Desnível 30 m; pressão <strong>294,3 kPa</strong>.</p></details>

**2.** Qual desnível de água gera 200 kPa, adotando g = 9,81 m/s²?

<details><summary>Ver resolução</summary><p>200/9,81 ≈ <strong>20,39 m</strong>.</p></details>

## 2.6. Princípio de Pascal

Uma variação de pressão aplicada a um fluido confinado em equilíbrio transmite-se pelo fluido. Para um líquido idealmente incompressível, em um sistema de pistões na mesma cota, desprezando atrito, peso dos pistões e diferenças de pressão externa,

$$\frac{F_1}{A_1}=\frac{F_2}{A_2}$$

Assim, uma força pequena pode equilibrar uma força maior em uma área maior. Não há criação de energia: a conservação de volume exige $A_1s_1=A_2s_2$, portanto $F_1s_1=F_2s_2$ no modelo ideal. Em cotas diferentes, a variação hidrostática deve ser considerada.

### Aplicação à atividade bombeiro militar

Ferramentas hidráulicas de resgate usam pressão para produzir forças elevadas. O sistema real possui perdas, limites de pressão e mecanismos específicos; o laboratório representa somente o princípio físico.

### Exemplo resolvido

Pistões de áreas 10 cm² e 100 cm², submetidos à força de 200 N no menor: $F_2=2000\,\mathrm N$. Se o menor deslocar-se 10 cm, o maior desloca-se 1 cm, idealmente.

### Diagrama e laboratório virtual

![Princípio de Pascal — esquema didático](/diagramas/hidraulica/principio-pascal/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/principio-pascal/index.html" title="Laboratório 2.6 — Princípio de Pascal" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/principio-pascal/index.html).

### Exercícios de fixação

**1.** Áreas de 5 e 80 cm²; força de entrada de 150 N. Determine a força de saída.

<details><summary>Ver resolução</summary><p>150 × 80/5 = <strong>2 400 N</strong>.</p></details>

**2.** Com razão de áreas 8, qual o deslocamento do pistão maior se o menor percorre 16 cm?

<details><summary>Ver resolução</summary><p>16/8 = <strong>2 cm</strong>.</p></details>

## 2.7. Vasos comunicantes

Em recipientes conectados contendo o mesmo líquido em repouso, as superfícies livres assumem a mesma cota quando estão submetidas à mesma pressão externa. O formato ou a largura dos ramos não altera essa condição, desprezando capilaridade.

Para dois líquidos imiscíveis em ramos abertos, igualando as pressões em uma mesma cota na região do líquido comum,

$$\rho_1 gh_1=\rho_2 gh_2\quad\Rightarrow\quad h_2=\frac{\rho_1}{\rho_2}h_1$$

As alturas são medidas a partir da interface de referência. O líquido menos denso necessita de uma coluna maior para produzir a mesma diferença de pressão.

### Exemplo resolvido

Uma coluna de óleo de 0,50 m (800 kg/m³) equilibra uma coluna de água de $0{,}50\cdot800/1000=0{,}40\,\mathrm m$ acima da interface. A diferença de alturas livres é 0,10 m.

### Diagrama e laboratório virtual

![Vasos comunicantes — esquema didático](/diagramas/hidraulica/vasos-comunicantes/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/vasos-comunicantes/index.html" title="Laboratório 2.7 — Vasos comunicantes" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/vasos-comunicantes/index.html).

### Exercícios de fixação

**1.** Uma coluna de 0,30 m de líquido de 900 kg/m³ equilibra qual altura de água?

<details><summary>Ver resolução</summary><p>0,30 × 900/1 000 = <strong>0,27 m</strong>.</p></details>

**2.** Dois tanques abertos, de seções diferentes, estão conectados por baixo e contêm água. Em equilíbrio, qual tanque terá a maior cota de superfície livre?

<details><summary>Ver resolução</summary><p>Nenhum: as cotas serão iguais, se a pressão atmosférica for igual nos dois.</p></details>

## 2.8. Medição de pressão: manômetros, vacuômetros e manovacuômetros

Os instrumentos de pressão podem indicar pressão absoluta, relativa ou diferencial. O manômetro convencional é normalmente destinado a pressões relativas positivas; o vacuômetro mede depressão relativa; o manovacuômetro abrange valores abaixo e acima da atmosfera. A referência e a faixa devem ser conferidas no instrumento.

### Manometria de coluna líquida

Para percorrer um sistema de líquidos em equilíbrio, some $\rho g\Delta h$ ao descer e subtraia ao subir. Em um manômetro diferencial em U, com líquido manométrico mais denso, tomadas na mesma cota e mesmo fluido nas tubulações,

$$p_A-p_B=(\rho_m-\rho)g\Delta h$$

quando a interface do lado B está mais alta que a de A. A equação não deve ser usada sem verificar essas hipóteses. Piezômetros abertos não medem depressões relativas e podem exigir colunas impraticavelmente altas.

### Instrumentos de campo

O manômetro de Bourdon utiliza a deformação elástica de um tubo curvo; transdutores eletrônicos convertem a pressão em sinal elétrico. Faixa, classe de exatidão, calibração, pulsação e posição de tomada influenciam a leitura. Em SCI, medidas estáticas e medidas durante descarga têm significados distintos.

### Exemplo resolvido

Um manômetro diferencial com líquido de 13 550 kg/m³ liga duas tomadas de água na mesma cota. Para desnível de 0,20 m, $p_A-p_B=(13550-1000)\cdot9{,}81\cdot0{,}20=24{,}6231\,\mathrm{kPa}$. A maior pressão está no lado cuja interface está mais baixa.

### Diagrama e laboratório virtual

![Medição de pressão: manômetros, vacuômetros e manovacuômetros — esquema didático](/diagramas/hidraulica/medicao-pressao/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/medicao-pressao/index.html" title="Laboratório 2.8 — Medição de pressão: manômetros, vacuômetros e manovacuômetros" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/medicao-pressao/index.html).

### Exercícios de fixação

**1.** Um piezômetro com água registra 3 m acima da tomada. Calcule a pressão relativa.

<details><summary>Ver resolução</summary><p>3 × 9,81 = <strong>29,43 kPa</strong>.</p></details>

**2.** Um manômetro diferencial, nas condições acima, registra 0,10 m de diferença com líquido de 13 550 kg/m³ e água. Determine a diferença de pressão.

<details><summary>Ver resolução</summary><p>12 550 × 9,81 × 0,10 ≈ <strong>12,31 kPa</strong>.</p></details>

## 2.9. Pressão de vapor da água e influência da temperatura

A pressão de vapor de saturação $p_v(T)$ é a pressão do vapor em equilíbrio com o líquido à temperatura $T$. Ela cresce com a temperatura. Quando a pressão absoluta local se aproxima da pressão de vapor, há possibilidade de formação de vapor; a ebulição ocorre quando a condição de saturação é atingida, conforme as condições de nucleação e equilíbrio.

### Valores de referência para água

| Temperatura (°C) | Pressão de vapor aproximada (kPa abs.) |
|---:|---:|
| 0 | 0,611 |
| 20 | 2,34 |
| 40 | 7,38 |
| 60 | 19,95 |
| 80 | 47,4 |
| 100 | 101,4 |

O laboratório utiliza interpolação logarítmica entre esses valores arredondados. É uma aproximação didática, não uma tabela de propriedades de alta precisão.

### Aplicação ao bombeamento

Na sucção de uma bomba, a pressão absoluta pode diminuir por desnível, velocidade e perdas. Se a pressão local cair até a pressão de vapor, bolhas podem se formar e posteriormente colapsar em regiões de maior pressão: cavitação. Uma margem positiva medida em uma tomada não garante ausência de cavitação no interior do rotor. O estudo de NPSH será desenvolvido no Módulo 08.

### Exemplo resolvido

A 60 °C, com pressão absoluta local de 30 kPa, a diferença $p_{abs}-p_v$ é aproximadamente 10,05 kPa. A 80 °C, mantendo 30 kPa, a pressão fica abaixo da saturação (47,4 kPa); o estado de líquido em equilíbrio não pode ser mantido nessas condições.

### Diagrama e laboratório virtual

![Pressão de vapor da água e influência da temperatura — esquema didático](/diagramas/hidraulica/pressao-vapor/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa.

<iframe src="/laboratorios/hidraulica/pressao-vapor/index.html" title="Laboratório 2.9 — Pressão de vapor da água e influência da temperatura" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/pressao-vapor/index.html).

### Exercícios de fixação

**1.** Água a 40 °C está sob 10 kPa absolutos. Qual a margem de pressão em relação à saturação?

<details><summary>Ver resolução</summary><p>10 − 7,38 = <strong>2,62 kPa</strong>. Isso não garante ausência de cavitação em uma bomba.</p></details>

**2.** Por que elevar a temperatura da água dificulta a sucção em condições iguais?

<details><summary>Ver resolução</summary><p>Eleva a pressão de vapor e reduz a margem entre a pressão absoluta local e a pressão de saturação.</p></details>

## Exercícios de revisão

As questões abaixo remetem aos problemas identificados nos livros de referência. Utilize as figuras esquemáticas e consulte a edição indicada para comparar a configuração e os dados originais. Os enunciados foram apresentados em português técnico, com redação própria e dados preservados. As respostas são calculadas para as hipóteses indicadas.

Para Hibbeler, adote $g=9{,}81\,\mathrm{m/s^2}$, água com massa específica de 1.000 kg/m³ e pressões manométricas, salvo indicação contrária. Para White, utilize as propriedades a 20 °C da Tabela 2.1 (água: 9.790 N/m³; mercúrio: 133.100 N/m³; glicerina: 12.360 N/m³; etanol: 7.733 N/m³; óleo SAE 30: 8.720 N/m³), gasolina com massa específica de 680 kg/m³ e pressão atmosférica padrão de 101,35 kPa. Despreze a variação de pressão no ar sobre os líquidos, salvo indicação contrária. Os esquemas não estão em escala.

**01.** Demonstre que a lei de Pascal (igualdade da pressão em todas as direções em um ponto) também é válida em um fluido acelerado, desde que não existam tensões de cisalhamento.

*Referência: Hibbeler, problema 2–1, p. 106.*

<details>
<summary>Conferir resposta</summary>
<p>A pressão em um ponto é isotrópica: pₓ = pᵧ = p_z. A aceleração altera o gradiente de pressão, não a isotropia. Questão demonstrativa.</p>
</details>

**02.** Em uma lagoa com água à temperatura média de 20 °C, o barômetro registra 720 mmHg. Determine as pressões manométrica e absoluta a 25 m de profundidade.

*Referência: Hibbeler, problema 2–4, p. 106.*

<details>
<summary>Conferir resposta</summary>
<p>245,25 kPa manométrica; 340,96 kPa absoluta (ρágua = 1.000 kg/m³; ρHg = 13.550 kg/m³).</p>
</details>

**03.** A pressão absoluta de um tanque é 180 kPa e a pressão atmosférica é 101 kPa. Expresse a carga de pressão manométrica em milímetros de mercúrio.

*Referência: Hibbeler, problema 2–5, p. 106.*

<details>
<summary>Conferir resposta</summary>
<p>594 mmHg (aproximadamente).</p>
</details>

**04.** A pressão no reservatório em B é de 800 kPa. Sabendo que o desnível da coluna de óleo é h = 3,25 m, determine a pressão na válvula fechada A. Adote para o óleo uma massa específica de 900 kg/m³.

*Referência: Hibbeler, problema 2–24, p. 108.*

![Esquema técnico da questão 04](/diagramas/hidraulica/exercicios-modulo-02/questao-04.svg)

<details>
<summary>Conferir resposta</summary>
<p>766,40 kPa (aproximadamente).</p>
</details>

**05.** O recipiente da figura contém óleo, água e ar. Determine as pressões manométricas nos pontos A, B e C. Adote massas específicas de 1.000 kg/m³ para a água e 830 kg/m³ para o óleo.

*Referência: Hibbeler, problema F2–2, p. 100.*

![Esquema técnico da questão 05](/diagramas/hidraulica/exercicios-modulo-02/questao-05.svg)

<details>
<summary>Conferir resposta</summary>
<p>A: 22,44 kPa; B: 7,73 kPa; C: 19,99 kPa.</p>
</details>

**06.** O manômetro em U contém mercúrio de massa específica igual a 13.550 kg/m³. Com o tanque cheio de água, determine a diferença de nível h do mercúrio conforme as cotas da figura.

*Referência: Hibbeler, problema F2–3, p. 101.*

![Esquema técnico da questão 06](/diagramas/hidraulica/exercicios-modulo-02/questao-06.svg)

<details>
<summary>Conferir resposta</summary>
<p>h = 0,1594 m (159 mm).</p>
</details>

**07.** O tubo contém mercúrio entre A e B, e água entre B e C. Determine a altura h da coluna de água para que o sistema esteja em equilíbrio. Adote ρHg = 13.550 kg/m³.

*Referência: Hibbeler, problema F2–4, p. 101.*

![Esquema técnico da questão 07](/diagramas/hidraulica/exercicios-modulo-02/questao-07.svg)

<details>
<summary>Conferir resposta</summary>
<p>h = 5,0425 m.</p>
</details>

**08.** A pressão do ar na tubulação A é 300 kPa. Determine a pressão da água na tubulação B, considerando desprezível o peso específico do ar.

*Referência: Hibbeler, problema F2–5, p. 101.*

![Esquema técnico da questão 08](/diagramas/hidraulica/exercicios-modulo-02/questao-08.svg)

<details>
<summary>Conferir resposta</summary>
<p>pB = 303,92 kPa manométrica.</p>
</details>

**09.** O tanque contém petróleo bruto até uma profundidade de 1,5 m. Determine a pressão absoluta da água na tubulação B, considerando pressão atmosférica de 101 kPa. Adote ρpetróleo = 880 kg/m³ (Apêndice A).

*Referência: Hibbeler, problema F2–6, p. 101.*

![Esquema técnico da questão 09](/diagramas/hidraulica/exercicios-modulo-02/questao-09.svg)

<details>
<summary>Conferir resposta</summary>
<p>pB = 119,33 kPa absoluta.</p>
</details>

**10.** Duas tubulações contêm hexilenoglicol e estão ligadas por um manômetro de mercúrio. Para a diferença de níveis h = 0,3 m indicada na figura, calcule pA − pB. Adote ρhexilenoglicol = 923 kg/m³ e ρHg = 13.550 kg/m³. Despreze os diâmetros das tubulações.

*Referência: Hibbeler, problema 2–31, p. 109.*

![Esquema técnico da questão 10](/diagramas/hidraulica/exercicios-modulo-02/questao-10.svg)

<details>
<summary>Conferir resposta</summary>
<p>pA − pB = 39,90 kPa.</p>
</details>

**11.** Expresse a pressão atmosférica padrão ao nível do mar como carga de pressão em: (a) metros de glicerina; (b) milímetros de mercúrio; (c) metros de água; (d) milímetros de etanol. Considere os fluidos a 20 °C.

*Referência: White, problema P2.6, p. 120.*

<details>
<summary>Conferir resposta</summary>
<p>(a) 8,20 m; (b) 761 mm; (c) 10,35 m; (d) 13.106 mm (p = 101,35 kPa; propriedades da Tabela 2.1).</p>
</details>

**12.** Em um tanque fechado há 1,5 m de óleo SAE 30, 1 m de água, 20 cm de mercúrio e ar na parte superior. Todos estão a 20 °C. Se a pressão absoluta no fundo é 60 kPa, determine a pressão absoluta no espaço de ar.

*Referência: White, problema P2.10, p. 120.*

<details>
<summary>Conferir resposta</summary>
<p>10,51 kPa absoluta.</p>
</details>

**13.** No sistema da figura, o manômetro A indica 1,5 kPa de pressão manométrica. Para os fluidos a 20 °C, determine as cotas z das superfícies livres nos piezômetros abertos B e C, tomando o fundo como z = 0.

*Referência: White, problema P2.11, p. 120.*

![Esquema técnico da questão 13](/diagramas/hidraulica/exercicios-modulo-02/questao-13.svg)

<details>
<summary>Conferir resposta</summary>
<p>B: 2,725 m; C: 1,931 m (desprezado o peso do ar).</p>
</details>

**14.** O tanque da figura contém água e óleo imiscíveis a 20 °C. Determine h em centímetros, sabendo que a massa específica do óleo é 898 kg/m³.

*Referência: White, problema P2.12, p. 120.*

![Esquema técnico da questão 14](/diagramas/hidraulica/exercicios-modulo-02/questao-14.svg)

<details>
<summary>Conferir resposta</summary>
<p>h ≈ 8,0 cm.</p>
</details>

**15.** As superfícies livres da água e da gasolina a 20 °C estão abertas à atmosfera e na mesma cota. Determine a altura h do líquido de densidade relativa 1,60 no ramo direito.

*Referência: White, problema P2.13, p. 120.*

![Esquema técnico da questão 15](/diagramas/hidraulica/exercicios-modulo-02/questao-15.svg)

<details>
<summary>Conferir resposta</summary>
<p>h ≈ 1,52 m.</p>
</details>

**16.** No sistema ar–óleo–água a 20 °C, o manômetro A indica 103,42 kPa absolutos; B registra 8.618 Pa a menos que C. Calcule (a) o peso específico do óleo, em N/m³, e (b) a pressão absoluta em C, em kPa.

*Referência: White, problema P2.15, p. 121.*

![Esquema técnico da questão 16](/diagramas/hidraulica/exercicios-modulo-02/questao-16.svg)

<details>
<summary>Conferir resposta</summary>
<p>(a) 9.147 N/m³; (b) 114,78 kPa absoluta (peso do ar desprezado).</p>
</details>

**17.** O tubo em U da figura tem diâmetro interno de 1 cm e contém mercúrio. Adicionam-se 20 cm³ de água ao ramo direito. Determine as alturas finais das superfícies livres nos dois ramos, medidas desde a referência inferior indicada na figura.

*Referência: White, problema P2.19, p. 121.*

![Esquema técnico da questão 17](/diagramas/hidraulica/exercicios-modulo-02/questao-17.svg)

<details>
<summary>Conferir resposta</summary>
<p>Esquerda (Hg): 10,94 cm; direita (água): 34,53 cm. Interface Hg–água: 9,06 cm.</p>
</details>

**18.** O macaco hidráulico da figura contém óleo de peso específico igual a 8.797 N/m³. Despreze o peso dos pistões e determine a força F na alavanca necessária para sustentar a carga de 8.900 N.

*Referência: White, problema P2.20, p. 121.*

![Esquema técnico da questão 18](/diagramas/hidraulica/exercicios-modulo-02/questao-18.svg)

<details>
<summary>Conferir resposta</summary>
<p>F ≈ 61,0 N, desprezando atrito e diferença de cota entre as faces dos pistões (alavanca ideal).</p>
</details>

**19.** Um manômetro diferencial de mercúrio liga dois pontos de uma tubulação horizontal por onde escoa água a 20 °C. Para uma diferença de níveis de 55 cm, determine a queda de pressão entre os pontos.

*Referência: White, problema P2.30, p. 123.*

<details>
<summary>Conferir resposta</summary>
<p>67,82 kPa.</p>
</details>

**20.** Um alpinista utiliza a temperatura de ebulição da água para estimar a altitude. No topo de uma montanha, a água ferve a 84 °C. Estime a altitude do local.

*Referência: White, problema P1.72, p. 67.*

<details>
<summary>Conferir resposta</summary>
<p>Aproximadamente 4,8 km acima do nível do mar, utilizando pressão de saturação de cerca de 55,6 kPa e atmosfera padrão.</p>
</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
