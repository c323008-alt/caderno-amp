# AUD-20261208-06 — persistência dos sufixos infraespecíficos no clone

Clone dedicado iniciado por `operar.sh`, usado só para este incremento e encerrado (`clone-encerramento.log`). Banco principal intacto; PostgreSQL 18 não tocado.

- Insumos e SHA256SUMS: OK. Simulação ROLLBACK: dados e sequências idênticos antes/depois (`cmp`).
- Persistência: COMMIT, `integrada_infraespecificos_20261209|1|315|5829`; `dataset_version` seq +1. Repetição `0|0`, ROLLBACK, estado idêntico ao persistido.
- Perfil direto: 168.827 quantitativos, **90.650 pendentes**, 40.141 incompletos, 97 qualitativos, **60.934 contextos** (expectativa atendida, não forçada). Delta = 443 pendente→contextual `nao_determinado`; quantitativos/incompletos nos painéis iguais (2.849/715) e 880 pendências externas preservadas.
- Preservados: 627 eventos, 303 âncoras, 223 PepDB, 238 históricos, 6 documentais, 1.445 coleções (877+450+118).
- Observação: a sequência `dataset_version` estava em 113.971 ao iniciar (era 113.939 após o ATCC BAA); salto de 32 de causa NÃO confirmada (hipótese não verificada: recuperação após reinício do SO). Antes/depois da simulação coincidem. Antes/depois da simulação coincidem.

## 4.937 sufixos indeterminados (`../amp-agro-sufixos-indeterminados-20261209/`)
Reconciliação: 4.937/4.937 pendentes (UNKNOWN_ENDPOINT 4.686; +UNKNOWN_UNIT 242; INVALID_NUMERIC_SYNTAX 3; AMBIGUOUS_RANGE 6), integridade íntegra, nenhum nos 443. Rota `context_suffix_structure` satisfeita por 4.844 (2.382 entradas; dbAMP3 4.467, DRAMP 377); 93 não satisfazem (88 fora da cauda, p.ex. `FDA 209P JC-1`, `(NCYC 1467)`; 5 alvo não atômico). Sem defeito único demonstrável → sem RED. Seleção: `selecao-validacao-offline.csv`. Limitações: triagem sobre literais (sem painel nem sobreposição com quantitativos); prefixos como USA/ESBL/SBS permanecem `nao_determinado`.

## 8.699 quantitativos (documental)
160.128 (Fase C, recibo `amp-agro-v2-postgresql-candidate`) → 168.814 (+8.686: CAMP 299, dbAMP3 4.396, DRAMP 3.991; recibo e `persistir.log` do incremento de metadados) → 168.818 (+4 pareamento) → 168.827 (+9 DRAMP parcial). Os demais incrementos, inclusive este, mantêm 168.827. Diferença entre contagens diretas; decomposição por origem vem dos recibos.

## Correção documental (2026-12-09)
A linha sobre a sequência `dataset_version` foi reescrita: de "salto de 32 compatível com a recuperação de queda após reinício do SO" para "causa NÃO confirmada". Nenhum dado, log ou resultado mudou. SHA-256 do RECIBO antes da correção: `250f4a7aa39f7eed53bc21bdca78f8da07e0ca55bb49a59c6e0d7826954d5fbd` (manifesto original preservado em `SHA256SUMS.antes-correcao-20261209.txt`); o `SHA256SUMS.txt` foi regenerado após a correção.
