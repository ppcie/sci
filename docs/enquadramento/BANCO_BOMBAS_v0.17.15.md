# SCI v0.17.15 — Ampliação do banco de bombas

Base: v0.17.14. 34 novas configurações Schneider e 18 Thebe, 530 pontos positivos tabulados, sem substituir os 11 registros anteriores. Schneider 2025 p. 58–63 e 67. Thebe Catálogo geral de curvas p. 31, 32, 37, 64 e 66 (numeração impressa, PDF +1), edição não confirmada. A série P-18/2 2020A permanece intacta porque há diferenças entre as tabelas. Para a THSI-18 de 6 cv Ø159, a célula positiva a 42 mca coincide com a altura máxima declarada; foi excluída por inconsistência. Não se extrapolam extremos nem se utilizam células vazias, zero ou asteriscos. A potência nominal é proxy de economicidade, não preço. Para FIT adotou-se a potência nominal máxima da linha, não variantes de motor da sublinha.

NPSH: 4 curvas gráficas aproximadas Thebe, associadas pelo ID/rotor de 179 mm (THSI-18, THB-18, R-18 R e P-18/3 com três rotores iguais). Margem Thebe de 1 mca, p. 14. A antiga P-18/2 conserva a ausência de associação e margem específica. Schneider BC-23 conserva a referência gráfica anterior, sem estendê-la a novos rotores. Não há novos dados de potência absorvida ou rendimento digitalizados; confirmar curvas, vazões de operação, versão comercial e condições reais com fabricante.

Persistência: schema e chaves mantidos. Escolha explícita ainda hidraulicamente compatível permanece, mesmo que não seja mais a mais econômica, identificada separadamente. Escolha incompatível é substituída pela recomendação e sinalizada. Jockey BT4 inalterada.

Validação: testes de integridade, cobertura, seleção econômica, escolhas preservadas, margens e associações NPSH. Build Astro e teste no navegador do usuário pendentes.
