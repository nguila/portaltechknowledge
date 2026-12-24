import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A2_M1: TechnicalManualModule = {
  id: 'a2-m1',
  code: 'A2-M1',
  areaNumber: 2,
  title: 'Arquitetura de Redes, Switching e Endereçamento IP',
  subtitle:
    'Modelos OSI e TCP/IP, encapsulamento PDU, Ethernet IEEE 802.3, VLAN IEEE 802.1Q, STP, sub-redes IPv4/CIDR/CGNAT e endereçamento IPv6.',
  status: 'completo',
  estimatedReadingMinutes: 55,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 2: «Modelos TCP/IP e OSI», «VLAN, switching e Ethernet» e «Endereçamento, IPv4 e IPv6».',
  relatedPecArea: 2,
  introduction: [
    'O domínio rigoroso das camadas inferiores e de rede é a base para interpretar topologias empresariais, identificar segmentação lógica, calcular prefixos CIDR e rastrear endereços IP públicos, privados ou partilhados (CGNAT) em diligências técnicas.',
    'Este manual percorre a correspondência entre os modelos OSI (7 camadas) e TCP/IP (4/5 camadas), o funcionamento interno dos switches Ethernet (aprendizagem MAC, flooding, IEEE 802.1Q, STP), o planeamento e máscaras IPv4/IPv6 e os mecanismos de descoberta vizinha (ARP vs. NDP).',
  ],
  learningObjectives: [
    'Mapear corretamente protocolos, unidades de dados (PDUs) e equipamentos entre as camadas do modelo OSI e TCP/IP.',
    'Explicar a tabela CAM/MAC, encaminhamento Ethernet, tagging IEEE 802.1Q (access/trunk) e mitigação de loops com STP/RSTP.',
    'Calcular sub-redes IPv4 com CIDR/VLSM e identificar gamas especiais (RFC 1918, loopback, link-local, CGNAT RFC 6598).',
    'Classificar endereços IPv6 (Global Unicast, Link-Local, ULA, Multicast), abreviação canónica, SLAAC e funcionamento de NDP sobre ICMPv6.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Modelos OSI e TCP/IP e Encapsulamento',
      origin: 'oficial',
      body: 'O modelo OSI (ISO/IEC 7498-1) divide a comunicação em 7 camadas conceptuais; a arquitetura prática da Internet (TCP/IP, RFC 1122) organiza-se em 4 camadas (Acesso à Rede, Internet, Transporte, Aplicação). Em cada salto descendente ocorre encapsulamento com cabeçalho próprio (Dados → Segmento/Datagrama → Pacote → Trama → Bits).',
    },
    {
      heading: 'Comutação Layer 2 e VLANs',
      origin: 'oficial',
      body: 'Um switch Ethernet aprende endereços MAC de origem lendo as tramas recebidas e constrói a tabela CAM (Content Addressable Memory). VLANs (IEEE 802.1Q) dividem logicamente um único switch físico em múltiplos domínios de broadcast independentes.',
    },
    {
      heading: 'Endereçamento IPv4 vs. IPv6',
      origin: 'oficial',
      body: 'IPv4 usa 32 bits (~4,29 mil milhões de endereços) divididos por máscara de sub-rede em prefixo de rede e identificador de anfitrião. IPv6 usa 128 bits, elimina o broadcast tradicional e a necessidade operacional de NAT para escassez de endereços.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Trama Ethernet II e Tagging IEEE 802.1Q',
      origin: 'oficial',
      body: 'Uma trama Ethernet II padrão transporta destino MAC (6 B), origem MAC (6 B), EtherType (2 B: `0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6, `0x8100` 802.1Q), payload (46–1500 B MTU padrão) e FCS/CRC-32 (4 B).',
      bulletPoints: [
        'Cabeçalho 802.1Q (4 bytes): TPID (`0x8100`), PCP (3 bits prioridade CoS), DEI (1 bit) e VID (12 bits → 4094 VLANs utilizáveis, IDs 1..4094).',
        'Porta Access: pertence a uma única VLAN; tráfego entra e sai sem tag (untagged) para o equipamento final.',
        'Porta Trunk: transporta múltiplas VLANs identificadas por tag 802.1Q; a Native VLAN (por omissão 1) transita untagged — deve ser alterada para uma VLAN não usada em boas práticas de segurança.',
        'RSTP (IEEE 802.1w): evita tempestades de broadcast bloqueando caminhos redundantes através de eleição de Root Bridge (menor Bridge ID = prioridade + MAC).',
      ],
    },
    {
      heading: '2. IPv4, CIDR, VLSM e Gamas Especiais',
      origin: 'oficial',
      body: 'CIDR (RFC 4632) substituiu as classes históricas A/B/C por prefixos de comprimento variável (`/n`). O número total de endereços de uma sub-rede é `2^(32-n)` e os endereços utilizáveis de anfitrião são `2^(32-n) - 2` (exceto `/31` ponto-a-ponto RFC 3021 e `/32` host route).',
      bulletPoints: [
        'Privados RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` (não encaminháveis na Internet pública).',
        'CGNAT / Shared Address Space (RFC 6598): `100.64.0.0/10` — muito comum em operadores móveis e fixos; exige porta lógica + timestamp UTC para identificar o subscritor.',
        'Link-local (RFC 3927): `169.254.0.0/16` (atribuído automaticamente quando falha DHCP).',
        'Loopback: `127.0.0.0/8`; Documentação (TEST-NET): `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`.',
      ],
    },
    {
      heading: '3. Arquitetura IPv6 e NDP (Neighbor Discovery Protocol)',
      origin: 'oficial',
      body: 'Um endereço IPv6 divide-se em 8 grupos de 16 bits em hexadecimal. As regras de compressão (RFC 5952) removem zeros à esquerda em cada grupo e permitem substituir uma única sequência contígua de zeros por `::`.',
      bulletPoints: [
        'Global Unicast (GUA): `2000::/3` (encaminháveis globalmente; prefixo `/64` padrão em LANs).',
        'Link-Local (LLA): `fe80::/10` (obrigatório em cada interface IPv6; não sai do segmento local).',
        'Unique Local Address (ULA, RFC 4193): `fc00::/7` (prática comum: `fd00::/8`, análogo às gamas privadas IPv4).',
        'Multicast: `ff00::/8` (ex.: `ff02::1` todos os nós, `ff02::2` todos os routers).',
        'NDP (RFC 4861): usa mensagens ICMPv6 (`RS`/`RA` para SLAAC e gateway; `NS`/`NA` para resolução MAC→IPv6 substituindo ARP).',
      ],
    },
    {
      heading: '4. Segurança de Camada 2 (nota complementar)',
      origin: 'complementar',
      body: 'No plano L2 existem ataques clássicos como ARP Spoofing/Poisoning, MAC flooding e VLAN hopping (double tagging). Controles defensivos padrão incluem Port Security, DHCP Snooping, Dynamic ARP Inspection (DAI) e desativação de portas não utilizadas.',
    },
  ],
  architectureComponents: [
    {
      heading: 'Equipamentos de rede e fronteiras de domínio',
      origin: 'oficial',
      body: 'Cada equipamento ativo processa tramas ou pacotes até à camada correspondente.',
      bulletPoints: [
        'Hub / Repetidor (L1): mesmo domínio de colisão e mesmo domínio de broadcast (obsoleto em LANs modernas).',
        'Switch L2 (L2): separa domínios de colisão por porta; mantém um domínio de broadcast por VLAN.',
        'Router / Switch L3 (L3): separa domínios de broadcast e encaminha pacotes entre sub-redes usando tabela de encaminhamento.',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'Verificação de rede local vs. remota', detail: 'O host aplica a sua máscara IP ao endereço destino. Se pertencer à mesma sub-rede, envia diretamente; caso contrário, direciona a trama L2 para o gateway predefinido.' },
    { step: 2, title: 'Resolução L2 (ARP ou NDP)', detail: 'Se o MAC do próximo salto não estiver em cache, o host envia ARP Request (IPv4 broadcast) ou Neighbor Solicitation (IPv6 solicited-node multicast).' },
    { step: 3, title: 'Aprendizagem e encaminhamento no switch', detail: 'O switch regista `MAC origem + VLAN + porta` na tabela CAM; se o MAC destino for conhecido, encaminha apenas pela porta certa; se não, faz flooding na VLAN.' },
    { step: 4, title: 'Desencapsulamento e novo encaminhamento L3', detail: 'O router remove a trama L2, decrementa TTL/Hop Limit, consulta a tabela de rotas e encapsula o pacote numa nova trama L2 para o enlace seguinte.' },
  ],
  protocolsAndStandards: [
    { name: 'ISO/IEC 7498-1 (OSI)', scope: 'Modelo de referência em 7 camadas', relevance: 'Linguagem universal para diagnóstico e isolamento de camadas.' },
    { name: 'IEEE 802.3 / 802.1Q', scope: 'Ethernet e VLAN Tagging', relevance: 'Estrutura de tramas, MTU 1500 e segmentação lógica de LANs.' },
    { name: 'RFC 1918 / RFC 6598', scope: 'Gamas IPv4 privadas e CGNAT', relevance: 'Identificação imediata de endereços não públicos e tradução de operador.' },
    { name: 'RFC 4291 / RFC 4861 / RFC 5952', scope: 'IPv6, NDP e representação canónica', relevance: 'Interpretação correta de endereços IPv6 e substituição do ARP.' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção de interfaces, vizinhos ARP/NDP e rotas em Linux',
      language: 'bash',
      origin: 'oficial',
      code: `# Ver endereços IPv4/IPv6 e estado de interfaces
ip addr show

# Ver tabela de encaminhamento IPv4 e IPv6
ip route show
ip -6 route show

# Consultar cache ARP (IPv4) e NDP (IPv6)
ip neigh show

# Cálculo rápido em Python (sub-rede CIDR /26)
python3 -c "import ipaddress; n=ipaddress.ip_network('192.168.10.64/26'); print(n.network_address, n.broadcast_address, n.num_addresses-2)"`,
      explanation: 'Mostra os comandos modernos (`iproute2`) para inspecionar endereçamento, rotas e resolução L2↔L3 em Linux.',
    },
  ],
  practicalCases: [
    {
      title: 'Atribuição de endereço IP de rede móvel sob CGNAT',
      context: 'Num registo de servidor externo consta um acesso proveniente do endereço IPv4 público `198.51.100.42` às `14:22:07 UTC` com porta origem `51234` (TCP).',
      analysisSteps: [
        'Verificar que múltiplos clientes do operador podem partilhar o mesmo IPv4 público através de CGNAT (`100.64.0.0/10` interno).',
        'Confirmar a necessidade da tupla completa: IP público + porta origem + IP/porta destino + timestamp exato em UTC (alinhado com NTP).',
        'Distinguir o caso IPv6, onde cada dispositivo/cliente tende a ter um prefixo `/64` ou `/56` próprio (ainda que com Privacy Extensions RFC 8981 que rodam o sufixo IID).',
      ],
      outcome: 'Sem a porta origem e o timestamp UTC preciso, um pedido de identificação perante CGNAT pode ser inconclusivo ou apontar para múltiplos subscritores.',
      legalSecurityNote: 'Documentar sempre fuso horário (preferencialmente UTC) e origem de logs de servidor ao correlacionar com registos de operador.',
    },
  ],
  diagrams: [
    {
      id: 'a2-m1-osi',
      title: 'Correspondência OSI (7) ↔ TCP/IP (4) e PDUs',
      caption: 'Mapeamento entre camadas, unidades de dados de protocolo e exemplos principais.',
      layout: 'layers',
      nodes: [
        { id: 'l7', label: 'OSI 5–7 ↔ TCP/IP Aplicação', sublabel: 'PDU: Dados · HTTP, DNS, SMTP, SSH, TLS', tone: 'success' },
        { id: 'l4', label: 'OSI 4 ↔ TCP/IP Transporte', sublabel: 'PDU: Segmento (TCP) / Datagrama (UDP) · QUIC', tone: 'accent' },
        { id: 'l3', label: 'OSI 3 ↔ TCP/IP Internet', sublabel: 'PDU: Pacote · IPv4, IPv6, ICMP, OSPF', tone: 'primary' },
        { id: 'l2', label: 'OSI 1–2 ↔ TCP/IP Acesso à Rede', sublabel: 'PDU: Trama / Bits · Ethernet 802.3, 802.1Q, Wi-Fi', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'IPv4 vs. IPv6 — Comparação Técnica',
      headers: ['Critério', 'IPv4', 'IPv6'],
      rows: [
        ['Tamanho do endereço', '32 bits (decimal com pontos)', '128 bits (hexadecimal com dois-pontos)'],
        ['Cabeçalho base', '20–60 bytes (variável)', '40 bytes fixos (cabeçalhos de extensão encadeados)'],
        ['Broadcast', 'Sim (ex.: 255.255.255.255)', 'Não (substituído por multicast)'],
        ['Resolução L2', 'ARP (camada 2/3)', 'NDP sobre ICMPv6'],
        ['Fragmentação', 'No host ou em routers intermédios', 'Apenas no host de origem (PMTUD)'],
        ['NAT por escassez', 'Muito frequente (PAT/CGNAT)', 'Desnecessário para escassez'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Domínio de difusão', en: 'Broadcast domain', definition: 'Conjunto de interfaces que recebem tramas broadcast; delimitado por VLANs/routers.' },
    { pt: 'Máscara de sub-rede', en: 'Subnet mask', definition: 'Padrão de bits que separa o prefixo de rede da parte de host.' },
    { pt: 'Trama', en: 'Frame', definition: 'Unidade de dados da camada de ligação (Layer 2), com endereços MAC e FCS.' },
    { pt: 'Ligação tronco', en: 'Trunk link', definition: 'Ligação switch-switch ou switch-router que transporta múltiplas VLANs marcadas com 802.1Q.' },
    { pt: 'Endereço de ligação local', en: 'Link-local address', definition: 'Endereço IPv6 `fe80::/10` ou IPv4 `169.254.0.0/16` válido apenas no segmento local.' },
  ],
  commonErrors: [
    {
      misconception: 'Uma máscara `/24` tem 256 hosts utilizáveis.',
      correction: 'Tem 256 endereços no total, mas **254** utilizáveis (subtraem-se o endereço de rede e o de broadcast).',
      examTip: 'Rever potências de 2 até `/30` (4 endereços, 2 utilizáveis) e `/26` (64 endereços, 62 utilizáveis).',
    },
    {
      misconception: 'MAC address identifica um dispositivo através de toda a Internet.',
      correction: 'O cabeçalho Ethernet é reescrito em cada salto Layer 3 (router); o servidor remoto apenas vê o endereço IP de origem (e nunca o MAC original do cliente).',
      examTip: 'Endereços MAC só têm significado direto no segmento L2 local (ou quando reportados explicitamente em logs/telemetria da aplicação).',
    },
  ],
  summary: [
    'O encapsulamento percorre Dados → Segmento/Datagrama → Pacote → Trama → Bits entre as camadas TCP/IP e OSI.',
    'Switches L2 aprendem MACs na tabela CAM; VLANs 802.1Q segmentam domínios de broadcast e RSTP previne loops.',
    'CIDR e as gamas RFC 1918 / RFC 6598 (CGNAT) são críticas na leitura de tráfego e atribuição de IPv4.',
    'IPv6 usa 128 bits, substitui ARP por NDP (ICMPv6) e adota cabeçalho fixo de 40 bytes.',
  ],
  consolidationQuestions: [
    {
      id: 'a2-m1-q1',
      kind: 'tecnica',
      question: 'Para a sub-rede `172.16.40.0/26`, indique a máscara decimal, o endereço de broadcast e o número de endereços utilizáveis.',
      expectedPoints: [
        'Máscara: `255.255.255.192` (26 bits a 1).',
        'Bloco de 64 endereços: rede `172.16.40.0`, gama útil `.1`–`.62`, broadcast `172.16.40.63`.',
        'Total utilizáveis: 62 hosts.',
      ],
    },
    {
      id: 'a2-m1-q2',
      kind: 'desenvolvimento',
      question: 'Explique por que motivo o endereço IPv4 público isolado pode não bastar para identificar um subscritor atrás de CGNAT e que elementos adicionais são tecnicamente indispensáveis.',
      expectedPoints: [
        'CGNAT (RFC 6598) multiplexa vários clientes atrás do mesmo IPv4 público usando portas TCP/UDP distintas (PAT).',
        'São indispensáveis porta de origem, timestamp exato em UTC (sincronizado por NTP) e preferencialmente IP/porta de destino.',
      ],
    },
  ],
  references: [
    { title: 'RFC 1122 — Requirements for Internet Hosts', source: 'IETF', category: 'norma', detail: 'Especificação base das camadas Internet e Transporte TCP/IP.' },
    { title: 'RFC 1918 & RFC 6598 — Private & Shared IPv4 Space', source: 'IETF', category: 'norma', detail: 'Gamas privadas e Carrier-Grade NAT.' },
    { title: 'RFC 4291, 4861 & 5952 — IPv6 Architecture & NDP', source: 'IETF', category: 'norma', detail: 'Arquitetura IPv6, Neighbor Discovery e representação textual.' },
    { title: 'IEEE 802.1Q — Bridges and Bridged Networks', source: 'IEEE', category: 'norma', detail: 'Normalização de VLAN tagging e QoS L2.' },
  ],
};
