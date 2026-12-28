export interface ArtexIncidentRecord {
  id: string;
  target: string;
  region: string;
  sector:
    | 'Saúde'
    | 'Financeiro'
    | 'Governo & Defesa'
    | 'Cadeia de Fornecimento'
    | 'Retalho & Energia'
    | 'Telecom & Tech'
    | 'Infraestrutura Ofensiva';
  date: string;
  actor: string;
  howExecuted: string;
  dataAccessed: string;
  scaleMetric: string;
  mitre: string[];
  status: 'Confirmado em Aviso Oficial' | 'Reportado por Threat Intel' | 'Investigação em Curso';
  sourceName: string;
  sourceUrl: string;
}

export interface ArtexDataCategory {
  category: string;
  examples: string;
  primaryVector: string;
  riskImpact: string;
}

export interface ArtexCveEntry {
  id: string;
  affected: string;
  severity: string;
  type: string;
  impact: string;
  mitigation: string;
}

export interface ArtexForkEntry {
  name: string;
  type: 'Fork Auditado' | 'Comercial' | 'Variante / AOF' | 'Clandestino / Sem Guardrails';
  notes: string;
}

export interface ArtexSourceFeed {
  id: string;
  name: string;
  type: 'Governamental / CERT' | 'Threat Intelligence' | 'Notícias Técnicas' | 'Vulnerabilidades / Código';
  url: string;
  focus: string;
}

export const ARTEX_BASELINE_UPDATED = '2026-12-28';

export const ARTEX_KEY_METRICS = [
  {
    label: 'Tempo de compromisso',
    value: '< 3 h',
    detail: 'Do reconhecimento inicial ao acesso privilegiado cloud (FBI IC3 / Microsoft).',
  },
  {
    label: 'Consolas expostas',
    value: '1.600+',
    detail: 'Instâncias de gestão ARTEX expostas publicamente na Internet (nov/2026).',
  },
  {
    label: 'Tenants M365 alvo',
    value: '2.250+',
    detail: 'Tentativas automatizadas via abuso de ConnectWise Cloud Backup (Storm-0940).',
  },
  {
    label: 'Ritmo de spraying',
    value: '~2.900/min',
    detail: 'Pico observado de password spraying automatizado por agentes ARTEX.',
  },
];

