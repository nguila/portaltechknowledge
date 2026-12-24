import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A4_M1: TechnicalManualModule = {
  id: 'a4-m1',
  code: 'A4-M1',
  areaNumber: 4,
  title: 'Fundamentos de Comunicações e Redes Fixas/Transporte',
  subtitle: 'Espetro eletromagnético, capacidade de canal, multiplexagem, modulação, transporte ótico/MPLS e acesso fixo',
  status: 'completo',
  estimatedReadingMinutes: 46,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 4 — Telecomunicações): fundamentos de telecomunicações, espetro, modulação/multiplexagem e arquiteturas de redes fixas e de transporte.',
  relatedPecArea: 4,
  introduction: [
    'As telecomunicações constituem a infraestrutura crítica sobre a qual operam serviços de voz, dados, vídeo e sinalização de emergência e segurança pública. Para o Especialista de Polícia Científica (EPC), compreender desde a física da propagação e os limites teóricos de capacidade de canal até às arquiteturas de transporte ótico (DWDM/OTN), encaminhamento por etiquetas (MPLS/SR) e acesso fixo (xDSL, HFC, GPON/XGS-PON) é essencial para interpretar topologias de operadores, avaliar limitações de largura de banda e fundamentar pareceres técnicos.',
    'O desempenho de qualquer ligação de telecomunicações é governado por limites físicos bem definidos — atenuação, ruído térmico, interferência, dispersão e largura de banda disponível — sintetizados pelos teoremas de Nyquist e Shannon-Hartley. Este módulo liga esses fundamentos matemáticos às tecnologias concretas de multiplexagem, modulação e comutação utilizadas hoje nas redes de núcleo, metro e acesso.',
  ],
  learningObjectives: [
    'Interpretar a organização do espetro eletromagnético e relacionar frequência, comprimento de onda, atenuação e propagação com aplicações de telecomunicações.',
    'Aplicar os teoremas de Nyquist (canais sem ruído) e de Shannon-Hartley (canais com ruído AWGN) para calcular taxas binárias máximas e compreender compromissos SNR vs. largura de banda.',
    'Distinguir técnicas de multiplexagem (TDM, FDM, CDMA, OFDM, WDM) e famílias de modulação analógica (AM, FM, PM) e digital (ASK, FSK, PSK, QAM).',
    'Explicar o funcionamento das camadas de transporte ótico e de pacotes (DWDM, OTN, MPLS e Segment Routing).',
    'Comparar arquiteturas de acesso fixo (xDSL, HFC/DOCSIS, GPON e XGS-PON) quanto à topologia, simetria, partilha de meio e diagnóstico.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Espetro eletromagnético e propagação',
      origin: 'oficial',
      body: 'A relação fundamental entre velocidade de propagação da luz no vácuo (c ≈ 3 × 10⁸ m/s), frequência (f) e comprimento de onda (λ) é λ = c / f. A atenuação em espaço livre aumenta com a frequência, enquanto a largura de banda disponível em absoluto tende a ser maior em bandas mais elevadas.',
      bulletPoints: [
        'Bandas baixas/médias (LF, MF, HF, VHF, UHF): maior alcance e penetração em obstáculos; menor largura de banda contígua (ex.: rádio, PMR, cobertura móvel rural).',
        'SHF / EHF (micro-ondas e ondas milimétricas): elevada capacidade de transmissão e antenas compactas; maior atenuação por chuva, folhagem e paredes.',
        'Janelas óticas em fibra monomodo (SMF): 1260–1675 nm (bandas O, E, S, C, L), sendo a banda C (1530–1565 nm) dominante em DWDM por baixa atenuação (~0,2 dB/km) e compatibilidade com amplificadores EDFA.',
      ],
    },
    {
      heading: 'Decibel (dB), dBm e SNR',
      origin: 'oficial',
      body: 'Grandezas de potência e atenuação expressam-se em escala logarítmica para simplificar somas e subtrações em cadeias de transmissão (orçamento de ligação).',
      bulletPoints: [
        'dB (relativo): 10·log₁₀(P₂/P₁) para potência; 20·log₁₀(V₂/V₁) para tensão em impedância constante.',
        'dBm (absoluto): 10·log₁₀(P / 1 mW). Exemplo: 0 dBm = 1 mW; +30 dBm = 1 W; −30 dBm = 1 µW.',
        'SNR (Signal-to-Noise Ratio): razão entre potência do sinal útil e potência do ruído no recetor; SNR(dB) = P_sinal(dBm) − P_ruído(dBm).',
      ],
    },
    {
      heading: 'Capacidade de canal: Nyquist e Shannon-Hartley',
      origin: 'oficial',
      body: 'Dois resultados clássicos delimitam a taxa binária máxima teórica num canal de largura de banda B (em Hz).',
      bulletPoints: [
        'Nyquist (canal ideal sem ruído): C = 2 · B · log₂(M) bit/s, onde M é o número de níveis discretos de sinalização (símbolos).',
        'Shannon-Hartley (canal com ruído aditivo gaussiano branco, AWGN): C = B · log₂(1 + SNR_linear) bit/s, onde SNR_linear = 10^(SNR_dB / 10).',
        'A eficiência espetral mede-se em bit/s/Hz e permite comparar tecnologias independentemente da largura de canal.',
      ],
    },
    {
      heading: 'Multiplexagem: partilha de meio físico',
      origin: 'oficial',
      body: 'A multiplexagem permite transportar múltiplos fluxos independentes sobre um único meio físico (cobre, fibra ou rádio) sem interferência destrutiva.',
      bulletPoints: [
        'TDM (Time-Division Multiplexing): divisão temporal em ranhuras (slots) síncronas ou estatísticas (ex.: PDH/E1, SDH, uplink PON).',
        'FDM (Frequency-Division Multiplexing): atribuição de bandas de frequência separadas com bandas de guarda.',
        'WDM (Wavelength-Division Multiplexing): equivalente ótico do FDM — múltiplos comprimentos de onda na mesma fibra (CWDM e DWDM).',
        'CDMA (Code-Division Multiple Access): partilha simultânea de tempo e frequência através de códigos ortogonais/pseudoaleatórios.',
        'OFDM (Orthogonal Frequency-Division Multiplexing): divisão em múltiplas subportadoras estreitas mutuamente ortogonais, resistente a multipercurso e seletividade em frequência (xDSL/DMT, Wi-Fi, LTE, 5G NR).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Modulação analógica e digital',
      origin: 'oficial',
      body: 'Modular consiste em fazer variar amplitude, frequência ou fase de uma portadora em função do sinal de informação (analógico ou digital) para adequar o sinal às características do meio físico.',
      bulletPoints: [
        'Analógica: AM (amplitude; simples mas vulnerável ao ruído), FM (frequência; maior imunidade ao ruído à custa de maior largura de banda) e PM (fase).',
        'Digital básica: ASK (amplitude), FSK (frequência), PSK (fase — BPSK 1 bit/símbolo, QPSK 2 bits/símbolo).',
        'QAM (Quadrature Amplitude Modulation): combina variações simultâneas de amplitude e fase (ex.: 16-QAM = 4 bits/símbolo, 64-QAM = 6 bits/símbolo, 256-QAM = 8 bits/símbolo, 1024-QAM = 10 bits/símbolo). Quanto maior a ordem M, maior a eficiência espetral, mas menor a distância entre símbolos na constelação e maior a SNR exigida.',
        'Modulação e codificação adaptativa (AMC): em sistemas reais (LTE, 5G, DOCSIS, Wi-Fi), o emissor ajusta o esquema MCS dinamicamente consoante a qualidade instantânea do canal.',
      ],
    },
    {
      heading: 'Redes de transporte ótico: DWDM e OTN',
      origin: 'oficial',
      body: 'As redes de transporte de núcleo e metro agregam milhões de fluxos de clientes com elevada disponibilidade e baixa latência.',
      bulletPoints: [
        'DWDM (ITU-T G.694.1): espaçamento típico de 50 GHz ou 100 GHz (ou flex-grid) na banda C/L, permitindo dezenas ou mais de 80 canais óticos por fibra, cada um a 100G, 400G ou superior com deteção coerente.',
        'ROADM (Reconfigurable Optical Add-Drop Multiplexer): comuta comprimentos de onda diretamente no domínio ótico sem conversão ótico-elétrico-ótico (O-E-O).',
        'OTN (ITU-T G.709): designado como «digital wrapper», encapsula Ethernet, SDH ou Fibre Channel em contentores ODUk/OTUk, adicionando monitorização fim-a-fim (OAM) e correção de erros FEC (Forward Error Correction).',
        'Proteção ótica/multicamada: anéis e malhas com comutação de proteção (1+1, 1:1) para recuperar de cortes de fibra em dezenas de milissegundos.',
      ],
    },
    {
      heading: 'Transporte de pacotes: MPLS e Segment Routing (SR)',
      origin: 'oficial',
      body: 'Nas redes de pacotes de operador, o encaminhamento puramente IP salto-a-salto dificulta engenharia de tráfego, isolamento de serviços e convergência rápida. O MPLS e a sua evolução Segment Routing resolvem esses desafios.',
      bulletPoints: [
        'MPLS (RFC 3031): encaminha pacotes com base numa etiqueta curta (label) de 20 bits entre as camadas 2 e 3 (shim header). PEs (Provider Edge) classificam tráfego; routers P (Core) apenas trocam etiquetas (swap).',
        'Serviços MPLS comuns: L3VPN (RFC 4364, VRF + MP-BGP), L2VPN/EVPN (RFC 7432), engenharia de tráfego (RSVP-TE) e Fast Reroute (FRR < 50 ms).',
        'Segment Routing (SR-MPLS / SRv6 — RFC 8402): simplifica o plano de controlo removendo a necessidade de manter estado RSVP/LDP por túnel no núcleo; o caminho codifica-se numa pilha de segmentos (SIDs) inserida no nó de ingresso.',
      ],
    },
    {
      heading: 'Arquiteturas de acesso fixo: xDSL, HFC e PON (GPON/XGS-PON)',
      origin: 'oficial',
      body: 'A «última milha» (last mile) determina grande parte do desempenho percebido pelo utilizador final e apresenta desafios técnicos distintos consoante o meio físico.',
      bulletPoints: [
        'xDSL (ADSL2+, VDSL2, G.fast): sobre par de cobre entrançado telefónico; usa modulação DMT (variante de OFDM). A atenuação cresce rapidamente com a distância e com a frequência (efeito pelicular e diafonia/crosstalk).',
        'HFC (Hybrid Fiber-Coax / DOCSIS): fibra ótica até ao nó ótico de bairro e cabo coaxial até à habitação. Meio partilhado em árvore; DOCSIS 3.1/4.0 utiliza OFDM/OFDMA e QAM de ordem elevada.',
        'GPON (ITU-T G.984): rede ótica passiva ponto-multiponto (splitters óticos sem alimentação ativa). Tipicamente ~2,488 Gbit/s downstream (1490 nm) e ~1,244 Gbit/s upstream (1310 nm), partilhados entre até 32/64/128 ONTs com encriptação AES-128 no sentido descendente e TDMA com DBA (Dynamic Bandwidth Allocation) no sentido ascendente.',
        'XGS-PON (ITU-T G.9807.1): evolução simétrica 10 Gbit/s downstream (1577 nm) e 10 Gbit/s upstream (1270 nm), capaz de coexistir na mesma fibra com GPON via multiplexagem WDM.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Camadas de uma rede de operador',
      origin: 'oficial',
      body: 'Uma rede de telecomunicações pública estrutura-se em três planos/domínios hierárquicos que equilibram custo de acesso e capacidade de agregação.',
      bulletPoints: [
        'Acesso (Access): liga o equipamento do cliente (CPE/ONT/modem) ao nó do operador (DSLAM/MSAN, CMTS/CCAP, OLT).',
        'Agregação / Metro: concentra tráfego de múltiplos nós de acesso, aplica políticas QoS, BNG/BRAS (autenticação PPPoE/IPoE e atribuição IP/CGNAT) e encaminhamento redundante.',
        'Núcleo (Core / Backbone): interliga grandes centros de comutação e pontos de peering/IXP através de ligações DWDM/OTN e routers P de altíssima capacidade.',
      ],
    },
    {
      heading: 'Componentes críticos de uma rede FTTH/GPON',
      origin: 'oficial',
      body: 'Numa instalação GPON típica não existem elementos ativos entre a central e a casa do cliente, reduzindo custos de manutenção e pontos de falha elétrica.',
      bulletPoints: [
        'OLT (Optical Line Terminal): situada na central (CO); gere múltiplos portos PON, sincronização, DBA e plano de gestão (OMCI).',
        'ODN (Optical Distribution Network): fibras, juntas de fusão, armários de distribuição e splitters óticos passivos (ex.: 1:8 + 1:8 = 1:64).',
        'ONT/ONU (Optical Network Terminal/Unit): instalada no cliente; converte sinal ótico em Ethernet e implementa autenticação por número de série/PLOAM/OMCI.',
      ],
    },
    {
      heading: 'Planos de utilizador, controlo e gestão',
      origin: 'complementar',
      body: 'A separação lógica entre planos permite escalar e proteger adequadamente redes de transporte.',
      bulletPoints: [
        'Plano de dados/utilizador (Data/User Plane): encaminhamento rápido de pacotes ou comprimentos de onda de clientes.',
        'Plano de controlo (Control Plane): protocolos de encaminhamento, sinalização e proteção (IS-IS, OSPF, BGP, LDP/SR, GMPLS).',
        'Plano de gestão (Management Plane): monitorização, telemetria, configuração e alarmes (SNMPv3, NETCONF/RESTCONF, gNMI, OSS/BSS).',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Subida e autenticação de uma ONT em GPON',
      detail: 'A ONT liga-se, recebe o sinal broadcast downstream (1490 nm), identifica o OLT e aguarda uma janela de ranging (descoberta) em 1310 nm.',
    },
    {
      step: 2,
      title: 'Medição de atraso (Ranging) e equalização temporal',
      detail: 'Como diferentes clientes estão a distâncias diferentes da central, o OLT mede o tempo de ida e volta (RTT) e atribui um Equalization Delay para evitar colisões nas janelas TDMA upstream.',
    },
    {
      step: 3,
      title: 'Provisionamento OMCI e alocação dinâmica (DBA)',
      detail: 'Via OMCI (ONT Management and Control Interface), o OLT configura VLANs, T-CONTs, portas GEM e perfis de débito. O algoritmo DBA atribui ranhuras de tempo upstream consoante a procura real.',
    },
    {
      step: 4,
      title: 'Terminação no BNG/BRAS e encaminhamento no núcleo',
      detail: 'O tráfego Ethernet/VLAN segue da OLT para o BNG, onde o assinante é autenticado (PPPoE ou IPoE/DHCP), recebe IP público ou privado (CGNAT) e é encaminhado via MPLS/SR sobre OTN/DWDM até ao destino ou peering.',
    },
  ],
  protocolsAndStandards: [
    { name: 'ITU-T G.694.1 / G.709', scope: 'Grelha DWDM e hierarquia OTN', relevance: 'Normalização do transporte ótico de longa distância e proteção/FEC.' },
    { name: 'ITU-T G.984 (GPON) / G.9807.1 (XGS-PON)', scope: 'Acesso ótico passivo FTTH', relevance: 'Define camadas físicas, TDMA, encriptação downstream e OMCI.' },
    { name: 'ITU-T G.993.2 (VDSL2) / DOCSIS 3.1/4.0', scope: 'Acesso em cobre e cabo coaxial', relevance: 'Bases de banda larga xDSL e HFC com OFDM/OFDMA.' },
    { name: 'RFC 3031 (MPLS) / RFC 8402 (SR)', scope: 'Transporte de pacotes com etiquetas/segmentos', relevance: 'Base de VPNs L2/L3 de operador e engenharia de tráfego.' },
    { name: 'RFC 4364 (BGP/MPLS L3VPN) / RFC 7432 (EVPN)', scope: 'Serviços virtuais privados de operador', relevance: 'Isolamento de redes empresariais e públicas sobre infraestrutura partilhada.' },
  ],
  technicalExamples: [
    {
      title: 'Cálculo de Nyquist e Shannon-Hartley em Python',
      language: 'python',
      origin: 'oficial',
      code: `import math

def nyquist_bps(bandwidth_hz: float, levels: int) -> float:
    return 2.0 * bandwidth_hz * math.log2(levels)

def shannon_bps(bandwidth_hz: float, snr_db: float) -> float:
    snr_linear = 10.0 ** (snr_db / 10.0)
    return bandwidth_hz * math.log2(1.0 + snr_linear)

# Exemplo: canal de 20 MHz, 64-QAM (64 símbolos), SNR = 25 dB
bw = 20e6
print(f"Nyquist (64 níveis): {nyquist_bps(bw, 64) / 1e6:.2f} Mbit/s")
print(f"Shannon (SNR=25 dB): {shannon_bps(bw, 25) / 1e6:.2f} Mbit/s")

# Exemplo: canal de voz telefónico clássico (3,1 kHz), SNR = 30 dB
print(f"Voz (3,1 kHz, 30 dB): {shannon_bps(3100, 30) / 1e3:.2f} kbit/s")`,
      explanation: 'Demonstra porque a adição de níveis na modulação (Nyquist) não ultrapassa o limite fundamental imposto pelo ruído térmico/interferência (Shannon).',
    },
    {
      title: 'Orçamento de ligação ótica (Optical Power Budget) em GPON Classe B+',
      language: 'text',
      origin: 'oficial',
      code: `Potência Tx OLT (Classe B+, mínimo típico):  +1,5 dBm
Sensibilidade Rx ONT (mínimo típico):        -27,0 dBm
Orçamento máximo de perda (Loss Budget):      28,5 dB

Perdas estimadas no percurso (1490 nm):
  - Fibra SMF 5 km @ 0,35 dB/km:               1,75 dB
  - Splitter 1:64 (teórico ~18 dB + excesso): 20,50 dB
  - 4 conectores @ 0,5 dB:                     2,00 dB
  - 6 fusões @ 0,1 dB:                         0,60 dB
  - Margem de segurança/envelhecimento:        3,00 dB
Total de perdas estimadas:                    27,85 dB  (<= 28,5 dB -> VIÁVEL)

Sinal estimado no Rx ONT (sem margem):
  +1,5 - (1,75 + 20,50 + 2,00 + 0,60) = -23,35 dBm`,
      explanation: 'Cálculo prático essencial para validar se uma atenuação anómala num acesso FTTH se deve a curvatura excessiva de fibra, conector sujo ou degradação do emissor ótico.',
    },
  ],
  practicalCases: [
    {
      title: 'Análise de degradação intermitente num acesso FTTH',
      context: 'Um serviço crítico reporta quedas intermitentes e elevada perda de pacotes durante a tarde, enquanto outros clientes no mesmo porto PON relatam lentidão generalizada no sentido ascendente.',
      analysisSteps: [
        'Verificar na OLT os níveis Rx/Tx óticos de todas as ONTs do porto PON e identificar se existe uma ONT a emitir continuamente (rogue ONU) a colidir com as janelas TDMA.',
        'Comparar perdas óticas com o orçamento de ligação nominal (ex.: salto súbito de −20 dBm para −28 dBm após intervenção técnica).',
        'Inspecionar saturação no uplink da OLT e métricas de utilização DBA antes de culpar o meio físico.',
      ],
      outcome: 'Detetou-se uma ONT com defeito ótico a transmitir fora da sua janela TDMA e um conector com contaminação no armário de distribuição, degradando simultaneamente outros clientes do mesmo divisor passivo.',
      legalSecurityNote: 'Qualquer intervenção sobre infraestrutura de operador ou recolha de logs de gestão exige coordenação formal e documentação da data/hora (UTC), equipamento e hash de integridade dos ficheiros fornecidos.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a4m1-access-core',
      title: 'Arquitetura típica de rede fixa de operador',
      caption: 'Fluxo desde o equipamento terminal do cliente até ao núcleo DWDM/OTN e peering.',
      layout: 'flow',
      nodes: [
        { id: 'cpe', label: 'CPE / ONT', sublabel: 'Cliente (Ethernet/Wi-Fi)', tone: 'default' },
        { id: 'odn', label: 'ODN Passiva', sublabel: 'Fibra + Splitter 1:64', tone: 'primary' },
        { id: 'olt', label: 'OLT / MSAN', sublabel: 'Central (CO) / DBA', tone: 'primary' },
        { id: 'bng', label: 'BNG / Agregação', sublabel: 'PPPoE/IPoE · QoS · CGNAT', tone: 'accent' },
        { id: 'core', label: 'Core MPLS / SR', sublabel: 'Sobre OTN / DWDM', tone: 'success' },
      ],
    },
    {
      id: 'diag-a4m1-transport-stack',
      title: 'Empilhamento típico em redes de transporte',
      caption: 'Como os serviços IP/Ethernet assentam em encapsulamento de pacotes, digital wrapper e luz.',
      layout: 'layers',
      nodes: [
        { id: 'srv', label: 'Serviços / IP', sublabel: 'Internet, L3VPN, EVPN, VoIP', tone: 'success' },
        { id: 'mpls', label: 'MPLS / Segment Routing', sublabel: 'Etiquetas, FRR, Engenharia de tráfego', tone: 'accent' },
        { id: 'eth', label: 'Ethernet (10/100/400GbE)', sublabel: 'Tramas de transporte', tone: 'primary' },
        { id: 'otn', label: 'OTN (ITU-T G.709)', sublabel: 'Enquadramento, OAM, FEC', tone: 'warning' },
        { id: 'dwdm', label: 'DWDM / Fibra SMF', sublabel: 'Múltiplos λ na banda C/L', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre tecnologias de acesso fixo',
      headers: ['Tecnologia', 'Meio físico', 'Topologia', 'Simetria típica', 'Limitação principal'],
      rows: [
        ['xDSL (VDSL2)', 'Par de cobre', 'Ponto-a-ponto até DSLAM', 'Assimétrica', 'Distância e diafonia (crosstalk)'],
        ['HFC (DOCSIS)', 'Fibra + coaxial', 'Árvore partilhada', 'Tradicionalmente assimétrica', 'Partilha de espetro e ruído no retorno'],
        ['GPON', 'Fibra SMF passiva', 'Ponto-multiponto (até 1:64/128)', 'Assimétrica (~2,5G / 1,25G)', 'Largura de banda partilhada por porto PON'],
        ['XGS-PON', 'Fibra SMF passiva', 'Ponto-multiponto', 'Simétrica (10G / 10G)', 'Custo de transição de ONTs e splitters'],
      ],
      note: 'Em GPON/XGS-PON, o tráfego downstream é broadcast para todas as ONTs do ramo; por isso a encriptação no sentido descendente (ex.: AES-128) é crítica.',
    },
    {
      title: 'Comparação entre técnicas de multiplexagem',
      headers: ['Técnica', 'Dimensão partilhada', 'Exemplo típico', 'Vantagem principal'],
      rows: [
        ['TDM', 'Tempo', 'E1/SDH, uplink GPON', 'Garantia determinística de ranhuras'],
        ['FDM', 'Frequência', 'Rádio analógico, cabos tradicionais', 'Simplicidade e baixa latência fixa'],
        ['WDM', 'Comprimento de onda', 'DWDM/CWDM em fibra', 'Multiplicação massiva de capacidade por fibra'],
        ['CDMA', 'Código', '3G UMTS', 'Resistência a interferência e partilha suave'],
        ['OFDM', 'Subportadoras ortogonais', 'VDSL2, Wi-Fi, LTE, 5G NR', 'Robustez a multipercurso e elevada eficiência espetral'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Largura de banda', en: 'Bandwidth', definition: 'Intervalo de frequências ocupado por um sinal ou suportado por um canal (Hz); no uso corrente de redes, também débito (bit/s).' },
    { pt: 'Relação sinal-ruído', en: 'Signal-to-Noise Ratio (SNR)', definition: 'Razão entre a potência do sinal útil e a potência de ruído presente no recetor, geralmente em dB.' },
    { pt: 'Atenuação', en: 'Attenuation', definition: 'Redução progressiva da potência do sinal ao propagar-se por um meio físico.' },
    { pt: 'Correção antecipada de erros', en: 'Forward Error Correction (FEC)', definition: 'Adição de bits redundantes que permite ao recetor detetar e corrigir erros sem pedir retransmissão.' },
    { pt: 'Divisor ótico passivo', en: 'Passive Optical Splitter', definition: 'Componente sem alimentação elétrica que divide a potência de um sinal ótico entre várias fibras.' },
    { pt: 'Nó de acesso ótico', en: 'Optical Line Terminal (OLT)', definition: 'Equipamento de central que agrega e controla os terminais óticos de cliente (ONT/ONU) numa rede PON.' },
    { pt: 'Comutação por etiquetas', en: 'Multiprotocol Label Switching (MPLS)', definition: 'Técnica de encaminhamento de pacotes através de etiquetas curtas de tamanho fixo para VPNs e engenharia de tráfego.' },
    { pt: 'Alocação dinâmica de largura de banda', en: 'Dynamic Bandwidth Allocation (DBA)', definition: 'Mecanismo usado em PON para distribuir janelas TDMA upstream conforme a procura instantânea de cada ONT.' },
  ],
  commonErrors: [
    {
      misconception: 'Aumentar o número de níveis QAM permite ultrapassar indefinidamente o limite de Shannon.',
      correction: 'Falso. O teorema de Nyquist assume um canal ideal sem ruído; na presença de ruído, o teorema de Shannon-Hartley fixa o limite absoluto para uma dada largura de banda e SNR.',
      examTip: 'Identifica sempre se o enunciado dá SNR (Shannon) ou apenas número de níveis M (Nyquist).',
    },
    {
      misconception: 'Confundir dB com dBm.',
      correction: 'dB é uma relação adimensional (ex.: ganho de +10 dB ou perda de −3 dB). dBm é potência absoluta referenciada a 1 mW (ex.: 0 dBm = 1 mW). Somam-se dB a dBm para obter dBm, mas nunca se somam dois valores em dBm diretamente.',
      examTip: 'Em orçamentos de ligação: Potência Rx (dBm) = Potência Tx (dBm) + Ganhos (dB) − Perdas (dB).',
    },
    {
      misconception: 'Assumir que uma ligação FTTH GPON de 1 Gbit/s é dedicada exclusivamente a um único cliente até à central.',
      correction: 'Em GPON típico, a fibra de tronco até ao splitter é partilhada entre até 32/64/128 clientes (ponto-multiponto). A capacidade dedicada até à central só existe em topologias ponto-a-ponto (P2P).',
      examTip: 'Distingue claramente FTTH P2P de FTTH GPON/XGS-PON (P2MP).',
    },
  ],
  summary: [
    'Os limites teóricos de transmissão dependem da largura de banda, da modulação e do ruído (Nyquist e Shannon-Hartley).',
    'A multiplexagem (TDM, FDM, CDMA, OFDM, WDM) permite rentabilizar o meio físico em diferentes domínios tecnológicos.',
    'O transporte moderno combina DWDM e OTN na camada ótica com MPLS e Segment Routing na camada de pacotes.',
    'Nas redes fixas de acesso, GPON e XGS-PON substituem progressivamente xDSL e HFC graças à baixa atenuação e elevada capacidade da fibra.',
  ],
  consolidationQuestions: [
    {
      id: 'a4m1-q1',
      kind: 'tecnica',
      question: 'Calcule a capacidade máxima teórica (Shannon-Hartley) de um canal de 10 MHz com SNR de 20 dB.',
      expectedPoints: [
        'Converter SNR de dB para linear: 10^(20/10) = 100.',
        'Aplicar C = B · log₂(1 + SNR) = 10×10⁶ · log₂(101).',
        'log₂(101) ≈ 6,658, resultando em aproximadamente 66,58 Mbit/s.',
      ],
    },
    {
      id: 'a4m1-q2',
      kind: 'desenvolvimento',
      question: 'Explique as vantagens arquiteturais da transição de redes de transporte IP puras para MPLS/Segment Routing sobre OTN/DWDM.',
      expectedPoints: [
        'Escala ótica com DWDM (múltiplos λ por fibra) e monitorização/FEC com OTN (ITU-T G.709).',
        'Isolamento de serviços (L2VPN/EVPN, L3VPN) e convergência rápida (FRR < 50 ms).',
        'Simplificação do plano de controlo em Segment Routing eliminando estado por túnel no núcleo.',
      ],
    },
  ],
  references: [
    {
      title: 'ITU-T G.694.1 — Spectral grids for WDM applications: DWDM frequency grid',
      source: 'International Telecommunication Union (ITU-T)',
      category: 'norma',
      detail: 'Define a grelha espetral DWDM utilizada em transporte ótico de longa distância.',
    },
    {
      title: 'ITU-T G.709 — Interfaces for the optical transport network',
      source: 'ITU-T',
      category: 'norma',
      detail: 'Especificação do enquadramento OTN, OAM e FEC.',
    },
    {
      title: 'ITU-T G.984 / G.9807.1 — GPON e XGS-PON',
      source: 'ITU-T',
      category: 'norma',
      detail: 'Normas oficiais para redes de acesso ótico passivo gigabit e 10G simétrico.',
    },
    {
      title: 'RFC 3031 — Multiprotocol Label Switching Architecture',
      source: 'IETF',
      category: 'norma',
      detail: 'Arquitetura fundamental de comutação por etiquetas.',
    },
    {
      title: 'RFC 8402 — Segment Routing Architecture',
      source: 'IETF',
      category: 'norma',
      detail: 'Fundamentos do encaminhamento por segmentos SR-MPLS e SRv6.',
    },
  ],
};
