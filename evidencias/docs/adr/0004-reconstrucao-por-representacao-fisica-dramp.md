# ADR 0004 — Reconstruir observações por representação física, com equivalência pendente

- Status: aprovado; restrito ao DRAMP. Persistido em 2026-12-10 somente no clone dedicado (`integrada_dramp_repr_20261210`, recibo `deliveries/amp-agro-vinculos-dramp-clone-20261210/`). Não aplicado ao banco principal.
- Origem: AUD-20261206-06 (`deliveries/amp-agro-dramp-parcial-pg-20261206/RECIBO.md`).

## Contexto
Exportações DRAMP repetem o mesmo par sob o mesmo ID nativo. A guarda de repetição retinha todas as cópias. A equivalência experimental entre elas não está demonstrada.

## Decisão
- Reconstruir um registro por representação física. Repetição entre exportações, isoladamente, não retém. As demais guardas permanecem.
- Preservar originais, IDs físicos, spans e proveniência.
- Ligar os membros por vínculo externo por locador (`vinculo_id`) sob o grupo `OVERLAPPING_REPRESENTATION` por `DRAMP_ID`.
- `equivalencia=pendente`, `independencia=nao_demonstrada`, sem célula de autoridade nem representante escolhido.
- Registros vinculados não contam como ensaios independentes e não são elegíveis automaticamente.
- A coincidência textual (ID, segmento, alvo, endpoint, operador, valor, unidade, referência) agrupa; não prova equivalência biológica.

## Implementação
Separação `representacao_atomica` × `ensaio_atomico` aprovada em 2026-12-10, condicionada a conservação integral e reversibilidade após resolução.
`deliveries/amp-agro-v2-postgresql-candidate/`: `vinculo_observacao.sql`, `vinculo_observacao_reverter.sql`, `perfil_vinculos.sql`. Testes: `tests/sql/test_vinculo_observacao.py`.
- `evidencia.vinculo_observacao`: um vínculo por locador `(entrada_id, ocorrencia_id)`, só DRAMP, imutável. Vale na versão de origem e nas posteriores; versões anteriores não são afetadas.
- `evidencia.vinculo_resolucao`: revisões acrescidas, com autoridade e justificativa. `pendente` (padrão): nenhuma representação conta. `equivalentes`: conta só o representante indicado pela decisão. `independentes`: contam todas. Nova revisão `pendente` desfaz o efeito sem apagar histórico.
- `evidencia.representacao_situacao` é a fonte única usada por `ensaio_atomico`, `representacao_atomica`, `contagem_vinculos`, perfil e curadoria.
- Curadoria: bloqueada se pendente; equivalentes exigem o mesmo `assay_id`. `modelagem.mic_agricola` suspende a elegibilidade (preservando a decisão) se o vínculo voltar a pendente ou os equivalentes divergirem.
- Perfil: `quantitativos` inalterado em significado (inclui representações); novos `ensaios_contaveis`, `representacoes_vinculadas`, `grupos_candidatos` (pendentes, distintos). `ensaios_contaveis` não afirma independência demonstrada dos registros não vinculados.

## Limites
Consultas ad hoc que contem `estado='quantitativo'` em `ocorrencia` ainda somam representações: usar `ensaios_contaveis` ou `ensaio_atomico`. Nenhuma resolução real foi registrada; resolver exige célula primária e revisão humana. Elegibilidade em Python não lê estas tabelas. Reverter o esquema remove a proteção: voltar também a composição à predecessora.

## Consequências
A decisão sobre representante ou equivalência fica adiada e rastreável. Resolver um vínculo exige prova documental (célula primária) e revisão humana.
