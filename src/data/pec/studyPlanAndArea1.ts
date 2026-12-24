import { PecAreaMeta, PecDeepManualSection } from '../../types/pec';

export const PEC_PRIORITY_DISCLAIMER =
  'Esta classificação em três níveis é uma proposta de organização do estudo, não uma ponderação oficial da Polícia Judiciária. O aviso não estabelece pesos por área temática.';

export const PEC_STUDY_LEVELS = [
  {
    id: 'alta-1' as const,
    priority: 'Alta',
    areasLabel: 'Sistemas, Redes e Cibersegurança (Áreas 1, 2 e 3)',
    objective: 'Domínio técnico aprofundado',
    rationale:
      'Formam a base transversal de quase todos os cenários práticos e forenses — desde recolha em disco/memória e análise PCAP até criptografia, PKI e resposta a incidentes.',
  },
  {
    id: 'alta-2' as const,
    priority: 'Alta',
    areasLabel: 'Telecomunicações, Software e OSINT (Áreas 4, 5 e 6)',
    objective: 'Conhecimentos técnicos e aplicação prática',
    rationale:
      'Elevada probabilidade de cruzamento com funções operacionais (identificadores móveis, CDR/CGNAT, LI 3GPP/ETSI, SQL/Oracle, ciclo de informações e geolocalização OSINT).',
  },
  {
    id: 'media' as const,
    priority: 'Média',
    areasLabel: 'Eletrónica, Segurança Física, Multimédia e Geolocalização (Áreas 7, 8, 9 e 10)',
    objective: 'Domínio dos conceitos e terminologia',
    rationale:
      'Exigem rigor concetual e vocabulário exato (RF/SDR, EN 1303/50131, TSCM, containers/codecs, ENF/C2PA, GNSS/OSNMA e PT-TM06 vs. WGS84) para evitar erros em escolha múltipla.',
  },
];

export const PEC_STRATEGIC_NOTE = {
  title: 'Nota Estratégica: Experiência Profissional vs. Preparação para Exame',
  paragraphs: [
    'Experiência prática em administração de sistemas, Microsoft 365, Active Directory, redes, cibersegurança e automação constitui uma base sólida de partida.',
    'Contudo, uma Prova Escrita de Conhecimentos (PEC) avalia frequentemente conceitos académicos, normas formais (ETSI/3GPP, ISO, EN, RFC), estruturas internas (MFT, inodes, paginação, BGP/OSPF) e terminologia técnica que raramente surgem no trabalho diário.',
    'A estratégia mais segura é cumprir integralmente o programa das 10 áreas temáticas (Anexo II), combinando estudo estruturado, banco de perguntas com penalização (-0,10), respostas escritas cronometradas e simulados oficiais.',
  ],
};

