export type EnglishLevel = 'Base' | 'Intermédio' | 'Avançado';

export interface EnglishVocabItem {
  en: string;
  pt: string;
  definitionEn: string;
}

export interface EnglishComprehensionQ {
  id: string;
  questionEn: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationPt: string;
}

export interface EnglishUnit {
  id: string;
  domain: string;
  areaNumber: number;
  level: EnglishLevel;
  title: string;
  vocabulary: EnglishVocabItem[];
  expressions: { en: string; pt: string }[];
  technicalTextEn: string;
  translationChallenge: {
    sourceEn: string;
    referencePt: string;
  };
  comprehension: EnglishComprehensionQ[];
}

export interface InstitutionalNewsSource {
  id: string;
  name: string;
  category: string;
  url: string;
  description: string;
  relatedAreas: number[];
}

/**
 * 11 unidades de Inglês Técnico alinhadas às funções de Especialista de Polícia Científica.
 * NOTA: Os níveis progressivos (Base / Intermédio / Avançado) são apenas pedagógicos
 * e não equivalem a certificações oficiais (ex.: CEFR).
 */
export const TECHNICAL_ENGLISH_UNITS: EnglishUnit[] = [
  {
    id: 'eng-os',
    domain: 'Sistemas operativos',
    areaNumber: 1,
    level: 'Base',
    title: 'Kernel, Processes and Virtual Memory',
    vocabulary: [
      { en: 'page fault', pt: 'falha de página', definitionEn: 'An exception raised when a program accesses a virtual memory page not currently mapped in physical RAM.' },
      { en: 'privilege escalation', pt: 'escalação de privilégios', definitionEn: 'Gaining higher access permissions than originally authorized for a user or process.' },
      { en: 'system call (syscall)', pt: 'chamada de sistema', definitionEn: 'The controlled interface through which a user-space process requests a service from the kernel.' },
    ],
    expressions: [
      { en: 'run with elevated privileges', pt: 'executar com privilégios elevados' },
      { en: 'kernel panic / crash dump', pt: 'falha crítica do kernel / despejo de memória' },
    ],
    technicalTextEn:
      'Modern operating systems isolate user-space processes from kernel space to prevent accidental corruption and limit the blast radius of compromised applications. Whenever a process requests access to hardware or protected files, it invokes a system call. If a referenced virtual memory page is absent from physical memory, the memory management unit triggers a page fault so the kernel can load the required page from backing storage.',
    translationChallenge: {
      sourceEn: 'Isolating user-space processes reduces the blast radius of compromised applications.',
      referencePt: 'Isolar processos em espaço de utilizador reduz o raio de impacto de aplicações comprometidas.',
    },
    comprehension: [
      {
        id: 'eng-os-q1',
        questionEn: 'Why do operating systems separate user space from kernel space?',
        options: [
          'To increase CPU clock speed directly',
          'To isolate processes and limit the impact of crashes or compromises',
          'To eliminate the need for system calls',
          'To store user passwords in plain text',
        ],
        correctIndex: 1,
        explanationPt: 'O texto indica que o isolamento evita corrupção acidental e limita o raio de impacto de aplicações comprometidas.',
      },
    ],
  },
  {
    id: 'eng-net',
    domain: 'Redes informáticas',
    areaNumber: 2,
    level: 'Base',
    title: 'Packet Inspection and Transport Protocols',
    vocabulary: [
      { en: 'three-way handshake', pt: 'estabelecimento de ligação em três vias', definitionEn: 'The SYN, SYN-ACK, ACK sequence used to initiate a TCP connection.' },
      { en: 'packet capture (PCAP)', pt: 'captura de pacotes', definitionEn: 'A recorded file of raw network frames used for troubleshooting and forensic analysis.' },
      { en: 'subnet mask', pt: 'máscara de sub-rede', definitionEn: 'A bitmask separating the network prefix from the host identifier in an IP address.' },
    ],
    expressions: [
      { en: 'lateral movement', pt: 'movimentação lateral' },
      { en: 'drop malformed packets', pt: 'descartar pacotes malformados' },
    ],
    technicalTextEn:
      'Unlike UDP, TCP provides reliable, ordered byte-stream delivery through sequence numbers, acknowledgments, and retransmissions. During network triage, analysts inspect packet captures to reconstruct session flows, verify DNS resolutions, and detect anomalous outbound connections.',
    translationChallenge: {
      sourceEn: 'TCP provides reliable, ordered delivery through sequence numbers and acknowledgments.',
      referencePt: 'O TCP garante entrega fiável e ordenada através de números de sequência e confirmações.',
    },
    comprehension: [
      {
        id: 'eng-net-q1',
        questionEn: 'What distinguishes TCP from UDP according to the text?',
        options: [
          'TCP encrypts traffic by default',
          'TCP guarantees reliable and ordered delivery',
          'UDP requires a three-way handshake',
          'UDP is only used on IPv6 networks',
        ],
        correctIndex: 1,
        explanationPt: 'O TCP assegura entrega fiável e ordenada com números de sequência, confirmações e retransmissões.',
      },
    ],
  },
  {
    id: 'eng-cyber',
    domain: 'Cibersegurança',
    areaNumber: 3,
    level: 'Intermédio',
    title: 'Incident Response and Least Privilege',
    vocabulary: [
      { en: 'containment', pt: 'contenção', definitionEn: 'Actions taken to limit the spread and impact of an active security incident.' },
      { en: 'indicator of compromise (IoC)', pt: 'indicador de compromisso', definitionEn: 'An observable artifact such as a hash, IP, or domain suggesting an intrusion.' },
      { en: 'dwell time', pt: 'tempo de permanência', definitionEn: 'The elapsed time between initial intrusion and detection.' },
    ],
    expressions: [
      { en: 'preserve volatile evidence before remediation', pt: 'preservar prova volátil antes da remediação' },
      { en: 'enforce least privilege', pt: 'aplicar o princípio do menor privilégio' },
    ],
    technicalTextEn:
      'Effective incident response balances rapid containment with forensic preservation. Destroying or rebooting a compromised host prematurely can erase volatile memory artifacts needed to determine root cause and scope. Organizations should correlate indicators of compromise across endpoint logs and network telemetry before declaring full recovery.',
    translationChallenge: {
      sourceEn: 'Rebooting a compromised host prematurely can erase volatile memory artifacts.',
      referencePt: 'Reiniciar prematuramente um anfitrião comprometido pode apagar artefactos voláteis em memória.',
    },
    comprehension: [
      {
        id: 'eng-cyber-q1',
        questionEn: 'Why should analysts avoid rebooting a compromised host prematurely?',
        options: [
          'It resets BIOS passwords',
          'It can erase volatile memory artifacts crucial for root-cause analysis',
          'It automatically deletes hard-drive partitions',
          'It disables network firewalls permanently',
        ],
        correctIndex: 1,
        explanationPt: 'Reiniciar prematuramente pode eliminar prova volátil em RAM necessária para determinar causa raiz e âmbito.',
      },
    ],
  },
  {
    id: 'eng-telco',
    domain: 'Telecomunicações',
    areaNumber: 4,
    level: 'Intermédio',
    title: 'Cellular Identifiers and Call Detail Records',
    vocabulary: [
      { en: 'Call Detail Record (CDR)', pt: 'registo detalhado de comunicações', definitionEn: 'Metadata logged by a telecom operator documenting call time, duration, participants, and cell sector.' },
      { en: 'IMEI', pt: 'identificador internacional de equipamento móvel', definitionEn: 'A unique number assigned to identify a mobile device hardware unit.' },
      { en: 'handover', pt: 'transferência de célula', definitionEn: 'Transferring an ongoing call or data session from one cell tower sector to another.' },
    ],
    expressions: [
      { en: 'cell site sector', pt: 'setor de estação base (antena)' },
      { en: 'subscriber identity', pt: 'identidade do subscritor' },
    ],
    technicalTextEn:
      'Call Detail Records do not store the audio content of voice calls; instead, they capture metadata such as originating and terminating numbers, timestamps, duration, and the serving cell sector. Analysts must consider network load balancing and terrain, as a device may connect to a sector that is not the geographically closest tower.',
    translationChallenge: {
      sourceEn: 'A device may connect to a sector that is not the geographically closest tower.',
      referencePt: 'Um dispositivo pode ligar-se a um setor que não é a antena geograficamente mais próxima.',
    },
    comprehension: [
      {
        id: 'eng-telco-q1',
        questionEn: 'What information is excluded from standard Call Detail Records?',
        options: [
          'Timestamps and duration',
          'Originating and terminating numbers',
          'The audio content of voice calls',
          'The serving cell sector identifier',
        ],
        correctIndex: 2,
        explanationPt: 'Os CDR registam metadados de comunicação, não o conteúdo áudio das chamadas.',
      },
    ],
  },
  {
    id: 'eng-dev',
    domain: 'Desenvolvimento de software',
    areaNumber: 5,
    level: 'Base',
    title: 'Secure Coding and Parameterized Queries',
    vocabulary: [
      { en: 'input validation', pt: 'validação de entrada', definitionEn: 'Checking external data against expected type, length, format, and range before processing.' },
      { en: 'dependency', pt: 'dependência', definitionEn: 'An external library or package integrated into a software project.' },
      { en: 'unit test', pt: 'teste unitário', definitionEn: 'An automated test verifying the behavior of an isolated function or module.' },
    ],
    expressions: [
      { en: 'sanitize untrusted input', pt: 'sanitizar entrada não confiável' },
      { en: 'fail securely', pt: 'falhar de forma segura' },
    ],
    technicalTextEn:
      'Concatenating untrusted user input directly into SQL statements exposes applications to SQL injection vulnerabilities. Parameterized queries enforce a strict separation between executable command structure and supplied data values, ensuring malicious strings cannot alter query logic.',
    translationChallenge: {
      sourceEn: 'Parameterized queries enforce a strict separation between command structure and data values.',
      referencePt: 'As consultas parametrizadas impõem uma separação estrita entre a estrutura do comando e os valores de dados.',
    },
    comprehension: [
      {
        id: 'eng-dev-q1',
        questionEn: 'How do parameterized queries mitigate SQL injection?',
        options: [
          'By compressing SQL traffic',
          'By separating query structure from user-supplied data values',
          'By hiding the input box in CSS',
          'By encrypting database backups',
        ],
        correctIndex: 1,
        explanationPt: 'Separam estritamente a estrutura executável SQL dos dados fornecidos pelo utilizador.',
      },
    ],
  },
  {
    id: 'eng-db',
    domain: 'Bases de dados',
    areaNumber: 6,
    level: 'Intermédio',
    title: 'Transactions, ACID and Audit Logging',
    vocabulary: [
      { en: 'atomicity', pt: 'atomicidade', definitionEn: 'All-or-nothing execution guarantee for database transactions.' },
      { en: 'write-ahead logging (WAL)', pt: 'registo prévio de escrita', definitionEn: 'Recording changes in a durable log before applying them to main data files.' },
      { en: 'foreign key', pt: 'chave estrangeira', definitionEn: 'A constraint referencing the primary key of another table to preserve referential integrity.' },
    ],
    expressions: [
      { en: 'roll back a transaction', pt: 'reverter (anular) uma transação' },
      { en: 'referential integrity', pt: 'integridade referencial' },
    ],
    technicalTextEn:
      'Relational databases rely on Write-Ahead Logging to maintain durability and crash recovery. Before modifying data pages on disk, the engine appends change records to a sequential log file. If power fails mid-transaction, recovery replays committed entries and rolls back incomplete transactions.',
    translationChallenge: {
      sourceEn: 'Recovery replays committed entries and rolls back incomplete transactions.',
      referencePt: 'A recuperação reaplica entradas confirmadas e reverte transações incompletas.',
    },
    comprehension: [
      {
        id: 'eng-db-q1',
        questionEn: 'What is the main purpose of Write-Ahead Logging?',
        options: [
          'To replace SQL indexes',
          'To ensure durability and reliable crash recovery',
          'To remove primary keys automatically',
          'To export CSV reports',
        ],
        correctIndex: 1,
        explanationPt: 'O WAL assegura durabilidade e recuperação consistente após falhas.',
      },
    ],
  },
  {
    id: 'eng-data',
    domain: 'Inteligência de dados',
    areaNumber: 7,
    level: 'Avançado',
    title: 'Data Pipelines, Drift and Bias',
    vocabulary: [
      { en: 'false positive', pt: 'falso positivo', definitionEn: 'An incorrect alert or classification where a negative case is flagged as positive.' },
      { en: 'precision vs. recall', pt: 'precisão vs. sensibilidade', definitionEn: 'Metrics measuring exactness of positive predictions versus coverage of actual positives.' },
      { en: 'data lineage', pt: 'linhagem de dados', definitionEn: 'End-to-end record tracking data origin, transformations, and destinations.' },
    ],
    expressions: [
      { en: 'confirmation bias', pt: 'viés de confirmação' },
      { en: 'explainable output', pt: 'resultado explicável' },
    ],
    technicalTextEn:
      'Automated anomaly-detection models can assist investigative triage, yet statistical alerts must never be treated as standalone proof. Analysts should verify data lineage, assess class imbalance, and inspect false-positive rates before drawing operational conclusions from model outputs.',
    translationChallenge: {
      sourceEn: 'Statistical alerts must never be treated as standalone proof.',
      referencePt: 'Os alertas estatísticos nunca devem ser tratados como prova isolada.',
    },
    comprehension: [
      {
        id: 'eng-data-q1',
        questionEn: 'Why is data lineage important when using analytical models?',
        options: [
          'It allows analysts to trace where data came from and how it was transformed',
          'It increases GPU memory capacity',
          'It guarantees zero false positives',
          'It replaces legal authorization',
        ],
        correctIndex: 0,
        explanationPt: 'A linhagem rastreia origem e transformações dos dados para auditabilidade.',
      },
    ],
  },
  {
    id: 'eng-elec',
    domain: 'Eletrónica',
    areaNumber: 8,
    level: 'Base',
    title: 'Embedded Storage and Serial Interfaces',
    vocabulary: [
      { en: 'write blocker', pt: 'bloqueador de escrita', definitionEn: 'Hardware or software device preventing modifications to source storage media during acquisition.' },
      { en: 'firmware', pt: 'firmware', definitionEn: 'Low-level software stored in non-volatile memory controlling hardware operation.' },
      { en: 'UART / JTAG', pt: 'interfaces série / depuração', definitionEn: 'Hardware communication and debug interfaces commonly found on embedded circuit boards.' },
    ],
    expressions: [
      { en: 'non-volatile memory', pt: 'memória não volátil' },
      { en: 'bit-stream image', pt: 'imagem bit-a-bit' },
    ],
    technicalTextEn:
      'During physical examination of embedded electronics, technicians document board markings, isolate radio signals when appropriate, and verify whether standard interfaces or chip-off techniques are required to extract non-volatile memory safely without damaging the original component.',
    translationChallenge: {
      sourceEn: 'Technicians isolate radio signals when appropriate to prevent remote wiping.',
      referencePt: 'Os técnicos isolam sinais de rádio quando adequado para evitar apagamento remoto.',
    },
    comprehension: [
      {
        id: 'eng-elec-q1',
        questionEn: 'What does a hardware write blocker prevent during acquisition?',
        options: [
          'Reading file hashes',
          'Unintended write modifications to the source media',
          'Powering the acquisition workstation',
          'Exporting logs to CSV',
        ],
        correctIndex: 1,
        explanationPt: 'O bloqueador impede alterações de escrita no suporte original.',
      },
    ],
  },
  {
    id: 'eng-media',
    domain: 'Multimédia',
    areaNumber: 9,
    level: 'Intermédio',
    title: 'Codecs, Containers and Frame Integrity',
    vocabulary: [
      { en: 'container format', pt: 'formato contentor', definitionEn: 'A wrapper file (e.g., MP4, MKV) bundling video, audio, subtitle, and metadata streams.' },
      { en: 'lossy compression', pt: 'compressão com perdas', definitionEn: 'Encoding method discarding information irreversibly to reduce file size.' },
      { en: 'timestamp drift', pt: 'desvio temporal', definitionEn: 'Gradual mismatch between recorded device time and authoritative reference time (UTC).' },
    ],
    expressions: [
      { en: 're-encoding artifacts', pt: 'artefactos de recodificação' },
      { en: 'working copy', pt: 'cópia de trabalho' },
    ],
    technicalTextEn:
      'When assessing surveillance video, experts distinguish between the container format and the underlying video codec. Re-encoding clips into lossy formats can discard fine visual detail and introduce compression artifacts that complicate authentication or enhancement.',
    translationChallenge: {
      sourceEn: 'Experts distinguish between the container format and the underlying video codec.',
      referencePt: 'Os peritos distinguem entre o formato contentor e o codec de vídeo subjacente.',
    },
    comprehension: [
      {
        id: 'eng-media-q1',
        questionEn: 'What risk arises from re-encoding surveillance video into a lossy format?',
        options: [
          'It automatically corrects UTC clock drift',
          'It can discard detail and introduce compression artifacts',
          'It verifies the camera owner',
          'It converts audio into GPS data',
        ],
        correctIndex: 1,
        explanationPt: 'A recodificação com perdas elimina detalhe visual e gera artefactos.',
      },
    ],
  },
  {
    id: 'eng-geo',
    domain: 'Geolocalização',
    areaNumber: 9,
    level: 'Intermédio',
    title: 'GNSS Accuracy and EXIF Metadata',
    vocabulary: [
      { en: 'multipath interference', pt: 'interferência por múltiplos percursos', definitionEn: 'Signal reflection off buildings or terrain causing positioning error in GNSS receivers.' },
      { en: 'datum (e.g., WGS 84)', pt: 'datum geodésico', definitionEn: 'Mathematical reference model used to align geographic coordinates with the Earth.' },
      { en: 'geofencing', pt: 'cerca geográfica', definitionEn: 'Defining a virtual perimeter around a real-world geographic area.' },
    ],
    expressions: [
      { en: 'confidence radius', pt: 'raio de confiança / margem de erro' },
      { en: 'cross-reference independent sources', pt: 'cruzar fontes independentes' },
    ],
    technicalTextEn:
      'Raw GPS coordinates embedded in image metadata provide useful investigative leads, yet analysts must always evaluate the coordinate reference system (datum), potential multipath errors in urban canyons, and the possibility that metadata fields were stripped or edited.',
    translationChallenge: {
      sourceEn: 'Analysts must evaluate potential multipath errors in urban canyons.',
      referencePt: 'Os analistas devem avaliar potenciais erros de múltiplos percursos em zonas urbanas densas.',
    },
    comprehension: [
      {
        id: 'eng-geo-q1',
        questionEn: 'Why should EXIF GPS coordinates be corroborated?',
        options: [
          'Because JPEG files cannot store numbers',
          'Because metadata can be stripped, altered, or affected by positioning errors',
          'Because UTC time changes longitude',
          'Because WGS 84 only works indoors',
        ],
        correctIndex: 1,
        explanationPt: 'Metadados podem ser alterados/removidos e sofrem imprecisões de sinal.',
      },
    ],
  },
  {
    id: 'eng-forensics',
    domain: 'Computação forense',
    areaNumber: 10,
    level: 'Avançado',
    title: 'Chain of Custody and Cryptographic Integrity',
    vocabulary: [
      { en: 'chain of custody', pt: 'cadeia de custódia', definitionEn: 'Chronological documentation tracking seizure, custody, transfer, analysis, and disposition of evidence.' },
      { en: 'cryptographic hash', pt: 'resumo criptográfico (hash)', definitionEn: 'Fixed-length digest uniquely representing digital data to verify bit-level integrity.' },
      { en: 'reproducibility', pt: 'reprodutibilidade', definitionEn: 'Ability of another qualified examiner to obtain the same result following the documented method.' },
    ],
    expressions: [
      { en: 'bit-for-bit forensic image', pt: 'imagem forense bit-a-bit' },
      { en: 'document every transfer', pt: 'documentar todas as transferências' },
    ],
    technicalTextEn:
      'A defensible digital forensic workflow depends on strict chain of custody, validated write blocking, and verifiable cryptographic hashes such as SHA-256 computed immediately after acquisition. Every subsequent examination must be conducted on a verified working copy while preserving the master image intact.',
    translationChallenge: {
      sourceEn: 'Every subsequent examination must be conducted on a verified working copy.',
      referencePt: 'Todas as análises subsequentes devem ser realizadas numa cópia de trabalho verificada.',
    },
    comprehension: [
      {
        id: 'eng-forensics-q1',
        questionEn: 'Which media should be used during ongoing forensic examination?',
        options: [
          'The original seized drive in write mode',
          'A verified working copy preserving the master image intact',
          'An unhashed cloud folder',
          'A reformatted USB flash drive',
        ],
        correctIndex: 1,
        explanationPt: 'O exame decorre sempre sobre cópia de trabalho verificada mantendo a imagem mestre intacta.',
      },
    ],
  },
];

