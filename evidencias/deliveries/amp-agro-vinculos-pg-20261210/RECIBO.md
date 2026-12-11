# Persistência dos vínculos atômicos no clone (2026-12-10)
Clone dedicado `/var/tmp/amp-agro-intervalos-clone-20261204` (porta 55496), encerrado. Sem banco principal, eventos ou commit.

- Origem: 1.412 `AtomicAssayRecord` de `../amp-agro-vinculos-populacao-20261210/` (os 16 da amostra incluídos, contados uma vez).
- Rota: persistência sucessora já usada (`carregar.sql` derivado de sufixos por `preparar.py`): versão `vinculos-cand-20261210`, composição `integrada_vinculos_20261210`, predecessora `integrada_sufixos_20261209`.
- `=<=` (41): incluídos pela regra e testes anteriores (`test_target_panel.py`, `test_dbamp3_strict_mic.py`, commit `bcf3a82`). 20 sem operador permanecem vazios.
- Fluxo (`operar.sh`): simulação com ROLLBACK e estado idêntico antes/depois; COMMIT; repetição `0|0` e estado idêntico.
- Guardas: 530 entradas, 7.409 ocorrências; exatamente 1.412 incompleto→quantitativo; demais colunas e ocorrências iguais; `atomico` idêntico ao aprovado; hash do bruto, ID nativo, sequência e locadores conferidos; sem sobreposição de medida; 1.412 distintos na visão `ensaio_atomico`; 627/303/223/238, 6 documentais e 6.480 contextos preservados.
- Perfil: quantitativos 168.827→170.239; incompletos 40.141→38.729; segmentos 52.890→51.749; pendentes 86.058 e contextos 65.526 iguais. `dataset_version` +1 (113.974).
- Testes (`testes-sql.log`, cluster descartável PG16, removido): 47 passaram, 0 pulados, **1 falhou**: `test_sucessor.py::test_p4_painel_parcial_e_multiplas_medidas` (sem SQL; rota `sucessor.reconstruir`, não usada nesta persistência). Causa não investigada; persistência feita porque guardas e testes SQL passaram.
- Tentativa 1 (`tentativa-1-cancelada.log`): checagem de duplicação nova ficou lenta (>9 min); cancelada por mim e revertida; reescrita sobre tabelas temporárias.
- Lacunas: referência, versão e data da fonte ausentes; 273 nomes múltiplos. Candidato: sem curadoria, elegibilidade ou população treinável.
- Caderno: `AMP-Agro_checkpoints_integral.json` (AUD-20261210-01, anteriores preservados).
