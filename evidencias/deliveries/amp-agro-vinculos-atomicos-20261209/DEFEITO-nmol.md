# Defeito registrado, NÃO corrigido (2026-12-10): `nmol` lido como `nm`
- Literal: `Yeast: Candida albicans (99.5±0.5 % inhibition at 54 nmol).` (dbAMP3, entrada 1208).
- Observado em `parse_target_panel(..., dbamp3_targets=True)`: `endpoint_value_raw="54 nm"`, `endpoint_unit_raw="nm"`, `endpoint_type="inhibition_percentage"`.
- Esperado: não truncar `nmol` (quantidade de substância) em `nm`; 54 nmol é dose, 99.5±0.5 % é a resposta.
- Causa provável (não demonstrada por teste): `UNIT_TOKEN_PATTERN` casa o prefixo `nm` sem fronteira à direita.
- Alcance na população: não medido. Na rota candidata o caso é recusado (permanece pendente).
