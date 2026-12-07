---
title: "Fundamentos das instalações de bombeamento"
description: "Bombas centrífugas, curvas, rendimento e cavitação."
area: "hidraulica"
module: "bombeamento"
slug: "revisao"
order: 1
type: "aula"
tool: "potencia"
---

## Objetivo da revisão

Bombas centrífugas, curvas, rendimento e cavitação. O foco está na compreensão dos modelos físicos, das grandezas e de suas aplicações à segurança contra incêndio.

## 8.1. Princípio de funcionamento das bombas centrífugas

Bombas centrífugas transferem energia ao líquido por um rotor girante. A voluta ou difusor ajuda a converter parte da energia cinética em pressão. A bomba fornece carga; a vazão efetiva resulta da interação com o sistema.

## 8.2. Componentes de uma bomba centrífuga

Elementos comuns: rotor, eixo, carcaça/voluta, bocais de sucção e recalque, vedação e mancais. A geometria, materiais e configuração variam conforme o modelo. Use desenhos do fabricante para detalhes construtivos.

## 8.3. Tubulações de sucção e recalque

A sucção conduz água da fonte à entrada da bomba; o recalque conduz água da saída ao sistema. Perdas na sucção afetam a pressão disponível à entrada e o risco de cavitação. As tubulações precisam ser avaliadas separadamente.

## 8.4. Altura geométrica de sucção

A altura geométrica de sucção depende da posição da bomba em relação ao nível do líquido na fonte. Se for definida como $z_{bomba}-z_{fonte}$, é positiva quando a bomba está acima do nível. Declare sempre a convenção de sinais.

## 8.5. Altura geométrica de recalque

A altura geométrica de recalque, na convenção usual, é a diferença entre a cota do destino e a cota de referência da bomba. Ela pode ser positiva ou negativa, conforme o arranjo.

## 8.6. Altura manométrica total

Para a bomba entre pontos 1 e 2, sem outras máquinas:

$$H_b=z_2-z_1+\frac{p_2-p_1}{\rho g}+\frac{v_2^2-v_1^2}{2g}+h_L$$

Entre reservatórios abertos grandes, as pressões e velocidades nas superfícies podem se cancelar. Em sistemas de incêndio, considere também a pressão requerida no ponto terminal.

## 8.7. Sucção positiva e negativa

Em sucção afogada (frequentemente chamada positiva), o nível do líquido fica acima da referência da entrada da bomba. Em sucção por elevação (frequentemente chamada negativa), fica abaixo. A pressão efetiva depende também das perdas, pressão atmosférica e nível mínimo.

## 8.8. Escorva

Escorva é o preenchimento da bomba e, quando necessário, da linha de sucção com líquido, removendo o ar antes da operação. Uma bomba centrífuga convencional não deve ser presumida autoescorvante. Siga as instruções do equipamento.

## 8.9. Potência hidráulica

$$\mathcal P_h=\rho gQH_b$$

A potência hidráulica é a energia transferida por unidade de tempo ao fluido. Use $Q$ em m³/s e $H_b$ em m para obter W no SI.

## 8.10. Rendimento e potência no eixo

Com rendimento da bomba $\eta_b=\mathcal P_h/\mathcal P_{eixo}$, tem-se $\mathcal P_{eixo}=\mathcal P_h/\eta_b$. A potência elétrica depende ainda do rendimento do motor e acionamento. Não escolha motor apenas pela potência hidráulica calculada.

## 8.11. Curvas características das bombas

As curvas características relacionam vazão, carga, rendimento, potência e NPSH requerido para condições especificadas de rotação e rotor. Consulte as curvas reais do fabricante; não extrapole além da faixa documentada.

## 8.12. Curva característica do sistema

A curva do sistema descreve a carga requerida em função da vazão. Um modelo simplificado é $H_s=H_{est}+aQ^2$, adequado quando perdas quadráticas dominam. Na prática, demandas dependentes de pressão, válvulas e variações de nível alteram a curva.

## 8.13. Ponto de operação

O ponto de operação em regime estacionário ocorre na interseção entre a curva de carga da bomba e a curva do sistema. Verifique se esse ponto está em faixa operacional adequada, com rendimento, potência e NPSH aceitáveis.

## 8.14. NPSH disponível e requerido

Para reservatório aberto, tomando o nível livre e a referência de sucção com velocidades desprezíveis na superfície:

$$NPSH_a=\frac{p_{atm}-p_v}{\rho g}+z_{fonte}-z_{bomba}-h_{L,suc}$$

Use pressões absolutas e a referência especificada pelo fabricante. O NPSH requerido é obtido em ensaio da bomba (frequentemente NPSH3). A margem adequada sobre o requerido depende da aplicação e da orientação técnica; não basta tratar a igualdade como condição segura.

## 8.15. Cavitação

Cavitação pode ocorrer quando a pressão absoluta local cai abaixo da pressão de vapor, formando cavidades de vapor que podem colapsar em regiões de maior pressão. Ruído, vibração, erosão e perda de desempenho são possíveis consequências. Avalie nível, perdas de sucção, temperatura, pressão atmosférica, vazão e dados da bomba.

## Exemplo resolvido e exercício

**Problema.** Uma bomba fornece 600 L/min a uma altura de 40 m, com rendimento de 70%. Calcule a potência hidráulica e a potência no eixo.

<details><summary>Ver resolução</summary>

$$\mathcal P_h=1000\cdot9{,}81\cdot0{,}01\cdot40=3924\,\mathrm W$$

$$\mathcal P_{eixo}=3924/0{,}70\approx5606\,\mathrm W$$

Potência no eixo ≈ 5,61 kW (7,62 cv). A seleção real exige curva, faixa de operação, potência e demais condições de projeto.

</details>

**Exercício.** Para rendimento de 80%, determine a potência no eixo nas mesmas condições.

<details><summary>Conferir resposta</summary>

4,905 kW.

</details>

## Hipóteses e limites

> Conteúdo de revisão didática. Os exemplos não estabelecem exigências normativas. Para dimensionamento real, verifique as normas aplicáveis, as condições de operação e os dados de fabricantes.
