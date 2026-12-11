# AUD-20261208-08 — sufixos indeterminados persistidos no clone

Clone dedicado (porta 55496, `transaction_read_only=on`), uma transação, encerrado ao final (`clone-encerramento.log`). Banco principal e PostgreSQL 18 intactos; sem eventos aplicados.

- Hashes (41 entradas) e identidade: OK. Recursos (`recursos.log`): início 7.747 MB RAM / 15.927 MB disco; mínimo 7.309 MB / 15.532 MB; sem abortar.
- Simulação: ROLLBACK, dados e sequências idênticos antes/depois. Persistência: COMMIT `integrada_sufixos_20261209|1|2282|43126`; `dataset_version` +1 (113.972→113.973). Repetição `0|0`, ROLLBACK, estado idêntico.
- Perfil direto (esperado recalculado da seleção efetiva): 168.827 quantitativos; **86.058 pendentes** (90.650−4.592); 40.141 incompletos; 97 qualitativos; **65.526 contextos**; **52.890 segmentos** pendentes/incompletos (56.975−4.085). Os valores 86.048/65.536/52.880 do pedido anterior correspondiam à seleção de 4.602 e mudaram por 10 recusas adicionais (5 excesso estrutural, 5 eventos).
- Preservados: 627 eventos, 303 âncoras, 223 PepDB, 238 históricos, 6 documentais, 1.888 coleções/contextos anteriores (877+450+118+443).
- Sequência `dataset_version`: salto anterior de 32 (113.939→113.971) segue de causa não confirmada.
