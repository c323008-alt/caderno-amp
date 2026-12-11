# Classificação da suíte integral (2.470 aprovados, 19 pulados, 7 falhas, 9 erros)

| Casos | Causa | Natureza |
|---|---|---|
| 3 P3 (slices 5, 6, 7) | cota do `/tmp` (tmpfs); reteste com temporários em `/var/tmp`: **3 aprovados** (`p3-reteste.txt`) | ambiental |
| 7 erros `test_build_homology_assignment` | versões de ferramentas fora da política oficial | ambiental |
| 2 erros `test_aplicar_principal` | replay histórico `/tmp/amp-readjud-pg-replay-20261203` ausente | ambiental |
| 2 `test_sequence_feature_physchem`, 1 `test_build_class_samples_artifact` | falham igual em exportação limpa do HEAD | preexistente |
| 1 `test_build_dramp_d4_3a2c_scope_audit` | já listada em `ci-34-testes.txt` (05/12) | preexistente |

Nenhuma regressão nova atribuível a esta implementação.
