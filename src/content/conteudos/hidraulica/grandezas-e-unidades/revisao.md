---
title: "Grandezas físicas e unidades de medida"
description: "Grandezas, dimensões e conversões utilizadas em instalações de incêndio."
area: "hidraulica"
module: "grandezas-e-unidades"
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

Grandezas, dimensões e conversões utilizadas em instalações de incêndio. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 1.1. Massa e peso

A água armazenada em um reservatório de incêndio ou transportada por uma viatura possui massa e está sujeita à gravidade. Distinguir essas grandezas é essencial para compreender a pressão hidrostática e a energia dos sistemas hidráulicos.

### Massa

A massa ($m$) caracteriza a inércia de um corpo, isto é, sua resistência a alterações no movimento. Para massa constante, a segunda lei de Newton estabelece:

$$
\sum \mathbf{F}=m\mathbf{a}
$$

Nesta notação, letras em negrito representam vetores. Para uma mesma força resultante, quanto maior a massa, menor a aceleração. No Sistema Internacional de Unidades (SI), a massa é medida em quilogramas (kg).

### Peso

O peso ($\mathbf{P}$) é a força gravitacional que atua sobre um corpo. Em um campo gravitacional aproximadamente uniforme:

$$
\boxed{\mathbf{P}=m\mathbf{g}}\qquad P=mg
$$

O peso é vetorial; a massa é escalar. Na superfície terrestre, adotaremos $g\approx9{,}81\,\mathrm{m/s^2}$ nos exemplos usuais. A análise dimensional da expressão do peso resulta em:

$$
[P]=M\cdot LT^{-2}=MLT^{-2}
$$

A unidade SI da força é o newton: $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. O quilograma-força (kgf), unidade de força externa ao SI, corresponde exatamente a $9{,}80665\,\mathrm N$.

![Comparação da mesma massa de água na Terra e na Lua, com setas proporcionais aos pesos.](/diagramas/hidraulica/massa-peso/massa-gravidade.svg)

*Figura 1 — A massa permanece constante, mas o peso varia com a gravidade. Valores aproximados; esquema autoral.*

### Aplicação à água

Para um líquido homogêneo de massa específica $\rho$ e volume $V$:

$$
m=\rho V\qquad\boxed{P=\rho Vg}
$$

Adotando $\rho\approx1\,000\,\mathrm{kg/m^3}$ para a água, cada litro corresponde aproximadamente a um quilograma de massa. Essa aproximação não é uma equivalência universal entre volume e massa.

**Exemplo resolvido — Reservatório de incêndio**

Um reservatório armazena 15 000 L de água. Considerando as aproximações anteriores, determine a massa e o peso da água.

![Reservatório elevado contendo 15 metros cúbicos de água, com indicação da força peso.](/diagramas/hidraulica/massa-peso/reservatorio.svg)

*Figura 2 — Peso da água armazenada. Esquema autoral, sem escala.*

$$
V=15\,000\,\mathrm L=15\,\mathrm{m^3}
$$

$$
m=1\,000\cdot15=15\,000\,\mathrm{kg}
$$

$$
P=15\,000\cdot9{,}81=147\,150\,\mathrm N\approx147\,\mathrm{kN}
$$

O resultado corresponde a aproximadamente 15 toneladas de massa e 147 kN de peso, exclusivamente da água. O dimensionamento estrutural exige considerar também o reservatório, os acessórios e as demais ações pertinentes. Elevar o reservatório praticamente não altera o peso, mas aumenta a energia potencial gravitacional em relação ao solo.

### Laboratório virtual

Experimente variar o volume armazenado e o campo gravitacional. A mudança da gravidade, mantendo a mesma massa de água, altera apenas o peso.

<iframe src="/laboratorios/hidraulica/massa-peso/index.html" title="Laboratório de massa e peso da água" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;" ></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/massa-peso/index.html).

O modelo considera água homogênea com massa específica de 1 000 kg/m³, reservatório de seção constante, gravidade uniforme e despreza o peso do recipiente.

### Exercícios de fixação

**1.** Um tanque de uma viatura possui capacidade de 5 000 L e está preenchido em 60%. Determine a massa e o peso da água.

<details><summary>Ver resolução</summary>
<p>O volume armazenado é 3 000 L, equivalente a 3 m³. A massa aproximada é 3 000 kg. Multiplicando por 9,81 m/s², obtemos 29 430 N, ou aproximadamente 29,4 kN.</p>
</details>

**2.** Dois reservatórios idênticos contêm a mesma quantidade de água. Um está ao nível do solo e outro na cobertura de um edifício. Qual possui maior peso de água?

<details><summary>Ver resolução</summary>
<p>Considerando a gravidade uniforme, os pesos são iguais. O reservatório elevado possui maior energia potencial gravitacional em relação ao solo.</p>
</details>

## 1.2. Massa específica, peso específico e densidade relativa

A massa específica, o peso específico e a densidade relativa descrevem diferentes maneiras de caracterizar uma substância. Essas grandezas aparecem em praticamente toda a hidráulica: pressão hidrostática, empuxo, reservatórios, perdas de carga e bombeamento.

### Massa específica

A **massa específica** relaciona a massa de uma substância com o volume ocupado:

$$
\rho=\frac{m}{V}
$$

Em que $\rho$ é a massa específica, $m$ é a massa e $V$ é o volume. No SI, a unidade é $\mathrm{kg/m^3}$.

Para um mesmo volume, substâncias com maior massa específica possuem maior massa. Em condições usuais de engenharia, podemos adotar para a água:

$$
\rho_{\text{água}}\approx 1\,000\,\mathrm{kg/m^3}
$$

![Cubos de mesmo volume contendo óleo, água e glicerina, com diferentes massas.](/diagramas/hidraulica/massa-especifica/mesmo-volume.svg)

*Figura 1 — Mesmo volume, massas diferentes. Ilustração autoral com valores ilustrativos.*

### Peso específico

O **peso específico** representa o peso por unidade de volume:

$$
\gamma=\frac{P}{V}
$$

Como $P=mg$ e $m=\rho V$, segue que:

$$
\boxed{\gamma=\rho g}
$$

A unidade SI do peso específico é $\mathrm{N/m^3}$. Para a água, adotando $g\approx9{,}81\,\mathrm{m/s^2}$:

