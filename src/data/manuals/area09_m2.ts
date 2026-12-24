import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A9_M2: TechnicalManualModule = {
  id: 'a9-m2',
  code: 'A9-M2',
  areaNumber: 9,
  title: 'Processamento, Sistemas AV, Áudio e Autenticidade',
  subtitle: 'Realce de imagem (CLAHE/limites de super-resolução), AV/AEC, tratamento de áudio e autenticidade (ENF/PRNU/C2PA)',
  status: 'completo',
  estimatedReadingMinutes: 46,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 9 — Multimédia: Som e Imagem): processamento/realce de imagem e limites científicos, sistemas AV/AEC, tratamento de áudio (filtros/espetrograma) e autenticidade vs. integridade (EXIF/SHA-256/ENF/PRNU/C2PA).',
  relatedPecArea: 9,
  introduction: [
    'O tratamento de imagem e áudio em contexto técnico-científico obedece a uma regra de ouro: **realçar informação já presente no sinal sem inventar detalhe inexistente**. Métodos como histograma, CLAHE, filtragem passa-alto ou redução espetral de ruído são ferramentas valiosas — desde que documentados, aplicados sobre cópias e nunca confundidos com criação generativa de píxeis («super-resolução mágica» estilo cinema).',
    'Simultaneamente, perante a facilidade de edição digital e síntese por IA, torna-se vital distinguir **integridade bit-a-bit** (SHA-256 após recolha) de **autenticidade** (determinar se o ficheiro representa fielmente um evento real não adulterado), recorrendo a análise crítica de metadados (EXIF/XMP/IPTC), frequência da rede elétrica (ENF), ruído do sensor (PRNU) e proveniência criptográfica (C2PA).',
  ],
  learningObjectives: [
    'Explicar operações de processamento de imagem (histograma, equalização/CLAHE, filtragem espacial) e justificar os limites científicos da super-resolução generativa em contexto probatório.',
    'Descrever fundamentos de sistemas audiovisuais de sala (projeção, sonorização, videoconferência, gain staging e cancelamento de eco acústico — AEC).',
    'Aplicar e justificar processamento básico de áudio (filtro passa-alto, notch 50 Hz em Portugal/Europa, redução espetral moderada) e leitura de espetrogramas.',
    'Distinguir rigorosamente integridade (hash SHA-256) de autenticidade e descrever técnicas indiciárias: EXIF/XMP/IPTC, ENF (50 Hz), PRNU e proveniência C2PA.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Processamento de imagem e limites de super-resolução',
      origin: 'oficial',
      body: 'Operações lineares/locais apenas redistribuem valores existentes para melhorar perceção visual pelo observador humano.',
      bulletPoints: [
        'Histograma e curvas de contraste: ajustam brilho/gama para recuperar zonas subexpostas ou comprimidas (sem criar informação além da gama dinâmica captada).',
        'CLAHE (Contrast Limited Adaptive Histogram Equalization): melhora contraste local (ex.: texto apagado em sombra) limitando a amplificação excessiva de ruído.',
        'Filtragem espacial: suavização/mediana (redução de ruído impulsivo) vs. nitidez/unsharp mask (acentua contornos, podendo gerar halos artificiais).',
        'Limites científicos de super-resolução (SR) / IA generativa: algoritmos generativos reconstroem **hipóteses plausíveis** com base em padrões treinados noutras imagens — não recuperam necessariamente os caracteres reais de uma matrícula ou feições faciais perdidas. Nunca devem substituir a imagem original como prova.',
      ],
    },
    {
      heading: 'Sistemas AV profissionais: gain staging e AEC',
      origin: 'oficial',
      body: 'Salas de conferência, auditórios e sistemas de gravação exigem ajuste correto da cadeia de sinal para evitar distorção e microfonia.',
      bulletPoints: [
        'Gain Staging (gestão de ganhos): ajustar cada etapa (microfone → pré-amplificador → processador DSP → amplificador) para manter elevada SNR sem clipping em nenhum ponto.',
        'AEC (Acoustic Echo Cancellation): essencial em videoconferência bidirecional — usa o sinal enviado às colunas como referência para subtraí-lo do sinal captado pelos microfones da sala, evitando que o interlocutor remoto ouça o próprio eco.',
        'Microfonia / Feedback: realimentação acústica positiva resolvida por posicionamento direcional, filtros notch paramétricos e gestão de ganho.',
      ],
    },
    {
      heading: 'Tratamento de áudio e leitura de espetrograma',
      origin: 'oficial',
      body: 'O espetrograma (tempo no eixo horizontal, frequência no vertical, cor/brilho como intensidade) revela artefactos invisíveis na forma de onda temporal.',
      bulletPoints: [
        'Filtro passa-alto (High-Pass, ex.: 80–100 Hz): atenua ruído grave de vento, manuseamento e tráfego fora da banda principal da voz.',
        'Filtro notch (50 Hz e harmónicas 100 Hz, 150 Hz... na Europa/Portugal): reduz zumbido induzido pela rede elétrica (hum). Atenção: não remover 50 Hz se se pretende analisar o sinal ENF!',
        'Redução espetral moderada (ex.: subtração espetral): reduz ruído estacionário de fundo; excesso gera artefactos metálicos conhecidos como «ruído musical» (musical noise).',
        'Sinais úteis no espetrograma: cortes bruscos verticais (possível edição/corte), descontinuidade de ruído de fundo (floor) e limites de frequência abruptos (indício de transcodificação ou banda estreita).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Integridade vs. Autenticidade',
      origin: 'oficial',
      body: 'Estes dois conceitos são frequentemente confundidos, mas respondem a perguntas completamente distintas.',
      bulletPoints: [
        'Integridade (ex.: hash SHA-256): garante que o ficheiro não foi alterado **desde o momento em que o hash foi calculado**. Um vídeo manipulado antes da apreensão terá perfeitamente um SHA-256 válido após a apreensão!',
        'Autenticidade: avalia se o conteúdo representa fielmente uma gravação original e contínua realizada pelo dispositivo/fonte declarada, sem cortes, montagens ou síntese.',
      ],
    },
    {
      heading: 'Técnicas de análise de autenticidade: EXIF, ENF, PRNU e C2PA',
      origin: 'oficial',
      body: 'Uma análise sólida nunca depende de um único indicador isolado.',
      bulletPoints: [
        'Metadados (EXIF / XMP / IPTC): fornecem modelo da câmara, parâmetros de exposição, software de edição e datas. Limitação crítica: são trivialmente editáveis ou removidos por redes sociais/mensagens.',
        'ENF (Electric Network Frequency — 50 Hz na Europa, 60 Hz na América do Norte): ligeiras flutuações contínuas na frequência nominal da rede elétrica (tipicamente 49,9–50,1 Hz) ficam captadas em gravações feitas perto de equipamentos ligados à rede. Comparar essa variação com registos históricos de referência pode ajudar a corroborar data/hora e detetar cortes — embora possa não estar presente ou ser mascarada.',
        'PRNU (Photo-Response Non-Uniformity): padrão microscópico e único de sensibilidade de cada pixel de um sensor físico (impressão digital ótica do sensor). Permite ligar uma imagem/vídeo à câmara específica que a produziu quando existem amostras de referência e pouca compressão/redimensionamento destrutivo.',
        'C2PA (Coalition for Content Provenance and Authenticity / Content Credentials): padrão aberto baseado em manifestos criptograficamente assinados que regista a cadeia de criação e edições desde a câmara até à publicação. Não impede edições, mas torna a proveniência verificável quando suportada.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Fluxo de trabalho pericial não destrutivo',
      origin: 'oficial',
      body: 'Garante reprodutibilidade independente por outro especialista.',
      bulletPoints: [
        'Original intocado (só de leitura + SHA-256).',
        'Cópia de trabalho com registo passo-a-passo de todos os filtros aplicados (tipo, parâmetros exatos, versão do software).',
        'Apresentação lado a lado (original vs. realçado) e declaração explícita de limitações (especialmente se for testada qualquer técnica de melhoria ou deteção).',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Preservação e hash imediato',
      detail: 'Garante-se a integridade da entrega inicial através de SHA-256 antes de abrir o ficheiro em qualquer software de edição.',
    },
    {
      step: 2,
      title: 'Triagem de metadados e estrutura',
      detail: 'Inspecionam-se EXIF/XMP/IPTC, ffprobe e presença eventual de manifesto C2PA procurando inconsistências de encoder ou datas.',
    },
    {
      step: 3,
      title: 'Análise de sinal (espetrograma, ENF, PRNU)',
      detail: 'Preserva-se uma cópia sem filtros para análise ENF (50 Hz) antes de aplicar qualquer filtro notch/passa-alto para audição humana.',
    },
  ],
  protocolsAndStandards: [
    { name: 'EXIF / XMP (ISO 16684-1) / IPTC', scope: 'Metadados multimédia', relevance: 'Registo de parâmetros de câmara e histórico de software (indiciário, alterável).' },
    { name: 'C2PA Specification', scope: 'Proveniência criptográfica de conteúdos', relevance: 'Content Credentials verificáveis para autenticidade na origem.' },
    { name: 'SHA-256 (FIPS 180-4)', scope: 'Integridade de ficheiros digitais', relevance: 'Cadeia de custódia bit-a-bit desde a recolha.' },
  ],
  technicalExamples: [
    {
      title: 'Cadeia de filtros de áudio não destrutiva com FFmpeg (cópia para audição)',
      language: 'bash',
      origin: 'oficial',
      code: `# ATENÇÃO: Executar sempre sobre cópia de trabalho, nunca sobre o original!
# Objetivo: melhorar inteligibilidade de voz mantendo ficheiro PCM sem perdas
# - Passa-alto a 85 Hz (reduz vento/graves)
# - Filtro notch estreito a 50 Hz e harmónica 100 Hz (rede elétrica europeia)
ffmpeg -i copia_original.wav -af "highpass=f=85,equalizer=f=50:t=q:w=10:g=-18,equalizer=f=100:t=q:w=10:g=-12" copia_realcada.wav

# Gerar imagem do espetrograma para inspeção visual de cortes e banda
ffmpeg -i copia_original.wav -lavfi showspectrumpic=s=1280x512:mode=combined espetrograma.png`,
      explanation: 'Demonstra filtragem reversível e documentável (em WAV PCM) mantendo intacta a gravação original (essencial caso se pretenda também analisar ENF).',
    },
  ],
  practicalCases: [
    {
      title: 'Tentativa de leitura de matrícula em vídeo de baixa resolução com IA generativa',
      context: 'Uma matrícula ocupa apenas 6 píxeis de altura num vídeo CCTV comprimido em H.264. Pede-se que se utilize uma ferramenta comercial de «upscaling IA» para a ler.',
      analysisSteps: [
        'Explicar que com apenas 6 píxeis verticais não existe informação matemática suficiente para distinguir univocamente vários pares de caracteres (ex.: 3/8, 5/6, B/8).',
        'Testar apenas métodos determinísticos (ex.: inspeção frame-a-frame, alinhamento/média multi-frame se existir movimento suave).',
        'Recusar apresentar o resultado alucinado por uma IA generativa como prova da matrícula real.',
      ],
      outcome: 'O parecer técnico documentou a inconclusividade legítima devido a resolução e compressão insuficientes, preservando o rigor científico.',
      legalSecurityNote: 'Em perícia técnico-científica, um resultado «inconclusivo» bem fundamentado é infinitamente preferível a uma falsa identificação produzida por reconstrução generativa.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a9m2-auth-vs-int',
      title: 'Integridade vs. Autenticidade em multimédia',
      caption: 'SHA-256 protege o ficheiro após a recolha; autenticidade avalia a veracidade histórica do conteúdo.',
      layout: 'flow',
      nodes: [
        { id: 'orig', label: 'Recolha + SHA-256', sublabel: 'Integridade daqui em diante', tone: 'primary' },
        { id: 'meta', label: 'EXIF / XMP / C2PA', sublabel: 'Estrutura & Proveniência', tone: 'accent' },
        { id: 'sig', label: 'ENF (50 Hz) / PRNU', sublabel: 'Sinais físicos do meio/sensor', tone: 'success' },
        { id: 'rep', label: 'Parecer Rigoroso', sublabel: 'Factos + Limitações explícitas', tone: 'warning' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Indicadores de autenticidade multimédia',
      headers: ['Técnica', 'O que analisa', 'Força', 'Limitação'],
      rows: [
        ['SHA-256', 'Integridade binária pós-recolha', 'Prova alteração de 1 bit desde o hash', 'Não prova autenticidade prévia à recolha'],
        ['EXIF/XMP/IPTC', 'Metadados de ficheiro', 'Útil para triagem rápida', 'Facilmente apagado ou falsificado'],
        ['ENF (50 Hz)', 'Variação da rede elétrica', 'Corrobora continuidade e época temporal', 'Nem sempre presente no áudio/vídeo'],
        ['PRNU', 'Ruído único do sensor de imagem', 'Associa ficheiro a câmara física', 'Sensível a compressão forte/crop/resize'],
        ['C2PA', 'Manifesto criptográfico de origem', 'Cadeia de edições verificável', 'Ainda em adoção; pode ser removido'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Frequência da rede elétrica', en: 'Electric Network Frequency (ENF)', definition: 'Flutuação contínua em torno de 50 Hz (Europa) ou 60 Hz (EUA) por vezes captada em gravações.' },
    { pt: 'Não uniformidade da foto-resposta', en: 'Photo-Response Non-Uniformity (PRNU)', definition: 'Padrão microscópico característico do sensor de imagem usado para atribuição de câmara.' },
    { pt: 'Cancelamento de eco acústico', en: 'Acoustic Echo Cancellation (AEC)', definition: 'Processamento DSP que remove o som reproduzido pelas colunas da captação do microfone.' },
    { pt: 'Espetrograma', en: 'Spectrogram', definition: 'Representação visual tempo-frequência-intensidade de um sinal sonoro.' },
    { pt: 'Equalização adaptativa limitada', en: 'CLAHE', definition: 'Realce local de contraste que limita amplificação excessiva de ruído.' },
  ],
  commonErrors: [
    {
      misconception: 'Considerar que um hash SHA-256 válido prova que o vídeo nunca foi editado antes de ser entregue.',
      correction: 'O hash apenas prova que o ficheiro não mudou desde o instante em que o hash foi calculado.',
      examTip: 'Separa sempre Integridade (pós-recolha) de Autenticidade (génese e continuidade).',
    },
    {
      misconception: 'Aplicar filtro notch de 50 Hz antes de realizar análise ENF.',
      correction: 'O filtro notch remove exatamente a banda de 50 Hz onde reside o sinal ENF! A análise ENF faz-se sempre sobre cópia não filtrada.',
      examTip: 'Em Portugal e na Europa, a rede elétrica é de 50 Hz (não 60 Hz).',
    },
  ],
  summary: [
    'Realce de imagem (CLAHE, histograma, filtros) deve revelar sem inventar detalhe; IA generativa não recupera prova perdida.',
    'Sistemas AV fiáveis dependem de gain staging rigoroso e AEC em conferências bidirecionais.',
    'No áudio, espetrogramas revelam descontinuidades; filtros passa-alto/notch e redução espetral devem ser moderados e não destrutivos.',
    'Integridade (SHA-256) e autenticidade (EXIF, ENF 50 Hz, PRNU, C2PA) são conceitos complementares e distintos.',
  ],
  consolidationQuestions: [
    {
      id: 'a9m2-q1',
      kind: 'tecnica',
      question: 'Qual é a diferença fundamental entre integridade e autenticidade de um ficheiro de vídeo recebido para exame?',
      expectedPoints: [
        'Integridade (SHA-256): ausência de alteração bit-a-bit desde o momento da recolha/hash.',
        'Autenticidade: fiabilidade de que o vídeo representa uma captura real e contínua sem montagens prévias ou síntese.',
        'Um ficheiro pode ter integridade intacta e não ser autêntico.',
      ],
    },
    {
      id: 'a9m2-q2',
      kind: 'desenvolvimento',
      question: 'Discuta os limites científicos de aplicar super-resolução por IA generativa a imagens CCTV de baixa resolução e explique como procederia em alternativa.',
      expectedPoints: [
        'IA generativa inventa píxeis plausíveis com base em treino externo, não recuperando informação fisicamente perdida.',
        'Risco grave de falsas identificações de caracteres ou rostos.',
        'Alternativa rigorosa: preservar original + SHA-256, documentar resolução/compressão, aplicar apenas realce determinístico documentado e declarar inconclusividade quando necessário.',
      ],
    },
  ],
  references: [
    {
      title: 'C2PA Technical Specification — Coalition for Content Provenance and Authenticity',
      source: 'C2PA',
      category: 'norma',
      detail: 'Padrão aberto para manifestos criptográficos de origem e histórico de edição.',
    },
    {
      title: 'SWGDE Best Practices for Forensic Audio & Digital Video Authentication',
      source: 'Scientific Working Group on Digital Evidence (SWGDE)',
      category: 'documentacao_oficial',
      detail: 'Diretrizes internacionais amplamente referenciadas sobre preservação, realce e autenticidade.',
    },
  ],
};
