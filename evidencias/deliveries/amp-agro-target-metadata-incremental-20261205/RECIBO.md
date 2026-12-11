# AUD-20261206-01 · Reconstrução contextual incremental

A preparação, os lotes offline e a simulação ocorreram em 05/12/2026. A versão física `identificadores-cand-20261205` e a composição `integrada_identificadores_20261205` foram gravadas em 06/12/2026, exclusivamente no clone PostgreSQL. Os nomes conservam a data da preparação. A identidade do banco, diretório de dados, socket privado, porta 55496 e ausência de TCP foram verificadas nos scripts. O manifesto base regenerado coincidiu byte a byte com o autenticado. Sua SHA-256 é `dae9b4ec5a1ef976319d78666a6b2c4979e96cd83b6139dc237d2e79c2095ddb`.

A rota, a seleção, a triagem, os 14 arquivos RAW, os envelopes dos lotes de eventos e os pacotes de referência foram conferidos por SHA-256. O piloto durou 3,34 s, mediu 278.628 KiB de RSS máximo e gravou 1.361.592 bytes comprimidos. Os lotes restantes duraram 1 min 7,96 s e registraram 291.160 KiB de RSS máximo. O primeiro lote após o piloto teve uma interrupção de 3,57 s. A diferença entre nulo e campo CSV vazio foi tratada na comparação de provas, e o piloto autenticado foi reaproveitado. Todos os lotes de saída têm hashes e recibos. A execução confrontou o payload inteiro e os conteúdos por locador, com metadados de leitura e proveniência preservados.

## Transições observadas

| Fonte | Entradas | Segmentos comparados | Pendente → contexto | Pendente preservado | Incompleto preservado | Quantitativo preservado |
|---|---:|---:|---:|---:|---:|---:|
| dbAMP3 | 8.213 | 74.035 | 41.094 | 11.778 | 14.008 | 65.783 |
| DRAMP | 4.605 | 11.295 | 17.470 | 17.224 | 753 | 23.445 |
| **Total** | **12.818** | **85.330** | **58.564** | **29.002** | **14.761** | **89.228** |

As **191.555 ocorrências** dos painéis foram comparadas integralmente. A única mudança aprovada foi a reclassificação de 58.564 pendentes como contexto do alvo. O literal, os offsets, a disposição anterior e o identificador microbiológico estão na prova de cada ocorrência. Os 89.228 quantitativos dos painéis substituídos mantiveram o JSON experimental e os locadores, incluindo alvo, endpoint, operadores, intervalos, unidades, métodos e referências quando reportados. As 93.001 entradas restantes seguem suas representações físicas anteriores. Não houve novo quantitativo, perda, alteração de disposição de incompleto, duplicação introduzida ou mudança da disposição da leitura física. As evidências qualitativas permaneceram na composição.

A matriz possui fonte, arquivo, linha, campo, segmento, span, ocorrência e estado anterior/sucessor. Houve contextualização em 50.010 segmentos. Desses, 42.997 deixaram de ter pendência ou incompletude e 7.013 ainda contêm outra ocorrência pendente ou incompleta. A comparação por segmento foi feita a partir da matriz de ocorrências e confirmou a diferença medida pelo PostgreSQL. As 9.387 prováveis, 2.222 ambíguas e 21.085 fora da seleção lexical permanecem fora da reclassificação. Os dois primeiros grupos não foram usados como prova para emitir medidas. Nenhuma das 58.564 selecionadas precisou ser recusada após a conferência integral.

A auditoria dirigida de CAMP e DBAASP examinou três entradas de cada fonte. As ocorrências CAMP preservam identificadores no alvo junto de medidas emitidas pelo parser dedicado. Em DBAASP, alvo, endpoint, valor e unidade estão em colunas distintas. O mesmo defeito não foi confirmado nesses seis exemplos. A rota não foi aplicada a essas fontes.

## Inventário da composição