export const ARTEX_GLOBAL_INCIDENTS: ArtexIncidentRecord[] = [
  {
    id: 'inc-orlando-health',
    target: 'Orlando Health (Rede Hospitalar)',
    region: 'EUA (Florida)',
    sector: 'Saúde',
    date: 'Dez 2026',
    actor: 'Atores não atribuídos (agentes ARTEX)',
    howExecuted:
      'Ataque acelerado por IA utilizando agentes ARTEX contra sistemas hospitalares, provocando indisponibilidade operacional e obrigando equipas clínicas a recorrer temporariamente a registos em papel.',
    dataAccessed:
      'Interrupção severa de sistemas de TI clínicos; extensão exata de eventual acesso/exfiltração de dados de doentes sob avaliação e contenção pública.',
    scaleMetric: 'Disrupção hospitalar major',
    mitre: ['T1588.002', 'T1078', 'T1486'],
    status: 'Investigação em Curso',
    sourceName: 'BleepingComputer / SecurityAffairs',
    sourceUrl: 'https://www.bleepingcomputer.com',
  },
  {
    id: 'inc-nhg-health',
    target: 'NHG Health',
    region: 'Singapura',
    sector: 'Saúde',
    date: 'Dez 2026',
    actor: 'Ameaça com suspeita de ferramentas IA',
    howExecuted:
      'Intrusão em grande escala reportada num período marcado por alertas de abuso automatizado de ferramentas de IA e exposição de acessos privilegiados.',
    dataAccessed: 'Exposição reportada de dados pessoais relativos a aproximadamente 1,1 milhões de indivíduos.',
    scaleMetric: '~1,1 milhões de registos',
    mitre: ['T1588.002', 'T1078', 'T1530'],
    status: 'Reportado por Threat Intel',
    sourceName: 'BleepingComputer',
    sourceUrl: 'https://www.bleepingcomputer.com',
  },
  {
    id: 'inc-connectwise-storm0940',
    target: 'ConnectWise Cloud Backup → Tenants Microsoft 365',
    region: 'Global',
    sector: 'Cadeia de Fornecimento',
    date: 'Out–Dez 2026',
    actor: 'Storm-0940 (China-nexus)',
    howExecuted:
      'Exploração de cadeia de fornecimento em identidades de backup cloud para disparar autenticações automatizadas em massa, password spraying (~2.900/min) e reconhecimento via Microsoft Graph API contra tenants a jusante.',
    dataAccessed:
      'Metadados de diretório Microsoft 365/Entra ID, consentimentos OAuth, tokens de aplicações/service principals e potenciais dados de backup em tenants alvo.',
    scaleMetric: '2.250+ tenants M365 alvo',
    mitre: ['T1195', 'T1110.003', 'T1550.001', 'T1078'],
    status: 'Confirmado em Aviso Oficial',
    sourceName: 'Microsoft Threat Intelligence / FBI IC3',
    sourceUrl: 'https://www.ic3.gov',
  },
  {
    id: 'inc-vapor-panda',
    target: 'Governo, Defesa, Semicondutores e Telecomunicações',
    region: 'Global (~60 países)',
    sector: 'Governo & Defesa',
    date: 'Out 2026',
    actor: 'VAPOR PANDA (China-nexus)',
    howExecuted:
      'Campanha paralela dirigida por ARTEX + DeepSeek numa janela de apenas 11 dias. Os agentes identificaram ativamente anfitriões sem sensor EDR (CrowdStrike Falcon), executaram spraying paralelo e instalaram o backdoor BLOODALCHEMY.',
    dataAccessed:
      'Credenciais administrativas, acesso persistente a redes estratégicas governamentais/defesa e dados internos de telecomunicações e semicondutores.',
    scaleMetric: '~200–290 organizações em 11 dias',
    mitre: ['T1588.002', 'T1562.001', 'T1078', 'T1090'],
    status: 'Confirmado em Aviso Oficial',
    sourceName: 'CrowdStrike Threat Intelligence',
    sourceUrl: 'https://www.crowdstrike.com',
  },
  {
    id: 'inc-korea-finance',
    target: 'Instituições Financeiras Sul-Coreanas',
    region: 'Coreia do Sul',
    sector: 'Financeiro',
    date: 'Set–Out 2026',
    actor: 'Cibercrime financeiramente motivado',
    howExecuted:
      'Agentes ARTEX atacaram serviços públicos de consulta de empréstimos e sistemas móveis de apoio a colaboradores, encadeando falhas web e recolha automatizada de dados.',
    dataAccessed:
      'Dados pessoais (PII), informações de crédito e pedidos de empréstimo de ~67.000 indivíduos (estimativas regionais apontam >100.000 registos somando múltiplas entidades).',
    scaleMetric: '~67.000+ pessoas (~100k+ registos)',
    mitre: ['T1190', 'T1588.002', 'T1041'],
    status: 'Confirmado em Aviso Oficial',
    sourceName: 'FBI IC3 / Akamai / CrowdStrike',
    sourceUrl: 'https://www.ic3.gov',
  },
  {
    id: 'inc-retail-supply',
    target: 'Woolworths, Sainsbury’s e Orlen',
    region: 'Austrália / Reino Unido / Polónia',
    sector: 'Retalho & Energia',
    date: 'Dez 2026',
    actor: 'Campanhas de retalho / cadeia de fornecimento',
    howExecuted:
      'Disrupções e incidentes de exposição reportados no contexto da vaga global de ataques acelerados por frameworks agênticos e abuso de integrações externas.',
    dataAccessed: 'Dados operacionais e exposição associada a fornecedores/serviços de suporte (detalhes variáveis consoante a entidade).',
    scaleMetric: '3 grandes grupos globais',
    mitre: ['T1195', 'T1588.002'],
    status: 'Reportado por Threat Intel',
    sourceName: 'The Next Web',
    sourceUrl: 'https://thenextweb.com',
  },
  {
    id: 'inc-gov-recon',
    target: 'US Dept. of State & UK Dept. for Work and Pensions (DWP)',
    region: 'EUA / Reino Unido',
    sector: 'Governo & Defesa',
    date: 'Dez 2026',
    actor: 'Múltiplos atores (incluindo APTs)',
    howExecuted:
      'Reconhecimento automatizado em larga escala, enumeração de portais expostos e tentativas de recolha de credenciais com apoio de ferramentas agênticas.',
    dataAccessed: 'Foco em credenciais, mapeamento de superfície externa e tokens de acesso a serviços governamentais.',
    scaleMetric: 'Alvos governamentais críticos',
    mitre: ['T1595', 'T1110.003', 'T1588.002'],
    status: 'Reportado por Threat Intel',
    sourceName: 'The Next Web / The Guardian',
    sourceUrl: 'https://www.theguardian.com',
  },
  {
    id: 'inc-storm-3358',
    target: 'Instituições Financeiras (Sudeste Asiático / Global)',
    region: 'Sudeste Asiático / Global',
    sector: 'Financeiro',
    date: 'Out–Dez 2026',
    actor: 'Storm-3358',
    howExecuted:
      'Agentes ARTEX encadearam falhas SSRF e uploads anónimos de ficheiros para ganhar execução inicial, implantando RATs como WISP e AdaptixC2 para persistência e movimentação lateral.',
    dataAccessed: 'Dumps de bases de dados, PII de clientes, credenciais de acesso e segredos de API.',
    scaleMetric: 'Campanha regional multi-banco',
    mitre: ['T1190', 'T1505.003', 'T1071', 'T1005'],
    status: 'Confirmado em Aviso Oficial',
    sourceName: 'Microsoft Threat Intelligence',
    sourceUrl: 'https://www.microsoft.com/en-us/security/blog',
  },
  {
    id: 'inc-nemesiis',
    target: 'Servidores ASP.NET / Microsoft IIS (CVE-2026-142748)',
    region: 'Global',
    sector: 'Telecom & Tech',
    date: 'Nov–Dez 2026',
    actor: 'Atores estatais e afiliados oportunistas',
    howExecuted:
      'Exploração automatizada à velocidade de máquina da falha RCE pré-autenticação CVE-2026-142748 (NemesIIS) horas após PoCs públicos, instalando o agente remoto v8agent / FleetAgent V8.',
    dataAccessed: 'Execução remota de código em servidores web, roubo de web.config/segredos de ligação a BDs e pivotagem interna.',
    scaleMetric: 'Exploração global em horas',
    mitre: ['T1190', 'T1210', 'T1059'],
    status: 'Reportado por Threat Intel',
    sourceName: 'Palo Alto / Huntress / Tenable',
    sourceUrl: 'https://www.huntress.com',
  },
  {
    id: 'inc-exposed-consoles',
    target: 'Consolas de Gestão ARTEX Expostas',
    region: 'Global',
    sector: 'Infraestrutura Ofensiva',
    date: 'Nov 2026',
    actor: 'Operadores não endurecidos / terceiros',
    howExecuted:
      'Varredura global identificou mais de 1.600 consolas ARTEX acessíveis diretamente na Internet pública, muitas com versões vulneráveis a bypass de auth e SSRF (CVE-2026-140422, CVE-2026-145659).',
    dataAccessed: 'Exposição de logs de campanhas, alvos configurados, credenciais PostgreSQL e chaves de API LLM.',
    scaleMetric: '1.600+ instâncias expostas',
    mitre: ['T1583', 'T1588.002'],
    status: 'Confirmado em Aviso Oficial',
    sourceName: 'FBI IC3 FLASH-20261113-001',
    sourceUrl: 'https://www.ic3.gov',
  },
];