$$
\gamma_{\text{água}}\approx 9\,810\,\mathrm{N/m^3}=9{,}81\,\mathrm{kN/m^3}
$$

Observe a diferença: a massa específica depende da substância e do seu estado; o peso específico depende também da gravidade local.

### Densidade relativa

A **densidade relativa** compara a massa específica de uma substância com a massa específica de uma substância de referência:

$$
d=\frac{\rho}{\rho_{\text{ref}}}
$$

Para líquidos e sólidos, a referência mais comum é a água. A densidade relativa é **adimensional**.

- $d>1$: substância mais densa que a água;
- $d<1$: substância menos densa que a água;
- $d=1$: mesma massa específica da referência.

![Esquema relacionando massa específica, peso específico e densidade relativa.](/diagramas/hidraulica/massa-especifica/relacoes.svg)

*Figura 2 — Relações fundamentais entre as três grandezas. Esquema autoral.*

### Aplicação à segurança contra incêndio

Nos sistemas de SCI, essas grandezas ajudam a estimar massas armazenadas, ações gravitacionais sobre reservatórios, diferenças entre líquidos combustíveis e água, além de fornecer a base para a expressão da pressão hidrostática. Em um reservatório de incêndio, por exemplo, a massa específica da água permite determinar a massa total armazenada; o peso específico permite relacionar diretamente volume e peso.

**Exemplo resolvido — Reservatório com água**

Determine a massa, o peso e o peso específico de 8 m³ de água, adotando $\rho=1\,000\,\mathrm{kg/m^3}$ e $g=9{,}81\,\mathrm{m/s^2}$.

$$
m=\rho V=1\,000\cdot8=8\,000\,\mathrm{kg}
$$

$$
P=mg=8\,000\cdot9{,}81=78\,480\,\mathrm N=78{,}48\,\mathrm{kN}
$$

$$
\gamma=\rho g=1\,000\cdot9{,}81=9\,810\,\mathrm{N/m^3}=9{,}81\,\mathrm{kN/m^3}
$$

Se substituirmos a água por um líquido menos denso, a massa e o peso do mesmo volume diminuem. Esse raciocínio será útil mais adiante para interpretar empuxo e estratificação de líquidos.

### Laboratório virtual

Selecione um fluido, altere o volume e observe como variam a massa, o peso específico, o peso total e a densidade relativa.

<iframe src="/laboratorios/hidraulica/massa-especifica/index.html" title="Laboratório de massa específica, peso específico e densidade relativa" loading="lazy" style="display:block;width:100%;height:980px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/massa-especifica/index.html).

O modelo considera fluidos homogêneos, propriedades constantes e gravidade uniforme. Não substitui ensaios experimentais nem dados normativos específicos.

### Exercícios de fixação

**1.** Um tanque contém 2,5 m³ de um líquido com massa específica de $850\,\mathrm{kg/m^3}$. Determine a massa e o peso do líquido.

<details><summary>Ver resolução</summary>
<p>A massa é <strong>2 125 kg</strong>. Multiplicando por 9,81 m/s², obtém-se aproximadamente <strong>20 846 N</strong>, ou <strong>20,85 kN</strong>.</p>
</details>

**2.** A densidade relativa de um líquido é 1,20. Adotando a água como referência, qual a massa específica aproximada desse líquido?

<details><summary>Ver resolução</summary>
<p>Isolando a massa específica na expressão da densidade relativa, temos:</p>
<p>ρ = d × ρ<sub>ref</sub></p>
<p>ρ = 1,20 × 1.000</p>
<p><strong>ρ = 1.200 kg/m³</strong></p>
</details>

## 1.3. Viscosidade dinâmica e cinemática

Água, óleo e glicerina escoam com diferentes graus de resistência à deformação. A **viscosidade** caracteriza essa resistência interna associada ao movimento relativo entre camadas de fluido. Na hidráulica de incêndio, ela é importante para compreender os regimes de escoamento e as perdas de carga nas tubulações e mangueiras.

### Viscosidade dinâmica

Considere um líquido entre duas placas paralelas separadas por uma distância $h$. A placa inferior está fixa; a superior se move com velocidade constante $U$. Pela condição de não deslizamento, o fluido em contato com cada placa possui a velocidade da respectiva superfície.

![Placas paralelas, placa superior móvel, inferior fixa e perfil linear de velocidade no fluido.](/diagramas/hidraulica/viscosidade/placas-paralelas.svg)

*Figura 1 — Escoamento de Couette plano idealizado: as camadas possuem velocidades diferentes. Ilustração autoral, sem escala.*

Para um fluido newtoniano em cisalhamento simples, a lei de Newton da viscosidade estabelece:

$$
\boxed{\tau=\mu\frac{du}{dy}}
$$

Em que $\tau$ é a tensão de cisalhamento (Pa), $\mu$ é a viscosidade dinâmica (Pa·s) e $du/dy$ é o gradiente de velocidade (s⁻¹).

No modelo da figura, considerando escoamento permanente, laminar, viscosidade constante, ausência de gradiente de pressão na direção do movimento e efeitos de borda desprezíveis, o perfil é linear:

$$
u(y)=\frac{U}{h}y\qquad\Rightarrow\qquad\tau=\mu\frac{U}{h}
$$

Quanto maior a viscosidade dinâmica, maior a tensão necessária para manter o mesmo gradiente de velocidade. Para uma placa de área $A$, o módulo da força tangencial necessária é $F=\tau A$.

A dimensão da viscosidade dinâmica é:

$$
[\mu]=\frac{ML^{-1}T^{-2}}{T^{-1}}=ML^{-1}T^{-1}
$$

Assim, $1\,\mathrm{Pa\cdot s}=1\,\mathrm{kg/(m\cdot s)}$. Água e ar em condições usuais são aproximadamente newtonianos. Outros fluidos podem apresentar relação não linear entre tensão e taxa de cisalhamento; seu comportamento exige modelos próprios.

### Viscosidade cinemática

A **viscosidade cinemática** relaciona a viscosidade dinâmica à massa específica do fluido:

$$
\boxed{\nu=\frac{\mu}{\rho}}
$$

Sua dimensão é $[\nu]=L^2T^{-1}$ e a unidade SI é m²/s. Ela expressa a difusividade de quantidade de movimento em um fluido newtoniano de propriedades constantes.

