---
title: "Hidrodinâmica"
description: "Vazão, velocidade, continuidade e regimes de escoamento."
area: "hidraulica"
module: "hidrodinamica"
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

Vazão, velocidade, continuidade e regimes de escoamento. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 3.1. Conceito de escoamento

Escoamento é o movimento de um fluido, descrito por um campo de velocidades $\vec v(\vec x,t)$. Diferentemente da hidrostática, agora há transporte de massa e, em geral, variação de quantidade de movimento. A descrição euleriana observa propriedades em pontos do espaço; a lagrangiana acompanha partículas individuais.

$$\vec v=u\,\vec e_x+v\,\vec e_y+w\,\vec e_z,\qquad [v]=LT^{-1}$$

### Fundamentação física

Uma linha de corrente é tangente ao vetor velocidade instantâneo em todos os seus pontos. Uma trajetória é o caminho percorrido por uma partícula ao longo do tempo. Uma linha de emissão reúne partículas que passaram por um ponto fixo. Em escoamento permanente, essas três linhas coincidem (quando definidas e para a mesma passagem); em um campo variável no tempo, não necessariamente.

Para um campo uniforme bidimensional e constante, $u$ e $v$ são constantes. A posição de uma partícula que parte de $(x_0,y_0)$ é

$$x=x_0+ut,\qquad y=y_0+vt,\qquad |\vec v|=\sqrt{u^2+v^2}.$$

A vazão descreve quanto fluido atravessa uma seção por tempo, enquanto a velocidade descreve o movimento local. Uma tubulação pode transportar a mesma vazão de outra e apresentar velocidade diferente.

### Aplicação à SCI

É útil distinguir o caminho da água através da rede de hidrantes da direção instantânea da velocidade em cada ponto. Em um cotovelo, a direção muda mesmo que a rapidez média seja constante. O laboratório representa apenas um campo uniforme em duas dimensões, não a solução do escoamento dentro de um acessório.

### Exemplo resolvido

Uma partícula parte da origem com $u=3\,\mathrm{m/s}$ e $v=4\,\mathrm{m/s}$. Após 2 s, está em $(6,8)\,\mathrm m$; sua rapidez é $\sqrt{3^2+4^2}=5\,\mathrm{m/s}$ e o deslocamento tem módulo 10 m.

### Diagrama e laboratório virtual