export const ARTEX_DATA_ACCESSED_BREAKDOWN: ArtexDataCategory[] = [
  {
    category: 'Identidades, Credenciais & Tokens OAuth',
    examples: 'Passwords corporativas, chaves API LLM, tokens de sessão OAuth, service principals Entra ID, credenciais de backup cloud.',
    primaryVector: 'Password spraying (~2.900/min), abuso de integrações multi-tenant (ConnectWise) e leitura de segredos em repos/configs.',
    riskImpact: 'Escalamento rápido para Global Administrator em menos de 3 horas e movimentação lateral silenciosa.',
  },
  {
    category: 'Dados Pessoais (PII) & Registos de Crédito/Saúde',
    examples: 'Nomes, identificadores nacionais, pedidos de empréstimo, informação clínica e registos de clientes.',
    primaryVector: 'Exploração de portais web, APIs de consulta, uploads anónimos e dump automatizado de bases de dados.',
    riskImpact: 'Exfiltração massiva (ex.: ~67.000+ pessoas na Coreia do Sul; ~1,1M na NHG Health), fraude e extorsão.',
  },
  {
    category: 'Ambientes Não-Produção (Staging / Dev / UAT) — Tendência Dez 2026',
    examples: 'Cópias clonadas de BDs de produção, código-fonte interno, ficheiros .env e endpoints de teste sem WAF.',
    primaryVector: 'Relatórios Cloudflare REACT (dez/2026) revelam forte foco de agentes IA em subdomínios staging/UAT expostos.',
    riskImpact: 'Permite roubar dados reais contornando as defesas perimetrais rigorosas dos servidores de produção.',
  },
  {
    category: 'Metadados de Diretório & Topologia Interna',
    examples: 'Utilizadores, grupos privilegiados, inventário de máquinas SEM sensor EDR ativo (ex.: CrowdStrike Falcon).',
    primaryVector: 'Consultas autónomas via Microsoft Graph API e reconhecimento ativo pós-acesso.',
    riskImpact: 'Otimização automática da evasão e persistência (implantação de BLOODALCHEMY / v8agent em hosts não vigiados).',
  },
];

