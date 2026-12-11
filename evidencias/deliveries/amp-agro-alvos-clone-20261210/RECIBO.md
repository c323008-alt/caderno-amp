# Correções de alvo e novos vínculos no clone (2026-12-10)
Clone dedicado (PG16, 55496), **encerrado**. Sem banco principal, eventos ou commit. ADR 0004.

Composição: `integrada_alvos_20261210`, versão `alvos-cand-20261210` (sucessora de `integrada_dramp_repr_20261210`).

- `derivar.py`: validadores existentes com os 32 alvos autenticados; **16 aprovados** (dbAMP3 2, DRAMP 14), 16 retidos por outras guardas; os 618 saíram idênticos. Condição experimental permanece no segmento do locador, não no alvo.
- `preparar.py` → `mudancas.csv`: 634 novos (dbAMP3 607, DRAMP 27), 9 alvos corrigidos, CR17 → `incompleto/IDENTIDADE_QUIMICA_NAO_DESAMBIGUADA`.
- `operar.sh`: simulação revertida, persistência, repetição (0 inserções) aprovadas.

| TOTAL | antes | depois |
|---|---:|---:|
| Quantitativos | 174.687 | 175.320 |
| Contáveis | 170.239 | 170.845 |
| Representações vinculadas | 4.448 | 4.475 |
| Grupos candidatos | 889 | 897 |
| Incompletos | 38.729 | 38.123 |
| Pendentes | 81.610 | 81.583 |

Guardas: composições anteriores com digest igual (703.380 ocorrências); 155 entradas/1.698 ocorrências, diferentes só nas colunas aprovadas; proveniência de 643 registros; sem sobreposição; eventos, curadoria e treino inalterados; vinculadas fora de `ensaio_atomico` e recusadas na curadoria.

## Limites e pendências
- `mic_agricola`/treináveis têm 0 linhas no clone: proteção de treino sem caso positivo.
- dbAMP3 novos: sem referência; versão e data `not_available`.
- **Mesma célula do CR17:** `A. baumannii` CR86 e Ab11 (MIC 173) também estão no bloco dos análogos 6 (L)/7 (D) e seguem quantitativos (só CR17 foi aprovado).
