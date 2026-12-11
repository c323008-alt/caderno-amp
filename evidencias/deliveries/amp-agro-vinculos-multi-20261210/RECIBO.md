# Vínculos atômicos `atomic_pairs` multi-ensaio: 1.921 DRAMP + 1.518 dbAMP3 (2026-12-10)
Offline. Extração somente leitura de `integrada_dramp_repr_20261210` (`extrair-pg.sh`), clone **encerrado**. Sem persistência, eventos, alteração de `src/` ou commit.

- Seleção: `selecionar.py` → `selecao.json` (triagem de 09/12).
- DRAMP: `validar_dramp.py` (`DRAMPParser(dramp_partial_pairs=True)`) emitiu **0/1.921** (a composição já vem desse parser). `validar_dramp_par.py`: guarda `quantitative_pair_occurrence`, antes usada só no dbAMP3, no recorte alvo..medida.
- dbAMP3: `validar_dbamp3.py`, mesma guarda no recorte.
- Retenção `alvo.py`: alvo não atômico ou fragmento (lista explícita para os fragmentos vistos); nada é reescrito.

| Fonte | Emitidos | Recusados | Entradas com emissão |
|---|---:|---:|---:|
| DRAMP | 13 | 1.908 | 8 |
| dbAMP3 | 605 | 913 | 134 |

- DRAMP: os 13 coincidem entre exportações → vínculo ADR 0004 pendente, 4 grupos candidatos, 0 independentes confirmados.
- Recusas: `dramp-par-resumo.json`, `dbamp3-resumo.json` e `*-recusas.jsonl.gz`.
- Payloads: `dramp-par-aprovados.jsonl.gz`, `dbamp3-aprovados.jsonl.gz`; hashes em `SHA256SUMS.txt`. Repetição determinística.

## Limites e pendências
- Candidatos, não ensaios persistidos. dbAMP3: 605 sem referência, 579 com nome múltiplo; versão e data da fonte `not_available`.
- Filtro de alvo é conservador e por padrão textual; não garante atomicidade dos aceitos. Exige revisão humana.
- **Pendência nova:** o mesmo filtro marca 23 dos 1.412 alvos já persistidos no clone (`integrada_vinculos_20261210`, herdados). Não alterados.

## Comparação com `target_panel` (revisão)
`alvo.py` **não foi aprovado como autoridade de atomicidade**; só delimita o universo comparado. `comparar_alvos.py` → `alvos-comparacao.jsonl` (códigos e contexto de cada caso).
`target_name_issue_codes` não acusa nenhum dos 101 casos: não há incompatibilidade demonstrada pelo validador existente.

Leitura diagnóstica dos literais (não é decisão curatorial nem regra):

| Classe | 78 retidos | 23 persistidos |
|---|---:|---:|
| Alvo composto (inclui `ATCC 25,922,351,50`, 5) | 22 | 0 |
| Fragmentação (resto de cepa; descrição sem o vírus) | 14 | 8 (`-NDM-1` 6, `plysS` 2) |
| Resíduo de formatação (`:`, `，`, `\` inicial) | 32 | 2 |
| Falso positivo estrutural do filtro | 10 | 13 (vírus:inibição de ensaio) |

Falso positivo estrutural não decide se a descrição de ensaio é alvo biológico adequado (inclui `Syncytkia` e `viral coreprotein P24`).
Os 23 permanecem inalterados no clone; os 618 candidatos e payloads não mudaram; os 78 não foram reemitidos. Sem PostgreSQL ou commit.