export const PEC_AREA_1_MANUAL_SECTIONS: PecDeepManualSection[] = [
  {
    id: 'area1-m1',
    title: '1.1 Organização e Arquitetura de Computadores',
    summary:
      'Cadeia completa do hardware até ao arranque seguro: Von Neumann vs. Harvard, pipeline de CPU, hierarquia de memória, DMA/IOMMU, UEFI/GPT e raiz de confiança TPM 2.0.',
    keyConcepts: [
      'Von Neumann partilha memória entre dados e instruções; Harvard modificada separa caches L1i e L1d para reduzir conflitos de acesso (structural hazards).',
      'CISC (x86-64: instruções de comprimento variável, micro-ops internas) vs. RISC (ARM64/RISC-V: instruções fixas, arquitetura load-store, menor consumo energético).',
      'Hierarquia de memória: Registos → L1/L2/L3 (SRAM, coerência MESI/MOESI) → DRAM (DDR4/DDR5, ECC) → NVMe/PCIe. Cada nível reduz latência à custa de custo por byte.',
      'NUMA (Non-Uniform Memory Access): acesso à RAM local de um socket é mais rápido do que atravessar a interligação (UPI/xGMI) até à memória do socket remoto.',
      'UEFI/GPT substitui BIOS/MBR (limite de 2 TiB / 4 partições primárias): suporta discos > 9 ZiB, Secure Boot (chaves PK, KEK, db, dbx) e arranque medido com TPM 2.0 (PCRs).',
      'DMA (Direct Memory Access) acelera transferências periférico↔RAM sem bloquear o CPU; IOMMU (VT-d / AMD-Vi) restringe os endereços acessíveis por dispositivos PCIe externos.',
    ],
    protocolsAndStandards: ['UEFI Specification 2.10+', 'GPT (GUID Partition Table)', 'TPM 2.0 (ISO/IEC 11889)', 'PCIe 4.0/5.0', 'MESI/MOESI'],
    comparisonRows: [
      { item: 'Tabela de Partições', featureA: 'MBR: máx. 2 TiB, 4 partições primárias', featureB: 'GPT: máx. ~9,4 ZiB, 128 partições + CRC32', examTrap: 'GPT inclui MBR protetor (Protective MBR) no setor 0 para compatibilidade.' },
      { item: 'Arranque Seguro', featureA: 'BIOS: executa boot sector sem validação', featureB: 'UEFI Secure Boot: verifica assinaturas PK/KEK/db/dbx', examTrap: 'Secure Boot não substitui encriptação de disco (BitLocker/LUKS).' },
    ],
    practicalExample:
      'Num servidor Linux com dois sockets, verificar `numactl --hardware` e confirmar `mokutil --sb-state` garante que o kernel respeita localidade NUMA e que o Secure Boot está ativo.',
  },
  {
    id: 'area1-m2',
    title: '1.2 Arquitetura de SO, Processos, Memória e Armazenamento',
    summary:
      'Separação Ring 0/Ring 3, modelos de kernel, ciclo de vida de processos/threads, escalonamento, paginação virtual com TLB e I/O assíncrono moderno.',
    keyConcepts: [
      'Modelos de kernel: monolítico modular (Linux), híbrido (Windows NT, macOS XNU) e microkernel (seL4, QNX — IPC entre servidores em user-space).',
      'Processo vs. Thread: processos possuem espaço de endereçamento isolado; threads do mesmo processo partilham memória heap/descritores e possuem apenas pilha (stack) e registos próprios.',
      'Estados de processo: New → Ready → Running → Blocked/Waiting → Terminated (em Linux, um processo terminado cujo pai não recolheu o estado via wait() fica Zombie [Z]).',
      'Memória virtual: MMU traduz endereços virtuais em físicos via Page Tables multinível (4/5 níveis em x86-64); a TLB faz cache dessas traduções. Falta de página em memória gera minor page fault; leitura do disco gera major page fault.',
      'Mitigações de exploração em memória: ASLR (aleatorização de endereços), DEP/NX (páginas de dados não executáveis), SMEP/SMAP (kernel não executa/lê user-space diretamente), Stack Canaries.',
      'I/O moderno: page cache no kernel, Write Barriers / fsync() para persistência real, io_uring (Linux) / IOCP (Windows) para baixa latência e TRIM/UNMAP em SSDs (crítico em forense!).',
    ],
    protocolsAndStandards: ['POSIX Threads (pthreads)', 'SysV/ELF & PE/COFF', 'Linux EEVDF Scheduler', 'io_uring / IOCP', 'NVMe 2.0 (TRIM/Deallocate)'],
    comparisonRows: [
      { item: 'Sincronização', featureA: 'Mutex: coloca thread em espera (sleep)', featureB: 'Spinlock: espera ativa em loop (curta duração)', examTrap: 'Spinlocks só se justificam em multiprocessador quando o bloqueio é mais curto que um context switch.' },
      { item: 'Page Fault', featureA: 'Minor: página já está em RAM (ex.: CoW/shared lib)', featureB: 'Major: exige I/O de disco/swap', examTrap: 'Um processo pode ter muitos minor faults sem problema de desempenho real.' },
    ],
    practicalExample:
      'Em resposta a incidentes, um pico de *major page faults* (`sar -B` ou `vmstat`) indica *thrashing* por pressão de RAM; um processo `fork()` usa *Copy-on-Write* para evitar copiar páginas imediatamente.',
  },
  {
    id: 'area1-m3',
    title: '1.3 Sistemas de Ficheiros: APFS, ext4, NTFS, exFAT e FAT',
    summary:
      'Comparação forense e operacional rigorosa das estruturas internas em disco: contentores CoW (APFS), inodes/extents/jbd2 (ext4), MFT/USN/ADS (NTFS) e simplicidade portável (exFAT/FAT32).',
    keyConcepts: [
      'APFS (Apple): Copy-on-Write (CoW), B-trees, Space Sharing entre volumes num mesmo Container, Clones instantâneos, Snapshots locais, encriptação nativa por ficheiro/volume (AES-XTS) e checksums apenas de metadados.',
      'ext4 (Linux): baseado em inodes (UID/GID, permissões, timestamps MACB, ponteiros para extents). Substitui listas indiretas por extents contíguos. Journaling via jbd2 em 3 modos: journal (dados+metadados), ordered (omissão: metadados após dados) e writeback (só metadados).',
      'NTFS (Windows): coração é a MFT (Master File Table, registos ~1024 B). Ficheiros pequenos ficam residentes na própria MFT. Suporta DACL/SACL, Alternate Data Streams (ADS, ex.: :Zone.Identifier), $LogFile, $UsnJrnl (registo cronológico de alterações), Volume Shadow Copies (VSS) e EFS.',
      'FAT32: tabela de alocação ligada (FAT), sem journaling, sem ACLs, sem encriptação nativa; limite máximo por ficheiro de 4 GiB − 1 byte (4 294 967 295 B). Usa LFN (Long File Name) para nomes > 8.3.',
      'exFAT: criado para flash removível de grande capacidade; elimina o limite de 4 GiB (até 16 EiB teóricos), usa Allocation Bitmap em vez de procurar na FAT inteira, mas mantém ausência de journaling e ACLs.',
    ],
    protocolsAndStandards: ['ISO/IEC / UEFI FAT32 (EFI System Partition)', 'Microsoft NTFS 3.1 / exFAT Spec', 'Linux ext4 (jbd2 / HTree)', 'Apple APFS Reference'],
    comparisonRows: [
      { item: 'Timestamps', featureA: 'ext4: mtime, atime, ctime (inode), crtime', featureB: 'NTFS: $STANDARD_INFORMATION vs $FILE_NAME', examTrap: 'No NTFS, ferramentas anti-forense costumam alterar $SI (timestomping), deixando $FN com o carimbo original!' },
      { item: 'Dados Ocultos', featureA: 'ext4: extended attributes (xattrs)', featureB: 'NTFS: Alternate Data Streams (ADS)', examTrap: 'dir /r no Windows lista ADS ocultos como :Zone.Identifier ou payloads anexados.' },
      { item: 'Resiliência', featureA: 'APFS/ext4/NTFS: CoW ou Journaling', featureB: 'FAT32/exFAT: sem journaling', examTrap: 'Remoção abrupta de disco exFAT/FAT32 corrompe facilmente a tabela de alocação.' },
    ],
    practicalExample:
      'Em perícia NTFS, cruzar `$MFT` (`$SI` vs. `$FN`) com `$UsnJrnl:$J` permite provar criação, renomeação ou tentativa de *timestomping* mesmo após o utilizador apagar o ficheiro.',
  },
  {
    id: 'area1-m4',
    title: '1.4 Administração Linux, Windows Server e Registo do Windows',
    summary:
      'Operação diária, auditoria de eventos e localização exata de hives e artefactos persistentes do Registo do Windows.',
    keyConcepts: [
      'Linux: FHS (/etc, /var, /proc, /sys), systemd (units, targets, journalctl), PAM, sudoers, ACLs POSIX, SELinux (MAC por contextos) vs. AppArmor (MAC por caminhos), LVM (PV/VG/LV + snapshots) e auditd.',
      'Windows Server: Server Core reduz superfície de ataque; gestão remota via PowerShell/WinRM; Event Logs EVTX (4624 logon OK, 4625 falha, 4688 criação de processo, 4720 criação de conta, 4104 PowerShell Script Block); SMB 3.1.1 com assinatura e encriptação obrigatórias.',
      'Registo do Windows — 5 raízes lógicas (HKLM, HKCU, HKCR, HKU, HKCC) apoiadas em hives binários em disco: C:\\Windows\\System32\\config\\{SAM, SECURITY, SOFTWARE, SYSTEM, DEFAULT} e por utilizador em NTUSER.DAT + UsrClass.dat (mais Amcache.hve).',
      'Chaves forenses de referência: Run/RunOnce (persistência), Services (serviços/drivers), USBSTOR e MountedDevices (dispositivos USB), UserAssist (execução em ROT13), Shimcache/AppCompatCache e BAM/DAM (evidência de execução), Shellbags (navegação em pastas).',
    ],
    protocolsAndStandards: ['FHS 3.0 & systemd', 'SELinux / AppArmor (MAC)', 'Windows EVTX & Sysmon', 'SMB 3.1.1 (AES-256-GCM)'],
    comparisonRows: [
      { item: 'Controlo Obrigatório', featureA: 'SELinux: rótulos de segurança nos inodes', featureB: 'AppArmor: perfis baseados em caminhos', examTrap: 'Copiar um ficheiro no Linux altera/herda contexto SELinux; mv preserva o contexto original.' },
      { item: 'Hives de Execução', featureA: 'NTUSER.DAT: por utilizador (HKCU)', featureB: 'SYSTEM/SOFTWARE/SAM: nível de máquina (HKLM)', examTrap: 'HKCR é uma vista combinada (HKLM\\SOFTWARE\\Classes + HKCU\\SOFTWARE\\Classes), não é um hive isolado em disco.' },
    ],
    practicalExample:
      'Para investigar uma suspeita de ligação USB não autorizada num Windows, correlaciona-se `HKLM\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR` (n.º série/modelo) com `MountedDevices` e o evento `setupapi.dev.log` (data/hora da primeira instalação).',
  },
  {
    id: 'area1-m5',
    title: '1.5 Active Directory (AD DS), Kerberos e Group Policy (GPO)',
    summary:
      'Estrutura lógica/física, papéis FSMO, fluxo completo Kerberos v5, precedência LSDOU e arquitetura defensiva Tiering.',
    keyConcepts: [
      'Hierarquia lógica: Floresta (fronteira de segurança) → Domínio (fronteira de replicação/política) → Unidade Organizacional (OU, delegação e GPO) → Objetos. Base de dados em C:\\Windows\\NTDS\\NTDS.dit (ESE/Jet).',
      '5 Papéis FSMO: Schema Master e Domain Naming Master (por floresta); PDC Emulator (sincronização de relógio, passwords, bloqueios), RID Master e Infrastructure Master (por domínio).',
      'Kerberos v5 (UDP/TCP 88): AS-REQ/REP emite TGT (cifrado com chave krbtgt) → TGS-REQ/REP emite Service Ticket (cifrado com hash da conta do serviço/SPN) → AP-REQ ao serviço. Exige relógio sincronizado (skew máx. 5 min por omissão!).',
      'Ordem de aplicação GPO (LSDOU): Local → Site → Domain → OU (pai → filha). A última política aplicada vence em caso de conflito, exceto se Enforced (Link Enabled + Enforced sobrepõe Block Inheritance). Computer Configuration vence sobre User Configuration exceto em Loopback Merge/Replace.',
      'Modelo de Tiering: Tier 0 (Domain Controllers, Entra Connect, PKI, PAM), Tier 1 (Servidores/Apps), Tier 2 (Workstations). Bloqueia reutilização de credenciais privilegiadas em endpoints de menor confiança.',
    ],
    protocolsAndStandards: ['RFC 4120 (Kerberos v5)', 'LDAPv3 / LDAPS (389/636)', 'DFSR (SYSVOL)', 'MS-GPOL (Group Policy)'],
    comparisonRows: [
      { item: 'Autenticação AD', featureA: 'Kerberos: bilhetes assinados, mútuo, exige SPN', featureB: 'NTLM: challenge-response legado, sem mútuo', examTrap: 'Aceder a uma partilha por IP em vez de FQDN faz fallback automático para NTLM!' },
      { item: 'Exceção GPO', featureA: 'Block Inheritance (na OU)', featureB: 'Enforced (no link superior)', examTrap: 'Enforced prevalece sempre sobre Block Inheritance.' },
    ],
    practicalExample:
      'Se um utilizador reportar falha súbita de autenticação Kerberos com erro `KRB_AP_ERR_SKEW`, verifique imediatamente o sincronismo NTP entre o posto, o servidor de recursos e o PDC Emulator.',
  },
  {
    id: 'area1-m6',
    title: '1.6 Virtualização, Containers e Cloud Computing',
    summary:
      'Diferenças rigorosas entre hipervisores Tipo 1/Tipo 2, namespaces e cgroups v2, microVMs e modelos IaaS/PaaS/SaaS/Responsabilidade Partilhada.',
    keyConcepts: [
      'Hipervisor Tipo 1 (bare-metal: ESXi, Hyper-V, KVM/Proxmox) executa diretamente no hardware com VT-x/AMD-V e EPT/NPT; Tipo 2 (hosted: VirtualBox, VMware Workstation) executa sobre um SO anfitrião.',
      'Contentores (Docker/Podman/containerd): partilham o kernel do host! Isolamento de visibilidade por Linux Namespaces (pid, net, mnt, ipc, uts, user, cgroup); limitação de CPU/RAM/I/O por cgroups v2; sistema de ficheiros em camadas imutáveis (OverlayFS).',
      'MicroVMs (Firecracker, Kata Containers): combinam arranque sub-segundo com isolamento forte de kernel virtualizado por carga de trabalho.',
      'Cloud Computing (NIST SP 800-145): 5 características essenciais (self-service, amplo acesso, resource pooling, elasticidade rápida, serviço medido), 3 modelos de serviço (IaaS, PaaS, SaaS) e 4 de implementação (Pública, Privada, Híbrida, Comunitária).',
      'Responsabilidade Partilhada: o fornecedor cloud gere sempre a segurança DA cloud (hardware físico, rede física, hipervisor); o cliente gere a segurança NA cloud (dados, identidades, chaves e configuração correta — em IaaS também o SO e firewall).',
    ],
    protocolsAndStandards: ['OCI Image & Runtime Spec', 'NIST SP 800-145 (Cloud)', 'cgroups v2 & seccomp-bpf', 'CNI / CSI / CRI (Kubernetes)'],
    comparisonRows: [
      { item: 'Isolamento', featureA: 'VM: kernel dedicado por convidado', featureB: 'Contentor: kernel partilhado (namespaces)', examTrap: 'Nunca executar contentores com --privileged sem razão estrita: anula o isolamento face ao host.' },
      { item: 'Responsabilidade', featureA: 'IaaS: cliente gere SO, runtime e patching', featureB: 'SaaS: fornecedor gere quase tudo, cliente gere dados e IAM', examTrap: 'Mesmo em SaaS (ex.: M365), identidades, MFA, permissões e backups de dados são responsabilidade do cliente!' },
    ],
    practicalExample:
      'Para executar cargas multi-tenant não confiáveis (ex.: sandbox de análise de ficheiros suspeitos), prefira VMs isoladas ou MicroVMs (Firecracker) em vez de contentores padrão que partilham o mesmo kernel.',
  },
];

