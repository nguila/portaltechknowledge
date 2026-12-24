import { EvaluationParametersData } from '../../types/knowledge';

export const EVALUATION_PARAMETERS: EvaluationParametersData = {
  title: 'Parâmetros de Avaliação Psicológica & Comportamental (a–f)',
  subtitle:
    'Guia estruturado dos seis eixos de avaliação — compreensão verbal e quantitativa, resolução de problemas com informação incompleta, atributos pessoais e operacionais, personalidade e bem-estar emocional, motivação/stress e ética da responsabilidade.',
  introduction: [
    'Em procedimentos de avaliação psicológica e comportamental — particularmente na Administração Pública, funções técnicas exigentes, segurança, proteção civil ou recrutamento especializado — o perfil do candidato não é avaliado apenas por conhecimento técnico ou experiência curricular. A avaliação integra capacidades cognitivas, estilo de trabalho, equilíbrio emocional, funcionamento relacional, adaptabilidade e maturidade ética.',
    'Os parâmetros a) a f) formam um mapa complementar: os pontos a) e b) medem como a pessoa interpreta evidências e resolve problemas inéditos; os pontos c), d) e e) observam consistência pessoal, saúde emocional, suporte social, motivação e resposta à pressão; e o ponto f) avalia o critério moral e o sentido de responsabilidade pelas consequências das próprias decisões.',
    'Este capítulo explica de forma clara, rigorosa e respeitosa o significado de cada parâmetro, que comportamentos e métodos de avaliação lhe estão associados, como preparar-se de forma autêntica (sem tentar "decorar respostas") e como interpretar indicadores emocionais com rigor ético e proteção de dados.',
  ],
  ethicalNotice: {
    title: 'Nota de Confidencialidade, Rigor Ético e Saúde Mental',
    paragraphs: [
      'A referência a indicadores como ansiedade, depressão ou comportamentos de risco na alínea d) não constitui um julgamento moral nem substitui uma avaliação médica ou psicoterapêutica clínica. Em contexto de recrutamento, trata-se de rastreio confidencial conduzido por psicólogos devidamente habilitados, focado na adequação funcional e na segurança do próprio candidato e de terceiros.',
      'Todos os resultados psicológicos constituem dados pessoais sensíveis protegidos pelo RGPD e pelo sigilo profissional: apenas conclusões de aptidão/adequação (e nunca relatórios clínicos brutos) devem ser partilhadas com o júri. Qualquer pessoa que experiencie sofrimento psicológico persistente deve procurar apoio junto de um profissional de saúde qualificado.',
    ],
  },
  parameters: [
    {
      id: 'param-a',
      letter: 'a',
      title: 'Compreensão de Relatórios, Documentos Escritos, Tabelas e Gráficos',
      domainLabel: 'Aptidão Verbal & Numérica · Literacia de Dados',
      summary:
        'Compreender e avaliar relatórios e documentos escritos, bem como compreender e analisar corretamente dados apresentados em tabelas e gráficos.',
      whatIsEvaluated: [
        'Capacidade de extrair ideias principais, pressupostos implícitos, conclusões e contradições em textos técnicos, normativos ou administrativos extensos.',
        'Distinção rigorosa entre factos comprovados, inferências lógicas, opiniões e informação irrelevante.',
        'Leitura correta de escalas, unidades de medida, percentagens, variações absolutas vs. relativas, médias vs. medianas e tendências temporais em tabelas e gráficos.',
        'Deteção de erros de interpretação comuns: correlação confundida com causalidade, eixos truncados que exageram pequenas diferenças, amostras enviesadas ou somas que não batem certo.',
      ],
      assessmentMethods: [
        'Provas de compreensão verbal e interpretação de texto (Verdadeiro / Falso / Não é possível concluir).',
        'Testes de raciocínio numérico e análise de quadros/gráficos com tempo limitado.',
        'Estudo de caso escrito ou exercício *in-basket* exigindo síntese executiva fundamentada em documentos.',
      ],
      traits: [
        {
          name: 'Avaliação Crítica de Relatórios',
          definition: 'Identificar se as conclusões de um documento decorrem efetivamente dos dados e argumentos apresentados.',
          observableIndicator: 'Aponta premissas não verificadas, contradições entre texto e anexos ou lacunas de fundamentação.',
        },
        {
          name: 'Interpretação de Tabelas',
          definition: 'Cruzar linhas, colunas, totais, filtros e notas de rodapé sem omitir exceções.',
          observableIndicator: 'Confirma base de cálculo (%), período de referência e unidade antes de tirar conclusões.',
        },
        {
          name: 'Leitura de Gráficos',
          definition: 'Avaliar tendências, picos, sazonalidade, outliers e eventuais distorções visuais.',
          observableIndicator: 'Verifica origem do eixo vertical, escala (linear vs. logarítmica) e legenda antes de comparar séries.',
        },
      ],
      preparationStrategies: [
        'Leia sempre primeiro o título, o período, as unidades e as notas de rodapé de uma tabela ou gráfico antes de ler os valores.',
        'Em questões de interpretação verbal, responda apenas com base no que está escrito — evite completar lacunas com suposições externas.',
        'Treine o cálculo mental rápido de variações percentuais: (Valor Final − Valor Inicial) ÷ Valor Inicial × 100.',
        'Ao redigir uma síntese, separe claramente: (1) facto/dado observado, (2) implicação operacional e (3) recomendação.',
      ],
    },
    {
      id: 'param-b',
      letter: 'b',
      title: 'Informação Incompleta & Resolução de Problemas Novos a Partir de Premissas',
      domainLabel: 'Raciocínio Fluido · Pensamento Estruturado',
      summary:
        'Compreender informações incompletas e resolver problemas novos, identificando soluções lógicas a partir das premissas iniciais disponíveis.',
      whatIsEvaluated: [
        'Capacidade de lidar com ambiguidade e falta de dados sem paralisar nem saltar imediatamente para conclusões precipitadas.',
        'Decomposição de problemas desconhecidos em partes menores, explicitando o que é conhecido, o que é desconhecido e que hipóteses precisam de validação.',
        'Pensamento dedutivo e indutivo: construir caminhos de solução coerentes com as premissas e restrições dadas (tempo, orçamento, legalidade, segurança).',
        'Capacidade de reavaliar e ajustar a solução quando surgem novas evidências.',
      ],
      assessmentMethods: [
        'Provas de raciocínio lógico-abstrato (matrizes, sequências, silogismos e relações causais).',
        'Simulações situacionais com informação parcial (*problem-solving* aberto) e entrevista comportamental.',
        'Dinâmicas de decisão em cenário inédito com atualização progressiva de factos.',
      ],
      traits: [
        {
          name: 'Identificação de Premissas e Lacunas',
          definition: 'Separar rigorosamente dados confirmados de incógnitas críticas antes de propor ação.',
          observableIndicator: 'Formula perguntas objetivas que eliminam rapidamente a maior incerteza.',
        },
        {
          name: 'Geração de Hipóteses e Alternativas',
          definition: 'Imaginar mais do que um caminho viável para um problema nunca antes enfrentado.',
          observableIndicator: 'Compara prós, contras, riscos e reversibilidade de cada hipótese.',
        },
        {
          name: 'Decisão Proporcional sob Incerteza',
          definition: 'Escolher uma medida segura e reversível enquanto reúne dados em falta.',
          observableIndicator: 'Evita decisões irreversíveis sem evidência, mas também evita inação prolongada.',
        },
      ],
      preparationStrategies: [
        'Aplique um roteiro em 4 passos perante qualquer problema novo: Premissas → O que falta saber → Opções viáveis → Solução recomendada + plano de verificação.',
        'Explicite sempre as suas hipóteses ("assumindo que X se mantém válido, então...") — mostra rigor lógico mesmo quando os dados são parciais.',
        'Pratique exercícios de lógica formal e análise de incidentes reais onde as primeiras informações são contraditórias ou fragmentadas.',
      ],
    },
    {
      id: 'param-c',
      letter: 'c',
      title: 'Atributos Pessoais, Cognitivos, Operacionais & de Estabilidade Emocional',
      domainLabel: 'Estilo de Trabalho · Execução & Decisão',
      summary:
        'Conjunto de dezasseis atributos determinantes para eficácia, rigor, autonomia e serenidade no exercício profissional.',
      whatIsEvaluated: [
        'A alínea c) cruza quatro famílias complementares: **(1) Influência e caráter** (persuasão, humanidade, otimismo, confiança, autoconfiança); **(2) Cognição e evolução** (análise crítica, capacidade de observação, inovação, adaptabilidade); **(3) Estrutura e entrega** (organização, independência, planificação, tomada de decisão, cumprimento de regras e tarefas); e **(4) Regulação interna** (gestão e equilíbrio emocional, consistência).',
        'A avaliação procura equilíbrio — não extremos: independência sem isolamento; persuasão sem manipulação; cumprimento de regras sem rigidez cega; otimismo realista ancorado em factos.',
      ],
      assessmentMethods: [
        'Inventários psicométricos de personalidade e estilo de trabalho (validados estatisticamente).',
        'Entrevista psicológica estruturada / semiestruturada com exploração de episódios reais.',
        'Provas de grupo (*assessment center*), exercícios de priorização e referências de desempenho.',
      ],
      traits: [
        {
          name: 'Persuasão',
          definition: 'Capacidade de apresentar argumentos fundamentados para gerar adesão sem imposição.',
          observableIndicator: 'Adapta a linguagem ao interlocutor e responde a objeções com factos.',
        },
        {
          name: 'Organização',
          definition: 'Estruturação metódica de informação, tempo, ficheiros e prioridades.',
          observableIndicator: 'Mantém registos localizáveis e cumpre prazos sem recorrer a urgências constantes.',
        },
        {
          name: 'Independência',
          definition: 'Autonomia responsável para executar tarefas e pesquisar soluções sem microgestão.',
          observableIndicator: 'Avança com iniciativa dentro da sua alçada e escala decisões críticas no momento certo.',
        },
        {
          name: 'Autoconfiança',
          definition: 'Segurança realista nas próprias capacidades, aceitando também limites e aprendizagem.',
          observableIndicator: 'Defende pareceres técnicos sob escrutínio sem postura defensiva nem arrogância.',
        },
        {
          name: 'Humanidade',
          definition: 'Respeito genuíno pela dignidade, circunstâncias e necessidades das outras pessoas.',
          observableIndicator: 'Trata cidadãos e colegas com cortesia, escuta e justiça mesmo em situações tensas.',
        },
        {
          name: 'Análise Crítica',
          definition: 'Avaliação objetiva de argumentos, causas e consequências antes de aceitar conclusões.',
          observableIndicator: 'Questiona pressupostos frágeis e verifica fontes antes de decidir.',
        },
        {
          name: 'Capacidade de Observação',
          definition: 'Atenção ativa a detalhes, desvios subtis, sinais não verbais e padrões no terreno.',
          observableIndicator: 'Deteta incoerências ou riscos precoces que passariam despercebidos numa leitura rápida.',
        },
        {
          name: 'Inovação',
          definition: 'Procura de abordagens criativas e melhorias práticas com utilidade concreta.',
          observableIndicator: 'Propõe simplificações testáveis que poupam tempo, reduzem erros ou melhoram o serviço.',
        },
        {
          name: 'Adaptabilidade',
          definition: 'Ajuste ágil de prioridades, métodos e ferramentas face a alterações de contexto.',
          observableIndicator: 'Mantém eficácia e abertura quando mudam requisitos, equipas ou sistemas.',
        },
        {
          name: 'Planificação',
          definition: 'Antecipação de etapas, dependências, recursos, prazos e planos de contingência.',
          observableIndicator: 'Divide objetivos grandes em marcos verificáveis antes de iniciar execução.',
        },
        {
          name: 'Tomada de Decisão',
          definition: 'Seleção oportuna da alternativa mais adequada ponderando evidência, risco e impacto.',
          observableIndicator: 'Assume escolhas em tempo útil e fundamenta claramente os critérios usados.',
        },
        {
          name: 'Cumprimento de Regras e Tarefas',
          definition: 'Fiabilidade na execução completa de procedimentos, normas legais e compromissos.',
          observableIndicator: 'Segue protocolos de qualidade e segurança mesmo sem supervisão direta.',
        },
        {
          name: 'Gestão e Equilíbrio Emocional',
          definition: 'Regulação equilibrada de emoções como irritação, pressa ou tensão sob exigência.',
          observableIndicator: 'Preserva tom calmo, clareza mental e julgamento ponderado em picos de pressão.',
        },
        {
          name: 'Consistência',
          definition: 'Estabilidade e previsibilidade positiva entre o que se diz, decide e executa ao longo do tempo.',
          observableIndicator: 'Mantém padrões elevados tanto em tarefas visíveis como no trabalho rotineiro.',
        },
        {
          name: 'Otimismo',
          definition: 'Disposição construtiva e realista orientada para soluções perante dificuldades.',
          observableIndicator: 'Foca-se no que pode ser melhorado sem ignorar riscos ou limitações reais.',
        },
        {
          name: 'Confiança',
          definition: 'Capacidade de confiar de forma criteriosa nos outros e inspirar credibilidade nas relações.',
          observableIndicator: 'Cumpre a palavra dada, partilha informação transparente e delega com respeito.',
        },
      ],
      preparationStrategies: [
        'Escolha antecipadamente exemplos reais (em formato STAR) que demonstrem estes atributos em equilíbrio — especialmente situações onde geriu pressão, cumpriu regras exigentes e propôs melhorias.',
        'Nos questionários, responda de forma coerente e honesta: escalas de consistência interna detetam facilmente tentativas de "forçar" um perfil artificialmente perfeito.',
        'Demonstre autoconhecimento: reconhecer uma área em desenvolvimento e as medidas concretas que adota para a melhorar reforça confiança, consistência e equilíbrio emocional.',
      ],
    },
    {
      id: 'param-d',
      letter: 'd',
      title: 'Personalidade, Saúde Emocional, Suporte Social & Perfil Interpessoal',
      domainLabel: 'Saúde Mental · Risco & Relações Sociais',
      summary:
        'Traços de personalidade, ansiedade, depressão, comportamentos de risco, suporte social, relacionamento interpessoal, altruísmo, empatia, sociabilidade e responsabilidade social, assertividade, flexibilidade e tolerância à frustração.',
      whatIsEvaluated: [
        'Compreender o funcionamento global da pessoa: traços estáveis de personalidade (ex.: estabilidade emocional, conscienciosidade, amabilidade, abertura e extroversão), eventual presença de sintomatologia que mereça atenção (ansiedade, depressão) e tendência para comportamentos de risco ou impulsividade.',
        'Avaliar fatores protetores fundamentais: qualidade da rede de suporte social (família, amigos, pares), relacionamento interpessoal saudável, empatia, altruísmo, sociabilidade e sentido de responsabilidade social.',
        'Medir competências relacionais decisivas em equipa e atendimento público: assertividade (defender limites com respeito), flexibilidade (ceder em pormenores preservando princípios) e tolerância à frustração (não desistir nem reagir agressivamente perante obstáculos, críticas ou atrasos).',
      ],
      assessmentMethods: [
        'Questionários psicométricos clínicos/de personalidade validados e aplicados exclusivamente por psicólogos.',
        'Entrevista clínica/comportamental de avaliação psicológica em regime confidencial.',
        'Análise integrada entre indicadores de risco e fatores protetores (rede de apoio e estratégias de regulação).',
      ],
      traits: [
        {
          name: 'Traços de Personalidade',
          definition: 'Padrões relativamente estáveis de pensar, sentir e agir em diferentes contextos.',
          observableIndicator: 'Coerência entre narrativa pessoal, preferências de trabalho e comportamentos descritos.',
        },
        {
          name: 'Ansiedade',
          definition: 'Resposta emocional e fisiológica de alerta/apreensão; em níveis funcionais mobiliza preparação, mas em excesso prejudica decisão e bem-estar.',
          observableIndicator: 'Capacidade de reconhecer sinais de sobrecarga e aplicar estratégias eficazes de regulação.',
        },
        {
          name: 'Depressão',
          definition: 'Indicadores persistentes de humor abatido, perda de energia, desesperança ou diminuição do interesse.',
          observableIndicator: 'Rastreio confidencial orientado à proteção e adequação funcional — nunca usado para estigmatizar.',
        },
        {
          name: 'Comportamentos de Risco',
          definition: 'Propensão para impulsividade, desrespeito deliberado por normas de segurança ou decisões imprudentes.',
          observableIndicator: 'Avaliação ponderada de consequências e autocontrolo perante pressão de pares ou adrenalina.',
        },
        {
          name: 'Suporte Social',
          definition: 'Existência e mobilização saudável de uma rede de apoio emocional e prática.',
          observableIndicator: 'Reconhece que pedir ajuda em momentos exigentes é sinal de maturidade e prevenção.',
        },
        {
          name: 'Relacionamento Interpessoal',
          definition: 'Qualidade, respeito e estabilidade nos vínculos construídos com colegas, chefias e comunidade.',
          observableIndicator: 'Comunica com urbanidade, escuta perspetivas distintas e mantém colaboração duradoura.',
        },
        {
          name: 'Altruísmo',
          definition: 'Disponibilidade autêntica para ajudar terceiros e contribuir para o bem comum sem interesse imediato.',
          observableIndicator: 'Apoia colegas sobrecarregados e envolve-se em ações de solidariedade ou serviço comunitário.',
        },
        {
          name: 'Empatia',
          definition: 'Compreensão do estado emocional e da perspetiva do outro mantendo equilíbrio profissional.',
          observableIndicator: 'Valida preocupações alheias sem se fundir emocionalmente nem perder objetividade.',
        },
        {
          name: 'Sociabilidade e Responsabilidade Social',
          definition: 'Facilidade de interação construtiva aliada à consciência do impacto coletivo dos próprios atos.',
          observableIndicator: 'Integra grupos diversos e atua com respeito pelo bem público, ambiente e direitos alheios.',
        },
        {
          name: 'Assertividade',
          definition: 'Expressão clara, direta e respeitosa de opiniões, necessidades e limites — entre a passividade e a agressividade.',
          observableIndicator: 'Sabe dizer "não" de forma fundamentada, propor alternativas e receber críticas sem hostilidade.',
        },
        {
          name: 'Flexibilidade',
          definition: 'Capacidade de ajustar pontos de vista e rotinas quando novas circunstâncias ou argumentos o justificam.',
          observableIndicator: 'Aceita compromissos construtivos sem rigidez excessiva nem abandono de princípios éticos.',
        },
        {
          name: 'Tolerância à Frustração',
          definition: 'Capacidade de absorver contratempos, atrasos, recusas ou falhas mantendo calma e perseverança.',
          observableIndicator: 'Analisa o erro com serenidade, recupera o foco e tenta abordagem alternativa.',
        },
      ],
      preparationStrategies: [
        'Responda sempre com sinceridade e naturalidade — todos os profissionais têm momentos de tensão; o que distingue maturidade é a forma como os reconhece e gere.',
        'Tenha presentes exemplos reais onde foi assertivo (sem agressividade), pediu apoio de forma construtiva ou lidou com uma frustração sem perder o equilíbrio.',
        'Cuide previamente da rotina básica (sono, alimentação, descanso) antes das provas psicológicas: fadiga aguda distorce concentração, ansiedade situacional e tempo de reação.',
      ],
      cautionNote:
        'Rastreio ≠ Diagnóstico: apenas um médico ou psicólogo clínico em consulta própria pode formular diagnóstico de ansiedade ou depressão. Em contexto de seleção, a avaliação observa estabilidade funcional atual e fatores protetores sob sigilo profissional.',
    },
    {
      id: 'param-e',
      letter: 'e',
      title: 'Motivação, Gestão do Stress & Adaptabilidade às Circunstâncias de Vida',
      domainLabel: 'Resiliência · Energia & Ciclo de Vida',
      summary:
        'Motivação (intrínseca e profissional), gestão eficaz do stress e capacidade de adaptação às diferentes circunstâncias e transições de vida.',
      whatIsEvaluated: [
        'Clareza e autenticidade da motivação para a função e para o serviço público/organização: propósito intrínseco, alinhamento de valores, expectativas realistas e persistência de médio/longo prazo.',
        'Mecanismos de gestão do stress (*coping*): reconhecimento precoce de sinais de desgaste (burnout), priorização sob pressão, recuperação saudável e foco em variáveis controláveis.',
        'Adaptabilidade biográfica às circunstâncias de vida: forma construtiva como a pessoa enfrentou mudanças importantes (mudanças profissionais, reorganizações, desafios familiares ou pessoais) extraindo aprendizagem e mantendo estabilidade.',
      ],
      assessmentMethods: [
        'Entrevista psicológica explorando trajetória de vida, motivações reais e episódios de elevada exigência.',
        'Escalas de coping, resiliência, motivação profissional e tolerância à pressão.',
        'Questões sobre objetivos a 2–5 anos e expectativas concretas face às exigências reais da função.',
      ],
      traits: [
        {
          name: 'Motivação Realista e Sustentável',
          definition: 'Interesse genuíno pelo conteúdo da função, pelo impacto útil e pelo crescimento contínuo.',
          observableIndicator: 'Articula razões concretas para se candidatar além da estabilidade ou remuneração imediata.',
        },
        {
          name: 'Gestão do Stress (Coping Ativo)',
          definition: 'Resposta estruturada à pressão combinando organização do problema e autocuidado regular.',
          observableIndicator: 'Prioriza tarefas, comunica riscos atempadamente e mantém hábitos de recuperação (exercício, descanso, fronteiras).',
        },
        {
          name: 'Adaptabilidade às Circunstâncias de Vida',
          definition: 'Capacidade de integrar imprevistos, perdas ou transições mantendo sentido de direção e dignidade.',
          observableIndicator: 'Relata mudanças relevantes com equilíbrio emocional, extraindo lições práticas aplicáveis.',
        },
      ],
      preparationStrategies: [
        'Reflita com honestidade sobre três perguntas: (1) O que me motiva realmente nesta missão? (2) Como deteto e travo o stress antes de acumular? (3) Que transição exigente superei e o que aprendi com ela?',
        'Descreva estratégias reais e sustentáveis de gestão de stress (ex.: planeamento diário, pausas, desporto, apoio social, pedir priorização à chefia) em vez de afirmar "nunca sinto stress".',
      ],
    },
    {
      id: 'param-f',
      letter: 'f',
      title: 'Desenvolvimento Moral Orientado para a Ética da Responsabilidade',
      domainLabel: 'Integridade · Ética Pública & Consequências',
      summary:
        'Desenvolvimento moral orientado para a ética da responsabilidade: decidir com base em princípios, legalidade e assunção consciente das consequências reais sobre terceiros e o bem comum.',
      whatIsEvaluated: [
        'Baseado na distinção clássica de **Max Weber** entre *ética da convicção* (agir apenas segundo uma crença absoluta ignorando consequências) e **ética da responsabilidade** (ponderar previsivelmente os efeitos reais das decisões sobre cidadãos, colegas, instituição e futuro, assumindo contas por eles).',
        'Articula-se com o **desenvolvimento moral pós-convencional** (Lawrence Kohlberg): passar do simples medo da punição ou conformidade cega ao grupo para a adesão refletida a princípios de justiça, dignidade humana, legalidade democrática e interesse público.',
        'Avalia honestidade, imparcialidade, recusa de favorecimentos ou atalhos ilegítimos, respeito pelo sigilo, coragem moral para reportar irregularidades pelos canais adequados e prestação de contas (*accountability*) em vez de culpar terceiros.',
      ],
      assessmentMethods: [
        'Dilemas éticos estruturados na entrevista (conflito entre urgência/pressão superior e legalidade/segurança).',
        'Análise de episódios passados envolvendo erro próprio, conflito de interesses ou defesa do interesse público.',
        'Questionários de integridade, valores profissionais e tomada de decisão ética.',
      ],
      traits: [
        {
          name: 'Ponderação de Consequências Reais',
          definition: 'Antecipar impactos diretos e indiretos de uma decisão sobre pessoas, segurança e confiança pública.',
          observableIndicator: 'Não decide apenas pelo caminho mais rápido ou confortável; analisa quem pode ser prejudicado.',
        },
        {
          name: 'Prestação de Contas (Accountability)',
          definition: 'Assumir abertamente decisões e erros próprios, corrigindo o impacto e prevenindo repetição.',
          observableIndicator: 'Assume falhas sem transferir culpas e propõe medidas concretas de reparação.',
        },
        {
          name: 'Integridade & Imparcialidade',
          definition: 'Resistir a pressões indevidas, conflitos de interesses e favorecimentos pessoais.',
          observableIndicator: 'Aplica critérios iguais a todos, protege dados confidenciais e utiliza canais formais de reporte.',
        },
      ],
      preparationStrategies: [
        'Perante um dilema ético, estruture a resposta em 4 passos: (1) Identificar os valores e normas em conflito; (2) Avaliar as consequências previsíveis para cada parte afetada; (3) Escolher a solução legal, proporcional e transparente; (4) Registar, comunicar e assumir responsabilidade pela decisão.',
        'Prepare um exemplo real onde escolheu o caminho correto mesmo sendo mais trabalhoso — ou onde reconheceu um erro próprio e tomou iniciativa para o corrigir.',
      ],
    },
  ],
  comparisonTable: {
    title: 'Quadro-Síntese dos Parâmetros de Avaliação (a–f)',
    headers: ['Alínea', 'Foco Principal', 'Métodos Frequentes', 'Evidência-Chave Esperada'],
    rows: [
      ['a)', 'Relatórios, documentos escritos, tabelas e gráficos', 'Testes verbais/numéricos e estudo de caso', 'Interpretação rigorosa sem inferências falsas nem erros de escala'],
      ['b)', 'Informação incompleta e problemas novos', 'Provas lógicas e simulações abertas', 'Explicitar premissas, lacunas e soluções proporcionais/reversíveis'],
      ['c)', '16 atributos operacionais, cognitivos e emocionais', 'Inventários, entrevista e dinâmicas', 'Equilíbrio prático entre autonomia, rigor, inovação e calma'],
      ['d)', 'Personalidade, bem-estar, suporte social e relações', 'Psicometria validada e entrevista confidencial', 'Assertividade, empatia, tolerância à frustração e fatores protetores'],
      ['e)', 'Motivação, gestão do stress e transições de vida', 'Entrevista biográfica e escalas de coping', 'Propósito autêntico, autocuidado realista e aprendizagem com mudanças'],
      ['f)', 'Desenvolvimento moral / ética da responsabilidade', 'Dilemas éticos e episódios de integridade', 'Ponderar consequências, respeitar a lei e assumir contas (accountability)'],
    ],
  },
  practicalExercises: [
    {
      parameterLetter: 'a',
      title: 'Exercício a) — Verificar um Relatório com Tabela Enganadora',
      scenario:
        'Um relatório interno afirma: «Os pedidos urgentes caíram 50% no 2.º trimestre, logo o problema está resolvido». Porém, a tabela anexa mostra que o volume passou de 20 para 10 pedidos num mês de férias com apenas metade das unidades a reportar dados.',
      question: 'Que avaliação crítica deve fazer deste documento?',
      structuredApproach: [
        'Confirmar o facto aritmético: entre os dados recebidos, houve queda de 50% (20 → 10).',
        'Assinalar a falha de comparabilidade: amostra incompleta (apenas 50% das unidades reportaram) e efeito sazonal (férias).',
        'Concluir com rigor: não é possível afirmar que o problema está resolvido; deve solicitar-se o reporte das unidades em falta antes de retirar conclusões de gestão.',
      ],
    },
    {
      parameterLetter: 'b',
      title: 'Exercício b) — Resolver um Problema Novo com Dados Incompletos',
      scenario:
        'Um serviço crítico deixa de responder parcialmente 30 minutos antes de uma entrega obrigatória. Não há ainda logs completos nem confirmação se a causa é rede, base de dados ou uma atualização recente.',
      question: 'Como estrutura uma decisão segura a partir das premissas iniciais?',
      structuredApproach: [
        'Listar o que é conhecido (degradação parcial, prazo curto) e o que falta confirmar (âmbito e causa raiz).',
        'Ativar medida imediata de contenção reversível (comunicar estado aos interessados, verificar última mudança efetuada e acionar plano de contingência manual/backup).',
        'Coletar evidências rápidas em paralelo (logs, saúde de serviços) e ajustar a ação assim que a causa for confirmada.',
      ],
    },
    {
      parameterLetter: 'd',
      title: 'Exercício d) — Assertividade e Tolerância à Frustração em Conflito',
      scenario:
        'Após semanas de trabalho exigente, um colega critica publicamente e de forma áspera um relatório seu, atribuindo-lhe atrasos que não dependeram da sua equipa.',
      question: 'Como responde preservando equilíbrio, empatia e respeito próprio?',
      structuredApproach: [
        'Regular a reação inicial (respirar, manter tom sereno e evitar resposta reativa ou sarcástica).',
        'Responder com assertividade baseada em factos ("Reconheço a urgência do tema; vamos olhar para a cronologia das entregas para perceber onde houve bloqueio e evitar repetição").',
        'Se necessário, propor conversa breve em privado para clarificar expectativas e reforçar cooperação futura.',
      ],
    },
    {
      parameterLetter: 'f',
      title: 'Exercício f) — Dilema de Ética da Responsabilidade',
      scenario:
        'Recebe pressão informal para acelerar e aprovar um processo administrativo sem concluir uma verificação obrigatória de segurança/privacidade, porque "toda a gente está à espera e nunca aconteceu nada".',
      question: 'Como decide segundo a ética da responsabilidade?',
      structuredApproach: [
        'Identificar o conflito: celeridade/agrado imediato vs. legalidade, segurança de terceiros e confiança pública.',
        'Avaliar consequências reais: um incidente ou fuga de dados prejudica gravemente cidadãos e expõe legalmente a entidade.',
        'Agir com responsabilidade e transparência: recusar atalho ilegal com urbanidade, documentar o risco, propor alternativa célere e segura (ex.: revisão prioritária focada nos controlos críticos) e escalar formalmente se a pressão persistir.',
      ],
    },
  ],
  bestPractices: [
    'Autenticidade acima de artificialidade: em avaliação psicológica, coerência entre discurso, valores e episódios reais tem muito mais peso do que respostas "decoradas".',
    'Baseie afirmações sobre competências e traços (c–f) em situações concretas vividas — quem conta o que fez, porquê e qual foi o resultado transmite credibilidade imediata.',
    'Mostre equilíbrio entre firmeza e abertura: reconhecer limites, stress ocasional ou erros passados — acompanhados de aprendizagem e correção — evidencia maturidade emocional e responsabilidade.',
    'Prepare descanso, foco e gestão de tempo antes de provas escritas/cognitivas (a e b): ler com atenção evita a maioria dos erros por precipitação.',
  ],
  pitfallsToAvoid: [
    'Tentar projetar uma imagem irrealista ("nunca erro", "nunca fico ansioso", "gosto sempre de todos"): gera desconfiança e incoerências nas escalas psicométricas.',
    'Extrapolar conclusões em gráficos ou textos (a) sem verificar unidades, períodos e notas de rodapé.',
    'Paralisar ou inventar factos perante informação incompleta (b) em vez de explicitar premissas e propor passos reversíveis.',
    'Confundir ética da responsabilidade (f) com conformidade cega à hierarquia ou com culpar colegas/sistemas pelos resultados.',
  ],
  synthesisPoints: [
    'As alíneas a) e b) avaliam rigor cognitivo: ler evidências corretamente e raciocinar com clareza mesmo perante lacunas de informação.',
    'As alíneas c), d) e e) traçam uma visão integrada e humana da estabilidade operacional, personalidade, saúde emocional, rede relacional, motivação e resiliência ao stress.',
    'A alínea f) coroa o perfil com maturidade ética orientada para o serviço público e para as consequências reais das escolhas.',
  ],
};
