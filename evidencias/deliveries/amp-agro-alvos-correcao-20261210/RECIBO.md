# Correções candidatas de alvo (2026-12-10)
Offline, sobre `alvos-comparacao.jsonl` e painéis já extraídos. **Nada aplicado**; sem PostgreSQL ou commit. 618 candidatos e payloads inalterados.

`preparar.py` → `correcoes-candidatas.jsonl` (antes/depois, spans, literal, hashes; reversão conferida por hash; determinístico).

## 23 persistidos (10 tratados; 13 descrições de ensaio viral inalteradas)
- `-NDM-1` (6) → `Escherichia coli BL21 (DE3)-NDM-1`; `plysS` (2) → `Escherichia coli BL21(DE3) plysS`. Causa observada: o alvo emitido começa depois de `(DE3)`.
- `\ Klebsiella…` (1) → `Klebsiella pneumoniae ATCC700603`.
- `: A. baumannii strain CR17` (1): a célula atribui a medida aos análogos 6 (L) e 7 (D); proposta `incompleto`; alvo não reescrito.

## 78 retidos (nenhum promovido)
- Resíduo `:`: 31 candidatos via `parse_target_structure`, com a condição experimental (`[No NaCl]` etc.) em `contexto_preservado`; `，` (1) sem normalização existente → incompleto.
- Fragmento: 1 `plysS` com candidato; 13 não resolvidos preservados.
- 22 compostos preservados. 10 falsos positivos estruturais seguem retidos: sem promoção (descrição de ensaio, `Syncytkia`, `viral coreprotein P24`).

## Limites
Leitura textual de locadores; sem taxonomia. O separador de início (`&&`, `##`, `;`, `), `) foi usado só nesta preparação. Aplicar exige aprovação e revisão humana; outros registros das mesmas células não foram avaliados.