Para água a aproximadamente 20 °C, adotando $\mu\approx 1{,}0\times10^{-3}\,\mathrm{Pa\cdot s}$ e $\rho\approx998\,\mathrm{kg/m^3}$, resulta $\nu\approx1{,}0\times10^{-6}\,\mathrm{m^2/s}$.

Duas unidades encontradas em catálogos são o centipoise (cP), para viscosidade dinâmica, e o centistoke (cSt), para a cinemática:

$$
1\,\mathrm{cP}=10^{-3}\,\mathrm{Pa\cdot s}\qquad 1\,\mathrm{cSt}=10^{-6}\,\mathrm{m^2/s}
$$

### Influência da temperatura

Em geral, a viscosidade dinâmica dos líquidos diminui quando a temperatura aumenta; nos gases diluídos, ocorre a tendência oposta. Por isso, os valores de viscosidade devem ser associados às condições de temperatura e pressão.

![Gráfico qualitativo mostrando diminuição da viscosidade dinâmica de líquidos e aumento da viscosidade dinâmica de gases com a temperatura.](/diagramas/hidraulica/viscosidade/temperatura.svg)

*Figura 2 — Tendências qualitativas, sem escala numérica; as curvas não representam dados experimentais específicos.*

### Exemplo resolvido — Cisalhamento da água

Uma placa de área 0,10 m² desliza a 0,20 m/s sobre uma camada de água de 1 mm de espessura. Adote $\mu=0{,}001\,\mathrm{Pa\cdot s}$ e as hipóteses do modelo anterior.

$$
\frac{U}{h}=\frac{0{,}20}{0{,}001}=200\,\mathrm{s^{-1}}
$$

$$
\tau=0{,}001\cdot200=0{,}20\,\mathrm{Pa}
$$

$$
F=0{,}20\cdot0{,}10=0{,}020\,\mathrm N
$$

Trata-se apenas da força viscosa do modelo idealizado, sem atrito mecânico nem efeitos de borda.

### Laboratório virtual

Altere o fluido, a velocidade da placa e o espaçamento. Observe o perfil de velocidades e compare a tensão de cisalhamento, a força e as duas viscosidades. Mantendo a geometria e a velocidade constantes, a tensão varia proporcionalmente à viscosidade dinâmica.

<iframe src="/laboratorios/hidraulica/viscosidade/index.html" title="Laboratório de viscosidade e cisalhamento" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/viscosidade/index.html).

O laboratório usa propriedades aproximadas a 20 °C e 1 atm e o modelo laminar de Couette, não verifica a estabilidade do escoamento e não calcula perdas reais em tubulações.

### Aplicação à SCI

A viscosidade cinemática aparece no número de Reynolds, que estudaremos posteriormente para caracterizar o regime de escoamento. A viscosidade e a interação do fluido com as paredes são fundamentais para compreender a dissipação de energia hidráulica. Não se deve concluir que uma diferença de viscosidade produz diretamente a mesma proporção de perda de carga em qualquer rede: o regime de escoamento também importa.

### Exercícios de fixação

**1.** Um líquido possui viscosidade dinâmica de 0,08 Pa·s e massa específica de 800 kg/m³. Determine a viscosidade cinemática em m²/s e cSt.

<details><summary>Ver resolução</summary>
<p>ν = μ/ρ = 0,08/800 = 0,0001 m²/s.</p>
<p>Como 1 cSt = 0,000001 m²/s, obtemos <strong>ν = 100 cSt</strong>.</p>
</details>

**2.** No modelo de placas paralelas, a velocidade da placa permanece constante e o espaçamento é reduzido à metade. O que ocorre com a tensão de cisalhamento, mantendo a viscosidade constante?

<details><summary>Ver resolução</summary>
<p>Como τ = μU/h, reduzir h à metade duplica o gradiente de velocidade. Portanto, <strong>a tensão de cisalhamento dobra</strong>, desde que as hipóteses do modelo continuem válidas.</p>
</details>

## 1.4. Volume e vazão

Um reservatório pode armazenar 10 000 litros de água, enquanto uma linha de hidrante pode conduzir 500 litros por minuto. O primeiro valor representa uma quantidade de líquido; o segundo indica a rapidez com que essa quantidade é transportada.

### Volume

O volume ($V$) corresponde ao espaço ocupado por uma substância. No Sistema Internacional de Unidades (SI), é medido em metros cúbicos (m³), com dimensão $[V]=L^3$.

$$
1\,\mathrm{m^3}=1\,000\,\mathrm{L}
$$

Para um reservatório prismático de seção horizontal constante $A_r$ e altura de água $h$, o volume armazenado é $V=A_rh$.

### Vazão volumétrica

A vazão volumétrica ($Q$) representa o volume de fluido que atravessa uma seção por unidade de tempo. Sua média em um intervalo é:

$$
Q_{\mathrm{méd}}=\frac{\Delta V}{\Delta t}
$$

No limite de um intervalo infinitesimal, a vazão instantânea é $Q=\mathrm{d}V/\mathrm{d}t$, em que $V$ representa o volume acumulado que passou pela seção. A unidade SI é m³/s e sua dimensão é $[Q]=L^3T^{-1}$.

![Volumes transportados em três intervalos consecutivos de um minuto, cada um com 500 litros.](/diagramas/hidraulica/volume-vazao/volume-tempo.svg)

*Figura 1 — Para vazão constante de 500 L/min, o volume acumulado cresce linearmente com o tempo. Esquema autoral.*

Se a vazão é constante, $\Delta V=Q\Delta t$. Para converter valores usuais de SCI:

$$
1\,\mathrm{L/min}=\frac{1}{60\,000}\,\mathrm{m^3/s}
$$

$$
1\,\mathrm{L/min}=0{,}06\,\mathrm{m^3/h}
$$

### Vazão e velocidade média

Durante um intervalo de tempo $\Delta t$, um fluido com velocidade uniforme $v$ e perpendicular à seção transversal $A$ percorre uma distância $v\Delta t$. O volume correspondente é $\Delta V=Av\Delta t$. Dividindo pelo intervalo de tempo:

$$
\boxed{Q=A\bar v}
$$

A expressão também vale para perfis de velocidade não uniformes quando $\bar v$ é a velocidade média da componente normal à seção. Para uma tubulação circular de diâmetro **interno** $D$, tem-se $A=\pi D^2/4$.

