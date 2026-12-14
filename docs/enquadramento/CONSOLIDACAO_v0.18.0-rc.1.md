# SCI v0.18.0-rc.1 — Consolidação

Base: `SCI_Fonte_Completa_v0.17.17.3.6.1.zip`, versão aprovada pelo usuário em 14/12/2026. Auditoria inicial: 877/878 testes; falha de identificação de versão, não de cálculo. Congelamento de funcionalidades.

## Correções

- `transicao-hidraulica.mjs`: validação do contexto enquadrado pela base vigente (divisão, método, tabela, área/altura/pavimentos, risco, tipo, RTI, configurações A1 completas e simultaneidade). Considera equivalências REN-09 admitidas e coluna especial I-3/J-4. O exemplo legado com `expedicoes: simples` continua aceito. A validação do acesso direto não foi alterada.
- `relatorio-tecnico.mjs`: identificação RC1 e título “Singularidades do recalque”; demais layout, gráficos e valores preservados.
- `package.json` e `package-lock.json`: versão raiz 0.18.0-rc.1; nenhuma dependência alterada.
- `.github/workflows/deploy.yml`: Node 24, npm ci e npm test antes da compilação. Gatilho de publicação e ambiente mantidos.
- `README.md`: descrição atual, execução, rotas e limites.
- Testes: correção de expectativa de versão; fixtures sintéticas corrigidas para respeitar as tabelas sem retirar as asserções hidráulicas; regressões de importação, equivalência de contextos gerados pelo motor e singularidades.

## Limites e preservação

O schema 1 não registra todas as entradas do motor normativo (por exemplo área comum coberta, leitos, condições especiais, evidências de similaridade). A verificação é de coerência interna com a base cadastrada, não autenticação nem homologação do enquadramento. Uma modificação coordenada de todos os campos coerentes ainda pode passar. Não altera motores hidráulicos, catálogo comercial, critérios NPSH, layout aprovado, persistência schema 1 ou banco normativo. JSON incompatível deve ser recriado a partir do enquadramento; exportar antes da atualização.

## Próxima etapa

Executar npm test, npm run check, npm run build e validação visual desktop/mobile e impressão PDF no Node 24 do usuário. Conferir fluxos de enquadramento e direto, JSON existente e exemplos. Não publicar nem criar tag definitiva antes da aprovação. Evoluções futuras: validação de memoriais de terceiros, importação PDF/Excel e rede por múltiplos trechos, conforme registro separado de pendências.

## Evidências da execução em 14/12/2026

- Instalador testado sobre cópia do snapshot original na branch esperada: verificação preventiva, aplicação com backup e reinstalação sem alterações.
- Suíte completa executada na cópia instalada, Node 22.16.0: 883/883 aprovados, zero falhas.
- Build/check tentados, indisponíveis (Astro não instalado neste ambiente); repetir no Node 24 com dependências do lockfile.
- CI alterada, mas não executada no GitHub. Não houve publicação.
