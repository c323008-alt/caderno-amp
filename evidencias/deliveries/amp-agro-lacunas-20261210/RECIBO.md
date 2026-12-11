# Lacunas de integração da reconstrução (2026-12-10)

Integradas ao `recorte.py` (`--decisoes`). Ensaio em 392 entradas, PostgreSQL descartável; clone só lido; banco principal, artefatos oficiais e Git intocados.

```bash
export PYTHONPATH=.
psql -h $SOCKET -d postgres -c "CREATE DATABASE amp_agro_reconstrucao"
python deliveries/amp-agro-v2-postgresql-candidate/recorte.py --sete-fontes \
  --socket $SOCKET --banco amp_agro_reconstrucao --decisoes deliveries/amp-agro-lacunas-20261210/decisoes \
  [--entradas deliveries/amp-agro-consolidacao-reconstrucao-20261210/entradas.txt]
# composição resultante: esquema `aprovada`
```

## Como cada lacuna é atendida
1. Intervalos: dbAMP3 **re-derivado** por regra (`intervalos_eq` só nas entradas aprovadas). CAMP e DRAMP: **reaplicados** (código aprovado só em `tmp/`).
2. Representações DRAMP e vínculos ADR 0004: **reaplicados**, equivalência `pendente`.
3. Decisões: `decisoes.sql` grava sucessora com as ocorrências aprovadas por `clean_id`, conferindo hash da linha física e proveniência; quantitativo fora da lista aprovada fica `pendente/RETIDO_SEM_APROVACAO`. Origem: `exportar_decisoes.sql` sobre `integrada_restantes_20261210` (15.753 entradas; 175.857 IDs quantitativos).

## Paridade no recorte
- Carga-base (`paridade-base.json`): 1.546 de 1.993 quantitativos idênticos por regra; 270 não emitidos, 176 só formato, 1 alvo; 11 sem aprovação.
- Após decisões (`paridade-aprovada.json`): 392/392 entradas e 1.993/1.993 idênticos; 0 extras. **É paridade por reaplicação, não prova de re-derivação.**
- Dois bancos com mesmo conteúdo; repetição sem alteração; 118 vínculos (99 grupos).
- Testes: `tests/sql/test_decisoes.py` (RED→GREEN), caso de 392 entradas em `test_reconstrucao.py`, e testes SQL/candidato afetados aprovados. Suíte geral não repetida.

## Impedimentos residuais
- População completa não executada; tempo/memória não medidos; portão de retenção só exercitado em teste sintético (0 retidas no recorte).
- Manifesto (48 MB) é local, não versionado, derivado do clone.
- Intervalos CAMP/DRAMP, representações DRAMP e pares dependem de reaplicação.
- Eventos de curadoria (627), TaxID e MIC agrícola não reaplicados.
- Código fora do Git; depende de `data/raw` e `data/clean`.

## Consolidação do manifesto, proteção e preparo da integral
- `decisoes/manifesto.json` (`manifesto.py`) separa regras computacionais (código), 16 camadas de **artefatos derivados aprovados** (autoridade: recibo + hash) e **decisões humanas** (9 correções de alvo, CR17, 17 compostos, 2 análogos, ADR 0004). Extração do clone não é tratada como decisão curatorial. O executor aborta se um hash divergir.
- Proteção: 311 entradas (303 âncoras MIC, 223 leituras PepDB) em `protegidas.jsonl`; `decisoes.sql` aborta se estado ou conteúdo mudar. Lacuna encontrada e corrigida em TDD: a retenção alterava só o estado e passava.
- 627 candidatos não aplicados; a transação não escreve em `curation_event`. Os 238 históricos ficam no banco de origem, **não** migrados para a reconstrução.
- Portão: 11 casos reais, sem a decisão das entradas, 11 retidos (`test_reconstrucao.py`). 22 testes afetados aprovados.

## Execução integral (não realizada)
```bash
PYTHON=python bash deliveries/amp-agro-v2-postgresql-candidate/executar_integral.sh preflight
PYTHON=python bash deliveries/amp-agro-v2-postgresql-candidate/executar_integral.sh executar
```
Cluster próprio em `/var/tmp`, `recursos.log` a cada 30 s, interrupção abaixo de 3 GiB livres. Preflight exige 12 GiB de disco e 3.000 MiB de memória. Hoje **reprova por memória** (2,3–2,4 GiB, aplicativos abertos). Ensaio do `executar` com 392 entradas (limiar reduzido por `AMP_AGRO_MEMORIA_MINIMA_MIB=1500`): status 0, 1 min 53 s, 421 MiB no cliente, 12 protegidas.

## Versionamento (`VERSIONAR.txt`)
Fora da lista e sem destino definido: `decisoes/entradas.jsonl.gz` e `quantitativos.txt.gz` (48 MB). Três autoridades estão em `tmp/`, ignoradas pelo Git (exigem mudança de local ou `git add -f`).
