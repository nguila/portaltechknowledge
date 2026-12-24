import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A10_M1: TechnicalManualModule = {
  id: 'a10-m1',
  code: 'A10-M1',
  areaNumber: 10,
  title: 'GNSS, Posicionamento Móvel e Cartografia/Sistemas de Coordenadas',
  subtitle: 'Constelações GNSS/DOP/spoofing, posicionamento celular (Cell-ID/TA/OTDOA/AML), geoide/elipsoide, WGS84, ETRS89/PT-TM06 e GeoJSON',
  status: 'completo',
  estimatedReadingMinutes: 48,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 10 — Geolocalização): GNSS (GPS/Galileo/GLONASS/BeiDou, trilateração, DOP, spoofing/jamming), posicionamento móvel (Cell-ID, TA/RTT, OTDOA, 5G, AML), geoide vs. elipsoide, WGS84 (EPSG:4326), PT-TM06/ETRS89 (EPSG:3763), UTM/MGRS, Web Mercator e GeoJSON.',
  relatedPecArea: 10,
  introduction: [
    'Localizar um evento, um dispositivo ou um percurso com rigor científico exige muito mais do que «colocar um pin no mapa». A precisão real depende da geometria de satélites GNSS (DOP), do risco de interferência ou falsificação de sinal (jamming/spoofing), da enorme diferença de incerteza entre um fix GNSS métrico e um Cell-ID quilométrico em rede móvel, e da escolha correta do sistema de referência de coordenadas (datum e projeção).',
    'Em Portugal, misturar coordenadas WGS84 (EPSG:4326), PT-TM06/ETRS89 (EPSG:3763) ou Web Mercator (EPSG:3857) sem transformação explícita provoca desvios e erros graves de cálculo de área e distância. Este módulo integra física GNSS, técnicas de posicionamento móvel e geodesia aplicada.',
  ],
  learningObjectives: [
    'Explicar o funcionamento das constelações GNSS (GPS, Galileo com OSNMA, GLONASS, BeiDou), trilateração com ≥ 4 satélites, DOP e ameaças (jamming, spoofing e multipercurso).',
    'Comparar técnicas de posicionamento móvel: Cell-ID/Azimute, Timing Advance (TA)/RTT, OTDOA/E-CID, 5G AoA/Multi-RTT e AML (Advanced Mobile Location).',
    'Distinguir altitude ortométrica (geoide, H) de altitude elipsoidal (elipsoide, h) através de H = h − N.',
    'Diferenciar WGS84 (EPSG:4326), PT-TM06/ETRS89 (EPSG:3763), UTM/MGRS e Web Mercator (EPSG:3857), e estruturar corretamente geometrias em GeoJSON (ordem [longitude, latitude]).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Constelações GNSS e trilateração (≥ 4 satélites)',
      origin: 'oficial',
      body: 'Um recetor GNSS determina a sua posição medindo o tempo de voo dos sinais rádio emitidos por satélites com relógios atómicos de alta precisão.',
      bulletPoints: [
        'Quatro constelações globais principais: GPS (EUA), Galileo (UE — inclui autenticação de mensagem de navegação OSNMA para dificultar spoofing), GLONASS (Rússia) e BeiDou (China).',
        'Por que razão são necessários no mínimo 4 satélites (em vez de 3)? Porque existem 4 incógnitas: (X, Y, Z) da posição 3D e o desvio do relógio local de baixo custo do recetor (clock bias Δt).',
        'DOP (Dilution of Precision — GDOP, PDOP, HDOP, VDOP): quantifica o efeito da geometria dos satélites na precisão. Satélites bem espalhados pelo céu dão DOP baixo (melhor precisão); satélites agrupados numa só direção dão DOP alto (maior erro).',
        'Principais fontes de erro e ameaças: atrasos ionosféricos/troposféricos, multipercurso (canyons urbanos — reflexões em edifícios), jamming (interferência que bloqueia receção) e spoofing (emissão de sinais falsos coerentes para enganar a posição ou o tempo calculado).',
      ],
    },
    {
      heading: 'Posicionamento em redes móveis (e respetiva incerteza)',
      origin: 'oficial',
      body: 'Sem sinal GNSS disponível (interiores, túneis) ou em dados históricos de operadores (CDR), recorre-se à rede móvel — mas sempre comunicando a **área de incerteza** (nunca um ponto exato fictício).',
      bulletPoints: [
        'Cell-ID + Azimute/Setor: indica que o terminal comunicou com uma dada antena/setor (tipicamente 120° em áreas macro). Incerteza varia de dezenas de metros (microcélula urbana) a vários quilómetros (célula rural). Atenção: o terminal nem sempre liga à antena fisicamente mais próxima (carga, relevo, propagação).',
        'TA (Timing Advance) / RTT: mede o atraso de propagação ida-e-volta para estimar um anel de distância aproximada à estação base (em GSM ~554 m por passo TA; em LTE mais fino).',
        'OTDOA / E-CID (4G): combina diferenças de tempo de chegada (Time Difference of Arrival) de múltiplas estações base para hiperbolar/refinar a posição.',
        '5G (AoA / Multi-RTT): antenas direcionais (Massive MIMO/beamforming) e maiores larguras de banda permitem estimar ângulo de chegada (Angle of Arrival) e distâncias com precisão muito superior.',
        'AML (Advanced Mobile Location): mecanismo integrado em smartphones modernos que, ao efetuar uma chamada de emergência (ex.: 112), ativa temporariamente GNSS/Wi-Fi/sensores no próprio terminal e envia a localização precisa via SMS/HTTPS aos serviços de emergência.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Geoide vs. Elipsoide (altitude ortométrica vs. elipsoidal)',
      origin: 'oficial',
      body: 'A Terra não é uma esfera perfeita nem um elipsoide suave.',
      bulletPoints: [
        'Elipsoide (ex.: WGS84 / GRS80): superfície matemática lisa usada por GNSS; define altitude elipsoidal (h).',
        'Geoide: superfície equipotencial do campo gravítico terrestre que corresponde aproximadamente ao nível médio do mar; define altitude ortométrica (H).',
        'Relação fundamental: H = h − N, onde N é a ondulação do geoide (separação local entre geoide e elipsoide; em Portugal continental N situa-se na ordem de ~50 metros — ignorar isto gera erros verticais de dezenas de metros!).',
      ],
    },
    {
      heading: 'Sistemas de coordenadas de referência (CRS) essenciais em Portugal',
      origin: 'oficial',
      body: 'Distinguir coordenadas geográficas (ângulos em graus) de coordenadas projetadas (metros num plano) é indispensável para medições corretas.',
      bulletPoints: [
        'WGS84 (EPSG:4326): sistema geográfico global (latitude, longitude em graus decimais) usado nativamente por GPS e GeoJSON. Não é adequado para medir distâncias diretamente por Pitágoras!',
        'PT-TM06 / ETRS89 (EPSG:3763): sistema oficial de referência projetado para Portugal Continental (projeção Transversa de Mercator, unidade em metros, origem próxima do centro de Portugal). Ideal para cartografia oficial e cálculo preciso de distâncias/áreas.',
        'UTM / MGRS: projeção Universal Transversa de Mercator em fusos de 6° (Portugal Continental enquadra-se sobretudo no fuso 29N) e grelha alfanumérica militar/emergência MGRS (sem ambiguidade em leitura por rádio).',
        'Web Mercator (EPSG:3857): usado por mapas web de fundo (tiles). Preserva ângulos localmente mas **distorce fortemente áreas e escalas** à medida que nos afastamos do equador — nunca usar para medições métricas rigorosas.',
      ],
    },
    {
      heading: 'Formato GeoJSON (RFC 7946) e armadilha da ordem de coordenadas',
      origin: 'oficial',
      body: 'GeoJSON é o formato JSON aberto padrão para representar pontos, linhas e polígonos em WGS84.',
      bulletPoints: [
        'REGRA CRÍTICA (RFC 7946): a ordem das coordenadas em GeoJSON é SEMPRE **[longitude, latitude]** (X, Y) — inversa da notação habitual humana/Google Maps (latitude, longitude)!',
        'Um erro de inversão coloca Lisboa (~38,7° N, −9,1° W) no meio do Oceano Índico ou da Antártida.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Boas práticas de representação cartográfica pericial',
      origin: 'oficial',
      body: 'Qualquer mapa técnico deve comunicar explicitamente incerteza e proveniência.',
      bulletPoints: [
        'Indicar sempre EPSG/CRS, datum, fonte (GNSS, Wi-Fi, Cell-ID, TA), data/hora UTC e erro/incerteza estimada (raio/elipse/setor).',
        'Nunca desenhar um Cell-ID como um único ponto exato sem mostrar a área/setor de cobertura e a nota técnica sobre limitações de propagação.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Receção e validação de sinal GNSS',
      detail: 'O recetor adquire ≥ 4 satélites, calcula pseudodistâncias, corrige relógio local e verifica DOP e sinais de interferência/spoofing (ex.: OSNMA no Galileo).',
    },
    {
      step: 2,
      title: 'Registo com metadados de qualidade',
      detail: 'Guarda-se latitude/longitude (WGS84), altitude (especificando H vs. h), timestamp UTC, HDOP/precisão estimada e origem do fix.',
    },
    {
      step: 3,
      title: 'Transformação de CRS para medição',
      detail: 'Para calcular distâncias ou áreas em Portugal Continental, projeta-se de EPSG:4326 (graus) para EPSG:3763 (PT-TM06/ETRS89 em metros) ou usam-se fórmulas geodésicas.',
    },
  ],
  protocolsAndStandards: [
    { name: 'RFC 7946 — The GeoJSON Format', scope: 'Intercâmbio de dados geoespaciais', relevance: 'Normaliza WGS84 e ordem obrigatória [longitude, latitude].' },
    { name: 'EPSG:4326 (WGS84) & EPSG:3763 (PT-TM06/ETRS89)', scope: 'Sistemas de referência de coordenadas', relevance: 'Referências global e oficial de Portugal Continental.' },
    { name: 'Galileo OSNMA (Open Service Navigation Message Authentication)', scope: 'Proteção anti-spoofing GNSS', relevance: 'Autenticação criptográfica das mensagens de navegação da constelação europeia.' },
    { name: '3GPP Positioning (E-CID, OTDOA, 5G Multi-RTT/AoA)', scope: 'Localização em redes móveis', relevance: 'Base das estimativas de rede para emergência e diagnóstico.' },
  ],
  technicalExamples: [
    {
      title: 'FeatureCollection GeoJSON válida (ordem [lon, lat] em Lisboa)',
      language: 'json',
      origin: 'oficial',
      code: `{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [-9.1393, 38.7223]
      },
      "properties": {
        "label": "Ponto de referência (sintético)",
        "crs": "EPSG:4326",
        "source": "GNSS",
        "uncertainty_m": 5.0,
        "timestamp_utc": "2026-04-10T14:22:00Z"
      }
    }
  ]
}`,
      explanation: 'Reforça a regra obrigatória RFC 7946: longitude (−9.1393) primeiro, latitude (38.7223) depois, acompanhada da incerteza e timestamp UTC.',
    },
    {
      title: 'Conversão altitude elipsoidal → ortométrica e distância Haversine em Python',
      language: 'python',
      origin: 'oficial',
      code: `import math

# Relação Geoide vs. Elipsoide: H = h - N
h_elipsoidal = 120.5  # metros (GNSS bruto)
N_ondulacao = 52.3    # metros (exemplo ilustrativo para Portugal Continental)
H_ortometrica = h_elipsoidal - N_ondulacao
print(f"Altitude ortométrica (nível médio do mar): {H_ortometrica:.2f} m")

# Distância geodésica aproximada (Haversine) entre dois pontos WGS84:
def haversine_m(lat1, lon1, lat2, lon2):
    R = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp/2)**2 + math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2
    return 2 * R * math.atan2(math.sqrt(a), math.sqrt(1 - a))

print(f"Distância aproximada Lisboa-Porto: {haversine_m(38.7223,-9.1393,41.1579,-8.6291)/1000:.2f} km")`,
      explanation: 'Mostra o impacto prático de N (~50 m em Portugal) na altitude e porque nunca se devem medir distâncias em graus decimais com fórmula euclidiana.',
    },
  ],
  practicalCases: [
    {
      title: 'Representação rigorosa de um registo Cell-ID vs. fix GNSS',
      context: 'Um relatório recebe dois tipos de registos para a mesma janela temporal: um fix GNSS de telemóvel com precisão reportada de 6 m e um registo CDR indicando apenas uma célula rural de setor 120°.',
      analysisSteps: [
        'Reconhecer a ordem de grandeza totalmente distinta das incertezas (metros no GNSS vs. possivelmente quilómetros no Cell-ID rural).',
        'Representar no mapa o fix GNSS com círculo de incerteza e o Cell-ID como setor de azimute/cobertura teórica, nunca como um pino exato.',
        'Assinalar que fatores de relevo ou balanceamento de carga podem fazer um terminal ligar-se a uma antena mais distante com melhor sinal.',
      ],
      outcome: 'A integração cartográfica apresentou honestamente ambos os níveis de precisão, prevenindo conclusões exageradas sobre presença exata num edifício.',
      legalSecurityNote: 'Documentar sempre o sistema de referência de coordenadas (EPSG), a fonte da posição, a incerteza associada e o fuso horário UTC de cada registo.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a10m1-geoide',
      title: 'Relação vertical: Geoide vs. Elipsoide (H = h − N)',
      caption: 'Diferença entre altitude GNSS (h) e altitude referenciada ao nível médio do mar (H).',
      layout: 'stack',
      nodes: [
        { id: 'topo', label: 'Superfície Topográfica (Ponto P)', sublabel: 'Onde se encontra o recetor GNSS', tone: 'success' },
        { id: 'geo', label: 'Geoide (Nível médio do mar aproximado)', sublabel: 'Altitude ortométrica H = h − N', tone: 'primary' },
        { id: 'eli', label: 'Elipsoide Matemático (WGS84 / GRS80)', sublabel: 'Altitude elipsoidal h; diferença local = N (~50 m em PT)', tone: 'accent' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre técnicas de posicionamento móvel e GNSS',
      headers: ['Técnica', 'Precisão típica', 'Dependência de rede / céu', 'Uso típico'],
      rows: [
        ['GNSS (GPS/Galileo)', 'Metros (pior em canyons urbanos)', 'Céu aberto; vulnerável a jamming/spoofing', 'Navegação e tracks precisos'],
        ['AML (112)', 'Frequentemente dezenas de metros', 'Combina GNSS/Wi-Fi/sensores do UE', 'Localização de chamadas de emergência'],
        ['5G AoA / Multi-RTT', 'Dezenas de m (melhor em LOS)', 'Infraestrutura 5G compatível', 'Posicionamento avançado em rede'],
        ['OTDOA / E-CID (4G)', 'Dezenas a centenas de m', 'Múltiplas células visíveis', 'Refinamento por operador'],
        ['Cell-ID + Azimute', 'Centenas de m a vários km', 'Célula única', 'Registos históricos CDR'],
      ],
    },
    {
      title: 'Comparação de Sistemas de Referência (CRS)',
      headers: ['CRS / EPSG', 'Tipo / Unidade', 'Uso adequado'],
      rows: [
        ['WGS84 (EPSG:4326)', 'Geográfico (graus)', 'GNSS bruto e GeoJSON ([lon, lat])'],
        ['PT-TM06/ETRS89 (EPSG:3763)', 'Projetado (metros)', 'Cartografia oficial e medições em Portugal Continental'],
        ['UTM / MGRS', 'Projetado (metros / grelha)', 'Operações de campo e coordenação por rádio'],
        ['Web Mercator (EPSG:3857)', 'Projetado web (metros distorcidos)', 'Apenas visualização de tiles de fundo'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Diluição da precisão', en: 'Dilution of Precision (DOP)', definition: 'Fator geométrico que indica como a disposição espacial dos satélites amplifica erros de medição.' },
    { pt: 'Falsificação de sinal GNSS', en: 'GNSS Spoofing', definition: 'Transmissão de sinais falsos coerentes para induzir um recetor a calcular posição ou tempo incorretos.' },
    { pt: 'Ondulação do geoide', en: 'Geoid Undulation (N)', definition: 'Distância vertical local entre o elipsoide matemático e a superfície equipotencial do geoide.' },
    { pt: 'Avanço de temporização', en: 'Timing Advance (TA)', definition: 'Medição de atraso usada em redes celulares para sincronizar transmissões e estimar distância à antena.' },
    { pt: 'Localização móvel avançada', en: 'Advanced Mobile Location (AML)', definition: 'Protocolo pelo qual o smartphone envia automaticamente coordenadas precisas ao contactar serviços de emergência.' },
  ],
  commonErrors: [
    {
      misconception: 'Colocar [latitude, longitude] num ficheiro GeoJSON.',
      correction: 'A norma RFC 7946 impõe estritamente **[longitude, latitude]** (X antes de Y).',
      examTip: 'GeoJSON = [lon, lat]; leitura corrente/URLs = lat, lon.',
    },
    {
      misconception: 'Tratar um registo Cell-ID como localização exata da antena ou da pessoa.',
      correction: 'Um Cell-ID apenas indica que o terminal serviu através de uma célula/setor cuja área real pode abranger quilómetros e sobrepor-se a outras células.',
      examTip: 'Apresenta sempre incerteza espacial e evita pressupor «antena mais próxima».',
    },
    {
      misconception: 'Esquecer a ondulação do geoide (H = h − N) ou medir áreas em Web Mercator (EPSG:3857).',
      correction: 'Em Portugal Continental N ronda ~50 m. Para distâncias e áreas métricas rigorosas usa-se PT-TM06/ETRS89 (EPSG:3763) ou fórmulas geodésicas.',
      examTip: 'Web Mercator é para **visualizar**, não para **medir** áreas!',
    },
  ],
  summary: [
    'GNSS exige no mínimo 4 satélites (posição 3D + erro de relógio); DOP baixo melhora precisão; Galileo OSNMA mitiga spoofing.',
    'O posicionamento em rede móvel varia enormemente em precisão (de metros em AML até quilómetros em Cell-ID rural).',
    'Na dimensão vertical, H = h − N converte altitude elipsoidal (GNSS) em ortométrica (nível médio do mar).',
    'Use EPSG:3763 (PT-TM06/ETRS89) para medições em Portugal Continental e [longitude, latitude] em GeoJSON (RFC 7946).',
  ],
  consolidationQuestions: [
    {
      id: 'a10m1-q1',
      kind: 'tecnica',
      question: 'Por que razão um recetor GNSS precisa de sinais de pelo menos 4 satélites (e não apenas 3) para determinar uma posição 3D?',
      expectedPoints: [
        'Três incógnitas espaciais (X, Y, Z) e uma quarta incógnita correspondente ao desvio do relógio local do recetor.',
        'Resolver 4 incógnitas exige no mínimo 4 equações de pseudodistância.',
      ],
    },
    {
      id: 'a10m1-q2',
      kind: 'desenvolvimento',
      question: 'Compare os sistemas EPSG:4326 (WGS84), EPSG:3763 (PT-TM06/ETRS89) e EPSG:3857 (Web Mercator) explicando os erros mais frequentes ao utilizá-los em Portugal Continental.',
      expectedPoints: [
        'EPSG:4326: geográfico em graus (padrão GNSS e GeoJSON com ordem [lon, lat]); inadequado para Pitágoras.',
        'EPSG:3763: oficial projetado em metros para Portugal Continental; adequado para medições de distância e área.',
        'EPSG:3857: projeção de mapas web com forte distorção de área/escala; não usar para medições periciais.',
        'Mencionar ainda a diferença vertical H = h − N (~50 m em Portugal).',
      ],
    },
  ],
  references: [
    {
      title: 'RFC 7946 — The GeoJSON Format',
      source: 'IETF',
      category: 'norma',
      detail: 'Norma oficial para representação JSON geoespacial em WGS84 com ordem [lon, lat].',
    },
    {
      title: 'Direção-Geral do Território — Sistema PT-TM06 / ETRS89 (EPSG:3763)',
      source: 'Direção-Geral do Território (DGT)',
      category: 'documentacao_oficial',
      detail: 'Sistema geodésico de referência oficial para Portugal Continental.',
    },
    {
      title: 'EU Agency for the Space Programme (EUSPA) — Galileo OSNMA Documentation',
      source: 'EUSPA / União Europeia',
      category: 'documentacao_oficial',
      detail: 'Especificações de autenticação de mensagens de navegação contra spoofing.',
    },
  ],
};