/**
 * Diretório de fontes institucionais públicas e técnicas para acompanhamento
 * de Atualidade Científica, Cultural, Social e Económica (sem artigos inventados).
 */
export const INSTITUTIONAL_NEWS_SOURCES: InstitutionalNewsSource[] = [
  {
    id: 'src-enisa',
    name: 'ENISA — European Union Agency for Cybersecurity',
    category: 'Cibersegurança & Ameaças',
    url: 'https://www.enisa.europa.eu',
    description: 'Relatórios anuais de ameaças (Threat Landscape), recomendações europeias e boas práticas de resiliência.',
    relatedAreas: [2, 3, 10],
  },
  {
    id: 'src-cncs',
    name: 'CNCS — Centro Nacional de Cibersegurança (Portugal)',
    category: 'Cibersegurança Nacional',
    url: 'https://www.cncs.gov.pt',
    description: 'Alertas, relatórios de riscos e conflitos no ciberespaço e referenciais nacionais.',
    relatedAreas: [3, 5, 10],
  },
  {
    id: 'src-nist',
    name: 'NIST — National Institute of Standards and Technology',
    category: 'Normas & IA',
    url: 'https://www.nist.gov',
    description: 'Publicações SP 800, referenciais de criptografia pós-quântica, gestão de risco em IA e resposta a incidentes.',
    relatedAreas: [1, 3, 7, 10],
  },
  {
    id: 'src-cisa',
    name: 'CISA — Cybersecurity and Infrastructure Security Agency',
    category: 'Incidentes & Vulnerabilidades',
    url: 'https://www.cisa.gov',
    description: 'Avisos técnicos de vulnerabilidades ativamente exploradas e guias de hardening.',
    relatedAreas: [1, 2, 3],
  },
  {
    id: 'src-europol',
    name: 'Europol — European Cybercrime Centre (EC3)',
    category: 'Criminalidade Digital',
    url: 'https://www.europol.europa.eu/about-europol/european-cybercrime-centre-ec3',
    description: 'Relatório IOCTA e tendências europeias de cibercrime e cooperação policial.',
    relatedAreas: [3, 7, 9, 10],
  },
  {
    id: 'src-ietf',
    name: 'IETF — Internet Engineering Task Force (RFCs)',
    category: 'Protocolos & Redes',
    url: 'https://www.ietf.org',
    description: 'Especificações oficiais de protocolos da Internet (TLS 1.3, QUIC, HTTP/3, DNSSEC, TCP/IP).',
    relatedAreas: [2, 4, 5],
  },
  {
    id: 'src-etsi',
    name: 'ETSI — European Telecommunications Standards Institute',
    category: 'Telecomunicações & Forense',
    url: 'https://www.etsi.org',
    description: 'Normas europeias de telecomunicações, 5G e preservação/interceção legal.',
    relatedAreas: [4, 9, 10],
  },
  {
    id: 'src-owasp',
    name: 'OWASP Foundation',
    category: 'Segurança de Software',
    url: 'https://owasp.org',
    description: 'OWASP Top 10, ASVS e documentação de referência em segurança aplicacional.',
    relatedAreas: [3, 5, 6],
  },
  {
    id: 'src-cert-eu',
    name: 'CERT-EU — Cybersecurity Service for the Union Institutions',
    category: 'Alertas & Ameaças Europeias',
    url: 'https://cert.europa.eu',
    description: 'Avisos técnicos, análises de campanhas APT e recomendações operacionais para instituições europeias.',
    relatedAreas: [2, 3, 10],
  },
  {
    id: 'src-fbi-ic3',
    name: 'FBI IC3 — Internet Crime Complaint Center',
    category: 'Investigação & Alertas FLASH',
    url: 'https://www.ic3.gov',
    description: 'Alertas FLASH e comunicados técnicos sobre cibercrime, ransomware e ameaças automatizadas por IA.',
    relatedAreas: [3, 7, 9, 10],
  },
];

export function isValidHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