![Trecho de tubo com seção transversal circular de área A, comprimento percorrido v vezes delta t e volume correspondente.](/diagramas/hidraulica/volume-vazao/secao-vazao.svg)

*Figura 2 — Modelo geométrico da relação entre área, velocidade e vazão. Perfil uniforme idealizado; desenho sem escala.*

A vazão e a velocidade não são a mesma grandeza. Para uma vazão fixada, a redução da área aumenta a velocidade média. O estudo detalhado dessa relação e da continuidade será realizado no Módulo 03.

### Vazão mássica

A vazão mássica ($\dot m$) representa a massa transportada por unidade de tempo. Para massa específica uniforme e constante na seção:

$$
\boxed{\dot m=\rho Q}
$$

Sua unidade SI é kg/s. Com água de massa específica aproximada de 1 000 kg/m³, uma vazão de 1 L/s corresponde a uma vazão mássica de aproximadamente 1 kg/s.

### Exemplo resolvido — Abastecimento de um reservatório

Um reservatório inicialmente vazio, de capacidade 10 000 L, recebe água a uma vazão constante de 500 L/min, sem saída de água. Determine o tempo de enchimento e a velocidade média em uma tubulação de diâmetro interno de 75 mm.

$$
t=\frac{V}{Q}=\frac{10\,000}{500}=20\,\mathrm{min}
$$

Convertendo para unidades coerentes do SI:

$$
Q=\frac{500}{60\,000}\approx0{,}00833\,\mathrm{m^3/s}
$$

$$
A=\frac{\pi(0{,}075)^2}{4}\approx0{,}00442\,\mathrm{m^2}
$$

$$
\boxed{\bar v=\frac{Q}{A}\approx1{,}89\,\mathrm{m/s}}
$$

O reservatório leva 20 minutos para encher nas condições adotadas. Na prática, a vazão disponível depende das características do abastecimento e das perdas de carga. Os valores deste exemplo são didáticos, não requisitos normativos.

### Laboratório virtual

Altere a capacidade do reservatório, a vazão e o diâmetro interno da tubulação. Use o controle de tempo para acompanhar o volume armazenado. Observe que, para uma vazão fixada, o diâmetro altera a velocidade, mas não o tempo de enchimento.

<iframe src="/laboratorios/hidraulica/volume-vazao/index.html" title="Laboratório de volume e vazão" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/volume-vazao/index.html).

Hipóteses: água incompressível, massa específica aproximada de 1 000 kg/m³, vazão prescrita e constante durante o enchimento, reservatório inicialmente vazio e sem saída. O modelo interrompe o abastecimento quando o tanque fica cheio; não calcula a vazão disponível pela pressão da rede.

### Exercícios de fixação

**1.** Uma viatura fornece 600 L/min durante 4 minutos. Qual o volume fornecido e a vazão em m³/h?

<details><summary>Ver resolução</summary>
<p>V = 600 × 4 = <strong>2 400 L (2,4 m³)</strong>.</p>
<p>Q = 600 × 0,06 = <strong>36 m³/h</strong>.</p>
</details>

**2.** Uma tubulação de diâmetro interno de 50 mm conduz 300 L/min de água. Determine a velocidade média e a vazão mássica.

<details><summary>Ver resolução</summary>
<p>Q = 300/60 000 = 0,005 m³/s.</p>
<p>A = π × (0,05)²/4 ≈ 0,0019635 m².</p>
<p>v̄ = Q/A ≈ <strong>2,55 m/s</strong>.</p>
<p>Adotando ρ = 1 000 kg/m³, a vazão mássica é <strong>5 kg/s</strong>.</p>
</details>

## 1.5. Força e pressão

A força é uma interação capaz de alterar o movimento ou deformar um corpo. Nos sistemas hidráulicos, é importante distinguir a força que atua sobre uma superfície da pressão exercida pelo fluido sobre ela.

### Da força à pressão

A força é vetorial e tem unidade SI newton (N). Em um fluido em repouso, as forças de pressão atuam perpendicularmente às superfícies de contato. A pressão média corresponde à componente normal da força distribuída pela área:

$$
p_{\mathrm{m}}=\frac{F_n}{A}
$$

Se a pressão for uniforme, $p=p_{\mathrm{m}}$ e $F_n=pA$. Em uma distribuição não uniforme, a pressão local é dada por $p=dF_n/dA$, considerando a intensidade da força normal compressiva. A pressão é escalar, embora a força produzida por ela tenha direção e sentido.

![Pistões com a mesma força normal e áreas diferentes.](/diagramas/hidraulica/forca-pressao/area-pressao.svg)

*Figura — Para a mesma força, uma área menor produz maior pressão média. Esquema autoral.*

### Unidades e análise dimensional

$$
[p]=\frac{MLT^{-2}}{L^2}=ML^{-1}T^{-2}
$$

$$
1\,\mathrm{Pa}=1\,\mathrm{N/m^2},\qquad 1\,\mathrm{kPa}=1000\,\mathrm{Pa}
$$

A pressão em um ponto não é a força total aplicada a uma parede. Para obter essa força em uma superfície plana, é necessário conhecer sua área e a distribuição de pressão. Pressões absoluta e manométrica serão estudadas no Módulo 02.

### Aplicação à SCI

Uma tampa de inspeção de uma tubulação idealizada tem área interna de 0,02 m². Se a diferença uniforme de pressão entre suas faces for 300 kPa, qual a força resultante normal produzida por essa diferença?

$$
F_n=\Delta p A=300\,000\cdot0{,}02=6000\,\mathrm N=6\,\mathrm{kN}
$$

![Forças normais em uma tampa de tubulação submetida a diferença de pressão.](/diagramas/hidraulica/forca-pressao/tampa.svg)

*Figura — A diferença de pressão gera uma resultante normal sobre a tampa. Não representa um detalhe construtivo.*

Essa força precisa ser considerada na análise de componentes e suportes. O exemplo não dimensiona fixações nem estabelece pressão de ensaio ou de operação.

### Laboratório virtual

Altere a força normal e o diâmetro de um pistão circular. Observe como a pressão média varia com a área. O modelo considera uma carga normal uniforme, sem atrito e sem peso próprio do pistão.

