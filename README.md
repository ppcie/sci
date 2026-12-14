# EDRIOBRANCO | Segurança Contra Incêndio

**SCI v0.18.0 — versão consolidada para validação final e publicação. RC2 aprovada funcionalmente em 14/12/2026; publicação ainda não confirmada.**

Portal de ensino de hidráulica aplicada à segurança contra incêndio e apoio ao dimensionamento preliminar de hidrantes e mangotinhos. O código de referência é o snapshot local v0.17.17.3.6.1, aprovado visualmente pelo usuário; as funcionalidades foram congeladas para a consolidação.

## Executar no VS Code (Windows)

Abra a raiz que contém `package.json`. Use Node.js 24 (conforme `engines`) e o lockfile versionado. No terminal CMD:

```cmd
npm ci
npm run dev
```

Abra a URL informada pelo Astro (geralmente http://localhost:4321/). Se as dependências já estiverem instaladas, a consolidação não exige novas dependências.

Para validar, interrompa o Astro com Ctrl+C e execute separadamente:

```cmd
npm test
npm run check
npm run build
npm run preview
```

Não edite `dist/`. O workflow `.github/workflows/deploy.yml` preserva o gatilho de publicação na `main` e passa a exigir `npm test` antes da compilação e do deploy no GitHub Pages. Confirme a instalação da versão definitiva, os testes, a branch e a revisão Git antes de publicar. A configuração `site` aponta para `https://sci.edriobranco.com`; isso não comprova que esta versão esteja online.

## Rotas e organização

- `/enquadramento/`: assistente de enquadramento normativo no recorte piloto do Pará, com catálogo de atividades e carga de incêndio.
- `/ferramentas/dimensionamento-hidrantes/`: percurso orientado ou acesso direto, reserva, tubulações, perdas de carga, altura manométrica, potência, seleção comercial, NPSH, jockey, automação e relatório técnico.
- `src/data/normativas/para/`: bases e critérios normativos do piloto.
- `src/data/bombas/`: banco multifabricante de 243 configurações (218 principais e 25 jockey).
- `src/lib/enquadramento/`, `src/lib/hidraulica/`: módulos de cálculo, transferência, persistência e apresentação independentes da interface.
- `src/content/conteudos/`, `src/data/areas.ts`, `src/data/modulos.ts`: catálogo de conteúdos e módulos de ensino; roteamento dinâmico em `src/pages/areas/`.
- `src/styles/global.css` e `public/`: identidade visual e recursos SVG.
- `tests/`: testes Node; `docs/enquadramento/`: decisões, hipóteses, fontes e histórico da ferramenta.

## Persistência e relatório

O rascunho fica no navegador, sem sincronização em nuvem; a exportação/importação JSON preserva os dados de entrada (schema 1) e os resultados são recalculados. A RC1 reforça a coerência dos parâmetros normativos com as tabelas cadastradas, sem autenticar a origem do arquivo ou as condições reais da edificação. Exporte um JSON antes de atualizar. Arquivos inconsistentes são rejeitados; arquivos válidos mantêm o mesmo esquema.

O botão de relatório abre uma versão imprimível em A4, com equações renderizadas, esquemas e curvas. Utilize “Salvar como PDF” no navegador. O relatório não é memorial oficial do CBMPA.

## Qualidade e limites

Ferramenta didática e de apoio técnico preliminar: recorte normativo parcial; percurso hidráulico uniforme, sem balanceamento de redes ramificadas; seleção comercial sujeita a confirmação documental e condições reais; referências de shut-off inferidas identificadas; cobertura parcial de NPSH. Não substitui projeto aprovado, licenciamento ou avaliação de responsável técnico. Não publicar memoriais reais, informações restritas ou credenciais.

Histórico da RC1: `docs/enquadramento/CONSOLIDACAO_v0.18.0-rc.1.md`. Histórico da RC2: `docs/enquadramento/CONSOLIDACAO_v0.18.0-rc.2.md`. O check da RC2 no Windows analisou 169 arquivos: zero erros, zero avisos e 41 hints. O usuário aprovou os sete testes funcionais, incluindo responsividade e PDF. A versão definitiva mantém o código funcional da RC2; repetir test, check e build após instalar. Publicação pendente. Histórico definitivo: `docs/enquadramento/CONSOLIDACAO_v0.18.0.md`.

Mantenha os pacotes e backups em `../_historico/_desenvolvimento/`, fora da raiz SCI, para não incluir arquivos antigos na análise do Astro.
