import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A8_M1: TechnicalManualModule = {
  id: 'a8-m1',
  code: 'A8-M1',
  areaNumber: 8,
  title: 'Mecanismos de Fecho, Alarmes e CCTV/Acessos',
  subtitle: 'Cilindros e normas EN 1303/12209, alarmes EN 50131 (DEOL/anti-masking), CCTV IP/DORI/ONVIF e acessos OSDP/DESFire',
  status: 'completo',
  estimatedReadingMinutes: 44,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 8 — Segurança Física e Intrusão): anatomia defensiva de mecanismos de fecho (EN 1303/EN 12209), sistemas de alarme EN 50131, CCTV IP (ONVIF/DORI/NTP) e controlo de acessos (DESFire EV3, OSDP v2, fail-safe/fail-secure).',
  relatedPecArea: 8,
  introduction: [
    'A segurança física moderna baseia-se em defesa em profundidade (deter, detetar, atrasar, responder e documentar). Para o EPC, compreender a mecânica de cilindros e fechaduras certificadas, a supervisão elétrica de sensores de intrusão segundo a norma EN 50131, o dimensionamento ótico e a proteção de rede de sistemas CCTV IP, e a criptografia de protocolos de controlo de acessos é indispensável tanto para avaliar vulnerabilidades defensivas como para examinar sinais de intrusão ou manipulação.',
    'Este módulo adota uma perspetiva estritamente técnica e defensiva: explica o funcionamento interno dos componentes, os modos de falha comuns e os critérios normativos europeus (EN 1303, EN 12209, EN 50131, EN 62676-4).',
  ],
  learningObjectives: [
    'Descrever a anatomia de cilindros mecânicos (pin-tumbler, palhetas, discos) e interpretar as normas europeias EN 1303 (cilindros) e EN 12209 (fechaduras).',
    'Explicar graus de segurança, topologia DEOL (Double End-of-Line) e proteção anti-masking em sistemas de alarme segundo a EN 50131.',
    'Aplicar a métrica DORI (EN 62676-4), interoperabilidade ONVIF, segmentação em VLAN isolada, NTP e princípios RGPD em CCTV IP.',
    'Distinguir credenciais legadas inseguras de MIFARE DESFire EV3, OSDP v2 (sobre RS-485 cifrado) vs. Wiegand, e comportamentos fail-safe vs. fail-secure.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Anatomia de cilindros e fechaduras (perspetiva defensiva)',
      origin: 'oficial',
      body: 'Um cilindro europeu (Euro-profile) contém um rotor (plug) alojado num estator/corpo fixo, impedido de rodar pela linha de corte (shear line) enquanto a chave correta não alinhar os elementos de bloqueio.',
      bulletPoints: [
        'Pin-tumbler (pinos divididos): combina pinos de chave (key pins), contrapinos (driver pins) e molas. Proteções defensivas incluem pinos anti-picking (spool/serrated), pinos de aço temperado anti-furação e barras/rasgos anti-snap.',
        'Mecanismos alternativos: cilindros de discos (alta resistência a intempéries e manipulação simples) e fechaduras de palhetas/borboleta.',
        'Abertura não destrutiva vs. destrutiva (análise defensiva): peritos inspecionam microrriscos no canal da chave, alinhamento anormal, marcas em parafusos/escudos ou sinais de quebra do cilindro (snapping) para distinguir uso de chave, manipulação ou força.',
        'Escudos magnéticos/de segurança e barras anti-extração dificultam o acesso físico direto ao rotor.',
      ],
    },
    {
      heading: 'Normas europeias EN 1303 e EN 12209',
      origin: 'oficial',
      body: 'Permitem avaliar objetivamente o desempenho de ferragens mecânicas sem depender de designações comerciais vagas.',
      bulletPoints: [
        'EN 1303 (cilindros para fechaduras): classifica em código de 8 dígitos parâmetros como durabilidade, resistência ao fogo, segurança relacionada com a chave (número de combinações e proteção contra cópia) e resistência ao ataque (furação, extração, torção).',
        'EN 12209 (fechaduras e trincos operados mecanicamente): avalia resistência da caixa, do trinco/ferrolho, proteção contra arrombamento lateral/frontal, ciclos de utilização e corrosão.',
      ],
    },
    {
      heading: 'Sistemas de alarme contra intrusão (EN 50131)',
      origin: 'oficial',
      body: 'A série EN 50131 define requisitos de segurança em quatro graus (Grade 1 a Grade 4) consoante o risco esperado e a capacidade técnica do potencial intruso.',
      bulletPoints: [
        'Grade 1 (Baixo risco), Grade 2 (Baixo a médio — residencial/pequeno comércio), Grade 3 (Médio a alto — estabelecimentos comerciais/bens valiosos), Grade 4 (Alto risco — infraestruturas críticas, banca, cofres).',
        'Supervisão de zona DEOL (Double End-of-Line): utiliza duas resistências conhecidas na extremidade do sensor para distinguir 4 estados com apenas 2 fios: Repouso (normal), Alarme (intrusão), Tamper/Curto-circuito e Corte/Abertura de cabo.',
        'Anti-masking (exigido tipicamente a partir de Grade 3): deteta tentativa de tapar, pintar ou bloquear um detetor volumétrico (PIR/micro-ondas) durante o período desarmado.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'CCTV IP: DORI, ONVIF, rede isolada e sincronização temporal',
      origin: 'oficial',
      body: 'Instalar câmaras de alta resolução sem planeamento ótico, de rede ou de tempo produz frequentemente vídeo inutilizável como elemento técnico.',
      bulletPoints: [
        'DORI (IEC/EN 62676-4 — densidade em píxeis por metro, ppm): Detect (~25 ppm), Observe (~62 ppm), Recognize (~125 ppm) e Identify (~250 ppm). Só a densidade «Identify» permite tipicamente identificação facial/detalhe fiável à distância prevista.',
        'ONVIF (Open Network Video Interface Forum): perfis normalizados (ex.: Perfil S para streaming, Perfil G para gravação/edge storage, Perfil T para vídeo avançado/analytics) evitando dependência exclusiva de um fabricante.',
        'Higiene de rede: câmaras IP em VLAN isolada sem acesso direto à Internet, portas físicas protegidas (802.1X/desativadas), gestão via HTTPS/SSH e contas únicas (sem credenciais de fábrica).',
        'NTP (Network Time Protocol) e integridade: gravadores (NVR) e câmaras devem sincronizar via NTP em UTC com registo de hashes/assinaturas para que eventos cruzados com alarmes e acessos tenham linha temporal rigorosa.',
        'Conformidade RGPD: minimização de campos de visão para áreas públicas desnecessárias (máscaras de privacidade), prazos de conservação proporcionais, sinalização visível e acesso auditado.',
      ],
    },
    {
      heading: 'Controlo de acessos: credenciais, protocolos e segurança de pessoas',
      origin: 'oficial',
      body: 'Sistemas antigos de cartões e cablagem continuam muito difundidos e apresentam vulnerabilidades críticas conhecidas.',
      bulletPoints: [
        'Credenciais: cartões EM4100 (125 kHz) e MIFARE Classic (13,56 MHz, cifra Crypto-1 comprometida) são facilmente clonáveis. Recomendação moderna: MIFARE DESFire EV2/EV3 com autenticação mútua AES-128 e chaves diversificadas por cartão.',
        'Comunicação leitor ↔ controladora: Wiegand é unidirecional e em texto claro (suscetível a escuta/injeção no cabo). OSDP v2 (Open Supervised Device Protocol sobre RS-485) oferece comunicação bidirecional, supervisão ativa contra corte e canal seguro AES-128.',
        'Fail-Safe vs. Fail-Secure: Fail-Safe liberta a porta em caso de falha de energia (ex.: fechadura eletromagnética em vias de evacuação e segurança de vidas humanas). Fail-Secure mantém a porta trancada sem energia (ex.: salas técnicas/cofres com saída mecânica antipânico pelo interior).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Integração defensiva de camadas de segurança física',
      origin: 'oficial',
      body: 'Nenhum controlo isolado garante proteção total; os sistemas devem reforçar-se mutuamente.',
      bulletPoints: [
        'Barreira mecânica (EN 1303 / EN 12209 / portas certificadas): atrasa a entrada física.',
        'Deteção de intrusão (EN 50131, DEOL, contactos magnéticos, vibração, PIR+MW): alerta em segundos.',
        'Verificação visual (CCTV IP DORI, NTP, VLAN isolada) e auditoria de acessos (DESFire EV3 + OSDP v2): documentam e apoiam resposta.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Monitorização contínua de circuito DEOL',
      detail: 'A central de alarme mede continuamente a resistência da linha do detetor: por exemplo, R_eol em repouso, R_eol + R_alm em alarme, circuito aberto ou curto-circuito como tamper/falha.',
    },
    {
      step: 2,
      title: 'Autenticação segura de acesso (DESFire EV3 + OSDP)',
      detail: 'O leitor efetua autenticação mútua AES com o cartão DESFire EV3 e transmite o resultado cifrado via OSDP v2 para a controladora.',
    },
    {
      step: 3,
      title: 'Correlação temporal com CCTV IP',
      detail: 'Um evento de acesso ou alarme grava timestamp sincronizado por NTP (UTC) e dispara marcador de vídeo no NVR em VLAN dedicada.',
    },
  ],
  protocolsAndStandards: [
    { name: 'EN 1303 / EN 12209', scope: 'Cilindros e fechaduras mecânicas', relevance: 'Classificação objetiva de resistência mecânica, chave e durabilidade.' },
    { name: 'EN 50131 (Grades 1–4)', scope: 'Sistemas de alarme contra intrusão', relevance: 'Norma europeia de desempenho, supervisão DEOL e anti-masking.' },
    { name: 'EN 62676-4 (DORI) / ONVIF', scope: 'Sistemas de videovigilância (CCTV IP)', relevance: 'Dimensionamento de densidade de píxeis e interoperabilidade.' },
    { name: 'OSDP v2 (IEC 60839-11-5) / DESFire EV3', scope: 'Controlo de acessos seguro', relevance: 'Substituição de Wiegand e cartões clonáveis por AES-128.' },
  ],
  technicalExamples: [
    {
      title: 'Valores de resistência num circuito DEOL (Double End-of-Line) ilustrativo',
      language: 'text',
      origin: 'oficial',
      code: `Exemplo com R_EOL = 4,7 kOhm e R_Alarme = 4,7 kOhm (ligados na zona do detetor):

  Estado normal (repouso):        4,7 kOhm  -> OK (contacto de alarme fechado, tamper fechado)
  Alarme (detetor disparou):      9,4 kOhm  -> ALARME (R_EOL + R_Alarme em série)
  Curto-circuito nos fios:        ~0 Ohm    -> TAMPER / FALHA (tentativa de bypass)
  Cabo cortado / caixa aberta:    Infinito  -> TAMPER / FALHA`,
      explanation: 'Demonstra como duas resistências passivas junto ao detetor impedem anular um sensor simplesmente unindo ou cortando o cabo.',
    },
    {
      title: 'Estimativa rápida de densidade de píxeis (DORI) em Python',
      language: 'python',
      origin: 'oficial',
      code: `# Câmara Full HD (1920 px de largura horizontal) cobrindo uma cena de largura W metros
width_pixels = 1920
for scene_width_m in [4, 7.6, 15, 30, 75]:
    ppm = width_pixels / scene_width_m
    if ppm >= 250:
        dori = "Identify (>=250 ppm)"
    elif ppm >= 125:
        dori = "Recognize (>=125 ppm)"
    elif ppm >= 62:
        dori = "Observe (>=62 ppm)"
    elif ppm >= 25:
        dori = "Detect (>=25 ppm)"
    else:
        dori = "Abaixo de Detect"
    print(f"Largura cena={scene_width_m:4.1f} m -> {ppm:6.1f} ppm -> {dori}")`,
      explanation: 'Mostra que mesmo uma câmara 1080p deixa de atingir o nível «Identify» se cobrir uma fachada com mais de ~7,6 metros de largura.',
    },
  ],
  practicalCases: [
    {
      title: 'Falha de reconhecimento facial noturno apesar de câmara 4K',
      context: 'Uma câmara 4K montada com lente grande-angular numa esquina não permitiu identificar detalhes faciais num incidente noturno.',
      analysisSteps: [
        'Calcular a densidade de píxeis (ppm) real na distância do alvo: lente grande-angular espalha os píxeis por dezenas de metros, ficando abaixo de 250 ppm (Identify).',
        'Avaliar iluminação/IR e velocidade de obturação (motion blur em sujeitos em movimento com exposição lenta).',
        'Verificar o relógio do NVR: estava 14 minutos adiantado por ausência de servidor NTP interno.',
      ],
      outcome: 'Recomendaram-se câmaras dedicadas de corredor/porta com distância focal ajustada para ≥250 ppm, exposição mínima para movimento, VLAN isolada e NTP obrigatório.',
      legalSecurityNote: 'Qualquer recolha ou análise de CCTV deve observar os princípios de necessidade, proporcionalidade, integridade (hash na exportação) e enquadramento RGPD aplicável.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a8m1-defense-depth',
      title: 'Camadas de segurança física e eletrónica',
      caption: 'Integração entre atraso mecânico, deteção supervisionada e verificação auditável.',
      layout: 'layers',
      nodes: [
        { id: 'acc', label: 'Controlo de Acessos', sublabel: 'DESFire EV3 + OSDP v2 + Fail-Safe/Secure', tone: 'primary' },
        { id: 'cctv', label: 'CCTV IP (EN 62676-4)', sublabel: 'DORI · ONVIF · VLAN isolada · NTP', tone: 'accent' },
        { id: 'alm', label: 'Intrusão (EN 50131)', sublabel: 'DEOL · Anti-masking · Central redundante', tone: 'warning' },
        { id: 'mec', label: 'Barreiras Mecânicas', sublabel: 'Cilindros EN 1303 · Fechaduras EN 12209', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação Wiegand vs. OSDP v2',
      headers: ['Aspeto', 'Wiegand (legado)', 'OSDP v2 (moderno)'],
      rows: [
        ['Direção', 'Unidirecional (leitor → controladora)', 'Bidirecional (RS-485)'],
        ['Encriptação', 'Nenhuma (texto claro)', 'AES-128 (Secure Channel)'],
        ['Supervisão de cabo', 'Não deteta corte/desligação facilmente', 'Supervisão ativa contínua'],
        ['Distância típica', 'Limitada (~150 m)', 'Maior (padrão RS-485 até ~1200 m)'],
      ],
    },
    {
      title: 'Fail-Safe vs. Fail-Secure',
      headers: ['Tipo', 'Sem energia elétrica', 'Uso típico'],
      rows: [
        ['Fail-Safe', 'Destranca / liberta a porta', 'Vias de evacuação de incêndio, segurança de vidas'],
        ['Fail-Secure', 'Mantém-se trancada pelo exterior', 'Salas técnicas, cofres (com saída antipânico interior)'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Linha de corte (cilindro)', en: 'Shear Line', definition: 'Interface entre o rotor e o estator onde os pinos têm de alinhar para permitir a rotação da chave.' },
    { pt: 'Duplo fim de linha', en: 'Double End-of-Line (DEOL)', definition: 'Configuração de alarme com duas resistências que distingue repouso, alarme, corte e curto-circuito.' },
    { pt: 'Anti-mascaramento', en: 'Anti-Masking', definition: 'Função de sensores que deteta obstrução ou pintura intencional da lente/área sensível.' },
    { pt: 'Protocolo de dispositivo supervisionado aberto', en: 'Open Supervised Device Protocol (OSDP)', definition: 'Protocolo normalizado seguro (RS-485 + AES-128) entre leitores de acesso e controladoras.' },
    { pt: 'Falha segura (destranca)', en: 'Fail-Safe', definition: 'Fecho elétrico que liberta automaticamente a porta em caso de perda de alimentação.' },
  ],
  commonErrors: [
    {
      misconception: 'Achar que um cartão RFID 125 kHz ou MIFARE Classic é suficiente para áreas sensíveis por «não parecer copiável».',
      correction: 'Ambas as tecnologias legadas são trivialmente clonáveis em segundos com hardware comum. Em áreas críticas deve usar-se DESFire EV2/EV3 com chaves AES diversificadas e OSDP v2.',
      examTip: 'Identifica Crypto-1 / EM4100 / Wiegand como legados inseguros.',
    },
    {
      misconception: 'Confundir resolução total (ex.: 4K) com garantia de identificação facial (Identify).',
      correction: 'O que importa é a densidade angular/linear (píxeis por metro — ppm) à distância exata do sujeito, bem como iluminação e velocidade de obturação.',
      examTip: 'Memoriza a referência DORI aproximada: 25 / 62 / 125 / 250 ppm.',
    },
  ],
  summary: [
    'Normas EN 1303 e EN 12209 objetivam a resistência de cilindros e fechaduras mecânicas.',
    'A norma EN 50131 (Grades 1–4) estrutura deteção supervisionada via DEOL e proteção anti-masking.',
    'Em CCTV IP, o rigor técnico depende de DORI (ppm), ONVIF, VLAN isolada, NTP (UTC) e conformidade RGPD.',
    'No controlo de acessos moderno, DESFire EV3 e OSDP v2 substituem tecnologias legadas; fail-safe/fail-secure escolhe-se conforme risco de evacuação vs. segurança patrimonial.',
  ],
  consolidationQuestions: [
    {
      id: 'a8m1-q1',
      kind: 'tecnica',
      question: 'Que vantagem técnica oferece a supervisão DEOL face a um contacto normalmente fechado simples num sistema de alarme?',
      expectedPoints: [
        'Com duas resistências conhecidas junto ao sensor, a central mede resistência em vez de apenas continuidade.',
        'Permite distinguir estado normal, alarme real, curto-circuito intencional e corte/abertura de cabo.',
        'Dificulta ataques de sabotagem ou bypass da linha.',
      ],
    },
    {
      id: 'a8m1-q2',
      kind: 'desenvolvimento',
      question: 'Projete tecnicamente os requisitos essenciais de segurança e interoperabilidade para modernizar um sistema de controlo de acessos e CCTV IP num edifício sensível.',
      expectedPoints: [
        'Acessos: DESFire EV3 (AES-128 diversificado), OSDP v2 cifrado, fail-safe em evacuação vs. fail-secure em salas restritas.',
        'CCTV IP: cálculo DORI (≥250 ppm nos pontos críticos), perfis ONVIF, VLAN isolada, HTTPS, contas únicas, sincronização NTP UTC.',
        'Conformidade RGPD, integridade na exportação (SHA-256) e registo de auditoria.',
      ],
    },
  ],
  references: [
    {
      title: 'EN 1303 & EN 12209 — Hardware for buildings (Cylinders & Locks)',
      source: 'CEN (European Committee for Standardization)',
      category: 'norma',
      detail: 'Normas europeias de classificação de cilindros e fechaduras.',
    },
    {
      title: 'EN 50131 — Alarm systems — Intrusion and hold-up systems',
      source: 'CENELEC',
      category: 'norma',
      detail: 'Graus de segurança 1–4, DEOL e anti-masking.',
    },
    {
      title: 'EN 62676-4 (DORI) & IEC 60839-11-5 (OSDP v2)',
      source: 'IEC / CENELEC',
      category: 'norma',
      detail: 'Diretrizes de aplicação CCTV e protocolo seguro de leitores de acessos.',
    },
  ],
};
