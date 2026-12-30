export type KaliCategoryId =
  | 'info-gathering'
  | 'vulnerability'
  | 'web'
  | 'database'
  | 'passwords'
  | 'wireless'
  | 'reverse-engineering'
  | 'exploitation'
  | 'sniffing'
  | 'post-exploitation'
  | 'forensics'
  | 'reporting'
  | 'social-engineering'
  | 'system-utils';

export type KaliDifficulty = 'Iniciante' | 'Intermédio' | 'Avançado';

export interface KaliCategory {
  id: KaliCategoryId;
  number: string;
  title: string;
  officialName: string;
  metapackage: string;
  pentestPhase: string;
  shortDesc: string;
  whenToUse: string;
  installCmd: string;
  accentColor: string;
  iconKey:
    | 'Search'
    | 'ShieldAlert'
    | 'Globe'
    | 'Database'
    | 'KeyRound'
    | 'Wifi'
    | 'Cpu'
    | 'Zap'
    | 'Activity'
    | 'GitBranch'
    | 'HardDrive'
    | 'FileText'
    | 'Users'
    | 'Terminal';
}

export interface KaliToolItem {
  id: string;
  name: string;
  command: string;
  categoryId: KaliCategoryId;
  difficulty: KaliDifficulty;
  metapackage: string;
  summary: string;
  whenToUse: string;
  safeExample: string;
  flagExplanation: string;
  expectedOutput: string;
  blueTeamNote: string;
  installCmd: string;
  alternatives: string[];
  requiresSudo?: boolean;
  gui?: boolean;
  tags: string[];
}

export interface KaliMetapackage {
  name: string;
  sizeApprox: string;
  purpose: string;
  recommendedFor: string;
  installCmd: string;
}

