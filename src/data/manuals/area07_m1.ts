import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A7_M1: TechnicalManualModule = {
  id: 'a7-m1',
  code: 'A7-M1',
  areaNumber: 7,
  title: 'Eletrónica Analógica/Digital, Energia e Sensores',
  subtitle: 'Leis de circuitos, semicondutores, Op-Amps, filtros, MCUs (STM32/ESP32), barramentos, baterias/BMS e sensores',
  status: 'completo',
  estimatedReadingMinutes: 46,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 7 — Eletrónica, Captação e Sinal): eletrónica analógica e digital, microcontroladores (STM32/ESP32), barramentos série (UART/SPI/I²C/CAN), energia/baterias/BMS e transdutores/sensores.',
  relatedPecArea: 7,
  introduction: [
    'Muitos equipamentos examinados ou desenvolvidos em contexto de polícia científica — desde sistemas embebidos de aquisição e sensores autónomos até eletrónica de consumo ou dispositivos de intrusão — combinam circuitos analógicos de condicionamento de sinal, lógica digital, microcontroladores, fontes de alimentação a bateria e transdutores físicos.',
    'Este módulo estabelece uma base sólida desde as leis fundamentais de circuitos (Ohm, Kirchhoff) e componentes ativos até aos protocolos de comunicação placa-a-placa (UART, SPI, I²C, CAN) e às regras de segurança elétrica e gestão de baterias de lítio (BMS, conversores LDO vs. Buck/Boost).',
  ],
  learningObjectives: [
    'Aplicar as leis de Ohm e de Kirchhoff e explicar o comportamento de passivos (R, C, L), semicondutores (díodo, BJT, MOSFET), Op-Amps e filtros RC/RLC.',
    'Comparar microcontroladores comuns (ex.: STM32 ARM Cortex-M e ESP32 com Wi-Fi/BLE) e arquiteturas de comunicação série (UART, SPI, I²C, CAN).',
    'Explicar químicas de baterias (Li-Ion, LiFePO₄, NiMH), funções críticas de um BMS e diferenças entre reguladores lineares (LDO) e comutados (Buck/Boost).',
    'Classificar transdutores e sensores (acústicos, óticos, IMU, ambientais) e o condicionamento necessário antes da conversão analógico-digital (ADC).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Leis fundamentais e componentes passivos',
      origin: 'oficial',
      body: 'As relações básicas de tensão, corrente, resistência e potência governam toda a análise de circuitos.',
      bulletPoints: [
        'Lei de Ohm: V = R · I. Potência dissipada: P = V · I = R · I² = V² / R.',
        'Leis de Kirchhoff: LKC (soma das correntes num nó = 0); LKT (soma das tensões numa malha fechada = 0).',
        'Resistência (R): limita corrente e forma divisores de tensão. Condensador (C): armazena energia em campo elétrico (bloqueia DC, conduz AC; Z_C = 1 / (jωC)). Bobina/Indutor (L): armazena energia em campo magnético (resiste a variações bruscas de corrente; Z_L = jωL).',
        'Filtro RC passa-baixo / passa-alto de 1.ª ordem: frequência de corte f_c = 1 / (2π · R · C) (ponto de −3 dB).',
      ],
    },
    {
      heading: 'Semicondutores e amplificadores operacionais (Op-Amps)',
      origin: 'oficial',
      body: 'Os semicondutores permitem retificação, amplificação e comutação eletrónica rápida.',
      bulletPoints: [
        'Díodo de junção PN (silício ~0,7 V; Schottky ~0,2–0,4 V): condução unidirecional, proteção contra inversão de polaridade; díodo Zener e TVS para regulação/proteção contra picos ESD.',
        'BJT (bipolar, controlado por corrente na base) vs. MOSFET (efeito de campo, controlado por tensão na porta gate — baixíssimas perdas de condução R_DS(on) em comutação).',
        'Op-Amp (ideal: impedância de entrada infinita, saída nula, ganho em malha aberta infinito): em realimentação negativa, atua em configurações inversora, não-inversora, seguidor de tensão (buffer), somador e filtro ativo.',
      ],
    },
    {
      heading: 'Microcontroladores: STM32 vs. ESP32',
      origin: 'oficial',
      body: 'Um microcontrolador (MCU) integra núcleo de CPU, memória Flash/RAM e periféricos (ADC, DAC, timers, PWM, DMA, UART/SPI/I²C/CAN) num único circuito integrado.',
      bulletPoints: [
        'STM32 (família STMicroelectronics ARM Cortex-M): excelente determinismo temporal, baixíssimo consumo em modos sleep, ADCs de precisão e periféricos industriais (frequentemente incluindo CAN). Muito comum em instrumentação e sistemas embebidos fiáveis.',
        'ESP32 (Espressif): integra CPU (Xtensa/RISC-V conforme variante) com Wi-Fi e Bluetooth/BLE nativos, baixo custo e bom desempenho — ideal para prototipagem IoT e telemetria sem fios (exigindo atenção especial à proteção de firmware e consumo RF).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Barramentos de comunicação embebidos: UART, SPI, I²C e CAN',
      origin: 'oficial',
      body: 'A escolha do barramento depende de velocidade, número de fios, distância, topologia e robustez a ruído elétrico.',
      bulletPoints: [
        'UART (assíncrono, ponto-a-ponto): fios TX/RX (+ GND comum), sem sinal de relógio (exige baud rate acordado, ex.: 115200 bps). Comum em consolas de debug e módulos GPS/GNSS.',
        'SPI (síncrono, full-duplex, alta velocidade): 4 sinais (SCLK, MOSI, MISO, CS/SS por escravo). Atinge dezenas de MHz (ideal para memórias Flash, ecrãs e ADCs rápidos).',
        'I²C (síncrono, half-duplex, multi-mestre/multi-escravo): apenas 2 fios (SDA e SCL) com resistências de pull-up obrigatórias e endereçamento de 7/10 bits (tipicamente 100 kHz ou 400 kHz). Excelente para sensores de placa.',
        'CAN (Controller Area Network — diferencial robusto): par entrançado CAN_H/CAN_L com terminação de 120 Ω nas extremidades. Imune a ruído eletromagnético, arbitragem não destrutiva por prioridade de ID — padrão automóvel e industrial.',
      ],
    },
    {
      heading: 'Energia portátil: baterias, BMS e reguladores (LDO vs. Buck/Boost)',
      origin: 'oficial',
      body: 'A autonomia e a segurança física de dispositivos autónomos dependem do dimensionamento correto da química da bateria e da conversão de potência.',
      bulletPoints: [
        'Li-Ion / LiPo: ~3,6–3,7 V nominais (4,2 V máx. carregada); alta densidade energética; risco térmico severo (thermal runaway) em curto-circuito, sobrecarga ou perfuração.',
        'LiFePO₄: ~3,2 V nominais; maior estabilidade térmica e mais ciclos de vida, embora menor densidade energética.',
        'NiMH: ~1,2 V nominais; mais robusta a abusos mecânicos, efeito de memória reduzido, menor tensão por célula.',
        'BMS (Battery Management System): protege contra sobretensão, subtensão (descarga excessiva), sobrecorrente/curto-circuito e temperatura fora de limites; em pacotes multi-célula assegura balanceamento.',
        'LDO (regulador linear): saída muito limpa (baixo ruído/ripple — excelente para rádio/áudio analógico), mas dissipa a diferença de tensão em calor: P_dissipada = (V_in − V_out) · I.',
        'Buck / Boost / Buck-Boost (comutados DC-DC): eficiência elevada (80–95%), pouca dissipação térmica, mas geram ruído de comutação (ripple/EMI) que requer filtragem adequada.',
      ],
    },
    {
      heading: 'Transdutores e sensores',
      origin: 'oficial',
      body: 'Sensores convertem grandezas físicas em sinais elétricos que devem ser condicionados (amplificação, filtragem anti-aliasing) antes da amostragem pelo ADC.',
      bulletPoints: [
        'Acústicos: microfones eletreto/MEMS (nível de mV — exigem pré-amplificação de baixo ruído).',
        'Óticos: fotodíodos, LDR, sensores de imagem CMOS e sensores IR/ToF.',
        'Inerciais (IMU): acelerómetro (aceleração/inclinação) e giroscópio (velocidade angular), frequentemente combinados com magnetómetro (9-DOF).',
        'Ambientais: temperatura (NTC, RTD, digitais), humidade, pressão barométrica (também usada para altitude relativa) e gases.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Cadeia típica de aquisição de sinal em sistemas embebidos',
      origin: 'oficial',
      body: 'Separa claramente condicionamento analógico, conversão e processamento digital.',
      bulletPoints: [
        'Transdutor/Sensor → Condicionamento (amplificador/filtro passa-baixo anti-aliasing) → ADC (resolução em bits e taxa de amostragem) → MCU (filtragem digital, registo ou telemetria).',
        'Atenção à tensão lógica: ligar diretamente sinais de 5 V a pinos de 3,3 V não tolerantes destrói o microcontrolador — usar conversores de nível (level shifters).',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Alimentação e proteção na entrada',
      detail: 'A bateria Li-Ion passa por um BMS e fusível/TVS antes de alimentar um conversor Buck (eficiência para o MCU) e um LDO (baixo ruído para sensores analógicos/RF).',
    },
    {
      step: 2,
      title: 'Inicialização do MCU e configuração de barramentos',
      detail: 'O MCU configura o relógio, GPIOs, pull-ups/velocidades de I²C/SPI e efetua leitura de identificação (WHO_AM_I) dos sensores ligados.',
    },
    {
      step: 3,
      title: 'Aquisição e filtragem de sinal',
      detail: 'Sinais analógicos são amplificados e filtrados acima de metade da taxa de amostragem (anti-aliasing); sensores digitais enviam amostras via I²C/SPI.',
    },
    {
      step: 4,
      title: 'Gestão de consumo (Duty Cycling)',
      detail: 'Para prolongar autonomia em bateria, o MCU regressa a deep sleep entre janelas de leitura ou transmissão.',
    },
  ],
  protocolsAndStandards: [
    { name: 'I²C-bus Specification (NXP)', scope: 'Barramento série síncrono de 2 fios', relevance: 'Interface predominante para sensores de baixo/médio débito em placa.' },
    { name: 'ISO 11898 (CAN Bus)', scope: 'Comunicação diferencial robusta', relevance: 'Padrão automóvel e industrial altamente imune a interferências.' },
    { name: 'IEC 62133 / UN 38.3', scope: 'Segurança e transporte de baterias de lítio', relevance: 'Referências fundamentais para manuseamento seguro de células Li-Ion.' },
  ],
  technicalExamples: [
    {
      title: 'Dimensionamento de filtro RC passa-baixo e dissipação LDO vs. Buck',
      language: 'python',
      origin: 'oficial',
      code: `import math

# Filtro RC passa-baixo: R = 10 kOhm, C = 100 nF
R, C = 10_000, 100e-9
fc = 1.0 / (2 * math.pi * R * C)
print(f"Frequência de corte (-3 dB): {fc:.2f} Hz")

# Alimentar circuito de 3,3 V @ 500 mA a partir de bateria 12 V:
v_in, v_out, i_out = 12.0, 3.3, 0.5
p_ldo_heat = (v_in - v_out) * i_out
p_out = v_out * i_out
eff_ldo = p_out / (v_in * i_out) * 100

# Comparação com conversor Buck @ 90% eficiência:
p_buck_in = p_out / 0.90
p_buck_heat = p_buck_in - p_out
print(f"LDO: dissipa {p_ldo_heat:.2f} W (eficiência {eff_ldo:.1f}%)")
print(f"Buck (90%): dissipa {p_buck_heat:.2f} W")`,
      explanation: 'Demonstra porque um regulador linear LDO desperdiça 4,35 W em calor numa queda de 12 V → 3,3 V a 500 mA, enquanto um Buck desperdiça apenas ~0,18 W.',
    },
  ],
  practicalCases: [
    {
      title: 'Comunicação I²C instável e falhas intermitentes em protótipo com cabo longo',
      context: 'Um sensor ambiental funciona perfeitamente na banca de testes mas devolve erros NACK e leituras corrompidas quando montado numa caixa com 1,5 m de cabo.',
      analysisSteps: [
        'Avaliar a capacitância parasita do cabo: I²C foi concebido para curtas distâncias em PCB (não metros), onde a capacitância arredonda os flancos de subida.',
        'Observar os sinais SDA/SCL no osciloscópio e confirmar o valor das resistências de pull-up.',
        'Substituir a ligação de longa distância por interface diferencial (ex.: CAN/RS-485) ou colocar o MCU junto ao sensor.',
      ],
      outcome: 'A migração para barramento diferencial ou redução da ligação I²C eliminou integralmente os erros de transmissão.',
      legalSecurityNote: 'Ao inspecionar circuitos alimentados por baterias Li-Ion/LiPo, usar equipamento de proteção, verificar ausência de inchaço/curto-circuito e evitar perfuração ou sobreaquecimento das células.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a7m1-daq',
      title: 'Cadeia típica de aquisição de sinal em sistema embebido',
      caption: 'Do fenómeno físico à representação digital fiável.',
      layout: 'flow',
      nodes: [
        { id: 'sens', label: 'Sensor / Transdutor', sublabel: 'Físico → mV / Corrente', tone: 'default' },
        { id: 'amp', label: 'Condicionamento', sublabel: 'Op-Amp + Filtro anti-aliasing', tone: 'primary' },
        { id: 'adc', label: 'ADC', sublabel: 'Amostragem + Quantização', tone: 'accent' },
        { id: 'mcu', label: 'MCU (STM32/ESP32)', sublabel: 'Processamento / Registo', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre barramentos UART, SPI, I²C e CAN',
      headers: ['Barramento', 'Fios de dados', 'Sincronismo', 'Velocidade típica', 'Uso ideal'],
      rows: [
        ['UART', '2 (TX, RX)', 'Assíncrono', 'Até ~Mbps (curto)', 'Consola debug, GPS, ligação 1-para-1'],
        ['SPI', '3 + CS por escravo', 'Síncrono (full-duplex)', 'Dezenas de MHz', 'Flash, ecrãs, ADCs rápidos em PCB'],
        ['I²C', '2 (SDA, SCL + pull-ups)', 'Síncrono (half-duplex)', '100 kHz – 400 kHz (1 MHz)', 'Múltiplos sensores em PCB curta'],
        ['CAN', '2 diferenciais (H/L)', 'Assíncrono robusto', 'Até 1 Mbps (FD superior)', 'Automóvel, industrial, longas distâncias com ruído'],
      ],
    },
    {
      title: 'Regulador linear (LDO) vs. comutado (Buck/Boost)',
      headers: ['Critério', 'LDO (Linear)', 'Buck / Boost (DC-DC comutado)'],
      rows: [
        ['Eficiência', 'Baixa se V_in >> V_out', 'Elevada (tipicamente 80–95%)'],
        ['Ruído de saída (Ripple)', 'Muito baixo', 'Moderado (exige filtragem/layout PCB)'],
        ['Aumento de tensão', 'Não (apenas reduz)', 'Sim (Boost / Buck-Boost)'],
        ['Uso preferencial', 'RF, áudio, analógico sensível', 'Baterias, correntes médias/altas'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Amplificador operacional', en: 'Operational Amplifier (Op-Amp)', definition: 'Circuito integrado de alto ganho usado em amplificação e filtragem analógica.' },
    { pt: 'Sistema de gestão de bateria', en: 'Battery Management System (BMS)', definition: 'Eletrónica de proteção, monitorização e balanceamento de células recarregáveis.' },
    { pt: 'Regulador de baixa queda', en: 'Low-Dropout Regulator (LDO)', definition: 'Regulador linear capaz de manter a saída estável com pequena diferença entre V_in e V_out.' },
    { pt: 'Unidade de medida inercial', en: 'Inertial Measurement Unit (IMU)', definition: 'Conjunto de sensores (acelerómetro/giroscópio e opcionalmente magnetómetro).' },
    { pt: 'Resistência de elevação', en: 'Pull-up Resistor', definition: 'Resistência que fixa um nível lógico alto definido em linhas open-drain como I²C.' },
  ],
  commonErrors: [
    {
      misconception: 'Ligar vários dispositivos I²C sem resistências de pull-up.',
      correction: 'As linhas SDA e SCL são open-drain/open-collector — só puxam o sinal para 0 V. Sem pull-ups para Vcc, a linha nunca regressa de forma limpa ao nível lógico alto.',
      examTip: 'Identifica sempre «2 fios + pull-ups obrigatórios» como assinatura do I²C.',
    },
    {
      misconception: 'Considerar que um conversor Buck é sempre melhor que um LDO.',
      correction: 'Em termos térmicos e de autonomia sim, mas o ruído de comutação pode degradar circuitos de áudio, pré-amplificadores ou recetores RF sensíveis. Em projetos de baixo ruído usa-se frequentemente Buck seguido de LDO.',
      examTip: 'Associa LDO → baixo ruído / dissipação térmica; Buck → eficiência / ripple EMI.',
    },
  ],
  summary: [
    'Leis de Ohm/Kirchhoff, passivos, semicondutores e Op-Amps constituem a base de todo o condicionamento de sinal.',
    'UART, SPI, I²C e CAN respondem a requisitos distintos de velocidade, distância, fios e imunidade a ruído.',
    'Em energia portátil, baterias Li-Ion exigem BMS adequado; combinar Buck (eficiência) com LDO (baixo ruído) é prática comum.',
    'Transdutores requerem condicionamento e filtragem anti-aliasing antes da conversão ADC.',
  ],
  consolidationQuestions: [
    {
      id: 'a7m1-q1',
      kind: 'tecnica',
      question: 'Calcule a frequência de corte de um filtro RC passa-baixo com R = 1 kΩ e C = 100 nF.',
      expectedPoints: [
        'Aplicar f_c = 1 / (2π · R · C).',
        'R · C = 1000 × 10⁻⁷ = 10⁻⁴ s.',
        'f_c ≈ 1 / (6,2832 × 10⁻⁴) ≈ 1591,5 Hz (~1,59 kHz).',
      ],
    },
    {
      id: 'a7m1-q2',
      kind: 'desenvolvimento',
      question: 'Compare I²C, SPI e CAN quanto a topologia, imunidade a ruído e cenários típicos de aplicação.',
      expectedPoints: [
        'I²C: 2 fios open-drain + pull-ups, curto alcance em PCB, múltiplos sensores lentos/médios.',
        'SPI: 4+ fios push-pull síncrono, full-duplex de alta velocidade em PCB.',
        'CAN: par diferencial 120 Ω, elevada imunidade EMI e arbitragem por prioridade para ambientes ruidosos e distâncias maiores.',
      ],
    },
  ],
  references: [
    {
      title: 'The Art of Electronics (3rd Edition)',
      source: 'Paul Horowitz & Winfield Hill (Cambridge University Press)',
      category: 'livro_referencia',
      detail: 'Referência clássica de eletrónica analógica, digital, alimentação e condicionamento de sinal.',
    },
    {
      title: 'ISO 11898 — Road vehicles — Controller area network (CAN)',
      source: 'ISO',
      category: 'norma',
      detail: 'Especificação internacional do barramento diferencial CAN.',
    },
    {
      title: 'IEC 62133 — Safety requirements for portable sealed secondary lithium cells',
      source: 'IEC',
      category: 'norma',
      detail: 'Requisitos de segurança para células e baterias de lítio.',
    },
  ],
};