export const ARTEX_CVES_MATRIX: ArtexCveEntry[] = [
  {
    id: 'CVE-2026-140422',
    affected: 'BaaRai/ARTEX 0.4.0 – <0.5.0',
    severity: 'Crítica',
    type: 'Bypass de Autenticação',
    impact: 'Acesso remoto não autenticado ao endpoint /api/auth/init permitindo assumir conta admin.',
    mitigation: 'Atualizar para >= v0.7.2+ e bloquear exposição externa da consola (:8787).',
  },
  {
    id: 'CVE-2026-145659',
    affected: 'ARTEX 0.6.0 – <0.7.0',
    severity: 'CVSS 9.8',
    type: 'Bypass IP Pinning / SSRF',
    impact: 'Pedidos encaminhados por proxy contornam validações de destino aprovado e atingem redes internas/IMDS.',
    mitigation: 'Atualizar para >= v0.7.2 com egress never-list fail-closed.',
  },
  {
    id: 'CVE-2026-151911',
    affected: 'BaaRai/ARTEX <0.7.1',
    severity: 'Crítica',
    type: 'Indirect Prompt Injection → RCE',
    impact: 'Páginas web maliciosas lidas via WebFetch injetam instruções que executam comandos na shell do contentor.',
    mitigation: 'Atualizar para >= v0.7.2 e isolar workers com Podman rootless / seccomp.',
  },
  {
    id: 'CVE-2026-151927',
    affected: 'BaaRai/ARTEX <0.7.1',
    severity: 'CVSS 8.7',
    type: 'Escalamento root / Roubo JWT',
    impact: 'Agente partilha namespace PID e privilégios root, lendo /proc/<pid>/environ e /app/keys.',
    mitigation: 'Separar plano de controlo dos contentores efémeros artex-worker não-root.',
  },
  {
    id: 'CVE-2026-152984',
    affected: 'ARTEX-Ultra (até e71b3b3)',
    severity: 'Crítica',
    type: 'Indirect Prompt Injection → RCE',
    impact: 'Contorno da proteção Guard.postToolUse permitindo execução arbitrária de shell.',
    mitigation: 'Evitar forks não auditados; isolar rede e restringir ferramentas.',
  },
  {
    id: 'CVE-2026-138590 / 138591',
    affected: 'Instâncias ARTEX legadas',
    severity: 'Alta',
    type: 'Symlink & Info Disclosure',
    impact: 'Exposição de ficheiros locais no proxy de gravação e funcionalidade de upload de chat.',
    mitigation: 'Restringir acesso administrativo e migrar para linha auditada >= v0.7.3/v0.8.',
  },
  {
    id: 'CVE-2026-142748 (NemesIIS)',
    affected: 'Microsoft ASP.NET / IIS (alvo associado)',
    severity: 'Crítica',
    type: 'RCE Pré-Autenticação',
    impact: 'Explorado em paralelo por agentes automáticos para instalar v8agent / FleetAgent V8 em servidores web.',
    mitigation: 'Aplicar patch oficial Microsoft de emergência e auditar tráfego de saída IIS.',
  },
];

