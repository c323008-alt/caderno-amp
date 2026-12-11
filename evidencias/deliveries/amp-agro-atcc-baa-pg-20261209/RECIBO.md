# AUD-20261208-04 — ATCC BAA no clone e triagem dos 443

Clone `/var/tmp/amp-agro-intervalos-clone-20261204` (porta 55496, banco `amp_agro_intervalos_teste`). Banco principal não tocado.

- Hashes dos insumos e SHA256SUMS: OK. Simulação (ROLLBACK) executada duas vezes (Codex 11:49 e nova execução); diferença só no `backend_pid`.
- Dados e sequências idênticos antes/depois da simulação; persistência: COMMIT, `integrada_atcc_baa_20261208|1|21|321`; sequência `dataset_version` +1 (esperado).
- Repetição: `0|0`, ROLLBACK, estado idêntico ao persistido.
- Reconciliação PG dos 9.642 locadores: 118 `atcc-baa-cand-20261208` contextuais, todos com prova; integridade dos demais campos igual ao predecessor.
- Perfil sucessor: 168.827 quantitativos, 91.093 pendentes, 40.141 incompletos, 97 qualitativos, 60.491 contextos. Eventos 627/303/223/238 e 1.327 coleções preservados.
- 443 infraespecíficos: ver `../amp-agro-infraespecificos-red-20261209/` (teste RED, 4 falhas esperadas + 1 controle).

Reprodução: `bash persistir-atcc-baa.sh` (idempotente apenas até o COMMIT; não repetir).
Limitações: suíte geral não executada; sem commit; clone não é o banco principal.
