import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A2_M2: TechnicalManualModule = {
  id: 'a2-m2',
  code: 'A2-M2',
  areaNumber: 2,
  title: 'Routing Dinâmico/Estático e Camada de Transporte',
  subtitle:
    'Longest Prefix Match, OSPF (link-state, áreas, SPF), BGP (Sistemas Autónomos, atributos e RPKI), TCP, UDP e QUIC (RFC 9000).',
  status: 'completo',
  estimatedReadingMinutes: 55,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 2: «Routing dinâmico e estático (BGP, OSPF)» e «QUIC, UDP e TCP».',
  relatedPecArea: 2,
  introduction: [
    'O encaminhamento IP decide por que caminho cada pacote atravessa redes locais e a Internet global, enquanto a camada de transporte governa fiabilidade, ordem, controlo de congestionamento e latência entre aplicações.',
    'Este módulo analisa o critério Longest Prefix Match, os protocolos dinâmicos OSPF (IGP) e BGP (EGP), o ciclo de vida do TCP (handshake, janelas, congestionamento), a simplicidade do UDP e a evolução estrutural do QUIC sobre UDP com TLS 1.3 nativo.',
  ],
  learningObjectives: [
    'Aplicar a regra Longest Prefix Match e distinguir distância administrativa de métrica de protocolo.',
    'Explicar a arquitetura OSPF (área 0, LSDB, algoritmo Dijkstra/SPF, adjacências) e BGP (AS, eBGP/iBGP, atributos de seleção e segurança RPKI).',
    'Descrever o three-way handshake TCP, números SEQ/ACK, controlo de fluxo (rwnd) vs. congestionamento (cwnd) e encerramento FIN/RST.',
    'Comparar TCP, UDP e QUIC explicando head-of-line blocking, 0-RTT/1-RTT, Connection ID e impacto na visibilidade/inspeção de rede.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Longest Prefix Match (LPM)',
      origin: 'oficial',
      body: 'Quando um router possui múltiplas rotas que coincidem com o IP destino, escolhe **sempre a mais específica** (maior comprimento de prefixo `/n`). A distância administrativa (AD) só é comparada quando dois protocolos distintos anunciam exatamente o mesmo prefixo.',
    },
    {
      heading: 'IGP vs. EGP (OSPF vs. BGP)',
      origin: 'oficial',
      body: '**OSPF** (RFC 2328 / 5340) é um IGP *link-state* usado dentro de um domínio administrativo; **BGP** (RFC 4271) é o EGP *path-vector* que interliga Sistemas Autónomos (AS) na Internet com políticas comerciais e técnicas.',
    },
    {
      heading: 'Transporte Orientado à Ligação vs. Sem Ligação vs. QUIC',
      origin: 'oficial',
      body: 'TCP garante fluxo fiável e ordenado de bytes; UDP envia datagramas independentes sem garantias; QUIC encapsula streams multiplexados e cifrados (TLS 1.3) diretamente sobre UDP.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. OSPF (Open Shortest Path First)',
      origin: 'oficial',
      body: 'Cada router OSPF descreve o estado das suas ligações locais em LSAs (Link-State Advertisements), inundando a área para que todos mantenham uma base de dados idêntica (LSDB). Sobre a LSDB, cada router executa o algoritmo de Dijkstra (SPF) para calcular a árvore de caminhos mais curtos com base em custo (inversamente proporcional à largura de banda).',
      bulletPoints: [
        'Área 0 (Backbone): todas as outras áreas devem ligar-se fisicamente ou via virtual-link à área 0.',
        'Estados de adjacência: Down → Init → 2-Way → ExStart → Exchange → Loading → Full (para chegar a Full, parâmetros como Hello/Dead, área, MTU e autenticação têm de coincidir).',
        'DR/BDR: em segmentos Ethernet multiacesso reduzem o número de adjacências completas de `O(n²)` para `O(n)`.',
      ],
    },
    {
      heading: '2. BGP (Border Gateway Protocol) e Segurança de Routing',
      origin: 'oficial',
      body: 'BGP corre sobre **TCP porta 179**. Não otimiza apenas saltos: escolhe o melhor caminho segundo uma lista ordenada de atributos de política.',
      bulletPoints: [
        'Atributos principais (ordem típica): maior Weight (local) → maior Local Preference → Locally originated → menor AS_PATH → menor Origin → menor MED → eBGP preferido sobre iBGP.',
        'Prevenção de loops: no eBGP o router rejeita rotas cujo `AS_PATH` já contenha o seu próprio ASN; no iBGP exige full-mesh, Route Reflectors ou Confederations.',
        'Segurança de encaminhamento (nota complementar): contra *BGP hijacking* e *route leaks* usam-se RPKI (Route Origin Validation com ROAs assinados), filtragem de prefixos e GTSM/TCP-AO.',
      ],
    },
    {
      heading: '3. TCP — Fiabilidade, Fluxo e Congestionamento',
      origin: 'oficial',
      body: 'O TCP identifica cada ligação pela 4-tupla `(IP origem, porto origem, IP destino, porto destino)`. O handshake de 3 vias sincroniza números de sequência iniciais (ISN) e opções (MSS, Window Scaling, SACK, Timestamps).',
      bulletPoints: [
        'Controlo de fluxo (`rwnd`): o recetor anuncia quanto espaço livre tem no seu buffer para evitar sobrecarga.',
        'Controlo de congestionamento (`cwnd`): o emissor adapta a taxa à capacidade da rede (Slow Start → Congestion Avoidance → Fast Retransmit/Recovery ou algoritmos como CUBIC e BBR).',
        'Flags críticas: `SYN`, `ACK`, `FIN` (encerramento gracioso em 4 vias), `RST` (corte abrupto), `PSH` (entrega imediata à aplicação).',
      ],
    },
    {
      heading: '4. QUIC (RFC 9000 / HTTP/3)',
      origin: 'oficial',
      body: 'O QUIC resolve o *head-of-line blocking* da camada de transporte no HTTP/2 sobre TCP: a perda de um pacote UDP apenas atrasa o stream afetado, não bloqueando os restantes.',
      bulletPoints: [
        'TLS 1.3 obrigatório e embutido: cifra quase todo o cabeçalho de transporte, dificultando inspeção passiva profunda (DPI).',
        'Handshake reduzido: 1-RTT em ligações novas e 0-RTT em retoma de sessão (atenção: 0-RTT pode ser suscetível a replay se a aplicação não exigir idempotência).',
        'Connection ID (CID): permite migração de ligação (ex.: Wi-Fi → 5G) sem quebrar sessões quando muda o IP de origem.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Plano de Controlo vs. Plano de Dados num Router',
      origin: 'oficial',
      body: 'Separação arquitetural entre cálculo lógico de rotas e encaminhamento rápido de pacotes.',
      bulletPoints: [
        'Control Plane (RIB): processos OSPF/BGP/estáticos mantêm a Routing Information Base.',
        'Data Plane (FIB): tabela compilada em hardware (ASIC/TCAM) usada para encaminhamento em line-rate.',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'Estabelecimento de sessão', detail: 'Em TCP ocorre SYN → SYN-ACK → ACK. Em QUIC ocorre pacote Initial (UDP 443 típico) com TLS ClientHello embutido.' },
    { step: 2, title: 'Transferência controlada', detail: 'TCP controla janela efetiva `min(cwnd, rwnd)`. QUIC multiplexa streams independentes cifrados.' },
    { step: 3, title: 'Recuperação de perdas', detail: 'TCP retransmite por SACK/3 duplicate ACKs ou timeout (RTO). QUIC usa números de pacote monotonicamente crescentes evitando ambiguidade de retransmissão.' },
    { step: 4, title: 'Encerramento', detail: 'TCP usa FIN/ACK ou RST. QUIC usa `CONNECTION_CLOSE` autenticado.' },
  ],
  protocolsAndStandards: [
    { name: 'RFC 2328 / RFC 5340', scope: 'OSPFv2 (IPv4) e OSPFv3 (IPv6)', relevance: 'Routing interno link-state.' },
    { name: 'RFC 4271 / RFC 6811', scope: 'BGP-4 e RPKI ROA Validation', relevance: 'Routing global entre Sistemas Autónomos e mitigação de prefix hijacking.' },
    { name: 'RFC 9293 / RFC 768', scope: 'TCP e UDP', relevance: 'Fundamentos da camada de transporte clássica.' },
    { name: 'RFC 9000 / RFC 9001', scope: 'QUIC e TLS 1.3 sobre QUIC', relevance: 'Base do HTTP/3 e migração de ligação.' },
  ],
  technicalExamples: [
    {
      title: 'Diagnóstico de rotas, sockets TCP/UDP e métricas em Linux',
      language: 'bash',
      origin: 'oficial',
      code: `# Mostrar ligações TCP/UDP ativas com processo associado
ss -tunap

# Seguir salto a salto até um destino (TTL incremental)
traceroute -n 192.0.2.10

# Verificar estado BGP (exemplo FRRouting / vtysh)
vtysh -c "show ip bgp summary"

# Capturar apenas handshakes TCP (SYN sem ACK) ou tráfego QUIC (UDP 443)
tcpdump -n 'tcp[tcpflags] & (tcp-syn|tcp-ack) == tcp-syn'
tcpdump -n 'udp port 443'`,
      explanation: 'Comandos práticos para verificar sessões de transporte, encaminhamento e filtros BPF em diagnóstico ou análise de tráfego.',
    },
  ],
  practicalCases: [
    {
      title: 'Migração de sessão HTTP/3 (QUIC) durante investigação de tráfego',
      context: 'Num registo de firewall empresarial nota-se redução acentuada de tráfego TCP/443 com aumento equivalente em UDP/443 vindo de navegadores modernos.',
      analysisSteps: [
        'Identificar que o tráfego UDP/443 corresponde frequentemente a HTTP/3 sobre QUIC.',
        'Reconhecer que cabeçalhos de transporte QUIC estão cifrados (TLS 1.3), limitando visibilidade tradicional baseada em TCP flags.',
        'Em políticas institucionais de inspeção autorizada, avaliar se o proxy/firewall suporta QUIC ou aplica bloqueio controlado de UDP/443 para fallback transparente para TCP/TLS.',
      ],
      outcome: 'Permite explicar alterações de visibilidade sem classificar falsamente tráfego QUIC legítimo como anomalia ou exfiltração UDP.',
      legalSecurityNote: 'Qualquer interceção/inspeção TLS em rede corporativa exige base legal, política comunicada e proteção rigorosa de chaves privadas.',
    },
  ],
  diagrams: [
    {
      id: 'a2-m2-lpm',
      title: 'Decisão de Encaminhamento IP',
      caption: 'Longest Prefix Match prevalece sempre sobre distância administrativa e métrica.',
      layout: 'flow',
      nodes: [
        { id: 'in', label: 'Pacote Destino IP', sublabel: 'Ex.: 10.20.30.15', tone: 'default' },
        { id: 'lpm', label: 'Longest Prefix Match', sublabel: 'Compara /24 vs. /16 vs. /0', tone: 'primary' },
        { id: 'ad', label: 'Tie-breaker (AD / Métrica)', sublabel: 'Apenas se prefixos iguais', tone: 'accent' },
        { id: 'fib', label: 'Encaminha via FIB', sublabel: 'Next-hop + Interface', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'TCP vs. UDP vs. QUIC',
      headers: ['Critério', 'TCP', 'UDP', 'QUIC'],
      rows: [
        ['Ligação', 'Sim (3-way handshake)', 'Não (stateless)', 'Sim (1-RTT / 0-RTT sobre UDP)'],
        ['Fiabilidade e ordem', 'Sim (fluxo único)', 'Não', 'Sim (streams independentes)'],
        ['Head-of-Line Blocking L4', 'Sim', 'Não aplicável', 'Eliminado entre streams'],
        ['Encriptação obrigatória', 'Não (TLS opcional)', 'Não (DTLS opcional)', 'Sim (TLS 1.3 nativo)'],
        ['Migração de IP', 'Quebra ligação', 'Depende da app', 'Sim (Connection ID)'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Correspondência de prefixo mais longo', en: 'Longest Prefix Match (LPM)', definition: 'Regra de seleção da rota mais específica (maior máscara) na tabela de encaminhamento.' },
    { pt: 'Sistema Autónomo', en: 'Autonomous System (AS)', definition: 'Conjunto de prefixos IP sob uma única política administrativa de encaminhamento BGP.' },
    { pt: 'Bloqueio em cabeça de fila', en: 'Head-of-Line (HoL) blocking', definition: 'Atraso de todo um fluxo quando um pacote perdido bloqueia a entrega de dados subsequentes.' },
    { pt: 'Janela de congestionamento', en: 'Congestion window (cwnd)', definition: 'Limite dinâmico de bytes em trânsito imposto pelo emissor TCP para evitar congestionar a rede.' },
  ],
  commonErrors: [
    {
      misconception: 'Se existir uma rota estática `10.0.0.0/8` e uma rota OSPF `10.10.10.0/24`, ganha a estática porque a AD é menor (1 vs. 110).',
      correction: 'Ganha **sempre a rota OSPF `/24`**, pois Longest Prefix Match é avaliado **antes** da distância administrativa.',
      examTip: 'Memorizar a ordem: 1. Prefixo mais longo → 2. Menor distância administrativa → 3. Menor métrica.',
    },
    {
      misconception: 'UDP é sempre inseguro e nunca pode ser fiável.',
      correction: 'UDP é apenas minimalista; protocolos em camadas superiores (como QUIC ou WireGuard) adicionam fiabilidade e/ou criptografia forte sobre UDP.',
      examTip: 'Distingue sempre a garantia nativa do protocolo de transporte do que é adicionado pela camada de aplicação.',
    },
  ],
  summary: [
    'O router escolhe primeiro o prefixo mais longo (LPM); só depois desempata por distância administrativa e métrica.',
    'OSPF (link-state, Dijkstra/SPF, Área 0) é o IGP típico; BGP (path-vector sobre TCP 179) liga Sistemas Autónomos.',
    'TCP fornece fiabilidade e ordenação com `rwnd` e `cwnd`; UDP é sem ligação; QUIC traz streams multiplexados e TLS 1.3 sobre UDP.',
  ],
  consolidationQuestions: [
    {
      id: 'a2-m2-q1',
      kind: 'tecnica',
      question: 'Num router existem três rotas: `0.0.0.0/0` (estática, AD 1), `10.4.0.0/16` (OSPF, AD 110) e `10.4.12.0/24` (BGP, AD 200). Qual rota é escolhida para o destino `10.4.12.55` e porquê?',
      expectedPoints: [
        'A rota `10.4.12.0/24` (BGP).',
        'Justificação: Longest Prefix Match (`/24` > `/16` > `/0`) decide antes da distância administrativa.',
      ],
    },
    {
      id: 'a2-m2-q2',
      kind: 'desenvolvimento',
      question: 'Explique duas vantagens arquiteturais do QUIC sobre TCP+TLS e descreva um desafio que traz para monitorização e resposta a incidentes.',
      expectedPoints: [
        'Eliminação de head-of-line blocking entre streams, handshake 1-RTT/0-RTT e migração via Connection ID.',
        'Desafio: encriptação quase total de cabeçalhos de transporte e payloads sobre UDP/443 dificulta inspeção passiva e visibilidade tradicional de tráfego.',
      ],
    },
  ],
  references: [
    { title: 'RFC 2328 — OSPF Version 2', source: 'IETF', category: 'norma', detail: 'Especificação do protocolo link-state OSPF para IPv4.' },
    { title: 'RFC 4271 — Border Gateway Protocol 4 (BGP-4)', source: 'IETF', category: 'norma', detail: 'Protocolo de encaminhamento entre domínios da Internet.' },
    { title: 'RFC 9000 — QUIC: A UDP-Based Multiplexed and Secure Transport', source: 'IETF', category: 'norma', detail: 'Arquitetura oficial do protocolo QUIC.' },
    { title: 'RFC 9293 — Transmission Control Protocol (TCP)', source: 'IETF', category: 'norma', detail: 'Especificação consolidada atualizada do TCP.' },
  ],
};
