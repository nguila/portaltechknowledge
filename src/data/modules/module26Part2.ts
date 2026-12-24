import { ChapterContent } from '../../types/knowledge';

export const module26ChaptersPart2: ChapterContent[] = [
  {
    id: 'mod26-cap06',
    number: '06',
    title: '6. Inteligência de Dados e OSINT (Open Source Intelligence)',
    subtitle:
      'Ciclo de produção de informações, técnicas estruturadas de análise (SATs), recolha/limpeza/integração, estatística descritiva e visualização, link analysis/análise de redes, conceitos de machine learning e OSINT (geolocalização de imagens e redes sociais).',
    definition: [
      'A **inteligência de dados** transforma grandes volumes de informação bruta, dispersa e frequentemente ruidosa em conhecimento acionável e fundamentado para apoiar decisões estratégicas, operacionais ou investigativas.',
      'A **OSINT (Open Source Intelligence)** aplica esse mesmo rigor metodológico a **fontes abertas e legalmente acessíveis** (registos públicos, publicações académicas, imagens de satélite, redes sociais, infraestruturas de internet, bases geoespaciais), exigindo sempre verificação independente, avaliação da fiabilidade da fonte e conformidade legal (nomeadamente RGPD).',
    ],
    theory: [
      'É essencial distinguir **Dado** (registo bruto sem contexto), **Informação** (dado processado e contextualizado) e **Inteligência / Informações** (informação analisada, avaliada quanto à credibilidade e relevante para uma decisão).',
      'O maior inimigo da análise não é a falta de dados, mas os **vieses cognitivos** (viés de confirmação, ancoragem, disponibilidade, pensamento de grupo e *mirror-imaging*). As **Técnicas Estruturadas de Análise (SATs)** externalizam o raciocínio para que pressupostos e lacunas possam ser auditados e contestados.',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap06-sub01',
        title: 'Ciclo de Produção de Informações (Intelligence Cycle)',
        content: [
          '**Etapas Interligadas:** **1. Direção e Planeamento** (definição de *Priority Intelligence Requirements — PIRs* e âmbito) → **2. Recolha** (fontes abertas, bases estruturadas, telemetria autorizada) → **3. Processamento** (normalização, extração, tradução, desduplicação, indexação) → **4. Análise e Produção** (correlação, SATs, redação objetiva com níveis de confiança) → **5. Difusão** (formato adequado ao decisor) → **6. Feedback e Avaliação** (refina o próximo ciclo).',
          '**Sistema de Avaliação Almirantado / NATO (6×6):** separa claramente a **fiabilidade da fonte** (`A` completamente fiável a `F` não avaliável) da **credibilidade da informação** (`1` confirmada por outras fontes independentes a `6` verdade não determinável).',
        ],
      },
      {
        id: 'mod26-cap06-sub02',
        title: 'Técnicas Estruturadas de Análise (SATs)',
        content: [
          '**ACH (Analysis of Competing Hypotheses):** matriz de hipóteses mutuamente exclusivas vs. evidências, focando-se em **refutar** (procurar inconsistências) em vez de confirmar a hipótese favorita — fundamental para combater viés de confirmação.',
          '**Outras Técnicas Essenciais:** **Key Assumptions Check** (explicitar e testar pressupostos ocultos), **Indicators / Signposts** (sinais mensuráveis de mudança), **Red Team / Devil’s Advocacy** (desafiar a conclusão dominante), **Analysis of Alternatives (What-If / High-Impact Low-Probability)**, **Cronologias** e matrizes **SWOT / PMESII**.',
        ],
      },
      {
        id: 'mod26-cap06-sub03',
        title: 'Recolha, Limpeza e Integração de Dados',
        content: [
          '**ETL/ELT e Qualidade:** ingestão de CSV/JSON/XML/APIs/HTML público; **limpeza** (valores omissos, *outliers*, encoding UTF-8, datas normalizadas em **ISO 8601 UTC**, telefones em **E.164**); **resolução de entidades (*entity resolution*)** com *fuzzy matching* (Levenshtein, Jaro-Winkler) para unificar grafias diferentes da mesma pessoa, empresa ou domínio.',
          '**Rastreabilidade:** manter sempre ligação ao dado bruto original (*raw*), *timestamp* de recolha, URL/fonte e hash **SHA-256** para reprodutibilidade e cadeia de custódia.',
        ],
      },
      {
        id: 'mod26-cap06-sub04',
        title: 'Estatística Descritiva e Visualização de Dados',
        content: [
          '**Medidas Descritivas:** tendência central (**média, mediana, moda** — usar mediana quando há *outliers* severos), dispersão (**variância, desvio-padrão, IQR — intervalo interquartil, amplitude**), distribuições e percentis (`p50/p90/p99`), correlação (**Pearson** linear vs. **Spearman** monotónica — lembrando que *correlação não implica causalidade*).',
          '**Visualização Honesta:** escolher gráficos adequados à pergunta (linhas para séries temporais, histogramas/boxplots para distribuição, *scatter* para relações, *heatmaps* para densidade espaciotemporal) evitando eixos truncados enganadores, excesso de categorias e mapas *coropléticos* não normalizados por população.',
        ],
      },
      {
        id: 'mod26-cap06-sub05',
        title: 'Link Analysis e Análise de Redes (SNA)',
        content: [
          '**Representação em Grafo:** **nós** (pessoas, organizações, contas, domínios, IPs, viaturas, telefones) e **arestas** (comunicações, propriedade, transações, co-localização, *timestamps*, pesos e direção).',
          '**Métricas de Centralidade e Estrutura:** **Degree** (número de ligações diretas), **Betweenness** (nós-ponte que ligam comunidades distintas), **Closeness** (rapidez de alcance na rede), **PageRank / Eigenvector** (influência ligada a nós influentes), deteção de **comunidades** (algoritmo de Louvain/Leiden) e **caminhos mínimos**. Ferramentas de referência: **Gephi, Maltego, NetworkX, Neo4j, i2 Analyst’s Notebook**.',
        ],
      },
      {
        id: 'mod26-cap06-sub06',
        title: 'Conceitos de Machine Learning',
        content: [
          '**Paradigmas:** **Supervisionado** (classificação/regressão com dados rotulados: regressão logística, árvores/Random Forest, XGBoost, redes neuronais), **Não Supervisionado** (clustering *k-means/DBSCAN/HDBSCAN*, redução dimensional PCA/UMAP, deteção de anomalias *Isolation Forest*) e **Por Reforço**.',
          '**Avaliação e Riscos:** divisão *train/validation/test* (temporal em séries!), prevenção de *overfitting/data leakage*, métricas adequadas a classes desbalanceadas (**Precision, Recall, F1, PR-AUC** em vez de *accuracy* simples), explicabilidade (**SHAP**) e **limitação crítica** de falsos positivos/negativos em contextos decisórios sensíveis.',
        ],
      },
      {
        id: 'mod26-cap06-sub07',
        title: 'OSINT: Geolocalização de Imagens e Redes Sociais',
        content: [
          '**Geolocalização e Cronolocalização (GEOINT aberto):** análise sistemática de pistas visuais — arquitetura, sinalização rodoviária, vegetação, tipos de tomadas/postes elétricos, matrícula/idioma, relevo montanhoso, **sombras solares** (azimute e elevação do Sol via SunCalc para confirmar hora/data ou latitude), contraste com **imagens de satélite históricas** (Google Earth, Sentinel-2, Esri Wayback) e **Street View**.',
          '**Redes Sociais e Infraestrutura Aberta (SOCMINT):** pivotagem ética por *username*, email/domínio público, pesquisa reversa de imagem, análise temporal de publicações (fusos horários), metadados **EXIF** (quando ainda presentes), verificação contra **manipulação/desinformação** (deepfakes, reciclagem de fotos antigas) e arquivamento verificável (hash + captura completa da página + cabeçalhos/timestamp).',
          '**Ética, OPSEC e Legalidade:** usar contas/perfis de investigação separados e apenas em fontes públicas permitidas, respeitar termos/enquadramento legal (evitar intrusão ou recolha ilícita de dados privados) e minimização **RGPD**.',
        ],
      },
    ],
    architecture: {
      description: [
        'Um fluxo profissional de Inteligência de Dados e OSINT parte de requisitos claros (PIRs), ingere fontes abertas e internas preservando integridade/hash, aplica limpeza/resolução de entidades e combina SATs (ACH), estatística descritiva, link analysis e ML supervisionado/não supervisionado antes da produção final.',
      ],
      components: [
        {
          name: 'Ingestão & Preservação',
          role: 'Recolha rastreável e cadeia de custódia',
          details: 'APIs públicas, imagens de satélite, registos oficiais, snapshot HTML/PDF + SHA-256 + timestamp UTC.',
        },
        {
          name: 'Normalização & Entity Resolution',
          role: 'Qualidade e ligação de dados heterogéneos',
          details: 'UTF-8, ISO 8601, E.164, deduplicação fuzzy e consolidação de aliases/domínios.',
        },
        {
          name: 'Motor Analítico (Estatística, SNA, ML)',
          role: 'Deteção de padrões e relações',
          details: 'Distribuições/IQR, centralidades em grafo (Louvain/Betweenness) e modelos explicáveis (SHAP).',
        },
        {
          name: 'SATs & Produto de Inteligência',
          role: 'Redução de viés e apoio à decisão',
          details: 'ACH, Key Assumptions Check, matriz Almirantado (A–F / 1–6) e graus explícitos de confiança.',
        },
      ],
      diagramId: 'ai-secops-pipeline',
    },
    usageExamples: [
      'Conduzir uma matriz **ACH** para avaliar três explicações concorrentes para uma campanha de desinformação online antes de redigir relatório de conclusões.',
      'Construir um grafo **NetworkX/Neo4j** cruzando entidades societárias públicas e domínios registados para identificar nós-ponte (`betweenness`) numa rede complexa.',
      'Verificar a autenticidade e localização de uma fotografia pública cruzando ângulo de sombras (SunCalc), elementos arquitetónicos e imagem de satélite recente vs. histórica.',
    ],
    codeExamples: [
      {
        title: 'Estatística Descritiva e Análise de Redes (Python + NetworkX)',
        language: 'python',
        code: `import statistics
import networkx as nx

# 1. Estatística descritiva robusta a outliers
latencias_ms = [12, 14, 15, 13, 16, 14, 18, 220]
print("Média:", round(statistics.mean(latencias_ms), 2))
print("Mediana:", statistics.median(latencias_ms))
q1, _, q3 = statistics.quantiles(latencias_ms, n=4)
print("IQR:", q3 - q1)

# 2. Link Analysis: centralidade de grau e intermediação (nós-ponte)
G = nx.Graph()
G.add_edges_from([
    ("Entidade_A", "Intermediario"),
    ("Entidade_B", "Intermediario"),
    ("Intermediario", "Empresa_X"),
    ("Empresa_X", "Dominio_1"),
    ("Empresa_X", "Dominio_2"),
])
print("Degree:", {k: round(v, 3) for k, v in nx.degree_centrality(G).items()})
print("Betweenness:", {k: round(v, 3) for k, v in nx.betweenness_centrality(G).items()})`,
        explanation:
          'Exemplo conciso comparando média vs. mediana/IQR na presença de um *outlier* e calculando métricas clássicas de *link analysis* para localizar nós-ponte.',
      },
      {
        title: 'Checklist Estruturado de Verificação OSINT & Matriz ACH (YAML)',
        language: 'yaml',
        code: `investigacao_osint:
  pir: "Verificar se a imagem viral foi captada em Lisboa em 2026-12-20."
  avaliacao_nato:
    fonte: "C"          # Bastante fiável (publicação pública secundária)
    credibilidade: "3"  # Possivelmente verdadeira (corroboração parcial)
  triangulacao:
    exame_sombra_solar: "Azimute consistente com ~14:15 UTC (Inverno)"
    correspondencia_satelite: "Pormenor da fachada coincide com imagem de 2025-09"
    pesquisa_reversa: "Sem ocorrências anteriores a 2026-12-20"
  preservacao:
    url_arquivo: "https://archive.example/snapshot"
    sha256: "<hash-sha256-da-imagem-original>"
  nivel_confianca: "Moderado-Elevado (pendente segunda fonte independente)"`,
        explanation:
          'Modelo de documentação reprodutível para relatórios OSINT integrando avaliação NATO (A–F/1–6), triangulação geoespacial/temporal e preservação por hash.',
      },
    ],
    comparisonTable: {
      title: 'Matriz Rápida: Métricas de Link Analysis e Paradigmas de ML',
      headers: ['Conceito', 'Categoria', 'O que Responde', 'Cuidado Analítico'],
      rows: [
        ['Degree Centrality', 'SNA / Grafo', 'Quem tem mais ligações diretas?', 'Alto volume não implica papel decisor (pode ser hub público)'],
        ['Betweenness Centrality', 'SNA / Grafo', 'Quem liga grupos separados (ponte)?', 'Sensível a ligações em falta no grafo recolhido'],
        ['Supervisionado (XGBoost)', 'Machine Learning', 'Classificar/prever com exemplos rotulados', 'Requer rótulos fiáveis; vigiar overfitting e drift'],
        ['Clustering / Anomaly', 'ML Não Supervisionado', 'Encontrar grupos ocultos ou desvios', 'Anomalia estatística não equivale a má intenção'],
        ['ACH (SAT)', 'Análise Estruturada', 'Qual hipótese sobrevive a mais refutações?', 'Exige evidência diagnóstica (que distingue hipóteses)'],
      ],
    },
    advantages: [
      'A combinação de SATs (raciocínio explícito) com estatística/SNA/ML reduz dramaticamente o risco de erro por viés de confirmação.',
      'A metodologia OSINT permite triangulação rápida, barata e auditável a partir de fontes abertas.',
      'O arquivamento imediato com SHA-256 protege a investigação contra eliminação ou edição posterior de conteúdos online.',
    ],
    limitations: [
      'Dados de redes sociais sofrem de ruído, contas automatizadas (*bots*), descontextualização e manipulação sintética (deepfakes).',
      'Modelos de Machine Learning podem herdar vieses dos dados históricos e falhar em cenários inéditos (*distribution shift*).',
      'Fontes abertas fornecem uma visão parcial — ausência de evidência online nunca equivale a evidência de ausência.',
    ],
    bestPractices: [
      'Separar rigorosamente **factos observados**, **suposições** e **juízos analíticos** (com grau explícito de confiança).',
      'Usar sempre pelo menos duas fontes ou métodos independentes (ex.: satélite + sombra + registo público) antes de confirmar uma geolocalização.',
      'Respeitar integralmente o enquadramento legal de proteção de dados (RGPD), termos éticos e proporcionalidade na recolha.',
    ],
    enterpriseUseCases: [
      'Threat Intelligence estratégica e operacional (CTI) em SOCs correlacionando indicadores públicos e TTPs.',
      'Due diligence, deteção de fraude financeira/societária e mapeamento de redes de entidades com Neo4j/Link Analysis.',
      'Verificação de factos, autenticidade de imagem/vídeo e monitorização de riscos reputacionais ou geopolíticos.',
    ],
    relatedTechnologies: [
      { name: 'QGIS & Sentinel Hub', relationship: 'Sistemas de informação geográfica e imagens de satélite abertas.' },
      { name: 'Maltego, Neo4j & Gephi', relationship: 'Plataformas de visualização e análise matemática de grafos.' },
      { name: 'scikit-learn & SHAP', relationship: 'Treino e explicabilidade de modelos de Machine Learning tabulares.' },
      { name: 'ExifTool & Hunchly', relationship: 'Extração de metadados e preservação forense de recolhas web.' },
    ],
    summary: [
      'O ciclo de informações (Planeamento → Recolha → Processamento → Análise → Difusão → Feedback) e o código NATO (A–F/1–6) disciplinam o trabalho analítico.',
      'SATs (como ACH), estatística robusta (mediana/IQR), link analysis e ML explicável complementam-se na extração de conclusões auditáveis.',
      'OSINT rigoroso cruza múltiplas pistas independentes (geolocalização, sombras, satélite, redes sociais) com preservação SHA-256 e respeito legal.',
    ],
  },
  {
    id: 'mod26-cap07',
    number: '07',
    title: '7. Eletrónica, Captação e Sinal',
    subtitle:
      'Circuitos analógicos e eletricidade, microcontroladores e eletrónica digital, baterias/alimentação, transdutores/sensores, propagação/antenas/RF, análise de espetro e SDR, captação de imagem/áudio, design/fabrico à medida e metalomecânica de precisão.',
    definition: [
      'A área de **eletrónica, captação e sinal** abrange o projeto, operação, medição e integração de hardware físico — desde leis elétricas fundamentais, circuitos analógicos/digitais e gestão de energia até propagação de radiofrequência (RF), receção definida por software (**SDR**), transdutores audiovisuais e fabrico mecânico de precisão.',
      'É o domínio que liga o mundo físico (tensão, corrente, luz, pressão acústica, ondas eletromagnéticas) ao mundo digital (bits, amostras I/Q, telemetria, ficheiros de áudio/vídeo).',
    ],
    theory: [
      'Em circuitos elétricos, as **Leis de Ohm** (`V = R · I`, `P = V · I`) e de **Kirchhoff** (tensões em malha e correntes em nó) regem regimes contínuos (DC) e, sob forma fasorial complexa (impedância `Z = R + jX`), regimes alternados (AC).',
      'Em radiofrequência, o comprimento de onda relaciona-se com a frequência via `λ = c / f` (`c ≈ 3×10⁸ m/s`), condicionando diretamente a geometria de antenas, linhas de transmissão (casamento de impedância típico de **50 Ω** em RF e **75 Ω** em vídeo/TV) e perdas de propagação no espaço livre (**Equação de Friis**).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap07-sub01',
        title: 'Circuitos Analógicos e Eletricidade',
        content: [
          '**Componentes Passivos e Ativos:** resistências, condensadores (`Z = 1/jωC`), bobines/indutores (`Z = jωL`), díodos (retificação, Schottky, Zener, TVS contra transientes), transístores (**BJT** e **MOSFET** como interruptor/amplificador) e **amplificadores operacionais (Op-Amp)** em topologias inversora, não-inversora, seguidor de tensão, comparador e filtros ativos **RC/RLC** (*passa-baixo, passa-alto, passa-banda, notch*).',
          '**Instrumentação e Segurança:** multímetro True-RMS, osciloscópio (largura de banda, sondas ×1/×10), gerador de sinais, analisador lógico, *grounding/shielding* contra ruído EMI, isolamento galvânico (optoacopladores/transformadores) e proteção elétrica (fusíveis, RCD/diferencial, **ESD**).',
        ],
      },
      {
        id: 'mod26-cap07-sub02',
        title: 'Microcontroladores e Eletrónica Digital',
        content: [
          '**Lógica Digital:** portas lógicas, álgebra de Boole, *flip-flops*, registos, contadores, lógica **CMOS (3,3 V / 1,8 V / 5 V)**, níveis lógicos e *debouncing* de botões.',
          '**Plataformas Embebidas:** **MCUs** (ARM Cortex-M / **STM32**, **ESP32**, AVR/RP2350), **FPGAs** (lógica paralela determinística em tempo real/DSP) e **SoCs/SBCs** (Raspberry Pi/Linux embebido).',
          '**Barramentos e Periféricos:** **UART** (assíncrono), **SPI** (síncrono rápido, full-duplex), **I²C** (2 fios com *pull-ups*, endereçamento), **CAN** (automóvel/industrial robusto), **USB**, **ADC** (resolução em bits e taxa de amostragem), **DAC**, **PWM**, interrupções e **DMA**.',
        ],
      },
      {
        id: 'mod26-cap07-sub03',
        title: 'Baterias e Alimentação',
        content: [
          '**Químicas Principais:** **Li-Ion / LiPo** (3,6–3,7 V nominal / 4,2 V máx.; alta densidade energética, exige **BMS** obrigatório contra sobrecarga/sobredescarga/curto-circuito e gestão térmica), **LiFePO₄** (3,2 V nominal; elevada segurança e ciclos), **NiMH** (1,2 V) e **Chumbo-Ácido/AGM** (arranque/UPS).',
          '**Regulação de Tensão:** **LDO** (baixo ruído, ideal para RF/áudio, dissipa `(Vin-Vout)·I` em calor) vs. **Conversores Comutados (Buck, Boost, Buck-Boost)** (eficiência 85–96 %, mas geram *ripple*/ruído EMI que requer filtragem LC). Dimensionamento de autonomia: `t = (Capacidade_Wh × η) / Potência_carga_W`, considerando temperatura e *derating*.',
        ],
      },
      {
        id: 'mod26-cap07-sub04',
        title: 'Transdutores e Sensores',
        content: [
          '**Tipos Principais:** acústicos (microfones MEMS/eletreto/condensador/dinâmicos), óticos (CMOS/CCD, fotodíodos, IR/térmicos), inerciais (**IMU**: acelerómetro + giroscópio + magnetómetro), ambientais (temperatura, humidade, pressão barométrica/altitude), magnéticos (efeito Hall), químicos/gás e proximidade (ultrassons, LiDAR, radar mmWave).',
          '**Condicionamento de Sinal:** ponte de Wheatstone, amplificadores de instrumentação (**INA** com elevado **CMRR**), filtros *anti-aliasing* antes do ADC e calibração (*offset*, ganho, linearização e compensação térmica).',
        ],
      },
      {
        id: 'mod26-cap07-sub05',
        title: 'Propagação, Antenas e Radiofrequência (RF)',
        content: [
          '**Mecanismos de Propagação:** linha de vista (**LOS**), **Zona de Fresnel** (desobstrução mínima de 60% da 1.ª zona), reflexão, difração (obstáculos), refração atmosférica, absorção (chuva/folhagem em micro-ondas) e *multipath fading*.',
          '**Antenas e Parâmetros:** dipolo λ/2, monopolo λ/4, Yagi-Uda (diretiva), patch/helicoidal (GNSS/circular), log-periódica (banda larga) e *phased arrays* (beamforming). Métricas críticas: **Ganho (dBi/dBd)**, **diagrama de radiação**, **polarização** (vertical/horizontal/circular RHCP/LHCP), **VSWR / Return Loss (S11)** (idealmente `< 1,5:1` / `≤ -14 dB`) e **Figura de Ruído (NF)** do recetor.',
        ],
      },
      {
        id: 'mod26-cap07-sub06',
        title: 'Análise de Espetro e Software Defined Radio (SDR)',
        content: [
          '**Análise de Espetro:** visualização no domínio da frequência (**RBW** — Resolution Bandwidth, **VBW**, *Noise Floor*, *DANL*, *Waterfall*), deteção de portadoras estreitas vs. banda larga, *frequency hopping (FHSS)*, espurios, harmónicas e intermodulação (**IP3**).',
          '**SDR (Software Defined Radio):** arquitetura que substitui filtros/desmoduladores analógicos dedicados por **amostragem I/Q** (*In-phase* e *Quadrature*) processada em software/FPGA (**GNU Radio, SDR#, GQRX, SDR++**). Plataformas comuns: **RTL-SDR** (receção económica 24–1766 MHz), **Airspy / SDRplay**, **HackRF** e **USRP / BladeRF / PlutoSDR** (alta gama, maior largura de banda instantânea e bits ADC). Atenção à **faixa dinâmica** e saturação do *front-end* (filtros *band-pass*/atenuadores evitam sobrecarga por transmissores fortes).',
        ],
      },
      {
        id: 'mod26-cap07-sub07',
        title: 'Sistemas e Equipamentos de Captação de Imagem e de Áudio',
        content: [
          '**Imagem:** sensores **CMOS** (global shutter vs. rolling shutter), tamanho do sensor/pixel (desempenho em baixa luz/SNR), **lentes** (distância focal, abertura `f/`, ângulo de visão, profundidade de campo, filtro IR-cut vs. visão noturna IR/NIR), **WDR/HDR** (cenas de alto contraste) e interfaces (SDI, HDMI, MIPI CSI, GigE Vision, IP/RTSP).',
          '**Áudio:** cápsulas **omnidirecional, cardioide, supercardioide/shotgun** (diretividade e rejeição fora de eixo), **SPL máximo**, ruído próprio (dBA), alimentação **Phantom +48V**, ligações **balanceadas (XLR/TRS)** para rejeitar interferência em cabos longos e pré-amplificadores de baixo ruído (*EIN*).',
        ],
      },
      {
        id: 'mod26-cap07-sub08',
        title: 'Soluções Eletrónicas à Medida (Design e Fabrico)',
        content: [
          '**Fluxo de Engenharia:** requisitos elétricos/mecânicos/térmicos → esquema elétrico (**KiCad / Altium**) → simulação (**LTspice/ngspice**) → layout **PCB** (impedância controlada 50 Ω/90 Ω diferencial USB, planos de massa contínuos, *decoupling* próximo dos pinos, regras IPC-2221/EMI) → geração **Gerber/BOM/Pick-and-Place** → fabrico/montagem SMD (pasta de solda, *stencil*, forno *reflow* ou retrabalho com ar quente) → *bring-up*, testes de fumo com fonte limitada em corrente e validação EMC/ambiental.',
        ],
      },
      {
        id: 'mod26-cap07-sub09',
        title: 'Metalomecânica e Maquinação de Precisão',
        content: [
          '**Materiais e Envolventes:** alumínio (6061-T6 / 7075 — leve, ótima dissipação térmica e blindagem RF), aço inoxidável (304/316 — resistência mecânica/corrosão), latão/cobre (RF/conectores/térmico) e polímeros técnicos (POM/Delrin, PTFE/Teflon dielétrico, PEEK, policarbonato).',
          '**Processos de Fabrico e Metrologia:** **CAD/CAM** (Fusion/FreeCAD/SolidWorks), **fresagem e torneamento CNC** (tolerâncias ISO 2768 / IT7–IT6, roscas métricas), corte laser/jato de água, dobra de chapa e **impressão 3D** (FDM/SLA/SLS para protótipos). Controlo dimensional com **paquímetro digital, micrómetro, relógio comparador** e acabamentos (anodização, passivação, vedação **IP65/IP68** com O-rings).',
        ],
      },
    ],
    architecture: {
      description: [
        'A cadeia de captação e processamento de sinal RF/SDR une o domínio físico eletromagnético (antena, casamento 50 Ω, filtros/LNA), o domínio analógico/conversão (mixer, ADC I/Q, relógio estável) e o domínio digital/DSP (FFT, espetrograma/waterfall, desmodulação em GNU Radio ou FPGA), suportada por alimentação de baixo ruído e chassis mecânico blindado.',
      ],
      components: [
        {
          name: 'Antena & Front-End RF (50 Ω)',
          role: 'Captação seletiva do sinal',
          details: 'Adaptação de impedância (VSWR < 1,5), filtro passa-banda pré-seletor, proteção ESD e LNA de baixo ruído (NF).',
        },
        {
          name: 'Conversão & Amostragem I/Q (SDR)',
          role: 'Digitalização da banda de interesse',
          details: 'Oscilador local (TCXO/OCXO/GPSDO), misturador em quadratura I/Q e ADC com faixa dinâmica adequada.',
        },
        {
          name: 'Processamento DSP / FFT / Áudio',
          role: 'Análise espetral e extração de sinal',
          details: 'Janelamento (Hann/Blackman), FFT em tempo real, waterfall, filtragem FIR/IIR e desmodulação digital.',
        },
        {
          name: 'Alimentação & Chassis CNC',
          role: 'Estabilidade elétrica e blindagem EMI',
          details: 'Bateria Li-Ion/LiFePO₄ com BMS, reguladores Buck+LDO, caixa alumínio CNC anodizada e vedação IP.',
        },
      ],
      diagramId: 'rf-sdr-tscm-chain',
    },
    usageExamples: [
      'Cálculo de *link budget* RF (potência TX + ganho TX − perdas espaço livre − perdas cabos + ganho RX ≥ sensibilidade RX) antes de instalar uma antena exterior.',
      'Medição de ruído de alimentação num pré-amplificador de microfone comparando *ripple* de um conversor Buck diretamente vs. filtrado por LC + LDO de baixo ruído.',
      'Projeto completo de caixa estanque em alumínio CNC (IP67) para alojar PCB customizada com conectores SMA/N, junta O-ring e dissipação térmica passiva.',
    ],
    codeExamples: [
      {
        title: 'Cálculos de RF: Comprimento de Onda, Friis (FSPL) e Link Budget',
        language: 'python',
        code: `import math

def fspl_db(freq_mhz: float, dist_km: float) -> float:
    """Perda de propagação em espaço livre (FSPL) em dB."""
    return 32.44 + 20 * math.log10(freq_mhz) + 20 * math.log10(dist_km)

def comprimento_onda_m(freq_mhz: float) -> float:
    return 299.792458 / freq_mhz

def link_budget(ptx_dbm: float, gtx_dbi: float, grx_dbi: float, perdas_cabos_db: float,
                freq_mhz: float, dist_km: float) -> float:
    return ptx_dbm + gtx_dbi + grx_dbi - perdas_cabos_db - fspl_db(freq_mhz, dist_km)

freq = 433.92
dist = 2.0
print(f"λ @ {freq} MHz = {comprimento_onda_m(freq)*100:.2f} cm (dipolo λ/2 ≈ {comprimento_onda_m(freq)*50:.1f} cm)")
print(f"FSPL ({dist} km) = {fspl_db(freq, dist):.2f} dB")
print(f"Potência recebida = {link_budget(14, 2.15, 2.15, 2.0, freq, dist):.2f} dBm")`,
        explanation:
          'Script rápido de engenharia RF para dimensionamento de antenas (dipolo λ/2), perdas de espaço livre (FSPL) e margem de ligação (*link budget*).',
      },
      {
        title: 'Dimensionamento de Bateria Li-Ion / LiFePO₄ e Autonomia Real',
        language: 'python',
        code: `def autonomia_horas(capacidade_mah: float, tensao_nom_v: float,
                    potencia_carga_w: float, eficiencia_reg: float = 0.88,
                    dod_seguro: float = 0.80) -> float:
    """Calcula autonomia considerando eficiência do conversor e profundidade de descarga."""
    energia_wh = (capacidade_mah / 1000.0) * tensao_nom_v * dod_seguro
    return (energia_wh * eficiencia_reg) / potencia_carga_w

print("Li-Ion 3S 5000mAh @ 4W:", round(autonomia_horas(5000, 11.1, 4.0), 1), "h")
print("LiFePO4 4S 20000mAh @ 12W:", round(autonomia_horas(20000, 12.8, 12.0, 0.90, 0.85), 1), "h")`,
        explanation:
          'Estima a autonomia real em campo descontando eficiência do regulador DC-DC e margem segura de descarga para preservar ciclos da bateria.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Barramentos Embebidos e Plataformas SDR',
      headers: ['Tecnologia / Barramento', 'Velocidade / Largura', 'Topologia / Fios', 'Pontos Fortes', 'Limitações / Notas'],
      rows: [
        ['UART', 'Até poucos Mbps', 'TX/RX (+ GND), ponto-a-ponto', 'Simples, ideal para debug/GNSS', 'Sem clock comum; erro se baud divergir'],
        ['I²C', '100 kHz–3,4 MHz', 'SDA/SCL (pull-ups), multi-dispositivo', 'Apenas 2 fios p/ muitos sensores', 'Sensível a capacitância/cabos longos'],
        ['SPI', '10–80+ MHz', 'MOSI/MISO/SCLK/CS', 'Full-duplex rápido (displays, SD, ADC)', '1 pino CS por dispositivo'],
        ['RTL-SDR', '~2,4 MSPS (8-bit)', 'RX apenas (24–1766 MHz)', 'Baixo custo, ótimo para varredura básica', 'Faixa dinâmica limitada (~48 dB)'],
        ['USRP / BladeRF / Pluto', '20–61+ MSPS (12–16 bit)', 'TX/RX (ampla banda)', 'Elevada precisão, clocking/FPGA', 'Exige licença/blindagem para TX'],
      ],
    },
    advantages: [
      'Dominar hardware + RF + DSP + mecânica permite construir soluções integradas do sensor ao software, sem caixas negras.',
      'SDR reduz radicalmente o custo de monitorização e análise espetral multi-norma face a equipamentos dedicados legados.',
      'A combinação de PCB bem desenhada (EMI/massa) e caixa alumínio CNC maximiza fiabilidade e relação sinal-ruído (SNR).',
    ],
    limitations: [
      'Sinais RF reais em ambiente urbano estão sujeitos a forte interferência, *multipath* e dessensibilização do recetor por transmissores próximos.',
      'Baterias de lítio apresentam risco térmico sério sem BMS adequado e proteção mecânica contra perfuração/esmagamento.',
      'Transmissão de radiofrequência fora de bandas isentas (ISM) ou sem licença legal é estritamente proibida.',
    ],
    bestPractices: [
      'No *bring-up* de placas novas, energizar sempre primeiro com **fonte de bancada limitada em corrente** e testar continuidade nos rails de alimentação.',
      'Respeitar planos de massa contínuos, desacoplamento local (`100 nF` + bulk) e trilhos de 50 Ω em qualquer PCB com RF ou sinais rápidos.',
      'Em RF/SDR, usar cabos coaxiais de baixa perda (ex.: LMR-400 em UHF/SHF), conectores de qualidade (SMA/N) e atenuadores calibrados.',
    ],
    enterpriseUseCases: [
      'Desenvolvimento de sistemas IoT/telemetria industrial, nós de monitorização ambiental e gateways com autonomia solar/LiFePO₄.',
      'Caracterização de interferências eletromagnéticas, certificação pré-EMC e inspeção de espetro com analisadores e SDR.',
      'Construção de invólucros CNC e bancadas de teste acústico/ótico de precisão para calibração de sensores.',
    ],
    relatedTechnologies: [
      { name: 'KiCad 8/9 & LTspice', relationship: 'Projeto completo de esquemas/PCBs e simulação analógica.' },
      { name: 'GNU Radio & SDR++', relationship: 'Processamento DSP em fluxo e análise visual I/Q.' },
      { name: 'FreeCAD / CNC (G-code)', relationship: 'Modelação paramétrica e maquinação de precisão.' },
      { name: 'STM32 / ESP32 / Zephyr RTOS', relationship: 'Firmware determinístico de baixo consumo para sensores e atuadores.' },
    ],
    summary: [
      'Eletrónica sólida liga leis físicas (Ohm/Kirchhoff/Friis) a circuitos analógicos/digitais, alimentação eficiente (BMS + Buck/LDO) e sensores calibrados.',
      'RF e SDR permitem observar e processar o espetro com flexibilidade, exigindo atenção a antenas, VSWR, impedância 50 Ω e faixa dinâmica.',
      'Fabrico de PCB e metalomecânica de precisão (alumínio CNC, tolerâncias e IP65/68) transformam protótipos em equipamentos fiáveis.',
    ],
  },
  {
    id: 'mod26-cap08',
    number: '08',
    title: '8. Segurança Física e Intrusão',
    subtitle:
      'Mecanismos de fecho e conceitos de abertura não destrutiva em serralharia/auditoria, sistemas de alarme contra intrusão, videovigilância (CCTV), controlo físico de acessos e contravigilância técnica (TSCM).',
    definition: [
      'A **segurança física** constitui a primeira barreira de proteção de pessoas, instalações, equipamentos e ativos digitais — aplicando o modelo **Deter → Detetar → Atrasar → Responder** (em profundidade concêntrica, do perímetro exterior até à sala segura/bastidor).',
      'Um perímetro cibernético robusto colapsa rapidamente se um intruso conseguir acesso físico desimpedido a portas, painéis de rede, servidores ou bastidores. Este capítulo cobre também a **contravigilância técnica (TSCM)** destinada a identificar e mitigar dispositivos clandestinos de captação ou transmissão.',
    ],
    theory: [
      'A eficácia da segurança física resulta do equilíbrio entre **tempo de atraso físico** (portas blindadas, cilindros certificados, vidros laminados) e **tempo de deteção + resposta** (sensores de alarme, CCTV monitorizado, rondas). Nenhum mecanismo isolado é inviolável: o objetivo técnico é garantir que o **tempo de atraso excede o tempo de resposta**.',
      'A **segurança por camadas (*onion model*)** combina barreiras naturais/CPTED, perímetro (veda, iluminação), envolvente do edifício (fechaduras, alarmes, CCTV), zonas interiores controladas (controlo de acessos) e cofres/bastidores dedicados.',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap08-sub01',
        title: 'Mecanismos de Fecho e Princípios de Abertura Não Destrutiva (Serralharia / Auditoria)',
        content: [
          '**Anatomia de Cilindros e Fechaduras:** **pin-tumbler** (pinos de chave e contra-pinos com mola alinhados numa *shear line*), **pinos de segurança** (*spool, serrated, mushroom*), **wafer/palhetas**, **dimple** (multiponto, frequentemente com pinos laterais/magnéticos) e **disc-detainer** (discos rotativos, elevada resistência). Cadeados variam entre arco endurecido, *double ball locking* e corpo blindado.',
          '**Abertura Não Destrutiva (Conceito Defensivo/Profissional):** aplicada exclusivamente por serralheiros credenciados, equipas de emergência ou auditores de *physical red team* com **autorização expressa**. Explora tolerâncias mecânicas de fabrico, feedback táctil ou desalinhamento entre pinos (*single-pin*, *raking*), *shimming* em trincos não protegidos (*deadlatch* inoperante) ou chaves de impacto (*bumping*) em cilindros antigos sem proteção.',
          '**Mitigações e Normas:** exigir cilindros certificados **EN 1303** (resistência ao ataque/gazua/perfuração/extração), fechaduras **EN 12209**, proteção anti-snap/anti-bumping/anti-picking (pinos telescópicos, discos, barra rígida em aço endurecido), *deadlatch* corretamente ajustado e escudos magnéticos/de segurança. Chaves com perfil patenteado impedem duplicação não autorizada.',
        ],
      },
      {
        id: 'mod26-cap08-sub02',
        title: 'Sistemas de Alarme contra Intrusão (EN 50131)',
        content: [
          '**Arquitetura e Graus:** central de intrusão com **bateria de backup**, comunicadores redundantes (**Ethernet + 4G/LTE** com supervisão de link), teclados e zonas supervisionadas (**EOL / DEOL** — resistências de fim de linha que distinguem repouso, alarme, corte de cabo e curto-circuito/sabotagem *tamper*). A norma **EN 50131** define Graus **1 a 4** (do risco baixo residencial ao grau 4 para infraestruturas de altíssima segurança).',
          '**Sensores:** contactos magnéticos (portas/janelas), **PIR** (infravermelho passivo — deteção térmica), **micro-ondas** (efeito Doppler), **dupla tecnologia (PIR + MW)** para reduzir falsos alarmes, deteção acústica de quebra de vidro, sísmicos/vibração (cofres/paredes) e barreiras perimetrais (IR ativo, fibra sensora, radar). Atenção à mitigação de **anti-masking** (Grau 3/4) e **jamming RF** em sensores sem fios.',
        ],
      },
      {
        id: 'mod26-cap08-sub03',
        title: 'Videovigilância (CCTV) e Controlo Físico de Acessos',
        content: [
          '**CCTV IP Moderno:** câmaras em VLAN dedicada e isolada (sem acesso direto à Internet!), alimentação **PoE (802.3af/at)**, protocolos **ONVIF Profile S/T/G**, compressão H.265/AV1, gravação em **NVR/VMS** com redundância RAID, **sincronização NTP obrigatória** e *signing* criptográfico de vídeo para valor probatório. Dimensionamento por **DORI** (*Detection, Observation, Recognition, Identification* — ex.: `≥ 250 px/m` para identificação segundo IEC 62676-4). Conformidade **RGPD/CNPD**: sinalização visível, zonas de privacidade/mascaramento, retenção limitada (tipicamente 30 dias salvo preservação específica).',
          '**Controlo Físico de Acessos:** leitura de **cartões seguros (DESFire EV2/EV3 com AES-128)** em vez de cartões legados clonáveis (**EM4100 125 kHz** ou **MIFARE Classic**), protocolos cifrados **OSDP v2 (Secure Channel)** substituindo **Wiegand** (não cifrado), biometria com cuidado de privacidade (templates cifrados/match-on-card), **anti-passback**, prevenção de **tailgating/piggybacking** (torniquetes/eclusas *mantraps*) e **fail-safe** (saída livre em incêndio) vs. **fail-secure** (mantém trancado sem energia).',
        ],
      },
      {
        id: 'mod26-cap08-sub04',
        title: 'Contravigilância Técnica (TSCM — Technical Surveillance Countermeasures)',
        content: [
          '**Objetivo:** inspeção física, eletrónica, ótica e radioelétrica sistemática de salas sensíveis para detetar, localizar e neutralizar ameaças de escuta clandestina, microcâmaras ocultas, transmissores RF, acoplamentos em linhas elétricas/telefónicas ou vulnerabilidades de emanação.',
          '**Metodologia em Camadas:**\n- **Inspeção Física e Visual:** verificação minuciosa de tetos falsos, tomadas, móveis, condutas, cablagem estranha e reflexos de micro-lentes (**deteção ótica**).\n- **Varredura de Espetro RF:** analisadores de espetro/SDR rápidos comparando o ambiente alvo contra um perfil de referência (*baseline*) para identificar portadoras anómalas contínuas, *burst*, *spread spectrum* ou Wi-Fi/BLE/GSM não autorizados.\n- **NLJD (Non-Linear Junction Detector):** emite sinal RF e deteta **semicondutores** (2.ª harmónica forte vs. 3.ª harmónica de junções metálicas oxidadas), localizando eletrónica oculta **mesmo quando desligada ou sem bateria**.\n- **Inspeção Térmica e de Linhas:** câmara termográfica (fontes ativas dissipam calor), **TDR** (*Time Domain Reflectometry*) e acopladores para inspecionar linhas de energia/telefone/Ethernet em busca de derivados ou *carrier current*.',
        ],
      },
    ],
    architecture: {
      description: [
        'A proteção física concêntrica articula dissuasão e atraso mecânico (EN 1303/12209), deteção contínua (alarme EN 50131 com supervisão DEOL, CCTV DORI isolado em VLAN), controlo de acessos cifrado (DESFire EV3 + OSDP v2) e validação periódica de privacidade técnica (TSCM: RF + NLJD + termografia + inspeção física).',
      ],
      components: [
        {
          name: 'Barreiras & Fechaduras (EN 1303 / 12209)',
          role: 'Dissuasão e atraso físico',
          details: 'Portas/vidros certificados, cilindros anti-snap/anti-picking/disc-detainer e proteção de dobradiças/trincos.',
        },
        {
          name: 'Alarme contra Intrusão (EN 50131)',
          role: 'Deteção imediata e anti-sabotagem',
          details: 'Zonas cabladas DEOL, sensores PIR+MW com anti-masking, tamper 24h e dupla comunicação IP+LTE.',
        },
        {
          name: 'CCTV IP & Controlo de Acessos',
          role: 'Verificação visual e autorização',
          details: 'Câmaras PoE ONVIF em VLAN isolada (NTP + DORI), leitores OSDP v2 + DESFire EV3 e prevenção de tailgating.',
        },
        {
          name: 'Camada TSCM',
          role: 'Integridade de salas sensíveis',
          details: 'Inspeção física, comparação espetral RF/SDR, NLJD (eletrónica desligada), termografia e TDR de cablagens.',
        },
      ],
      diagramId: 'rf-sdr-tscm-chain',
    },
    usageExamples: [
      'Auditoria física de um datacenter: substituir cartões 125 kHz e leitores Wiegand por DESFire EV3 + OSDP v2, isolar CCTV em VLAN sem Internet e confirmar *fail-safe* em conformidade com evacuação de incêndio.',
      'Planeamento de cobertura CCTV com critério DORI para identificar rostos numa portaria (`≥ 250 px/m` na largura do corredor).',
      'Procedimento de pré-reunião crítica em sala reservada: controlo de entrada de dispositivos móveis, inspeção física, verificação espetral de referência (SDR/analisador) e varredura NLJD.',
    ],
    codeExamples: [
      {
        title: 'Cálculo DORI (CCTV — IEC 62676-4) para Dimensionamento de Câmaras',
        language: 'python',
        code: `def calcular_dori(largura_px: int, largura_cena_m: float) -> dict[str, object]:
    """Determina PPM (pixels por metro) e classificação DORI segundo IEC 62676-4."""
    ppm = largura_px / largura_cena_m
    if ppm >= 250:
        nivel = "Identificação (≥250 px/m)"
    elif ppm >= 125:
        nivel = "Reconhecimento (≥125 px/m)"
    elif ppm >= 62.5:
        nivel = "Observação (≥62,5 px/m)"
    elif ppm >= 25:
        nivel = "Deteção (≥25 px/m)"
    else:
        nivel = "Abaixo de Deteção (<25 px/m)"
    return {"ppm": round(ppm, 1), "classificacao": nivel}

print("Câmara 4K (3840px) em corredor de 10m:", calcular_dori(3840, 10.0))
print("Câmara FullHD (1920px) em parque de 30m:", calcular_dori(1920, 30.0))`,
        explanation:
          'Permite validar objetivamente se uma câmara CCTV escolhida cumpre resolução real de Identificação, Reconhecimento, Observação ou apenas Deteção.',
      },
      {
        title: 'Checklist de Hardening Físico e CCTV (YAML)',
        language: 'yaml',
        code: `auditoria_seguranca_fisica:
  fechos:
    cilindro_norma: "EN 1303 (proteção anti-snap, anti-bumping, chave patenteada)"
    trinco_deadlatch: "Verificado sem folga para evitar shimming"
  alarme_en50131:
    grau: "Grau 3 (com anti-masking)"
    cablagem: "DEOL (fim de linha duplo + tamper 24h)"
    comunicacao: "Dupla via: Ethernet supervisada + LTE"
  controlo_acessos:
    credencial: "MIFARE DESFire EV3 (AES-128)"
    barramento_leitor: "OSDP v2 Secure Channel (Wiegand desativado)"
  cctv_ip:
    vlan_isolada: true
    ntp_sincronizado: true
    rgpd_aviso_retencao: "Sinalização visível + mascaramento de privacidade + 30 dias"`,
        explanation:
          'Lista de verificação prática para auditorias de instalações críticas, garantindo defesa contra vulnerabilidades mecânicas e eletrónicas clássicas.',
      },
    ],
    comparisonTable: {
      title: 'Tecnologias de Controlo de Acessos Físico: Legado vs. Seguro',
      headers: ['Elemento', 'Tecnologia Legada (Evitar)', 'Risco Principal', 'Padrão Recomendado', 'Proteção Oferecida'],
      rows: [
        ['Cartão RFID', '125 kHz (EM4100/HID Prox)', 'Clonagem imediata à distância', 'DESFire EV2/EV3 (AES-128)', 'Autenticação mútua criptográfica'],
        ['Cartão HF', 'MIFARE Classic (Crypto1)', 'Chaves recuperáveis rapidamente', 'DESFire EV3 / Seos / PKI', 'Criptografia forte resistente a clone'],
        ['Protocolo Leitor→Painel', 'Wiegand (26/34 bits)', 'Interceção/replay sem cifra', 'OSDP v2 (Secure Channel)', 'Cifragem AES + supervisão tamper'],
        ['Ligação Alarme', 'NC/NO simples sem EOL', 'Bypass por corte/curto-circuito', 'DEOL (EN 50131 Grau 3/4)', 'Deteta alarme, corte e curto'],
        ['Cilindro Mecânico', 'Pinos simples sem certificação', 'Bumping, picking, snap fácil', 'EN 1303 + escudo de segurança', 'Atraso real contra ataque/manipulação'],
      ],
    },
    advantages: [
      'A abordagem concêntrica (Deter → Detetar → Atrasar → Responder) impede pontos únicos de falha física.',
      'Migrar para DESFire EV3, OSDP v2 e VLAN isolada para CCTV elimina os ataques mais banais contra acessos corporativos.',
      'TSCM periódico garante confiança técnica em salas de decisão e infraestruturas sensíveis contra dispositivos passivos e ativos.',
    ],
    limitations: [
      'Controlo de acessos técnico é contornado se a cultura interna permitir *tailgating* (“segurar a porta por educação”).',
      'Varreduras TSCM oferecem apenas uma fotografia temporal — dispositivos programados para transmitir apenas em certas horas exigem inspeção física e NLJD.',
      'Sistemas CCTV sem NTP correto ou sem proteção contra remoção do NVR perdem grande parte do valor probatório.',
    ],
    bestPractices: [
      'Nunca partilhar VLAN entre câmaras CCTV/leitores exteriores e a rede corporativa ou de servidores.',
      'Garantir sempre cumprimento das normas de segurança contra incêndio (*fail-safe* em vias de evacuação).',
      'Formar todos os colaboradores contra *tailgating* e exigir uso visível de identificação em zonas restritas.',
      'Executar inspeções e testes práticos de abertura não destrutiva exclusivamente no âmbito de auditorias autorizadas ou serralharia credenciada.',
    ],
    enterpriseUseCases: [
      'Proteção física de salas de servidores, datacenters (ISO 27001 Anexo A.7) e instalações críticas de energia/telecom.',
      'Monitorização perimetral de edifícios públicos com alarme Grau 3, CCTV DORI e gestão de visitantes.',
      'Programas de contravigilância técnica (TSCM) para salas de direção e ambientes classificados.',
    ],
    relatedTechnologies: [
      { name: 'EN 1303 / EN 50131 / IEC 62676', relationship: 'Normas europeias chave para cilindros, alarmes e CCTV.' },
      { name: 'OSDP v2 & DESFire EV3', relationship: 'Padrões modernos cifrados de controlo físico de acessos.' },
      { name: 'NLJD & Termografia IR', relationship: 'Instrumentação essencial de TSCM para deteção de eletrónica oculta.' },
      { name: 'PoE+ & ONVIF Profile T', relationship: 'Energia/dados e interoperabilidade padronizada para câmaras IP.' },
    ],
    callouts: [
      {
        variant: 'warning',
        title: 'Uso Autorizado',
        content:
          'Técnicas de abertura não destrutiva, avaliação de alarmes e contravigilância (TSCM) destinam-se apenas a fins defensivos, serralharia legal, certificação e auditorias de segurança física formalmente autorizadas pelo proprietário da instalação.',
      },
    ],
    summary: [
      'Segurança física eficaz assegura que o atraso mecânico (EN 1303/12209) supera o tempo de deteção e resposta (EN 50131/CCTV).',
      'Controlo físico moderno exige credenciais cifradas (DESFire EV3), OSDP v2, VLANs isoladas para CCTV e cumprimento estrito do RGPD.',
      'TSCM combina inspeção física, RF/SDR, NLJD, termografia e análise de linhas (TDR) para detetar vigilância ilícita ativa ou desligada.',
    ],
  },
  {
    id: 'mod26-cap09',
    number: '09',
    title: '9. Multimédia: Som e Imagem',
    subtitle:
      'Fundamentos do som/áudio e imagem digital, containers/codecs/compressão/resolução, amostragem/quantização, características técnicas, processamento digital de imagem, sistemas AV, filtragem/redução de ruído/inteligibilidade e metadados/autenticidade/integridade.',
    definition: [
      'A área de **multimédia (som e imagem)** abrange a representação física e digital de sinais acústicos e visuais, a sua codificação/armazenamento, tratamento, difusão em sistemas audiovisuais e — crucial em contextos periciais e jornalísticos — a verificação técnica de **metadados, autenticidade e integridade**.',
      'Distinguir claramente **container** de **codec**, compreender os efeitos da compressão com perdas e dominar tratamento de áudio/imagem evita perda irreversível de qualidade e falsas interpretações sobre provas ou registos multimédia.',
    ],
    theory: [
      'Na conversão analógico-digital (A/D), o **Teorema de Nyquist-Shannon** exige frequência de amostragem pelo menos **duas vezes superior** à frequência máxima do sinal (`fs ≥ 2·fmax`) para evitar *aliasing* (precedido por filtro *anti-aliasing*). Cada bit adicional de **quantização** acrescenta aproximadamente **6 dB de faixa dinâmica** (`SNR ≈ 6,02·N + 1,76 dB` para onda sinusoidal).',
      'Em vídeo e imagem, a compressão tira partido de **redundância espacial** (*intra-frame*, como JPEG/DCT/wavelet), **redundância temporal** (*inter-frame* via *motion estimation*: quadros **I, P e B**) e limitações **psicovisuais/psicoacústicas** (ex.: **subamostragem de croma** `4:2:0`, `4:2:2`, `4:4:4`).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap09-sub01',
        title: 'Fundamentos do Som, Áudio e Imagem Digital',
        content: [
          '**Som e Acústica:** onda mecânica longitudinal caracterizada por frequência (`20 Hz – 20 kHz` audição humana), amplitude/pressão (**dB SPL**), fase e timbre (harmónicas). Em sistemas digitais medem-se níveis em **dBFS** (0 dBFS = teto absoluto antes de *clipping*) e volume percebido em **LUFS / LKFS** (ITU-R BS.1770).',
          '**Imagem Digital:** matriz de píxeis com profundidade de cor (**8/10/12 bits** por canal), espaços de cor (**RGB**, **YCbCr** separando luminância `Y` de crominância `Cb/Cr`, **HSV/Lab**), gamas (**sRGB, Rec.709, DCI-P3, Rec.2020/HDR**) e resolução (`HD 1280×720`, `FHD 1920×1080`, `4K UHD 3840×2160`).',
        ],
      },
      {
        id: 'mod26-cap09-sub02',
        title: 'Imagem e Vídeo Digitais: Containers, Codecs, Compressão e Resolução',
        content: [
          '**Container vs. Codec:** o **container** (`.mp4`, `.mkv`, `.mov`, `.avi`, `.mxf`, `.webm`) organiza faixas de vídeo, áudio, legendas, metadados e sincronização; o **codec** realiza efetivamente a compressão/descompressão.',
          '**Codecs de Vídeo:** **H.264/AVC** (máxima compatibilidade), **H.265/HEVC** (melhor eficiência ~30–50%), **AV1** (aberto, sem royalties, excelência em 4K/8K streaming), **VP9**, e codecs de edição/mezzanine (*intra-frame* baixa latência: **ProRes, DNxHR**). Atenção a **CBR** (taxa fixa) vs. **VBR** (taxa variável) e **GOP** (tamanho entre *I-frames*).',
          '**Imagem Estática:** **JPEG** (lossy 8×8 DCT, artefactos de bloco em recompressão), **PNG** (lossless + alfa), **TIFF** (arquivo/perícia sem perdas), **WebP/AVIF** (modernos), **RAW/DNG** (dados diretos do sensor sem desmosaico definitivo).',
        ],
      },
      {
        id: 'mod26-cap09-sub03',
        title: 'Áudio Digital: Amostragem, Quantização e Formatos',
        content: [
          '**Taxas Padrão:** **8 kHz / 16 kHz** (telefonia banda estreita / banda larga), **44,1 kHz** (CD — Nyquist ~22,05 kHz), **48 kHz** (vídeo/broadcast/cinema), **96/192 kHz** (estúdio/medição). **Quantização:** 16-bit (~96 dB), 24-bit (~144 dB), 32-bit float (impossível causar *clipping* interno durante mistura/edição).',
          '**Formatos:** **WAV/BWF** e **AIFF** (PCM sem compressão — padrão de preservação e perícia), **FLAC** (lossless comprimido ~50–60%), **MP3/AAC** (lossy psicoacústicos) e **Opus** (moderno, excelente qualidade em voz/streaming com baixíssima latência).',
        ],
      },
      {
        id: 'mod26-cap09-sub04',
        title: 'Características Técnicas de Ficheiros de Áudio, Imagem e Vídeo',
        content: [
          'Inspeção estrutural através de **MediaInfo / `ffprobe` / ExifTool**: bitrate total/médio, *frame rate* constante (**CFR**) vs. variável (**VFR** — frequente em smartphones/CCTV!), ordem de campos (progressivo vs. entrelaçado), *color primaries/transfer*, número de canais (mono/estéreo/5.1), **átomos/boxes** ISO BMFF (`ftyp`, `moov`, `mdat` em MP4/MOV) e coerência entre **extensão** e **magic bytes / cabeçalho real**.',
        ],
      },
      {
        id: 'mod26-cap09-sub05',
        title: 'Processamento Digital de Imagem',
        content: [
          '**Operações Fundamentais:** ajustes de exposição/gama/histograma (**CLAHE** — equalização adaptativa para sombras), convolução espacial (filtros de suavização Gaussiana/Mediana contra ruído sal-e-pimenta, **Unsharp Mask**/Laplaciano para nitidez), **transformada de Fourier 2D** (remoção de padrões periódicos/moiré), operações morfológicas, calibração geométrica/correção de distorção de lente e **super-resolução com ressalva** (IA generativa **inventa** detalhe — nunca usar para criar prova pericial!).',
        ],
      },
      {
        id: 'mod26-cap09-sub06',
        title: 'Sistemas Audiovisuais (Projeção, Sonorização e Videoconferência)',
        content: [
          '**Projeção:** lúmenes ANSI, contraste, *throw ratio*, alinhamento geométrico/keystone ótico, EDID/HDCP em **HDMI/SDI/HDBaseT/AV-over-IP (NDI/Dante)**.',
          '**Sonorização:** estrutura de ganho (*gain staging*), altifalantes/linha de atraso (alinhamento temporal acústico), controlo de **microfonia (*feedback*)** com equalização paramétrica/filtros *notch*, cobertura uniforme e tratamento acústico (reduzir reverberação **RT60**).',
          '**Videoconferência:** cancelamento de eco acústico (**AEC**), supressão de ruído, *auto-framing*, rede com **QoS (DSCP EF/AF41)** para manter *jitter* baixo e teste prévio de luz/microfone.',
        ],
      },
      {
        id: 'mod26-cap09-sub07',
        title: 'Análise e Tratamento de Áudio: Filtragem, Ruído e Inteligibilidade',
        content: [
          '**Cadeia de Tratamento (sempre sobre cópia!):** filtro **passa-alto** (ex.: 80–100 Hz para eliminar vento/ronco mecânico), filtros **notch** estreitos (remover zumbido elétrico **50 Hz** e harmónicas **100/150/200 Hz** na Europa), **redução de ruído espectral** (subtração espetral/Wiener sobre perfil de ruído, evitando artefactos *musical noise*), equalização de presença da fala (**1–4 kHz**), **de-reverb** e **compressão dinâmica/limitador** moderada.',
          '**Medição de Inteligibilidade:** **SNR**, **STI** (*Speech Transmission Index*) e inspeção visual em **espetrograma** (identificar cortes bruscos, descontinuidades de *noise floor*, cliques de edição ou banda limitada artificialmente).',
        ],
      },
      {
        id: 'mod26-cap09-sub08',
        title: 'Metadados, Autenticidade e Integridade de Ficheiros',
        content: [
          '**Metadados:** **EXIF** (câmara, lente, abertura, data, GPS), **XMP/IPTC** (edição, software, histórico), **BWF** (áudio profissional), **ENF** (*Electric Network Frequency* — flutuações da rede elétrica 50 Hz gravadas acidentalmente em áudio/vídeo que ajudam a datar e verificar continuidade!).',
          '**Autenticidade e Integridade:** hashes **SHA-256** provam que um ficheiro não mudou após aquisição. Para detetar manipulação/deepfakes: análise de **dupla compressão / ELA (*Error Level Analysis*)** (cuidado: é heurística, nunca prova isolada!), **PRNU** (*Photo Response Non-Uniformity* — impressão digital do sensor da câmara), consistência de sombras/reflexos, sincronismo labial, análise da assinatura **C2PA (Content Credentials)** (manifesto criptográfico de proveniência) e verificação da estrutura interna de *boxes* MP4.',
        ],
      },
    ],
    architecture: {
      description: [
        'Um pipeline rigoroso de análise multimédia preserva sempre o **ficheiro mestre original** (read-only + SHA-256), extrai metadados e estrutura (`ffprobe`, `ExifTool`, *boxes*/átomos), aplica filtros de imagem/áudio **reversíveis e documentados apenas sobre cópia de trabalho**, e cruza indicadores técnicos de autenticidade (ENF, C2PA, PRNU, coerência de compressão/espetrograma).',
      ],
      components: [
        {
          name: 'Original Preservado (SHA-256)',
          role: 'Integridade e cadeia de custódia',
          details: 'Cópia mestre imutável em WAV/TIFF/MP4 original sem re-encodificação destrutiva.',
        },
        {
          name: 'Inspeção Estrutural & Metadados',
          role: 'Caracterização técnica real',
          details: 'ffprobe/MediaInfo (codec, bitrate, CFR/VFR, atoms), ExifTool (EXIF/XMP/IPTC) e manifestos C2PA.',
        },
        {
          name: 'Tratamento Documentado (Cópia)',
          role: 'Melhoria de inteligibilidade/visibilidade',
          details: 'Filtros passa-alto/notch 50 Hz, redução de ruído calibrada, CLAHE e registo exato de parâmetros.',
        },
        {
          name: 'Verificação de Autenticidade',
          role: 'Deteção de edição ou síntese',
          details: 'Espetrograma contínuo, ruído de fundo, análise ENF (50 Hz), PRNU, compressão e coerência física.',
        },
      ],
      diagramId: 'ai-threat-defense-overview',
    },
    usageExamples: [
      'Inspecionar um vídeo CCTV recebido em `.mp4` com `ffprobe` para confirmar se o *frame rate* é variável (VFR), extrair timestamp de criação e preservar o hash SHA-256 antes de qualquer conversão.',
      'Melhorar a inteligibilidade de uma gravação de voz com zumbido de rede elétrica (50 Hz + harmónicas) aplicando passa-alto em 90 Hz e filtros *notch* estreitos sobre uma cópia WAV 24-bit.',
      'Verificar uma imagem suspeita inspecionando histórico XMP (software de edição), assinatura C2PA, consistência de iluminação e artefactos de recompressão.',
    ],
    codeExamples: [
      {
        title: 'Inspeção Técnica com ffprobe, ExifTool e Tratamento Áudio (FFmpeg)',
        language: 'bash',
        code: `# 1. Preservar integridade do ficheiro original
sha256sum evidencia_video.mp4

# 2. Inspecionar container, codecs, resolução, fps (CFR/VFR), áudio e metadados
ffprobe -v quiet -print_format json -show_format -show_streams evidencia_video.mp4
exiftool -G -a -u evidencia_video.mp4

# 3. Extrair áudio lossless (PCM 24-bit) sem alterar o original
ffmpeg -i evidencia_video.mp4 -vn -acodec pcm_s24le copia_trabalho_audio.wav

# 4. Aplicar filtragem documentada (passa-alto 90Hz + notch 50/100/150Hz + normalização)
ffmpeg -i copia_trabalho_audio.wav \\
  -af "highpass=f=90,equalizer=f=50:t=q:w=10:g=-30,equalizer=f=100:t=q:w=12:g=-22,equalizer=f=150:t=q:w=15:g=-18,loudnorm=I=-16:TP=-1.5" \\
  copia_audio_tratado.wav`,
        explanation:
          'Fluxo completo e reprodutível: hash do original, inspeção de streams/metadados, extração PCM sem perdas e cadeia de filtragem para remover ronco e hum elétrico europeu (50 Hz).',
      },
      {
        title: 'Cálculo de Faixa Dinâmica, Taxa Nyquist e Tamanho Não Comprimido',
        language: 'python',
        code: `def tamanho_wav_mb(duracao_s: int, taxa_hz: int, bits: int, canais: int) -> float:
    return (duracao_s * taxa_hz * (bits / 8) * canais) / (1024 ** 2)

def faixa_dinamica_db(bits: int) -> float:
    return 6.02 * bits + 1.76

print("1h WAV 48kHz / 24-bit / Estéreo:", round(tamanho_wav_mb(3600, 48000, 24, 2), 1), "MB")
print("SNR teórico 16-bit:", round(faixa_dinamica_db(16), 1), "dB | 24-bit:", round(faixa_dinamica_db(24), 1), "dB")`,
        explanation:
          'Referência rápida para dimensionar armazenamento PCM sem compressão e confirmar limites teóricos de ruído de quantização.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Codecs e Formatos de Áudio, Imagem e Vídeo',
      headers: ['Média', 'Formato / Codec', 'Tipo Compressão', 'Qualidade / Eficiência', 'Uso Recomendado'],
      rows: [
        ['Áudio', 'WAV (PCM) / FLAC', 'Sem perdas', '100% fiel (FLAC ~50% menor)', 'Preservação, estúdio, perícia'],
        ['Áudio', 'Opus / AAC', 'Com perdas', 'Alta eficiência (Opus lidera em voz)', 'Streaming, VoIP, web'],
        ['Imagem', 'TIFF / PNG', 'Sem perdas', 'Sem artefactos (TIFF p/ arquivo)', 'Arquivo mestre, gráficos, perícia'],
        ['Imagem', 'JPEG / AVIF', 'Com perdas (AVIF opt. lossless)', 'AVIF muito superior a JPEG', 'Fotografia web, distribuição'],
        ['Vídeo', 'ProRes / H.264 / AV1', 'Mezzanine / Lossy', 'AV1 > HEVC > H.264 em bitrate', 'Edição / compatibilidade / streaming'],
      ],
    },
    advantages: [
      'A inspeção via `ffprobe`/`ExifTool` revela manipulação grosseira, inconsistências de codec e metadados ocultos em segundos.',
      'Trabalhar sempre em WAV/TIFF/PCM evita degradação cumulativa causada por múltiplas gerações de compressão JPEG/MP3.',
      'C2PA e hashes SHA-256 criam uma cadeia criptográfica robusta de proveniência desde a captura.',
    ],
    limitations: [
      'Plataformas de redes sociais removem metadados EXIF e recomprimem agressivamente, impedindo análise fiável de PRNU ou ELA simples.',
      'Metadados EXIF/XMP podem ser facilmente forjados ou editados — nunca devem ser tratados como prova única sem corroboração.',
      'Realce extremo ou super-resolução por IA generativa podem introduzir artefactos que induzem identificações erradas.',
    ],
    bestPractices: [
      'Nunca re-gravar por cima do ficheiro original; registar sempre hash SHA-256 e documentar exatamente todos os filtros aplicados.',
      'Na análise de áudio, evitar redução de ruído agressiva que destrua consoantes de alta frequência e piore a inteligibilidade real.',
      'Em sistemas AV de produção, padronizar relógios (NTP/PTP), áudio em 48 kHz e ligações balanceadas XLR/Dante.',
    ],
    enterpriseUseCases: [
      'Equipas audiovisuais e centros de conferência gerindo projeção, sonorização digital (DSP/Dante) e videoconferência de alta disponibilidade.',
      'Verificação técnica de autenticidade e tratamento forense de áudio/vídeo/imagem.',
      'Preservação digital de longo prazo de acervos multimédia em formatos abertos sem perdas (WAV/FLAC/FFV1/TIFF).',
    ],
    relatedTechnologies: [
      { name: 'FFmpeg & MediaInfo', relationship: 'Padrões de facto para inspeção, extração e transcodificação multimédia.' },
      { name: 'ExifTool & C2PA', relationship: 'Leitura de metadados profundos e validação de proveniência criptográfica.' },
      { name: 'Dante / NDI / ONVIF', relationship: 'Transporte AV-over-IP profissional e interoperabilidade CCTV.' },
      { name: 'iZotope RX / Audacity', relationship: 'Edição espetral, remoção de ruído/hum e melhoria de inteligibilidade.' },
    ],
    summary: [
      'Nyquist-Shannon (`fs ≥ 2·fmax`) e quantização (~6 dB/bit) governam a digitalização fiel de áudio; containers (MP4/MKV) separam-se de codecs (H.264/HEVC/AV1/Opus).',
      'Sistemas AV profissionais dependem de *gain staging*, acústica (RT60/AEC), resolução DORI/EDID e QoS de rede.',
      'Autenticidade e integridade exigem trabalho em cópia, SHA-256, análise estrutural/metadados (EXIF/C2PA) e cautela contra artefactos de compressão ou IA generativa.',
    ],
  },
  {
    id: 'mod26-cap10',
    number: '10',
    title: '10. Geolocalização',
    subtitle:
      'GNSS (Global Navigation Satellite System), posicionamento nas redes móveis (Cell-ID, TA, OTDOA, E-CID, 5G NR) e cartografia / sistemas de coordenadas (WGS84, ETRS89/PT-TM06, UTM, MGRS).',
    definition: [
      'A **geolocalização** determina a posição física de um recetor, terminal móvel ou evento sobre a superfície terrestre (em 2D/3D) e traduz essas coordenadas em representações cartográficas precisas e comparáveis.',
      'Em aplicações reais — navegação crítica, logística, emergência (eCall/AML), SIG ou análise técnica — combina-se frequentemente **GNSS multi-constelação**, **posicionamento em redes móveis** (para ambientes *indoor*/urbanos sem vista de céu) e **conversões rigorosas entre datums e projeções**.',
    ],
    theory: [
      'A Terra não é uma esfera perfeita: a sua superfície física irregular é modelada gravimetricamente pelo **geoide** (base da **altitude ortométrica**) e matematicamente por um **elipsoide de revolução** (como **WGS84** ou **GRS80**, base da **altitude elipsoidal**). A diferença entre ambos denomina-se **ondulação do geoide (`N`)**: `H = h − N`.',
      'Misturar datums diferentes (ex.: plotar coordenadas antigas em **Datum 73 / Hayford-Gauss** diretamente sobre um mapa **WGS84 / ETRS89** sem transformação) provoca erros sistemáticos que podem atingir **dezenas ou centenas de metros**.',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap10-sub01',
        title: 'GNSS (Global Navigation Satellite System)',
        content: [
          '**Constelações Globais:** **GPS** (EUA — L1/L2/L5), **Galileo** (UE — E1/E5a/E5b/E6; inclui **OSNMA** para autenticação criptográfica de mensagens de navegação contra *spoofing*!), **GLONASS** (Rússia) e **BeiDou** (China), além de sistemas regionais de aumento **SBAS** (**EGNOS** na Europa, WAAS) e **RTK / PPP** para precisão centimétrica.',
          '**Princípio de Trilateração:** o recetor mede o tempo de propagação do sinal (*pseudorange*) desde pelo menos **4 satélites** (3 para X/Y/Z + 1 para corrigir o erro do relógio local do recetor). A geometria dos satélites quantifica-se pelo **DOP** (*GDOP, PDOP, HDOP, VDOP* — valores `< 2` indicam ótima precisão).',
          '**Erros e Ameaças:** atrasos ionosféricos/troposféricos (reduzidos com **dupla frequência L1+L5**), *multipath* em desfiladeiros urbanos (*urban canyons*), erros de relógio/efemérides, **jamming** (sinal forte que cega o recetor) e **spoofing** (injeção de sinais falsos — mitigado por **multi-constelação**, verificação **OSNMA/Galileo**, antenas CRPA e fusão com IMU).',
        ],
      },
      {
        id: 'mod26-cap10-sub02',
        title: 'Posicionamento nas Redes Móveis',
        content: [
          '**Métodos em 2G/3G/4G/5G:**\n- **Cell-ID + Setor/Azimute:** posição da torre servidora e cone angular; precisão típica de dezenas/centenas de metros em meio urbano a vários quilómetros em zonas rurais. *(Atenção: a célula servidora não é necessariamente a mais próxima devido a carga, relevo ou *tilt* de antena!)*\n- **TA (Timing Advance) / RTT (Round Trip Time):** estima a distância radial terminal↔antena com base no atraso de propagação (passos típicos: ~554 m em GSM, ~78 m em LTE, ainda mais fino em 5G NR).\n- **E-CID, OTDOA (LTE) / UTDOA:** triangulação/hiperbólica por diferença temporal de chegada (**TDOA**) entre múltiplas torres sincronizadas.\n- **5G NR Avançado (Rel-16/17/18):** **Multi-RTT**, **DL-TDOA**, **DL-AoD / UL-AoA** (ângulo de chegada com *beamforming*/antenas massivas) e integração com **PRSs**, atingindo precisão métrica/sub-métrica em cenários favoráveis.',
          '**Localização Híbrida e Emergência:** **A-GNSS** (assistência via rede acelera *Time-to-First-Fix*), posicionamento por **Wi-Fi/BLE fingerprinting** e **AML (Advanced Mobile Location)** em chamadas de emergência **112**, enviando automaticamente coordenadas precisas ao centro de emergência.',
        ],
      },
      {
        id: 'mod26-cap10-sub03',
        title: 'Cartografia e Sistemas de Coordenadas',
        content: [
          '**Datums e Sistemas Globais:** **WGS84 (`EPSG:4326`)** — latitude/longitude em graus decimais (DD) ou DMS, referência do GPS; **ETRS89 (`EPSG:4258`)** — referência europeia presa à placa euroasiática (Portugal Continental **PT-TM06/ETRS89 — `EPSG:3763`** em metros, essencial nos SIG nacionais DGT/SNIG). Regiões autónomas usam sistemas próprios (**PTRA08-UTM** para Açores e Madeira).',
          '**Projeções e Grelhas:** **Web Mercator (`EPSG:3857`)** (usada por mapas web — preserva ângulos/formas locais mas distorce severamente áreas em altas latitudes, *não usar* para cálculo de distâncias ou áreas!), **UTM (Universal Transverse Mercator)** (60 fusos de 6°; Portugal Continental fuso **29N** `EPSG:32629`) e **MGRS** (*Military Grid Reference System*, padrão NATO/emergência sem ambiguidades decimais).',
          '**Formatos e Conversões:** **GeoJSON** (sempre `[longitude, latitude]`, atenção à ordem invertida!), **KML/KMZ**, **GPX** e **GeoPackage (`.gpkg`)**. Conversão rigorosa através de **PROJ / GDAL / QGIS**.',
        ],
      },
    ],
    architecture: {
      description: [
        'Um motor moderno de geolocalização funde medições **GNSS multi-constelação (com proteção OSNMA)**, posicionamento celular (**Cell-ID/TA/OTDOA/5G AoA-RTT**) e sensores locais (**Wi-Fi/IMU**), projetando todas as soluções num **datum canónico único** (WGS84 ou PT-TM06/ETRS89) para representação cartográfica sem distorções.',
      ],
      components: [
        {
          name: 'GNSS Multi-Constelação + SBAS',
          role: 'Posicionamento global de elevada precisão',
          details: 'GPS + Galileo (OSNMA) + GLONASS + BeiDou, dupla frequência (L1+L5), EGNOS e controlo HDOP/PDOP.',
        },
        {
          name: 'Posicionamento Celular (2G–5G NR)',
          role: 'Cobertura indoor e urbana',
          details: 'Cell-ID/Azimute, TA/RTT, OTDOA/E-CID e 5G Multi-RTT/AoA/AoD + AML (112).',
        },
        {
          name: 'Motor Geodésico (PROJ / GDAL)',
          role: 'Transformação rigorosa de datums',
          details: 'Conversão precisa entre WGS84 (`4326`), PT-TM06/ETRS89 (`3763`), UTM (`32629`) e MGRS.',
        },
        {
          name: 'Camada Cartográfica / SIG',
          role: 'Visualização e análise espacial',
          details: 'QGIS, GeoPackage, GeoJSON (`[lon, lat]`), distância geodésica (Haversine/Vincenty) e análise de áreas.',
        },
      ],
      diagramId: 'gnss-mobile-positioning',
    },
    usageExamples: [
      'Converter coordenadas GPS recebidas em `EPSG:4326` (WGS84) para `EPSG:3763` (PT-TM06/ETRS89) usando QGIS/pyproj antes de sobrepor a ortofotomapas oficiais da DGT.',
      'Interpretar corretamente a cobertura estimada de um registo de torre móvel combinando **localização da antena + azimute do setor + abertura horizontal + anel de Timing Advance (TA)** — apresentando sempre como *área de probabilidade*, nunca como ponto exato.',
      'Validar um recetor GNSS crítico ativando **Galileo OSNMA** e monitorizando saltos anómalos de C/N₀ ou posição para deteção precoce de *spoofing/jamming*.',
    ],
    codeExamples: [
      {
        title: 'Distância Geodésica (Haversine) e Conversão DMS ↔ Graus Decimais',
        language: 'python',
        code: `import math

def haversine_km(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Distância sobre esfera média terrestre (km). Para precisão mm use pyproj.Geod (WGS84)."""
    R = 6371.0088
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * R * math.asin(math.sqrt(a))

def dms_para_decimal(graus: int, minutos: int, segundos: float, hemisferio: str) -> float:
    val = abs(graus) + minutos / 60.0 + segundos / 3600.0
    return -val if hemisferio.upper() in ("S", "W", "O") else val

# Lisboa (Praça do Comércio) -> Porto (Aliados)
lisboa = (38.7078, -9.1366)
porto = (41.1489, -8.6109)
print(f"Distância ortodrómica Lisboa-Porto: {haversine_km(*lisboa, *porto):.2f} km")
print("DMS -> DD:", round(dms_para_decimal(38, 42, 28.08, "N"), 6))`,
        explanation:
          'Funções base de cálculo geodésico em Python (sem dependências externas) para distâncias aproximadas e conversão de DMS para graus decimais.',
      },
      {
        title: 'Transformação Rigorosa WGS84 (EPSG:4326) ↔ PT-TM06/ETRS89 (EPSG:3763)',
        language: 'bash',
        code: `# Usando cs2cs (biblioteca PROJ) para transformar Lisboa de WGS84 para PT-TM06/ETRS89
# Atenção à ordem de eixos esperada pelo PROJ/EPSG
echo "38.7078 -9.1366" | cs2cs EPSG:4326 EPSG:3763 -f "%.3f"

# Inspecionar metadados de CRS e camadas de um GeoPackage ou GeoJSON
ogrinfo -so -al area_estudo.gpkg

# Reprojetar GeoJSON de Web Mercator (3857) para PT-TM06/ETRS89 (3763)
ogr2ogr -f GPKG -t_srs EPSG:3763 area_pt_tm06.gpkg entrada_3857.geojson`,
        explanation:
          'Comandos oficiais **PROJ/GDAL** para reprojeção precisa sem introduzir erros sistemáticos de datum ou de distorção de área do Web Mercator.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Métodos de Geolocalização e Sistemas de Referência',
      headers: ['Tecnologia / CRS', 'Precisão Típica', 'Onde Funciona Melhor', 'Limitação Principal'],
      rows: [
        ['GNSS L1/L5 (Multi-constelação)', '1–5 m (RTK: ~1–2 cm)', 'Exterior com céu visível', 'Multipath urbano, indoor nulo, jamming/spoofing'],
        ['Cell-ID + Azimute', '150 m – 10+ km', 'Qualquer cobertura móvel', 'Não garante torre mais próxima; área ampla'],
        ['LTE TA / OTDOA / E-CID', '~50 – 300 m', 'Urbano denso multi-torre', 'Depende de sincronismo de torres e relevo'],
        ['5G NR (Multi-RTT / AoA)', '1 – 15 m', 'Células densas / redes privadas', 'Requer infraestrutura Release 16+ ativa'],
        ['WGS84 (`EPSG:4326`) vs `EPSG:3763`', 'Sub-métrica (com PROJ)', 'Global (`4326`) / PT Continental (`3763`)', 'Misturar com Datum 73 ou medir áreas em `3857`'],
      ],
    },
    advantages: [
      'A fusão multi-constelação (GPS + Galileo OSNMA) com posicionamento celular e IMU garante resiliência contra bloqueios *indoor* e ataques de *spoofing*.',
      'Usar sistemas métricos locais (`PT-TM06/ETRS89`) ou cálculo geodésico elipsoidal assegura medições de distância e área exatas.',
      'Formatos abertos (GeoPackage, GeoJSON, GPX) e ferramentas (QGIS/PROJ/GDAL) garantem interoperabilidade completa.',
    ],
    limitations: [
      'Sinais GNSS são extremamente fracos (~-130 dBm à superfície), sendo facilmente degradados por edifícios ou bloqueados por *jammers*.',
      'Interpretar um Cell-ID ou registo CDR como coordenada pontual exata é um erro técnico grave — trata-se sempre de setor/área de cobertura probabilística.',
      'O Web Mercator (`EPSG:3857`) distorce severamente distâncias e áreas fora do equador se usado diretamente para cálculos métricos.',
    ],
    bestPractices: [
      'Declarar **sempre** o CRS (`EPSG`), o datum e a **incerteza/raio de erro** (ex.: `±15 m` ou setor com azimute) ao reportar qualquer coordenada.',
      'Validar a ordem dos eixos (`lat, lon` em URLs/EPSG:4326 vs. `[lon, lat]` em GeoJSON) para não trocar eixos inadvertidamente.',
      'Ativar autenticação **Galileo OSNMA** e monitorização de anomalias C/N₀ em equipamentos críticos dependentes de tempo/posição GNSS.',
    ],
    enterpriseUseCases: [
      'Operações de busca e salvamento / emergência (112/AML) combinando GNSS, trilateração móvel e cartografia MGRS/PT-TM06.',
      'Sistemas SIG municipais e nacionais (DGT/SNIG) com cadastro de precisão em `EPSG:3763`.',
      'Sincronização horária de telecomunicações/energia (PTP/NTP disciplinado por GPSDO) e monitorização contra spoofing GNSS.',
    ],
    relatedTechnologies: [
      { name: 'QGIS, GDAL & PROJ', relationship: 'Stack open-source de referência para SIG e transformações geodésicas.' },
      { name: 'PostGIS', relationship: 'Extensão geoespacial SQL (índices GiST, `ST_Transform`, `ST_DWithin`).' },
      { name: 'Galileo OSNMA & EGNOS', relationship: 'Autenticação e aumento de precisão GNSS europeu.' },
      { name: 'AML (Advanced Mobile Location)', relationship: 'Protocolo automático de envio de localização precisa em chamadas de emergência.' },
    ],
    summary: [
      'GNSS multi-constelação calcula posição por trilateração de tempo (≥ 4 satélites); dupla frequência L1+L5 e Galileo OSNMA elevam precisão e resistência a spoofing.',
      'Em redes móveis, Cell-ID/Azimute, TA/RTT, OTDOA e 5G Multi-RTT/AoA fornecem estimativas regionais ou métricas dependendo da geração e densidade de antenas.',
      'Rigores cartográficos (WGS84 vs. PT-TM06/ETRS89 vs. UTM/MGRS e evitar medições em Web Mercator) previnem erros graves de posicionamento.',
    ],
  },
];