<iframe src="/laboratorios/hidraulica/forca-pressao/index.html" title="Laboratório 1.5 — Força e pressão" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/forca-pressao/index.html).

### Exercícios de fixação

**1.** Uma força normal de 2 000 N distribui-se uniformemente por 0,01 m². Qual a pressão média?

<details><summary>Ver resolução</summary>
<p>p = 2 000/0,01 = 200 000 Pa = <strong>200 kPa</strong>.</p>
</details>

**2.** Mantendo a força normal constante, o que acontece com a pressão se o diâmetro de um pistão circular dobrar?

<details><summary>Ver resolução</summary>
<p>A área A = πD²/4 aumenta quatro vezes. A pressão média passa a ser <strong>um quarto do valor inicial</strong>.</p>
</details>

## 1.6. Trabalho, energia e potência

Elevar água até um reservatório, acelerar um escoamento ou vencer resistências hidráulicas exige transferência de energia. A potência indica a rapidez com que essa transferência ocorre.

### Trabalho mecânico

Para uma força constante, o trabalho é o produto escalar entre a força e o deslocamento:

$$
W=\mathbf F\cdot\Delta\mathbf r=Fs\cos\theta
$$

Em que $s$ é o módulo do deslocamento e $\theta$ é o ângulo entre força e deslocamento. A unidade é o joule (J), equivalente a N·m. Para elevar uma massa lentamente, sem perdas e sem mudança de velocidade, o trabalho externo é igual ao aumento de energia potencial gravitacional.

### Energia mecânica

Duas formas importantes de energia mecânica são a energia cinética e a energia potencial gravitacional, medidas em joules:

$$
E_c=\frac{mv^2}{2},\qquad E_p=mgz
$$

A altura $z$ é medida em relação a um referencial escolhido. Para a água em escoamento, também é relevante o trabalho das forças de pressão. Em uma situação idealizada de pressão uniforme constante, o trabalho de pressão associado ao deslocamento de um volume $\Delta V$ é $p\Delta V$. A reunião desses conceitos será desenvolvida no Módulo 04.

![Reservatórios em níveis diferentes e energia potencial da água.](/diagramas/hidraulica/trabalho-energia-potencia/energia-elevacao.svg)

*Figura — Elevar água aumenta sua energia potencial gravitacional. Esquema autoral.*

### Potência

A potência média é o trabalho dividido pelo intervalo de tempo; a instantânea é a taxa de realização de trabalho:

$$
\mathcal P_m=\frac{W}{\Delta t},\qquad \mathcal P=\frac{dW}{dt}
$$

$$
[W]=ML^2T^{-2},\qquad [\mathcal P]=ML^2T^{-3}
$$

A unidade SI de potência é o watt (W = J/s). Para elevar uma vazão constante de água por uma diferença de altura $\Delta z$, a potência ideal de elevação é:

$$
\mathcal P_h=\frac{mg\Delta z}{\Delta t}=\rho g Q\Delta z
$$

Esse resultado corresponde ao caso em que somente a elevação precisa ser vencida. Em sistemas reais, a carga hidráulica necessária $H$ pode incluir diferenças de pressão, velocidade e perdas; a expressão geral de potência hidráulica útil de uma bomba é $\mathcal P_h=\rho gQH$.

Se o rendimento da bomba for $\eta_b$, a potência de eixo requerida é $\mathcal P_{\mathrm{eixo}}=\mathcal P_h/\eta_b$. A potência elétrica de entrada ainda depende do rendimento do motor e de outros componentes.

![Fluxo de potência entre eixo, bomba, água e perdas.](/diagramas/hidraulica/trabalho-energia-potencia/potencia-rendimento.svg)

*Figura — Balanço ilustrativo da potência em uma bomba com rendimento de 75%.*

### Aplicação à SCI

Considere uma bomba idealizada elevando 600 L/min de água por 20 m, com rendimento de 75%. Adote $\rho=1000\,\mathrm{kg/m^3}$ e $g=9{,}81\,\mathrm{m/s^2}$, sem outras diferenças de carga.

$$
Q=0{,}01\,\mathrm{m^3/s}
$$

$$
\mathcal P_h=1000\cdot9{,}81\cdot0{,}01\cdot20=1962\,\mathrm W
$$

$$
\mathcal P_{\mathrm{eixo}}=\frac{1962}{0{,}75}=2616\,\mathrm W\approx2{,}62\,\mathrm{kW}
$$

O cálculo não é uma seleção de bomba. A carga real, as curvas características e os rendimentos de operação serão abordados nos módulos posteriores.

### Laboratório virtual

Varie a vazão, a elevação e o rendimento. Compare potência útil, potência no eixo e potência dissipada na bomba idealizada. O modelo usa água homogênea, elevação como única diferença de carga e rendimento prescrito.

<iframe src="/laboratorios/hidraulica/trabalho-energia-potencia/index.html" title="Laboratório 1.6 — Trabalho, energia e potência" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/trabalho-energia-potencia/index.html).

### Exercícios de fixação

**1.** Elevar 500 kg de água em 10 m exige quanto trabalho ideal? Adote g = 9,81 m/s².

<details><summary>Ver resolução</summary>
<p>W = 500 × 9,81 × 10 = <strong>49 050 J</strong> (49,05 kJ).</p>
</details>

**2.** Uma bomba fornece 3 kW de potência hidráulica com rendimento de 60%. Qual a potência no eixo?

<details><summary>Ver resolução</summary>
<p>Potência de eixo = 3/0,60 = <strong>5 kW</strong>. A diferença de 2 kW é dissipada na bomba.</p>
</details>

## 1.7. Sistemas de unidades e conversões

Uma mesma grandeza física pode ser expressa em diferentes unidades. Em hidráulica, converter corretamente os dados é tão importante quanto escolher a equação adequada. O Sistema Internacional de Unidades (SI) será nosso padrão de cálculo.

### Dimensões e unidades

A dimensão identifica a natureza física de uma grandeza. A unidade estabelece uma referência para expressar seu valor. As dimensões mecânicas fundamentais usadas neste livro são massa ($M$), comprimento ($L$) e tempo ($T$). A temperatura também é uma dimensão fundamental relevante às propriedades dos fluidos.