| Métrica | Referência | Sucessora |
|---|---:|---:|
| Entradas físicas | 105.819 | 105.819 |
| Quantitativos | 168.814 | 168.814 |
| Qualitativos | 97 | 97 |
| Incompletos | 40.141 | 40.141 |
| Pendentes | 151.597 | 93.033 |
| Ocorrências de contexto do alvo | 0 | 58.564 |
| Linhas contextuais | 3.433 | 3.433 |
| Segmentos com pendência ou incompletude | 102.147 | 59.150 |
| Ocorrências com `UNKNOWN_ENDPOINT` | 91.258 | 32.694 |
| Ocorrências com `SEM_VINCULO_ATOMICO` | 61.397 | 61.397 |

Os denominadores foram produzidos diretamente nas duas composições. A unidade de contagem dos segmentos é o locador por entrada e campo. Linhas contextuais e ocorrências contextuais são métricas distintas.

## Simulação, persistência e repetição

A simulação levou 1 min 37,18 s no cliente PostgreSQL, terminou em ROLLBACK e devolveu a versão candidata ao estado ausente. A leitura, as ocorrências, o schema, as três sequências verificadas e os digests protegidos coincidiram antes e depois da reversão. A persistência levou 2 min 00,47 s, inseriu 12.818 leituras e 191.555 ocorrências e recompôs exatamente uma seleção para cada uma das 105.819 entradas. Seu perfil coincidiu com a simulação. O identificador físico observado está em `persistir-estado-depois.txt`. Em 1 min 29,29 s, a repetição confirmou zero inserções e digests e estados de sequência idênticos. Todas as verificações usaram as mesmas 26 saídas autenticadas.

A exportação independente após a repetição confirmou o perfil e o manifesto. SHA-256 do CSV descomprimido: `746035057611814e2b0c2f2abab757096378745ed7273dffa1151625a35914e8`. A primeira conferência local desse CSV com os payloads atingiu o limite padrão do leitor Python para um campo. O limite foi ajustado para a leitura do arquivo autêntico e a conferência passou sem repetir nenhuma gravação ou exportação SQL.

O maior RSS do cliente PostgreSQL nos três modos foi 11.396 KiB. O maior RSS amostrado do backend foi 339.312 KiB, incluindo mapeamentos compartilhados. Os payloads comprimidos somam 56.400.239 bytes. O PostgreSQL mediu 370.099.745 bytes no somatório lógico das ocorrências da versão física, 17.084.329 bytes nas leituras e 10.420.224 bytes para a tabela de seleção com índices. O banco do clone após a operação tinha 2.793.536.535 bytes em disco. Essas medidas não são aditivas. O espaço livre no SSD era aproximadamente 19 GiB antes da simulação e 17 GiB após a persistência. O tmpfs não recebeu os arquivos de dados desta execução.

## Curadoria protegida

Os 627 eventos foram reavaliados por ID e seleção física. As 303 âncoras MIC e as 223 leituras PepDB continuam no mesmo conteúdo experimental. Os 238 eventos históricos e os lotes original e sucessor mantiveram seus digests. Os vínculos e pareceres continuaram no estado observado do clone. **17 eventos sobre 12 âncoras** passaram a apontar para outra versão física. Quinze estão entre os 144 eventos que já haviam trocado de versão. Os outros dois pertencem ao dbAMP3. A troca mantém o ID da ocorrência e seu hash. O arquivo `eventos-sucessora.csv` conserva o mapa, e os arquivos de eventos históricos e sucessores ficaram preservados e sem aplicação.

A próxima etapa para qualquer aplicação do lote é revisar essas 17 chaves técnicas na interface que distingue autoridade anterior e versão física vigente. As 32.694 ocorrências ainda com `UNKNOWN_ENDPOINT` continuam disponíveis para a curadoria. Não houve execução da suíte geral, restauração integral do backup ou incorporação oficial. O precedente de 34 falhas por cota do tmpfs e o replay histórico independente pendente permanecem anotados.
