# Consolidação da reconstrução das sete fontes (2026-12-10)

Comando único no executor existente (`recorte.py --sete-fontes`), ensaiado em 392 entradas estratificadas, em PostgreSQL descartável. Reconstrução integral **não** executada; clone só lido; banco principal intocado; sem commit.

```bash
export PYTHONPATH=.
psql -h $SOCKET -d postgres -c "CREATE DATABASE amp_agro_reconstrucao"
python deliveries/amp-agro-v2-postgresql-candidate/recorte.py --sete-fontes \
  --socket $SOCKET --banco amp_agro_reconstrucao \
  [--entradas ids.txt]                      # ensaio; sem isto, população completa
  [--pares pares.csv --saida DIR]           # reemite só pares listados (clean_id,ocorrencia_id)
```

## Demonstrado
- 7 fontes carregadas; determinismo (dois bancos) e retomada idempotente (`test_reconstrucao.py`, 171 s); com `--pares`, repetição não altera nada.
- Camadas-base (população, locadores, qualitativos; CAMP, DBAASP, PepDB, Peplab, PlantPepDB): idênticas à composição aprovada.
- Quantitativos aprovados no recorte: 1.993; idênticos 1.506; só formato (`valor` com unidade, convenção da base) 176; alvo corrigido por humano 15; não emitidos 296 (por camada em `paridade.json`). Nenhuma medida divergente.
- 392 entradas: 137 idênticas em todas as ocorrências (a maioria das demais difere por contexto não replicado).
- Pares: 248 aprovados → 185 já quantitativos na carga base, 63 emitidos pela sucessora, 22 vínculos ADR 0004.

## Disposição dos 11 divergentes
Todos estavam `incompleto` na composição aprovada (alvos compostos; registros CR17/CR86/Ab11/Ab113). Disposição: **manter retidos**; a reconstrução ainda não reaplica essa decisão. Lista: `disposicao-extras.csv`.

## Testes
Suíte integral única: 2.470 aprovados, 7 falhas, 9 erros; nenhuma regressão nova demonstrada (`resultados/classificacao.md`). Executar com `TMPDIR=/var/tmp` (AGENTS.md §2).

## Não pronto para reconstrução integral
1. 11 quantitativos emitidos que a revisão humana havia retido (alvos compostos, CR86/Ab11/CR17): a carga **não** preserva essas pendências.
2. Decisões humanas não reaplicadas: correções de alvo, retenções, 627 eventos de curadoria, contextos de metadados.
3. Camadas não integradas: `dramp_interval_assignment_v1` (código só em `tmp/amp-agro-dramp-incremental-20261205`, com decisões por entrada), intervalos CAMP/PlantPepDB e dbAMP3 (`intervalos_eq`, aplicado só a seleção), representações DRAMP do ADR 0004, DRAMP parcial.
4. Executor, SQL e consolidação fora do Git; dependem de `data/raw` e `data/clean` locais.
5. Tempo e memória da população completa não medidos.

Portão para a futura execução integral: comparar com `paridade.py` e não aceitar `extra_retido_por_decisao_humana > 0`.

## Reteste P3 (fechado)
`test_p3_slice5/6/7` (3 casos): 3 aprovados em 1.462 s, temporários em `/var/tmp` (`resultados/p3-reteste.txt`).

## Snapshot técnico
`~/Downloads/AMP-Agro_snapshot_tecnico_20261210.zip`, 3.832.654 bytes, SHA256 `a7839be6a6c236b796176e8e775a326b6e5ffc3f297a35191771dd8d8870c9b1`, gerado por `snapshot.py`. Sem commit.