| Grandeza | Dimensão | Unidade SI coerente |
|---|---|---|
| Massa | $M$ | kg |
| Comprimento | $L$ | m |
| Tempo | $T$ | s |
| Área | $L^2$ | m² |
| Volume | $L^3$ | m³ |
| Vazão volumétrica | $L^3T^{-1}$ | m³/s |
| Pressão | $ML^{-1}T^{-2}$ | Pa |
| Potência | $ML^2T^{-3}$ | W |

Uma equação fisicamente válida precisa ser dimensionalmente homogênea. A análise dimensional detecta incompatibilidades, mas não demonstra sozinha que uma equação está correta.

### Prefixos e fatores de conversão

| Prefixo | Símbolo | Fator |
|---|---|---:|
| quilo | k | 10³ |
| centi | c | 10⁻² |
| mili | m | 10⁻³ |
| micro | µ | 10⁻⁶ |

Para converter unidades, multiplica-se a quantidade por uma razão equivalente a 1, escolhendo sua orientação para cancelar a unidade de origem.

$$
75\,\mathrm{mm}\cdot\frac{1\,\mathrm m}{1000\,\mathrm{mm}}=0{,}075\,\mathrm m
$$

Em áreas e volumes, o fator de comprimento deve ser elevado à potência correspondente:

$$
1\,\mathrm{cm^2}=10^{-4}\,\mathrm{m^2},\qquad 1\,\mathrm{cm^3}=10^{-6}\,\mathrm{m^3}
$$

![Comparação entre fatores de conversão de comprimento, área e volume.](/diagramas/hidraulica/sistemas-unidades/potencias-unidades.svg)

*Figura — A conversão de comprimento deve ser elevada ao quadrado ou ao cubo conforme a grandeza.*

O litro é uma unidade aceita para uso com o SI, sendo 1 L = 1 dm³ = 0,001 m³. O minuto e a hora também são aceitos: 1 min = 60 s e 1 h = 3600 s.

### Aplicação à SCI

Uma tubulação possui diâmetro interno de 75 mm. Sua área de seção circular em m² é:

$$
A=\frac{\pi D^2}{4}=\frac{\pi(0{,}075)^2}{4}\approx0{,}004418\,\mathrm{m^2}
$$

Inserir 75 diretamente em uma equação que espera metros produziria uma área um milhão de vezes maior. Por isso, converteremos as entradas para unidades coerentes antes de executar os cálculos.

![Sequência de conversão de 75 mm para metros antes de calcular a área.](/diagramas/hidraulica/sistemas-unidades/fluxo-conversao.svg)

*Figura — Procedimento de cálculo com conversão antes da aplicação da equação.*

### Laboratório virtual

Selecione uma grandeza e converta entre unidades compatíveis. O conversor utiliza fatores exatos de comprimento, área, volume, massa e tempo; não mistura grandezas diferentes.

<iframe src="/laboratorios/hidraulica/sistemas-unidades/index.html" title="Laboratório 1.7 — Sistemas de unidades e conversões" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/sistemas-unidades/index.html).

### Exercícios de fixação

**1.** Converta 250 cm² em m².

<details><summary>Ver resolução</summary>
<p>250 × 10⁻⁴ = <strong>0,025 m²</strong>.</p>
</details>

**2.** Converta 18 000 L em m³ e 2,5 h em segundos.

<details><summary>Ver resolução</summary>
<p>18 000/1 000 = <strong>18 m³</strong>. Para o tempo: 2,5 × 3 600 = <strong>9 000 s</strong>.</p>
</details>

## 1.8. Unidades utilizadas nos sistemas hidráulicos de incêndio: mca, bar, psi, kPa, L/min, m³/h, cv, hp e kW

Projetos, manômetros, catálogos de bombas e documentos técnicos podem apresentar a mesma grandeza em unidades diferentes. Este tópico reúne as conversões mais recorrentes na hidráulica de incêndio, sem estabelecer exigências normativas.

### Pressão e altura de coluna de água

O pascal é a unidade SI de pressão. Em SCI, são usuais kPa, bar, psi e metro de coluna de água (mca). A pressão equivalente a uma coluna estática é dada por $p=\rho gh$. No caso da unidade convencional mca, adotaremos a referência $\rho=1000\,\mathrm{kg/m^3}$ e $g_n=9{,}80665\,\mathrm{m/s^2}$; portanto:

$$
1\,\mathrm{mca}=9{,}80665\,\mathrm{kPa}
$$

Na análise de uma coluna física real, devem ser usadas a massa específica e a gravidade pertinentes. O mca como unidade de pressão equivalente não deve ser confundido com toda a carga hidráulica de um sistema.

| Unidade | Equivalente em kPa |
|---|---:|
| 1 bar | 100 (exato) |
| 1 psi (lbf/in²) | ≈ 6,894757 |
| 1 mca (convenção adotada) | 9,80665 |
| 1 kgf/cm² | 98,0665 |

![Equivalências de pressão para 1 bar.](/diagramas/hidraulica/unidades-sci/pressao-equivalencias.svg)

*Figura — Diferentes unidades, mesma pressão; valores arredondados na figura.*

### Vazão

$$
1\,\mathrm{L/min}=\frac{1}{60\,000}\,\mathrm{m^3/s}=0{,}06\,\mathrm{m^3/h}
$$

Assim, 600 L/min equivalem a 10 L/s ou 36 m³/h. Essas conversões são exatas.

### Potência

O watt e seus múltiplos são as unidades de potência do SI. Também encontramos o cavalo-vapor (cv) e o horsepower mecânico (hp). Eles não são a mesma unidade.

| Unidade | Equivalente em kW |
|---|---:|
| 1 kW | 1 |
| 1 cv (75 kgf·m/s) | 0,73549875 |
| 1 hp mecânico (550 ft·lbf/s) | ≈ 0,745699872 |

![Comparação de unidades de potência e vazão.](/diagramas/hidraulica/unidades-sci/vazao-potencia.svg)

*Figura — Equivalências úteis para leitura de catálogos. Valores arredondados.*

### Aplicação à SCI

Uma bomba apresenta em um ponto de operação hipotético vazão de 600 L/min, elevação de carga de 40 m e potência de eixo de 10 cv. Expresse esses dados em unidades coerentes do SI.

$$
Q=\frac{600}{60\,000}=0{,}01\,\mathrm{m^3/s}
$$