export const PEC_AREAS_META: PecAreaMeta[] = [
  {
    areaNumber: 1,
    chapterId: 'mod26-cap01',
    shortTitle: 'Sistemas, Virtualização & FS',
    title: '1 - Sistemas operativos, virtualização e sistemas de ficheiros',
    priority: 'alta-1',
    priorityLabel: 'Alta',
    objective: 'Domínio técnico aprofundado',
    keyTopics: [
      'Organização e arquitetura de computadores (x86-64/ARM64, NUMA, UEFI/Secure Boot, TPM)',
      'SO: kernel, processos/threads, escalonamento, memória virtual/TLB e I/O',
      'Sistemas de ficheiros: APFS, ext4, NTFS (MFT/USN/ADS), exFAT e FAT32',
      'Administração Linux e Windows Server; Registo do Windows (hives)',
      'Active Directory (FSMO, Kerberos) e Group Policy (LSDOU)',
      'Cloud computing, containers (namespaces/cgroups) e virtualização',
    ],
    bilingualTerms: [
      { pt: 'Chamada de sistema', en: 'System call (syscall)', note: 'Transição controlada de user-space para kernel-space.' },
      { pt: 'Troca de contexto', en: 'Context switch', note: 'Gravar estado de um processo/thread e carregar outro.' },
      { pt: 'Cópia em escrita', en: 'Copy-on-Write (CoW)', note: 'Usada em APFS, snapshots e fork() em Linux.' },
      { pt: 'Registo de alterações', en: 'Journaling / USN Journal', note: 'Garante consistência após falha súbita (ext4 jbd2, NTFS $UsnJrnl).' },
      { pt: 'Fluxo de dados alternativo', en: 'Alternate Data Stream (ADS)', note: 'Atributo nomeado adicional em NTFS (ex.: :Zone.Identifier).' },
      { pt: 'Registo principal de ficheiros', en: 'Master File Table (MFT)', note: 'Índice central de metadados e atributos residentes no NTFS.' },
      { pt: 'Manipulação temporal', en: 'Timestomping', note: 'Alteração de datas $SI em NTFS mantendo frequentemente $FN intacto.' },
      { pt: 'Acesso direto à memória', en: 'Direct Memory Access (DMA)', note: 'Transferência hardware↔RAM protegida por IOMMU.' },
      { pt: 'Arranque seguro', en: 'Secure Boot', note: 'Validação criptográfica de firmware/bootloader no UEFI.' },
      { pt: 'Buffer de tradução', en: 'Translation Lookaside Buffer (TLB)', note: 'Cache rápida de traduções página virtual → física.' },
      { pt: 'Espaço de nomes / Grupos de controlo', en: 'Namespaces / cgroups v2', note: 'Mecanismos de isolamento e quotas para contentores Linux.' },
      { pt: 'Ordem de aplicação GPO', en: 'LSDOU precedence', note: 'Local → Site → Domain → Organizational Unit.' },
      { pt: 'Bilhete de concessão de bilhetes', en: 'Ticket Granting Ticket (TGT)', note: 'Credencial temporária Kerberos assinada pela chave krbtgt.' },
      { pt: 'Falha de página grave', en: 'Major page fault', note: 'Exige leitura do armazenamento/swap para a RAM.' },
      { pt: 'Hipervisor nativo', en: 'Bare-metal / Type 1 Hypervisor', note: 'Executa diretamente sobre o hardware (KVM, ESXi, Hyper-V).' },
      { pt: 'Enclausuramento / Ramificação', en: 'Hive (Windows Registry)', note: 'Ficheiro binário de suporte a parte do Registo (SYSTEM, NTUSER.DAT).' },
    ],
    reviewQuestions: [
      {
        question: 'Qual a diferença crítica entre um ficheiro apagado num HDD mecânico e num SSD NVMe com TRIM ativo?',
        expectedAnswer: 'Num HDD apenas o ponteiro/registo na MFT ou inode é marcado como livre, permanecendo os dados até serem sobrescritos; num SSD com TRIM/UNMAP e garbage collection, os blocos libertados podem ser fisicamente zerados rapidamente pelo controlador, dificultando ou impedindo a recuperação (carving).',
      },
      {
        question: 'Porque é que comparar os atributos $STANDARD_INFORMATION ($SI) e $FILE_NAME ($FN) no NTFS é valioso numa investigação forense?',
        expectedAnswer: 'O atributo $SI é facilmente alterado por APIs padrão de utilizador (ex.: técnicas de timestomping), enquanto o atributo $FN é gerido exclusivamente pelo kernel/sistema de ficheiros, revelando muitas vezes inconsistências temporais.',
      },
      {
        question: 'Explique o que diferencia FAT32, exFAT, ext4, NTFS e APFS em termos de journaling e controlo de acessos.',
        expectedAnswer: 'FAT32 (limite 4 GiB-1 B) e exFAT (sem limite de 4 GiB) não têm journaling nem ACLs. ext4 (extents/inodes, jbd2) e NTFS (MFT, $LogFile/$UsnJrnl, DACL/SACL, ADS) possuem journaling e permissões granulares. APFS usa Copy-on-Write (CoW), clones, snapshots e encriptação nativa.',
      },
      {
        question: 'Qual é a ordem exata de aplicação das GPOs no Active Directory e que opção prevalece sobre "Block Inheritance"?',
        expectedAnswer: 'A ordem é LSDOU (Local → Site → Domain → OU, do nível superior ao inferior). Uma ligação GPO marcada como "Enforced" (Forçada) prevalece sempre sobre "Block Inheritance".',
      },
      {
        question: 'Porque se afirma que um contentor Docker oferece menos isolamento do que uma Máquina Virtual?',
        expectedAnswer: 'Porque os contentores partilham o kernel do sistema operativo anfitrião (isolados por namespaces e cgroups), enquanto cada VM executa o seu próprio kernel isolado por extensões de virtualização de hardware (VT-x/AMD-V).',
      },
      {
        question: 'Em Kerberos v5, qual é o papel do KDC (Key Distribution Center) e que erro ocorre se o relógio divergir mais de 5 minutos?',
        expectedAnswer: 'O KDC (alojado no Domain Controller) executa o AS (emite o TGT) e o TGS (emite Service Tickets com base no TGT). Desvios horários superiores a 5 minutos geram falha de autenticação (KRB_AP_ERR_SKEW) para impedir ataques de repetição (replay).',
      },
    ],
  },
  {
    areaNumber: 2,
    chapterId: 'mod26-cap02',
    shortTitle: 'Redes Informáticas',
    title: '2 - Redes informáticas',
    priority: 'alta-1',
    priorityLabel: 'Alta',
    objective: 'Domínio técnico aprofundado',
    keyTopics: [
      'Modelos TCP/IP e OSI (encapsulamento e PDU)',
      'VLAN (802.1Q), switching, Ethernet, STP e DAI',
      'Endereçamento IPv4 (RFC 1918/CGNAT) e IPv6 (GUA/LLA/ULA/SLAAC)',
      'Routing estático (LPM) e dinâmico (OSPF/SPF e BGP/RPKI)',
      'TCP, UDP e QUIC (HTTP/3, zero HoL blocking)',
      'HTTP, DNS/DNSSEC, DHCP (DORA) e Email (SPF/DKIM/DMARC)',
      'Wi-Fi (IEEE 802.11 / WPA3), VPN (IPsec/WireGuard) e NAT',
      'Packet capture (SPAN/TAP/BPF) e análise PCAP',
    ],
    bilingualTerms: [
      { pt: 'Correspondência de prefixo mais longo', en: 'Longest Prefix Match (LPM)', note: 'Critério primário na decisão da tabela de encaminhamento.' },
      { pt: 'Bloqueio início-de-fila', en: 'Head-of-Line (HoL) blocking', note: 'Mitigado entre streams no protocolo QUIC.' },
      { pt: 'Espelhamento / Derivação de porta', en: 'SPAN / Network TAP', note: 'TAP passivo evita perda de pacotes em captura forense.' },
      { pt: 'Trama etiquetada', en: 'Tagged Frame (IEEE 802.1Q)', note: 'Insere VLAN ID de 12 bits em portas trunk.' },
    ],
    reviewQuestions: [
      { question: 'Como resolve o QUIC o Head-of-Line blocking de transporte existente no TCP?', expectedAnswer: 'Operando sobre UDP com TLS 1.3 integrado e streams multiplexados independentes, a perda de um pacote atrasa apenas o stream afetado e não os restantes.' },
      { question: 'Qual a diferença entre SPF, DKIM e DMARC na segurança de correio eletrónico?', expectedAnswer: 'SPF valida IPs autorizados no DNS; DKIM assina criptograficamente a mensagem; DMARC define alinhamento e política (none/quarantine/reject) mais relatórios.' },
    ],
  },
  {
    areaNumber: 3,
    chapterId: 'mod26-cap03',
    shortTitle: 'Cibersegurança',
    title: '3 - Cibersegurança',
    priority: 'alta-1',
    priorityLabel: 'Alta',
    objective: 'Domínio técnico aprofundado',
    keyTopics: [
      'Princípios CIA, Autenticidade, Não-Repúdio e Zero Trust',
      'Hash (SHA-256/3, Argon2id), AEAD (AES-GCM/ChaCha20) e Assimétrica/PQC',
      'Certificados X.509v3, PKI, CRL/OCSP/CT Logs e ACME',
      'MFA FIDO2/WebAuthn, OAuth 2.1/OIDC, RBAC/ABAC/ReBAC',
      'Segmentação, NGFW, WAF e IDS/IPS (Suricata/Zeek)',
      'OWASP Top 10, malware (defesa/YARA), TTPs (ATT&CK), IR e Risco',
    ],
    bilingualTerms: [
      { pt: 'Cifragem autenticada', en: 'AEAD (Authenticated Encryption)', note: 'Confidencialidade e integridade numa só primitiva (AES-GCM).' },
      { pt: 'Não-repúdio', en: 'Non-repudiation', note: 'Garantido por assinatura digital com chave privada exclusiva.' },
      { pt: 'Cadeia de custódia', en: 'Chain of custody', note: 'Registo cronológico e íntegro (hash) de cada acesso/transferência da prova.' },
      { pt: 'Técnicas nativas do sistema', en: 'Living-off-the-Land (LOLBins)', note: 'Uso abusivo de binários legítimos do SO para evasão.' },
    ],
    reviewQuestions: [
      { question: 'Porque nunca se deve armazenar palavras-passe apenas com SHA-256 simples?', expectedAnswer: 'SHA-256 é desenhado para ser extremamente rápido, permitindo força bruta massiva em GPUs. Deve usar-se uma KDF lenta e resistente a memória (Argon2id, scrypt ou bcrypt) com salt único.' },
      { question: 'Indique as fases do ciclo de resposta a incidentes segundo o NIST SP 800-61.', expectedAnswer: 'Preparação → Deteção e Análise → Contenção, Erradicação e Recuperação → Atividade Pós-Incidente (Lições Aprendidas).' },
    ],
  },
  {
    areaNumber: 4,
    chapterId: 'mod26-cap04',
    shortTitle: 'Telecomunicações',
    title: '4 - Telecomunicações',
    priority: 'alta-2',
    priorityLabel: 'Alta',
    objective: 'Conhecimentos técnicos e aplicação prática',
    keyTopics: [
      'Espetro, Nyquist, Shannon-Hartley, multiplexagem e modulação',
      'Transporte ótico (OTN/DWDM/MPLS) e acesso fixo (GPON/XGS-PON)',
      '2G–5G SA: SS7, Diameter, SBA, IMEI, IMSI, MSISDN, SUPI/SUCI',
      'IMS, VoLTE/VoNR, SIP/SDP/RTP/SRTP',
      'PMR / TETRA e SIRESP (TMO/DMO, TDMA 4 slots, 380–400 MHz)',
      'Dados de base vs. dados de tráfego (CDR/IPDR/CGNAT)',
      'Lawful Interception: ETSI/3GPP (ADMF, POI, MDF, HI1/HI2/HI3, LEMF)',
    ],
    bilingualTerms: [
      { pt: 'Interceção legal', en: 'Lawful Interception (LI)', note: 'Requer autorização judicial válida e interfaces HI1/HI2/HI3.' },
      { pt: 'Informação relacionada com a interceção', en: 'Intercept Related Information (IRI)', note: 'Metadados de sinalização entregues via interface HI2.' },
      { pt: 'Conteúdo da comunicação', en: 'Content of Communication (CC)', note: 'Áudio/dados efetivos entregues via interface HI3.' },
      { pt: 'Modo de operação direta', en: 'Direct Mode Operation (DMO)', note: 'Comunicação TETRA terminal-a-terminal sem estação-base.' },
    ],
    reviewQuestions: [
      { question: 'Que diferença existe entre IMEI, IMSI, MSISDN e SUPI?', expectedAnswer: 'IMEI identifica o equipamento físico (15 dígitos Luhn); IMSI identifica o assinante/SIM em 2G–4G; MSISDN é o número telefónico E.164 marcável; SUPI substitui o IMSI no 5G e viaja sempre cifrado no rádio como SUCI.' },
      { question: 'Porque é indispensável indicar a porta de origem em pedidos IPDR atrás de CGNAT?', expectedAnswer: 'Porque milhares de clientes partilham o mesmo IPv4 público simultaneamente; apenas a combinação (IP público + porta de origem + protocolo + timestamp UTC exato) identifica univocamente o subscritor.' },
    ],
  },
  {
    areaNumber: 5,
    chapterId: 'mod26-cap05',
    shortTitle: 'Software, BD & SI',
    title: '5 - Desenvolvimento de software, bases de dados e sistemas de informação',
    priority: 'alta-2',
    priorityLabel: 'Alta',
    objective: 'Conhecimentos técnicos e aplicação prática',
    keyTopics: [
      'Arquitetura de SI, C4/TOGAF, ADRs e modelação ER/3FN/Dimensional',
      'SQL, ACID, MVCC, Oracle (CDB/PDB, PL/SQL, Undo/Redo) e NoSQL',
      'Estruturas de dados, algoritmos e complexidade Big-O',
      'TypeScript, Java, Python, PHP e web (HTML/CSS/JS)',
      'XML/XSD/XXE, JSON/OpenAPI, REST/GraphQL/gRPC/SOAP',
      'Gestão de projetos e ITSM/ITIL 4 (Service Desk, Incidentes vs. Problemas)',
    ],
    bilingualTerms: [
      { pt: 'Gestão de causa raiz', en: 'Root Cause Analysis (RCA)', note: 'Objetivo central da Gestão de Problemas em ITIL 4.' },
      { pt: 'Base de dados de erros conhecidos', en: 'Known Error Database (KEDB)', note: 'Acelera contornos (workarounds) no Service Desk.' },
      { pt: 'Controlo de concorrência multiversão', en: 'MVCC', note: 'Evita bloqueios de leitura por escrita em SGBDR modernos.' },
    ],
    reviewQuestions: [
      { question: 'Distinguir Gestão de Incidentes de Gestão de Problemas segundo o ITIL 4.', expectedAnswer: 'Gestão de Incidentes foca-se em restaurar o serviço o mais depressa possível (mesmo com workaround). Gestão de Problemas investiga a causa raiz (RCA) de incidentes graves/recorrentes para os eliminar permanentemente.' },
      { question: 'Qual o risco específico de fazer parse descuidado de XML recebido de terceiros?', expectedAnswer: 'Ataque XXE (XML External Entity), que pode permitir leitura de ficheiros locais, SSRF ou negação de serviço se as entidades externas não forem desativadas.' },
    ],
  },
  {
    areaNumber: 6,
    chapterId: 'mod26-cap06',
    shortTitle: 'Inteligência & OSINT',
    title: '6 - Inteligência de dados e OSINT (Open Source Intelligence)',
    priority: 'alta-2',
    priorityLabel: 'Alta',
    objective: 'Conhecimentos técnicos e aplicação prática',
    keyTopics: [
      'Ciclo de produção de informações e código NATO/Almirantado (A–F / 1–6)',
      'SATs: ACH, Key Assumptions Check, Red Team e cronologias',
      'Limpeza, resolução de entidades, estatística descritiva e visualização',
      'Link analysis (Degree, Betweenness, Louvain) e conceitos de ML',
      'OSINT: geolocalização de imagens (sombras/satélite) e redes sociais',
    ],
    bilingualTerms: [
      { pt: 'Análise de hipóteses concorrentes', en: 'Analysis of Competing Hypotheses (ACH)', note: 'Procura refutar hipóteses em vez de confirmar a favorita.' },
      { pt: 'Centralidade de intermediação', en: 'Betweenness Centrality', note: 'Identifica nós-ponte entre comunidades num grafo.' },
      { pt: 'Requisito prioritário de informações', en: 'Priority Intelligence Requirement (PIR)', note: 'Guia a recolha na fase de planeamento do ciclo.' },
    ],
    reviewQuestions: [
      { question: 'Porque se utiliza a mediana e o IQR em vez da média e desvio-padrão na presença de outliers?', expectedAnswer: 'A média e o desvio-padrão são altamente distorcidos por valores extremos, enquanto a mediana e o intervalo interquartil (IQR = Q3 − Q1) são estatísticas robustas.' },
      { question: 'No código Almirantado/NATO, o que significa a classificação "B2"?', expectedAnswer: 'Fonte normalmente fiável (B) e informação provavelmente verdadeira (2) — dois eixos avaliados de forma independente.' },
    ],
  },
  {
    areaNumber: 7,
    chapterId: 'mod26-cap07',
    shortTitle: 'Eletrónica, RF & SDR',
    title: '7 - Eletrónica, captação e sinal',
    priority: 'media',
    priorityLabel: 'Média',
    objective: 'Domínio dos conceitos e terminologia',
    keyTopics: [
      'Leis Ohm/Kirchhoff, circuitos analógicos, filtros e Op-Amps',
      'Microcontroladores (STM32/ESP32), UART/SPI/I²C/CAN e lógica digital',
      'Baterias (Li-Ion/LiFePO₄/BMS), LDO vs. Buck/Boost',
      'Sensores, antenas (50 Ω, VSWR), propagação/Fresnel e FSPL',
      'Análise de espetro (RBW/Waterfall) e SDR (amostragem I/Q)',
      'Captação A/V, design PCB e metalomecânica CNC de precisão',
    ],
    bilingualTerms: [
      { pt: 'Relação de onda estacionária', en: 'VSWR (Voltage Standing Wave Ratio)', note: 'Ideal < 1,5:1 para bom casamento antena↔linha 50 Ω.' },
      { pt: 'Largura de banda de resolução', en: 'Resolution Bandwidth (RBW)', note: 'Define capacidade de separar sinais próximos no analisador de espetro.' },
      { pt: 'Amostragem em quadratura', en: 'I/Q Sampling (In-phase / Quadrature)', note: 'Base do SDR para preservar amplitude e fase.' },
    ],
    reviewQuestions: [
      { question: 'Qual a principal vantagem e desvantagem de um regulador LDO face a um conversor Buck?', expectedAnswer: 'O LDO tem baixíssimo ruído/ripple (ótimo para RF/áudio), mas desperdiça a diferença de tensão em calor. O Buck é muito mais eficiente (85–95%), mas gera ruído de comutação EMI.' },
    ],
  },
  {
    areaNumber: 8,
    chapterId: 'mod26-cap08',
    shortTitle: 'Segurança Física & TSCM',
    title: '8 - Segurança física e intrusão',
    priority: 'media',
    priorityLabel: 'Média',
    objective: 'Domínio dos conceitos e terminologia',
    keyTopics: [
      'Cilindros/fechaduras (EN 1303/12209) e abertura não destrutiva (conceitos defensivos)',
      'Alarmes intrusão (EN 50131 Graus 1–4, DEOL, PIR+MW, anti-masking)',
      'CCTV IP (DORI, VLAN isolada, NTP, ONVIF) e acessos (DESFire EV3, OSDP v2)',
      'Contravigilância técnica (TSCM): RF/SDR, NLJD, termografia, TDR',
    ],
    bilingualTerms: [
      { pt: 'Detetor de junção não linear', en: 'Non-Linear Junction Detector (NLJD)', note: 'Localiza semicondutores ocultos mesmo desligados.' },
      { pt: 'Contravigilância técnica', en: 'Technical Surveillance Countermeasures (TSCM)', note: 'Inspeção física, eletrónica e RF de salas sensíveis.' },
      { pt: 'Deteção / Observação / Reconhecimento / Identificação', en: 'DORI (IEC 62676-4)', note: 'Identificação exige ≥ 250 píxeis/metro.' },
    ],
    reviewQuestions: [
      { question: 'Porque consegue um NLJD detetar uma escuta ou microcâmara desligada e sem bateria?', expectedAnswer: 'Porque emite RF e analisa as harmónicas devolvidas: junções de semicondutores (díodos/transístores) produzem 2.ª harmónica dominante mesmo sem alimentação elétrica.' },
    ],
  },
  {
    areaNumber: 9,
    chapterId: 'mod26-cap09',
    shortTitle: 'Multimédia: Som & Imagem',
    title: '9 - Multimédia: som e imagem',
    priority: 'media',
    priorityLabel: 'Média',
    objective: 'Domínio dos conceitos e terminologia',
    keyTopics: [
      'Nyquist-Shannon, quantização (~6 dB/bit), dBFS e LUFS',
      'Containers (MP4/MKV/MXF) vs. codecs (H.264/HEVC/AV1/Opus/FLAC)',
      'CFR vs. VFR, ffprobe/MediaInfo, processamento de imagem e CLAHE',
      'Sistemas AV (EDID, gain staging, RT60, AEC, Dante/NDI)',
      'Filtragem de áudio (passa-alto, notch 50 Hz) e inteligibilidade',
      'Metadados (EXIF/XMP), ENF (50 Hz), PRNU e C2PA',
    ],
    bilingualTerms: [
      { pt: 'Frequência da rede elétrica', en: 'Electric Network Frequency (ENF)', note: 'Variações subtis nos 50 Hz úteis para datação/continuidade de áudio.' },
      { pt: 'Credenciais de conteúdo', en: 'C2PA Content Credentials', note: 'Manifesto criptográfico de proveniência e histórico de edição.' },
      { pt: 'Taxa de fotogramas variável', en: 'Variable Frame Rate (VFR)', note: 'Comum em telemóveis/CCTV; exige atenção na sincronização.' },
    ],
    reviewQuestions: [
      { question: 'Qual a diferença entre container e codec num ficheiro .mp4?', expectedAnswer: 'O container (.mp4) empacota as faixas de áudio, vídeo, legendas e metadados; o codec (ex.: H.264, H.265, AAC) é o algoritmo que comprime e descomprime cada fluxo.' },
    ],
  },
  {
    areaNumber: 10,
    chapterId: 'mod26-cap10',
    shortTitle: 'Geolocalização',
    title: '10 - Geolocalização',
    priority: 'media',
    priorityLabel: 'Média',
    objective: 'Domínio dos conceitos e terminologia',
    keyTopics: [
      'GNSS (GPS/Galileo OSNMA/GLONASS/BeiDou), ≥4 satélites, DOP e jamming/spoofing',
      'Posicionamento móvel: Cell-ID/Azimute, TA/RTT, OTDOA, 5G AoA/Multi-RTT e AML',
      'Geoide vs. Elipsoide (H = h − N), WGS84 (4326), PT-TM06/ETRS89 (3763), UTM e MGRS',
    ],
    bilingualTerms: [
      { pt: 'Diluição de precisão', en: 'Dilution of Precision (HDOP/PDOP)', note: 'Avalia a qualidade geométrica dos satélites visíveis.' },
      { pt: 'Autenticação de mensagem de navegação', en: 'Galileo OSNMA', note: 'Assinatura criptográfica contra spoofing GNSS.' },
      { pt: 'Avanço temporal', en: 'Timing Advance (TA)', note: 'Estima distância radial terminal↔estação-base.' },
    ],
    reviewQuestions: [
      { question: 'Porque não se deve usar o Web Mercator (EPSG:3857) para medir distâncias ou áreas reais?', expectedAnswer: 'Porque o Web Mercator distorce fortemente a escala/área com o aumento da latitude; deve usar-se projeção métrica local (ex.: PT-TM06/ETRS89 — EPSG:3763) ou cálculo geodésico elipsoidal.' },
    ],
  },
];
