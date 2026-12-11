# AUD-20261208-02 — Oito coleções no clone e próxima prova estrutural

## Resultado PostgreSQL

O clone privado validou e persistiu apenas os 150 payloads previamente aprovados. A referência `integrada_ccarm_20261208` permaneceu imutável. A sucessora `integrada_colecoes_20261208` seleciona a versão física `colecoes-contexto-cand-20261208` nas 150 entradas autorizadas. A simulação comparou integralmente os painéis por conteúdo e locador. Os únicos deltas de conteúdo foram as 450 transições para contexto do alvo. Foram conservados 1.651 quantitativos, 310 incompletos e 284 pendências fora da seleção. O rollback restaurou dados e as três sequências conferidas. A repetição inseriu zero leituras e zero ocorrências.

| Indicador direto | Referência CCARM | Sucessora |
|---|---:|---:|
| Entradas físicas | 105.819 | 105.819 |
| Quantitativos | 168.827 | 168.827 |
| Qualitativos | 97 | 97 |
| Pendentes | 91.661 | 91.211 |
| Incompletos | 40.141 | 40.141 |
| Segmentos pendentes ou incompletos | 57.935 | 57.529 |
| Contextos do alvo | 59.923 | 60.373 |

Os 877 contextos CCARM foram conferidos por identidade e conteúdo. Os nove locadores em duas entradas foram comparados à versão física CCARM, como previsto no mapa anterior. As 303 âncoras MIC, 223 leituras PepDB, 238 eventos históricos e 627 candidatos foram preservados. Nenhum evento candidato mudou de chave física ou foi aplicado. O clone foi encerrado após a leitura de reconciliação.

## Reconciliação e próximo RED

A leitura somente leitura cruzou diretamente, por entrada, ocorrência e locador, a composição sucessora e o inventário dos 9.642 locadores. Confirmou 1.327 contextos de coleção e **8.315 pendências com conteúdo preservado**.

| Classe restante | Ocorrências |
|---|---:|
| Siglas e números com tipo em aberto | 5.518 |
| Representações ambíguas | 2.497 |
| Códigos alfanuméricos | 210 |
| Outros metadados do alvo | 84 |
| Locadores que cortam identificadores | 6 |

Entre as 5.518 siglas, há 118 locadores com estrutura posicional composta `ATCC BAA`, 443 sufixos em alvos com designação infraespecífica, 20 em contexto celular reportado e 4.937 sufixos cujo tipo permanece indeterminado. O contexto taxonômico dos 443 alvos é útil como informação auxiliar, sem tipar automaticamente o sufixo. A triagem não isolou, nessa seleção e pelas guardas exercitadas, locadores que comprovassem isolado individual rotulado, preparação, referência, condição ou sobreposição com medida legítima. Siglas parecidas continuam sob revisão. Nenhum dos seis cortes de token ou dos 84 contextos NIH 3T3 se enquadra na prova composta priorizada. Os contextos celulares permanecem separados de cepas.

O recorte potencial contém **118 locadores em 118 segmentos de 21 entradas dbAMP3**. No RAW autenticado de `dbAMP_34129`, `S. aureus ATCC BAA 41` ocupa `[89,110)`, o fragmento pendente `BAA 41` ocupa `[104,110)` e a medida `[112,130)`. O analisador estrutural preserva `ATCC BAA 41` como sufixo livre. Sua gramática de coleção exige um identificador sem espaço interno após o prefixo, por isso não fornece o componente de coleção. A rota contextual também requer igualdade integral do locador. Uma prova futura precisa demonstrar separadamente o componente completo, a posição do fragmento e a medida adjacente. O RED falhou com `UNKNOWN_ENDPOINT` e o controle da medida passou. Um caso reproduzido sustenta o defeito. Os 118 casos delimitam a população potencial, ainda sem teste de recuperação.

## Reprodução e Caderno

Na raiz do repositório

```bash
d=deliveries/amp-agro-oito-colecoes-20261208
sha256sum -c "$d/SHA256SUMS.txt"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 "$d/triagem.py" > "$d/triagem.json"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 -m pytest -q -p no:cacheprovider "$d/teste_red_atcc_baa.py"
python3 "$d/checkpoint.py"
node "$d/validar-importacao.mjs"
```

O comando dirigido do pytest termina com a falha esperada até a correção. Os comandos de reprodução PostgreSQL, em um clone dedicado no estado inicial apropriado, são `bash "$d/operar.sh" simular`, `bash "$d/operar.sh" persistir` e `bash "$d/reconciliar.sh"`. A operação usa o SQL pelo diretório correto, exige o recibo de rollback e confere a repetição. A consulta de reconciliação inicia em modo somente leitura.

AUD-20261208-01 e os checkpoints anteriores permanecem intactos. AUD-20261208-02 foi acrescentado ao JSON integral e ao incremento local com o texto de AUD-20261208-01 preservado como prefixo da mesma anotação. O importador de referência confirmou que o incremento combinado pode ocupar `benchmark` se o campo estiver vazio. Se estiver ocupado, preserva seu conteúdo e importa zero entradas. Nesse caso, o texto novo permanece no JSON integral e pode ser acrescentado manualmente, sem sobrescrever a anotação presente. O site permaneceu sem publicação.
