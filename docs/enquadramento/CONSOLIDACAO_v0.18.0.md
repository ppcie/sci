# SCI v0.18.0 — consolidação local | 14/12/2026

Base: RC2 corrigida, aprovada pelo usuário. A versão definitiva altera somente identificadores de versão, teste correspondente e documentação; não altera motores, catálogo, layout, regras ou dependências.

## Evidências e validação

- RC1: reforço da validação normativa de JSON, CI com testes, revisão de terminologia e versionamento; 883 testes aprovados em reconstrução; build Windows confirmado (25 páginas).
- RC2: correções de tipagem em Breadcrumb, Calculator e grupos SVG de sucção/recalque. A primeira instalação foi bloqueada por assinatura incorreta de documentação; instalador corrigido aplicado.
- Arquivos históricos movidos para `EDRIOBRANCO/_historico/_desenvolvimento/`. Check da RC2: 169 arquivos, zero erros, zero avisos, 41 hints. Não confundir hints com erros; limpeza futura opcional.
- Usuário informou que os testes aparentemente passaram e confirmou aprovação dos sete testes funcionais: enquadramento e transferência, acesso direto, importação JSON anterior, desenhos SVG, troca de bombas principal/jockey, relatório PDF e smartphone. Não há log final de build/test da RC2 nesta conversa; repetir na versão definitiva.
- Banco preservado: 218 configurações principais e 25 jockey (243), quatro fabricantes. Limites: recorte normativo, rede uniforme, seleção comercial preliminar, cobertura parcial de NPSH, sem aprovação oficial de projeto.

## Próximas ações

Instalar v0.18.0, executar npm test, npm run check, npm run build e npm run dev; confirmar PDF v0.18.0. Atualizar documentação geral; guardar snapshot integral de fontes sem credenciais, dependências ou histórico privado. Revisar Git/branch e diferenças antes de commit, integração e publicação autorizada. Nenhuma publicação ou alteração DNS realizada nesta entrega. Funcionalidades congeladas; propostas futuras registradas em 09_PENDENCIAS_DIMENSIONAMENTO.md na documentação geral.
