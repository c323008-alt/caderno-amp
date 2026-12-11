# Restantes dos 21.875, 22 compostos e CR86/Ab11 (2026-12-10)
Offline; extração somente leitura de `integrada_alvos_20261210`, clone **encerrado**. Sem persistência, `src/` ou commit.

`selecionar.py` → `rodar.py` (validadores existentes, cópias parametrizadas) → `consolidar.py`. `alvo.py` não retém: só marca `revisao_alvo`.

## 3.365 restantes (DRAMP 2.870, dbAMP3 495)
- **563 candidatos DRAMP** (parser 512 + rota do par 51), todos com vínculo ADR 0004 pendente: 106 grupos, 0 independentes.
- dbAMP3: **0** (437 sem par único, 53 intervalos, 5 percentuais).
- 2.802 sem emissão; causas em `*-recusas.jsonl.gz` / `*resumo.json` (rota do parser e rota do par).
- **24 marcados `revisao_alvo`** (HIV transfer 13; `E. coli standard and drug-resistant strains` 6; `Botrytis cinerea, HIV-1 reverse transcriptase` 5): passam nos validadores, mas parecem não atômicos. Não incorporar sem decisão.

## 22 compostos
17 → `candidatos-compostos.jsonl.gz`, `incompleto/ALVO_COMPOSTO_SEM_ASSOCIACAO_INDIVIDUAL`, literal preservado, sem separar associações. 5 sem registro (referência a revisar).
Não localizei decisão anterior específica sobre eles; apliquei a leitura conservadora do AGENTS.md.

## CR86 e Ab11
Mesmo bloco `6 (L form) and 7 (D form)` do CR17, MIC 173: `candidatos-analogos.jsonl` propõe `incompleto/IDENTIDADE_QUIMICA_NAO_DESAMBIGUADA` (antes/depois e hashes). Os registros do bloco do análogo 10 não foram avaliados, embora a entrada tenha uma única sequência para três análogos.

Candidatos novos e compostos são reversíveis por não terem sido aplicados; aplicar exige sucessora e guardas.
