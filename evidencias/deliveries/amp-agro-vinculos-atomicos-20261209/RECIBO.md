# Vínculos atômicos — extração e validação dirigida (2026-12-09)
Clone dedicado (somente leitura, `BEGIN READ ONLY`, ROLLBACK), referência `integrada_sufixos_20261209` (105.819 entradas; identidade em `identidade.log`); encerrado (`clone-encerramento.log`). Sem persistência, sem banco principal, sem eventos.

- Locadores: 7.843 reconciliados por `ocorrencia_id` na versão vigente (`locadores-vigentes.jsonl.gz`): todos `incompleto/SEM_VINCULO_ATOMICO`, 2.455 entradas. Versões de origem: identificadores 3.968, dbamp3-populacao 2.161, sufixos 1.272, demais 442.
- Entradas protegidas pelos 627 eventos (311 entradas, `carga-eventos.csv`): 0 das 2.455 afetadas.
- 24 painéis RAW completos (estratificados por causa×estrutura, semente 20261209; `amostra24.json`, `paineis24.jsonl.gz`): 69 locadores.
  - 35 têm par único no segmento cobrindo a medida, com valor e unidade iguais ao locador e sem quantitativo sobreposto.
  - 34 divergem: fragmento de erro (`24.8 ± 2.0 nM` → `2.0 nM`) ou percentual de inibição com dose (`99.5±0.5 % ... at 54 nmol`); não são ensaio independente.
  - Em 23 dos 35 que conferem há outra ocorrência no mesmo segmento (em geral fragmento numérico do nome do alvo, como `01` de NHRI-01 e `1` de HIV-1; 7 já contextuais, 2 com UNKNOWN_ENDPOINT); nos outros 12 só a medida está pendente; o par é por segmento, não por linha física (painéis têm vários ensaios).
- Causa: `contextual_target_occurrence` só projeta identificador a contexto e devolve inalterada qualquer ocorrência com unidade/valor; não existe rota que emita quantitativo a partir do par de `parse_target_panel`. Implementação existente insuficiente.
- RED: `deliveries/amp-agro-vinculos-atomicos-red-20261209/` (4 falhas esperadas: função `quantitative_pair_occurrence` inexistente; 2 positivos reais, 2 controles). Nada corrigido.
- Recursos: mem mínima 7.053 MB, disco livre 15.760 MB, extração 3 s.
- Limitação: amostra de 24 entradas dbAMP3; extrapolação para 7.843 não demonstrada. Contagem 23/35 acima vem da inspeção por script dos 40 casos (ver `validacao24.json`).

## Correção e implementação (2026-12-10)
- Correção: a resposta anterior citou 40 pares e 29 fragmentos por erro meu; o valor correto, já em `validacao24.json`, é **35 pares candidatos e 34 fragmentos/divergentes** (69 locadores).
- Implementado `quantitative_pair_occurrence` (rota candidata, opt-in; não é chamada por nenhum fluxo padrão) em `src/curation/parsing/target_metadata_candidate.py`. Recusa: segmento sem exatamente um par resolvido, alvo não atômico, valor composto/±, endpoint `inhibition_percentage`, valor ou unidade discordantes, endpoint já presente e discordante, sobreposição com quantitativo (`quantitative_measures`), registro atômico existente.
- Preserva id, spans, valor e unidade reportados; operador do locador conservado, operador do painel em `detalhes_expressao.par_atomico_candidato`; alvo vem de `parse_target_panel`; sem taxonomia, escopo ou atividade.
- Testes: 11 em `deliveries/amp-agro-vinculos-atomicos-red-20261209/` (RED→GREEN, mais controles de comportamento padrão, sobreposição, unidade, múltiplos pares, endpoint, registro) e 80 passam com os de `target_metadata_candidate`; ruff limpo.
- Aplicação offline aos 24 painéis (`aplicar24.py`, `aplicar24.json`): 24 emitidos; 11 pares preservados (`X% Inhibition=valor`, endpoint percentual); 34 fragmentos preservados; 301 outros registros conservados e 0 alterados. Identidade (id, spans, valor, unidade) conferida nos 24.
- Lacuna: em 8 dos 24 o painel lê `=>` como `>=` e o locador como `>`; ambos ficam registrados, sem decisão. Requer revisão curatorial antes de qualquer persistência.
- Não executado: PostgreSQL, ampliação aos 7.843, persistência, eventos, commit.

## Concordância estrita e revalidação (2026-12-10) — substitui os 24 emitidos acima
- Decisão do usuário: `=>` não é normalizado; casos divergentes ficam incompletos com o literal e as duas leituras (`detalhes_expressao.divergencia_operador`). Vale para qualquer `=>`, inclusive `MIC=>` que o painel dbAMP3 reescreve para `>`.
- Rota: exige operador concordante (painel ≠ `=` requer o mesmo no locador; `=` só com `=` literal, senão vazio), valor, unidade e locadores (`medida` = expressão, terminando a medida do painel em valor+unidade).
- RED `teste-red-operador.log` (11 falhas) → GREEN `teste-green-operador.log` (49 passed, com os de `target_metadata_candidate`).
- 24 painéis (`revalidar24.py`, `revalidar24.json`): 69 locadores; **16 projeções quantitativas**, **0 ensaios atômicos emitidos**, 53 pendentes (`pendencias24.json`, motivos não exclusivos; sem exclusão biológica); 8 por `=>`; 301 outros registros intactos; 0 sobreposição entre candidatos.
- `AtomicAssayRecord`: os 16 constroem o esquema, sem rótulo de atividade, mas sem `parser_name/version`, `source_version/download_date`, identidade do peptídeo e referência (a rota não os fornece). Não são ensaios atômicos prontos para staging.
- Defeito separado, não corrigido: `DEFEITO-nmol.md`.
- Não executado: PostgreSQL, ampliação, persistência, suíte geral, commit.

## Emissão pela rota existente (2026-12-10) — vigente
- Autorizado reutilizar a rota do candidato PostgreSQL (DEC-6): `fontes.ocorrencia_atomica` + `atomic_assay_from_source_row`; `emitir24.py` apenas liga os dados. Sem alteração em `src/`, importador, parser ou contrato. Sem executar SQL.
- **16 `AtomicAssayRecord` emitidos** em 12 entradas (`paineis24-emitidos.jsonl.gz`, `emitir24.json`): 9 MIC, 5 IC50, 2 EC50; 10 `=`, 6 `>`. 354 demais ocorrências inalteradas, incluindo as 53 pendências.
- Conferido: hash do bruto, hash e linha do registro na proveniência canônica; estado, alvo, endpoint, operador, valor e unidade iguais à projeção; locadores preservados.
- Lacunas, sem preenchimento: referência ausente 16/16 (exportação dbAMP3 sem esse campo); `source_version` e data `not_available` 16/16; modificação, método e cepa estruturada vazios. `peptide_name_reported` é o literal `Name`; 7/16 listam vários nomes (`&&`), identidade não desambiguada. Sequência presente 16/16.
- `MIC=>n` segue candidato; nenhum dos 16 o utiliza.
- Candidato offline: não persistido nem importado; checagens SQL não exercidas.
