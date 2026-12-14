# SCI — v0.17.15.4: integração Dancor

Base: v0.17.15.3.1 (KSB e correção de sintaxe). Mantém a branch `enquadramento-normativo`, a versão npm 0.13.0 e o schema de persistência. Não publica no GitHub. Fonte: `catalogo_geraleral-2014.pdf`, Catálogo Geral Dancor 60 Hz, 194 páginas, edição/disponibilidade comercial a confirmar. Páginas citadas são as impressas (página física do PDF = página impressa − 1 nas tabelas usadas).

## Bombas principais

52 linhas originais da seção CAM — Padrão Incêndio. Foram excluídas as duas duplicidades hidráulicas CAM W-21 (2 e 3 cv) da p. 77, em favor das versões com flange da p. 85. As demais 50 configurações contêm 423 pontos positivos tabulados; todos os registros são vencedores dentro do próprio fabricante em pelo menos um ponto da matriz ou da extensão de teste nos pontos tabulados. Não se multiplicaram registros por tensão ou fase; versões MJM/TJM foram agrupadas quando a própria tabela fornece a mesma linha. Não se considera que as versões construtivas sejam intercambiáveis na instalação. Não foram adicionadas bombas de outras aplicações ao banco principal.

| Página impressa | Família | Configurações |
|---|---|---:|
| 77 | 416, 616, 646, 666 | 4 |
| 79 | CAM W-10 com flange | 5 |
| 81 | CAM W-14 com flange | 3 |
| 83 | CAM W-16 com flange | 5 |
| 85 | CAM W-21 com flange | 2 |
| 87 | 27-50 JM | 5 |
| 89 | 63-90 JM | 6 |
| 91 | 51-30 JM | 4 |
| 93 | 89-62 TJM | 5 |
| 95 | 105-50 TJM | 3 |
| 97 | 109-40 TJM | 3 |
| 99 | 91-100 TJM | 5 |

Extração por coordenadas das células de cada página e de cada cabeçalho (inclusive as tabelas divididas das pp. 93, 97, 99). O ponto é o par H (mca), Q (m³/h), não a sequência de números desconsiderando espaços vazios. Faixas vazias/sobrecarga não foram incluídas; não estender a curva gráfica para regiões não tabuladas. Sem extrapolação. Altura máxima publicada usada somente como referência preliminar de shut-off, a confirmar, em particular nas curvas que apresentam elevação inicial. Pontos positivos com H abaixo da altura máxima e potência hidráulica inferior à nominal; essa condição necessária não prova a adequação do motor. Curvas BHP do catálogo podem exceder a potência nominal, inclusive em áreas tabuladas: confirmar potência absorvida, fator de serviço, versão e faixa de operação com fabricante; não é homologação. Vazão e altura fornecida interpoladas linearmente pelo motor existente. Rendimento e BHP não cadastrados nesta versão.

## Jockey

Universo inicial de 52 linhas hidráulicas MS e CAP, pp. 103–123. As versões CAP B e BHD têm pontos em comum na tabela, mas potências e execução construtiva distintas; para a triagem econômica da mesma linha foi considerada somente a versão B de menor potência. Todas as linhas foram avaliadas dentro do intervalo de pontos reais. Matriz de 10 a 186 mca, passo de 0,25 mca (705 referências), complementada por limites das tabelas e esses limites mais 10 mca. Limite de 186 mca corresponde à maior altura máxima de referência entre as principais cadastradas no banco desta versão. Retidas três vencedoras Dancor, CAP 1.1 (p. 111): 1.1-B-19 (0,75 cv, 147 mca), 1.1-B-23 (1 cv, 177 mca), 1.1-B-29 (1,5 cv, 225 mca). Total: 49 pontos. Alturas máximas não são shut-off certificado; bocais 1″/1″, rotor 75,4 mm, número de estágios não declarado na tabela consultada e limite de sucção não confirmado. Candidatas de alta pressão, não uma declaração de adequação ao incêndio; confirmar a aplicação e a motorização com fabricante.

Para estas novas bombas, ambas as pressões de triagem devem estar dentro da faixa publicada (sem estender a curva até o ponto zero inferido), Q positiva na referência, Q ≤ 20 L/min nas duas pressões e nos pontos interiores, diferença didática de 10 mca. Esta restrição adicional evita estimar vazão em trecho não tabulado. A lógica e a hipótese anteriormente adotadas para Schneider, Thebe e KSB foram preservadas. Nenhuma Dancor se qualifica para a referência de 81 mca no recorte adotado; a ausência de opção é resultado esperado. A 110 mca, a CAP 1.1-B-19 apresenta ≈14,64 L/min, e a 100 mca ≈17,02 L/min. Não são regulagens de campo.

## NPSH

As páginas CAM trazem gráficos de NPSH por família com uma curva não identificada por rotor específico. Não associar automaticamente a todos os registros. A margem adicional da Dancor não foi identificada no material consultado; `margemNpshMca: null`, sem transferir 0,6, 1,0 ou 0,5 m de outros fabricantes. Interface calcula NPSH disponível e limite normativo, não dá aprovação por NPSH sem curva associada; confirmação da curva específica e da margem é pendência. Mantidos critérios Schneider/Thebe/KSB e vazão de verificação 1,5 Q conforme implementação anterior.

## Comparação de cobertura e economicidade

Mesma matriz KSB: 100–2.000 L/min, passo 25 L/min; 10–150 mca, passo 1 mca. 10.857 cenários. Comparação com as 168 principais anteriores: 5.602 cenários com oferta Dancor, 1.378 com redução da menor potência nominal global, 572 anteriormente sem opção, 536 com menor excedente de altura em igualdade de potência. Não houve perda de cobertura. Não é análise financeira, nem comprovação de potência absorvida ou ponto de operação real. A escolha explícita ainda compatível permanece. Casos de referência: 200 L/min e 30 mca passa de 3 para 2 cv; 1.200 L/min e 65 mca passa de 40 para 30 cv; 400 L/min e 67,198 mca continua KSB 12,5 cv (sem candidata Dancor no intervalo tabulado).

Banco consolidado: 218 principais (41 Schneider, 22 Thebe, 105 KSB, 50 Dancor), 25 jockey (2 Schneider, 16 Thebe, 4 KSB, 3 Dancor), total 243 configurações. Interface e layout aprovados mantidos; dados novos têm IDs próprios. Sem alterações no enquadramento, nos cálculos de rede ou no schema JSON. Testes Node: 834 aprovados no ambiente de preparação, Node 22.16.0. Sintaxe do script TypeScript da página verificada; build não executado com sucesso porque Astro não está instalado neste ambiente. Validar com Node alvo, npm test, npm run build, npm run dev, comparar quatro fabricantes e testar escolha/importação no navegador antes do commit. Próxima etapa v0.17.15.5: validação multifabricante; v0.17.16: memoriais reais; v0.17.17: relatório PDF; v0.18: consolidação.
