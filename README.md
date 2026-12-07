# EDRIOBRANCO | Segurança Contra Incêndio

Candidato local à v0.10 — não publicado. Primeira área: Hidráulica aplicada à SCI.

## Executar no VS Code (Windows)

Abra esta pasta (a que contém `package.json`) no VS Code. No terminal CMD, execute:

```cmd
npm install
npm run dev
```

Abra a URL informada pelo Astro (geralmente http://localhost:4321/). Ambiente recomendado: Node.js 24 LTS. Este projeto usa a linha Astro 7.4 registrada no padrão tecnológico da home; a configuração Markdown usa o processador unified.

Para validar, pare o servidor com Ctrl+C e execute:

```cmd
npm test
npm run check
npm run build
npm run preview
```

O lockfile será gerado pelo npm install e deverá ser mantido. Não edite `dist/`. Não há repositório Git remoto, workflow de publicação ou DNS configurado neste pacote.

## Estrutura

- `src/data/areas.ts`: catálogo das áreas e disponibilidade.
- `src/data/modulos.ts`: programa de hidráulica (oito módulos, 81 tópicos), obtido do índice de revisão de 02/12/2026.
- `src/content/conteudos/<area>/<modulo>/revisao.md`: revisão inicial de cada módulo, com equações e exercícios; os textos explicativos são elaboração didática nova, não transcrição do índice.
- `src/content.config.ts`: esquema dos metadados da coleção.
- `src/pages/areas/[area]/[modulo]/[slug].astro`: página dinâmica para todos os conteúdos.
- `src/lib/calculos.mjs`: oito modelos matemáticos independentes da interface, com tipagem JSDoc e testes Node.
- `src/components/Calculator.astro`: componente interativo reutilizável.
- `src/styles/global.css`: identidade visual e responsividade.
- `public/`: imagens SVG, sem dependência de imagens externas.

## Expansão

Cadastre a área e o módulo em `data` e acrescente Markdown à coleção. Cada conteúdo precisa de título, descrição, área, módulo, slug único no módulo, ordem e tipo (`aula`, `artigo`, `exercicio`). `draft: true` exclui conteúdo das rotas e listas. A chave `tool` opcional aponta para uma ferramenta de `calculos.mjs`. Para habilitar uma área, ajuste `available` e cadastre ao menos um módulo. Verifique unicidade de slugs, ordem e navegação antes de publicar.

## Qualidade e limites

O conteúdo inicial é uma revisão sintética, não um livro completo nem um manual de dimensionamento. Não contém prescrições normativas. Os exemplos usam dados hipotéticos. Revisar tecnicamente antes da publicação, incluindo fontes bibliográficas, unidades, hipóteses, casos de teste e acessibilidade. O logotipo é uma reconstrução conceitual; substituir pelo componente institucional original da home quando disponível. As dependências ainda precisam ser instaladas e o build validado no ambiente local. O workflow e a integração da home serão tratados apenas após aprovação local.

Fonte curricular: `Indice_Revisao_Hidraulica_SCIE_II.pdf` (não incluído no pacote público). Referências técnicas completas a incorporar após revisão editorial.
