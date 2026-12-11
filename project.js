export const milestones = [
  {
    id: 'reconstrucao',
    title: 'Reconstrução em PostgreSQL',
    state: 'Reconstrução documentada',
    summary: 'A camada relacional organiza a reconstrução das fontes. Separe entradas, segmentos, ensaios quantitativos, evidências qualitativas e registros incompletos.',
    next: 'Conferir a versão do snapshot, a cobertura por base e a reconciliação de linhas e segmentos.'
  },
  {
    id: 'readjudicacao',
    title: 'Curadoria corretiva',
    state: 'Disposições revisadas',
    summary: 'A revisão preservou as decisões históricas e registrou as disposições sucessoras por ocorrência e dimensão. Método, unidade, química e escopo mantêm evidências e autoridades próprias.',
    next: 'Apurar o efeito de cada disposição. Resolver uma unidade ou método não encerra uma pendência química.'
  },
  {
    id: 'copia',
    title: 'Persistência e testes',
    state: 'Testado em cópia isolada',
    summary: 'O lote foi persistido e relido em cópia descartável. Os eventos históricos foram preservados, a reaplicação não duplicou eventos e as regressões cobriram conflito e reversão da transação.',
    next: 'Consultar os recibos de inserção, releitura e reaplicação da cópia.'
  },
  {
    id: 'backup',
    title: 'Backup do estado pré-aplicação',
    state: 'Restauração validada',
    summary: 'O backup do principal foi restaurado em ambiente isolado. As exportações de medidas, entradas PepDB e eventos históricos coincidiram com as da origem. A verificação lógica e a leitura física da cópia foram registradas.',
    next: 'Usar os recibos arquivados como referência para reconferir o destino antes de uma aplicação.'
  },
  {
    id: 'principal',
    title: 'Aplicação ao banco principal',
    state: 'Procedimento pronto · execução pendente',
    summary: 'O procedimento de conferência, aplicação e verificação foi implementado e testado em restauração descartável. A conferência documentada do banco principal encontrou o lote candidato ainda ausente.',
    next: 'A aplicação depende de conferência atualizada do destino, autorização específica e recibo de execução.'
  },
  {
    id: 'projecao',
    title: 'Diagnóstico e elegibilidade por tarefa',
    state: 'Projeção candidata verificada',
    summary: 'A leitura SQL da revisão coincidiu com a avaliação em Python na cópia. O diagnóstico Level 1 identifica registros para revisão. A coorte operacional consultada separadamente permaneceu vazia.',
    next: 'Após uma aplicação documentada, verificar a materialização dos pareceres e vínculos e medir de novo a elegibilidade por tarefa.'
  },
  {
    id: 'pendencias-reconstrucao',
    title: 'Pendências de reconstrução e química',
    state: 'Em investigação',
    summary: 'A readjudicação preservou casos com identidade química pendente mesmo quando célula, método e unidade estavam documentados. Também há localizadores confirmados sem emissão de MIC atômica e identificadores históricos sem correspondência no recorte avaliado.',
    next: 'Conferir cada vínculo na fonte e anotar a dimensão que permanece pendente. Registrar ausência no recorte separadamente de ausência na fonte.'
  },
  {
    id: 'demonstracao',
    title: 'Demonstração de ponta a ponta',
    state: 'Proposta da reunião',
    summary: 'Prototipar navegação, filtros, fontes e validações humanas com dados fictícios ou amostra autorizada. A interface demonstra o percurso dos dados e o estado das revisões.',
    next: 'Usar o caderno como referência de interface e rastreabilidade. Identificar claramente todo resultado simulado.'
  },
  {
    id: 'benchmark',
    title: 'Coorte, benchmark e predição',
    state: 'Aguardando coorte liberada',
    summary: 'O diagnóstico e a avaliação candidata estão documentados. O benchmark depende de uma coorte liberada para a tarefa, com versão registrada e divisão reproduzível.',
    next: 'Registrar definição da coorte, divisão por homologia e recibo da execução quando houver. A comparação entre camadas de curadoria permanece uma hipótese de trabalho.'
  }
];

export const checkpointSchema = 'amp-agro-checkpoints/1.0';
const milestoneIds = new Set(milestones.map(({id}) => id));

export function validateCheckpoints(checkpoints) {
  if (!checkpoints || typeof checkpoints !== 'object' || Array.isArray(checkpoints)) {
    throw new Error('Formato de checkpoints inválido.');
  }
  for (const [id, entry] of Object.entries(checkpoints)) {
    if (!milestoneIds.has(id) || !entry || typeof entry !== 'object' || Array.isArray(entry)
      || Object.keys(entry).some(key => !['receipt','notes'].includes(key))
      || Object.values(entry).some(value => typeof value !== 'string' || value.length > 12000)) {
      throw new Error('Entrada de checkpoint inválida.');
    }
  }
  return checkpoints;
}

export function sourceLink(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
      ? url.href
      : '';
  } catch {
    return '';
  }
}
