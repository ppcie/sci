# EDRIOBRANCO | SCI — Decisões e pendências do dimensionamento

**Registro complementar à revisão documental v0.19 — 14/12/2026**  
**Conversa:** 30.03.02 — Enquadramento Normativo Interativo  
**Decisão do usuário:** implementar somente a proposta 07 nesta etapa. Evitar flexibilizações que aumentem a chance de erro de preenchimento. As demais propostas ficam registradas, sem autorização de implementação automática.

## v0.17.16.1 — Escopo autorizado

- Acesso direto pela página Ferramentas → Dimensionamento de hidrantes ou pelo botão Novo dimensionamento, sem obrigatoriedade de percorrer o motor de enquadramento.
- Informar área construída e tipo previamente definido. Parâmetros hidráulicos e RTI obtidos automaticamente da base existente das tabelas A1/A2 da IT 03 Parte II; a coluna especial I-3/J-4 é diferenciada quando aplicável. Recorte de até 20.000 m², sem redução por chuveiros. Tipo 4 mantém as alternativas separadas; tipo 5 mantém a entrada de cenário hidráulico já existente.
- Não presumir ocupação, CNAE, carga de incêndio, risco, altura ou população. Identificar a origem direta no contexto, interface e resumo e manter a pendência de enquadramento. Não equivale à aprovação normativa.
- Preservar os cálculos, seleção de bombas, NPSH, jockey, automação e persistência atuais; nenhum parâmetro normativo novo fica livremente editável. Confirmar substituição de rascunho antes de gravar um novo contexto.
- JSON direto validado contra os parâmetros da revisão atual das tabelas; revisar a estratégia de migração quando estas forem alteradas. JSON anteriores com origem no enquadramento permanecem aceitos.
- Base: v0.17.15.5; 218 configurações principais e 25 jockey. Pacote cumulativo com a auditoria anterior, caso ainda não instalada. Entregue para validação local, sem confirmação de publicação.

## Propostas identificadas nos quatro memoriais — adiadas

| Nº original | Proposta | Situação |
|---|---|---|
| 01 | Cadastro manual de bomba principal e jockey externa ao banco comercial | Adiada |
| 02 | Inserção manual de curvas H×Q e NPSH do fabricante | Adiada |
| 03 | Rendimento real informado pelo fabricante | Adiada |
| 04 | Comparação entre potência absorvida e potência nominal do motor | Adiada |
| 05 | Campos numéricos associados aos sliders de altura para precisão | Adiada |
| 06 | Entrada direta de comprimento equivalente global | Adiada |
| 08 | Alertas de consistência geométrica das cotas e sinais | Adiada |
| 09 | Incorporação permanente dos 32 testes de regressão dos quatro memoriais | Adiada; manter os quatro pacotes de validação arquivados |

## Evoluções futuras — preservar especialmente as duas primeiras

1. **Módulo específico de validação de memoriais de terceiros:** fluxo independente de dimensionamento, confrontando dados, hipóteses, curvas, cálculos e resultados, com rastreabilidade e indicação de divergências e pendências. Não confundir com aprovação oficial.
2. **Importação automatizada de memoriais PDF e Excel:** extrair dados e pré-preencher com validação explícita; não inventar valores, não substituir confirmação de dados críticos; avaliar formatos e documentos digitalizados, privacidade e processamento local quando viável.
3. Consideração das tolerâncias das curvas características e critérios de aceitação.
4. Dimensionamento de redes ramificadas com balanceamento hidráulico.

As propostas 01–06 e 08 podem ser reavaliadas especialmente para um modo de análise de terceiros, separado do dimensionador orientado, sem aumentar a liberdade do usuário no fluxo principal. Esta é uma hipótese de arquitetura futura, não uma decisão de implementação.

## Roadmap preservado

- v0.17.15.5 — auditoria multifabricante entregue; instalação local não comprovada independentemente.
- v0.17.16 — quatro casos reais analisados; 32 testes de validação em pacotes separados (registro de 879 testes acumulados na análise anterior, não na suíte de produção).
- v0.17.16.1 — somente acesso direto, com testes específicos da nova funcionalidade; validação local pendente.
- v0.17.17 — relatório técnico geral em PDF.
- v0.18 — consolidação da ferramenta.

Não publicar memoriais originais ou informações pessoais/institucionais restritas no repositório público. Para uso profissional, confirmar a vigência normativa e a adequação hidráulica dos dados de catálogo.
