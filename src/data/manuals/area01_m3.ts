import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A1_M3: TechnicalManualModule = {
  id: 'a1-m3',
  code: 'A1-M3',
  areaNumber: 1,
  title: 'Administração Linux, Windows Server, Registo e AD/GPO',
  subtitle:
    'Gestão de serviços, permissões, logs, estrutura hierárquica do Registo do Windows, arquitetura Active Directory, Kerberos/LDAP e precedência GPO.',
  status: 'completo',
  estimatedReadingMinutes: 65,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II: «Administração de sistemas Linux e Windows Server; registo do Windows» e «Active Directory e Group Policy».',
  relatedPecArea: 1,
  introduction: [
    'Em infraestruturas empresariais e públicas, sistemas Linux e Windows Server coexistem frequentemente em arquiteturas híbridas. Administrar, auditar ou investigar incidentes nestes ambientes exige domínio de utilizadores, privilégios, serviços, registo de eventos e governação centralizada de identidades.',
    'Este módulo detalha o funcionamento interno do `systemd` e permissões/MAC em Linux, a estrutura de hives do Registo do Windows, os logs críticos de segurança (Event Logs / journald) e a arquitetura lógica e física de Active Directory Domain Services (AD DS) e Group Policy Objects (GPO).',
  ],
  learningObjectives: [
    'Administrar utilizadores, permissões POSIX, ACLs, serviços `systemd` e logs (`journald`/rsyslog) em Linux.',
    'Gerir funções de Windows Server via PowerShell, auditar Windows Event Logs críticos (ex.: 4624, 4625, 4688, 7045) e interpretar serviços.',
    'Descrever a arquitetura dos cinco hives raiz do Registo do Windows e a localização física dos ficheiros em disco.',
    'Explicar arquitetura lógica e física do Active Directory (Floresta, Domínio, OU, Árvore, Site, DC, NTDS.dit, SYSVOL) e o papel de DNS, LDAP e Kerberos.',
    'Aplicar rigorosamente a ordem de precedência LSDOU das Group Policies (incluindo Block Inheritance e Enforced/No Override).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Modelo de identidade e controlo de acesso: Linux vs. Windows',
      origin: 'oficial',
      body: 'O Linux identifica entidades por UID/GID numéricos (root = UID 0), aplicando permissões RWX (user/group/other), bits especiais (SUID, SGID, Sticky Bit), capacidades (`capabilities`) para menor privilégio granular e MAC (SELinux/AppArmor). O Windows usa SIDs (Security Identifiers), Access Tokens, Privileges e descritores de segurança (DACL/SACL).',
    },
    {
      heading: 'Registo do Windows (Windows Registry)',
      origin: 'oficial',
      body: 'O Registo é uma base de dados hierárquica binária que armazena configuração do sistema operativo, drivers, serviços, aplicações e perfis de utilizador. Organiza-se em chaves (keys), subchaves e valores (REG_SZ, REG_EXPAND_SZ, REG_DWORD, REG_QWORD, REG_BINARY, REG_MULTI_SZ).',
    },
    {
      heading: 'Active Directory Domain Services (AD DS)',
      origin: 'oficial',
      body: 'Diretório distribuído baseado em LDAPv3, DNS integrado (registos SRV para descoberta de Domain Controllers), autenticação Kerberos v5 e gestão centralizada de políticas através de Group Policy Objects (GPO).',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Linux: systemd, permissões, sudo e auditoria',
      origin: 'oficial',
      body: 'Nas distribuições modernas, o `systemd` (PID 1) gere arranque paralelo via units (`.service`, `.socket`, `.timer`, `.target`), isolamento por cgroups v2 e namespaces (`ProtectSystem=strict`, `NoNewPrivileges=true`) e recolha estruturada de eventos via `systemd-journald`.',
      bulletPoints: [
        'Ficheiros críticos de identidade: `/etc/passwd` (contas), `/etc/shadow` (hashes modernos `yescrypt`/`SHA-512` legíveis apenas por root), `/etc/group`, `/etc/sudoers`.',
        'Logs essenciais: `/var/log/auth.log` (Debian/Ubuntu) ou `/var/log/secure` (RHEL), `journalctl -u ssh`, e `auditd` para chamadas de sistema sensíveis.',
      ],
    },
    {
      heading: '2. Hives do Registo do Windows e ficheiros físicos',
      origin: 'oficial',
      body: 'As raízes apresentadas no `regedit` nem todas existem como ficheiros independentes: `HKCR` resulta da fusão lógica de `HKLM\\SOFTWARE\\Classes` com `HKCU\\Software\\Classes`; `HKCC` aponta para o perfil de hardware ativo.',
      bulletPoints: [
        'Hives de sistema em `%SystemRoot%\\System32\\config\\`: `SYSTEM`, `SOFTWARE`, `SAM`, `SECURITY` e `DEFAULT`.',
        'Hive de utilizador: `NTUSER.DAT` em `%USERPROFILE%\\` (carregado em `HKU\\<SID>` → mapeado em `HKCU`) e `UsrClass.dat` em `AppData\\Local\\Microsoft\\Windows\\`.',
        'Chaves críticas para auditoria e persistência: `...\\CurrentVersion\\Run` / `RunOnce`, `HKLM\\SYSTEM\\CurrentControlSet\\Services`, `HKLM\\SAM\\Domains\\Account\\Users`, e `UserAssist`/`ShimCache`/`Amcache`.',
        'Transaction logs (`.LOG1`/`.LOG2`): permitem recuperar chaves recentes em alterações ainda não sincronizadas (dirty hives).',
      ],
    },
    {
      heading: '3. Active Directory: arquitetura lógica, física e NTDS.dit',
      origin: 'oficial',
      body: 'A fronteira de segurança do Active Directory é a **Floresta** (não o domínio isolado!). Dentro da floresta existem árvores de domínios com partições lógicas (Schema, Configuration, Domain e Application/DNS). As **OUs (Organizational Units)** organizam objetos para delegação administrativa e aplicação de GPOs.',
      bulletPoints: [
        'Fisicamente, os **Domain Controllers (DCs)** armazenam a base de dados ESE `NTDS.dit` (com atributos e hashes NTLM/chaves Kerberos) e partilham a pasta `SYSVOL` (scripts e GPT das GPOs) via DFS-R.',
        'Replicação multi-master: alterações podem ocorrer em qualquer DC gravável, exceto as 5 funções **FSMO** (Schema Master, Domain Naming Master, PDC Emulator, RID Master, Infrastructure Master).',
        'Dependência total de DNS: clientes localizam DCs através de registos SRV (ex.: `_ldap._tcp.dc._msdcs.<dominio>` e `_kerberos._tcp.<dominio>`).',
        'Kerberos v5: KDC emite TGT (Ticket-Granting Ticket) após AS-REQ/AS-REP; para aceder a serviços, cliente pede TGS via TGS-REQ/TGS-REP.',
      ],
    },
    {
      heading: '4. Group Policy (GPO): estrutura e precedência LSDOU',
      origin: 'oficial',
      body: 'Cada GPO é composta por duas metades: **GPC** (Group Policy Container, objeto no AD com versão e metadados) e **GPT** (Group Policy Template, ficheiros `.pol`, scripts e preferências em `SYSVOL\\<dominio>\\Policies\\{GUID}`).',
      bulletPoints: [
        'Ordem normal de processamento (o último a aplicar vence): **L**ocal → **S**ite → **D**omain → **O**U pai → **O**U filha (**LSDOU**).',
        'Exceções críticas: **Block Inheritance** numa OU impede herança de GPOs de níveis superiores; porém, uma GPO marcada como **Enforced (No Override)** sobrepõe-se sempre ao Block Inheritance e aplica-se por último.',
        'Refresh automático: por omissão a cada 90 minutos (+ offset aleatório até 30 min) para clientes e 5 minutos para DCs; políticas de segurança podem atualizar em 16 horas.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Componentes principais de Active Directory',
      origin: 'oficial',
      body: 'A operação depende da coordenação de vários protocolos e repositórios.',
      bulletPoints: [
        'KDC / Kerberos (TCP/UDP 88): autenticação centralizada e emissão de tickets.',
        'LDAP/LDAPS (TCP 389 / 636) e Global Catalog (3268 / 3269): pesquisa e gestão de objetos.',
        'DNS (TCP/UDP 53): resolução de nomes e registos SRV de descoberta.',
        'SMB (TCP 445): acesso a `SYSVOL` e `NETLOGON` para aplicação de GPOs e scripts.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Localização do Domain Controller',
      detail: 'A estação consulta o servidor DNS configurado pelos registos SRV `_kerberos._tcp` e `_ldap._tcp.dc._msdcs` para descobrir o DC mais próximo segundo o Site AD.',
    },
    {
      step: 2,
      title: 'Autenticação Kerberos (AS-REQ / TGS-REQ)',
      detail: 'O utilizador autentica-se no KDC do DC obtendo o TGT; em seguida solicita um ticket de serviço (TGS) para aceder a recursos como partilhas SMB ou serviços HTTP.',
    },
    {
      step: 3,
      title: 'Obtenção e ordenação de GPOs',
      detail: 'O cliente lê via LDAP os atributos `gPLink` e `gPOptions` segundo a hierarquia LSDOU, avaliando Security Filtering, WMI Filters, Block Inheritance e Enforced.',
    },
    {
      step: 4,
      title: 'Transferência GPT e aplicação',
      detail: 'Se a versão do GPC diferir da cache local, descarrega o conteúdo correspondente em `SYSVOL` via SMB e executa as Client-Side Extensions (CSE) para aplicar definições de registo, segurança e scripts.',
    },
  ],
  protocolsAndStandards: [
    { name: 'RFC 4120', scope: 'Kerberos Network Authentication Service (V5)', relevance: 'Base da autenticação integrada em Active Directory.' },
    { name: 'RFC 4511', scope: 'LDAPv3', relevance: 'Protocolo de consulta e modificação de objetos no diretório.' },
    { name: 'RFC 2782', scope: 'DNS SRV Records', relevance: 'Mecanismo de descoberta dinâmica de Domain Controllers e serviços.' },
    { name: 'CIS Benchmarks (Linux & Windows Server)', scope: 'Referenciais de hardening e auditoria', relevance: 'Boas práticas de configuração segura e baseline.' },
  ],
  technicalExamples: [
    {
      title: 'Diagnóstico de serviços, permissões e autenticação em Linux',
      language: 'bash',
      origin: 'oficial',
      code: `# Ver serviços falhados e logs recentes do SSH
systemctl --failed
journalctl -u ssh --since "2 hours ago" --no-pager

# Localizar binários com bit SUID ativo (auditoria de escalação de privilégios)
find / -perm -4000 -type f 2>/dev/null

# Verificar ACLs estendidas num diretório partilhado
getfacl /srv/partilha`,
      explanation: 'Conjunto prático de verificação administrativa para estado de serviços, trilho de autenticações e auditoria de permissões especiais.',
    },
    {
      title: 'Auditoria de Eventos de Segurança e GPO em Windows Server (PowerShell)',
      language: 'powershell',
      origin: 'oficial',
      code: `# Consultar últimos 15 eventos de logon falhado (4625) no Security Log
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 15 |
  Select-Object TimeCreated, @{N='Conta';E={$_.Properties[5].Value}},
                @{N='IP';E={$_.Properties[19].Value}}

# Gerar relatório HTML do resultado efetivo de GPO (RSoP)
gpresult /h C:\\Temp\\rsop.html /f

# Verificar funções FSMO e estado básico de replicação AD
netdom query fsmo
repadmin /replsummary`,
      explanation: 'Permite diagnosticar tentativas falhadas de autenticação, confirmar que políticas efetivamente venceram na precedência LSDOU e validar a saúde de replicação entre DCs.',
    },
  ],
  practicalCases: [
    {
      title: 'GPO de Segurança não está a ser aplicada numa OU específica',
      context: 'Uma política de bloqueio de sessão definida ao nível do Domínio aplica-se a todas as máquinas exceto às da OU "Laboratório".',
      analysisSteps: [
        'Executar `gpresult /r` ou `gpresult /h` numa máquina afetada para inspecionar GPOs aplicadas e negadas.',
        'Confirmar se a OU "Laboratório" tem `Block Inheritance` ativo e se a GPO do domínio não está marcada como `Enforced`.',
        'Validar `Security Filtering` (incluindo permissão Read para `Authenticated Users` / `Domain Computers` desde a atualização MS16-072).',
        'Verificar conectividade SMB/LDAP ao `SYSVOL` e consistência de versão entre GPC e GPT.',
      ],
      outcome: 'Confirmou-se que a OU tinha Block Inheritance e a GPO não possuía Security Filtering adequado para o grupo de computadores.',
      legalSecurityNote: 'Qualquer alteração de GPO em produção deve seguir gestão de mudanças e ser testada primeiro numa OU piloto.',
    },
  ],
  diagrams: [
    {
      id: 'a1-m3-lsdou',
      title: 'Ordem de Precedência de Group Policy (LSDOU + Exceções)',
      caption: 'Aplica-se de baixo para cima; definições conflitantes são vencidas pela última GPO processada (Enforced vence no fim).',
      layout: 'flow',
      nodes: [
        { id: 'l', label: '1. Local', sublabel: 'Política local da máquina', tone: 'default' },
        { id: 's', label: '2. Site', sublabel: 'Ligação ao Site AD', tone: 'default' },
        { id: 'd', label: '3. Domain', sublabel: 'Ligação à raiz do domínio', tone: 'primary' },
        { id: 'ou', label: '4. OU Pai → Filha', sublabel: 'Bloqueio (Block Inheritance)', tone: 'accent' },
        { id: 'enf', label: 'Enforced', sublabel: 'Sobrepõe-se a tudo', tone: 'warning' },
      ],
    },
    {
      id: 'a1-m3-hives',
      title: 'Mapeamento Lógico → Físico dos Hives do Registo do Windows',
      caption: 'Principais ficheiros binários que suportam o Registo do Windows em disco.',
      layout: 'layers',
      nodes: [
        { id: 'sys', label: 'HKLM\\SYSTEM · SOFTWARE · SAM · SECURITY', sublabel: '%SystemRoot%\\System32\\config\\', tone: 'primary' },
        { id: 'usr', label: 'HKCU (via HKU\\<SID>)', sublabel: '%USERPROFILE%\\NTUSER.DAT & UsrClass.dat', tone: 'accent' },
        { id: 'virt', label: 'HKCR & HKCC (virtuais)', sublabel: 'Fusão dinâmica HKLM+HKCU Classes / Hardware Profile', tone: 'warning' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Windows Event IDs Essenciais para Auditoria de Segurança',
      headers: ['Event ID', 'Log', 'Significado', 'Aplicação prática'],
      rows: [
        ['4624 / 4625', 'Security', 'Logon bem-sucedido / falhado', 'Deteção de brute force, Logon Type (2, 3, 10)'],
        ['4688', 'Security', 'Criação de processo', 'Linha de comandos suspeita (quando auditada)'],
        ['4720 / 4728', 'Security', 'Criação de conta / adição a grupo global', 'Controlo de persistência e privilégios AD'],
        ['7045', 'System', 'Instalação de novo serviço', 'Deteção de serviços persistentes'],
        ['1102', 'Security', 'Limpeza do Security Event Log', 'Indicador forte de evasão/ocultação'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Unidade Organizacional', en: 'Organizational Unit (OU)', definition: 'Contentor lógico no AD usado para delegação e aplicação de GPOs.' },
    { pt: 'Controlador de Domínio', en: 'Domain Controller (DC)', definition: 'Servidor que aloja o NTDS.dit, autentica utilizadores e replica o diretório.' },
    { pt: 'Registo (Hive)', en: 'Registry Hive', definition: 'Unidade lógica e ficheiro físico que armazena parte do Registo do Windows.' },
    { pt: 'Aplicação forçada (GPO)', en: 'Enforced / No Override', definition: 'Configuração que impede uma GPO superior de ser sobreposta ou bloqueada.' },
    { pt: 'Bloqueio de herança', en: 'Block Inheritance', definition: 'Opção numa OU que bloqueia GPOs herdadas de níveis superiores (exceto Enforced).' },
    { pt: 'Conjunto resultante de políticas', en: 'Resultant Set of Policy (RSoP)', definition: 'Diagnóstico efetivo das políticas aplicadas a um utilizador/máquina.' },
  ],
  commonErrors: [
    {
      misconception: 'O Domínio é a fronteira máxima de segurança no Active Directory.',
      correction: 'A fronteira de segurança oficial da Microsoft no AD DS é a **Floresta**, não o domínio individual.',
      examTip: 'Entre domínios da mesma floresta existem relações de confiança bidirecionais transitivas por omissão.',
    },
    {
      misconception: 'Na precedência LSDOU, a política Local vence a GPO do Domínio.',
      correction: 'É o oposto: a política Local é aplicada em **primeiro** lugar e, por isso, é sobreposta por Site, Domain e OUs.',
      examTip: 'Regra: primeiro a aplicar = menor precedência; último a aplicar = maior precedência (salvo Enforced).',
    },
  ],
  summary: [
    'Em Linux, a administração apoia-se em UID/GID, permissões RWX/SUID/ACL, SELinux/AppArmor, `systemd` e `journald`/`auditd`.',
    'No Windows, o Registo organiza-se em hives em `System32\\config\\` e perfis `NTUSER.DAT`, complementado pelos Event Logs.',
    'O AD DS depende de DNS (registos SRV), Kerberos v5, LDAP e SMB (`SYSVOL`), armazenando identidades no `NTDS.dit`.',
    'As GPOs seguem ordem LSDOU; Block Inheritance bloqueia herança normal, mas Enforced prevalece sempre.',
  ],
  consolidationQuestions: [
    {
      id: 'a1-m3-q1',
      kind: 'tecnica',
      question: 'Se uma definição estiver configurada em simultâneo na política Local (valor A), numa GPO ligada ao Domínio com Enforced (valor B) e numa GPO ligada à OU filha com Block Inheritance (valor C), qual valor prevalece?',
      expectedPoints: [
        'Prevalece o valor B (GPO de Domínio marcada como Enforced).',
        'Block Inheritance bloqueia GPOs herdadas normais, mas não bloqueia GPOs Enforced.',
        'Uma GPO Enforced também sobrepõe definições da OU filha em conflito.',
      ],
    },
    {
      id: 'a1-m3-q2',
      kind: 'desenvolvimento',
      question: 'Explique a importância do DNS no funcionamento do Active Directory e identifique os efeitos práticos de registos SRV em falta.',
      expectedPoints: [
        'Clientes e DCs localizam KDC/LDAP via registos SRV (`_kerberos`, `_ldap`).',
        'Sem registos SRV válidos, falham logons de domínio, aplicação de GPOs, ingresso de máquinas e replicação entre DCs.',
        'O comando `dcdiag /test:dns` ou `nltest` diagnostica a integridade dos registos.',
      ],
    },
  ],
  references: [
    {
      title: 'Active Directory Domain Services Overview & Group Policy Processing',
      source: 'Microsoft Learn',
      category: 'documentacao_oficial',
      detail: 'Documentação oficial sobre arquitetura AD DS, FSMO, Kerberos, NTDS.dit e ordem LSDOU.',
    },
    {
      title: 'Windows Registry information for advanced users',
      source: 'Microsoft Learn',
      category: 'documentacao_oficial',
      detail: 'Estrutura lógica dos hives raiz e respetivos ficheiros de suporte em disco.',
    },
    {
      title: 'systemd Documentation & journalctl Manual',
      source: 'freedesktop.org',
      category: 'documentacao_oficial',
      detail: 'Arquitetura de units, sandboxing, cgroups v2 e logging estruturado em Linux.',
    },
    {
      title: 'RFC 4120 — The Kerberos Network Authentication Service (V5)',
      source: 'IETF',
      category: 'norma',
      detail: 'Norma técnica do protocolo Kerberos utilizado pelo AD.',
    },
  ],
};
