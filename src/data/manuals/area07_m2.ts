import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A7_M2: TechnicalManualModule = {
  id: 'a7-m2',
  code: 'A7-M2',
  areaNumber: 7,
  title: 'RF, SDR, Captação A/V, Design e Metalomecânica',
  subtitle: 'Antenas e VSWR, análise de espetro e SDR I/Q, sensores CMOS/áudio balanceado, PCB/EMC e mecânica de precisão',
  status: 'completo',
  estimatedReadingMinutes: 46,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 7 — Eletrónica, Captação e Sinal): RF/antenas/propagação, análise de espetro e SDR (I/Q), captação A/V, projeto eletrónico/PCB/SMD/EMC e conceitos de metalomecânica/tolerâncias/vedação IP.',
  relatedPecArea: 7,
  introduction: [
    'O desempenho real de um sistema de captação, telemetria ou análise de sinais não depende apenas do algoritmo no computador, mas de toda a cadeia física: casamento de impedâncias em RF (50 Ω e VSWR), zona de Fresnel, escolha do RBW num analisador de espetro, amostragem em quadratura (I/Q) num SDR, qualidade de sensores óticos CMOS e linhas balanceadas de áudio, integridade eletromagnética (EMC) de uma PCB e proteção mecânica/ambiental (tolerâncias CNC e grau IP) da caixa.',
    'Este módulo reúne estas disciplinas complementares que ligam a física da propagação e da acústica ao projeto prático de hardware de laboratório e campo.',
  ],
  learningObjectives: [
    'Explicar impedância característica (50 Ω), VSWR, polarização, ganho (dBi/dBd), perda em espaço livre (FSPL) e importância da primeira zona de Fresnel.',
    'Interpretar um analisador de espetro (RBW, VBW, noise floor, waterfall) e o princípio de amostragem em quadratura (I/Q) em recetores SDR.',
    'Explicar princípios de captação de imagem (sensores CMOS, distância focal, abertura) e áudio (microfones dinâmicos/condensador/MEMS e linhas balanceadas XLR/TRS).',
    'Reconhecer boas práticas de projeto eletrónico (esquema, PCB, componentes SMD, planos de massa e EMC) e de construção mecânica (CNC, tolerâncias dimensionais e vedação IP).',
  ],
  fundamentalConcepts: [
    {
      heading: 'RF: impedância de 50 Ω, VSWR e perda de retorno',
      origin: 'oficial',
      body: 'Em radiofrequência, cabos coaxiais, conectores (SMA, N, BNC) e antenas devem apresentar impedância casada (tipicamente 50 Ω em RF de comunicações; 75 Ω em TV/CATV) para maximizar transferência de potência e evitar reflexões.',
      bulletPoints: [
        'VSWR (Voltage Standing Wave Ratio): mede a qualidade do casamento de impedâncias. 1:1 é casamento perfeito (sem reflexão); valores até ~1,5:1 são excelentes; > 3:1 indica desadaptação severa (perda de eficiência e risco de dano no emissor).',
        'Ganho de antena: expresso em dBi (relativo a uma antena isotrópica ideal) ou dBd (relativo a um dipolo de meia onda; dBi = dBd + 2,15). Uma antena passiva não «cria» potência — apenas concentra a energia em determinadas direções.',
        'Polarização: vertical, horizontal ou circular; em ligações terrestres, o desalinhamento de 90° entre emissor e recetor pode causar atenuação superior a 20 dB.',
      ],
    },
    {
      heading: 'Propagação: FSPL e zona de Fresnel',
      origin: 'oficial',
      body: 'A atenuação em espaço livre (FSPL — Free-Space Path Loss) cresce com a distância d e com a frequência f: FSPL(dB) = 20·log₁₀(d_km) + 20·log₁₀(f_MHz) + 32,45.',
      bulletPoints: [
        'Duplicar a distância ou duplicar a frequência aumenta a FSPL em aproximadamente 6 dB.',
        'Primeira zona de Fresnel: volume elipsoidal à volta da linha de vista direta (LOS). Mesmo que exista visão ótica livre, obstáculos que invadam mais de ~40% da 1.ª zona de Fresnel causam difração e atenuação significativa.',
      ],
    },
    {
      heading: 'Análise de espetro e SDR (Software-Defined Radio)',
      origin: 'oficial',
      body: 'O analisador de espetro apresenta potência em função da frequência; o gráfico waterfall acrescenta a dimensão temporal com cor representando intensidade.',
      bulletPoints: [
        'RBW (Resolution Bandwidth): largura do filtro de medição; reduzir o RBW melhora a separação de sinais próximos e baixa o patamar de ruído (noise floor) exibido, mas torna a varredura mais lenta.',
        'SDR e amostragem I/Q: o sinal RF é misturado e digitalizado em duas componentes ortogonais — In-phase (I) e Quadrature (Q, defasada 90°). O par (I, Q) preserva tanto a amplitude como a fase e o sinal da frequência relativa (distinguindo desvios positivos e negativos em torno da frequência central).',
        'A largura de banda instantânea observada num SDR depende da taxa de amostragem complexa (f_s).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Captação audiovisual: sensores CMOS, óticas e áudio balanceado',
      origin: 'oficial',
      body: 'Qualidade de imagem e som determina o teto de informação útil recuperável posteriormente.',
      bulletPoints: [
        'Imagem / CMOS: tamanho do pixel e do sensor influenciam sensibilidade à luz (SNR em baixa luminosidade) e gama dinâmica. Rolling shutter lê linhas sequencialmente (pode distorcer objetos rápidos); Global shutter expõe todos os píxeis em simultâneo.',
        'Ótica básica: distância focal define o ângulo de visão (FOV); abertura (f-number, ex.: f/1.8 vs. f/4) controla luminosidade e profundidade de campo.',
        'Microfones: dinâmicos (robustos, menor sensibilidade, não exigem phantom power), condensadores/eletreto (elevada sensibilidade e resposta em frequência; condensadores típicos exigem 48 V phantom power) e MEMS (compactos, integrados em PCB).',
        'Linhas balanceadas (XLR / TRS): transportam sinal quente (+), sinal frio invertido (−) e massa/blindagem. No recetor diferencial, o ruído induzido em modo comum ao longo do cabo é cancelado por subtração (elevado CMRR).',
      ],
    },
    {
      heading: 'Projeto eletrónico (PCB/SMD/EMC) e construção mecânica (CNC/IP)',
      origin: 'oficial',
      body: 'Um protótipo fiável requer disciplina no traçado de circuitos impressos e na proteção física.',
      bulletPoints: [
        'PCB e SMD: componentes de montagem em superfície (SMD) reduzem indutâncias parasitas face a through-hole (essencial em RF e relógios rápidos). Desacoplamento (condensadores cerâmicos junto aos pinos Vcc/GND) estabiliza a alimentação.',
        'EMC (Compatibilidade Eletromagnética): planos de massa contínuos, caminhos de retorno curtos para sinais rápidos, blindagens metálicas (Faraday cans) e filtragem de entradas/saídas reduzem emissões e aumentam imunidade.',
        'Metalomecânica e CNC: maquinação CNC de alumínio ou polímeros técnicos permite tolerâncias rigorosas (ex.: ±0,05 mm) e caixas blindadas contra EMI.',
        'Grau de proteção IP (IEC 60529): primeiro dígito (0–6) = sólidos/poeiras; segundo dígito (0–9K) = água/líquidos. Exemplo: IP67 = totalmente estanque a poeira e protegido contra imersão temporária em água (tipicamente até 1 m por 30 min).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Arquitetura típica de um recetor SDR de conversão direta',
      origin: 'oficial',
      body: 'Substitui grande parte da demodulação analógica por processamento digital de sinal (DSP).',
      bulletPoints: [
        'Antena 50 Ω → Filtragem band-pass (evitar saturação por emissores fortes próximos) → LNA (baixo ruído) → Misturadores em quadratura (oscilador local 0° e 90°) → ADCs I e Q → DSP/PC (FFT, waterfall, demodulação).',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Adaptação da antena e proteção do front-end',
      detail: 'Seleciona-se uma antena adequada à banda e polarização pretendida, mantendo VSWR baixo e cabos curtos/de baixa perda.',
    },
    {
      step: 2,
      title: 'Ajuste de ganho, RBW e referência num analisador/SDR',
      detail: 'Evita-se sobrecarga do ADC (clipping/intermodulação espúria) ajustando atenuação/ganho e definindo RBW apropriado ao sinal pesquisado.',
    },
    {
      step: 3,
      title: 'Observação espetro + waterfall',
      detail: 'O waterfall permite identificar transmissões intermitentes, saltos de frequência (frequency hopping) e interferências periódicas invisíveis numa fotografia instantânea.',
    },
  ],
  protocolsAndStandards: [
    { name: 'IEC 60529 (Código IP)', scope: 'Proteção de invólucros contra sólidos e líquidos', relevance: 'Referência normativa para especificações de estanquidade (ex.: IP65, IP67, IP68).' },
    { name: 'Diretiva EMC (2014/30/UE) / Família CISPR', scope: 'Compatibilidade eletromagnética', relevance: 'Enquadra emissões e imunidade eletromagnética de equipamentos eletrónicos.' },
    { name: 'IEC 60268 (sistemas de som / balanceado)', scope: 'Normas eletroacústicas', relevance: 'Referência para interfaces e níveis em áudio profissional.' },
  ],
  technicalExamples: [
    {
      title: 'Cálculo de FSPL (perda em espaço livre) e efeito da frequência em Python',
      language: 'python',
      origin: 'oficial',
      code: `import math

def fspl_db(distance_km: float, freq_mhz: float) -> float:
    return 20 * math.log10(distance_km) + 20 * math.log10(freq_mhz) + 32.45

for f in [433, 915, 2400, 5800]:
    print(f"d=1 km @ {f:4d} MHz -> FSPL = {fspl_db(1.0, f):.2f} dB")`,
      explanation: 'Mostra de imediato por que razão bandas mais baixas (ex.: 433 MHz) oferecem maior alcance em espaço livre do que bandas de 2,4 GHz ou 5,8 GHz para a mesma potência.',
    },
  ],
  practicalCases: [
    {
      title: 'Sinais «fantasma» num recetor SDR de baixo custo perto de emissores FM',
      context: 'Ao observar uma banda UHF no SDR, aparecem múltiplas portadoras fortes que desaparecem quando se reduz o ganho do LNA.',
      analysisSteps: [
        'Verificar se o sinal desaparece ou cai mais rapidamente do que o ajuste de ganho/atenuação (comportamento típico de intermodulação/clipping no front-end, não de sinal real).',
        'Intercalar um filtro passa-banda ou notch de banda FM antes do LNA.',
        'Confirmar se o sinal se repete noutros valores de frequência central (espelhos de imagem/aliasing).',
      ],
      outcome: 'As portadoras espúrias eram produtos de intermodulação criados pela saturação do ADC do SDR por um emissor comercial próximo.',
      legalSecurityNote: 'A monitorização de espetro deve respeitar a legislação de telecomunicações e privacidade vigente; este módulo aborda exclusivamente princípios físicos e de medição técnica.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a7m2-sdr',
      title: 'Arquitetura básica de recetor SDR (I/Q)',
      caption: 'Digitalização em fase e quadratura permitindo análise espetral e demodulação por software.',
      layout: 'flow',
      nodes: [
        { id: 'ant', label: 'Antena 50 Ω', sublabel: 'VSWR baixo + Filtro RF', tone: 'default' },
        { id: 'lna', label: 'LNA', sublabel: 'Ganho controlado', tone: 'primary' },
        { id: 'iq', label: 'Mistura I / Q', sublabel: 'Oscilador Local 0° / 90°', tone: 'accent' },
        { id: 'adc', label: 'Duplo ADC', sublabel: 'Amostras complexas I+jQ', tone: 'warning' },
        { id: 'dsp', label: 'DSP / Waterfall', sublabel: 'FFT · Demodulação', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Interpretação rápida de códigos IP (IEC 60529)',
      headers: ['Código', 'Proteção contra sólidos (1.º dígito)', 'Proteção contra líquidos (2.º dígito)'],
      rows: [
        ['IP54', 'Protegido contra poeiras (limitada)', 'Salpicos de água de qualquer direção'],
        ['IP65', 'Totalmente estanque a poeiras', 'Jatos de água de baixa pressão'],
        ['IP67', 'Totalmente estanque a poeiras', 'Imersão temporária (condições normativas)'],
        ['IP68', 'Totalmente estanque a poeiras', 'Imersão contínua (profundidade/tempo do fabricante)'],
      ],
    },
    {
      title: 'Linha de áudio desbalanceada vs. balanceada',
      headers: ['Característica', 'Desbalanceada (RCA / TS)', 'Balanceada (XLR / TRS)'],
      rows: [
        ['Condutores', 'Sinal + massa', 'Quente (+), frio (−) + blindagem'],
        ['Rejeição de ruído', 'Baixa em cabos longos', 'Elevada (cancelamento de modo comum)'],
        ['Distância prática', 'Curta (poucos metros)', 'Dezenas de metros'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Razão de onda estacionária', en: 'Voltage Standing Wave Ratio (VSWR)', definition: 'Indicador do casamento de impedâncias entre linha de transmissão e antena (1:1 é ideal).' },
    { pt: 'Largura de banda de resolução', en: 'Resolution Bandwidth (RBW)', definition: 'Largura de filtro do analisador de espetro que define seletividade em frequência e patamar de ruído.' },
    { pt: 'Rádio definido por software', en: 'Software-Defined Radio (SDR)', definition: 'Sistema de rádio onde filtragem e demodulação ocorrem por software sobre amostras digitais I/Q.' },
    { pt: 'Compatibilidade eletromagnética', en: 'Electromagnetic Compatibility (EMC)', definition: 'Capacidade de um equipamento funcionar sem emitir nem sofrer interferência eletromagnética excessiva.' },
    { pt: 'Amostragem em fase e quadratura', en: 'I/Q Sampling', definition: 'Representação complexa de um sinal usando duas componentes defasadas de 90°.' },
  ],
  commonErrors: [
    {
      misconception: 'Assumir que uma antena de alto ganho (ex.: 9 dBi) amplifica eletronicamente o sinal como um amplificador.',
      correction: 'Antenas passivas não adicionam energia; redistribuem-na no espaço (mais alcance numa direção, menos noutras).',
      examTip: 'Ganho de antena = diretividade × eficiência (sem fonte externa de potência).',
    },
    {
      misconception: 'Pensar que todo sinal visível no ecrã de um SDR está realmente no ar nessa frequência.',
      correction: 'Um ganho excessivo satura o front-end e cria harmónicas e produtos de intermodulação fantasma. Testa-se sempre alterando atenuação/ganho e usando filtragem de entrada.',
      examTip: 'Se aumentar 1 dB de ganho fizer um pico crescer 2 ou 3 dB, trata-se de produto de intermodulação.',
    },
  ],
  summary: [
    'Impedância casada (50 Ω), baixo VSWR, polarização alinhada e 1.ª zona de Fresnel livre são determinantes em RF.',
    'O RBW controla resolução espetral e noise floor; a amostragem I/Q viabiliza SDR e análise completa de fase/frequência.',
    'Sensores CMOS (global vs. rolling shutter) e linhas balanceadas (XLR/TRS) determinam a qualidade da captação A/V.',
    'Em hardware real, planos de massa/EMC e invólucros maquinados com proteção IP garantem fiabilidade em campo.',
  ],
  consolidationQuestions: [
    {
      id: 'a7m2-q1',
      kind: 'tecnica',
      question: 'Que efeito provoca a redução do RBW num analisador de espetro sobre a capacidade de distinguir dois sinais próximos, o noise floor apresentado e o tempo de varredura?',
      expectedPoints: [
        'Melhora a resolução em frequência (distingue sinais mais próximos).',
        'Baixa o patamar de ruído exibido (menos ruído entra no filtro mais estreito).',
        'Aumenta o tempo de varredura (sweep time).',
      ],
    },
    {
      id: 'a7m2-q2',
      kind: 'desenvolvimento',
      question: 'Explique por que razão se utilizam ligações de áudio balanceadas em ambientes eletricamente ruidosos e compare o seu princípio com o de um cabo desbalanceado.',
      expectedPoints: [
        'Cabo balanceado usa dois condutores de sinal (+ e − com polaridade oposta) mais blindagem.',
        'Ruído eletromagnético induzido afeta igualmente ambos os fios (modo comum).',
        'O recetor diferencial subtrai os sinais, reforçando o áudio útil e cancelando o ruído comum.',
      ],
    },
  ],
  references: [
    {
      title: 'IEC 60529 — Degrees of protection provided by enclosures (IP Code)',
      source: 'IEC',
      category: 'norma',
      detail: 'Classificação normativa de proteção contra poeiras e líquidos.',
    },
    {
      title: 'ARRL Handbook for Radio Communications',
      source: 'ARRL',
      category: 'livro_referencia',
      detail: 'Referência prática sobre antenas, VSWR, linhas de transmissão e RF.',
    },
  ],
};
