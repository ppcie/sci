# RELATÓRIO TÉCNICO v0.17.17.3.2

Pacote cumulativo de lapidação do gerador de PDF sobre a base v0.17.17.3.1.

## Ajustes implementados

1. **Legendas gráficas mais limpas nos gráficos do PDF**
   - o gráfico **H × Q** passou a usar legenda visual curta no lugar do texto corrido;
   - o gráfico de **NPSH** passou a usar a mesma lógica de legenda visual.

2. **Explicação curta do método de NPSH**
   - inserida uma janela explicativa entre os cartões-resumo e a seção de condições de sucção;
   - o texto explica, de forma direta, o uso de **150% da vazão nominal** e a ideia de condição mais severa de sucção.

3. **Rótulos dos pontos com duas casas decimais**
   - valores especiais plotados nos gráficos H × Q e NPSH agora são exibidos com **duas casas decimais**.

## Arquivos alterados

- `src/lib/hidraulica/relatorio-tecnico.mjs`
- `tests/relatorio-tecnico.test.mjs`

## Observação

Pacote cumulativo. Pode ser instalado diretamente sobre **v0.17.17.1**, **v0.17.17.2**, **v0.17.17.3** ou **v0.17.17.3.1**.
