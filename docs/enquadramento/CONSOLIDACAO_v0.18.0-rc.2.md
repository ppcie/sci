# SCI v0.18.0-rc.2 — Correção do escopo e da tipagem

Base: RC1 instalada e compilada no Windows (25 páginas); auditoria-check.txt de 14/12/2026: 2934 erros, 121 hints, 721 arquivos. 2930 erros e 80 hints em `_desenvolvimento`; 4 erros e 3 hints em `src`; 33 hints em `public`; 5 em `tests`.

- `tsconfig.json`: excluir `_desenvolvimento`, `node_modules` e `dist` do escopo inicial. Preservados `strict`, include e a análise de código ativo, public e testes. Não apaga backups.
- Breadcrumb e Calculator: declarar interface `Props` para inferência do Astro, sem mudar os contratos.
- Dimensionamento: substituir atributo HTML `hidden` inválido nos grupos SVG de seção transversal por atributo SVG `display` e manter alternância de desenho e placeholders na seleção/limpeza da bitola.
- Identificação RC2 no package, lockfile, relatório e teste correspondente. Nenhum cálculo, dado normativo ou catálogo alterado.

Validação necessária: npm test, npm run check, npm run build, npm run dev; testar seção da tubulação antes/depois de escolher bitola e Schedule, inclusive ao limpar a seleção; gerar PDF e conferir RC2. Hints remanescentes não são erros; registrar os que permanecerem. Não publicar antes de check e validação visual aprovados.
