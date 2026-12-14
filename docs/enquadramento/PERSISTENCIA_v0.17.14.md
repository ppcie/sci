# v0.17.14 — Persistência dos dados

Base: v0.17.12.5 aprovada. A versão mantém os motores, dados comerciais, desenhos e verificações hidráulicas.

- Um rascunho por origem/perfil do navegador, `localStorage`, chave `edriobranco.sci.hidrantes.rascunho.v1`, formato versionado (schema 1). Gravações agrupadas após as interações, com salvamento também na saída da página. Não há transmissão de dados.
- A transferência do enquadramento passa a gravar o contexto antes de navegar. Um novo contexto não herda os dados anteriores. A página do enquadramento oferece atalho para retomar/importar.
- Recuperação das entradas de implantação, configuração, bitolas/Schedule, materiais, comprimentos, singularidades (incluindo valores manuais e referências), altura geométrica, Hs simulado, quantidade de saídas, condição dos hidrantes/reservatório e escolha explícita da bomba. Resultados são recalculados. Estados transitórios do simulador de comandos das bombas são reiniciados.
- Migração das chaves antigas somente se o contexto corresponder. A seleção de bomba continua condicionada à compatibilidade no banco atual. Comprimentos equivalentes manuais são invalidados quando a assinatura hidráulica muda, como nas versões anteriores.
- Exportação/importação JSON (até 2 MB, 200 linhas de singularidades por trecho); validação do schema, chaves e contexto. Confirmação antes de substituir/limpar. Não edite JSON manualmente para alterar parâmetros normativos.
- Exemplo C-3, 8.000 m², tipo 3, 400 L/min, RTI 25 m³, Hg 13 m. População 200 e 8 saídas são ilustrativas; não representam dados comprovados de uma edificação. O exemplo usa os motores existentes.
- Caso `localStorage` falhe, tenta manter o rascunho na sessão e informa a limitação; exporte o JSON. Duas abas: verificação de alteração externa antes de gravar, sem mesclagem; em conflito, exportar antes de atualizar. Não é bloqueio transacional entre processos simultâneos.
- A limpeza de dados do navegador, mudança de perfil, domínio ou porta, navegação privada e falhas físicas podem impedir recuperação. JSON é o backup independente. Não há sincronização em nuvem nem garantia de recuperação de dados anteriores que já foram perdidos.

## Validação no ambiente local
1. Carregue o exemplo, confira Hman 67,198 mca, modifique a quantidade de saídas e selecione a Thebe.
2. Atualize a página, feche a aba e depois o navegador. Reabra pelo atalho de enquadramento ou pela mesma URL da ferramenta. Confira os dados e o resumo.
3. Exporte JSON; inicie novo dimensionamento e importe o arquivo. Confira a recuperação. Teste cancelar a confirmação e rejeitar um arquivo inválido.
4. Abra em duas abas, altere uma e depois a outra; confira aviso de conflito e preserve a cópia por JSON.

O build e a validação visual no ambiente completo do usuário são necessários.
