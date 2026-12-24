import { CurriculumArea } from '../../types/curriculum';

export const CURRICULUM_AREAS_06_10: CurriculumArea[] = [
  {
    areaNumber: 6,
    code: 'A6',
    officialTitle: '6 - Inteligência de dados e OSINT (Open Source Intelligence)',
    shortTitle: 'Inteligência & OSINT',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 6,
    complementaryChapterId: 'mod26-cap06',
    modules: [
      {
        id: 'a6-m1',
        code: 'A6-M1',
        areaNumber: 6,
        orderInPath: 17,
        title: 'Ciclo de Informações, SATs e Qualidade de Dados',
        description:
          'Ciclo de produção de informações, técnicas estruturadas de análise (SATs) e processos de recolha, limpeza e integração.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 6,
        objectives: [
          'Descrever todas as etapas do ciclo de produção de informações e avaliação de fontes.',
          'Aplicar técnicas estruturadas (ex.: ACH) e garantir qualidade na integração de dados.',
        ],
        prerequisites: ['A5-M1 — Modelação e estruturação de dados.'],
        competencies: ['Mitigação de vieses cognitivos e rastreabilidade de fontes.'],
        completionCriteria: ['Subtemas concluídos e domínio do ciclo de informações e ACH.'],
        relatedModules: [
          { targetModuleId: 'a6-m2', targetAreaNumber: 6, label: 'Estatística, Redes e ML', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap06',
        topics: [
          {
            id: 'a6-m1-t1',
            title: 'Ciclo de produção de informações',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m1-t1-s1', title: 'Etapas do ciclo (planeamento, recolha, processamento, análise, difusão e feedback)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a6-m1-t1-s2', title: 'Avaliação da fiabilidade da fonte e credibilidade da informação', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a6-m1-t2',
            title: 'Técnicas estruturadas de análise',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m1-t2-s1', title: 'ACH, verificação de pressupostos-chave e análise de alternativas', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a6-m1-t3',
            title: 'Recolha, limpeza e integração de dados',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m1-t3-s1', title: 'Normalização, tratamento de valores omissos e resolução de entidades', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a6-m2',
        code: 'A6-M2',
        areaNumber: 6,
        orderInPath: 18,
        title: 'Estatística, Link Analysis, ML e OSINT',
        description:
          'Estatística descritiva, visualização, análise de redes/grafos, conceitos de machine learning e OSINT aplicado a imagens e redes sociais.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 8,
        objectives: [
          'Interpretar estatística descritiva robusta e métricas de centralidade em grafos.',
          'Distinguir paradigmas de ML e executar verificação OSINT rigorosa e ética.',
        ],
        prerequisites: ['A6-M1 — Qualidade de dados e SATs.'],
        competencies: ['Triangulação analítica, visualização honesta e geolocalização OSINT.'],
        completionCriteria: ['Subtemas concluídos e compreensão de ACH, Betweenness e métricas ML.'],
        relatedModules: [
          { targetModuleId: 'a10-m1', targetAreaNumber: 10, label: 'Cartografia e Coordenadas', kind: 'articulacao' },
          { targetModuleId: 'a9-m2', targetAreaNumber: 9, label: 'Metadados e Autenticidade', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap06',
        topics: [
          {
            id: 'a6-m2-t1',
            title: 'Estatística descritiva e visualização de dados',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m2-t1-s1', title: 'Média, mediana, dispersão (IQR/desvio-padrão) e visualização rigorosa', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a6-m2-t2',
            title: 'Link analysis e análise de redes',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m2-t2-s1', title: 'Grafos, centralidades (degree, betweenness) e deteção de comunidades', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a6-m2-t3',
            title: 'Conceitos de machine learning',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m2-t3-s1', title: 'Supervisionado vs. não supervisionado, overfitting e métricas (Precision/Recall)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a6-m2-t4',
            title: 'OSINT: geolocalização de imagens e redes sociais',
            origin: 'oficial',
            subtopics: [
              { id: 'a6-m2-t4-s1', title: 'Geolocalização e cronolocalização visual (sombras, satélite, Street View)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a6-m2-t4-s2', title: 'Recolha ética em redes sociais e preservação de evidência aberta', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 7,
    code: 'A7',
    officialTitle: '7 - Eletrónica, captação e sinal',
    shortTitle: 'Eletrónica, RF & SDR',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 7,
    complementaryChapterId: 'mod26-cap07',
    modules: [
      {
        id: 'a7-m1',
        code: 'A7-M1',
        areaNumber: 7,
        orderInPath: 19,
        title: 'Eletrónica Analógica/Digital, Energia e Sensores',
        description:
          'Circuitos analógicos, eletricidade, microcontroladores/eletrónica digital, baterias/alimentação e transdutores/sensores.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 6,
        objectives: [
          'Dominar leis elétricas fundamentais, componentes passivos/ativos e barramentos digitais.',
          'Comparar químicas de baterias, reguladores LDO vs. Buck e tipos de sensores.',
        ],
        prerequisites: ['Noções básicas de física e eletricidade.'],
        competencies: ['Compreensão da terminologia e leitura funcional de blocos eletrónicos.'],
        completionCriteria: ['Subtemas concluídos e domínio de I²C/SPI/UART e LDO vs. Buck.'],
        relatedModules: [
          { targetModuleId: 'a7-m2', targetAreaNumber: 7, label: 'RF, Antenas e SDR', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap07',
        topics: [
          {
            id: 'a7-m1-t1',
            title: 'Circuitos analógicos e eletricidade',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m1-t1-s1', title: 'Leis de Ohm/Kirchhoff, passivos, semicondutores, Op-Amps e filtros', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a7-m1-t2',
            title: 'Microcontroladores e eletrónica digital',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m1-t2-s1', title: 'Lógica digital, MCUs (STM32/ESP32) e barramentos UART/SPI/I²C/CAN', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a7-m1-t3',
            title: 'Baterias e alimentação',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m1-t3-s1', title: 'Químicas (Li-Ion, LiFePO₄, NiMH), BMS e reguladores LDO vs. Buck/Boost', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a7-m1-t4',
            title: 'Transdutores e sensores',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m1-t4-s1', title: 'Sensores acústicos, óticos, inerciais (IMU), ambientais e condicionamento', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
        ],
      },
      {
        id: 'a7-m2',
        code: 'A7-M2',
        areaNumber: 7,
        orderInPath: 20,
        title: 'RF, SDR, Captação A/V, Design e Metalomecânica',
        description:
          'Propagação, antenas e RF, análise de espetro e SDR, captação de imagem/áudio, soluções eletrónicas à medida e metalomecânica de precisão.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 6,
        objectives: [
          'Interpretar parâmetros essenciais de antenas/RF (λ, VSWR, FSPL) e amostragem I/Q em SDR.',
          'Conhecer o fluxo de design PCB, captação A/V e processos CNC de precisão.',
        ],
        prerequisites: ['A7-M1 — Eletrónica básica e sensores.'],
        competencies: ['Comunicação técnica rigorosa sobre espetro, captação e hardware à medida.'],
        completionCriteria: ['Subtemas concluídos e domínio da terminologia RF/SDR/CNC.'],
        relatedModules: [
          { targetModuleId: 'a8-m2', targetAreaNumber: 8, label: 'TSCM e Varredura RF', kind: 'articulacao' },
          { targetModuleId: 'a4-m1', targetAreaNumber: 4, label: 'Espetro e Modulação', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap07',
        topics: [
          {
            id: 'a7-m2-t1',
            title: 'Propagação, antenas e radiofrequência (RF)',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m2-t1-s1', title: 'Impedância 50 Ω, VSWR, polarização, ganho e propagação/Fresnel', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a7-m2-t2',
            title: 'Análise de espetro e Software Defined Radio (SDR)',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m2-t2-s1', title: 'RBW, noise floor, waterfall e arquitetura SDR (amostragem I/Q)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a7-m2-t3',
            title: 'Sistemas e equipamentos de captação de imagem e de áudio',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m2-t3-s1', title: 'Sensores CMOS/óticos, microfones, diretividade e linhas balanceadas', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a7-m2-t4',
            title: 'Soluções eletrónicas à medida (design e fabrico)',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m2-t4-s1', title: 'Esquema, simulação, layout PCB, montagem SMD e testes EMC', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a7-m2-t5',
            title: 'Metalomecânica e maquinação de precisão',
            origin: 'oficial',
            subtopics: [
              { id: 'a7-m2-t5-s1', title: 'Materiais técnicos, fresagem/torneamento CNC, tolerâncias e vedação IP', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 8,
    code: 'A8',
    officialTitle: '8 - Segurança física e intrusão',
    shortTitle: 'Segurança Física & TSCM',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 8,
    complementaryChapterId: 'mod26-cap08',
    modules: [
      {
        id: 'a8-m1',
        code: 'A8-M1',
        areaNumber: 8,
        orderInPath: 21,
        title: 'Mecanismos de Fecho, Alarmes e CCTV/Acessos',
        description:
          'Fechaduras/cilindros e conceitos de abertura não destrutiva, sistemas de alarme contra intrusão, videovigilância (CCTV) e controlo físico de acessos.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 5,
        objectives: [
          'Identificar tipos de cilindros, normas EN 1303/EN 12209 e mitigação contra manipulação.',
          'Compreender alarmes EN 50131 (DEOL), critério DORI em CCTV e acessos cifrados (DESFire/OSDP).',
        ],
        prerequisites: ['A2-M1 — Noções de VLAN/redes para CCTV IP.'],
        competencies: ['Avaliação conceptual da segurança física concêntrica.'],
        completionCriteria: ['Subtemas concluídos e domínio das normas EN 1303, EN 50131 e DORI.'],
        relatedModules: [
          { targetModuleId: 'a8-m2', targetAreaNumber: 8, label: 'Contravigilância Técnica (TSCM)', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap08',
        topics: [
          {
            id: 'a8-m1-t1',
            title: 'Lockpicking e técnicas de abertura não destrutiva; mecanismos de fecho (cadeados, fechaduras, cilindros)',
            origin: 'oficial',
            subtopics: [
              { id: 'a8-m1-t1-s1', title: 'Anatomia de cilindros/cadeados e proteções normativas (EN 1303)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a8-m1-t2',
            title: 'Sistemas de alarme contra intrusão',
            origin: 'oficial',
            subtopics: [
              { id: 'a8-m1-t2-s1', title: 'Graus EN 50131, supervisão DEOL, sensores e anti-masking', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a8-m1-t3',
            title: 'Videovigilância (CCTV) e controlo físico de acessos',
            origin: 'oficial',
            subtopics: [
              { id: 'a8-m1-t3-s1', title: 'CCTV IP (ONVIF, DORI, VLAN isolada, NTP e RGPD)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a8-m1-t3-s2', title: 'Controlo de acessos (DESFire EV3, OSDP v2 e fail-safe/fail-secure)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a8-m2',
        code: 'A8-M2',
        areaNumber: 8,
        orderInPath: 22,
        title: 'Contravigilância Técnica (TSCM)',
        description:
          'Metodologia de inspeção física, ótica, térmica, de linhas e radioelétrica para deteção de vigilância técnica clandestina.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 4,
        objectives: [
          'Distinguir varredura RF/SDR, inspeção física, termografia, TDR e NLJD.',
        ],
        prerequisites: ['A7-M2 — Análise de espetro e SDR.'],
        competencies: ['Compreensão da abordagem em camadas para proteção de salas sensíveis.'],
        completionCriteria: ['Subtemas concluídos e domínio do papel do NLJD.'],
        relatedModules: [
          { targetModuleId: 'a7-m2', targetAreaNumber: 7, label: 'SDR e Análise de Espetro', kind: 'pre-requisito' },
        ],
        complementaryChapterId: 'mod26-cap08',
        topics: [
          {
            id: 'a8-m2-t1',
            title: 'Contravigilância técnica (TSCM)',
            origin: 'oficial',
            subtopics: [
              { id: 'a8-m2-t1-s1', title: 'Inspeção física/ótica, varredura RF/baseline, NLJD, termografia e TDR', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 9,
    code: 'A9',
    officialTitle: '9 - Multimédia: som e imagem',
    shortTitle: 'Multimédia: Som & Imagem',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 9,
    complementaryChapterId: 'mod26-cap09',
    modules: [
      {
        id: 'a9-m1',
        code: 'A9-M1',
        areaNumber: 9,
        orderInPath: 23,
        title: 'Fundamentos, Containers, Codecs e Características de Ficheiros',
        description:
          'Som/áudio/imagem digital, amostragem/quantização, containers vs. codecs, compressão, resolução e inspeção estrutural de ficheiros.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 5,
        objectives: [
          'Aplicar o teorema de Nyquist-Shannon e quantização (~6 dB/bit).',
          'Distinguir containers de codecs e interpretar características técnicas (CFR/VFR, bitrate).',
        ],
        prerequisites: ['Noções básicas de sinal digital.'],
        competencies: ['Caracterização técnica objetiva de ficheiros áudio, imagem e vídeo.'],
        completionCriteria: ['Subtemas concluídos e domínio de containers vs. codecs.'],
        relatedModules: [
          { targetModuleId: 'a9-m2', targetAreaNumber: 9, label: 'Tratamento e Autenticidade', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap09',
        topics: [
          {
            id: 'a9-m1-t1',
            title: 'Fundamentos do som, do áudio e da imagem digital',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m1-t1-s1', title: 'Grandezas acústicas (dB SPL, dBFS, LUFS) e imagem (píxeis, RGB/YCbCr, HDR)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a9-m1-t2',
            title: 'Imagem e vídeo digitais: containers, codecs, compressão e resolução',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m1-t2-s1', title: 'Containers (MP4/MKV/MXF) vs. codecs (H.264/HEVC/AV1/ProRes)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a9-m1-t3',
            title: 'Áudio digital: amostragem, quantização e formatos',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m1-t3-s1', title: 'Nyquist-Shannon, quantização PCM e formatos (WAV/FLAC/Opus/AAC)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a9-m1-t4',
            title: 'Características técnicas de ficheiros de áudio, imagem e vídeo',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m1-t4-s1', title: 'Inspeção ffprobe/MediaInfo, bitrate, CFR/VFR e estrutura interna', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a9-m2',
        code: 'A9-M2',
        areaNumber: 9,
        orderInPath: 24,
        title: 'Processamento, Sistemas AV, Áudio e Autenticidade',
        description:
          'Processamento digital de imagem, sistemas audiovisuais, análise/tratamento de áudio e verificação de metadados, autenticidade e integridade.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 6,
        objectives: [
          'Identificar técnicas de tratamento de imagem/áudio (passa-alto, notch 50 Hz, CLAHE) e operação AV.',
          'Distinguir integridade (SHA-256) de autenticidade (ENF, PRNU, C2PA, metadados).',
        ],
        prerequisites: ['A9-M1 — Fundamentos multimédia', 'A3-M1 — Funções de hash'],
        competencies: ['Avaliação crítica de fiabilidade e limitações periciais de ficheiros multimédia.'],
        completionCriteria: ['Subtemas concluídos e domínio de filtragem 50 Hz, ENF e C2PA.'],
        relatedModules: [
          { targetModuleId: 'a6-m2', targetAreaNumber: 6, label: 'OSINT e Verificação Visual', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap09',
        topics: [
          {
            id: 'a9-m2-t1',
            title: 'Processamento digital de imagem',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m2-t1-s1', title: 'Histograma, CLAHE, filtragem espacial e limites de super-resolução', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a9-m2-t2',
            title: 'Sistemas audiovisuais (projeção, sonorização e videoconferência): instalação, operação e resolução de problemas',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m2-t2-s1', title: 'Projeção, sonorização, AEC, gain staging e resolução de problemas AV', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a9-m2-t3',
            title: 'Análise e tratamento de áudio: filtragem, redução de ruído e melhoria da inteligibilidade',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m2-t3-s1', title: 'Passa-alto, notch 50 Hz, redução espetral e análise de espetrograma', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a9-m2-t4',
            title: 'Metadados, autenticidade e integridade de ficheiros de áudio, imagem e vídeo',
            origin: 'oficial',
            subtopics: [
              { id: 'a9-m2-t4-s1', title: 'EXIF/XMP/IPTC, SHA-256, ENF (50 Hz), PRNU e C2PA', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 10,
    code: 'A10',
    officialTitle: '10 - Geolocalização',
    shortTitle: 'Geolocalização',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 10,
    complementaryChapterId: 'mod26-cap10',
    modules: [
      {
        id: 'a10-m1',
        code: 'A10-M1',
        areaNumber: 10,
        orderInPath: 25,
        title: 'GNSS, Posicionamento Móvel e Cartografia/Sistemas de Coordenadas',
        description:
          'Sistemas globais de navegação por satélite, posicionamento nas redes móveis e sistemas geodésicos/cartográficos de coordenadas.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 5,
        objectives: [
          'Explicar trilateração GNSS (≥4 satélites), DOP e proteção OSNMA.',
          'Interpretar posicionamento celular (Cell-ID/TA/OTDOA/5G) e distinguir datums (WGS84 vs. PT-TM06/ETRS89 vs. Web Mercator).',
        ],
        prerequisites: ['A4-M2 — Conceitos básicos de redes móveis.'],
        competencies: ['Interpretação rigorosa de incerteza espacial e conversão correta de CRS/EPSG.'],
        completionCriteria: ['Subtemas concluídos e domínio de H=h−N, GeoJSON e EPSG:3763/4326.'],
        relatedModules: [
          { targetModuleId: 'a6-m2', targetAreaNumber: 6, label: 'OSINT Geoespacial', kind: 'articulacao' },
          { targetModuleId: 'a4-m3', targetAreaNumber: 4, label: 'Dados de Localização (CDR)', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap10',
        topics: [
          {
            id: 'a10-m1-t1',
            title: 'GNSS (Global Navigation Satellite System)',
            origin: 'oficial',
            subtopics: [
              { id: 'a10-m1-t1-s1', title: 'Constelações (GPS, Galileo/OSNMA, GLONASS, BeiDou), DOP e spoofing/jamming', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a10-m1-t2',
            title: 'Posicionamento nas redes móveis',
            origin: 'oficial',
            subtopics: [
              { id: 'a10-m1-t2-s1', title: 'Cell-ID/Azimute, TA/RTT, OTDOA/E-CID, 5G AoA/Multi-RTT e AML', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a10-m1-t3',
            title: 'Cartografia e sistemas de coordenadas',
            origin: 'oficial',
            subtopics: [
              { id: 'a10-m1-t3-s1', title: 'Geoide vs. Elipsoide, WGS84 (4326), PT-TM06/ETRS89 (3763), UTM/MGRS e GeoJSON', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
    ],
  },
];