![Conceito de escoamento — esquema didático](/diagramas/hidraulica/conceito-escoamento/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/conceito-escoamento/index.html" title="Laboratório 3.1 — Conceito de escoamento" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/conceito-escoamento/index.html).

### Exercícios de fixação

**1.** Para u = 2 m/s e v = 0, qual o deslocamento em 3 s?

<details><summary>Ver resolução</summary><p>6 m na direção x.</p></details>

**2.** Uma partícula precisa seguir uma mesma linha de corrente em um campo transiente?

<details><summary>Ver resolução</summary><p>Não necessariamente; o campo de velocidades pode mudar com o tempo.</p></details>

## 3.2. Escoamento permanente e transiente

Em um escoamento permanente, as propriedades em cada ponto fixo não variam com o tempo; podem variar de um ponto para outro. Em um escoamento transiente (não permanente), ao menos uma propriedade local varia com o tempo.

$$\left.\frac{\partial \vec v}{\partial t}\right|_{\vec x}=0\quad\text{(permanente)}$$

### Fundamentação física

A aceleração de uma partícula inclui uma parcela local e outra convectiva:

$$\frac{D\vec v}{Dt}=\frac{\partial\vec v}{\partial t}+(\vec v\cdot\nabla)\vec v.$$

Assim, permanente não significa aceleração nula: em um redutor, a velocidade média cresce ao longo do conduto. No modelo unidimensional a seguir, considere a velocidade em uma seção fixa como $V(t)=V_0+at$, com $a$ constante no intervalo analisado. A vazão, se a área é fixa e o perfil é representado pela média, é $Q(t)=AV(t)$. O volume acumulado que passa pela seção desde o instante inicial é

$$\mathcal V(t)=A\left(V_0t+\frac{at^2}{2}\right).$$

### Aplicação à SCI

A abertura de uma válvula, a partida de uma bomba e o fechamento de um esguicho podem produzir transientes. A análise de regime permanente é adequada somente quando as variáveis relevantes se estabilizam ou quando a aproximação é justificada. Este modelo de rampa é cinemático e não calcula golpe de aríete, propagação de ondas de pressão ou partida real de bombas.

### Exemplo resolvido

Com $A=0{,}005\,\mathrm{m^2}$, $V_0=1\,\mathrm{m/s}$ e $a=0{,}5\,\mathrm{m/s^2}$, após 4 s a velocidade é 3 m/s, a vazão instantânea é 900 L/min e o volume que passou pela seção é 40 L.

### Diagrama e laboratório virtual

![Escoamento permanente e transiente — esquema didático](/diagramas/hidraulica/escoamento-permanente-transiente/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/escoamento-permanente-transiente/index.html" title="Laboratório 3.2 — Escoamento permanente e transiente" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/escoamento-permanente-transiente/index.html).

### Exercícios de fixação

**1.** Velocidade varia de 2 para 4 m/s em 4 s, linearmente. Qual a aceleração local?

<details><summary>Ver resolução</summary><p>0,5 m/s².</p></details>

**2.** Um redutor opera com vazão constante. O escoamento pode ser permanente mesmo com velocidades diferentes?

<details><summary>Ver resolução</summary><p>Sim. A diferença espacial não implica variação temporal.</p></details>

## 3.3. Escoamento em condutos forçados

Um conduto forçado opera com a seção transversal completamente preenchida pelo fluido, sem superfície livre ao longo do trecho analisado. O escoamento em conduto livre possui superfície livre em contato com um gás. A distinção é hidráulica, não depende apenas de a tubulação estar aberta ou fechada geometricamente.

### Fundamentação física

Em conduto circular completamente cheio, a área de escoamento é $A=\pi D^2/4$. A pressão interna pode ser maior ou menor que a atmosférica; não se conclui que a pressão manométrica seja positiva somente porque o tubo está cheio. Para água, considerada incompressível, o fluxo de massa é

$$\dot m=\rho Q=\rho A V_m.$$

Uma seção parcialmente preenchida possui área molhada diferente. Se a superfície é livre e a profundidade é metade do diâmetro, a área é $\pi D^2/8$. À mesma velocidade média, a vazão seria metade da seção cheia. Trata-se de comparação geométrica, não de uma previsão de que as duas velocidades serão iguais.

### Aplicação à SCI

Tubulações de hidrantes e redes de chuveiros automáticos em operação hidráulica usualmente trabalham cheias. Sistemas secos, enchimento, ar aprisionado e transientes exigem modelos adicionais. O laboratório compara áreas e vazões a uma velocidade média imposta, sem resolver pressões nem energia.

### Exemplo resolvido

Para $D=100\,\mathrm{mm}$ e $V_m=2\,\mathrm{m/s}$, o tubo cheio tem área $0{,}007854\,\mathrm{m^2}$ e vazão aproximada de 942,48 L/min. Na condição geométrica de meia seção, à mesma velocidade, seriam 471,24 L/min.

### Diagrama e laboratório virtual

![Escoamento em condutos forçados — esquema didático](/diagramas/hidraulica/condutos-forcados/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/condutos-forcados/index.html" title="Laboratório 3.3 — Escoamento em condutos forçados" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/condutos-forcados/index.html).

### Exercícios de fixação

**1.** Um tubo cheio pode ter pressão manométrica negativa?

<details><summary>Ver resolução</summary><p>Sim. A pressão pode ser subatmosférica, sem que exista necessariamente uma superfície livre.</p></details>

**2.** Qual a razão entre vazões da seção meia cheia e cheia, à mesma velocidade média?

<details><summary>Ver resolução</summary><p>0,5.</p></details>

## 3.4. Área da seção transversal de uma tubulação

A seção transversal é uma superfície de corte perpendicular ao eixo local da tubulação. Para o cálculo de vazão em tubo circular cheio, utiliza-se o diâmetro interno efetivo, não o diâmetro externo nem necessariamente o diâmetro nominal (DN).

$$A=\frac{\pi D_i^2}{4},\qquad D_i=D_e-2e,\qquad [A]=L^2$$

### Fundamentação física

A área varia com o quadrado do diâmetro. Multiplicar o diâmetro interno por um fator $k$ multiplica a área por $k^2$. Para seção retangular cheia de largura $b$ e altura $h$, $A=bh$. Em uma seção anular concêntrica, $A=\pi(D_i^2-d^2)/4$, sendo $d$ o diâmetro do obstáculo interno. As conversões devem anteceder a substituição: $1\,\mathrm{mm^2}=10^{-6}\,\mathrm{m^2}$.

O diâmetro hidráulico $D_h=4A/P_m$ (perímetro molhado $P_m$) é uma grandeza usada em correlações para dutos; não é um substituto universal do diâmetro na fórmula de área.

### Aplicação à SCI

Tubos de mesmo DN podem apresentar áreas internas distintas devido à espessura de parede e ao material. Na prática, consultar dimensões reais do fabricante, inclusive acessórios e mangueiras. O laboratório considera seção circular e parede uniforme.

### Exemplo resolvido

Um tubo tem $D_e=110\,\mathrm{mm}$ e $e=5\,\mathrm{mm}$. Logo $D_i=100\,\mathrm{mm}=0{,}1\,\mathrm m$ e $A=7{,}854\times10^{-3}\,\mathrm{m^2}=78{,}54\,\mathrm{cm^2}$.

### Diagrama e laboratório virtual

![Área da seção transversal de uma tubulação — esquema didático](/diagramas/hidraulica/secao-transversal/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/secao-transversal/index.html" title="Laboratório 3.4 — Área da seção transversal de uma tubulação" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/secao-transversal/index.html).

### Exercícios de fixação

**1.** Qual a área interna de um tubo de diâmetro interno de 50 mm?

<details><summary>Ver resolução</summary><p>0,0019635 m² ou 19,635 cm².</p></details>

**2.** Se o diâmetro interno dobra, por quanto a área aumenta?

<details><summary>Ver resolução</summary><p>A área se torna quatro vezes maior.</p></details>

## 3.5. Velocidade de escoamento

A velocidade em um ponto é uma grandeza vetorial. Em uma seção de escoamento, a componente normal à seção pode variar de ponto para ponto. Para obter a velocidade média de transporte, integra-se essa componente e divide-se pela área.

$$V_m=\frac{1}{A}\int_A \vec v\cdot\vec n\,dA=\frac{Q}{A}$$

### Fundamentação física

Em um tubo circular com fluido newtoniano, regime laminar plenamente desenvolvido, parede fixa e não deslizamento, o perfil axial é parabólico:

$$u(r)=u_{max}\left(1-\frac{r^2}{R^2}\right),\qquad Q=2\pi\int_0^R u(r)r\,dr=\frac{\pi R^2u_{max}}2.$$

Portanto, $V_m=u_{max}/2$ nesse caso específico. Em turbulência, o perfil médio tende a ser mais achatado no núcleo e a relação entre máximo e média não é a mesma. Não se deve tratar a velocidade média como a velocidade em todos os pontos.

### Aplicação à SCI

A velocidade média obtida por $Q/A$ é empregada nos cálculos de redes e perdas de carga; a velocidade local pode diferir significativamente. O laboratório mostra o perfil laminar idealizado e um cálculo de vazão associado, sem assumir que esse perfil seja válido em qualquer condição de operação.

### Exemplo resolvido

Para um perfil parabólico ideal com $u_{max}=0{,}04\,\mathrm{m/s}$ em um tubo de 50 mm, $V_m=0{,}02\,\mathrm{m/s}$ e $Q=2{,}356\,\mathrm{L/min}$. A validade do modelo depende das condições do escoamento.

### Diagrama e laboratório virtual

![Velocidade de escoamento — esquema didático](/diagramas/hidraulica/velocidade-escoamento/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/velocidade-escoamento/index.html" title="Laboratório 3.5 — Velocidade de escoamento" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/velocidade-escoamento/index.html).

### Exercícios de fixação

**1.** Em escoamento laminar desenvolvido, u máximo = 0,08 m/s. Qual a média?

<details><summary>Ver resolução</summary><p>0,04 m/s.</p></details>

**2.** Em tubo com parede fixa e condição de não deslizamento, qual a velocidade do fluido junto à parede?

<details><summary>Ver resolução</summary><p>Zero em relação à parede.</p></details>

## 3.6. Relação entre vazão, velocidade e área

Para uma seção fixa, a vazão volumétrica é a integral do fluxo normal de velocidade. Usando a velocidade média definida no tópico anterior, a identidade torna-se

$$Q=AV_m,\qquad V_m=\frac{Q}{A},\qquad D=\sqrt{\frac{4Q}{\pi V_m}}.$$

### Fundamentação física

A última expressão pressupõe seção circular cheia e $V_m>0$. Se a vazão é expressa em L/min, a conversão para SI é $Q_{SI}=Q_{L/min}/60000$. Em uma tubulação circular cheia, $V_m=4Q/(\pi D^2)$. Para vazão fixa, reduzir o diâmetro à metade quadruplica a velocidade. Para velocidade fixa, dobrar o diâmetro quadruplica a vazão.

A análise dimensional verifica a relação: $[Q]=L^3T^{-1}$, $[A]=L^2$ e $[V_m]=LT^{-1}$. A relação é cinemática: não fornece a pressão necessária para produzir a vazão, que depende de energia e perdas.

### Aplicação à SCI

Uma mangueira ou tubulação de menor diâmetro, para atender a mesma vazão, exige velocidade média maior. Isso pode afetar perdas de carga, comportamento de jatos e transientes; os limites admissíveis devem ser verificados nas normas aplicáveis. O laboratório compara dois diâmetros para a mesma vazão imposta.

### Exemplo resolvido

Para 600 L/min ($0{,}010\,\mathrm{m^3/s}$) e diâmetro interno de 65 mm, $V_m=0{,}010/(\pi\cdot0{,}065^2/4)\approx3{,}014\,\mathrm{m/s}$.

### Diagrama e laboratório virtual

![Relação entre vazão, velocidade e área — esquema didático](/diagramas/hidraulica/relacao-vazao-velocidade-area/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/relacao-vazao-velocidade-area/index.html" title="Laboratório 3.6 — Relação entre vazão, velocidade e área" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/relacao-vazao-velocidade-area/index.html).

### Exercícios de fixação

**1.** 600 L/min em tubo de 100 mm. Calcule a velocidade média.

<details><summary>Ver resolução</summary><p>1,273 m/s.</p></details>

**2.** Qual o diâmetro circular para Q = 300 L/min e V média = 2 m/s?

<details><summary>Ver resolução</summary><p>Aproximadamente 56,4 mm.</p></details>

## 3.7. Equação da continuidade

A continuidade traduz a conservação da massa. Em um volume de controle fixo, a variação de massa armazenada mais o fluxo líquido de massa através da superfície de controle é nula.

$$\frac{d}{dt}\int_{VC}\rho\,d\mathcal V+\int_{SC}\rho\vec v\cdot\vec n\,dA=0$$

### Fundamentação física

A normal $\vec n$ aponta para fora do volume de controle. Entradas têm fluxo negativo e saídas, positivo. Para regime permanente, com uma entrada e uma saída, a taxa de armazenamento é zero. Usando velocidades médias de massa (ou densidade uniforme em cada seção), resulta

$$\rho_1A_1V_1=\rho_2A_2V_2.$$

Para água incompressível de massa específica constante, $Q_1=Q_2$ e $A_1V_1=A_2V_2$. Em uma redução circular, $V_2=V_1(D_1/D_2)^2$. Para um reservatório de área horizontal constante $A_T$, com entradas e saídas volumétricas, $A_T\,dh/dt=\sum Q_e-\sum Q_s$.

### Aplicação à SCI

Na transição entre tubulação, mangueira e esguicho, a conservação de massa determina a relação entre as velocidades. Não determina isoladamente as pressões. Em sistemas com ar, compressibilidade ou vazamentos, as hipóteses precisam ser revistas. O laboratório representa uma redução cheia, sem derivações nem armazenamento.

### Exemplo resolvido

Em uma redução de 100 mm para 50 mm, com $V_1=1{,}5\,\mathrm{m/s}$, $V_2=1{,}5(100/50)^2=6\,\mathrm{m/s}$. A vazão nas duas seções é aproximadamente 706,86 L/min.

### Diagrama e laboratório virtual

![Equação da continuidade — esquema didático](/diagramas/hidraulica/equacao-continuidade/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/equacao-continuidade/index.html" title="Laboratório 3.7 — Equação da continuidade" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/equacao-continuidade/index.html).

### Exercícios de fixação

**1.** D₁ = 80 mm, D₂ = 40 mm e V₁ = 2 m/s. Qual V₂?

<details><summary>Ver resolução</summary><p>8 m/s.</p></details>

**2.** Um reservatório recebe 20 L/s e descarrega 12 L/s. Qual a acumulação volumétrica?

<details><summary>Ver resolução</summary><p>8 L/s, desde que o fluido seja incompressível.</p></details>

## 3.8. Distribuição de vazões em ramificações

Em uma junção de tubulações sem armazenamento significativo, a conservação da massa exige que o fluxo mássico total de entrada seja igual ao de saída. Para água incompressível com massa específica constante,

$$\sum Q_{entrada}=\sum Q_{saída}.$$

### Fundamentação física

Para uma entrada e dois ramais de saída, $Q_0=Q_1+Q_2$. Se a fração destinada ao primeiro ramal é $f=Q_1/Q_0$ (para $Q_0>0$), então $Q_1=fQ_0$, $Q_2=(1-f)Q_0$. As velocidades são $V_i=Q_i/A_i$. Para vazão de entrada nula, ambas são nulas neste modelo de divisão sem retornos.

A continuidade fornece apenas uma relação entre as vazões. Sem condições adicionais, não determina a distribuição: em redes reais são necessárias relações de energia, perdas de carga e condições nos terminais. Ramos de diâmetros iguais não necessariamente recebem vazões iguais.

### Aplicação à SCI

Em uma rede que alimenta hidrantes ou chuveiros simultaneamente, cada trecho a montante deve transportar a soma das vazões a jusante no modelo permanente, respeitando o sentido do fluxo. O laboratório impõe a fração de divisão para explorar a continuidade; não é um dimensionador de rede. O cálculo de divisão espontânea será estudado no Módulo 07.

### Exemplo resolvido

Uma entrada fornece 600 L/min; 40% seguem para o primeiro ramal. Logo $Q_1=240\,\mathrm{L/min}$ e $Q_2=360\,\mathrm{L/min}$. Se ambos têm diâmetro interno de 50 mm, as velocidades são aproximadamente 2,04 e 3,06 m/s.

### Diagrama e laboratório virtual

![Distribuição de vazões em ramificações — esquema didático](/diagramas/hidraulica/distribuicao-vazoes/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/distribuicao-vazoes/index.html" title="Laboratório 3.8 — Distribuição de vazões em ramificações" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/distribuicao-vazoes/index.html).

### Exercícios de fixação

**1.** Uma entrada de 900 L/min alimenta dois ramais. Se Q₁ = 350 L/min, qual Q₂?

<details><summary>Ver resolução</summary><p>550 L/min.</p></details>

**2.** A continuidade sozinha determina a vazão em cada ramal?

<details><summary>Ver resolução</summary><p>Não. São necessárias outras relações ou condições de contorno.</p></details>

## 3.9. Regimes de escoamento laminar, de transição e turbulento

No regime laminar, o movimento ocorre de maneira relativamente ordenada, sem as flutuações típicas da turbulência. No turbulento, as velocidades e pressões instantâneas apresentam flutuações irregulares em múltiplas escalas. Entre eles há uma faixa de transição, sensível às perturbações e às condições de entrada.

### Fundamentação física

O experimento de Reynolds, com um traçador introduzido no escoamento em tubo, permite visualizar diferenças qualitativas entre os regimes. O número adimensional $Re=V_mD/\nu$ relaciona efeitos inerciais e viscosos. Para tubo circular cheio, fluido newtoniano e escoamento interno, adotaremos as faixas indicativas

| Número de Reynolds | Classificação didática |
|---|---|
| $Re<2300$ | Laminar |
| $2300\le Re<4000$ | Transição |
| $Re\ge4000$ | Turbulento |

Os limiares não são universais nem garantem o regime: rugosidade, perturbações e desenvolvimento do escoamento influenciam a transição. Em outras geometrias, os critérios diferem. Em escoamento turbulento estatisticamente permanente, a média pode ser constante no tempo apesar das flutuações instantâneas.

### Aplicação à SCI

A água em redes de incêndio costuma escoar em condições de Reynolds elevado quando há vazões significativas. A identificação do regime orienta as correlações de atrito do Módulo 05. O laboratório representa qualitativamente a dispersão de um traçador; os traçados não são uma solução de dinâmica dos fluidos computacional.

### Exemplo resolvido

Água com $\nu=10^{-6}\,\mathrm{m^2/s}$ em tubo de 50 mm: a $V=0{,}02\,\mathrm{m/s}$, $Re=1000$ (laminar); a 0,06 m/s, $Re=3000$ (transição); a 0,20 m/s, $Re=10000$ (turbulento, pelas faixas adotadas).

### Diagrama e laboratório virtual

![Regimes de escoamento laminar, de transição e turbulento — esquema didático](/diagramas/hidraulica/regimes-escoamento/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/regimes-escoamento/index.html" title="Laboratório 3.9 — Regimes de escoamento laminar, de transição e turbulento" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/regimes-escoamento/index.html).

### Exercícios de fixação

**1.** Classifique Re = 3.000 segundo o critério deste tópico.

<details><summary>Ver resolução</summary><p>Transição.</p></details>

**2.** Um escoamento turbulento pode ser estatisticamente permanente?

<details><summary>Ver resolução</summary><p>Sim. As grandezas médias podem ser independentes do tempo.</p></details>

## 3.10. Número de Reynolds

O número de Reynolds é uma grandeza adimensional que expressa a importância relativa dos efeitos de inércia e de viscosidade. Para um conduto circular cheio, usa-se o diâmetro interno e a velocidade média:

$$Re=\frac{\rho V_mD}{\mu}=\frac{V_mD}{\nu},\qquad \nu=\frac{\mu}{\rho}.$$

### Fundamentação física

As escalas dos termos inerciais e viscosos nas equações de movimento são, respectivamente, $\rho V^2/D$ e $\mu V/D^2$. A razão entre elas conduz a $Re$. A análise dimensional confirma que não há unidade. Substituindo $V_m=4Q/(\pi D^2)$, obtém-se

$$Re=\frac{4\rho Q}{\pi\mu D},\qquad Q_{Re_*}=\frac{Re_*\pi\nu D}{4}.$$

Para uma mesma vazão, aumentar $D$ reduz $Re$; para uma mesma velocidade, aumenta $Re$. A viscosidade depende da temperatura. Use propriedades coerentes com a condição do fluido; o valor aproximado de $\mu=1{,}0\,\mathrm{mPa\,s}$ e $\rho=1000\,\mathrm{kg/m^3}$ representa água perto de 20 °C para fins didáticos.

### Aplicação à SCI

A classificação aproximada do regime e a determinação do fator de atrito exigem conhecer $Re$ e, para certas correlações, a rugosidade relativa. O laboratório calcula Reynolds e a vazão correspondente aos limiares indicativos de 2300 e 4000. Não impõe velocidades admissíveis nem substitui cálculo de perdas.

### Exemplo resolvido

Para $Q=300\,\mathrm{L/min}$, $D=65\,\mathrm{mm}$, $\rho=1000\,\mathrm{kg/m^3}$ e $\mu=0{,}001\,\mathrm{Pa\,s}$, $V_m\approx1{,}507\,\mathrm{m/s}$ e $Re\approx97942$, indicativo de regime turbulento.

### Diagrama e laboratório virtual

![Número de Reynolds — esquema didático](/diagramas/hidraulica/numero-reynolds/esquema.svg)

Altere os controles e compare os resultados com as relações apresentadas. A geometria do esquema é ilustrativa, sem escala.

<iframe src="/laboratorios/hidraulica/numero-reynolds/index.html" title="Laboratório 3.10 — Número de Reynolds" loading="lazy" style="display:block;width:100%;height:950px;border:1px solid #8194a6;border-radius:12px;box-sizing:border-box;"></iframe>

[Abrir o laboratório em página própria](/laboratorios/hidraulica/numero-reynolds/index.html).

### Exercícios de fixação

**1.** Calcule Re para V = 2 m/s, D = 0,05 m e ν = 10⁻⁶ m²/s.

<details><summary>Ver resolução</summary><p>100.000.</p></details>

**2.** À mesma vazão e viscosidade cinemática, dobrar o diâmetro faz o quê com Re?

<details><summary>Ver resolução</summary><p>Reduz Re à metade.</p></details>

## Exercícios de revisão

**01.** O campo de velocidades de um escoamento bidimensional é definido por $u = \left(\frac{1}{4}x\right)$ m/s e $v = (2t)$ m/s, onde $x$ está em metros e $t$ está em segundos. Determine a posição $(x,y)$ de uma partícula quando $t = 2$ s, se a partícula passa pelo ponto $(2\text{ m},6\text{ m})$ quando $t = 0$.

*Referência: Hibbeler, problema F3–1, p. 153.*

![Esquema técnico da questão 01](/diagramas/hidraulica/exercicios-modulo-03/questao-01.svg)

<details>
<summary>Conferir resposta</summary>
<p>x = 3,297 m; y = 10 m.</p>
</details>

**02.** Um campo de escoamento é definido pelas componentes de velocidade $u = (2x^2)$ m/s e $v = (8y)$ m/s, onde $x$ e $y$ estão em metros. Determine a equação da linha de corrente que passa pelo ponto $(2\ \text{m}, 3\ \text{m})$.

*Referência: Hibbeler, problema F3–2, p. 153.*

![Esquema técnico da questão 02](/diagramas/hidraulica/exercicios-modulo-03/questao-02.svg)

<details>
<summary>Conferir resposta</summary>

$y = 3e^{\,2-\frac{4}{x}}$

</details>

**03.** A água escoa em regime permanente através dos tubos com as velocidades médias mostradas. Esboce o volume de controle que contém a água no sistema de tubulação. Indique as superfícies de controle abertas e mostre o sentido positivo de suas áreas. Além disso, indique o sentido das velocidades através dessas superfícies. Identifique as variações locais e convectivas que ocorrem. Considere a água incompressível.

*Referência: Hibbeler, problema 4–1, p. 189.*

![Esquema técnico da questão 03](/diagramas/hidraulica/exercicios-modulo-03/questao-03.svg)

<details>
<summary>Conferir resposta</summary>

O volume de controle compreende toda a água contida no sistema de tubulação. As superfícies de controle abertas são as seções A, B e C, cujos vetores de área apontam para fora do volume de controle.

- **Seção A:** entrada de água com velocidade de 4 m/s, em sentido contrário ao vetor de área.
- **Seção B:** saída de água com velocidade de 2 m/s, no mesmo sentido do vetor de área.
- **Seção C:** saída de água com velocidade de 1,5 m/s, no mesmo sentido do vetor de área.

A aceleração local é nula, pois o escoamento é permanente.

$$
\frac{\partial \vec{v}}{\partial t}=0
$$

Existe aceleração convectiva devido às mudanças de direção e de magnitude da velocidade ao longo do escoamento, especialmente nos cotovelos e na ramificação.

$$
(\vec{v}\cdot\nabla)\vec{v}\neq 0
$$

</details>

**04.** A água é succionada em regime permanente através da bomba. As velocidades médias estão indicadas. Selecione um volume de controle que contenha a água na bomba e se estenda ligeiramente além dela. Indique as superfícies de controle abertas e mostre o sentido positivo de suas áreas. Além disso, indique o sentido das velocidades através dessas superfícies. Identifique as variações locais e convectivas que ocorrem. Considere a água incompressível.

*Referência: Hibbeler, problema 4–3, p. 189.*

![Esquema técnico da questão 04](/diagramas/hidraulica/exercicios-modulo-03/questao-04.svg)

<details>
<summary>Conferir resposta</summary>

O volume de controle compreende a água contida no interior da bomba e nos pequenos trechos das tubulações de sucção e descarga.

- **Superfície de sucção:** o vetor de área aponta para a esquerda, enquanto a velocidade de 8 m/s aponta para a direita.
- **Superfície de descarga:** o vetor de área e a velocidade de 12 m/s apontam para a direita.

A aceleração local é nula, pois o escoamento ocorre em regime permanente.

$$
\frac{\partial \vec{v}}{\partial t}=0
$$

Existe aceleração convectiva devido às mudanças de magnitude e direção da velocidade da água ao atravessar a bomba.

$$
(\vec{v}\cdot\nabla)\vec{v}\neq 0
$$

</details>

**05.** Óleo cru escoa através do tubo a $0{,}02\ \text{m}^3/\text{s}$. Se o perfil de velocidade é considerado conforme mostrado, determine a velocidade máxima $V_0$ do óleo e a velocidade média.

*Referência: Hibbeler, problema F4–4, p. 186.*

![Esquema técnico da questão 05](/diagramas/hidraulica/exercicios-modulo-03/questao-05.svg)

<details>
<summary>Conferir resposta</summary>

- Velocidade máxima: $V_0 = 0{,}3183\ \text{m/s}$.
- Velocidade média: $V_m = 0{,}1592\ \text{m/s}$.

</details>

**06.** A velocidade média do escoamento em regime permanente em $A$ e $B$ está indicada. Determine a velocidade média em $C$. Os tubos têm áreas de seção transversal de $A_A = A_C = 0{,}1\ \text{m}^2$ e $A_B = 0{,}2\ \text{m}^2$.

*Referência: Hibbeler, problema F4–7, p. 187.*

![Esquema técnico da questão 06](/diagramas/hidraulica/exercicios-modulo-03/questao-06.svg)

<details>
<summary>Conferir resposta</summary>

$V_C = 2\ \text{m/s}$, com sentido para a esquerda.

</details>

**07.** Um líquido escoa para dentro do tanque em $A$ a 4 m/s. Determine a taxa, $dy/dt$, na qual o nível do líquido está subindo no tanque. A área da seção transversal do tubo em $A$ é $A_A = 0{,}1\ \text{m}^2$.

*Referência: Hibbeler, problema F4–8, p. 187.*

![Esquema técnico da questão 07](/diagramas/hidraulica/exercicios-modulo-03/questao-07.svg)

<details>
<summary>Conferir resposta</summary>

$\frac{dy}{dt} = 0{,}0667\ \text{m/s}$, ou aproximadamente 6,67 cm/s.

</details>

**08.** Determine o diâmetro necessário do tubo em $C$ para que a água escoe através da tubulação com as velocidades indicadas na figura.

*Referência: Hibbeler, problema F4–12, p. 188.*

![Esquema técnico da questão 08](/diagramas/hidraulica/exercicios-modulo-03/questao-08.svg)

<details>
<summary>Conferir resposta</summary>

$d_C = 24{,}49\ \text{mm}$.

</details>

**09.** O óleo escoa para dentro do tanque com uma velocidade média de 4 m/s através do tubo de 50 mm de diâmetro em $A$. Ele escoa para fora do tanque a 2 m/s através do tubo de 20 mm de diâmetro em $B$. Determine a taxa na qual a profundidade $y$ do óleo no tanque está variando.

*Referência: Hibbeler, problema F4–13, p. 188.*

![Esquema técnico da questão 09](/diagramas/hidraulica/exercicios-modulo-03/questao-09.svg)

<details>
<summary>Conferir resposta</summary>

$\frac{dy}{dt} = 0{,}001204\ \text{m/s}$, ou aproximadamente 1,20 mm/s (elevação do nível).

</details>

**10.** A maior parte do fluxo sanguíneo em humanos é laminar e, além das condições patológicas, a turbulência pode ocorrer na porção descendente da aorta em altas vazões, como durante exercícios físicos. Se o sangue tem uma massa específica de $1060\ \text{kg/m}^3$ e o diâmetro da aorta é de 25 mm, determine a maior velocidade média que o sangue pode ter antes que o escoamento se torne de transição. Considere que o sangue seja um fluido newtoniano e tenha uma viscosidade de $\mu_b = 0{,}0035\ \text{N}\cdot\text{s/m}^2$. Nessa velocidade, determine se ocorre turbulência em uma arteríola do olho, onde o diâmetro é de 0,008 mm.

*Referência: Hibbeler, problema 9–21, p. 470.*

![Esquema técnico da questão 10](/diagramas/hidraulica/exercicios-modulo-03/questao-10.svg)

<details>
<summary>Conferir resposta</summary>

- Velocidade média limite na aorta: $V = 0{,}3038\ \text{m/s}$.
- Número de Reynolds na arteríola: $Re = 0{,}736$.
- Não ocorre turbulência na arteríola segundo o modelo adotado.

</details>

**11.** Uma bomba dentro de um tanque de água a 20 °C direciona um jato a 13,7 m/s e 757 L/min contra uma pá, como mostra a figura. Calcule a força $F$ para manter o carro parado se o jato segue (a) a trajetória $A$ ou (b) a trajetória $B$. O tanque tem 1.893 litros de água neste instante.

*Referência: White, problema P3.73.*

![Esquema técnico da questão 11](/diagramas/hidraulica/exercicios-modulo-03/questao-11.svg)

<details>
<summary>Conferir resposta</summary>

- (a) Trajetória $A$: $F = 0\ \text{N}$.
- (b) Trajetória $B$: $F = 86{,}27\ \text{N}$, para a direita.

</details>

**12.** O irrigador de gramados de três braços mostrado na figura recebe água a 20 °C pelo centro, a $2{,}7\ \text{m}^3/\text{h}$. Se o atrito no anel central é desprezível, qual será a rotação permanente, em rpm, para (a) $\theta = 0^\circ$ e (b) $\theta = 40^\circ$?

*Referência: White, problema P3.114.*

![Esquema técnico da questão 12](/diagramas/hidraulica/exercicios-modulo-03/questao-12.svg)

<details>
<summary>Conferir resposta</summary>

- (a) $\theta = 0^\circ$: 413,56 rpm.
- (b) $\theta = 40^\circ$: 316,80 rpm.

</details>

**13.** A bomba centrífuga da figura tem um escoamento com vazão $Q$, saindo do rotor com um ângulo $\theta_2$ relativo às pás, como mostra a figura. O fluido entra axialmente na seção 1. Considerando escoamento incompressível e velocidade angular $\omega$ do eixo constante, deduza uma fórmula para a potência $P$ necessária para acionar o rotor.

*Referência: White, problema P3.116.*

![Esquema técnico da questão 13](/diagramas/hidraulica/exercicios-modulo-03/questao-13.svg)

<details>
<summary>Conferir resposta</summary>

$$
P = \rho Q\omega
\left(
\omega R_2^2 -
\frac{Q}{2\pi b_2\tan\theta_2}
\right)
$$

Considerando condições ideais de escoamento, entrada axial e perdas mecânicas desprezíveis.

</details>

**14.** Um barco anti-incêndio retira água do mar ($d = 1{,}025$) por um tubo submerso e a descarrega através de um bocal, como mostra a figura. A perda de carga total é de 2 m. Se a eficiência da bomba é de 75%, qual a potência requerida do motor, em hp, para acionar a bomba?

*Referência: White, problema P3.137.*

![Esquema técnico da questão 14](/diagramas/hidraulica/exercicios-modulo-03/questao-14.svg)

<details>
<summary>Conferir resposta</summary>

$P = 94{,}68\ \text{hp}$, equivalente a aproximadamente 70,60 kW.

</details>

**15.** Água a 20 °C é bombeada a 5.678 L/min de um reservatório inferior para um superior, como mostra a figura. As perdas por atrito no tubo são aproximadas por $h_p \approx 27V^2/(2g)$, em que $V$ é a velocidade média no tubo. Se a bomba tem 75% de eficiência, qual a potência em hp necessária para acioná-la?

*Referência: White, problema P3.141.*

![Esquema técnico da questão 15](/diagramas/hidraulica/exercicios-modulo-03/questao-15.svg)

<details>
<summary>Conferir resposta</summary>

$P = 116{,}76\ \text{hp}$, equivalente a aproximadamente 87,06 kW.

</details>

**16.** A bomba da figura cria um jato de água a 20 °C, orientado para atingir uma distância horizontal máxima. As perdas por atrito do sistema são de 6,5 m. O jato pode ser aproximado pela trajetória de partículas sem atrito. Que potência a bomba deve entregar à água?

*Referência: White, problema P3.144.*

![Esquema técnico da questão 16](/diagramas/hidraulica/exercicios-modulo-03/questao-16.svg)

<details>
<summary>Conferir resposta</summary>

$P = 26{,}20\ \text{kW}$, equivalente a aproximadamente 35,13 hp.

</details>

**17.** Um jato líquido livre, como na figura, tem a pressão ambiente constante e pequenas perdas; logo, por meio da equação de Bernoulli, $z + V^2/(2g)$ é constante ao longo do jato. Para o bocal da figura, quais são (a) o mínimo e (b) o máximo valores de $\theta$ para os quais o jato de água irá transpor a quina do edifício? Em quais dos casos a velocidade do jato será maior quando ele atingir o teto do edifício?

*Referência: White, problema P3.152.*

![Esquema técnico da questão 17](/diagramas/hidraulica/exercicios-modulo-03/questao-17.svg)

<details>
<summary>Conferir resposta</summary>

- (a) Ângulo mínimo: $\theta_{\min} = 55{,}32^\circ$.
- (b) Ângulo máximo: $\theta_{\max} = 86{,}02^\circ$.
- A velocidade ao atingir o teto é igual nos dois casos: $V = 25{,}22\ \text{m/s}$.

</details>

**18.** Um distribuidor experimental recebe 24 L/min. Uma derivação conduz 9 L/min; toda a água restante alimenta uma placa com 30 orifícios de 1,2 mm de diâmetro. Admitindo distribuição uniforme, calcule a velocidade média em cada orifício. Trata-se de uma bancada didática, não de um chuveiro automático de incêndio.

*Referência: White, problema P3.32, p. 209.*

![Esquema autoral da questão 18](/diagramas/hidraulica/exercicios-modulo-03/questao-18.svg)

<details>
<summary>Conferir resposta</summary>
<p>7,368 m/s.</p>
</details>

**19.** Um óleo de massa específica 880 kg/m³ e viscosidade dinâmica 0,15 Pa·s escoa em um tubo de 60 mm. A vazão em peso é 90 kN/h. Com g = 9,81 m/s², calcule a vazão volumétrica e Reynolds, classificando o regime conforme os limites indicativos 2300 e 4000.

*Referência: White, problema P6.1, p. 436.*

![Esquema autoral da questão 19](/diagramas/hidraulica/exercicios-modulo-03/questao-19.svg)

<details>
<summary>Conferir resposta</summary>
<p>Q = 2,896 L/s; Re ≈ 361; laminar.</p>
</details>

**20.** Um óleo apresenta viscosidade cinemática de 2,5 × 10⁻⁴ m²/s a 25 °C e 2,0 × 10⁻⁵ m²/s a 90 °C (valores hipotéticos). Em tubo de 40 mm, calcule as vazões associadas a Re = 2300 nas duas temperaturas. Compare os resultados.

*Referência: White, problema P6.4, p. 436.*

![Esquema autoral da questão 20](/diagramas/hidraulica/exercicios-modulo-03/questao-20.svg)

<details>
<summary>Conferir resposta</summary>
<p>65,03 m³/h a 25 °C; 5,20 m³/h a 90 °C. A segunda é 8% da primeira.</p>
</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
