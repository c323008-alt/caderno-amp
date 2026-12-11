# AUD-20261206-06 — Validação PostgreSQL e inventário de representações

## Validação do painel

A versão física `dramp-parcial-cand-20261206` e a composição `integrada_parcial_dramp_20261206` foram persistidas exclusivamente no clone dedicado `amp_agro_intervalos_teste`, porta 55496 e socket privado. O destino foi conferido por banco, diretório de dados e configuração sem TCP. A seleção de `integrada_pareamento_20261206` permaneceu imutável. Somente uma entrada mudou de versão física na sucessora.

A comparação em SQL verificou o envelope anterior integral, os campos RAW e a proveniência. As 14 ocorrências do painel foram preservadas por ID e locador. Nove passaram de pendente a quantitativo, quatro quantitativos anteriores mantiveram o conteúdo integral, e a pendência restante ficou preservada. O caso `Salmonella typhoid A` mantém o literal `MIC=62.5 µg/ml`, operador `=`, referência reportada `15808901`, o locador da medida `[282,296)` e o locador do alvo `[260,280)`. O recibo da simulação lista os nove alvos, valores, operadores, unidades, locadores, referências e hashes. O recorte conserva o nome reportado e a unidade de concentração de massa, sem atribuição de identidade taxonômica, escopo agrícola ou atividade.

Foram conferidas as quatro representações físicas de DRAMP03931. Três compartilham sequência e modificação reportadas, painel integral e referência. A quarta não carrega o mesmo painel. A versão antibacteriana tinha quatro quantitativos antes da operação. As outras três tinham zero e conservaram integralmente seus registros e suas versões. As nove emissões são acréscimos líquidos à composição. A existência das outras duas cópias textuais permanece registrada.

O primeiro ensaio reverteu automaticamente ao sinalizar uma diferença entre o agregado SQL vazio e o array vazio de uma representação. A consulta passou a representar ambos por um array vazio. A simulação aprovada demonstrou rollback dos dados e das três sequências. A persistência produziu o mesmo perfil da simulação, e a repetição realizou zero novas inserções.

| Métrica | Referência | Sucessora |
|---|---:|---:|
| Entradas físicas | 105.819 | 105.819 |
| Quantitativos | 168.818 | 168.827 |
| Pendentes | 93.027 | 93.018 |
| Incompletos | 40.141 | 40.141 |
| Segmentos com pendência ou incompletude | 59.149 | 59.149 |

O segmento clínico conserva uma pendência, por isso a contagem de segmentos permanece igual. Foram conferidos por chave física e evidência já autenticada as **303 âncoras MIC**, as **223 leituras PepDB**, o lote de **627 eventos candidatos** e os **238 eventos históricos**. Nenhum evento aponta para o painel substituído e nenhuma chave física do lote mudou. As contagens e o digest do histórico permaneceram iguais antes e depois da operação. O clone foi encerrado.

## Inventário e seleção futura

O inventário consultou 880 entradas da versão de referência e reutilizou as 2.891 associações tecnicamente sustentadas da classificação anterior. A consulta incluiu todas as exportações dos IDs relevantes e, para as 73 ocorrências, outras entradas com sequência reportada exatamente igual. O comparador preserva endpoint e operador, compara aliases de unidade sem converter medidas e mantém limites distintos de valores pontuais. O inventário inclui locadores, sequência e química reportadas, referências, campos de preparação, método quando disponível em campo dedicado, quantitativos anteriores e diferenças por representação. Os campos originais são preservados em `inventario-pg.jsonl.gz`.

| Classe dos 609 grupos | Grupos | Ocorrências | Resultado |
|---|---:|---:|---|
| A · Equivalência experimental documentada | 0 | 0 | Nenhum grupo alcançou prova documental de identidade da observação. |
| B · Coincidência textual com equivalência experimental não demonstrada | 599 | 2.774 | A comparação não encontrou diferenças nos campos reportados dos membros. |
| C · Coincidência parcial | 10 | 44 | O painel é coincidente e há diferenças auxiliares em `Binding_Traget` ou `Protein_existence`. |
| D · Evidências demonstradamente distintas | 0 | 0 | As evidências disponíveis não demonstraram esta situação dentro dos grupos. |
| E · Correspondência inconclusiva | 0 | 0 | A classe aparece separadamente nas relações com exportações alternativas, quando o par literal não se localiza. |