export const KALI_CATEGORIES: KaliCategory[] = [
  {
    id: 'info-gathering',
    number: '01',
    title: 'Recolha de Informação & OSINT',
    officialName: 'Information Gathering',
    metapackage: 'kali-tools-information-gathering',
    pentestPhase: 'Reconhecimento',
    shortDesc: 'Descoberta de hosts, portas, serviços, registos DNS, subdomínios e pegada digital pública (OSINT).',
    whenToUse: 'Sempre no início de uma auditoria autorizada para mapear a superfície de exposição antes de qualquer teste ativo.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-information-gathering',
    accentColor: 'blue',
    iconKey: 'Search',
  },
  {
    id: 'vulnerability',
    number: '02',
    title: 'Análise de Vulnerabilidades',
    officialName: 'Vulnerability Analysis',
    metapackage: 'kali-tools-vulnerability',
    pentestPhase: 'Enumeração & Triagem',
    shortDesc: 'Identificação automatizada de versões obsoletas, configurações incorretas, CVEs conhecidas e falhas de rede ou web.',
    whenToUse: 'Após mapear serviços ativos, para priorizar quais falhas merecem verificação manual e correção imediata.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-vulnerability',
    accentColor: 'amber',
    iconKey: 'ShieldAlert',
  },
  {
    id: 'web',
    number: '03',
    title: 'Análise de Aplicações Web',
    officialName: 'Web Application Analysis',
    metapackage: 'kali-tools-web',
    pentestPhase: 'Auditoria Web & API',
    shortDesc: 'Proxies de interceção HTTP/S, descoberta de diretórios, fuzzing de parâmetros, scanners CMS e testes OWASP Top 10.',
    whenToUse: 'Em testes autorizados a aplicações web e APIs REST (ex.: OWASP Juice Shop, DVWA ou staging interno).',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-web',
    accentColor: 'indigo',
    iconKey: 'Globe',
  },
  {
    id: 'database',
    number: '04',
    title: 'Avaliação de Bases de Dados',
    officialName: 'Database Assessment',
    metapackage: 'kali-tools-database',
    pentestPhase: 'Dados & Persistência',
    shortDesc: 'Auditoria de SQL Injection, enumeração de esquemas, permissões e ligações diretas a MySQL, PostgreSQL, MSSQL e Oracle.',
    whenToUse: 'Quando uma aplicação ou serviço expõe endpoints ligados a bases de dados em ambiente de teste controlado.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-database',
    accentColor: 'cyan',
    iconKey: 'Database',
  },
  {
    id: 'passwords',
    number: '05',
    title: 'Auditoria de Palavras-passe',
    officialName: 'Password Attacks',
    metapackage: 'kali-tools-passwords',
    pentestPhase: 'Autenticação & Hashes',
    shortDesc: 'Quebra offline de hashes, testes online controlados, geração de wordlists personalizadas e auditoria de credenciais fracas.',
    whenToUse: 'Para avaliar a robustez de políticas de password em hashes de laboratório ou contas de teste criadas por si.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-passwords',
    accentColor: 'rose',
    iconKey: 'KeyRound',
  },
  {
    id: 'wireless',
    number: '06',
    title: 'Redes Wireless & RF',
    officialName: 'Wireless Attacks',
    metapackage: 'kali-tools-wireless',
    pentestPhase: 'Perímetro Sem Fios',
    shortDesc: 'Diagnóstico e auditoria de redes Wi-Fi (WPA2/WPA3), Bluetooth, SDR e deteção de pontos de acesso não autorizados.',
    whenToUse: 'Exclusivamente em routers e placas de rede próprias ou em laboratório físico isolado.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-wireless',
    accentColor: 'teal',
    iconKey: 'Wifi',
  },
  {
    id: 'reverse-engineering',
    number: '07',
    title: 'Engenharia Reversa',
    officialName: 'Reverse Engineering',
    metapackage: 'kali-tools-reverse-engineering',
    pentestPhase: 'Análise de Binários',
    shortDesc: 'Desmontagem, descompilação, depuração dinâmica e inspeção estática de executáveis ELF/PE, APK e bibliotecas.',
    whenToUse: 'Para estudar malware em sandbox, resolver desafios CTF ou validar como um binário protege segredos e lógica.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-reverse-engineering',
    accentColor: 'violet',
    iconKey: 'Cpu',
  },
  {
    id: 'exploitation',
    number: '08',
    title: 'Frameworks de Exploração',
    officialName: 'Exploitation Tools',
    metapackage: 'kali-tools-exploitation',
    pentestPhase: 'Validação Controlada',
    shortDesc: 'Frameworks modulares de validação de falhas, pesquisa de exploits públicos e auditoria de Active Directory.',
    whenToUse: 'Apenas contra máquinas de laboratório propositadamente vulneráveis (Metasploitable, HackTheBox, VMs próprias).',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-exploitation',
    accentColor: 'red',
    iconKey: 'Zap',
  },
  {
    id: 'sniffing',
    number: '09',
    title: 'Sniffing, Spoofing & Rede',
    officialName: 'Sniffing & Spoofing',
    metapackage: 'kali-tools-sniffing-spoofing',
    pentestPhase: 'Análise de Tráfego',
    shortDesc: 'Captura e dissecação de pacotes PCAP, diagnóstico de protocolos, testes DNS/HTTP e deteção de tráfego não cifrado.',
    whenToUse: 'No dia a dia de Blue Team e Red Team para perceber o que circula exatamente na rede local ou num ficheiro .pcap.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-sniffing-spoofing',
    accentColor: 'emerald',
    iconKey: 'Activity',
  },
  {
    id: 'post-exploitation',
    number: '10',
    title: 'Pós-Exploração & Movimento',
    officialName: 'Post Exploitation',
    metapackage: 'kali-tools-post-exploitation',
    pentestPhase: 'Impacto & Contenção',
    shortDesc: 'Mapeamento de privilégios, pivoteamento entre sub-redes, túneis encriptados e simulação controlada de adversários (C2).',
    whenToUse: 'Para avaliar o raio de impacto (blast radius) numa rede de laboratório e afinar regras de deteção EDR/SIEM.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-post-exploitation',
    accentColor: 'orange',
    iconKey: 'GitBranch',
  },
  {
    id: 'forensics',
    number: '11',
    title: 'Forense Digital & IR',
    officialName: 'Forensics',
    metapackage: 'kali-tools-forensics',
    pentestPhase: 'Investigação & Evidência',
    shortDesc: 'Aquisição bit-a-bit, recuperação de ficheiros apagados (carving), inspeção de metadados, memória RAM e timelines de incidentes.',
    whenToUse: 'Em resposta a incidentes, exercícios Blue Team ou preservação de evidência digital com integridade (SHA-256).',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-forensics',
    accentColor: 'sky',
    iconKey: 'HardDrive',
  },
  {
    id: 'reporting',
    number: '12',
    title: 'Relatórios & Documentação',
    officialName: 'Reporting Tools',
    metapackage: 'kali-tools-reporting',
    pentestPhase: 'Comunicação & Remediação',
    shortDesc: 'Registo de evidências, notas técnicas, screenshots, diagramas, gestão de achados e geração de relatórios executivos.',
    whenToUse: 'Durante toda a auditoria para nunca perder comandos, timestamps, capturas de ecrã ou provas de validação.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-reporting',
    accentColor: 'slate',
    iconKey: 'FileText',
  },
  {
    id: 'social-engineering',
    number: '13',
    title: 'Engenharia Social (Educação)',
    officialName: 'Social Engineering Tools',
    metapackage: 'kali-tools-social-engineering',
    pentestPhase: 'Consciencialização Humana',
    shortDesc: 'Ferramentas de simulação autorizada de phishing, recolha de metadados e validação de resiliência contra ataques humanos.',
    whenToUse: 'Unicamente em programas formais de consciencialização com autorização escrita da direção e âmbito definido.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-social-engineering',
    accentColor: 'pink',
    iconKey: 'Users',
  },
  {
    id: 'system-utils',
    number: '14',
    title: 'Serviços, Shells & Utilitários',
    officialName: 'System Services & Utilities',
    metapackage: 'kali-tools-top10',
    pentestPhase: 'Base Operacional Linux',
    shortDesc: 'Canivetes suíços de rede, servidores rápidos de ficheiros, multiplexadores de terminal, túneis SSH e automação CLI.',
    whenToUse: 'Em praticamente qualquer laboratório Kali para transferir ficheiros de teste, organizar sessões ou depurar serviços.',
    installCmd: 'sudo apt update && sudo apt install -y kali-tools-top10',
    accentColor: 'blue',
    iconKey: 'Terminal',
  },
];

