import { InterviewDomain, InterviewQuestion } from '../../types/interview';

/**
 * Eixos pedagógicos de preparação para a Entrevista de Avaliação de Competências.
 * NOTA: Não são apresentados como critérios oficiais de avaliação da Polícia Judiciária,
 * salvo quando exista documentação oficial que os confirme.
 */
export const INTERVIEW_DOMAINS: InterviewDomain[] = [
  { id: 'comunicacao', title: 'Comunicação', description: 'Clareza oral/escrita, adaptação do discurso técnico a audiências não técnicas e escuta ativa.' },
  { id: 'equipa', title: 'Trabalho em equipa', description: 'Colaboração multidisciplinar, partilha rigorosa de informação e respeito por papéis.' },
  { id: 'analitico', title: 'Pensamento analítico', description: 'Decomposição de problemas complexos, distinção entre factos e hipóteses, validação de fontes.' },
  { id: 'resolucao', title: 'Resolução de problemas', description: 'Abordagem metódica a bloqueios técnicos, ponderação de alternativas e impacto operacional.' },
  { id: 'planeamento', title: 'Planeamento e organização', description: 'Estruturação de tarefas, documentação reprodutível e gestão rigorosa de prazos.' },
  { id: 'prioridades', title: 'Gestão de prioridades', description: 'Critério na ordenação de diligências perante recursos limitados e urgências concorrentes.' },
  { id: 'adaptacao', title: 'Adaptação a situações complexas', description: 'Flexibilidade perante cenários inéditos, ambíguos ou em rápida evolução.' },
  { id: 'responsabilidade', title: 'Responsabilidade profissional', description: 'Assunção de consequências, prestação de contas e cumprimento escrupuloso de procedimentos.' },
  { id: 'etica', title: 'Ética e integridade', description: 'Imparcialidade, independência técnica, recusa de pressões indevidas e honestidade intelectual.' },
  { id: 'confidencialidade', title: 'Confidencialidade', description: 'Proteção de informação classificada, segredo de justiça e minimização de exposição de dados.' },
  { id: 'rigor', title: 'Rigor técnico e científico', description: 'Rastreabilidade metodológica, cadeia de custódia, reprodutibilidade e explicitação de limitações.' },
  { id: 'pressao', title: 'Gestão de pressão', description: 'Estabilidade emocional, foco na qualidade e manutenção de protocolo sob urgência.' },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-01',
    domainId: 'comunicacao',
    category: 'apresentacao',
    kind: 'motivacional',
    question:
      'Apresente o seu percurso técnico e académico em dois minutos, destacando experiências diretamente transferíveis para o trabalho científico e técnico.',
    guidance: 'Estrutura: percurso conciso → competências-chave comprovadas → ligação realista à missão de apoio técnico à investigação.',
    strongExample:
      'Resumo objetivo por marcos concretos (ex.: administração Linux, análise de logs, documentação reprodutível), explicando o impacto mensurável e ligando-o ao rigor probatório exigido na carreira.',
    weakExample:
      'Relato cronológico disperso, cheio de adjetivos genéricos ("sou muito dedicado e perfecionista") sem exemplos verificáveis nem ligação às funções.',
    suggestedSeconds: 120,
  },
  {
    id: 'iq-02',
    domainId: 'etica',
    category: 'motivacao',
    kind: 'motivacional',
    question:
      'O que o motiva a candidatar-se a Especialista de Polícia Científica e que exigências específicas espera encontrar no serviço público de investigação criminal?',
    guidance: 'Demonstra realismo (rigor, discrição, pressão temporal, limites legais) em vez de visão idealizada ou cinematográfica.',
    strongExample:
      'Reconhece o papel técnico imparcial ao serviço da justiça, valoriza trabalho rigoroso e silencioso, e menciona responsabilidade perante cadeia de custódia e confidencialidade.',
    weakExample:
      'Referências superficiais a séries televisivas ou desejo genérico de "adrenalina" e "ação" sem compreender o trabalho técnico metódico.',
    suggestedSeconds: 120,
  },
  {
    id: 'iq-03',
    domainId: 'analitico',
    category: 'experiencia',
    kind: 'comportamental',
    question:
      'Descreva uma situação profissional em que teve de diagnosticar um problema técnico complexo com informação incompleta. Como validou a sua hipótese?',
    guidance: 'Aplica STAR (Situação, Tarefa, Ação, Resultado). Distingue claramente factos observados de hipóteses testadas.',
    strongExample:
      'Explica os logs/evidências recolhidos, hipóteses formuladas e descartadas por ordem lógica, teste controlado para confirmar a causa raiz e documentação final.',
    weakExample:
      'Diz apenas "reiniciei o sistema e resolveu" ou mistura opiniões pessoais com factos sem explicar como confirmou a origem.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-04',
    domainId: 'equipa',
    category: 'conflitos',
    kind: 'comportamental',
    question:
      'Conte uma situação em que discordou tecnicamente de um colega ou superior sobre a abordagem a seguir. Como geriu a divergência?',
    guidance: 'Mostra capacidade de defender argumentos com evidência objetiva, respeito institucional e foco na solução.',
    strongExample:
      'Relata diálogo sereno baseado em dados/documentação, escuta da perspetiva alheia, validação conjunta de riscos e aceitação profissional da decisão final devidamente registada.',
    weakExample:
      'Culpa o colega, adota postura defensiva ou cede passivamente mesmo perante um erro técnico grave sem o documentar.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-05',
    domainId: 'prioridades',
    category: 'decisao',
    kind: 'situacional',
    question:
      'Recebe em simultâneo três solicitações técnicas urgentes com prazos conflituantes e apenas consegue concluir uma hoje. Como decide a ordem de execução?',
    guidance: 'Demonstra critérios objetivos: risco de perda de evidência volátil, impacto operacional, prazos legais e comunicação atempada à chefia.',
    strongExample:
      'Avalia criticidade e volatilidade (ex.: evidência que se perde vs. análise offline), comunica transparentemente os trade-offs à coordenação para validação da prioridade e documenta as decisões.',
    weakExample:
      'Escolhe pela ordem de chegada ou por quem "insiste mais", sem avaliar risco nem informar os responsáveis.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-06',
    domainId: 'pressao',
    category: 'pressao',
    kind: 'situacional',
    question:
      'Numa diligência urgente, alguém lhe pede para "saltar uma verificação de integridade" ou encurtar documentação para ganhar tempo. Como reage?',
    guidance: 'Equilíbrio entre serenidade, agilidade operacional e firmeza inegociável no rigor técnico e validade da prova.',
    strongExample:
      'Explica objetivamente o risco de nulidade/perda de integridade, propõe otimização segura (ex.: paralelizar tarefas ou triagem documentada) mantendo hash e registo mínimo obrigatório, e escala se persistir impasse.',
    weakExample:
      'Cede para "não criar atrito" ou responde de forma agressiva/burocrática sem procurar alternativa segura.',
    suggestedSeconds: 120,
  },
  {
    id: 'iq-07',
    domainId: 'confidencialidade',
    category: 'etica_sigilo',
    kind: 'situacional',
    question:
      'Um conhecido pergunta-lhe informalmente por detalhes de um caso mediático em que a sua equipa trabalha. Como atua e que práticas preventivas adota no dia a dia?',
    guidance: 'Mostra naturalidade na preservação do sigilo, zero validação de factos e hábitos de segurança operacional (OPSEC).',
    strongExample:
      'Não confirma nem desmente envolvimento, encerra o tema de forma educada e firme, e aplica medidas preventivas (clean desk, bloqueio de ecrã, não discutir casos em espaços públicos ou redes sociais).',
    weakExample:
      'Dá "pistas vagas" ("não posso dizer nada, mas vai ser grande") ou assume que a obrigação de sigilo só se aplica a ficheiros marcados como secretos.',
    suggestedSeconds: 120,
  },
  {
    id: 'iq-08',
    domainId: 'rigor',
    category: 'rigor_tecnico',
    kind: 'situacional',
    question:
      'Após entregar um relatório técnico, identifica uma limitação metodológica menor que pode influenciar a interpretação de uma das conclusões. Qual deve ser o seu procedimento?',
    guidance: 'Avalia honestidade intelectual, responsabilidade profissional e correção documentada.',
    strongExample:
      'Comunica de imediato à chefia, prepara adenda/retificação rastreável explicando o impacto real (sem minimizar nem dramatizar), preserva versão anterior e regista medidas para evitar recorrência.',
    weakExample:
      'Ignora o problema por ser "pequeno" ou tenta alterar silenciosamente o ficheiro já entregue.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-09',
    domainId: 'planeamento',
    category: 'experiencia',
    kind: 'comportamental',
    question:
      'Dê um exemplo de como organizou e documentou um projeto técnico complexo para que outro profissional pudesse reproduzir ou auditar o seu trabalho.',
    guidance: 'Mostra hábitos práticos: versionamento, logs, checklists, nomenclatura consistente e separação entre dados brutos e conclusões.',
    strongExample:
      'Descreve estrutura de pastas, registo de comandos/versões, controlo de hashes, revisão por pares e validação por um colega que conseguiu repetir os passos.',
    weakExample:
      'Afirma "está tudo na minha cabeça" ou entrega apenas slides finais sem notas metodológicas.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-10',
    domainId: 'adaptacao',
    category: 'decisao',
    kind: 'comportamental',
    question:
      'Relate uma situação em que uma tecnologia, protocolo ou requisito mudou a meio de um trabalho crítico. Como se adaptou sem comprometer a qualidade?',
    guidance: 'Demonstra aprendizagem rápida, consulta a fontes fiáveis e controlo de riscos durante a transição.',
    strongExample:
      'Explica como reavaliou pressupostos, consultou documentação oficial/colegas especialistas, testou em ambiente isolado e atualizou o plano com prazos realistas.',
    weakExample:
      'Mostra rigidez excessiva ou aplica mudanças em produção sem qualquer validação prévia.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-11',
    domainId: 'resolucao',
    category: 'rigor_tecnico',
    kind: 'situacional',
    question:
      'Encontra uma evidência digital que parece apoiar fortemente a hipótese inicial da equipa, mas existe um artefacto contraditório menor. Como procede?',
    guidance: 'Avalia combate ao viés de confirmação (confirmation bias) e rigor científico.',
    strongExample:
      'Trata o artefacto contraditório como sinal crítico de teste, investiga possíveis causas (fuso horário, cache, manipulação, falso positivo) e reporta ambas as evidências explicando o grau de confiança de cada uma.',
    weakExample:
      'Descarta o dado contraditório para "manter a história limpa" ou conclui sem verificar fusos horários e origem dos registos.',
    suggestedSeconds: 150,
  },
  {
    id: 'iq-12',
    domainId: 'responsabilidade',
    category: 'etica_sigilo',
    kind: 'comportamental',
    question:
      'Como reage quando recebe uma crítica técnica fundamentada sobre o seu trabalho e que lição concreta aplicou recentemente?',
    guidance: 'Demonstra maturidade, abertura à revisão por pares e melhoria contínua.',
    strongExample:
      'Separa crítica ao trabalho de crítica pessoal, valida os pontos objetivos, corrige com transparência e incorpora uma verificação preventiva no fluxo habitual.',
    weakExample:
      'Reage defensivamente, justifica-se culpando terceiros ou não consegue dar qualquer exemplo concreto.',
    suggestedSeconds: 120,
  },
];
