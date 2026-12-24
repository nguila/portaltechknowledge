import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A5_M3: TechnicalManualModule = {
  id: 'a5-m3',
  code: 'A5-M3',
  areaNumber: 5,
  title: 'Gestão de Projetos e Gestão de Serviços de TI (ITSM)',
  subtitle: 'Abordagens preditiva, ágil (Scrum/Kanban) e híbrida; ITIL 4, Service Desk, SLA, Incidentes vs. Problemas',
  status: 'completo',
  estimatedReadingMinutes: 38,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 5 — Desenvolvimento de Software, Bases de Dados e Sistemas de Informação): gestão de projetos (preditiva, ágil, híbrida) e ITSM/ITIL 4 (Service Desk, SLA, Incident Management vs. Problem Management, RCA, KEDB).',
  relatedPecArea: 5,
  introduction: [
    'Equipas técnicas de excelência falham frequentemente não por incapacidade algorítmica ou tecnológica, mas por falta de disciplina na gestão do trabalho, priorização de requisitos, comunicação com partes interessadas e operação sustentável dos serviços em produção. Em estruturas públicas de investigação e tecnologia, a combinação de boas práticas de gestão de projetos e de gestão de serviços de TI (ITSM / ITIL 4) assegura previsibilidade, continuidade operacional e melhoria contínua.',
    'Este módulo distingue rigorosamente abordagens preditivas, ágeis e híbridas na entrega de projetos, e aprofunda os conceitos essenciais de ITIL 4 — com destaque para a diferença entre Gestão de Incidentes (restauro rápido) e Gestão de Problemas (eliminação da causa raiz).',
  ],
  learningObjectives: [
    'Comparar metodologias de gestão de projetos preditivas (cascata), ágeis (Scrum e Kanban) e híbridas, identificando o contexto adequado para cada uma.',
    'Explicar papéis, artefactos e eventos essenciais do Scrum e os princípios de fluxo do Kanban (limites WIP e Lead/Cycle Time).',
    'Definir ITSM e conceitos centrais do ITIL 4: Service Desk (SPOC), SLA, OLA e UC.',
    'Distinguir rigorosamente Gestão de Incidentes (workaround/restauro) de Gestão de Problemas (RCA, KEDB, erro conhecido).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Gestão de projetos: preditiva, ágil e híbrida',
      origin: 'oficial',
      body: 'A escolha da abordagem depende sobretudo da clareza inicial dos requisitos e do grau de incerteza técnica.',
      bulletPoints: [
        'Preditiva (Waterfall / Cascata): âmbito bem definido no início, fases sequenciais (levantamento → desenho → implementação → teste → entrega), controlo formal de alterações. Adequada a infraestrutura física, obras ou projetos com requisitos regulatórios estáveis.',
        'Ágil (Iterativa e Incremental): ciclos curtos com entrega frequente de valor e adaptação contínua ao feedback. Ideal quando os requisitos evoluem ou existe elevada incerteza.',
        'Híbrida: combina governação preditiva (orçamento, marcos contratuais e conformidade) com execução ágil no desenvolvimento de software e integração.',
      ],
    },
    {
      heading: 'Scrum: papéis, eventos e artefactos',
      origin: 'oficial',
      body: 'O Scrum (Scrum Guide) é uma estrutura ágil leve baseada no empirismo (transparência, inspeção e adaptação).',
      bulletPoints: [
        'Responsabilidades: Product Owner (maximiza valor e gere o Product Backlog), Scrum Master (assegura compreensão e eficácia do processo, remove impedimentos) e Developers (criam o Incremento em cada Sprint).',
        'Eventos (timeboxed): Sprint (tipicamente 1–4 semanas), Sprint Planning, Daily Scrum (máx. 15 min), Sprint Review (inspeção do incremento) e Sprint Retrospective (melhoria do processo).',
        'Artefactos e compromissos: Product Backlog (Product Goal), Sprint Backlog (Sprint Goal) e Increment (Definition of Done).',
      ],
    },
    {
      heading: 'Kanban: gestão visual e fluxo contínuo',
      origin: 'oficial',
      body: 'Ao contrário do Scrum, o Kanban não impõe Sprints fixas; otimiza continuamente o fluxo de entrega.',
      bulletPoints: [
        'Visualização do fluxo de trabalho (quadro de estados: Por fazer → Em curso → Validação → Concluído).',
        'Limites WIP (Work In Progress): restringem o número de tarefas simultâneas para reduzir alternância de contexto e revelar gargalos.',
        'Métricas de fluxo: Lead Time (pedido → entrega ao cliente) e Cycle Time (início do trabalho ativo → conclusão).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'ITSM e fundamentos ITIL 4',
      origin: 'oficial',
      body: 'A Gestão de Serviços de TI (ITSM) centra-se na cocriação de valor para os utilizadores e para a organização através de serviços fiáveis, mensuráveis e geridos fim-a-fim.',
      bulletPoints: [
        'Service Desk (SPOC — Single Point of Contact): ponto único de contacto entre utilizadores e a equipa de TI para registo, triagem, comunicação e encaminhamento de incidentes e pedidos de serviço.',
        'SLA (Service Level Agreement): acordo formal entre fornecedor e cliente que define níveis mínimos de serviço (ex.: tempo de resposta, tempo de resolução, disponibilidade).',
        'OLA (Operational Level Agreement): acordo interno entre equipas de suporte (ex.: Service Desk ↔ Redes).',
        'UC (Underpinning Contract): contrato com fornecedores externos (ex.: operador de telecomunicações ou fabricante de hardware).',
      ],
    },
    {
      heading: 'Gestão de Incidentes vs. Gestão de Problemas',
      origin: 'oficial',
      body: 'Confundir estas duas práticas gera equipas permanentemente em modo reativo («apagar fogos») sem eliminar a origem das falhas recorrentes.',
      bulletPoints: [
        'Gestão de Incidentes (Incident Management): incidente é uma interrupção não planeada ou redução da qualidade de um serviço. Objetivo: restaurar a operação normal o mais depressa possível — mesmo recorrendo a uma solução alternativa temporária (workaround).',
        'Gestão de Problemas (Problem Management): problema é a causa (ou causa potencial) de um ou mais incidentes. Objetivo: reduzir a probabilidade e impacto de incidentes através de análise de causa raiz (RCA — Root Cause Analysis), soluções definitivas e manutenção de uma KEDB (Known Error Database).',
        'Relação com Gestão de Mudanças (Change Enablement): uma solução definitiva identificada num problema segue habitualmente por pedido de mudança avaliado e autorizado para evitar novos incidentes em produção.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Práticas ITIL essenciais num ambiente crítico',
      origin: 'oficial',
      body: 'Conjunto mínimo articulado para manter sistemas periciais e operacionais disponíveis e auditáveis.',
      bulletPoints: [
        'Gestão de Incidentes (priorização por Impacto × Urgência).',
        'Gestão de Pedidos de Serviço (catálogo padronizado: acessos, novos equipamentos).',
        'Gestão de Problemas (RCA: ex. 5 Porquês, diagrama de Ishikawa).',
        'Controlo de Mudanças (avaliar risco, plano de testes e plano de rollback antes de alterar produção).',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Registo e triagem no Service Desk',
      detail: 'O utilizador reporta lentidão num sistema interno; o Service Desk regista o ticket, classifica prioridade (Impacto × Urgência) e aplica o SLA correspondente.',
    },
    {
      step: 2,
      title: 'Contenção rápida (Gestão de Incidentes)',
      detail: 'A equipa de suporte identifica que o pool de ligações à BD esgotou e aplica um workaround (ex.: reinício controlado do nó afetado) para restaurar o serviço dentro do SLA.',
    },
    {
      step: 3,
      title: 'Investigação de causa raiz (Gestão de Problemas)',
      detail: 'Como o incidente se repetiu três vezes no mês, abre-se um registo de Problema. A RCA revela fuga de ligações (connection leak) numa versão recente do serviço.',
    },
    {
      step: 4,
      title: 'Erro conhecido (KEDB) e correção definitiva',
      detail: 'Regista-se o problema e o workaround na KEDB para acelerar futuras triagens; submete-se uma Change aprovada com a correção do código e plano de rollback.',
    },
  ],
  protocolsAndStandards: [
    { name: 'Scrum Guide (2020)', scope: 'Estrutura ágil iterativa', relevance: 'Referência oficial para papéis, eventos e artefactos Scrum.' },
    { name: 'ITIL 4 Framework', scope: 'Gestão de Serviços de TI (ITSM)', relevance: 'Sistema de valor de serviço, Service Desk, SLA, Incidentes e Problemas.' },
    { name: 'ISO/IEC 20000-1', scope: 'Sistema de gestão de serviços de TI', relevance: 'Norma internacional certificável alinhada com boas práticas ITSM.' },
    { name: 'PMI PMBOK / PRINCE2', scope: 'Gestão estruturada de projetos', relevance: 'Referências internacionais para governação, riscos e controlo de âmbito.' },
  ],
  technicalExamples: [
    {
      title: 'Matriz típica de priorização de incidentes (Impacto × Urgência)',
      language: 'text',
      origin: 'oficial',
      code: `Impacto \\ Urgência | Alta (imediata)     | Média              | Baixa
-------------------+---------------------+--------------------+------------------
Alto (organização) | P1 - Crítica (15m)  | P2 - Alta (1h)     | P3 - Média (4h)
Médio (equipa)     | P2 - Alta (1h)      | P3 - Média (4h)    | P4 - Baixa (1 dia)
Baixo (individual) | P3 - Média (4h)     | P4 - Baixa (1 dia) | P4 - Baixa (2 dias)

Nota: Tempos entre parênteses são exemplos ilustrativos de SLA de primeira resposta.`,
      explanation: 'Demonstra como a priorização objetiva evita que pedidos menos urgentes ocupem recursos necessários para falhas críticas de serviço.',
    },
    {
      title: 'Registo estruturado de Erro Conhecido (KEDB) em YAML',
      language: 'yaml',
      origin: 'complementar',
      code: `id_erro_conhecido: KE-2026-014
titulo: "Esgotamento de ligações JDBC no serviço de exportação"
sintoma: "Erro HTTP 503 após 2h de carga contínua"
causa_raiz: "Cursor não fechado no ramo de exceção do módulo ExportWorker"
workaround: "Reciclar instância afetada e monitorizar uso do pool (<80%)"
mudanca_associada: CHG-2026-089
estado: "A aguardar janela de manutenção"`,
      explanation: 'Permite ao Service Desk aplicar rapidamente uma resposta documentada enquanto a correção definitiva atravessa testes e aprovação de mudança.',
    },
  ],
  practicalCases: [
    {
      title: 'Incidentes recorrentes após atualização de serviço crítico',
      context: 'Após uma atualização em produção, o serviço de consulta falha todas as manhãs às 09:00. O suporte reinicia o servidor e fecha os tickets como «resolvidos».',
      analysisSteps: [
        'Reconhecer que reiniciar o servidor apenas resolve temporariamente o incidente (workaround), não elimina a causa.',
        'Abrir um registo de Problema associado aos vários incidentes para conduzir análise de causa raiz (RCA).',
        'Documentar na KEDB e submeter correção definitiva através de Change Enablement com plano de rollback validado.',
      ],
      outcome: 'A equipa deixou de gastar horas semanais em reinícios manuais e eliminou a indisponibilidade recorrente.',
      legalSecurityNote: 'Em ambientes que gerem dados sensíveis ou prova digital, qualquer mudança ou workaround deve ser registado com timestamp, autor e impacto na disponibilidade/integridade.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a5m3-inc-prob',
      title: 'Articulação Incident Management ↔ Problem Management ↔ Change',
      caption: 'O incidente foca-se no restauro rápido; o problema elimina a causa raiz via mudança controlada.',
      layout: 'flow',
      nodes: [
        { id: 'sd', label: 'Service Desk', sublabel: 'SPOC · Triagem · SLA', tone: 'default' },
        { id: 'inc', label: 'Incidente', sublabel: 'Workaround · Restauro rápido', tone: 'warning' },
        { id: 'prob', label: 'Problema', sublabel: 'RCA · KEDB (Erro conhecido)', tone: 'accent' },
        { id: 'chg', label: 'Mudança (RFC)', sublabel: 'Teste + Aprovação + Rollback', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre gestão preditiva, ágil e híbrida',
      headers: ['Dimensão', 'Preditiva', 'Ágil (Scrum/Kanban)', 'Híbrida'],
      rows: [
        ['Requisitos', 'Estáveis e detalhados à partida', 'Evolutivos / descoberta contínua', 'Marcos fixos + entregas flexíveis'],
        ['Entrega', 'Grande entrega no final', 'Incrementos frequentes e curtos', 'Fases estruturadas com sprints internos'],
        ['Gestão de mudanças', 'Controlo formal (Change Board)', 'Repriorização no backlog', 'Contratual no macro; ágil no micro'],
      ],
    },
    {
      title: 'Incidente vs. Problema (ITIL 4)',
      headers: ['Aspeto', 'Gestão de Incidentes', 'Gestão de Problemas'],
      rows: [
        ['Definição', 'Interrupção/degradação não planeada do serviço', 'Causa subjacente de um ou mais incidentes'],
        ['Objetivo', 'Restaurar serviço o mais depressa possível', 'Eliminar causa raiz e prevenir recorrência'],
        ['Solução típica', 'Workaround ou restauro imediato', 'Solução definitiva via Change + registo KEDB'],
        ['Orientação temporal', 'Reativa e focada em SLA de restauro', 'Analítica, investigativa e também proativa'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Ponto único de contacto', en: 'Single Point of Contact (SPOC)', definition: 'Papel do Service Desk ao centralizar comunicação e registo entre utilizadores e TI.' },
    { pt: 'Acordo de nível de serviço', en: 'Service Level Agreement (SLA)', definition: 'Compromisso documentado sobre desempenho e tempos de resposta/resolução de um serviço.' },
    { pt: 'Análise de causa raiz', en: 'Root Cause Analysis (RCA)', definition: 'Investigação estruturada para identificar o fator fundamental que originou uma falha.' },
    { pt: 'Base de dados de erros conhecidos', en: 'Known Error Database (KEDB)', definition: 'Repositório de problemas com causa identificada e soluções alternativas (workarounds) documentadas.' },
    { pt: 'Trabalho em curso', en: 'Work In Progress (WIP)', definition: 'Número de tarefas simultaneamente em execução num quadro Kanban.' },
  ],
  commonErrors: [
    {
      misconception: 'Considerar que resolver um incidente fechando o ticket após reinício equivale a gerir o problema.',
      correction: 'O reinício é um workaround de Gestão de Incidentes. Enquanto a causa raiz não for investigada e corrigida via Gestão de Problemas e Change, a falha tende a repetir-se.',
      examTip: 'Palavras-chave: Incidente → restauro rápido/workaround; Problema → causa raiz/RCA/KEDB.',
    },
    {
      misconception: 'Usar Kanban sem limites WIP.',
      correction: 'Sem limites WIP, um quadro Kanban torna-se apenas uma lista de tarefas visual e não otimiza o fluxo nem reduz alternância de contexto.',
      examTip: 'No Kanban, limitar o WIP é essencial para melhorar o Cycle Time.',
    },
  ],
  summary: [
    'Projetos estáveis adequam-se a gestão preditiva; ambientes incertos beneficiam de Scrum ou Kanban; contextos públicos combinam frequentemente modelos híbridos.',
    'O Scrum estrutura entregas em Sprints timeboxed; o Kanban otimiza o fluxo contínuo através de limites WIP.',
    'Em ITIL 4, o Service Desk atua como SPOC guiado por SLAs; Incident Management restaura rapidamente o serviço enquanto Problem Management conduz RCA e alimenta a KEDB.',
  ],
  consolidationQuestions: [
    {
      id: 'a5m3-q1',
      kind: 'tecnica',
      question: 'Explique a diferença entre SLA, OLA e UC num ambiente de serviços de TI.',
      expectedPoints: [
        'SLA: acordo entre fornecedor de TI e cliente sobre níveis de serviço.',
        'OLA: acordo operacional interno entre equipas da própria organização.',
        'UC: contrato com fornecedores externos que suportam o serviço.',
      ],
    },
    {
      id: 'a5m3-q2',
      kind: 'desenvolvimento',
      question: 'Num serviço de apoio à investigação que sofre falhas intermitentes todas as semanas, explique como articular Gestão de Incidentes, Gestão de Problemas, KEDB e Controlo de Mudanças.',
      expectedPoints: [
        'Registo e restauro rápido via workaround pela Gestão de Incidentes cumprindo SLA.',
        'Abertura de Problema para realizar RCA e documentar erro conhecido + workaround na KEDB.',
        'Implementação da correção definitiva via mudança controlada (testes e plano de rollback).',
      ],
    },
  ],
  references: [
    {
      title: 'The Scrum Guide (2020)',
      source: 'Ken Schwaber & Jeff Sutherland',
      category: 'documentacao_oficial',
      detail: 'Definição oficial de Scrum (responsabilidades, eventos e artefactos).',
    },
    {
      title: 'ITIL Foundation — ITIL 4 Edition',
      source: 'AXELOS / PeopleCert',
      category: 'livro_referencia',
      detail: 'Referência oficial sobre gestão de serviços de TI, incidentes, problemas e SLA.',
    },
    {
      title: 'ISO/IEC 20000-1 — Service management system requirements',
      source: 'ISO/IEC',
      category: 'norma',
      detail: 'Norma internacional para sistemas de gestão de serviços de TI.',
    },
  ],
};