export const KALI_METAPACKAGES: KaliMetapackage[] = [
  {
    name: 'kali-tools-top10',
    sizeApprox: '~150 MB',
    purpose: 'As 10 ferramentas mais usadas do Kali (nmap, wireshark, metasploit, burpsuite, aircrack-ng, hydra, john, sqlmap, responder, netexec).',
    recommendedFor: 'Iniciantes e máquinas leves (4 GB RAM).',
    installCmd: 'sudo apt install -y kali-tools-top10',
  },
  {
    name: 'kali-linux-default',
    sizeApprox: '~3.5 GB',
    purpose: 'Conjunto padrão incluído nas imagens oficiais de VM e ISO desktop do Kali Linux.',
    recommendedFor: 'Utilização geral de estudo e laboratórios completos.',
    installCmd: 'sudo apt install -y kali-linux-default',
  },
  {
    name: 'kali-linux-headless',
    sizeApprox: '~1.2 GB',
    purpose: 'Ferramentas CLI essenciais sem interface gráfica (ideal para servidores SSH, containers Docker ou VPS de lab).',
    recommendedFor: 'Automação, servidores Linux e laboratórios com pouca RAM.',
    installCmd: 'sudo apt install -y kali-linux-headless',
  },
  {
    name: 'kali-tools-web',
    sizeApprox: '~400 MB',
    purpose: 'Especialização em testes de aplicações web, APIs, CMS e proxies HTTP/S.',
    recommendedFor: 'Quem pratica OWASP Top 10, Juice Shop ou DVWA.',
    installCmd: 'sudo apt install -y kali-tools-web',
  },
  {
    name: 'kali-tools-forensics',
    sizeApprox: '~800 MB',
    purpose: 'Foco Blue Team / DFIR: análise de discos, imagens de memória RAM, carving e metadados.',
    recommendedFor: 'Analistas SOC e exercícios de resposta a incidentes.',
    installCmd: 'sudo apt install -y kali-tools-forensics',
  },
  {
    name: 'kali-linux-large',
    sizeApprox: '~7 GB',
    purpose: 'Superconjunto amplo com centenas de ferramentas adicionais além da instalação padrão.',
    recommendedFor: 'Estações de lab com bastante disco (80+ GB).',
    installCmd: 'sudo apt install -y kali-linux-large',
  },
  {
    name: 'kali-linux-everything',
    sizeApprox: '~16–20 GB',
    purpose: 'Praticamente todos os pacotes de segurança mantidos nos repositórios do Kali Linux.',
    recommendedFor: 'Apenas laboratórios offline dedicados (evite em iniciantes).',
    installCmd: 'sudo apt install -y kali-linux-everything',
  },
];