A carga hidráulica continua sendo 40 m. A pressão equivalente a essa altura de água na convenção adotada é $40\cdot9{,}80665=392{,}266\,\mathrm{kPa}$, sem significar que essa seja necessariamente a pressão medida na descarga.

$$
\mathcal P_{\mathrm{eixo}}=10\cdot735{,}49875=7354{,}9875\,\mathrm W\approx7{,}355\,\mathrm{kW}
$$

Não confunda a potência indicada do motor ou do eixo com a potência hidráulica útil. Em casos reais, a seleção depende da curva da bomba, da instalação e dos requisitos aplicáveis.

### Laboratório virtual

Converta pressões, vazões e potências entre as unidades usuais de SCI. O conversor mantém a mesma grandeza física e usa a convenção de mca indicada neste tópico e o hp mecânico.

<iframe src="/laboratorios/hidraulica/unidades-sci/index.html" title="Laboratório 1.8 — Unidades utilizadas nos sistemas hidráulicos de incêndio" loading="lazy" style="display:block;width:100%;height:850px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/unidades-sci/index.html).

### Exercícios de fixação

**1.** Um manômetro indica 4 bar. Expresse essa mesma pressão em kPa e mca convencional.

<details><summary>Ver resolução</summary>
<p>4 × 100 = <strong>400 kPa</strong>. 400/9,80665 ≈ <strong>40,79 mca</strong>.</p>
</details>

**2.** Converta 900 L/min para m³/h e 7,5 cv para kW.

<details><summary>Ver resolução</summary>
<p>900 × 0,06 = <strong>54 m³/h</strong>. 7,5 × 0,73549875 ≈ <strong>5,516 kW</strong>.</p>
</details>

## Exercícios de revisão

Resolva os problemas antes de abrir os gabaritos. A identificação de cada problema permite localizá-lo na obra de referência. As redações são próprias, e as figuras são redesenhos vetoriais. Algumas questões antecipam conceitos dos próximos módulos e incluem as relações necessárias para o cálculo.

Salvo indicação em contrário, adote $g=9{,}81\,\mathrm{m/s^2}$ e $\rho_{\mathrm{água}}=1\,000\,\mathrm{kg/m^3}$. Os dados são didáticos e não estabelecem requisitos normativos.

### Massa, peso e propriedades dos fluidos

**01.** *Referência: Hibbeler 1–22, p. 33.* O recipiente cilíndrico da figura está cheio até 3 m com água a 25 °C. Sua massa quando vazio é 50 kg. Qual é o peso do conjunto? Use a massa específica de 997,1 kg/m³ (Apêndice A do Hibbeler).

