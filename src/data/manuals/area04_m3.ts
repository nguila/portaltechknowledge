import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A4_M3: TechnicalManualModule = {
  id: 'a4-m3',
  code: 'A4-M3',
  areaNumber: 4,
  title: 'Dados de Base/Tráfego e Arquitetura Lawful Interception',
  subtitle: 'Categorias técnicas de registos de operadores (CDR/IPDR/CGNAT) e arquitetura padronizada ETSI/3GPP (HI1/HI2/HI3)',
  status: 'completo',
  estimatedReadingMinutes: 44,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 4 — Telecomunicações): distinção técnica entre dados de base, dados de tráfego e conteúdo, e arquitetura normalizada de interceção legal (ETSI/3GPP). Sem reprodução de artigos legais não verificados.',
  relatedPecArea: 4,
  introduction: [
    'No apoio técnico-científico à investigação criminal, o rigor na distinção entre dados de subscrição (base), dados de tráfego/ligação (CDR, IPDR, CGNAT) e conteúdo das comunicações é absolutamente crítico — quer do ponto de vista de interpretação técnica, quer do ponto de vista de proporcionalidade, conformidade legal e admissibilidade da prova.',
    'A indústria de telecomunicações normaliza, através do ETSI e do 3GPP, uma arquitetura técnica neutra e auditável para execução de medidas legalmente autorizadas — designada Lawful Interception (LI) — separando claramente o plano administrativo de ativação (HI1), a entrega de dados relacionados com a interceção (HI2/IRI) e a entrega do conteúdo da comunicação (HI3/CC). Este módulo aborda exclusivamente os aspetos técnicos e arquiteturais dessas normas.',
  ],
  learningObjectives: [
    'Distinguir rigorosamente dados de base/subscritor, dados de tráfego/sinalização (CDR, IPDR, CGNAT) e conteúdo das comunicações.',
    'Explicar por que razão um endereço IPv4 público isolado não identifica univocamente um assinante quando existe CGNAT (necessidade de porta lógica de origem e carimbo temporal preciso).',
    'Descrever os componentes da arquitetura técnica ETSI/3GPP de Lawful Interception (ADMF, POI, DF/MDF e LEMF).',
    'Diferenciar as interfaces normalizadas HI1 (administrativa), HI2 (IRI — metadata de interceção) e HI3 (CC — conteúdo da comunicação).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Taxonomia técnica de dados de telecomunicações',
      origin: 'oficial',
      body: 'Os sistemas de operadores (OSS/BSS e sondas de rede) geram categorias distintas de informação com granularidade e sensibilidade diferentes.',
      bulletPoints: [
        'Dados de base / subscritor: identificação do titular do contrato, morada de faturação/instalação, estado do serviço, identificadores estáticos associados (MSISDN, IMSI, ICCID, login PPPoE).',
        'Dados de tráfego e localização (metadados): registos sobre quem comunicou com quem, quando, durante quanto tempo, que volume/serviço foi utilizado e através de que elemento de rede (ex.: Cell-ID/setor, IP atribuído).',
        'Conteúdo da comunicação: a carga útil efetiva (voz, texto de mensagem, corpo de e-mail, ficheiros ou sessão aplicacional).',
      ],
    },
    {
      heading: 'CDR (Call Detail Record) e IPDR (IP Detail Record)',
      origin: 'oficial',
      body: 'Registos estruturados produzidos pelos elementos de rede e sistemas de mediação para faturação, operação e diagnóstico.',
      bulletPoints: [
        'CDR (voz/SMS): contém tipicamente identificador do originador, destinatário, data/hora de início e duração, tipo de evento (voz originada/recebida, SMS, encaminhamento), IMEI/IMSI capturados e célula inicial/final.',
        'IPDR (dados IP): agrega sessões de dados por intervalo temporal, incluindo endereço IP atribuído, volume uplink/downlink, duração e identificadores da sessão de acesso (ex.: BNG/P-GW/UPF).',
        'Limitação temporal crítica: diferenças de fuso horário (UTC vs. Europe/Lisbon WET/WEST) ou relógios não sincronizados via NTP geram erros graves na correlação entre operadores.',
      ],
    },
    {
      heading: 'CGNAT (Carrier-Grade NAT) e o problema da porta de origem',
      origin: 'oficial',
      body: 'Devido à escassez de endereços IPv4 públicos, muitos operadores utilizam NAT444/CGNAT, partilhando um único endereço IPv4 público entre dezenas ou centenas de clientes em simultâneo.',
      bulletPoints: [
        'Para correlacionar com segurança um acesso IPv4 a um subscritor específico sob CGNAT é indispensável conhecer a tupla completa: (IP público de origem, porto lógico de origem, carimbo temporal exato com fuso UTC) — e, idealmente, também IP/porto de destino.',
        'Sem o porto lógico de origem (ou se os logs de alocação de blocos de portas — Port Block Allocation — não tiverem granularidade suficiente), múltiplos subscritores partilham o mesmo IP público no mesmo instante.',
        'Em IPv6, o cliente recebe geralmente um prefixo próprio (ex.: /56 ou /64), mas o Privacy Extensions (RFC 8981) altera periodicamente os 64 bits de interface do dispositivo dentro do mesmo prefixo.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Arquitetura funcional ETSI / 3GPP para Lawful Interception',
      origin: 'oficial',
      body: 'As especificações ETSI (ex.: TS 101 671, TS 103 120, TS 102 232) e 3GPP (ex.: TS 33.107, TS 33.127) estabelecem uma separação estrita entre o domínio do operador de telecomunicações (CSP — Communication Service Provider) e a entidade autorizada a receber os dados (LEA — Law Enforcement Agency).',
      bulletPoints: [
        'ADMF (Administration Function): entidade lógica no operador que recebe, valida e ativa as ordens legais (warrants) provenientes da autoridade competente, configurando os pontos de interceção sem expor essa operação ao utilizador alvo.',
        'POI (Point of Interception): função embutida em elementos de rede (ex.: MSC, SGSN, S-GW/P-GW, AMF/SMF/UPF, IMS) que duplica passivamente a sinalização relevante (IRI) e o conteúdo (CC) do alvo designado.',
        'DF / MDF (Delivery Function / Mediation and Delivery Function): formata, normaliza, associa o identificador único da interceção (LIID — Lawful Interception Identifier) e transmite os dados de forma segura e autenticada.',
        'LEMF (Law Enforcement Monitoring Facility): infraestrutura recetora do lado da entidade legalmente autorizada que valida integridade, arquiva e apresenta os registos.',
      ],
    },
    {
      heading: 'As três interfaces de entrega (HI1, HI2 e HI3)',
      origin: 'oficial',
      body: 'A separação em três interfaces (Handover Interfaces) permite auditoria técnica rigorosa, proteção criptográfica diferenciada e mínima exposição de informação.',
      bulletPoints: [
        'HI1 (Administrative Information): troca administrativa de pedidos de ativação, modificação, renovação e desativação de medidas, confirmação de estado e alarmes técnicos.',
        'HI2 (Intercept Related Information — IRI): entrega metadados de sinalização e eventos (início/fim de chamada, número chamador/chamado, registo/mudança de célula, endereços IP atribuídos, eventos SIP), associados ao LIID e carimbo temporal.',
        'HI3 (Content of Communication — CC): entrega do conteúdo propriamente dito (fluxo de áudio ou pacotes IP correspondentes à sessão do alvo), correlacionável com o HI2 através do CIN (Communication Identity Number).',
      ],
    },
    {
      heading: 'Desafios técnicos contemporâneos: encriptação, roaming e virtualização',
      origin: 'complementar',
      body: 'As redes modernas colocam desafios estritamente técnicos à observação de tráfego e à entrega normalizada.',
      bulletPoints: [
        'Encriptação ponta-a-ponta (E2EE) em aplicações OTT (ex.: Signal, WhatsApp, HTTPS/TLS 1.3): o operador apenas transporta pacotes cifrados; o HI3 entrega tráfego opaco que não revela o conteúdo aplicacional.',
        '5G SBA e fatiamento (virtualização): POIs deixam de ser apenas hardware monolítico e passam a instanciar-se em funções nativas de nuvem (NFV/CNF), exigindo gestão dinâmica de chaves e canais seguros.',
        'Integridade e cadeia de custódia digital: ETSI TS 102 232 especifica mecanismos de integridade e encapsulamento (hashes e assinaturas) para demonstrar que os ficheiros IRI/CC não foram alterados em trânsito.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Correlação entre HI2 e HI3 (LIID + CIN)',
      origin: 'oficial',
      body: 'Numa medida ativa com múltiplas comunicações simultâneas, dois identificadores garantem a associação inequívoca.',
      bulletPoints: [
        'LIID (Lawful Interception Identifier): identifica univocamente uma determinada autorização/alvo junto da LEMF sem expor dados pessoais diretamente nos metadados de transporte.',
        'CIN (Communication Identity Number): identifica uma sessão/comunicação específica dentro desse LIID, permitindo emparelhar os registos de sinalização HI2 com o fluxo HI3 exato.',
      ],
    },
    {
      heading: 'Segurança de entrega e transparência ao alvo',
      origin: 'oficial',
      body: 'O princípio técnico fundamental das normas ETSI/3GPP é garantir simultaneamente segurança, auditoria e não interferência.',
      bulletPoints: [
        'Canais cifrados e mutuamente autenticados (ex.: IPsec / TLS com certificados dedicados) entre MDF e LEMF.',
        'Controlo de acesso rigoroso (need-to-know) à ADMF e registos de auditoria imutáveis de ativação e consulta.',
        'Não alteração da qualidade de serviço nem envio de sinais de diagnóstico detetáveis para o equipamento alvo.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Emissão e validação administrativa (HI1)',
      detail: 'Após validação legal formal, a ordem é transmitida via interface HI1 para a ADMF do operador, especificando o identificador alvo, o tipo de recolha autorizada (ex.: apenas IRI ou IRI+CC) e o período de validade.',
    },
    {
      step: 2,
      title: 'Provisionamento seguro nos POIs',
      detail: 'A ADMF configura internamente os POIs relevantes através de interfaces internas X1 (provisionamento). Os fluxos normais de clientes não afetados permanecem intactos.',
    },
    {
      step: 3,
      title: 'Captura passiva e envio para DF/MDF (X2 / X3)',
      detail: 'Quando ocorre um evento do alvo, os POIs duplicam passivamente os metadados (X2 → DF2/MDF2) e, se autorizado, o conteúdo (X3 → DF3/MDF3).',
    },
    {
      step: 4,
      title: 'Mediação, encapsulamento e entrega à LEMF (HI2 / HI3)',
      detail: 'A função de mediação formata os eventos segundo as normas ETSI/3GPP, aplica LIID/CIN, timestamp UTC e mecanismos de integridade, entregando via HI2 (IRI) e HI3 (CC) à LEMF.',
    },
  ],
  protocolsAndStandards: [
    { name: 'ETSI TS 101 671 / TS 103 120', scope: 'Interfaces handover LI e gestão HI1', relevance: 'Referência europeia para entrega de dados e administração segura.' },
    { name: 'ETSI TS 102 232 (partes 1–7)', scope: 'Handover IP-based LI (IRI/CC)', relevance: 'Normaliza encapsulamento, integridade, timestamps e entrega de serviços IP/e-mail/acesso.' },
    { name: '3GPP TS 33.107 / TS 33.127', scope: 'Arquitetura LI em redes móveis (3G/4G/5G)', relevance: 'Define POIs, X1/X2/X3, ADMF e MDF em redes móveis modernas.' },
    { name: 'RFC 6598 / RFC 6888', scope: 'Espaço de endereçamento CGNAT (100.64.0.0/10) e requisitos NAT', relevance: 'Base técnica para compreender partilha de IPv4 e requisitos de registo de portas.' },
    { name: 'RFC 8981', scope: 'Temporary Address Extensions for SLAAC (IPv6)', relevance: 'Explica a rotação temporária dos 64 bits de interface mantendo o prefixo de rede.' },
  ],
  technicalExamples: [
    {
      title: 'Exemplo ilustrativo de registo de alocação CGNAT (sintético/educativo)',
      language: 'json',
      origin: 'oficial',
      code: `{
  "event_time_utc": "2026-03-14T21:18:42.410Z",
  "event_type": "NAT_BINDING_CREATE",
  "subscriber_private_ip": "100.64.12.87",
  "subscriber_private_port": 51422,
  "public_nat_ip": "198.51.100.24",
  "public_nat_port": 40192,
  "protocol": "TCP",
  "port_block": "40192-40319",
  "note": "Exemplo puramente ilustrativo (RFC 5737 TEST-NET-2)"
}`,
      explanation: 'Demonstra que um único IPv4 público (198.51.100.24) só permite mapear univocamente o cliente privado (100.64.12.87) quando combinado com o porto lógico público (40192) e o instante exato em UTC.',
    },
    {
      title: 'Verificação de normalização de carimbos temporais em Python',
      language: 'python',
      origin: 'complementar',
      code: `from datetime import datetime, timezone
from zoneinfo import ZoneInfo

# Dois registos da mesma chamada com fusos diferentes:
t_operador_a = datetime.fromisoformat("2026-07-10T15:30:00+01:00")  # WEST (verão PT)
t_operador_b = datetime.fromisoformat("2026-07-10T14:30:00+00:00")  # UTC

delta_seg = abs((t_operador_a.astimezone(timezone.utc) - t_operador_b.astimezone(timezone.utc)).total_seconds())
print(f"Diferença real em UTC: {delta_seg} segundos")

# Conversão de timestamp UTC para hora local de Lisboa:
print("Lisboa:", t_operador_b.astimezone(ZoneInfo("Europe/Lisbon")).isoformat())`,
      explanation: 'Evita o erro clássico de confundir uma diferença de 1 hora (WET vs. WEST) com eventos não coincidentes durante a correlação de CDR/IPDR.',
    },
  ],
  practicalCases: [
    {
      title: 'Impossibilidade técnica de atribuição inequívoca sob CGNAT sem porto de origem',
      context: 'Um serviço externo fornece apenas o endereço IPv4 público e o timestamp (UTC) de um acesso HTTP, omitindo o porto TCP de origem do cliente.',
      analysisSteps: [
        'Identificar que o IP público pertence ao pool CGNAT do operador móvel ou fixo.',
        'Verificar o número de subscrições ativas que partilhavam esse IP público no minuto em causa (ex.: dezenas de clientes simultâneos).',
        'Documentar tecnicamente a limitação: sem porto de origem (ou sem logs correlacionáveis adicionais de destino), não é cientificamente defensável atribuir o acesso a um único subscritor.',
      ],
      outcome: 'Elaborou-se parecer rigoroso abstendo-se de atribuição individual indevida e recomendando a obtenção do porto lógico de origem nos registos do servidor de destino quando tecnicamente retido.',
      legalSecurityNote: 'O rigor técnico e o dever de objetividade obrigam a declarar explicitamente incertezas e limitações de dados, em vez de assumir unicidade inexistente. Não são aqui citados artigos legais específicos por se tratar de matéria processual sujeita ao enquadramento jurídico vigente.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a4m3-li-arch',
      title: 'Arquitetura funcional ETSI / 3GPP de Lawful Interception',
      caption: 'Separação entre administração (HI1), metadados (HI2/IRI) e conteúdo (HI3/CC).',
      layout: 'flow',
      nodes: [
        { id: 'lea', label: 'Autoridade / LEMF', sublabel: 'Receção e validação', tone: 'warning' },
        { id: 'hi', label: 'HI1 · HI2 · HI3', sublabel: 'Admin · IRI · CC', tone: 'accent' },
        { id: 'mdf', label: 'DF / MDF', sublabel: 'Mediação · LIID/CIN · Hash', tone: 'primary' },
        { id: 'poi', label: 'POI (Rede CSP)', sublabel: 'Interfaces internas X2/X3', tone: 'success' },
        { id: 'admf', label: 'ADMF', sublabel: 'Gestão interna X1', tone: 'default' },
      ],
    },
    {
      id: 'diag-a4m3-cgnat',
      title: 'Correlação necessária num ambiente CGNAT (NAT444)',
      caption: 'Vários subscritores partilham o mesmo IPv4 público diferenciados por blocos de portas.',
      layout: 'stack',
      nodes: [
        { id: 'sub1', label: 'Subscritor A (100.64.12.10)', sublabel: 'Porto externo atribuído: 40000–40127', tone: 'default' },
        { id: 'sub2', label: 'Subscritor B (100.64.12.87)', sublabel: 'Porto externo atribuído: 40192–40319', tone: 'default' },
        { id: 'nat', label: 'Gateway CGNAT', sublabel: 'IPv4 Público único: 198.51.100.24', tone: 'primary' },
        { id: 'srv', label: 'Serviço de Destino', sublabel: 'Deve registar IP + Porto de origem + UTC', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Distinção técnica entre categorias de dados',
      headers: ['Categoria', 'Exemplos típicos', 'Contém mensagem/voz?', 'Principais riscos de interpretação'],
      rows: [
        ['Dados de base', 'Titular, contrato, MSISDN, IMSI, ICCID', 'Não', 'Reutilização de números ou equipamentos cedidos'],
        ['Dados de tráfego (CDR/IPDR)', 'Originador, destino, duração, Cell-ID, IP/porto', 'Não', 'Fuso horário, relógio desalinhado, CGNAT sem porto'],
        ['Conteúdo (CC)', 'Áudio da chamada, corpo de e-mail, ficheiros', 'Sim', 'Tráfego cifrado E2EE opaco em HI3'],
      ],
    },
    {
      title: 'Comparação das interfaces ETSI/3GPP (HI1, HI2, HI3)',
      headers: ['Interface', 'Sigla / Conteúdo', 'Direção típica', 'Função principal'],
      rows: [
        ['HI1', 'Administrative Information', 'Bidirecional (LEA ↔ ADMF)', 'Ativação, alteração, término e alarmes de estado'],
        ['HI2', 'IRI (Intercept Related Information)', 'MDF → LEMF', 'Entrega de metadados de sinalização e localização'],
        ['HI3', 'CC (Content of Communication)', 'MDF → LEMF', 'Entrega do conteúdo da comunicação autorizado'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Registo de detalhe de chamada', en: 'Call Detail Record (CDR)', definition: 'Registo estruturado gerado por um elemento de rede descrevendo metadados de uma chamada ou SMS.' },
    { pt: 'Registo de detalhe IP', en: 'IP Detail Record (IPDR)', definition: 'Registo que sumariza sessões de dados IP (duração, volume, endereçamento).' },
    { pt: 'Tradução de endereços à escala de operador', en: 'Carrier-Grade NAT (CGNAT)', definition: 'Partilha de endereços IPv4 públicos entre múltiplos clientes através da atribuição de portas lógicas.' },
    { pt: 'Ponto de interceção', en: 'Point of Interception (POI)', definition: 'Função de rede que duplica passivamente sinalização e/ou conteúdo relevante.' },
    { pt: 'Informação relacionada com a interceção', en: 'Intercept Related Information (IRI)', definition: 'Metadados e eventos de sinalização entregues através da interface HI2.' },
    { pt: 'Conteúdo da comunicação', en: 'Content of Communication (CC)', definition: 'Carga útil efetiva de uma comunicação entregue através da interface HI3.' },
    { pt: 'Identificador de interceção legal', en: 'Lawful Interception Identifier (LIID)', definition: 'Identificador único usado entre operador e LEMF para associar registos a uma medida específica.' },
  ],
  commonErrors: [
    {
      misconception: 'Considerar que um endereço IPv4 público sozinho prova univocamente a identidade de um assinante (ou, pior, da pessoa física que operou o teclado).',
      correction: 'Primeiro, sob CGNAT, dezenas de subscrições partilham o mesmo IPv4. Segundo, mesmo com IP dedicado ou prefixo IPv6, o IP identifica uma ligação de rede num instante — não identifica automaticamente o utilizador físico.',
      examTip: 'Exige sempre IP + porto lógico (em CGNAT) + timestamp UTC sincronizado e separa sempre «subscrição» de «pessoa física».',
    },
    {
      misconception: 'Confundir HI2 (IRI) com HI3 (CC).',
      correction: 'HI1 é administração/ativação; HI2 é sinalização e metadados (IRI); HI3 é o conteúdo da comunicação (CC).',
      examTip: 'Memoriza a sequência: 1 = Gestão, 2 = Metadados (IRI), 3 = Conteúdo (CC).',
    },
  ],
  summary: [
    'Dados de base, dados de tráfego (CDR/IPDR/CGNAT) e conteúdo são categorias tecnicamente distintas com requisitos de correlação diferentes.',
    'Em redes com CGNAT, o porto lógico de origem e a sincronização temporal UTC são indispensáveis para identificar corretamente uma subscrição.',
    'A arquitetura ETSI/3GPP (ADMF, POI, DF/MDF, LEMF) assegura separação, confidencialidade, integridade e auditabilidade através de HI1, HI2 (IRI) e HI3 (CC).',
    'A encriptação ponta-a-ponta (E2EE) limita a visibilidade do conteúdo no plano de rede, mesmo quando existe captação passiva normalizada.',
  ],
  consolidationQuestions: [
    {
      id: 'a4m3-q1',
      kind: 'tecnica',
      question: 'Por que motivo o par (IPv4 público, data/hora) pode ser insuficiente para identificar um subscritor de rede móvel? Que elemento adicional é indispensável?',
      expectedPoints: [
        'Presença de CGNAT (NAT444), que partilha o mesmo IPv4 público entre múltiplos clientes.',
        'Necessidade indispensável do porto lógico de origem (e idealmente IP/porto de destino).',
        'Importância da precisão do carimbo temporal em UTC (fuso horário e sincronização NTP).',
      ],
    },
    {
      id: 'a4m3-q2',
      kind: 'desenvolvimento',
      question: 'Descreva a arquitetura funcional ETSI/3GPP de Lawful Interception, distinguindo o papel de ADMF, POI, DF/MDF, LEMF e das interfaces HI1, HI2 e HI3.',
      expectedPoints: [
        'ADMF: administração interna e ativação via HI1/X1.',
        'POI: captura passiva nos nós de rede (X2/X3).',
        'DF/MDF: mediação, associação LIID/CIN, integridade e entrega.',
        'LEMF: receção e arquivo do lado autorizado.',
        'HI1 (administração), HI2 (IRI/metadados), HI3 (CC/conteúdo).',
      ],
    },
  ],
  references: [
    {
      title: 'ETSI TS 101 671 & TS 103 120 — Lawful Interception Handover Interface',
      source: 'ETSI',
      category: 'norma',
      detail: 'Normalização técnica europeia das interfaces HI1, HI2 e HI3.',
    },
    {
      title: 'ETSI TS 102 232 (Parts 1–7) — Handover Interface and Service-Specific Details for IP Delivery',
      source: 'ETSI',
      category: 'norma',
      detail: 'Entrega segura baseada em IP de IRI e CC com integridade e timestamps.',
    },
    {
      title: '3GPP TS 33.107 & TS 33.127 — Lawful Interception Architecture and Functions',
      source: '3GPP',
      category: 'norma',
      detail: 'Arquitetura LI aplicável a redes móveis 3G, 4G e 5G.',
    },
    {
      title: 'RFC 6598 & RFC 6888 — Shared Address Space & Common Requirements for CGN',
      source: 'IETF',
      category: 'norma',
      detail: 'Define o intervalo 100.64.0.0/10 e requisitos operacionais de CGNAT.',
    },
  ],
};
