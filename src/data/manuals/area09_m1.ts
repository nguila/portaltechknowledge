import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A9_M1: TechnicalManualModule = {
  id: 'a9-m1',
  code: 'A9-M1',
  areaNumber: 9,
  title: 'Fundamentos, Containers, Codecs e Características de Ficheiros',
  subtitle: 'dB SPL/dBFS/LUFS, RGB/YCbCr/HDR, containers vs. codecs, PCM/FLAC/Opus/AAC e análise com ffprobe/MediaInfo',
  status: 'completo',
  estimatedReadingMinutes: 44,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 9 — Multimédia: Som e Imagem): acústica/cor (dB/LUFS, RGB/YCbCr/HDR), containers vs. codecs, amostragem Nyquist-Shannon e quantização PCM, análise técnica de ficheiros (ffprobe/MediaInfo, bitrate, CFR/VFR).',
  relatedPecArea: 9,
  introduction: [
    'Registos de vídeo e áudio constituem frequentemente peças centrais de análise técnica, mas o seu valor depende de compreender rigorosamente como o sinal físico foi digitalizado, comprimido e encapsulado. Confundir um container (.mp4, .mkv) com um codec (H.264, HEVC, Opus), ignorar subamostragem de crominância (4:2:0) ou desconhecer a diferença entre taxa de fotogramas constante (CFR) e variável (VFR) conduz a erros de interpretação, perda desnecessária de informação por recodificação e dessincronização.',
    'Este módulo aborda os fundamentos de acústica digital e ciência da cor, diferencia containers de codecs, quantifica ruído de quantização PCM (~6 dB por bit) e explica a inspeção técnica com ferramentas padrão como ffprobe e MediaInfo.',
  ],
  learningObjectives: [
    'Distinguir escalas de nível sonoro (dB SPL, dBFS, LUFS) e modelos de representação de cor (RGB, YCbCr, subamostragem 4:4:4/4:2:2/4:2:0 e HDR).',
    'Explicar a diferença entre container (MP4, MKV, MXF, AVI, WAV) e codec de vídeo/áudio (H.264/AVC, H.265/HEVC, AV1, ProRes, FLAC, AAC, Opus).',
    'Aplicar o teorema de Nyquist-Shannon (f_s ≥ 2·f_max) e a relação gama dinâmica ≈ 6,02 × N bits em quantização PCM linear.',
    'Interpretar saídas de ffprobe/MediaInfo distinguindo bitrate (CBR/VBR), GOP (I/P/B frames), CFR vs. VFR e sinais de transcodificação.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Escalas de áudio: dB SPL, dBFS e LUFS',
      origin: 'oficial',
      body: 'É um erro grave misturar referências acústicas no ar com referências digitais dentro de um ficheiro.',
      bulletPoints: [
        'dB SPL (Sound Pressure Level): pressão sonora física no ar referenciada ao limiar auditivo (20 µPa).',
        'dBFS (Decibels relative to Full Scale): escala digital onde 0 dBFS é o máximo representável antes de clipping digital; todos os níveis válidos são negativos (ex.: −12 dBFS, −6 dBFS).',
        'LUFS (Loudness Units relative to Full Scale — ITU-R BS.1770): mede sonoridade percebida pelo ouvido humano (ponderação de frequência e tempo), preferida face ao pico simples para normalização.',
      ],
    },
    {
      heading: 'Representação de cor: RGB, YCbCr, subamostragem e HDR',
      origin: 'oficial',
      body: 'A visão humana é muito mais sensível a variações de luminância (brilho) do que de crominância (cor).',
      bulletPoints: [
        'RGB: modelo aditivo usado em ecrãs e sensores (antes da conversão); cada canal tem geralmente 8 bits (0–255) ou 10/12 bits.',
        'YCbCr: separa luminância (Y) de diferenças de cor azul (Cb) e vermelha (Cr), permitindo comprimir a cor mantendo a nitidez do brilho.',
        'Subamostragem de crominância (Chroma Subsampling): 4:4:4 (sem redução), 4:2:2 (metade horizontal), 4:2:0 (metade horizontal e vertical — padrão em H.264/HEVC de consumo/CCTV). Atenção: texto fino colorido sobre fundo colorido sofre mais degradação em 4:2:0.',
        'SDR vs. HDR: SDR usa gama clássica (ex.: Rec. 709, 8 bits). HDR (ex.: Rec. 2020, PQ/HLG, 10 bits ou mais) expande brilho máximo e volume de cor; converter HDR→SDR sem tone mapping correto produz imagem lavada ou escura.',
      ],
    },
    {
      heading: 'Amostragem de Nyquist-Shannon e quantização PCM',
      origin: 'oficial',
      body: 'Para digitalizar um sinal de áudio analógico sem aliasing (espelhamento destrutivo de frequências altas sobre baixas), a taxa de amostragem f_s deve exceder o dobro da maior frequência presente (f_s > 2 · f_max).',
      bulletPoints: [
        '44,1 kHz (CD) e 48 kHz (vídeo/profissional): cobrem confortavelmente toda a faixa audível humana (~20 Hz–20 kHz) com banda de transição para o filtro anti-aliasing.',
        'Quantização linear PCM: cada bit adicional acrescenta aproximadamente 6,02 dB de gama dinâmica teórica (SNR ≈ 6,02·N + 1,76 dB). Assim, 16 bits ≈ 96 dB; 24 bits ≈ 144 dB.',
        'Bitrate sem compressão (PCM): Taxa = f_s × profundidade_bits × canais. Exemplo estéreo 48 kHz / 16 bits = 48 000 × 16 × 2 = 1 536 000 bit/s (1536 kbit/s).',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Containers vs. Codecs',
      origin: 'oficial',
      body: 'O ficheiro multimédia funciona como uma «caixa» (container) que empacota e sincroniza várias faixas (streams) comprimidas ou não por codecs específicos.',
      bulletPoints: [
        'Containers comuns: MP4/MOV (baseados em ISOBMFF — átomo moov), MKV (Matroska — muito flexível), MXF (padrão broadcast/arquivo), WAV/RIFF (PCM) e AVI (legado).',
        'Codecs de vídeo com perdas (lossy): H.264/AVC (compatibilidade universal), H.265/HEVC (melhor compressão, comum em 4K e CCTV moderno), AV1 (livre de royalties, alta eficiência). Codecs de edição/intermédios: Apple ProRes / DNxHR (intra-frame, menos artefactos geracionais).',
        'Codecs de áudio: sem perdas sem compressão (PCM em WAV), sem perdas comprimido (FLAC) e com perdas (AAC, Opus — excelente qualidade a baixo bitrate em voz e streaming).',
        'Compressão inter-frame (GOP — Group of Pictures): frames I (completos), P (diferenças previstas do passado) e B (bidirecionais). Cortar sem cuidado num frame P/B exige recodificação ou produz artefactos até ao próximo I-frame.',
      ],
    },
    {
      heading: 'Análise de características: bitrate, CFR/VFR e ffprobe',
      origin: 'oficial',
      body: 'Ferramentas de inspeção de metadados estruturais permitem conhecer exatamente o conteúdo interno antes de reproduzir ou editar.',
      bulletPoints: [
        'Bitrate: CBR (constante — previsível para transmissão), VBR (variável — adapta bits à complexidade da cena). Bitrate demasiado baixo gera macroblocos, banding e perda de detalhe fino (ex.: matrículas ou rostos).',
        'CFR vs. VFR: Constant Frame Rate (ex.: 25 fps ou 30 fps fixos) facilita sincronismo e medições de velocidade/tempo. Variable Frame Rate (muito comum em smartphones e CCTV orientado a movimento) altera o espaçamento entre fotogramas — assumir CFR em vídeo VFR gera erros graves de duração e sincronização.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Estrutura interna típica de um ficheiro MP4',
      origin: 'oficial',
      body: 'Compreender o átomo moov explica por que razão ficheiros MP4 interrompidos subitamente (ex.: queda de energia numa câmara) podem recusar abrir mesmo contendo vídeo em disco.',
      bulletPoints: [
        'ftyp: identifica o tipo e compatibilidade do container.',
        'mdat: armazena os dados reais comprimidos (vídeo e áudio).',
        'moov: índice de metadados (codecs, timestamps, offsets dos frames). Se gravado apenas no fim e a gravação cair, exige reparação especializada preservando cópia forense original.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Cálculo de hash e preservação do original',
      detail: 'Antes de abrir em qualquer editor, calcula-se o hash SHA-256 do ficheiro multimédia recebido e trabalha-se exclusivamente sobre cópias de trabalho.',
    },
    {
      step: 2,
      title: 'Inspeção estrutural com ffprobe / MediaInfo',
      detail: 'Extraem-se container, codecs, resolução, chroma subsampling, bit depth, r_frame_rate vs. avg_frame_rate (para detetar VFR), duração das faixas e metadados de codificador.',
    },
    {
      step: 3,
      title: 'Conversão segura (se necessária)',
      detail: 'Sempre que possível preferir remuxing sem recodificação (-c copy no FFmpeg) para preservar a integridade dos bits; evitar múltiplas recodificações lossy sucessivas.',
    },
  ],
  protocolsAndStandards: [
    { name: 'ITU-T H.264 (AVC) / H.265 (HEVC) / AOM AV1', scope: 'Compressão de vídeo', relevance: 'Codecs dominantes em CCTV, smartphones, web e arquivo.' },
    { name: 'ISO/IEC 14496-12 (ISOBMFF / MP4)', scope: 'Estrutura de container MP4/MOV', relevance: 'Explica átomos ftyp, mdat e moov.' },
    { name: 'ITU-R BS.1770 (LUFS)', scope: 'Medição de sonoridade de áudio', relevance: 'Normalização percetiva consistente.' },
    { name: 'RFC 6716 (Opus)', scope: 'Codec de áudio moderno', relevance: 'Alta qualidade para voz/música a baixos bitrates (WebRTC, mensagens).' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção técnica completa em JSON usando ffprobe',
      language: 'bash',
      origin: 'oficial',
      code: `# Extrair estrutura técnica de vídeo/áudio em JSON (somente leitura)
ffprobe -v quiet -print_format json -show_format -show_streams evidencia.mp4

# Exemplo de campos críticos a verificar:
# - format.format_name (container)
# - streams[].codec_name (h264, hevc, aac, opus, pcm_s16le...)
# - streams[].pix_fmt (yuv420p = 4:2:0 8-bit; yuv420p10le = 10-bit)
# - streams[].r_frame_rate vs avg_frame_rate (divergência indica VFR!)
# - format.bit_rate e format.tags.encoder`,
      explanation: 'Comando padrão de laboratório para catalogar propriedades técnicas sem alterar um único bit do ficheiro.',
    },
    {
      title: 'Cálculo de taxa de dados PCM e gama dinâmica em Python',
      language: 'python',
      origin: 'oficial',
      code: `def pcm_stats(sample_rate_hz: int, bit_depth: int, channels: int, duration_s: float):
    bps = sample_rate_hz * bit_depth * channels
    bytes_total = (bps / 8) * duration_s
    snr_db = 6.02 * bit_depth + 1.76
    return bps / 1000, bytes_total / (1024 * 1024), snr_db

kbps, mib, snr = pcm_stats(48000, 24, 2, 600)  # 10 min estéreo 48kHz/24bit
print(f"Bitrate: {kbps:.1f} kbit/s | Tamanho 10 min: {mib:.2f} MiB | SNR teórica: {snr:.1f} dB")`,
      explanation: 'Permite dimensionar armazenamento sem perdas e validar se um ficheiro WAV tem o tamanho esperado para a sua duração e formato declarados.',
    },
  ],
  practicalCases: [
    {
      title: 'Divergência de timestamps ao analisar vídeo de smartphone com VFR',
      context: 'Um vídeo exportado de um telemóvel mostra 30 fps nas propriedades simplificadas, mas o áudio desvia-se progressivamente após conversão num software antigo.',
      analysisSteps: [
        'Executar ffprobe e comparar r_frame_rate com avg_frame_rate e examinar pkt_pts_time de vários frames consecutivos.',
        'Confirmar que o vídeo utiliza VFR (Variable Frame Rate) variando entre 24 e 30 fps consoante a luz.',
        'Utilizar ferramentas conscientes de timestamps (Presentation Timestamps — PTS) em vez de multiplicar o índice do frame por 1/30 s.',
      ],
      outcome: 'Evitou-se um erro grosseiro no cálculo da duração e da velocidade aparente de um objeto em cena.',
      legalSecurityNote: 'Documentar sempre o software, versão e comandos exatos (ex.: ffprobe) utilizados para inspecionar e gerar cópias derivadas.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a9m1-container',
      title: 'Relação Container ↔ Codecs ↔ Streams',
      caption: 'Um único container encapsula múltiplos fluxos independentes codificados por codecs distintos.',
      layout: 'layers',
      nodes: [
        { id: 'box', label: 'Container (.mp4 / .mkv / .mxf)', sublabel: 'Índice (moov/headers) + sincronização PTS/DTS', tone: 'primary' },
        { id: 'vid', label: 'Stream de Vídeo', sublabel: 'Ex.: H.264 / HEVC / AV1 (yuv420p, CFR/VFR)', tone: 'accent' },
        { id: 'aud', label: 'Stream de Áudio', sublabel: 'Ex.: AAC / Opus / PCM 48 kHz', tone: 'success' },
        { id: 'meta', label: 'Metadados / Legendas / Timecode', sublabel: 'Data de criação, tags encoder, subtítulos', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação rápida de formatos de áudio',
      headers: ['Formato / Codec', 'Tipo de compressão', 'Qualidade / Uso típico'],
      rows: [
        ['WAV (PCM)', 'Sem compressão (lossless)', 'Referência de estúdio e arquivo/processamento pericial'],
        ['FLAC', 'Comprimido sem perdas (lossless)', 'Arquivo fiel ocupando ~40–60% do WAV'],
        ['AAC', 'Com perdas (lossy)', 'Padrão em MP4, smartphones e streaming'],
        ['Opus', 'Com perdas (lossy)', 'Muito eficiente para voz e streaming em tempo real'],
      ],
    },
    {
      title: 'Subamostragem de crominância',
      headers: ['Esquema', 'Redução de cor', 'Uso típico'],
      rows: [
        ['4:4:4', 'Nenhuma', 'Gráficos, texto colorido fino, pós-produção'],
        ['4:2:2', 'Metade horizontal', 'Produção televisiva e broadcast'],
        ['4:2:0', 'Metade horizontal e vertical', 'Consumo, web, smartphones, CCTV H.264/HEVC'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Contentor multimédia', en: 'Container / Wrapper', definition: 'Formato de ficheiro que agrega e sincroniza streams de vídeo, áudio e metadados (ex.: MP4, MKV, MXF).' },
    { pt: 'Taxa de fotogramas variável', en: 'Variable Frame Rate (VFR)', definition: 'Vídeo onde o intervalo temporal entre frames consecutivos não é constante.' },
    { pt: 'Subamostragem de crominância', en: 'Chroma Subsampling', definition: 'Redução da resolução dos canais de cor (Cb/Cr) em relação à luminância (Y).' },
    { pt: 'Decibéis em escala completa', en: 'dBFS (Decibels relative to Full Scale)', definition: 'Unidade digital de nível sonoro onde 0 dBFS corresponde ao limite máximo sem saturação.' },
    { pt: 'Remultiplexagem', en: 'Remuxing', definition: 'Transferir streams de um container para outro sem descodificar nem recodificar os dados.' },
  ],
  commonErrors: [
    {
      misconception: 'Dizer que «um ficheiro MP4 é sempre H.264».',
      correction: 'MP4 é apenas o container. Pode conter vídeo H.264, H.265/HEVC, AV1 ou MPEG-4 Part 2, e áudio AAC, MP3, Opus ou outros.',
      examTip: 'Identifica sempre separadamente Container, Codec de Vídeo e Codec de Áudio.',
    },
    {
      misconception: 'Confundir 0 dB SPL com 0 dBFS.',
      correction: '0 dB SPL é aproximadamente o limiar da audição humana (muito silencioso); 0 dBFS é o nível digital máximo antes de clipping.',
      examTip: 'SPL é acústico (no ar); dBFS é digital (no ficheiro/ADC).',
    },
  ],
  summary: [
    'dB SPL mede pressão sonora física; dBFS mede nível digital; LUFS mede sonoridade percebida.',
    'Containers (MP4, MKV, MXF) são distintos dos codecs (H.264, HEVC, AV1, FLAC, AAC, Opus).',
    'Nyquist-Shannon exige f_s > 2·f_max; cada bit PCM acrescenta ~6 dB de gama dinâmica.',
    'Inspecione sempre ficheiros com ffprobe/MediaInfo para verificar pix_fmt, bitrate, codec e CFR vs. VFR antes de qualquer processamento.',
  ],
  consolidationQuestions: [
    {
      id: 'a9m1-q1',
      kind: 'tecnica',
      question: 'Calcule o bitrate e a gama dinâmica teórica de um fluxo áudio PCM linear mono a 48 kHz e 16 bits.',
      expectedPoints: [
        'Bitrate = 48 000 × 16 × 1 = 768 000 bit/s (768 kbit/s).',
        'Gama dinâmica teórica ≈ 6,02 × 16 + 1,76 ≈ 98,1 dB (~96 dB).',
      ],
    },
    {
      id: 'a9m1-q2',
      kind: 'desenvolvimento',
      question: 'Explique a diferença entre container e codec, dando exemplos, e descreva os riscos de assumir que um vídeo de smartphone ou CCTV é CFR (taxa constante).',
      expectedPoints: [
        'Container organiza/sincroniza streams (MP4/MKV/MXF); codec comprime/descomprime vídeo ou áudio (H.264/HEVC/AV1/AAC/Opus).',
        'Em VFR, calcular tempos por número de frame / fps nominal gera desvios temporais e dessincronização áudio-vídeo.',
        'Necessidade de verificar r_frame_rate vs. avg_frame_rate e respeitar PTS com ffprobe.',
      ],
    },
  ],
  references: [
    {
      title: 'ISO/IEC 14496-12 — ISO base media file format (ISOBMFF)',
      source: 'ISO/IEC',
      category: 'norma',
      detail: 'Especificação base dos containers MP4 e derivados.',
    },
    {
      title: 'ITU-R BS.1770 — Algorithms to measure audio programme loudness',
      source: 'ITU-R',
      category: 'norma',
      detail: 'Definição normativa da medição em LUFS.',
    },
    {
      title: 'FFmpeg / ffprobe Official Documentation',
      source: 'FFmpeg Project',
      category: 'documentacao_oficial',
      detail: 'Referência oficial para inspeção técnica e remultiplexagem sem perdas.',
    },
  ],
};