Os membros dos grupos mantêm seus IDs físicos. `grupos-609.jsonl` inclui uma ação documental por grupo. A identidade da célula observacional exige tabela ou locador primário, preparação, alvo e condição, com comparação dos campos divergentes nos dez grupos C. Nos demais grupos B, priorizar a conferência de uma fonte primária por referência e preparação. Reutilizar a mesma prova para os membros com a mesma célula documentada e encaminhar apenas divergências para análise individual. O nome da exportação serve à proveniência.

Entre as 73 ocorrências de 16 entradas fora dos grupos, a busca por assinatura quantitativa já emitida não encontrou correspondência no escopo consultado. **50** têm outra representação textual a conciliar, **13** precisam de conferência de referência e **quatro** referem-se a linhagens celulares em revisão separada. **Seis locadores em quatro entradas** ficaram na próxima seleção investigativa. As fontes reportam PMID 33369262 para DRAMP29032/DRAMP29033 e PMID 28833783 para DRAMP21502/DRAMP21503. Essas referências devem ser conferidas por célula e preparação antes de selecionar qualquer emissão. Outras formas sob o mesmo ID ou com sequência idêntica foram retidas no inventário. A busca não demonstra ausência de redundância em sequências diferentes ou anotadas de forma distinta.

## Contrato de reconciliação e D1.3

O leitor DRAMP preserva `clean_id`, linha, representação e proveniência. `reconcile_records` em `src/curation/normalized/reconcile.py` constrói grupos `OVERLAPPING_REPRESENTATION` por `DRAMP_ID` e assinaturas de exportação. `NormalizedReconciliationRecord` conserva membros separados, campos de evidência e preferências quando governadas. Em DRAMP, `equivalent_panel_representations` sinaliza painéis compartimentados em campos de uma entrada. O grupo P3 não expressa, por par e célula experimental, a justificativa para dispensar uma emissão redundante entre exportações. O contrato existente é útil para a identidade física e o vínculo estrutural.

A proposta para revisão é um vínculo externo por locador de observação, com ID do grupo estrutural, IDs físicos e spans dos membros, referência e célula de autoridade, decisão de representação, justificativa e ação documental. Até a autoridade ser confirmada, registrar que o pareamento está tecnicamente resolvido e que a reconciliação de representações continua pendente por um motivo específico. Preservar os originais mesmo após eventual escolha de um representante. A proposta permanece sem alteração de contrato ou materialização.

A busca dirigida localizou uma **nota retrospectiva** no Caderno do Obsidian que usa o identificador literal D1.3, descreve a emissão por associação resolvida com identidade posicional e conserva as pendências. O registro reproduzível da busca inclui o hash e o trecho da nota, ADRs, manifestos, governança, Git e os testes correlatos. O ato primário de aprovação permanece sem localização. A compatibilidade com o princípio informado foi conferida sem declarar conformidade documental integral.

## Reprodução

Antes de qualquer transação, autenticar os insumos e conferir a identidade física do clone. Use um clone no estado anterior à criação da versão candidata e uma cópia de trabalho da entrega no mesmo diretório pai para conservar os recibos. O [procedimento anterior](../amp-agro-pareamento-pg-20261206/RECIBO.md) documenta a inicialização com socket privado e TCP desativado. Da raiz do workspace:

```bash
D=deliveries/amp-agro-dramp-parcial-pg-20261206
A=deliveries/amp-agro-dramp-parcial-candidato-20261206
P=deliveries/amp-agro-pareamento-pg-20261206
R=deliveries/amp-agro-curadoria-rollback-20261206
sha256sum -c "$D/SHA256SUMS.txt" --quiet
sha256sum -c "$A/SHA256SUMS.txt" --quiet
sha256sum -c "$P/SHA256SUMS.txt" --quiet
sha256sum -c "$R/SHA256SUMS.txt" --quiet
python3 "$D/preparar.py"
bash "$D/operar.sh" simular
bash "$D/operar.sh" persistir
python3 "$D/preparar-inventario.py"
bash "$D/extrair.sh"
PYTHONPATH=. PYTHONDONTWRITEBYTECODE=1 python3 "$D/inventariar.py" > "$D/inventario-resumo.json"
bash "$D/buscar-d1-3.sh"
python3 "$D/checkpoint.py"
node "$D/validar-importacao.mjs"
```

A etapa `persistir` exige a prova do rollback e inclui a repetição. A mesma consulta de inventário pode ser reproduzida dos dados comprimidos preservados, sem abrir o clone. O Caderno local mantém AUD-20261206-05 e os checkpoints legados e acrescenta AUD-20261206-06. O incremento foi importado, reimportado e exportado em armazenamento isolado compatível. O site permaneceu sem publicação.
