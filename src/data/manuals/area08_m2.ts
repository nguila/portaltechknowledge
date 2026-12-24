import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A8_M2: TechnicalManualModule = {
  id: 'a8-m2',
  code: 'A8-M2',
  areaNumber: 8,
  title: 'Contravigilância Técnica (TSCM)',
  subtitle: 'Inspeção física e ótica, varredura RF/SDR com baseline, NLJD, termografia e TDR',
  status: 'completo',
  estimatedReadingMinutes: 40,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 8 — Segurança Física e Intrusão): princípios de contravigilância técnica (TSCM), inspeção física/ótica, varredura RF/SDR, NLJD, termografia e TDR.',
  relatedPecArea: 8,
  introduction: [
    'A Contravigilância Técnica (TSCM — Technical Surveillance Counter-Measures) reúne métodos sistemáticos de deteção e mitigação de dispositivos de recolha não autorizada de áudio, vídeo ou dados em instalações sensíveis. Um erro frequente de amadores é depender exclusivamente de um «detetor RF de bolso» barato, ignorando dispositivos desligados, passivos, gravadores locais sem emissão rádio ou transmissões camufladas no ruído espetral ambiental.',
    'Uma abordagem profissional combina inspeção física minuciosa, deteção ótica, análise espetral RF/SDR com linha de base (baseline), deteção de junções não lineares (NLJD), termografia infravermelha e refletometria no domínio do tempo (TDR) em cablagem.',
  ],
  learningObjectives: [
    'Estruturar uma metodologia TSCM em camadas (física, ótica, RF, eletrónica passiva, térmica e cablagem).',
    'Explicar a importância da linha de base espetral (RF baseline) e dos limites de varredura RF perante dispositivos store-and-forward ou desligados.',
    'Descrever o princípio físico do NLJD (comparação entre 2.ª e 3.ª harmónicas para distinguir semicondutores de junções metálicas oxidadas).',
    'Identificar aplicações e limitações da termografia infravermelha e da TDR (Time-Domain Reflectometry) na inspeção de condutores.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Princípio da defesa TSCM multicamada',
      origin: 'oficial',
      body: 'Nenhum instrumento isolado deteta todas as ameaças; cada técnica cobre um domínio físico distinto.',
      bulletPoints: [
        'Inspeção física: permanece a técnica mais eficaz para descobrir modificações recentes (pó de perfuração, parafusos marcados, tomadas desalinhadas, fios sobressalentes ou adaptadores USB/tomada estranhos).',
        'Inspeção ótica: deteção de lentes ocultas (pinhole) pela reflexão característica do sensor/ótica (retroreflexão com anel LED coaxial e procura de reflexos prismáticos).',
        'Limitação de dispositivos desligados ou gravadores locais: um microfone com cartão SD que não emite RF é completamente invisível a um analisador de espetro.',
      ],
    },
    {
      heading: 'Varredura RF / SDR e importância do baseline',
      origin: 'oficial',
      body: 'Num ambiente urbano moderno saturado de Wi-Fi, Bluetooth, LTE, 5G e TDT, detetar «um sinal» não significa nada sem comparação com uma referência conhecida.',
      bulletPoints: [
        'Baseline espetral: comparação entre medições na sala alvo e um ambiente de referência externo/conhecido, identificando picos cuja potência é significativamente mais alta dentro do compartimento.',
        'Modos waterfall / persistência: ajudam a detetar transmissões intermitentes (bursts, packetized store-and-forward ou frequency hopping).',
        'Localização de proximidade (near-field vs. far-field): aproximar antena direcional ou sonda adequada com atenuação progressiva confirma se a fonte está realmente na sala.',
      ],
    },
    {
      heading: 'NLJD — Non-Linear Junction Detector',
      origin: 'oficial',
      body: 'O NLJD permite localizar eletrónica escondida **mesmo que esteja completamente desligada ou sem bateria**, explorando o comportamento não linear de junções semicondutoras (PN presentes em díodos e transístores).',
      bulletPoints: [
        'O equipamento emite uma portadora limpa (f₀) e escuta as harmónicas geradas pelo objeto iluminado.',
        'Semicondutor real (silício/eletrónica): gera predominantemente a **2.ª harmónica (2·f₀)** mais forte do que a 3.ª harmónica.',
        'Junção metálica oxidada / ferrugem (MIM — falso positivo típico, ex.: dobradiças, parafusos, molas): gera predominantemente a **3.ª harmónica (3·f₀)** mais forte do que a 2.ª.',
        'Limitação crítica: um NLJD indica a presença de um semicondutor — não distingue automaticamente um microfone ilícito de um sensor de alarme legítimo ou da eletrónica de uma tomada inteligente.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Termografia infravermelha em TSCM',
      origin: 'oficial',
      body: 'Qualquer circuito eletrónico ativo consome energia e dissipa uma pequena fração sob forma de calor (efeito de Joule), podendo criar uma assinatura térmica subtil atrás de materiais finos.',
      bulletPoints: [
        'Útil em tomadas, calhas técnicas, tetos falsos, quadros, luminárias desligadas e mobiliário onde uma temperatura acima do ambiente (ex.: +1 a +5 °C inesperados) merece inspeção física.',
        'Limitações: paredes espessas ou isolantes térmicos mascaram fontes fracas; reflexos de vidro/metal (baixa emissividade) provocam falsos positivos — exige interpretação cuidada.',
      ],
    },
    {
      heading: 'TDR (Time-Domain Reflectometry) em cablagem',
      origin: 'oficial',
      body: 'A TDR injeta um pulso elétrico rápido num cabo (par telefónico, coaxial ou rede) e mede as reflexões causadas por alterações de impedância ao longo do comprimento.',
      bulletPoints: [
        'Deteta emendas não autorizadas (derivação em «T» / splice), curtos-circuitos, circuitos abertos, danos físicos ou adaptadores ocultos na parede.',
        'Conhecendo a velocidade de propagação nominal do cabo (NVP — Nominal Velocity of Propagation), o atraso temporal Δt determina a distância exata da anomalia: d = (v · Δt) / 2 (dividido por 2 por ser ida e volta).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Sequência típica de uma inspeção TSCM estruturada',
      origin: 'oficial',
      body: 'Reduz risco de alertar previamente eventuais operadores e assegura cobertura metódica.',
      bulletPoints: [
        '1. Recolha de plantas, inventário legítimo (APs Wi-Fi, sensores de alarme, domótica) e sigilo operacional.',
        '2. Varredura RF passiva inicial (sem alterar o ambiente).',
        '3. Inspeção física detalhada, ótica (lentes pinhole) e termografia.',
        '4. Varredura NLJD em mobiliário, paredes, tetos e equipamentos suspeitos.',
        '5. Verificação de cablagem (TDR / inspeção de tomadas) e relatório técnico documentado.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Estabelecimento do baseline RF e inventário',
      detail: 'Mede-se o espetro conhecido no exterior/sala adjacente e mapeiam-se todos os transmissores autorizados para reduzir falsos alarmes.',
    },
    {
      step: 2,
      title: 'Inspeção ativa NLJD e comparação 2.ª vs. 3.ª harmónica',
      detail: 'Perante um retorno de NLJD atrás de uma moldura ou tomada, compara-se a razão entre 2·f₀ e 3·f₀; predominância da 2.ª harmónica justifica abertura/verificação física segura.',
    },
    {
      step: 3,
      title: 'Validação de anomalia térmica ou de cablagem',
      detail: 'Pontos quentes inesperados (termografia) ou reflexões de impedância imprevistas (TDR) são sempre confirmados visualmente antes de se emitirem conclusões.',
    },
  ],
  protocolsAndStandards: [
    { name: 'Boas práticas TSCM internacionais', scope: 'Metodologia de inspeção defensiva multicamada', relevance: 'Combina análise física, ótica, RF, NLJD, térmica e de condutores.' },
    { name: 'Princípio de conservação e cadeia de custódia', scope: 'Documentação de achados', relevance: 'Caso se detete um dispositivo suspeito, preservar sem destruir indícios nem alterar a memória.' },
  ],
  technicalExamples: [
    {
      title: 'Cálculo de distância a uma derivação com TDR em Python',
      language: 'python',
      origin: 'oficial',
      code: `c = 3e8  # velocidade da luz no vácuo (m/s)
nvp = 0.68  # fator típico de velocidade em cabo UTP/coaxial (68% de c)
delta_t_s = 120e-9  # atraso medido de ida e volta = 120 ns

v = c * nvp
distance_m = (v * delta_t_s) / 2
print(f"Anomalia de impedância estimada a {distance_m:.2f} m do ponto de injeção")`,
      explanation: 'Ilustra como a refletometria no domínio do tempo localiza com precisão física uma emenda ou derivação oculta dentro de uma parede ou calha.',
    },
  ],
  practicalCases: [
    {
      title: 'Alerta forte de NLJD numa tomada de sala de reuniões',
      context: 'Durante uma verificação periódica, o NLJD assinala retorno elevado junto a uma tomada elétrica aparentemente comum.',
      analysisSteps: [
        'Verificar se o retorno domina na 2.ª harmónica (semicondutor real) ou na 3.ª (oxidação/contato metálico).',
        'Confirmar se existe consumo térmico anormal com câmara termográfica antes de desligar energia.',
        'Abrir e inspecionar fisicamente com proteção elétrica e fotografar o interior antes de tocar em qualquer componente.',
      ],
      outcome: 'Confirmou-se a presença de um pequeno módulo carregador USB inteligente não inventariado; foi documentado e avaliado segundo procedimento interno.',
      legalSecurityNote: 'Qualquer achado suspeito deve ser fotografado in situ, documentado e manuseado com luvas e medidas ESD/isolamento para preservar eventuais vestígios biológicos, lofoscópicos ou digitais.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a8m2-nljd',
      title: 'Princípio de discriminação do NLJD',
      caption: 'Comparação entre 2.ª e 3.ª harmónica para distinguir eletrónica escondida de falso positivo metálico.',
      layout: 'stack',
      nodes: [
        { id: 'tx', label: 'Sinal emitido f₀', sublabel: 'Onda portadora limpa dirigida ao alvo', tone: 'primary' },
        { id: 'semi', label: 'Junção Semicondutora (2·f₀ dominante)', sublabel: 'Indica presença de eletrónica (mesmo desligada)', tone: 'warning' },
        { id: 'mim', label: 'Junção Metal-Oxide-Metal (3·f₀ dominante)', sublabel: 'Tipicamente ferrugem / parafuso / dobradiça', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre técnicas TSCM',
      headers: ['Técnica', 'Deteta dispositivo desligado?', 'Força principal', 'Limitação principal'],
      rows: [
        ['Inspeção física', 'Sim', 'Versátil e conclusiva', 'Exige tempo e acesso estrutural'],
        ['Ótica (lentes)', 'Sim', 'Localiza microcâmaras pinhole', 'Ângulo limitado e reflexos falsos'],
        ['RF / SDR + Baseline', 'Não', 'Deteta emissores ativos e bursts', 'Ruído urbano e store-and-forward'],
        ['NLJD', 'Sim', 'Deteta semicondutores passivos/desligados', 'Não distingue lícito de ilícito'],
        ['Termografia', 'Apenas se houver dissipação', 'Triagem rápida sem contacto', 'Bloqueada por isolamento/emissividade'],
        ['TDR', 'Sim (altera impedância)', 'Localiza derivações/emendas em cabos', 'Só se aplica a cabos condutores'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Contravigilância técnica', en: 'Technical Surveillance Counter-Measures (TSCM)', definition: 'Conjunto sistemático de técnicas para detetar e mitigar ameaças de vigilância técnica não autorizada.' },
    { pt: 'Detetor de junções não lineares', en: 'Non-Linear Junction Detector (NLJD)', definition: 'Equipamento que ilumina objetos em RF e mede 2.ª/3.ª harmónicas para detetar semicondutores mesmo desligados.' },
    { pt: 'Refletometria no domínio do tempo', en: 'Time-Domain Reflectometry (TDR)', definition: 'Método que envia pulsos elétricos num cabo para detetar e localizar descontinuidades de impedância.' },
    { pt: 'Linha de base espetral', en: 'RF Baseline', definition: 'Perfil de referência do espetro ambiente usado para identificar sinais anómalos na área inspecionada.' },
  ],
  commonErrors: [
    {
      misconception: 'Confiar numa varredura RF rápida para declarar uma sala «100% segura».',
      correction: 'Gravadores locais, dispositivos desligados, cablados ou em modo store-and-forward fora da janela de medição não emitem RF durante a varredura.',
      examTip: 'TSCM rigorosa é sempre multicamada (física + ótica + RF + NLJD + termografia + TDR).',
    },
    {
      misconception: 'Trocar os significados da 2.ª e 3.ª harmónica no NLJD.',
      correction: '2.ª harmónica forte → junção semicondutora (PN, eletrónica); 3.ª harmónica forte → junção metálica oxidada (corrosão/MIM).',
      examTip: '2 = Semicondutor; 3 = Metal oxidado/Ferrugem.',
    },
  ],
  summary: [
    'A TSCM eficaz combina múltiplas camadas físicas e eletrónicas em vez de depender apenas de RF.',
    'A comparação com um baseline RF e waterfall revela emissões anómalas e intermitentes.',
    'O NLJD deteta eletrónica mesmo desligada distinguindo 2.ª harmónica (semicondutor) de 3.ª harmónica (metal oxidado).',
    'Termografia e TDR complementam a deteção em invólucros fechados e cablagem estruturada.',
  ],
  consolidationQuestions: [
    {
      id: 'a8m2-q1',
      kind: 'tecnica',
      question: 'Como distinguir, com um NLJD, um possível circuito eletrónico escondido de uma junta metálica enferrujada numa estrutura?',
      expectedPoints: [
        'Emitir portadora f₀ e comparar as potências relativas das harmónicas 2·f₀ e 3·f₀.',
        'Predominância da 2.ª harmónica sugere junção semicondutora (eletrónica).',
        'Predominância da 3.ª harmónica sugere junção metal-óxido-metal (ferrugem/contacto oxidado).',
        'Confirmar sempre com inspeção física, pois o NLJD não distingue eletrónica legítima de ilícita.',
      ],
    },
    {
      id: 'a8m2-q2',
      kind: 'desenvolvimento',
      question: 'Explique por que motivo uma inspeção TSCM profissional não pode limitar-se a uma varredura RF/SDR e descreva o papel complementar da inspeção física, ótica, NLJD, termografia e TDR.',
      expectedPoints: [
        'Limites RF: gravadores sem rádio, dispositivos desligados ou bursts esporádicos.',
        'Papel de cada camada (física para alterações recentes, ótica para lentes pinhole, NLJD para eletrónica passiva, termografia para dissipação térmica, TDR para cabos).',
        'Preservação in situ caso surja um dispositivo suspeito.',
      ],
    },
  ],
  references: [
    {
      title: 'Technical Surveillance Countermeasures — Fundamentos de RF, NLJD e TDR',
      source: 'Literatura técnica de segurança física e instrumentação RF',
      category: 'livro_referencia',
      detail: 'Referência sobre princípios físicos de deteção de junções não lineares e refletometria.',
    },
    {
      title: 'IEC / IEEE — Fundamentos de medição espetral e TDR em cablagem',
      source: 'IEEE / IEC',
      category: 'norma',
      detail: 'Base metrológica de impedância, NVP e reflexão de pulsos em linhas de transmissão.',
    },
  ],
};
