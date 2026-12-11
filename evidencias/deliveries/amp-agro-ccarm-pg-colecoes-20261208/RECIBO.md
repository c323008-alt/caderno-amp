# AUD-20261208-01 — CCARM no clone e oito coleções offline

## CCARM validado e persistido no clone

A carga autenticada de 138 painéis compôs `integrada_ccarm_20261208`, mantendo `integrada_contexto_480_20261206` imutável. O SQL conferiu banco, diretório, porta, socket privado e ausência de conexão TCP. A máquina tinha 18 GiB livres no volume do clone e 6,3 GiB de memória disponível na verificação inicial.

A simulação conferiu integralmente as 4.748 ocorrências dos painéis. Os únicos deltas, além da versão física, foram os 877 locadores convertidos em contexto. O rollback conservou dados e estados das três sequências. Uma tentativa de persistência foi interrompida antes do commit por um caminho relativo de inclusão do SQL. A execução seguinte confirmou o estado revertido antes de carregar e confirmou a persistência. A repetição inseriu zero leituras e zero ocorrências. Os 2.356 quantitativos e as 90 pendências fora da seleção CCARM permaneceram íntegros.

| Indicador contado no PostgreSQL | Referência | Sucessora CCARM |
|---|---:|---:|
| Entradas físicas | 105.819 | 105.819 |
| Quantitativos | 168.827 | 168.827 |
| Qualitativos | 97 | 97 |
| Incompletos | 40.141 | 40.141 |
| Pendentes | 92.538 | 91.661 |
| Contextos do alvo | 59.046 | 59.923 |
| Segmentos pendentes ou incompletos | 58.807 | 57.935 |

As 138 entradas passaram a selecionar `ccarm-cand-20261208` e conservaram os IDs de ocorrência. O SQL conferiu os 627 eventos candidatos, as 303 âncoras MIC, as 223 leituras PepDB, os 238 históricos e os seis locadores documentais protegidos. Nenhuma chave física do lote foi alterada e nenhum evento foi aplicado. O clone foi encerrado após a extração somente leitura dos painéis das outras coleções.

## Oito coleções avaliadas exclusivamente offline

A amostra de 17 painéis cobriu as oito coleções e ambas as fontes. Aceitou 74 locadores e preservou os 286 quantitativos da amostra. A execução completa reconciliou 450 locadores em 450 segmentos de 150 entradas distintas. Nove locadores de outras coleções em duas entradas passaram a usar a versão física CCARM e conservaram seu conteúdo. O arquivo de provas registra representação literal, alvo, medida, identificador e versões.

| Coleção | Fonte | Ocorrências | Segmentos | Entradas | Aceitas |
|---|---|---:|---:|---:|---:|
| ACCC | dbAMP3 | 26 | 26 | 10 | 26 |
| CFBP | dbAMP3 | 15 | 15 | 15 | 15 |
| IMI | dbAMP3 | 128 | 128 | 60 | 128 |
| KACC | dbAMP3 | 38 | 38 | 12 | 38 |
| KACC | DRAMP | 10 | 10 | 5 | 10 |
| MAFF | dbAMP3 | 79 | 79 | 30 | 79 |
| MUCL | dbAMP3 | 126 | 126 | 23 | 126 |
| NCPPB | dbAMP3 | 12 | 12 | 5 | 12 |
| NRRL | dbAMP3 | 16 | 16 | 6 | 16 |

Os totais de entradas por coleção podem se sobrepor. A rota `target_metadata_collection_v1` aceitou os 450 locadores sem mudar a implementação. A comparação integral preservou 1.651 quantitativos, 310 incompletos, 541 contextos anteriores e 284 pendências fora da seleção. O recorte não continha ocorrências qualitativas. Não houve novas medidas, perdas, duplicações, associações indevidas ou defeitos novos observados. Permanecem fora do recorte as representações que não pertenciam à seleção estrutural. Os 150 payloads das outras coleções ficaram preparados para futura autorização. A interseção offline dos painéis com o lote de 627 eventos foi zero.

## Reprodução

Execute na raiz do repositório. As operações PostgreSQL exigem o clone privado ativo. A persistência CCARM abaixo destina-se a uma reprodução autorizada em clone sem a versão sucessora. Os arquivos do estado inicial e da simulação dão a prova de rollback.

```bash
d=deliveries/amp-agro-ccarm-pg-colecoes-20261208
cc=deliveries/amp-agro-ccarm-candidato-20261208
sha256sum -c "$d/SHA256SUMS.txt"
sha256sum -c "$d/insumos.sha256"
bash "$cc/simular-futuro.sh"
(cd "$cc" && sha256sum simulacao{,-antes,-depois}.log) > "$d/simulacao.sha256"
bash "$d/persistir-ccarm.sh"
bash "$d/extrair-colecoes.sh"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 "$d/colecoes.py" amostra > "$d/amostra.json"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 "$d/colecoes.py" completo > "$d/colecoes-offline.json"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 -m pytest -q -p no:cacheprovider \
  tests/curation/parsing/test_target_collection_context_candidate.py
python3 "$d/checkpoint.py"
node "$d/validar-importacao.mjs"
```

Foram executados 12 testes dirigidos com aprovação. As 79 regressões anteriores permanecem registradas no recibo offline CCARM. Nenhuma suíte geral foi iniciada. A versão física proposta no mapa das oito coleções ainda não existe no clone. O importador de referência confirmou uma inclusão, zero na reimportação e preservação das anotações existentes. O incremento usa o único campo livre suportado no JSON de referência, `benchmark`, para registrar o pré-requisito de curadoria. No destino, um campo ocupado será preservado. O site não foi publicado.
