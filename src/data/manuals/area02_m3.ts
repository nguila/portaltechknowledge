import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A2_M3: TechnicalManualModule = {
  id: 'a2-m3',
  code: 'A2-M3',
  areaNumber: 2,
  title: 'Serviços de Rede, Wireless, VPN/NAT e Análise de Tráfego',
  subtitle:
    'E-mail (SMTP/IMAP/POP3, SPF/DKIM/DMARC), HTTP, DHCP (DORA), DNS/DNSSEC, Wi-Fi IEEE 802.11 (WPA3), VPN (IPsec/WireGuard/TLS), NAT e PCAP.',
  status: 'completo',
  estimatedReadingMinutes: 60,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 2: «Correio eletrónico, HTTP, DHCP e DNS», «Redes sem fios (IEEE 802.11), VPN e NAT» e «Packet capture e análise de tráfego».',
  relatedPecArea: 2,
  introduction: [
    'Os serviços de aplicação e infraestrutura de rede geram os artefactos quotidianos mais consultados em investigação de incidentes e forense de rede: logs de correio, pedidos HTTP, leases DHCP, resoluções DNS, túneis VPN e capturas PCAP/PCAPNG.',
    'Este módulo detalha o funcionamento interno de cada serviço, a segurança sem fios moderna (WPA3/SAE), arquiteturas de VPN e implicações forenses do NAT, concluindo com metodologia rigorosa de captura (SPAN vs. TAP) e filtragem BPF.',
  ],
  learningObjectives: [
    'Descrever o fluxo SMTP/IMAP/POP3 e interpretar cabeçalhos `Received` e validações SPF, DKIM e DMARC.',
    'Explicar o ciclo DHCP (DORA), a hierarquia DNS (registos A/AAAA/MX/TXT/CNAME/PTR) e a assinatura DNSSEC.',
    'Distinguir modos de segurança IEEE 802.11 (WPA2 vs. WPA3-SAE), arquiteturas VPN (IPsec, WireGuard, TLS) e tipos de NAT (SNAT/DNAT/PAT).',
    'Aplicar boas práticas de captura de tráfego (TAP vs. SPAN, filtros BPF, PCAPNG) e preservação da integridade.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Correio Eletrónico e Autenticação de Domínio',
      origin: 'oficial',
      body: 'O envio entre servidores usa **SMTP** (TCP 25 relay; 587 submissão autenticada com STARTTLS; 465 SMTPS). A leitura/sincronização usa **IMAP** (143/993) ou **POP3** (110/995). Contra falsificação (*spoofing*) usam-se **SPF** (IPs autorizados em TXT), **DKIM** (assinatura criptográfica de cabeçalhos/corpo) e **DMARC** (política de alinhamento e ação: `none`/`quarantine`/`reject`).',
    },
    {
      heading: 'DHCP e DNS',
      origin: 'oficial',
      body: 'O DHCP (UDP 67/68) atribui configuração IP dinâmica via ciclo **DORA** (Discover, Offer, Request, Acknowledge). O DNS (UDP/TCP 53) resolve nomes em hierarquia distribuída (Root → TLD → Autoritativo); o **DNSSEC** autentica a origem e integridade das respostas (não cifra o conteúdo — confidencialidade vem de DoT/DoH).',
    },
    {
      heading: 'NAT (Network Address Translation)',
      origin: 'oficial',
      body: 'SNAT altera o IP de origem (saída); DNAT altera o IP destino (port forwarding/publicação); PAT/NAPT mapeia múltiplos IPs internos num único IP público distinguindo sessões por porto TCP/UDP.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Análise de Cabeçalhos de E-mail e HTTP',
      origin: 'oficial',
      body: 'Os cabeçalhos `Received:` são adicionados **de baixo para cima** por cada MTA (Mail Transfer Agent). Em perícias de phishing, lê-se sempre do `Received:` mais antigo confiável para cima, desconfiando dos campos `From:` visíveis e verificando `Authentication-Results` (SPF/DKIM/DMARC) e `Return-Path`.',
      bulletPoints: [
        'HTTP/1.1 vs. HTTP/2 vs. HTTP/3: evoluem de texto plano sequencial (1.1) para framing binário multiplexado sobre TCP (2) e streams sobre QUIC/UDP (3).',
        'Códigos de estado essenciais: `2xx` sucesso, `3xx` redirecionamento, `4xx` erro cliente (`401` não autenticado vs. `403` proibido), `5xx` erro servidor.',
      ],
    },
    {
      heading: '2. Redes Sem Fios IEEE 802.11 e WPA3',
      origin: 'oficial',
      body: 'Operam em bandas não licenciadas (2,4 GHz, 5 GHz e 6 GHz no Wi-Fi 6E/7). A segurança moderna evoluiu de WEP (quebrado) e WPA/TKIP (obsoletos) para WPA2-AES/CCMP e **WPA3**.',
      bulletPoints: [
        'WPA3-Personal usa **SAE (Simultaneous Authentication of Equals)**: resiste a ataques de dicionário offline e garante forward secrecy.',
        'PMF (Protected Management Frames, IEEE 802.11w): obrigatório no WPA3, protege tramas de gestão contra deauthentication spoofing.',
        'WPA3-Enterprise: usa 802.1X/EAP + RADIUS (suportando modo 192-bit em ambientes críticos).',
      ],
    },
    {
      heading: '3. VPN: IPsec, WireGuard e TLS',
      origin: 'oficial',
      body: 'VPNs criam túneis cifrados sobre redes não confiáveis para confidencialidade, integridade e autenticação.',
      bulletPoints: [
        'IPsec: suite padrão IETF usando **IKEv2** (negociação de chaves UDP 500/4500), **ESP** (confidencialidade + integridade) e modos *Transporte* (cifra payload) vs. *Túnel* (cifra todo o pacote IP original).',
        'WireGuard: kernel-level moderno, base de código mínima e criptografia fixa moderna (ChaCha20-Poly1305, Curve25519, BLAKE2s) sobre UDP.',
        'VPN TLS/SSL (ex.: OpenVPN): facilita travessia de firewalls restritivos usando TCP/UDP.',
      ],
    },
    {
      heading: '4. Captura e Análise de Tráfego (SPAN, TAP, BPF, PCAPNG)',
      origin: 'oficial',
      body: 'A qualidade da captura determina o valor probatório da análise.',
      bulletPoints: [
        'TAP físico (Test Access Point): duplica opticamente ou eletricamente todo o tráfego full-duplex sem perda de pacotes nem alteração de temporização (preferido em forense).',
        'SPAN / Port Mirroring: funcionalidade do switch que copia tráfego para uma porta de monitorização; pode descartar pacotes sob carga ou omitir tramas corrompidas.',
        'PCAPNG: formato recomendado face ao PCAP clássico por armazenar comentários, metadados de interface, fusos e pacotes descartados.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Cadeia de recolha e triagem de tráfego',
      origin: 'oficial',
      body: 'Separa captura passiva fiel da indexação e análise offline.',
      bulletPoints: [
        'Ponto de captura: TAP ou SPAN numa interface em modo promíscuo.',
        'Motor de gravação: `dumpcap`/`tcpdump`/`tshark` com filtro BPF no kernel.',
        'Preservação: hash SHA-256 imediato e cópia de trabalho separada para análise em Wireshark/Zeek.',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'DORA (DHCP)', detail: 'Discover (broadcast) → Offer (servidor) → Request (cliente) → Acknowledge (lease com IP, máscara, gateway, DNS e validade).' },
    { step: 2, title: 'Resolução DNS recursiva', detail: 'Cliente → Resolver recursivo → Root → TLD (`.pt`) → Servidor autoritativo → Cache com TTL.' },
    { step: 3, title: 'Captura e filtragem', detail: 'Filtros BPF (ex.: `host`, `net`, `port`) atuam durante a captura reduzindo volume; *display filters* no Wireshark filtram apenas a visualização sem apagar pacotes.' },
  ],
  protocolsAndStandards: [
    { name: 'RFC 5321 / 7208 / 6376 / 7489', scope: 'SMTP, SPF, DKIM e DMARC', relevance: 'Fluxo de correio e mitigação de falsificação.' },
    { name: 'RFC 2131 / RFC 1035 / RFC 4033', scope: 'DHCP, DNS e DNSSEC', relevance: 'Atribuição dinâmica IP e autenticidade de resoluções DNS.' },
    { name: 'IEEE 802.11 / WPA3 (SAE)', scope: 'Segurança Wi-Fi', relevance: 'Proteção de enlaces sem fios e mitigação de deauth spoofing.' },
    { name: 'RFC 4301 / 4303 / 7296', scope: 'Arquitetura IPsec, ESP e IKEv2', relevance: 'Construção de túneis site-to-site e acesso remoto.' },
  ],
  technicalExamples: [
    {
      title: 'Captura forense com BPF e análise rápida DNS/HTTP via tshark',
      language: 'bash',
      origin: 'oficial',
      code: `# Captura em formato pcapng com rotação e hash posterior
dumpcap -i eth0 -b filesize:102400 -w captura_evidencia.pcapng -f "not port 22"
sha256sum captura_evidencia_*.pcapng > hashes_pcap.txt

# Extrair apenas consultas DNS e respostas A/AAAA de um ficheiro
tshark -r captura_evidencia.pcapng -Y "dns" -T fields -e frame.time_utc -e ip.src -e dns.qry.name -e dns.a

# Inspecionar User-Agent e Host em HTTP não cifrado
tshark -r captura_evidencia.pcapng -Y "http.request" -T fields -e ip.src -e http.host -e http.request.uri`,
      explanation: 'Ilustra a diferença entre filtro de captura BPF (`-f`) e filtro de apresentação/análise (`-Y`) no `tshark`, incluindo selagem SHA-256.',
    },
  ],
  practicalCases: [
    {
      title: 'Correlação DHCP + NAT em rede local comprometida',
      context: 'Um alerta externo reportou tráfego suspeito vindo do IP público de uma organização às `09:15:30 UTC`, mas a rede interna usa DHCP e PAT.',
      analysisSteps: [
        'Consultar tabela/logs de tradução NAT/firewall para mapear `(IP público, porto origem, timestamp UTC)` no `IP interno privado`.',
        'Cruzar o `IP interno` no servidor DHCP (logs de leases/ACK) para determinar o `MAC address` e `hostname` atribuídos naquele exato instante.',
        'Validar se existe sincronização NTP nos equipamentos (evitar erros de correlação por relógios desviados).',
      ],
      outcome: 'Permite atribuir corretamente o tráfego ao posto interno específico sem confundir dispositivos que reutilizaram o mesmo IP horas antes.',
      legalSecurityNote: 'Sem logs de lease DHCP e de tradução NAT sincronizados em UTC, a atribuição interna pode ser inconclusiva.',
    },
  ],
  diagrams: [
    {
      id: 'a2-m3-email-auth',
      title: 'Camadas de Autenticação de E-mail',
      caption: 'SPF, DKIM e DMARC atuam em conjunto para combater spoofing de domínio.',
      layout: 'flow',
      nodes: [
        { id: 'spf', label: 'SPF (TXT DNS)', sublabel: 'Valida IP emissor vs. MAIL FROM', tone: 'primary' },
        { id: 'dkim', label: 'DKIM (Assinatura)', sublabel: 'Integridade criptográfica da msg', tone: 'accent' },
        { id: 'dmarc', label: 'DMARC (Alinhamento)', sublabel: 'Política: none / quarantine / reject', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação de Tecnologias VPN',
      headers: ['Critério', 'IPsec (IKEv2/ESP)', 'WireGuard', 'VPN TLS (ex.: OpenVPN)'],
      rows: [
        ['Camada / Porto típico', 'L3 (UDP 500/4500, ESP)', 'L3 (UDP configurável)', 'L4 (TCP/UDP 1194 ou 443)'],
        ['Criptografia', 'Negociável (ex.: AES-GCM)', 'Fixa moderna (ChaCha20, Curve25519)', 'Negociável (TLS 1.3)'],
        ['Complexidade', 'Elevada', 'Baixa (muito auditável)', 'Média'],
        ['Travessia NAT/Firewall', 'Requer NAT-T (UDP 4500)', 'Excelente sobre UDP', 'Excelente (especialmente TCP 443)'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Derivação de tráfego passiva', en: 'Network TAP', definition: 'Dispositivo físico que replica sinais de rede sem interferir nem descartar tramas.' },
    { pt: 'Filtro de captura', en: 'BPF (Berkeley Packet Filter)', definition: 'Expressão executada no kernel para decidir que pacotes são gravados na captura.' },
    { pt: 'Concessão DHCP', en: 'DHCP lease', definition: 'Atribuição temporária de endereço IP e parâmetros a um MAC durante um intervalo definido.' },
    { pt: 'Alinhamento DMARC', en: 'DMARC alignment', definition: 'Correspondência entre o domínio visível no cabeçalho `From:` e o domínio validado por SPF/DKIM.' },
  ],
  commonErrors: [
    {
      misconception: 'DNSSEC cifra as consultas DNS para impedir que terceiros vejam os domínios visitados.',
      correction: 'DNSSEC garante **autenticidade e integridade** (assinaturas digitais), **não confidencialidade**. Para cifrar DNS usam-se DoT (TLS porta 853) ou DoH (HTTPS porta 443).',
      examTip: 'Distinguir claramente integridade/autenticidade (DNSSEC) de confidencialidade (DoT/DoH).',
    },
    {
      misconception: 'Aplicar um display filter no Wireshark garante que os dados ocultos não existem no ficheiro PCAP.',
      correction: 'Display filters apenas escondem pacotes na interface; para exportar apenas um subconjunto é necessário gravar explicitamente os pacotes filtrados (e manter o PCAP original intacto com hash).',
      examTip: 'Em prova ou perícia, distinguir sempre o ficheiro mestre de uma exportação derivada.',
    },
  ],
  summary: [
    'SMTP envia, IMAP/POP3 recebem; SPF, DKIM e DMARC validam a autenticidade do domínio emissor.',
    'DHCP opera por DORA (UDP 67/68); DNS resolve hierarquicamente (UDP/TCP 53) e DNSSEC assina respostas sem cifrar.',
    'WPA3 introduz SAE e PMF obrigatório; IPsec, WireGuard e VPN TLS resolvem cenários distintos de tunelamento.',
    'Na captura forense, TAP supera SPAN em fidelidade; PCAPNG com selagem SHA-256 preserva metadados e integridade.',
  ],
  consolidationQuestions: [
    {
      id: 'a2-m3-q1',
      kind: 'tecnica',
      question: 'Explique a diferença prática entre usar um TAP físico e uma porta SPAN num switch durante uma captura de tráfego crítica.',
      expectedPoints: [
        'TAP físico duplica integralmente tráfego bidirecional (full-duplex) sem competir por CPU do switch nem descartar pacotes sob carga.',
        'SPAN pode descartar tramas em picos de tráfego, alterar micro-temporizações e tipicamente omite tramas com erro físico (FCS inválido).',
      ],
    },
    {
      id: 'a2-m3-q2',
      kind: 'desenvolvimento',
      question: 'Descreva os passos técnicos necessários para atribuir um pedido HTTP externo registado num servidor a um posto específico numa rede empresarial que utiliza DHCP e PAT.',
      expectedPoints: [
        'Verificar timestamp em UTC e fuso/NTP em todos os nós envolvidos.',
        'Consultar logs NAT/PAT da firewall para obter IP interno privado correspondente à tupla externa.',
        'Cruzar IP interno e timestamp com os logs de lease DHCP para obter o endereço MAC e hostname do equipamento.',
      ],
    },
  ],
  references: [
    { title: 'RFC 5321, 7208, 6376, 7489 — Email & Auth', source: 'IETF', category: 'norma', detail: 'Especificações de SMTP, SPF, DKIM e DMARC.' },
    { title: 'RFC 2131 & RFC 4033 — DHCP & DNSSEC', source: 'IETF', category: 'norma', detail: 'Ciclo DORA e extensões de segurança DNS.' },
    { title: 'RFC 7296 — IKEv2 & IPsec Architecture', source: 'IETF', category: 'norma', detail: 'Negociação segura de túneis IPsec.' },
    { title: 'Wireshark & PCAPNG Specification', source: 'IETF / Wireshark Foundation', category: 'documentacao_oficial', detail: 'Formato PCAPNG e sintaxe de filtros de captura/visualização.' },
  ],
};