![Esquema do problema Hibbeler 1–22.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-01.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>33,68 kN.</p></details>

**02.** *Referência: White P1.9, p. 61.* Uma amostra de 5,7 L de fluido pesa 37,9 N. Determine a massa específica e identifique um possível fluido comparando o resultado com a Tabela 1.4 do White. Use g = 9,807 m/s².

<details><summary>Conferir resposta</summary><p>ρ ≈ 678 kg/m³; gasolina é uma possibilidade (cerca de 680 kg/m³ na tabela), não uma identificação única.</p></details>

**03.** *Referência: Hibbeler 1–5, p. 31.* A 20 °C, o mercúrio tem peso específico de 133 kN/m³. Determine a massa específica e a densidade relativa à água.

<details><summary>Conferir resposta</summary><p>ρ ≈ 13.558 kg/m³; d ≈ 13,56 (referência de 1.000 kg/m³).</p></details>

**04.** *Referência: White P1.25, p. 62.* Um tanque armazena 0,9 m³ de hélio a 200 kPa absolutos e 20 °C. Qual é a massa do gás na Terra e na Lua? Para esta adaptação introdutória, considere o hélio ideal e use $m=pV/(RT)$, com $R=2077\,\mathrm{J/(kg\cdot K)}$ e temperatura absoluta. A parte de expansão térmica do original fica para estudo complementar.

<details><summary>Conferir resposta</summary><p>0,296 kg em ambos os locais.</p></details>

### Viscosidade dinâmica e cinemática

**05.** *Referência: White P1.38, p. 63; Fig. 1.8, p. 40.* Entre as duas placas da figura há glicerina a 20 °C, com espaçamento de 6 mm. A placa superior move-se a 5,5 m/s. Determine a tensão de cisalhamento para perfil linear. Utilize μ = 1,5 Pa·s e ρ = 1.260 kg/m³, valores da Tabela 1.4. Como antecipação, calcule também $Re=\rho Vh/\mu$.

![Esquema do problema White P1.38.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-05.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>τ = 1.375 Pa; Re ≈ 27,72.</p></details>

**06.** *Referência: Hibbeler 1–39, p. 35.* Um eixo de 30 mm de diâmetro desliza em um mancal de 50 mm de comprimento. A folga radial de 1 mm contém lubrificante newtoniano, com perfil linear. Uma força P de 2 N mantém a velocidade de 0,5 m/s. Determine a viscosidade e a nova velocidade uniforme para P = 8 N.

![Esquema do problema Hibbeler 1–39.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-06.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>μ ≈ 0,849 Pa·s; V = 2,0 m/s.</p></details>

**07.** *Referência: White P1.47, p. 64.* Um eixo de 6,00 cm de diâmetro move-se axialmente dentro de um mancal de diâmetro interno 6,02 cm e comprimento 40 cm. O óleo na folga uniforme possui ν = 0,003 m²/s e d = 0,88. Para velocidade de 0,4 m/s, calcule a força necessária, considerando perfil linear e desprezando efeitos das extremidades.

<details><summary>Conferir resposta</summary><p>F ≈ 796 N.</p></details>

**08.** *Referência: White P1.48, p. 64.* Uma placa central de área de contato A em cada face move-se entre duas superfícies fixas. Os filmes possuem espessuras h₁ e h₂ distintas e viscosidades μ₁ e μ₂. Para perfis lineares, obtenha a força F necessária para velocidade V. As viscosidades precisam obedecer a alguma relação entre si?

![Esquema do problema White P1.48.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-08.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>F = AV(μ₁/h₁ + μ₂/h₂). Não há relação obrigatória entre μ₁ e μ₂.</p></details>

### Volume e vazão

**09.** *Referência: White P1.7, p. 61.* Uma mangueira enche um tambor de 208 L em 2 min e 37 s, com água a 20 °C. Calcule a vazão volumétrica em m³/s e a vazão em peso (N/s). Adote ρ = 998 kg/m³.

<details><summary>Conferir resposta</summary><p>Q ≈ 0,001325 m³/s; vazão em peso ≈ 12,97 N/s.</p></details>

**10.** *Referência: Hibbeler F4–1, p. 186.* Água entra no tanque pelo duto retangular da figura, com velocidade média de 16 m/s. Use ρ = 1.000 kg/m³ e a seção perpendicular ao escoamento indicada no detalhe da figura para obter a vazão mássica.

![Esquema do problema Hibbeler F4–1.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-10.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>41,57 kg/s.</p></details>

**11.** *Referência: Hibbeler F4–3, p. 186.* Na tubulação ilustrada, de diâmetro interno 300 mm, a água tem velocidade média de 8 m/s. Determine a vazão volumétrica e a vazão mássica.

![Esquema do problema Hibbeler F4–3.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-11.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>Q ≈ 0,5655 m³/s; vazão mássica ≈ 565,5 kg/s.</p></details>

### Força e pressão

**12.** *Referência: Hibbeler F2–1, p. 100.* Na tubulação AB cheia de água, a pressão absoluta em A vale 400 kPa e a atmosférica vale 101 kPa. O diâmetro interno é 50 mm. Determine a força resultante exercida pela água e pelo ar sobre a tampa em B. **Antecipação de hidrostática:** utilize $p_B=p_A-\rho g(z_B-z_A)$, com o desnível da figura.

![Esquema do problema Hibbeler F2–1.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-12.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>F ≈ 581,3 N, vertical para cima.</p></details>

**13.** *Referência: White P1.26, p. 62.* Um pneu contém 85 L de ar a 24 °C e indica 32 psi de pressão manométrica, ao nível do mar. Converta a pressão indicada para kPa e calcule o peso do ar. **Complemento:** para o peso, adote ar ideal, $m=p_{abs}V/(RT)$, $R=287\,\mathrm{J/(kg\cdot K)}$, $p_{atm}=101325\,\mathrm{Pa}$.

<details><summary>Conferir resposta</summary><p>220,63 kPa (manométrica); peso ≈ 3,15 N.</p></details>

### Trabalho, energia e potência

**14.** *Referência: Hibbeler F5–11, p. 250.* Na instalação da figura, a água chega à bomba em A com pressão manométrica de 80 kPa e velocidade de 2 m/s. A descarga livre em B ocorre 8 m acima, por tubo de diâmetro interno 50 mm, com vazão de 0,02 m³/s. A perda de carga total é 0,75 m. Determine a potência transferida ao líquido. **Antecipação de energia:** use $\mathcal P_h=\rho gQH_b$, com $H_b=(p_B-p_A)/(\rho g)+(v_B^2-v_A^2)/(2g)+z_B-z_A+h_L$ e $v_B=Q/A_B$.

![Esquema do problema Hibbeler F5–11.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-14.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>Potência hidráulica ≈ 1,114 kW.</p></details>

**15.** *Referência: White P1.13, p. 61.* Uma bomba fornece 40 L/s e eleva a pressão em 241,3 kPa. A potência de acionamento é de 16 hp mecânicos. Determine a eficiência a partir da razão entre a potência útil QΔp e a potência fornecida.

<details><summary>Conferir resposta</summary><p>η ≈ 80,90%.</p></details>

**16.** *Referência: White P1.52, p. 65.* A correia da figura move-se a velocidade V sobre o tanque de óleo, de viscosidade μ. Admitindo perfil linear no filme, obtenha a expressão da potência em função de h, L, V, b e μ. Calcule seu valor para V = 2,5 m/s, L = 2 m, b = 60 cm, h = 3 cm e óleo SAE 30W a 20 °C, usando μ ≈ 0,29 Pa·s.

![Esquema do problema White P1.52.](/diagramas/hidraulica/exercicios-modulo-01-fiel/questao-16.svg)

*Redesenho didático, sem escala.*

<details><summary>Conferir resposta</summary><p>P = μLbV²/h; P ≈ 72,5 W.</p></details>

### Sistemas de unidades, conversões e análise dimensional

**17.** *Referência: Hibbeler 1–1, p. 31.* Calcule e expresse em unidades SI, com três algarismos significativos: (a) $(425\,\mathrm{mN})^2$; (b) $(67300\,\mathrm{ms})^2$; (c) $\sqrt{723\times10^6}\,\mathrm{mm}$.

<details><summary>Conferir resposta</summary><p>(a) 0,181 N²; (b) 4,53 × 10³ s²; (c) 26,9 m.</p></details>

**18.** *Referência: Hibbeler 1–2, p. 31.* Simplifique e expresse em unidades SI, com três algarismos significativos: (a) $749\,\mathrm{\mu m}/(63\,\mathrm{ms})$; (b) $(34\,\mathrm{mm})(0{,}0763\,\mathrm{Ms})/(263\,\mathrm{mg})$; (c) $(4{,}78\,\mathrm{mm})(263\,\mathrm{Mg})$.

<details><summary>Conferir resposta</summary><p>(a) 0,0119 m/s; (b) 9,86 × 10⁶ m·s/kg; (c) 1,26 × 10³ kg·m.</p></details>

**19.** *Referência: Hibbeler 1–3, p. 31.* Reescreva as combinações de unidades de modo coerente com o SI: (a) GN·µm; (b) kg/µm; (c) N/(ks)²; (d) kN/µs.

<details><summary>Conferir resposta</summary><p>(a) 10³ N·m; (b) 10⁶ kg/m; (c) 10⁻⁶ N/s²; (d) 10⁹ N/s.</p></details>

**20.** *Referência: White P1.11, p. 61.* Considere a hipótese de Stokes: em um escoamento muito viscoso, a força de arrasto F sobre uma partícula depende apenas da viscosidade dinâmica μ, da velocidade V e da dimensão D da partícula. Encontre uma expressão dimensionalmente homogênea do tipo $F=C\mu^a V^b D^c$, com C adimensional.

<details><summary>Conferir resposta</summary><p>a = b = c = 1; F = CμVD. O valor de C não pode ser obtido somente por análise dimensional.</p></details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.


