# AUD-20261206-08 — Validação dos 480 locadores contextuais

O clone dedicado recebeu a versão física `contexto-480-cand-20261206` e a composição `integrada_contexto_480_20261206`. A referência `integrada_parcial_dramp_20261206` continua disponível. O carregador verificou banco, porta, diretório de dados, socket e ausência de TCP antes da transação.

| Indicador | Referência | Sucessora candidata |
|---|---:|---:|
| Entradas físicas | 105.819 | 105.819 |
| Quantitativos | 168.827 | 168.827 |
| Qualitativos | 97 | 97 |
| Incompletos | 40.141 | 40.141 |
| Pendentes | 93.018 | 92.538 |
| Contextos do alvo | 58.566 | 59.046 |
| Segmentos com pendência ou incompletude | 59.149 | 58.807 |

## Comparação dos painéis

A rota existente `target_metadata_v1` reclassificou 370 locadores em 128 entradas dbAMP3 e 110 locadores em 60 entradas DRAMP. Os 480 locadores ocupam 430 segmentos. Em 342 deles, deixou de haver qualquer pendência ou incompletude. Os demais 88 conservaram pelo menos uma. Os literais e spans foram comparados com o campo RAW completo. Em cada transição, o fragmento ficou inteiramente dentro do identificador e do alvo, separado do locador da medida associada. `provas.jsonl` registra o antes e depois.

As 188 entradas continham 3.472 ocorrências, incluindo 1.492 quantitativos, 294 incompletos, 700 contextos preexistentes e 506 pendências fora da seleção, integralmente preservados. Destas, 97 já tinham indicação de ambiguidade na triagem anterior, 85 no dbAMP3 e 12 no DRAMP. Nenhuma ocorrência qualitativa estava nesses painéis. A composição manteve as 97 qualitativas da referência. Não houve emissão de novo quantitativo ou perda de medida.

Os 627 eventos foram conferidos sem aplicação e sem alteração de chave física nesta composição. Foram conferidas as 303 âncoras MIC, as 223 leituras PepDB e os 238 eventos históricos. Os seis locadores de Hirano e Liu permanecem pendentes de confirmação na tabela primária apesar do vínculo explícito no RAW. O conteúdo de DRAMP21503 preserva o operador `=`. As três alternativas de reconciliação entre exportações continuam no [recibo AUD-20261206-07](../amp-agro-dramp-documental-20261206/RECIBO.md).

A primeira simulação foi interrompida durante uma consulta de conferência lenta. A comparação passou a usar as chaves físicas das ocorrências, com os mesmos critérios. Na simulação aprovada, os instantâneos antes e depois do rollback foram idênticos, incluindo dados candidatos, seleção da referência, histórico e três sequências. Na repetição da carga, zero leituras e zero ocorrências foram inseridas, com estado final idêntico ao persistido. As contagens diretas da simulação corresponderam às da persistência.

## Reprodução

Na raiz do repositório, com o clone dedicado e o socket privado disponíveis, execute

```bash
d=deliveries/amp-agro-contexto-480-20261206
sha256sum -c "$d/SHA256SUMS.txt"
sha256sum -c "$d/fontes.sha256"
bash "$d/extrair.sh"
PYTHONDONTWRITEBYTECODE=1 PYTHONPATH=. python3 "$d/reconstruir.py" > "$d/offline.json"
python3 "$d/conferir-ambiguos.py" > "$d/ambiguos.json"
python3 "$d/preparar-sql.py"
bash "$d/operar.sh" simular
python3 "$d/conferir-perfil.py"
bash "$d/operar.sh" persistir
```

Use para reprodução integral um clone isolado no estado da referência, antes da criação da sucessora. `operar.sh persistir` executa também a repetição e confere o estado resultante. Para consultar o estado persistido sem escrever, rode `psql` no socket privado com `-X -At -v ON_ERROR_STOP=1 -f "$d/estado.sql"`. Os logs registram as verificações executadas.

O JSON integral preserva AUD-20261206-07 e as anotações anteriores. O incremento usa o campo `principal` para registrar a validação isolada de uma futura incorporação. A referência local do importador foi testada com `backup` ocupado. Se `principal` já estiver preenchido no destino, o importador conserva a anotação presente. O site não foi publicado.