export const ARTEX_FORKS_ECOSYSTEM: ArtexForkEntry[] = [
  {
    name: 'BaaRai/ARTEX (AGPL-3.0)',
    type: 'Fork Auditado',
    notes: 'Linha comunitária ativa (v0.7.2 → v0.7.3/v0.7.4/v0.8) com sandboxing Podman rootless, Kubernetes, controlo de tokens e never-lists.',
  },
  {
    name: 'ARTEX Pro',
    type: 'Comercial',
    notes: 'Versões fechadas e comercializadas (e clones clandestinos vendidos em fóruns subterrâneos com o mesmo nome).',
  },
  {
    name: 'ARTEX-Ultra',
    type: 'Variante / AOF',
    notes: 'Fork expandido onde foi divulgada a falha CVE-2026-152984 (injeção indireta via Guard.postToolUse).',
  },
  {
    name: 'ScopeWeaver · AntiFox · Cairn',
    type: 'Variante / AOF',
    notes: 'Derivados/equivalentes comunitários nascidos após a remoção do repositório original em outubro de 2026.',
  },
  {
    name: 'CyberStrikeAI · HexStrike · PentAGI',
    type: 'Clandestino / Sem Guardrails',
    notes: 'Outros Agentic Offensive Frameworks (AOFs) acompanhados em conjunto por Google GTIG, AWS e CERT-EU.',
  },
];

