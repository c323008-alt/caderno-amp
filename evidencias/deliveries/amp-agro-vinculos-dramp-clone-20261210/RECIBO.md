# Representações DRAMP persistidas no clone (2026-12-10)
Clone dedicado (PG16, porta 55496), `amp_agro_intervalos_teste`, **encerrado**. Sem banco principal, eventos, parsing, extração ou commit. ADR 0004.

Composição: `integrada_dramp_repr_20261210`, versão `dramp-repr-cand-20261210` (sucessora de `integrada_vinculos_20261210`).

## Execução (`operar.sh`)
1. Primeira tentativa **abortou antes de carregar**: a guarda textual acusou diferença em `modelagem.mic_agricola` após aplicar+reverter (`reversao-1a-tentativa.log`). A diferença era só de parênteses (clone restaurado por dump). A guarda passou a comparar as duas definições após a mesma reanálise pelo PostgreSQL.
2. Aplicar+reverter, simulação com ROLLBACK, persistência e repetição aprovadas.

## Resultado
- 886 entradas, 15.883 ocorrências na versão sucessora, 4.448 vínculos, 889 grupos candidatos, 0 independentes confirmados.
- Perfil TOTAL: quantitativos 170.239 → 174.687; ensaios contáveis 170.239; pendentes 86.058 → 81.610; segmentos pendentes 51.749 → 51.737; incompletos 38.729.
- Predecessora: perfil igual ao persistido; 687.497 ocorrências e `ensaio_atomico` de 18 versões com digest igual.
- Proveniência: 4.448 registros atômicos iguais aos preparados e ligados a hash do bruto, id nativo, sequência e locadores.
- Proteção: nenhuma representação pendente em `ensaio_atomico`; inserção curatorial recusada.
- 627/303/223/238, 6 documentais e 6.480 protegidos preservados.
- Repetição: 0 inserções, estado idêntico.
- Desempenho (soma das instruções cronometradas): simulação 58,5 s, persistência 60,1 s, repetição 53,9 s; maior instrução 19,3 s.

## Limites
- `mic_agricola` e `vw_trainable_records_v2` têm 0 linhas no clone: a não treinabilidade foi conferida por contagem inalterada e pelo bloqueio curatorial, sem caso positivo real.
- Consultas ad hoc por `estado='quantitativo'` somam representações; usar `ensaios_contaveis` ou `ensaio_atomico`. Elegibilidade em Python não lê estas tabelas.
- Reverter o esquema exige voltar também à composição predecessora.
