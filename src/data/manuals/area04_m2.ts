import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A4_M2: TechnicalManualModule = {
  id: 'a4-m2',
  code: 'A4-M2',
  areaNumber: 4,
  title: 'Redes Móveis (2G–5G), IMS/VoIP e PMR/TETRA (SIRESP)',
  subtitle: 'Arquitetura celular e sinalização, identificadores móveis, comunicações IMS/VoIP e redes críticas PMR/TETRA',
  status: 'completo',
  estimatedReadingMinutes: 50,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 4 — Telecomunicações): evolução 2G–5G, sinalização SS7/Diameter/SBA, identificadores móveis, VoIP/IMS, TETRA e rede SIRESP.',
  relatedPecArea: 4,
  introduction: [
    'As redes móveis públicas (2G a 5G) e as redes móveis profissionais privadas (PMR/TETRA, como a rede SIRESP em Portugal) suportam comunicações críticas de cidadãos, empresas e forças de segurança. Para o EPC, dominar a evolução arquitetural, os identificadores permanentes e temporários de subscritores/terminais, a sinalização inter-operadores e as características de voz sobre IP (IMS/VoIP) é indispensável para analisar registos de comunicações, avaliar vulnerabilidades e colaborar em cenários de emergência.',
    'Este módulo diferencia rigorosamente os planos de acesso rádio (RAN) e de núcleo (Core) desde o GSM até ao 5G Standalone, aprofunda os protocolos SIP/SDP/RTP/SRTP usados em IMS/VoIP e apresenta a arquitetura técnica das comunicações TETRA utilizadas por entidades de emergência e segurança.',
  ],
  learningObjectives: [
    'Descrever a evolução 2G (GSM) → 3G (UMTS) → 4G (LTE/EPC) → 5G (SA/NSA) quanto à arquitetura RAN, núcleo e sinalização (SS7, Diameter, HTTP/2 SBA).',
    'Distinguir os identificadores IMEI, IMSI, MSISDN, TMSI/GUTI, SUPI e SUCI e o papel de cada um na privacidade e na identificação técnica.',
    'Explicar o funcionamento de uma chamada VoIP/IMS através de SIP, SDP, RTP e SRTP (incluindo VoLTE e VoNR).',
    'Caracterizar redes PMR/TETRA (TDMA 4 slots, modos TMO e DMO, chamadas de grupo, encriptação) e o papel da rede SIRESP em Portugal.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Identificadores fundamentais em redes móveis',
      origin: 'oficial',
      body: 'Uma comunicação móvel associa simultaneamente um equipamento físico, um contrato/identidade de assinante e uma localização temporária na rede.',
      bulletPoints: [
        'IMEI (International Mobile Equipment Identity): identifica o equipamento/terminal físico (15 dígitos; inclui TAC — Type Allocation Code que identifica fabricante/modelo — e dígito de controlo Luhn).',
        'IMSI (International Mobile Subscriber Identity): identifica permanentemente o subscritor no cartão SIM/eSIM (MCC + MNC + MSIN).',
        'MSISDN (Mobile Station International Subscriber Directory Number): número telefónico público associado à subscrição (pode mudar por portabilidade mantendo-se distinto do IMSI).',
        'TMSI / GUTI: identificadores temporários atribuídos pela rede para evitar transmitir o IMSI em texto claro no interface rádio.',
        'SUPI / SUCI (5G): o SUPI (Subscription Permanent Identifier, frequentemente baseado no IMSI) é cifrado no próprio terminal com a chave pública da operadora, originando o SUCI (Subscription Concealed Identifier), mitigando ataques de IMSI-catcher no 5G.',
      ],
    },
    {
      heading: 'Evolução de gerações e separação de arquiteturas',
      origin: 'oficial',
      body: 'A evolução celular transitou de comutação de circuitos (voz dedicada) para arquiteturas integralmente baseadas em IP e funções virtualizadas/nativas em nuvem.',
      bulletPoints: [
        '2G (GSM/GPRS/EDGE): acesso TDMA/FDMA; voz por comutação de circuitos (MSC/VLR) e dados por pacotes (SGSN/GGSN); sinalização SS7. Atenção: autenticação apenas unilateral (rede verifica o SIM, não o inverso).',
        '3G (UMTS/HSPA): acesso WCDMA; autenticação mútua (USIM/AKA); mantém núcleo duplo CS+PS.',
        '4G (LTE/EPC): acesso OFDMA (downlink) / SC-FDMA (uplink); núcleo EPC totalmente IP (MME, HSS, S-GW, P-GW, PCRF); sinalização Diameter. Voz sobre LTE via IMS (VoLTE).',
        '5G (NR / 5GC): acesso 5G NR com beamforming e Massive MIMO; modo NSA (Non-Standalone, ancorado em EPC 4G) vs. SA (Standalone, núcleo 5GC nativo em cloud com SBA — Service-Based Architecture).',
      ],
    },
    {
      heading: 'Sinalização inter-redes: SS7, Diameter e 5G SBA',
      origin: 'oficial',
      body: 'A sinalização transporta informação de controlo (autenticação, mobilidade, roaming, encaminhamento de chamadas e SMS), separada do conteúdo de voz/dados.',
      bulletPoints: [
        'SS7 (2G/3G — SIGTRAN sobre IP): usado historicamente para roaming e encaminhamento; concebido num modelo de confiança fechada entre operadores, apresentando riscos conhecidos de abuso (ex.: consulta indevida de localização ou interceção de SMS) se não existir filtragem de fronteira.',
        'Diameter (4G — RFC 6733): substituiu SS7 no EPC (interfaces S6a, Gx, etc.) sobre TCP/SCTP; também exige firewalls de sinalização inter-operadores.',
        '5G SBA (HTTP/2 + JSON + REST/TLS + OAuth 2.0): funções de núcleo (AMF, SMF, UPF, UDM, AUSF, NRF, PCF) comunicam através de APIs padronizadas e protegidas por SEPP (Security Edge Protection Proxy) em fronteiras de roaming.',
      ],
    },
    {
      heading: 'Conceito de Network Slicing e 5G UPF',
      origin: 'complementar',
      body: 'No 5G SA, o plano de controlo (AMF/SMF) separa-se integralmente do plano de utilizador (CUPS — Control and User Plane Separation), permitindo colocar o UPF (User Plane Function) próximo da periferia (edge) para baixa latência e criar «fatias» lógicas dedicadas (slices) para eMBB, URLLC ou comunicações críticas.',
    },
  ],
  deepExplanation: [
    {
      heading: 'Arquitetura IMS e protocolos VoIP (SIP, SDP, RTP, SRTP)',
      origin: 'oficial',
      body: 'O IMS (IP Multimedia Subsystem) é a arquitetura normalizada pelo 3GPP para fornecer serviços multimédia (voz, vídeo, mensagens) sobre redes IP, incluindo VoLTE e VoNR.',
      bulletPoints: [
        'SIP (Session Initiation Protocol — RFC 3261): sinalização de aplicação baseada em texto (semelhante a HTTP) para criar, modificar e terminar sessões (métodos INVITE, ACK, BYE, REGISTER, OPTIONS).',
        'SDP (Session Description Protocol — RFC 8866): transportado no corpo SIP para negociar codecs (ex.: AMR-WB, EVS, Opus), endereços IP e portas UDP de média.',
        'RTP / RTCP (RFC 3550): transporte de média em tempo real sobre UDP (sem retransmissões que agravariam a latência). O RTCP monitoriza jitter, perda de pacotes e atraso.',
        'SRTP (RFC 3711): cifra e autentica os pacotes RTP; as chaves podem ser negociadas com segurança via TLS + SDES ou DTLS-SRTP.',
        'Nós principais IMS: P-CSCF (proxy de entrada, estabelece IPSec/TLS com o UE), I-CSCF (interrogador), S-CSCF (registo e execução de serviços) e HSS/UDM.',
      ],
    },
    {
      heading: 'PMR e norma TETRA',
      origin: 'oficial',
      body: 'As redes PMR (Professional Mobile Radio) destinam-se a utilizadores operacionais que necessitam de criação de chamada ultrarrápida (tipicamente < 300 ms), chamadas de grupo, prioridade/preempção e resiliência.',
      bulletPoints: [
        'Modulação e acesso TETRA: TDMA com 4 ranhuras temporais por portadora de 25 kHz, modulação π/4-DQPSK (débito bruto de 36 kbit/s por portadora).',
        'TMO (Trunked Mode Operation): comunicação suportada pela infraestrutura de estações base (SwMI — Switching and Management Infrastructure), permitindo cobertura nacional, despachos e chamadas de grupo entre regiões.',
        'DMO (Direct Mode Operation): comunicação direta rádio-a-rádio sem infraestrutura, essencial em túneis, caves ou colapso total da rede.',
        'Segurança TETRA: autenticação mútua e encriptação da interface aérea (AIE) com algoritmos TEA1–TEA4 (e evoluções mais recentes de encriptação mais forte), podendo ainda existir encriptação fim-a-fim (E2EE) gerida pela organização utilizadora.',
        'Funções críticas: Push-to-Talk (PTT), chamada de emergência prioritária, escuta ambiente autorizada, DGNA (Dynamic Group Number Assignment) e SDS (Short Data Service).',
      ],
    },
    {
      heading: 'A rede SIRESP em Portugal',
      origin: 'oficial',
      body: 'O SIRESP (Sistema Integrado de Redes de Emergência e Segurança de Portugal) é a rede nacional de comunicações móveis de emergência e segurança pública baseada na norma TETRA.',
      bulletPoints: [
        'Integra forças e serviços de segurança, proteção civil, bombeiros e emergência médica numa infraestrutura comum com grupos operacionais isolados e interoperáveis em cenários de catástrofe.',
        'Suporta modos TMO e DMO, gateways/repetidores táticos e estações móveis de reforço para zonas sem cobertura fixa.',
        'Na análise de telecomunicações em Portugal, não se deve confundir o SIRESP (rede PMR/TETRA dedicada a emergência e segurança) com as redes móveis públicas comerciais (2G–5G).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Componentes do núcleo 5G (5GC — Standalone)',
      origin: 'oficial',
      body: 'A arquitetura baseada em serviços (SBA) modulariza o núcleo em funções de rede especializadas.',
      bulletPoints: [
        'AMF (Access and Mobility Management Function): gere registo, autenticação inicial, mobilidade e estado de ligação do terminal.',
        'SMF (Session Management Function): cria/modifica sessões PDU, atribui IP e seleciona o UPF.',
        'UPF (User Plane Function): encaminha efetivamente os pacotes do utilizador e aplica QoS e recolha de uso/contabilização.',
        'AUSF / UDM / UDR: autenticação (5G-AKA) e gestão de dados de subscrição.',
        'NRF (Network Repository Function) e SEPP: descoberta dinâmica de serviços internos e proteção de sinalização em roaming.',
      ],
    },
    {
      heading: 'Elementos de uma infraestrutura TETRA',
      origin: 'oficial',
      body: 'A arquitetura TETRA separa claramente rádio, comutação central e consolas de comando.',
      bulletPoints: [
        'MS / Terminais (portáteis, móveis veiculares e fixos): operam em TMO/DMO; podem atuar como repetidores DMO.',
        'TBS (TETRA Base Station): assegura ligação rádio TDMA 4 slots e ligação à rede de comutação.',
        'SwMI (Switching and Management Infrastructure): gere chamadas de grupo, prioridades, mobilidade, autenticação e gestão de rede.',
        'Despacho (Dispatcher Consoles): estações de comando e controlo com gravação, visualização de grupos e gestão de emergências.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Estabelecimento de uma chamada VoLTE/IMS (SIP INVITE)',
      detail: 'O terminal A envia um pedido SIP INVITE (via P-CSCF sobre portadora dedicada IMS) contendo uma oferta SDP com os codecs suportados (ex.: EVS/AMR-WB) e porto RTP.',
    },
    {
      step: 2,
      title: 'Localização e alerta (180 Ringing)',
      detail: 'O S-CSCF encaminha o pedido para o terminal B. O B reserva recursos rádio com QoS garantido (5QI=1 no 5G ou QCI=1 no 4G) e responde com 183 Session Progress / 180 Ringing.',
    },
    {
      step: 3,
      title: 'Atendimento (200 OK + ACK)',
      detail: 'Ao atender, o B devolve 200 OK com a resposta SDP (codec selecionado). O A confirma com ACK, concluindo a sinalização SIP.',
    },
    {
      step: 4,
      title: 'Fluxo de média (RTP/SRTP)',
      detail: 'A voz codificada circula diretamente entre os extremos ou através de media gateways em pacotes RTP (ou SRTP quando cifrado) sobre UDP, monitorizada por RTCP.',
    },
  ],
  protocolsAndStandards: [
    { name: '3GPP TS 23.501 / TS 33.501', scope: 'Arquitetura e segurança 5G System (5GS)', relevance: 'Define SBA, CUPS, SUPI/SUCI e segurança entre redes (SEPP).' },
    { name: 'RFC 3261 (SIP) / RFC 8866 (SDP)', scope: 'Sinalização VoIP e IMS', relevance: 'Base de negociação de chamadas em VoIP empresarial, VoLTE e VoNR.' },
    { name: 'RFC 3550 (RTP) / RFC 3711 (SRTP)', scope: 'Transporte de média em tempo real', relevance: 'Áudio e vídeo sobre IP com opção de confidencialidade e integridade.' },
    { name: 'RFC 6733 (Diameter)', scope: 'Sinalização AAA no EPC 4G', relevance: 'Substituiu SS7 no núcleo 4G para mobilidade, políticas e contabilização.' },
    { name: 'ETSI EN 300 392 (TETRA V+D)', scope: 'Norma PMR TETRA (Voice plus Data)', relevance: 'Norma técnica base de redes críticas europeias, incluindo o SIRESP.' },
  ],
  technicalExamples: [
    {
      title: 'Cabeçalho típico de um pedido SIP INVITE com oferta SDP',
      language: 'text',
      origin: 'oficial',
      code: `INVITE sip:destino@ims.exemplo.pt SIP/2.0
Via: SIP/2.0/TLS 10.20.30.40:5061;branch=z9hG4bK-7891
From: <sip:origem@ims.exemplo.pt>;tag=a1b2c3
To: <sip:destino@ims.exemplo.pt>
Call-ID: 9f8e7d6c@ims.exemplo.pt
CSeq: 1 INVITE
Content-Type: application/sdp

v=0
o=- 123456 123456 IN IP4 10.20.30.40
s=Chamada de Voz
c=IN IP4 10.20.30.40
t=0 0
m=audio 49170 RTP/AVP 96 0
a=rtpmap:96 opus/48000/2
a=rtpmap:0 PCMU/8000`,
      explanation: 'Ilustra a separação entre sinalização (SIP: quem liga a quem e Call-ID) e negociação dos parâmetros de média (SDP: IP, porta UDP 49170 e codecs Opus ou G.711 PCMU).',
    },
    {
      title: 'Validação de dígito de controlo Luhn de um IMEI (15 dígitos)',
      language: 'python',
      origin: 'complementar',
      code: `def is_valid_imei(imei: str) -> bool:
    digits = [int(c) for c in imei if c.isdigit()]
    if len(digits) != 15:
        return False
    total = 0
    for i, d in enumerate(digits[:-1]):
        if i % 2 == 1:  # posições ímpares (index 0) duplicam-se
            doubled = d * 2
            total += doubled - 9 if doubled > 9 else doubled
        else:
            total += d
    check = (10 - (total % 10)) % 10
    return check == digits[-1]

print(is_valid_imei("490154203237518"))  # Exemplo normativo -> True`,
      explanation: 'O algoritmo de Luhn permite despistar erros de transcrição em números IMEI presentes em autos, pedidos técnicos ou relatórios de operadoras.',
    },
  ],
  practicalCases: [
    {
      title: 'Correlação entre IMEI, IMSI e MSISDN após troca de cartão SIM',
      context: 'Um equipamento móvel é utilizado em momentos distintos com dois cartões SIM diferentes e, posteriormente, um desses cartões é inserido num segundo terminal.',
      analysisSteps: [
        'Distinguir o identificador físico do equipamento (IMEI, primeiros 8 dígitos TAC para modelo) do identificador do subscritor (IMSI) e do número público (MSISDN).',
        'Construir uma linha temporal relacionando pares (IMEI ↔ IMSI) sem confundir número telefónico com identidade do dispositivo.',
        'Verificar eventuais incongruências de TAC (ex.: terminal que declara modelo incompatível com a capacidade rádio registada) como indício de possível adulteração.',
      ],
      outcome: 'O cruzamento permitiu demonstrar objetivamente a reutilização do mesmo equipamento físico entre subscrições distintas, respeitando o rigor da separação entre pessoa, cartão SIM e terminal.',
      legalSecurityNote: 'A identificação de IMEI, IMSI e MSISDN junto de operadores depende de autorização legal competente e observância estrita das regras processuais penais.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a4m2-5g-sba',
      title: 'Separação Plano de Controlo vs. Utilizador no 5G SA',
      caption: 'A sinalização HTTP/2 SBA está separada do caminho de dados de utilizador (UPF).',
      layout: 'flow',
      nodes: [
        { id: 'ue', label: 'UE (Terminal)', sublabel: 'SUCI cifrado', tone: 'default' },
        { id: 'gnb', label: 'gNB (5G NR)', sublabel: 'RAN', tone: 'primary' },
        { id: 'amf', label: 'AMF / SMF', sublabel: 'Controlo (HTTP/2 SBA)', tone: 'accent' },
        { id: 'upf', label: 'UPF', sublabel: 'Plano de Utilizador (IP)', tone: 'success' },
        { id: 'dn', label: 'Data Network', sublabel: 'Internet / IMS', tone: 'warning' },
      ],
    },
    {
      id: 'diag-a4m2-tetra-modes',
      title: 'Modos operacionais em TETRA (TMO vs. DMO)',
      caption: 'Comparação estrutural entre operação com infraestrutura central e comunicação direta.',
      layout: 'stack',
      nodes: [
        { id: 'tmo', label: 'TMO — Trunked Mode', sublabel: 'Terminal ↔ TBS ↔ SwMI ↔ Despacho / Outros grupos', tone: 'primary' },
        { id: 'dmo', label: 'DMO — Direct Mode', sublabel: 'Terminal ↔ Terminal (sem estação base; cobertura local)', tone: 'accent' },
        { id: 'gw', label: 'DMO Gateway', sublabel: 'Ponte temporária entre terminais em zona cega e a rede TMO', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação evolutiva 2G → 5G',
      headers: ['Geração', 'Acesso rádio', 'Sinalização núcleo', 'Identidade rádio', 'Voz nativa'],
      rows: [
        ['2G (GSM)', 'TDMA/FDMA', 'SS7', 'IMSI (inicial) / TMSI', 'Comutação de circuitos'],
        ['3G (UMTS)', 'WCDMA', 'SS7 / SIGTRAN', 'IMSI / TMSI', 'Comutação de circuitos'],
        ['4G (LTE)', 'OFDMA / SC-FDMA', 'Diameter', 'IMSI / GUTI', 'IMS / VoLTE (ou CSFB)'],
        ['5G (SA)', '5G NR (OFDM + Beamforming)', 'HTTP/2 + JSON (SBA)', 'SUCI cifrado / 5G-GUTI', 'IMS / VoNR (ou EPS Fallback)'],
      ],
    },
    {
      title: 'Comparação entre redes móveis comerciais e PMR/TETRA (SIRESP)',
      headers: ['Característica', 'Redes comerciais (4G/5G)', 'PMR/TETRA (SIRESP)'],
      rows: [
        ['Público-alvo', 'Mercado de massas e empresas', 'Emergência, segurança e proteção civil'],
        ['Tempo criação de chamada', 'Segundos (tipicamente 1–5 s)', 'Ultrarrápido (tipicamente < 300 ms)'],
        ['Chamadas de grupo / PTT', 'Limitado (requer soluções MCPTT)', 'Nativo e prioritário'],
        ['Operação sem cobertura fixa', 'Não (exceto serviços especiais D2D)', 'Sim, modo direto DMO'],
        ['Largura de banda de dados', 'Dezenas a centenas de Mbit/s', 'Baixa (voz e mensagens curtas SDS)'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Identificador internacional de equipamento móvel', en: 'International Mobile Equipment Identity (IMEI)', definition: 'Número único de 15 dígitos que identifica o terminal móvel físico.' },
    { pt: 'Identificador internacional de subscritor', en: 'International Mobile Subscriber Identity (IMSI)', definition: 'Identidade permanente do assinante gravada no SIM/USIM.' },
    { pt: 'Identificador oculto de subscrição (5G)', en: 'Subscription Concealed Identifier (SUCI)', definition: 'Versão cifrada do SUPI transmitida no rádio 5G para impedir identificação passiva do assinante.' },
    { pt: 'Modo direto (TETRA)', en: 'Direct Mode Operation (DMO)', definition: 'Comunicação direta entre terminais rádio TETRA sem intervenção de estações base.' },
    { pt: 'Modo tronco (TETRA)', en: 'Trunked Mode Operation (TMO)', definition: 'Operação TETRA gerida pela infraestrutura central (SwMI) e estações base.' },
    { pt: 'Subsistema multimédia IP', en: 'IP Multimedia Subsystem (IMS)', definition: 'Arquitetura 3GPP baseada em SIP para prestação de voz e multimédia sobre IP (VoLTE/VoNR).' },
  ],
  commonErrors: [
    {
      misconception: 'Confundir IMEI com IMSI ou assumir que um número de telefone (MSISDN) nunca se separa do terminal.',
      correction: 'IMEI = equipamento físico; IMSI = cartão SIM/eSIM (subscrição); MSISDN = número público. Qualquer um destes elementos pode variar independentemente.',
      examTip: 'Trata sempre IMEI, IMSI e MSISDN como entidades distintas com relações N:M ao longo do tempo.',
    },
    {
      misconception: 'Acreditar que o SIRESP usa LTE/5G comercial para o transporte rádio de voz operacional.',
      correction: 'O SIRESP baseia-se na norma PMR TETRA (TDMA 4 slots, portadoras de 25 kHz), otimizada para voz crítica, chamadas de grupo e modo direto DMO.',
      examTip: 'Associa SIRESP → PMR → TETRA (TMO/DMO, SDS, PTT).',
    },
    {
      misconception: 'Julgar que SIP transporta a voz da chamada.',
      correction: 'SIP apenas estabelece, modifica e termina a sessão (sinalização). O áudio circula via RTP (ou SRTP quando cifrado), habitualmente sobre UDP.',
      examTip: 'Sinalização = SIP/SDP; Média = RTP/SRTP.',
    },
  ],
  summary: [
    'A transição 2G→5G evoluiu de comutação de circuitos e SS7 para IP nativo, IMS, Diameter e, no 5G SA, SBA (HTTP/2) com encriptação de identidade (SUCI).',
    'IMEI, IMSI e MSISDN desempenham papéis distintos; a correlação correta evita falsas atribuições.',
    'O IMS/VoIP separa sinalização (SIP/SDP) de transporte de média (RTP/SRTP).',
    'As redes PMR/TETRA (como o SIRESP) privilegiam disponibilidade, chamadas de grupo instantâneas, prioridade e operação DMO em detrimento de elevados débitos de dados.',
  ],
  consolidationQuestions: [
    {
      id: 'a4m2-q1',
      kind: 'tecnica',
      question: 'De que forma o par SUPI/SUCI no 5G melhora a privacidade em comparação com o envio do IMSI em gerações anteriores?',
      expectedPoints: [
        'No 5G, o terminal cifra o identificador permanente (SUPI) usando a chave pública da rede doméstica.',
        'Transmite apenas o SUCI cifrado na interface rádio inicial.',
        'Impede a recolha passiva do identificador permanente por falsas estações base (IMSI-catchers).',
      ],
    },
    {
      id: 'a4m2-q2',
      kind: 'desenvolvimento',
      question: 'Compare uma chamada crítica em rede comercial 5G com uma chamada de grupo na rede TETRA (SIRESP), justificando a relevância dos modos TMO e DMO.',
      expectedPoints: [
        'Arquitetura dedicada vs. partilhada, tempo de estabelecimento e prioridade/preempção.',
        'TMO garante cobertura alargada e coordenação através da infraestrutura SwMI e consolas de despacho.',
        'DMO assegura continuidade operacional rádio-a-rádio sem estação base em zonas cegas ou catástrofes.',
      ],
    },
  ],
  references: [
    {
      title: '3GPP TS 23.501 & TS 33.501 — System Architecture and Security Architecture for 5GS',
      source: '3GPP',
      category: 'norma',
      detail: 'Especificações oficiais da arquitetura baseada em serviços e proteção SUPI/SUCI.',
    },
    {
      title: 'RFC 3261 (SIP), RFC 8866 (SDP), RFC 3550 (RTP), RFC 3711 (SRTP)',
      source: 'IETF',
      category: 'norma',
      detail: 'Base normativa dos protocolos VoIP e IMS.',
    },
    {
      title: 'RFC 6733 — Diameter Base Protocol',
      source: 'IETF',
      category: 'norma',
      detail: 'Protocolo AAA e sinalização utilizado no núcleo 4G/EPC.',
    },
    {
      title: 'ETSI EN 300 392 — Terrestrial Trunked Radio (TETRA); Voice plus Data (V+D)',
      source: 'ETSI',
      category: 'norma',
      detail: 'Norma europeia de comunicações PMR TETRA.',
    },
  ],
};