export const ARTEX_CREDIBLE_SOURCES: ArtexSourceFeed[] = [
  {
    id: 'fbi-ic3',
    name: 'FBI IC3 (FLASH-20261113-001)',
    type: 'Governamental / CERT',
    url: 'https://www.ic3.gov',
    focus: 'Alertas FLASH, IOCs, escala global (1.600+ consolas), Coreia do Sul e ConnectWise.',
  },
  {
    id: 'cisa',
    name: 'CISA (BOD 26-04 & Regras Sigma)',
    type: 'Governamental / CERT',
    url: 'https://www.cisa.gov',
    focus: 'Mitigações de emergência, gestão de superfície externa e catálogo Sigma para AOFs.',
  },
  {
    id: 'cert-eu',
    name: 'CERT-EU',
    type: 'Governamental / CERT',
    url: 'https://cert.europa.eu',
    focus: 'Alertas europeus sobre campanhas APT e telecomunicações usando ARTEX.',
  },
  {
    id: 'cncs',
    name: 'CNCS Portugal',
    type: 'Governamental / CERT',
    url: 'https://www.cncs.gov.pt',
    focus: 'Referenciais e alertas nacionais de cibersegurança em Portugal.',
  },
  {
    id: 'msft',
    name: 'Microsoft Threat Intelligence',
    type: 'Threat Intelligence',
    url: 'https://www.microsoft.com/en-us/security/blog',
    focus: 'Rastreio de Storm-0940 (ConnectWise/M365), Storm-3358 (WISP/AdaptixC2) e defesa comportamental.',
  },
  {
    id: 'crowdstrike',
    name: 'CrowdStrike Blog',
    type: 'Threat Intelligence',
    url: 'https://www.crowdstrike.com/en-us/blog/',
    focus: 'Investigação VAPOR PANDA (200–290 organizações / 11 dias / BLOODALCHEMY).',
  },
  {
    id: 'google-gtig',
    name: 'Google Threat Intelligence Group (GTIG)',
    type: 'Threat Intelligence',
    url: 'https://cloud.google.com/security',
    focus: 'Análise do ecossistema Agentic Offensive Frameworks (ARTEX, ScopeWeaver, Cairn).',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Security / REACT',
    type: 'Threat Intelligence',
    url: 'https://blog.cloudflare.com',
    focus: 'Tendência dez/2026: agentes IA focados em ambientes staging/dev/UAT.',
  },
  {
    id: 'bleeping',
    name: 'BleepingComputer',
    type: 'Notícias Técnicas',
    url: 'https://www.bleepingcomputer.com',
    focus: 'Cobertura contínua de incidentes reais (Orlando Health, NHG Health, breaches).',
  },
  {
    id: 'akamai',
    name: 'Akamai Security Research',
    type: 'Threat Intelligence',
    url: 'https://www.akamai.com/blog/security',
    focus: 'Análise de ataques financeiros na Coreia do Sul e telemetria web/API.',
  },
  {
    id: 'nvd',
    name: 'NVD / NIST (Base CVE)',
    type: 'Vulnerabilidades / Código',
    url: 'https://nvd.nist.gov',
    focus: 'Registos oficiais CVSS e patches (CVE-2026-140422, 145659, 151911, 151927, 152984).',
  },
  {
    id: 'github-artex',
    name: 'GitHub — BaaRai/ARTEX (Releases)',
    type: 'Vulnerabilidades / Código',
    url: 'https://github.com/BaaRai/ARTEX',
    focus: 'Notas de segurança, releases v0.7.2–v0.8 e correções arquiteturais.',
  },
];

export const ARTEX_DEFENSE_CHECKLIST = [
  'Bloquear exposição à Internet de ambientes staging, dev, UAT e painéis de administração (Cloudflare REACT dez/2026).',
  'Ativar deteção comportamental para rajadas de alta velocidade, múltiplos User-Agents e password spraying (~2.900/min).',
  'Auditar diariamente consentimentos OAuth, alterações de service principals e atividade anómala em Microsoft Graph API.',
  'Aplicar patches imediatos em servidores expostos (especialmente IIS/ASP.NET — CVE-2026-142748) e regras Sigma da CISA.',
  'Vigiar anfitriões sem sensor EDR ativo (evitando o vetor de evasão observado na campanha VAPOR PANDA).',
  'Monitorizar tráfego egress de servidores internos para APIs LLM externas e endpoints C2 não autorizados.',
  'Preparar playbooks de resposta e preservação forense para incidentes à velocidade de máquina (< 3 horas).',
  'Aplicar MFA resistente a phishing (FIDO2/WebAuthn) e princípio do menor privilégio em todas as contas cloud.',
];
