# Persistência final e encerramento dos 21.875 locadores (2026-12-10)
Clone dedicado (PG16, 55496), **encerrado**. Sem banco principal, eventos ou commit. ADR 0004.

Composição: `integrada_restantes_20261210`, versão `restantes-cand-20261210` (sucessora de `integrada_alvos_20261210`).
`preparar.py` → `mudancas.csv`: 539 DRAMP, 17 compostos incompletos, CR86 e Ab11 incompletos. `operar.sh`: simulação, persistência e repetição (0 inserções) aprovadas.

| TOTAL | antes | depois |
|---|---:|---:|
| Quantitativos | 175.320 | 175.857 |
| Contáveis | 170.845 | 170.843 |
| Representações vinculadas | 4.475 | 5.014 |
| Grupos candidatos | 897 | 999 |
| Incompletos | 38.123 | 38.137 |
| Pendentes | 81.583 | 81.032 |

Guardas: composições anteriores iguais (705.078 ocorrências); 533 entradas/8.160 ocorrências, diferentes só nas colunas aprovadas (`ordem_emissao` reatribuída nas novas); proveniência de 556 registros; eventos, curadoria e treino inalterados (treináveis: 0 linhas, sem caso positivo).

## Disposição final dos 21.875
| Fonte | Disposição | Ocorrências |
|---|---|---:|
| dbAMP3 | quantitativo, contável | 2.016 |
| dbAMP3 | incompleto, sem vínculo atômico | 7.832 |
| dbAMP3 | incompleto, alvo composto | 5 |
| dbAMP3 | incompleto, identidade química | 3 |
| DRAMP | quantitativo, equivalência pendente (não contável) | 5.014 |
| DRAMP | quantitativo, contável | 12 |
| DRAMP | pendente, sem vínculo atômico | 6.981 |
| DRAMP | incompleto, alvo composto | 12 |
| **Total** | | **21.875** |

O processamento da população está encerrado; as pendências abaixo permanecem para revisão.

## Pendências
- 24 DRAMP com alvo suspeito; 5 compostos sem referência; 16 dos 32 candidatos de alvo e demais retidos.
- Recusas por guarda (±, intervalo, percentual, unidade/valor discordante, `=>`): nos recibos de cada lote.
- Equivalência entre representações (999 grupos).
- Registros do análogo 10 na entrada do CR17; 13 descrições de ensaio viral herdadas.
- `test_p4_painel_parcial_e_multiplas_medidas` segue reprovado, não investigado.
