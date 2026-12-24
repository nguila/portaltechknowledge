import { ChapterContent } from '../../types/knowledge';

export const module26ChaptersPart1: ChapterContent[] = [
  {
    id: 'mod26-cap01',
    number: '01',
    title: '1. Sistemas Operativos, Virtualização e Sistemas de Ficheiros',
    subtitle:
      'Arquitetura de computadores, gestão de memória/processos/armazenamento, sistemas de ficheiros (APFS, ext4, NTFS, exFAT, FAT), administração Linux e Windows Server, Registo do Windows, Active Directory/GPO e virtualização/contentores.',
    definition: [
      'A camada de **sistemas operativos, virtualização e sistemas de ficheiros** constitui a base onde executam todas as aplicações, serviços de rede, bases de dados e mecanismos de segurança. Compreendê-la em profundidade é indispensável quer para administração de infraestruturas críticas, quer para análise forense digital e resposta a incidentes.',
      'Este capítulo percorre toda a pilha desde a microarquitetura de CPU e hierarquia de memória até aos mecanismos internos de journaling/copy-on-write de cinco sistemas de ficheiros fundamentais, governação centralizada em Windows/Linux e isolamento moderno através de hipervisores, contentores e cloud computing.',
    ],
    theory: [
      'A arquitetura clássica de **Von Neumann** (dados e instruções no mesmo espaço de memória) e as variantes modernas **Harvard modificada** (caches L1i/L1d separadas) determinam o desempenho e a superfície de segurança (ex.: ataques especulativos Spectre/Meltdown). O ciclo *fetch → decode → execute → writeback* opera em pipeline superescalar com execução fora de ordem, previsão de desvios e múltiplas unidades lógicas/vetoriais.',
      'O **sistema operativo** atua como árbitro de hardware em anéis de privilégio (*Ring 0* / *EL1* para kernel vs. *Ring 3* / *EL0* para espaço de utilizador). As chamadas de sistema (*syscalls*), interrupções de hardware/software e o *MMU (Memory Management Unit)* garantem isolamento de espaços de endereçamento, paginação virtual e proteção contra acessos indevidos.',
      'A abstração de **armazenamento persistente** assenta numa hierarquia em camadas: dispositivo físico (HDD/NVMe/SSD) → tabela de partições (MBR/GPT) → gestão de volumes (LVM, RAID, Windows Storage Spaces) → sistema de ficheiros (estruturas de metadados, alocação e recuperação de consistência).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap01-sub01',
        title: 'Organização e Arquitetura de Computadores',
        content: [
          '**Unidade Central de Processamento (CPU) e ISA:** diferenças entre **x86-64 (CISC)** e **ARM64 / RISC-V (RISC)**, registos gerais e de estado, *ALU*, *FPU*, extensões vetoriais (AVX2/AVX-512, NEON/SVE), *SMP* (Symmetric Multiprocessing) e *NUMA* (Non-Uniform Memory Access) em servidores multisocket.',
          '**Hierarquia de Memória e Coerência:** registos (< 1 ns) → cache L1/L2/L3 (SRAM, protocolo de coerência **MESI/MOESI**, *cache lines* de 64 bytes) → RAM **DDR4/DDR5** (DRAM com refresh e ECC em servidores) → armazenamento **NVMe/PCIe** e **SATA**.',
          '**Barramentos, Firmware e Arranque:** *PCIe* (lanes x1/x4/x8/x16, DMA e IOMMU contra ataques DMA), transição de **BIOS/MBR** para **UEFI/GPT** com **Secure Boot** (assinatura criptográfica de bootloaders via chaves PK/KEK/db/dbx) e **TPM 2.0** (cadeia de confiança medida / *Measured Boot*).',
        ],
      },
      {
        id: 'mod26-cap01-sub02',
        title: 'Sistemas Operativos: Arquitetura, Armazenamento, Memória e Processos',
        content: [
          '**Modelos de Kernel:** **monolítico** (Linux, FreeBSD — elevado desempenho com módulos carregáveis no espaço de kernel), **híbrido** (Windows NT/Server, macOS XNU — subsistemas e camadas bem definidas) e **microkernel** (QNX, seL4 — serviços críticos em espaço de utilizador para isolamento formal).',
          '**Processos, Threads e Escalonamento:** ciclo de vida (*New, Ready, Running, Blocked, Terminated/Zombie*), **PCB/EPROCESS**, troca de contexto (*context switch*), *threads* (partilham heap e descritores, têm pilha própria), escalonamento preemptivo (**EEVDF** no Linux 6.6+/6.18+, *Multilevel Feedback Queue* com *priority boosting* no Windows) e primitivas de sincronização (*mutex, spinlock, semaphore, futex*) prevenindo *race conditions* e *deadlocks*.',
          '**Gestão de Memória Virtual:** paginação (páginas típicas de 4 KiB, *Huge Pages* de 2 MiB / 1 GiB), **TLB** (*Translation Lookaside Buffer*), *page tables* multinível (4 ou 5 níveis em x86-64), *page faults* (minor vs. major), *copy-on-write* em `fork()`, *swap/pagefile*, **OOM Killer** (Linux) e proteções de segurança (**ASLR, DEP/NX, SMEP/SMAP, Stack Canaries, CFI**).',
          '**Armazenamento e I/O:** *VFS* (Linux) e *I/O Manager* (Windows), *page cache* / *buffer cache*, *direct I/O*, filas assíncronas (**io_uring** no Linux, **IOCP** no Windows), *TRIM/UNMAP* em SSDs (relevante para forense, pois apaga blocos libertados) e *write barriers/fsync* para durabilidade ACID.',
        ],
      },
      {
        id: 'mod26-cap01-sub03',
        title: 'Sistemas de Ficheiros: APFS, ext4, NTFS, exFAT e FAT',
        content: [
          '**APFS (Apple File System — macOS/iOS):** concebido para flash/SSD com **Copy-on-Write (CoW)** em árvores B, *space sharing* entre volumes no mesmo *container*, **clones** instantâneos, **snapshots** nativos, encriptação nativa por ficheiro/volume (FileVault/AES-XTS com chaves distintas) e *checksums* de metadados (não de dados de utilizador). Em forense, snapshots e *purgeable space* retêm frequentemente artefactos históricos.',
          '**ext4 (Fourth Extended Filesystem — Linux):** evolução do ext3 com **extents** (intervalos contíguos de blocos em vez de listas indiretas), **journaling** (`journal`, `ordered` por omissão, `writeback`) em `jbd2`, *inodes* (permissões POSIX, UID/GID, timestamps MACB: `mtime`, `atime`, `ctime`, `crtime`), *delayed allocation*, *HTree* para diretórios grandes e *xattrs* (para ACLs e rótulos SELinux). Recuperação de ficheiros apagados depende da não reutilização dos blocos e da análise do journal.',
          '**NTFS (New Technology File System — Windows):** estruturado em torno da **MFT (Master File Table)**, onde cada ficheiro/diretório é um registo (normalmente 1024 bytes). Ficheiros pequenos residem diretamente na MFT (*resident attributes*). Suporta **ACLs granulares (DACL/SACL)**, **Alternate Data Streams (ADS)** (ex.: `Zone.Identifier` que guarda a origem de downloads, mas também usado para ocultar payloads), **USN Journal (`$UsnJrnl`)**, **`$LogFile`**, *Volume Shadow Copies (VSS)*, encriptação **EFS**, compressão LZNT1 e *reparse points* (symlinks/junctions).',
          '**exFAT e FAT (FAT12/FAT16/FAT32):** sistemas simples, sem *journaling*, sem ACLs e sem encriptação nativa, amplamente usados em pens USB, cartões SD e câmaras. **FAT32** usa tabela de alocação ligada (*FAT*), limite de **4 GiB - 1 byte** por ficheiro e nomes longos **LFN**; **exFAT** remove o limite de 4 GiB (ficheiros até exabytes), utiliza bitmap de espaço livre e entradas de diretório *File/Stream/Name* contíguas, sendo altamente compatível entre Windows, macOS e Linux.',
        ],
      },
      {
        id: 'mod26-cap01-sub04',
        title: 'Administração de Sistemas Linux e Windows Server; Registo do Windows',
        content: [
          '**Administração Linux (RHEL/Ubuntu/Debian):** *FHS* (`/etc`, `/var`, `/proc`, `/sys`, `/opt`), **systemd** (`systemctl`, `journalctl`, *units*, *timers*, *targets*), gestão de utilizadores/grupos/PAM/sudoers, permissões `rwx`/SUID/SGID/Sticky Bit/ACLs POSIX, controlo obrigatório **SELinux** ou **AppArmor**, gestores de pacotes (`apt`, `dnf`), *LVM* (PV/VG/LV + snapshots), `cron`, `sshd` com chaves Ed25519 e monitorização (`top`, `htop`, `vmstat`, `iostat`, `ss`, `auditd`).',
          '**Administração Windows Server (2022/2025):** gestão via **PowerShell**, *Windows Admin Center* e *Server Core* (menor superfície de ataque). Funções centrais: AD DS, DNS, DHCP, DFS/SMB 3.1.1 (com encriptação e *SMB Signing*), IIS, Hyper-V, *Failover Clustering*, **WinRM/PowerShell Remoting**, **Event Viewer / Event Logs (EVTX)** (Security `4624/4625/4688/4720`, System, PowerShell `4104`, Sysmon) e **AppLocker/WDAC** (Application Control for Business).',
          '**Registo do Windows (Windows Registry):** base de dados hierárquica de configuração persistente organizada em **hives** binários em disco: `HKLM\\SAM`, `HKLM\\SECURITY`, `HKLM\\SOFTWARE`, `HKLM\\SYSTEM` (em `C:\\Windows\\System32\\config\\`) e `HKCU` (`NTUSER.DAT` + `UsrClass.dat` por utilizador), mais `Amcache.hve` e `BCD`. Na administração permite afinar políticas/serviços; em forense e IR revela persistência (`Run`/`RunOnce`, `Services`), execução (`UserAssist`, `Shimcache/AppCompatCache`, `BAM/DAM`), dispositivos USB (`USBSTOR`/`MountedDevices`) e atividade de utilizador (`Shellbags`, `RecentDocs`, `MRU`).',
        ],
      },
      {
        id: 'mod26-cap01-sub05',
        title: 'Active Directory (AD DS) e Group Policy (GPO)',
        content: [
          '**Arquitetura AD DS:** estrutura lógica (**Floresta → Domínio → Unidade Organizacional [OU] → Objetos**: utilizadores, computadores, grupos) e física (**Sites**, *Subnets* e *Domain Controllers* com base de dados `NTDS.dit` baseada em ESE/Jet e replicação *multimaster* via RPC/KCC). Suporta **Global Catalog**, funções **FSMO** (Schema Master, Domain Naming Master, PDC Emulator, RID Master, Infrastructure Master) e **SYSVOL** (partilhado via DFSR).',
          '**Autenticação e Delegação:** protocolo **Kerberos v5** (AS-REQ/REP → TGT, TGS-REQ/REP → Service Ticket, SPN, *krbtgt*), **NTLM** (legado, a desativar sempre que possível), **LDAP/LDAPS** (389/636) e modelo **Tiering (Tier 0 / Tier 1 / Tier 2)** ou *Enterprise Access Model* para impedir movimentos laterais para Domain Admins.',
          '**Group Policy Objects (GPO):** mecanismo de configuração e *hardening* centralizado aplicado segundo a ordem **LSDOU** (*Local → Site → Domain → OU*, da mãe para a filha). Distingue **Computer Configuration** e **User Configuration**, com suporte para *Enforced*, *Block Inheritance*, *Security Filtering*, *WMI Filtering* e **Group Policy Preferences (GPP)**. Ficheiros `GPT` vivem em `SYSVOL` e metadados `GPC` em AD; em ambientes híbridos complementa-se com **Microsoft Entra ID** e **Intune (CSP/MDM)**.',
        ],
      },
      {
        id: 'mod26-cap01-sub06',
        title: 'Cloud Computing, Containers e Virtualização',
        content: [
          '**Virtualização por Hipervisor:** **Tipo 1 (*Bare-metal*)** como ESXi, Hyper-V, Proxmox VE/KVM e Xen — executa diretamente sobre hardware com extensões VT-x/AMD-V e *EPT/NPT*; **Tipo 2 (*Hosted*)** como VirtualBox/VMware Workstation. Benefícios: isolamento forte de kernel, snapshots, migração a quente (*live migration*), alta disponibilidade e *overcommit* controlado de CPU/RAM.',
          '**Contentores e Orquestração:** partilham o **kernel do anfitrião**, oferecendo isolamento através de **namespaces** (`pid`, `net`, `mnt`, `uts`, `ipc`, `user`, `cgroup`) e limites de recursos via **cgroups v2**. Imagens OCI em camadas (*OverlayFS*) garantem arranque em milissegundos e imutabilidade; **Docker/Podman/containerd** gerem execução local e **Kubernetes** orquestra escala, *scheduling*, rede CNI e auto-recuperação. MicroVMs (**Firecracker, Kata Containers**) combinam a velocidade de contentores com isolamento de kernel de VM.',
          '**Cloud Computing:** modelos de serviço (**IaaS, PaaS, SaaS, FaaS/Serverless**), modelos de implementação (**Pública, Privada, Híbrida, Multicloud, Soberana**), modelo de **Responsabilidade Partilhada**, *Infrastructure as Code* (Terraform/OpenTofu/Ansible) e diferenças entre execução efémera (*stateless*) e persistência desacoplada (*Object Storage S3*, *Block*, *File*).',
        ],
      },
    ],
    architecture: {
      description: [
        'A arquitetura de execução moderna empilha camadas de abstração: do silício (CPU/MMU/RAM/NVMe) ao firmware seguro (UEFI/TPM), ao kernel/hipervisor, aos sistemas de ficheiros e finalmente aos processos isolados em VMs ou contentores geridos por diretórios centralizados (AD/Entra ID).',
        'Cada fronteira (anel de privilégio, VM boundary, namespace, ACL, TPM PCR) representa simultaneamente um mecanismo de isolamento e um ponto crítico de recolha de evidência operacional ou forense.',
      ],
      components: [
        {
          name: 'Hardware & Firmware (UEFI/TPM 2.0)',
          role: 'Raiz de confiança e execução física',
          details: 'CPU (x86-64/ARM64), MMU/IOMMU, RAM ECC, NVMe e Secure Boot garantem integridade antes do arranque do SO.',
        },
        {
          name: 'Kernel / Hipervisor (KVM, Hyper-V, NT, Linux)',
          role: 'Arbitragem de privilégios e recursos',
          details: 'Escalonamento de threads, memória virtual, I/O assíncrono, syscalls e extensões de virtualização VT-x/AMD-V.',
        },
        {
          name: 'Camada de Sistemas de Ficheiros',
          role: 'Persistência, consistência e metadados',
          details: 'APFS (CoW), ext4 (extents/jbd2), NTFS (MFT/USN/ADS) e FAT/exFAT (portabilidade sem journaling).',
        },
        {
          name: 'Identidade & Política Central (AD DS / GPO / PAM)',
          role: 'Governação de endpoints e utilizadores',
          details: 'Kerberos, LDAP, LSDOU, Registo do Windows, systemd/SELinux e auditoria centralizada (EVTX/auditd).',
        },
      ],
      diagramId: 'linux-systemd-processes',
    },
    usageExamples: [
      'Auditoria de integridade de um servidor Linux: verificar `systemctl --failed`, utilizadores com UID 0, permissões SUID inesperadas, pontos de montagem e saúde NVMe/LVM.',
      'Triagem forense rápida em Windows Server: exportar `Security.evtx`, `System.evtx`, `Microsoft-Windows-PowerShell/Operational.evtx`, hives `SYSTEM`/`SOFTWARE`/`SAM`/`NTUSER.DAT`, `$MFT` e `$UsnJrnl`.',
      'Aplicação de hardening AD DS via GPO segundo a ordem LSDOU: desativar SMBv1/LLMNR/NetBIOS, ativar *SMB Signing*, configurar *PowerShell Script Block Logging* e isolar contas de administração em OUs Tier 0.',
      'Consolidação de serviços legados com KVM/Proxmox para isolamento forte e migração de APIs stateless para contentores OCI rootless com cgroups v2 e read-only root filesystem.',
    ],
    codeExamples: [
      {
        title: 'Diagnóstico Linux: Kernel, Memória, Processos, Discos e Ficheiros',
        language: 'bash',
        code: `# Arquitetura, kernel, CPU/NUMA e memória virtual
uname -a && lscpu | grep -E "Model name|Architecture|CPU\\(s\\)|NUMA"
free -h && vmstat 1 5

# Sistemas de ficheiros, UUIDs, blocos, extents e uso de inodes
lsblk -f
df -hT && df -i

# Processos, descritores, systemd e eventos de auditoria recentes
ps auxf --sort=-%mem | head -n 15
systemctl list-units --type=service --state=failed
journalctl -p err..emerg -n 40 --no-pager

# Verificar atributos estendidos, SUID e integridade de ficheiro
stat /etc/passwd
find / -xdev -perm -4000 -type f 2>/dev/null`,
        explanation:
          'Comandos nativos essenciais para inspecionar a pilha Linux desde a arquitetura de CPU e memória virtual até à camada de sistemas de ficheiros, inodes e serviços geridos por systemd.',
      },
      {
        title: 'Windows Server PowerShell: Registo, AD DS, GPO e Eventos Críticos',
        language: 'powershell',
        code: `# Consultar persistência comum no Registo do Windows (HKLM / HKCU)
Get-ItemProperty "HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"
Get-ItemProperty "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\USBSTOR\\*\\*" -ErrorAction SilentlyContinue |
  Select-Object FriendlyName, PSChildName

# Diagnóstico rápido de Active Directory e ordem/aplicação de GPOs
Get-ADDomain | Select-Object DNSRoot, DomainMode, PDCEmulator, InfrastructureMaster
Get-ADDomainController -Filter * | Select-Object HostName, Site, IsGlobalCatalog
gpresult /r /scope computer

# Eventos de segurança: Logon falhado (4625) e criação de processo (4688) nas últimas 24h
Get-WinEvent -FilterHashtable @{
  LogName   = 'Security'
  Id        = 4624, 4625, 4688, 4720
  StartTime = (Get-Date).AddHours(-24)
} -MaxEvents 50 | Select-Object TimeCreated, Id, Message`,
        explanation:
          'Scripts PowerShell seguros de leitura para auditoria de chaves de persistência no Registo do Windows, topologia AD DS, aplicação efetiva de GPOs e revisão de eventos EVTX.',
      },
    ],
    comparisonTable: {
      title: 'Comparação Técnica dos Principais Sistemas de Ficheiros',
      headers: ['Sistema', 'SO Principal', 'Arquitetura / Metadados', 'Journaling / CoW', 'Segurança / Encriptação', 'Máx. Ficheiro / Uso Típico'],
      rows: [
        ['APFS', 'macOS / iOS / iPadOS', 'Container + Árvore B + Space Sharing', 'Copy-on-Write (CoW) + Snapshots', 'FileVault nativo por ficheiro/volume (AES-XTS)', '8 EiB; SSD/NVMe Apple'],
        ['ext4', 'Linux', 'Inodes + Extents + HTree', 'Journaling jbd2 (ordered/journal/writeback)', 'POSIX rwx, ACLs, xattrs (SELinux/fscrypt)', '16 TiB; servidores/desktops Linux'],
        ['NTFS', 'Windows / Windows Server', 'MFT (Master File Table) + ADS + Reparse', 'Journaling ($LogFile + $UsnJrnl) + VSS', 'DACL/SACL granulares, EFS, BitLocker', '16 EiB (teórico); discos Windows'],
        ['exFAT', 'Multiplataforma', 'Bitmap de alocação + entradas contíguas', 'Não (risco em falha súbita)', 'Sem ACLs nem encriptação nativa', '16 EiB; cartões SD, USB > 32 GB'],
        ['FAT32', 'Legado / Multiplataforma', 'Tabela FAT ligada + LFN', 'Não', 'Sem ACLs nem encriptação nativa', '4 GiB - 1 B; partição EFI, USB/embedded'],
      ],
    },
    advantages: [
      'Domínio transversal da pilha SO + FS + virtualização permite diagnosticar gargalos de desempenho reais (CPU, TLB, page faults, I/O wait) em vez de depender de tentativa e erro.',
      'Conhecimento de estruturas internas (MFT, USN Journal, inodes, hives do Registo, EVTX) acelera investigação forense e resposta a incidentes.',
      'Separação adequada entre VMs (isolamento forte de kernel) e contentores (agilidade e densidade) otimiza custo, segurança e portabilidade.',
    ],
    limitations: [
      'Sistemas FAT/exFAT não garantem atomicidade em falhas de energia nem suportam controlo de acessos granular.',
      'Contentores partilham o kernel do anfitrião: uma vulnerabilidade de kernel pode permitir *container escape* sem mitigação adicional (seccomp, user namespaces, Kata/Firecracker).',
      'Ambientes Active Directory mal segmentados (sem Tiering) permitem escalada rápida de privilégios via Kerberoasting, delegação abusiva ou GPOs mal configuradas.',
    ],
    bestPractices: [
      'Ativar UEFI Secure Boot, TPM 2.0 e encriptação de disco completa (BitLocker, LUKS2, FileVault) em todos os endpoints e servidores físicos.',
      'Em Linux, aplicar princípio do menor privilégio, `systemd` hardening (`NoNewPrivileges`, `ProtectSystem=strict`), SELinux/AppArmor em modo enforcing e auditoria `auditd`.',
      'Em Windows Server/AD DS, adotar modelo de Tiering, desativar NTLM/SMBv1 onde viável, manter rotação periódica dupla da conta `krbtgt` e auditar alterações em GPOs.',
      'Nunca editar ou montar evidências forenses em leitura/escrita; trabalhar sempre sobre imagens adquiridas com bloqueador de escrita e validadas por SHA-256.',
    ],
    enterpriseUseCases: [
      'Governação centralizada de milhares de postos de trabalho Windows em organismos públicos via AD DS, GPO e transição híbrida para Entra ID/Intune.',
      'Plataformas de missão crítica em clusters Linux + KVM/Proxmox ou Kubernetes com armazenamento NVMe redundante.',
      'Aquisição e análise forense de discos NTFS/ext4/APFS e artefactos de Registo do Windows após incidentes de intrusão ou fraude.',
    ],
    relatedTechnologies: [
      { name: 'QEMU/KVM & Proxmox VE', relationship: 'Hipervisor open-source de Tipo 1 integrado no kernel Linux.' },
      { name: 'ZFS & Btrfs', relationship: 'Sistemas de ficheiros CoW de nova geração com checksums end-to-end e RAID integrado.' },
      { name: 'Sysmon & auditd', relationship: 'Telemetria fina de criação de processos, ficheiros, rede e alterações de Registo.' },
      { name: 'Kubernetes & containerd', relationship: 'Orquestração declarativa de contentores OCI com isolamento por namespaces/cgroups.' },
    ],
    callouts: [
      {
        variant: 'warning',
        title: 'SSDs, TRIM e Evidência Volátil',
        content:
          'Em SSDs NVMe modernos, o comando TRIM/UNMAP combinado com garbage collection pode zerar blocos eliminados em poucos segundos. Em resposta a incidentes, priorize primeiro memória RAM e ficheiros de metadados ativos (`$UsnJrnl`, `$MFT`, `journalctl`, hives abertos) antes de desligar o equipamento.',
      },
    ],
    summary: [
      'A execução segura e eficiente depende do alinhamento entre hardware (CPU/MMU/NUMA/TPM), kernel (processos, memória virtual, I/O) e sistemas de ficheiros adequados ao caso de uso.',
      'APFS, ext4 e NTFS oferecem consistência transacional e metadados ricos; FAT32/exFAT privilegiam compatibilidade à custa de resiliência e segurança.',
      'Administração robusta combina Linux (systemd/SELinux/LVM), Windows Server (PowerShell/EVTX/Registo), AD DS/GPO (Kerberos/LSDOU/Tiering) e virtualização/contentores bem isolados.',
    ],
  },
  {
    id: 'mod26-cap02',
    number: '02',
    title: '2. Redes Informáticas',
    subtitle:
      'Modelos TCP/IP e OSI, VLAN/switching/Ethernet, endereçamento IPv4/IPv6, routing estático e dinâmico (OSPF/BGP), TCP/UDP/QUIC, protocolos de aplicação (HTTP, DNS, DHCP, Email), Wi-Fi IEEE 802.11, VPN/NAT e análise de tráfego (PCAP).',
    definition: [
      'As **redes informáticas** garantem o transporte fiável, encaminhável e escalável de dados entre dispositivos, desde segmentos locais Ethernet até à interligação global de Sistemas Autónomos na Internet.',
      'O domínio profundo dos protocolos em cada camada — da trama Ethernet e etiqueta 802.1Q ao *congestion control* de TCP/QUIC, tabelas BGP e inspeção de pacotes `.pcapng` — permite projetar redes resilientes, diagnosticar falhas subtis e identificar anomalias de segurança.',
    ],
    theory: [
      'A arquitetura em camadas promove modularidade e interoperabilidade através de encapsulamento sucessivo (*Payload → Segmento/Datagrama → Pacote → Trama → Bits*). O modelo **OSI (7 camadas)** é um referencial didático e de diagnóstico (Física, Ligação de Dados, Rede, Transporte, Sessão, Apresentação, Aplicação), enquanto a pilha **TCP/IP (4 camadas)** reflete a implementação prática da Internet (Acesso à Rede, Internet, Transporte, Aplicação).',
      'O desempenho de uma rede resulta da interação entre **largura de banda** (capacidade em bps), **latência** (tempo de propagação/processamento/fila, RTT), **jitter** (variação de atraso, crítica em voz/vídeo), **perda de pacotes** e **MTU** (Maximum Transmission Unit, evitando fragmentação).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap02-sub01',
        title: 'Modelos TCP/IP e OSI: Encapsulamento e Correspondência',
        content: [
          'As camadas 5–7 do OSI (Sessão, Apresentação, Aplicação) mapeiam para a camada de **Aplicação** do TCP/IP (HTTP, DNS, TLS, SMTP, SSH). A camada 4 (**Transporte**) assegura comunicação fim-a-fim por portas (TCP, UDP, QUIC/SCTP).',
          'A camada 3 (**Rede/Internet**) gere endereçamento lógico e encaminhamento (*routing*) de pacotes IP entre sub-redes. A camada 2 (**Ligação de Dados**) trata comutação local por endereços MAC, deteção de erros (FCS/CRC-32) e VLANs. A camada 1 (**Física**) define sinais elétricos, óticos (monomodo/multimodo) ou radioelétricos.',
        ],
      },
      {
        id: 'mod26-cap02-sub02',
        title: 'VLAN, Switching e Ethernet (IEEE 802.3 / 802.1Q)',
        content: [
          '**Ethernet e Switching L2:** tramas contêm Preâmbulo, MAC destino/origem (48 bits, OUI + NIC), EtherType (`0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP, `0x8100` 802.1Q), payload (46–1500 bytes; *Jumbo Frames* até 9000 bytes) e FCS. Switches aprendem MACs dinamicamente via MAC origem e encaminham via tabela CAM.',
          '**VLAN (IEEE 802.1Q):** segmenta domínios de *broadcast* logicamente inserindo uma tag de 4 bytes (**VID** de 12 bits: 1–4094, **PCP** QoS). Distingue portas *access* (untagged) e *trunk* (tagged), requerendo **Router-on-a-Stick** ou switch **Layer 3 (SVI)** para comunicação inter-VLAN.',
          '**Prevenção de Loops e Segurança L2:** **STP/RSTP/MSTP (802.1D/w/s)** e **LACP (802.3ad)** previnem *broadcast storms* e agregam links. Controlos essenciais: **Port Security**, **DHCP Snooping**, **Dynamic ARP Inspection (DAI)**, **BPDU Guard** e **802.1X** (autenticação por porta/certificado).',
        ],
      },
      {
        id: 'mod26-cap02-sub03',
        title: 'Endereçamento IPv4 e IPv6, CIDR e Sub-redes',
        content: [
          '**IPv4 (32 bits):** notação CIDR (`/n`), VLSM (*Variable Length Subnet Mask*), gamas privadas **RFC 1918** (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), **CGNAT** (`100.64.0.0/10`), *loopback* (`127.0.0.0/8`) e *link-local* (`169.254.0.0/16`). Resolução MAC via **ARP** (vulnerável a spoofing sem DAI).',
          '**IPv6 (128 bits):** elimina NAT tradicional com endereçamento hierárquico; tipos principais: **GUA** (`2000::/3`), **LLA** (`fe80::/10`, obrigatória em cada interface), **ULA** (`fc00::/7`) e **Multicast** (`ff00::/8`, substitui broadcast). Descoberta e autoconfiguração via **NDP (ICMPv6)**, **SLAAC** (Router Advertisements + EUI-64 ou endereços aleatórios de privacidade RFC 8981) e **DHCPv6**. Em ambientes reais opera em **Dual-Stack** ou com mecanismos de transição (NAT64/DNS64).',
        ],
      },
      {
        id: 'mod26-cap02-sub04',
        title: 'Routing Estático e Dinâmico (OSPF e BGP)',
        content: [
          '**Routing Estático:** rotas configuradas manualmente com *administrative distance* (AD) baixa; ideal para ligações *stub*, rotas por omissão (`0.0.0.0/0` / `::/0`) ou políticas determinísticas. A escolha de encaminhamento segue sempre o **Longest Prefix Match (LPM)** antes de consultar AD e métrica.',
          '**OSPF (IGP Link-State — OSPFv2 IPv4 / OSPFv3 IPv6):** constrói um grafo completo da topologia (*LSDB*) através de *LSAs* trocados entre vizinhos (Hello/DBD/LSR/LSU/LSAck) e calcula a árvore de caminho mais curto com o algoritmo **Dijkstra (SPF)** usando custo baseado em largura de banda. Segmenta domínios em **Áreas** com **Área 0 (Backbone)** obrigatória.',
          '**BGP-4 (EGP Path-Vector — TCP 179):** protocolo de encaminhamento entre **Sistemas Autónomos (eBGP)** e dentro de um AS (**iBGP**, via *full mesh*, *Route Reflectors* ou *Confederations*). Decide o melhor caminho avaliando atributos (`Weight` local, `LOCAL_PREF`, `AS_PATH`, `ORIGIN`, `MED`, eBGP>iBGP). Segurança moderna exige **RPKI (ROA + ROV)** contra *route hijacking*, filtros de prefixos e **BGP Communities** para engenharia de tráfego.',
        ],
      },
      {
        id: 'mod26-cap02-sub05',
        title: 'Camada de Transporte: TCP, UDP e QUIC',
        content: [
          '**TCP (RFC 9293):** orientado à ligação, fiável e ordenado. Estabelecimento por **3-way handshake** (`SYN`, `SYN-ACK`, `ACK`), terminação (`FIN/ACK` ou `RST`), controlo de fluxo por janela deslizante (*Window Size* + *Window Scaling*), controlo de congestionamento (**CUBIC**, **BBRv2/v3**), retransmissão seletiva (**SACK**) e *PMTU Discovery*.',
          '**UDP (RFC 768):** sem ligação, cabeçalho mínimo de 8 bytes, sem retransmissão nem ordenação — ideal para VoIP/RTP, DNS, SNMP, DHCP, NTP e túneis WireGuard.',
          '**QUIC (RFC 9000 / HTTP/3):** protocolo de transporte moderno **sobre UDP/443** com **TLS 1.3 integrado** no handshake (1-RTT inicial, 0-RTT em reconexão com ressalva de *replay*), **streams multiplexados independentes** (elimina *Head-of-Line blocking* ao nível de transporte) e **Connection ID (CID)** que permite **migração transparente de ligação** (ex.: passagem Wi-Fi → 5G sem quebrar a sessão).',
        ],
      },
      {
        id: 'mod26-cap02-sub06',
        title: 'Serviços de Aplicação: HTTP, DNS, DHCP e Correio Eletrónico',
        content: [
          '**HTTP/1.1, HTTP/2 e HTTP/3:** evolução de texto sequencial para binário multiplexado (HTTP/2 sobre TCP+TLS) e QUIC (HTTP/3). Semântica *stateless* (métodos `GET/POST/PUT/PATCH/DELETE`, códigos `1xx–5xx`, cabeçalhos `Cache-Control`, `CORS`, `CSP`, `HSTS`).',
          '**DNS (UDP/TCP 53):** árvore hierárquica (Root → TLD → Autoritativo + Recursive Resolver). Registos `A`, `AAAA`, `CNAME`, `MX`, `TXT`, `NS`, `PTR`, `SRV`, `CAA`. Segurança e privacidade: **DNSSEC** (integridade via assinaturas `RRSIG/DNSKEY/DS`), **DoT (TCP/853)** e **DoH (HTTPS/443)**.',
          '**DHCP (UDP 67/68 IPv4; 546/547 IPv6):** ciclo **DORA** (*Discover, Offer, Request, Acknowledge*), *leases*, reservas por MAC e `DHCP Relay` (`ip helper-address` / Option 82) para atravessar sub-redes.',
          '**Correio Eletrónico:** **SMTP (25/587/465)** para envio/relay, **IMAP (993)** para sincronização bidirecional e **POP3 (995)** legado. Autenticação anti-spoofing obrigatória: **SPF** (IPs autorizados), **DKIM** (assinatura criptográfica do cabeçalho/corpo), **DMARC** (política `none/quarantine/reject` e relatórios) e **MTA-STS / DANE** para TLS obrigatório em trânsito.',
        ],
      },
      {
        id: 'mod26-cap02-sub07',
        title: 'Redes Sem Fios (IEEE 802.11), VPN e NAT',
        content: [
          '**IEEE 802.11 (Wi-Fi 6/6E/7):** bandas **2,4 GHz** (alcance, interferência), **5 GHz** (canais 20–160 MHz, DFS) e **6 GHz** (canais até 320 MHz no Wi-Fi 7 / 802.11be com **MLO — Multi-Link Operation**, **OFDMA** e **4096-QAM**). Segurança: **WPA3-Personal (SAE)** contra ataques de dicionário offline, **WPA3-Enterprise (802.1X/EAP-TLS)** e **PMF (802.11w)** obrigatório.',
          '**VPN (Virtual Private Networks):** **IPsec** (IKEv2 + ESP em modo túnel ou transporte, ideal para *Site-to-Site* e gateway empresarial), **WireGuard** (criptografia moderna fixa ChaCha20-Poly1305 + Curve25519, codebase mínima, elevada velocidade sobre UDP) e **TLS VPNs** (OpenVPN, ZTNA).',
          '**NAT (Network Address Translation):** **SNAT / Overload (PAT)** partilha IPv4 público entre múltiplos hosts privados; **DNAT / Port Forwarding** expõe serviços internos; **NAT Traversal** (STUN/TURN/ICE, UDP encapsulation em IPsec) resolve compatibilidade com VoIP e túneis atrás de NAT/CGNAT.',
        ],
      },
      {
        id: 'mod26-cap02-sub08',
        title: 'Packet Capture e Análise de Tráfego',
        content: [
          '**Captura:** feita via **SPAN/Port Mirroring** em switches, **TAP ótico/elétrico** passivo (ideal em produção/forense para não perder pacotes) ou localmente com `tcpdump` / `dumpcap` / **Wireshark**. Filtros de captura **BPF** (`host`, `net`, `port`, `vlan`) minimizam perda no kernel.',
          '**Análise de Tráfego (`.pcapng`):** reconstrução de fluxos TCP (`Follow TCP Stream`), deteção de problemas de rede (retransmissões, *Duplicate ACK*, *Zero Window*, `RST`, fragmentação IP/MTU), extração de metadados de TLS (**SNI**, certificado, **JA3/JA4** fingerprints) e deteção de anomalias (beaconing periódico C2, exfiltração via túnel DNS/ICMP, *ARP spoofing*). Quando há TLS 1.3 com PFS, a inspeção de payload só é possível nos endpoints ou com chaves de sessão efémeras (`SSLKEYLOGFILE`) em ambiente controlado.',
        ],
      },
    ],
    architecture: {
      description: [
        'Uma rede empresarial segmentada organiza-se em modelo hierárquico **Acesso (L2/VLAN/802.1X/Wi-Fi) → Distribuição (SVI/L3/OSPF/ACL) → Núcleo/Borda (BGP/Firewall/VPN/NAT)**.',
        'A observabilidade de tráfego assenta em TAP/SPAN direcionando cópias para sensores de análise (Zeek/Suricata/Wireshark) sem introduzir latência no caminho crítico de encaminhamento.',
      ],
      components: [
        {
          name: 'Camada de Acesso (Switches L2 & APs Wi-Fi 6E/7)',
          role: 'Conectividade e controlo de entrada',
          details: 'VLAN 802.1Q, RSTP, Port Security, DAI, DHCP Snooping e autenticação 802.1X/WPA3-Enterprise.',
        },
        {
          name: 'Camada de Distribuição / Routing Interno (OSPF)',
          role: 'Agregação e encaminhamento inter-VLAN',
          details: 'SVIs redundantes (HSRP/VRRP), áreas OSPF, QoS e políticas de filtragem este-oeste.',
        },
        {
          name: 'Borda & Interligação Externa (BGP, NAT, VPN)',
          role: 'Conectividade WAN e Internet',
          details: 'Sessões eBGP com RPKI/ROV, firewalls stateful, túneis IPsec/WireGuard e DNS/HTTP autoritativos.',
        },
        {
          name: 'Plano de Telemetria (TAP/SPAN + PCAP)',
          role: 'Diagnóstico e análise de segurança',
          details: 'Captura passiva `.pcapng`, Zeek logs, NetFlow/IPFIX e inspeção de metadados DNS/TLS/JA4.',
        },
      ],
      diagramId: 'tcp-state-machine',
    },
    usageExamples: [
      'Diagnosticar lentidão intermitente numa ligação HTTPS comparando latência de handshake DNS, TCP/QUIC (retransmissões, Zero Window) e TLS no Wireshark.',
      'Validar encaminhamento redundante num campus com OSPF Área 0 e duas saídas ISP via BGP com validação RPKI.',
      'Isolar redes corporativas, convidados, IoT/CCTV e gestão out-of-band através de VLANs distintas com firewall/ACL entre elas e autenticação WPA3-Enterprise.',
      'Auditar entregabilidade e segurança de email validando registos TXT de SPF, seletores DKIM e política DMARC `p=reject`.',
    ],
    codeExamples: [
      {
        title: 'Diagnóstico de Rede, Routing, DNSSEC e Captura BPF (Linux)',
        language: 'bash',
        code: `# Interfaces, endereçamento IPv4/IPv6, tabela de vizinhos (ARP/NDP) e rotas
ip -br addr
ip neigh show
ip -4 route show && ip -6 route show

# Resolução DNS, cadeia DNSSEC e validação SPF/DMARC de email
dig +dnssec example.pt A
dig +short TXT example.pt
dig +short TXT _dmarc.example.pt

# Teste de porta, HTTP/2 e cabeçalhos TLS
curl -sI --http2 https://example.pt | head -n 15

# Captura eficiente com filtro BPF (gravar em pcapng sem resolver DNS em tempo real)
sudo tcpdump -i eth0 -nn -s 0 -w captura_diag.pcapng \\
  '(tcp port 443 or udp port 443 or port 53 or icmp or icmp6)'`,
        explanation:
          'Sequência prática de diagnóstico de camada 2 a camada 7 e captura seletiva com filtros BPF para análise posterior em Wireshark ou Zeek.',
      },
      {
        title: 'Análise Rápida de Captura PCAP com tshark',
        language: 'bash',
        code: `# Top 10 conversas IP e resumo por protocolo
tshark -r captura_diag.pcapng -q -z conv,ip | head -n 15
tshark -r captura_diag.pcapng -q -z io,phs

# Detetar retransmissões TCP, resets e falhas DNS (NXDOMAIN/SERVFAIL)
tshark -r captura_diag.pcapng -Y "tcp.analysis.retransmission || tcp.flags.reset==1" \\
  -T fields -e frame.time_relative -e ip.src -e ip.dst -e tcp.dstport -e _ws.col.Info | head -n 20

tshark -r captura_diag.pcapng -Y "dns.flags.rcode != 0" \\
  -T fields -e frame.number -e ip.src -e dns.qry.name -e dns.flags.rcode

# Extrair SNI TLS para inventário de domínios contactados
tshark -r captura_diag.pcapng -Y "tls.handshake.extensions_server_name" \\
  -T fields -e ip.dst -e tls.handshake.extensions_server_name | sort -u | head -n 25`,
        explanation:
          'Extração automatizada de indicadores de qualidade (retransmissões/RST), erros DNS e destinos TLS (SNI) diretamente a partir de ficheiros `.pcapng`.',
      },
    ],
    comparisonTable: {
      title: 'Comparação Técnica: TCP vs. UDP vs. QUIC',
      headers: ['Critério', 'TCP', 'UDP', 'QUIC (HTTP/3)'],
      rows: [
        ['Ligação & Overhead', '3-way handshake + cabeçalho 20–60 B', 'Sem ligação + cabeçalho 8 B', 'Sobre UDP + TLS 1.3 integrado (1-RTT / 0-RTT)'],
        ['Fiabilidade & Ordem', 'Garantida (ACK, SACK, retransmissão)', 'Não garantida (app decide)', 'Garantida por stream individual'],
        ['Head-of-Line Blocking', 'Sim (perda bloqueia toda a ligação)', 'Não', 'Eliminado entre streams independentes'],
        ['Encriptação', 'Opcional (camada TLS separada)', 'Opcional (DTLS/Noise)', 'Obrigatória por desenho (TLS 1.3)'],
        ['Migração de Rede', 'Quebra sessão ao mudar de IP', 'Depende da aplicação', 'Nativa através de Connection ID (CID)'],
        ['Casos Típicos', 'HTTP/1.1–2, SSH, SQL, BGP, SMTP', 'DNS, DHCP, NTP, RTP/VoIP, WireGuard', 'Web moderna, mobile, vídeo adaptativo'],
      ],
    },
    advantages: [
      'A adoção conjunta de IPv6, OSPF, BGP com RPKI e QUIC oferece escalabilidade global, convergência rápida e melhor experiência em redes móveis.',
      'A segmentação VLAN/802.1X aliada à análise passiva PCAP/Zeek reduz drasticamente o raio de impacto de incidentes.',
      'O domínio do modelo OSI/TCP-IP permite isolar rapidamente se uma falha é física (CRC/óptica), L2 (VLAN/STP), L3 (rota/MTU), L4 (firewall/retransmissão) ou L7 (DNS/TLS/HTTP).',
    ],
    limitations: [
      'Protocolos legados (ARP, DHCPv4, SMTP sem autenticação, SNMPv1/v2c, Telnet) não oferecem confidencialidade nem integridade nativas.',
      'A encriptação TLS 1.3/QUIC/DoH aumenta fortemente a privacidade mas reduz a visibilidade tradicional de DPI na rede, exigindo telemetria de endpoint e análise comportamental de metadados.',
      'Erros de configuração em BGP podem provocar indisponibilidade global imediata se não existirem filtros de prefixos e RPKI.',
    ],
    bestPractices: [
      'Aplicar segmentação L2/L3 rigorosa (VLAN + ACL/Firewall), desativar portas não usadas e ativar DHCP Snooping, DAI e BPDU Guard.',
      'Planejar IPv6 desde o início em Dual-Stack, evitando endereçamento ad-hoc que impeça sumarização de rotas.',
      'Em BGP, implementar sempre `max-prefix`, filtros explícitos de IRR/prefix-lists, RPKI ROV e autenticação MD5/TCP-AO.',
      'Proteger domínios de email com SPF, DKIM (2048 bits), DMARC `reject` e monitorizar relatórios DMARC/TLS-RPT.',
    ],
    enterpriseUseCases: [
      'Arquitetura de campus multi-edifício com redundância OSPF/LACP, Wi-Fi 6E/7 autenticado por 802.1X e saída dual-ISP com BGP.',
      'Interligação segura de delegações e trabalhadores remotos via IPsec/WireGuard sobre redes híbridas.',
      'Investigação de incidentes de rede e degradação aplicacional através de capturas TAP/SPAN correlacionadas em Wireshark e Zeek.',
    ],
    relatedTechnologies: [
      { name: 'Zeek & Suricata', relationship: 'Motores de metadados de rede e IDS/IPS que consomem fluxos SPAN/TAP.' },
      { name: 'WireGuard & IPsec', relationship: 'Protocolos modernos de encapsulamento criptográfico L3.' },
      { name: 'NetFlow / IPFIX / sFlow', relationship: 'Telemetria escalável de fluxos quando a captura total PCAP é inviável.' },
      { name: 'Cloudflare/RPKI & DNSSEC', relationship: 'Mecanismos criptográficos de integridade para o routing e resolução global.' },
    ],
    summary: [
      'Dominar OSI e TCP/IP permite isolar falhas e compreender como Ethernet, VLAN 802.1Q, IPv4/IPv6 e routing (OSPF/BGP) sustentam a conectividade.',
      'A evolução de TCP/UDP para QUIC (HTTP/3) e de WPA2 para WPA3-Enterprise/WireGuard eleva a segurança e resiliência de redes modernas.',
      'A análise disciplinada de capturas PCAP (Wireshark/tshark) transforma sintomas vagos em evidência objetiva de camada 1 a 7.',
    ],
  },
  {
    id: 'mod26-cap03',
    number: '03',
    title: '3. Cibersegurança',
    subtitle:
      'Princípios da segurança da informação, criptografia (hash, simétrica, assimétrica) e PKI, controlo de acessos/autenticação, segurança de redes (firewalls, IDS/IPS), segurança web, malware, TTPs, deteção/resposta a incidentes e gestão do risco.',
    definition: [
      'A **cibersegurança** protege sistemas, redes, dados e processos digitais contra acessos não autorizados, manipulação, destruição e interrupção, apoiando-se na tríade **Confidencialidade, Integridade e Disponibilidade (CIA)** complementada por **Autenticidade, Não-Repúdio e Rastreabilidade**.',
      'Em ambientes modernos de elevada criticidade, a segurança não é um produto isolado mas uma engenharia contínua de **Defesa em Profundidade** e **Zero Trust**, cobrindo desde primitivas criptográficas e identidade até à resposta estruturada a incidentes e gestão formal do risco.',
    ],
    theory: [
      'O princípio **Zero Trust** (*Never Trust, Always Verify*) substitui a confiança implícita baseada em perímetro físico pela verificação explícita de identidade, estado do dispositivo e contexto a cada pedido, combinada com **menor privilégio** (*least privilege*) e assunção de comprometimento (*assume breach*).',
      'Os controlos de segurança classificam-se por **função** (**Preventivos, Detetivos, Corretivos, Dissuasivos e Compensatórios**) e por **natureza** (**Técnicos, Administrativos/Governação e Físicos**).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap03-sub01',
        title: 'Princípios da Segurança da Informação',
        content: [
          '**Tríade CIA e Extensões:** Confidencialidade (acesso apenas a autorizados), Integridade (prevenção/deteção de alteração indevida), Disponibilidade (acesso contínuo segundo SLAs/RTO), Autenticidade, Não-Repúdio (prova criptográfica da origem) e Privacidade (minimização e finalidade, RGPD).',
          '**Princípios de Desenho Seguro (Saltzer & Schroeder / NIST):** defesa em profundidade, privilégio mínimo, segregação de funções (*SoD*), *fail-safe defaults*, mediação completa, desenho aberto (sem depender de *security by obscurity*), superfície de ataque mínima e simplicidade auditável.',
        ],
      },
      {
        id: 'mod26-cap03-sub02',
        title: 'Funções de Hash, Criptografia Simétrica e Assimétrica',
        content: [
          '**Funções de Hash Criptográficas:** unidirecionais, determinísticas, de tamanho fixo e efeito avalanche (**resistência a pré-imagem, segunda pré-imagem e colisões**). Algoritmos seguros: **SHA-256/SHA-512** e **SHA-3/BLAKE3** (obsoletos: MD5 e SHA-1). Para **palavras-passe**, usam-se **KDFs lentas resistentes a GPU/ASIC**: **Argon2id**, `scrypt` ou `bcrypt` (com *salt* único). **HMAC** garante autenticidade+integridade com chave secreta.',
          '**Criptografia Simétrica:** mesma chave para cifrar e decifrar, extremamente rápida. Modos modernos **AEAD (Authenticated Encryption with Associated Data)**: **AES-256-GCM**, **AES-256-SIV** e **ChaCha20-Poly1305** (fornecem confidencialidade + integridade simultaneamente; nunca usar **ECB** nem reutilizar *nonces/IVs* em GCM).',
          '**Criptografia Assimétrica e Pós-Quântica:** par de chaves pública/privada para troca de chaves (**ECDH/X25519**, RSA-OAEP legado) e assinaturas digitais (**Ed25519**, **ECDSA P-256/P-384**, RSA-PSS). Em sistemas modernos usa-se **criptografia híbrida** (assimétrica para negociar chave de sessão + simétrica AEAD para os dados) e transição para **criptografia pós-quântica (PQC)** normalizada pelo NIST (**ML-KEM / Kyber** e **ML-DSA / Dilithium**).',
        ],
      },
      {
        id: 'mod26-cap03-sub03',
        title: 'Certificados Digitais e PKI (Public Key Infrastructure)',
        content: [
          '**Estrutura X.509v3:** liga uma identidade (CN/SAN — Subject Alternative Name) a uma chave pública, assinada por uma Autoridade de Certificação (**CA**), com validade temporal, `Key Usage` / `Extended Key Usage` e extensões de revogação.',
          '**Cadeia de Confiança:** **Root CA** (idealmente *offline* em HSM) → **Intermediate / Issuing CA** → **Certificado End-Entity** (servidor TLS, cliente mTLS, assinatura de código).',
          '**Revogação e Transparência:** **CRL** (*Certificate Revocation List*), **OCSP** e **OCSP Stapling** (privacidade e desempenho), além de **Certificate Transparency (CT Logs)** para detetar emissão fraudulenta. A gestão moderna automatiza renovações curtas via **ACME**.',
        ],
      },
      {
        id: 'mod26-cap03-sub04',
        title: 'Controlo de Acessos e Autenticação',
        content: [
          '**Autenticação Forte:** combinação de fatores (*conhecimento, posse, inerência*) com preferência por **MFA resistente a phishing (FIDO2 / WebAuthn / Passkeys)** em vez de SMS ou OTP simples. Federação moderna via **OAuth 2.1**, **OpenID Connect (OIDC)** e **SAML 2.0**, com **PKCE** obrigatório.',
          '**Modelos de Autorização:** **RBAC** (papéis), **ABAC** (atributos dinâmicos: hora, IP, risco, dispositivo), **ReBAC** (relações entre recursos, estilo Zanzibar), **DAC** (dono define ACL) e **MAC** (rótulos obrigatórios, ex.: SELinux). Em contas privilegiadas, aplicar **PAM/JIT** (*Just-in-Time*) e *break-glass* monitorizado.',
        ],
      },
      {
        id: 'mod26-cap03-sub05',
        title: 'Segurança de Redes: Segmentação, Firewalls e IDS/IPS',
        content: [
          '**Segmentação e Microssegmentação:** zonas de confiança (Internet, DMZ, Core/Servidores, OT/IoT, Gestão OOB, Utilizadores) reforçadas por ACLs, *Network Policies* em Kubernetes e *Zero Trust Network Access (ZTNA)*.',
          '**Firewalls:** evolução de *stateless packet filtering* para *stateful inspection*, **NGFW** (consciência aplicacional L7, integração de identidade, inspeção TLS seletiva e *threat intelligence*) e **WAF** (proteção específica HTTP/API).',
          '**IDS/IPS (Suricata, Snort):** sistemas de deteção (*passivos/alerta*) e prevenção (*inline/bloqueio*) que combinam assinaturas de protocolo, análise heurística/comportamental e indicadores de compromisso (IOCs), complementados por análise de metadados (**Zeek**) e **NDR**.',
        ],
      },
      {
        id: 'mod26-cap03-sub06',
        title: 'Vulnerabilidades e Segurança em Aplicações Web',
        content: [
          '**OWASP Top 10 (2025/2026) & API Security:** Controlo de Acesso Quebrado (*BOLA/IDOR*), Falhas Criptográficas, **Injeção** (SQLi, Command Injection, SSTI, LDAPi), Desenho Inseguro, Má Configuração de Segurança, Componentes Vulneráveis/Cadeia de Fornecimento (**SBOM/SCA**), Falhas de Autenticação, Falhas de Integridade de Software/Dados, Registo/Monitorização Insuficientes e **SSRF** (*Server-Side Request Forgery*), além de **XSS**, **CSRF** e **XXE**.',
          '**Defesas Estruturais:** *prepared statements* (parametrização SQL), codificação contextual de saída, cabeçalhos **CSP**, **HSTS**, `X-Content-Type-Options: nosniff`, cookies `HttpOnly; Secure; SameSite=Lax/Strict`, validação *server-side* com *allowlists*, gestão de segredos em **Vault/KMS** e testes contínuos **SAST + DAST + SCA + IAST** no CI/CD.',
        ],
      },
      {
        id: 'mod26-cap03-sub07',
        title: 'Malware: Taxonomia e Análise Defensiva',
        content: [
          '**Categorias Principais:** *ransomware* (encriptação e dupla/tripla extorsão), *trojans/RATs* (acesso remoto), *infostealers* (credenciais, cookies de sessão, carteiras), *wiper* (destruição irreversível), *rootkits/bootkits* (ocultação em kernel/UEFI), *worms* (propagação autónoma), *spyware/stalkerware*, *cryptominers* e ameaças *fileless* (**Living-off-the-Land / LOLBins**).',
          '**Abordagem Defensiva e Análise:** triagem segura em *sandbox* isolada (*air-gapped* / sem saída direta), **análise estática** (hashes, entropia, strings, cabeçalhos PE/ELF, assinaturas **YARA**) e **análise dinâmica/comportamental** (processos criados, alterações de Registo, ligações de rede e chamadas API). Nunca executar amostras reais fora de ambiente descartável e controlado.',
        ],
      },
      {
        id: 'mod26-cap03-sub08',
        title: 'Táticas, Técnicas e Procedimentos de Ataque (TTP)',
        content: [
          '**MITRE ATT&CK & Cyber Kill Chain:** em vez de depender apenas de indicadores efémeros (IPs, hashes — base da *Pirâmide da Dor*), a defesa moderna foca-se em **TTPs** estáveis (topo da pirâmide). O ATT&CK organiza o comportamento adversarial em 14 táticas (Reconhecimento, Desenvolvimento de Recursos, Acesso Inicial, Execução, Persistência, Escalada de Privilégio, Evasão de Defesa, Acesso a Credenciais, Descoberta, Movimento Lateral, Recolha, Comando e Controlo, Exfiltração e Impacto).',
          '**Mapeamento Defensivo:** cada técnica (ex.: `T1059` Scripting/CLI, `T1558` Kerberoasting, `T1021` Remote Services) é associada a fontes de telemetria (Sysmon, EDR, EVTX, PCAP/Zeek) e regras de deteção como código (**Sigma / KQL / SPL**).',
        ],
      },
      {
        id: 'mod26-cap03-sub09',
        title: 'Deteção e Resposta a Incidentes (NIST SP 800-61r3 / CSIRT)',
        content: [
          '**Ciclo de Resposta:** **Preparação** (playbooks, backups imutáveis offline, contactos, cadeia de custódia) → **Deteção e Análise** (triagem SIEM/EDR, correlação temporal UTC, âmbito de impacto) → **Contenção, Erradicação e Recuperação** (isolamento de rede preservando memória volátil, revogação de credenciais/tokens, rebuild limpo a partir de *golden images*) → **Lições Aprendidas** (*post-mortem* sem culpabilização e atualização de deteções).',
          '**Telemetria Integrada:** correlação entre **EDR/XDR**, **SIEM**, **SOAR**, logs de identidade (Entra ID/AD), cloud audit logs e **NDR**. Preservação da **cadeia de custódia** (hashes SHA-256, carimbos temporais sincronizados por NTP, documentação de cada transferência).',
        ],
      },
      {
        id: 'mod26-cap03-sub10',
        title: 'Gestão do Risco e Enquadramento Regulatório',
        content: [
          '**Análise de Risco (ISO/IEC 27005, NIST RMF):** identificação de ativos, ameaças e vulnerabilidades → estimativa qualitativa/quantitativa (**FAIR**: *Risco = Probabilidade/Frequência × Impacto*, *ALE = SLE × ARO*) → tratamento (**Mitigar, Transferir, Evitar, Aceitar**) → monitorização contínua do **risco residual**.',
          '**Conformidade e Governação:** **ISO/IEC 27001:2022** (SGSI/PDCA), **RGPD** (notificação de violação em 72h), **NIS2 / RJC-PT** (gestão de risco na cadeia de fornecimento e notificação precoce em 24h), **DORA** (resiliência operacional digital financeira) e **NIST CSF 2.0** (*Govern, Identify, Protect, Detect, Respond, Recover*).',
        ],
      },
    ],
    architecture: {
      description: [
        'A arquitetura defensiva de cibersegurança combina camadas preventivas (Identidade Zero Trust, PKI, Criptografia, Segmentação/NGFW/WAF) com camadas detetivas e de resposta contínua (EDR, NDR/IDS, SIEM, SOAR, IR).',
        'Todos os controlos alinham-se ao ciclo de governação e gestão do risco (NIST CSF 2.0 / ISO 27001), transformando incidentes em melhoria mensurável da postura de segurança.',
      ],
      components: [
        {
          name: 'Identidade, PKI & Criptografia',
          role: 'Confiança forte e proteção de dados',
          details: 'FIDO2/MFA, OIDC/OAuth 2.1, TLS 1.3 + mTLS, AEAD (AES-GCM/ChaCha20), Argon2id e HSM/KMS.',
        },
        {
          name: 'Fronteiras de Rede & Aplicação',
          role: 'Prevenção e isolamento',
          details: 'Segmentação por zonas, NGFW, WAF, ZTNA e pipeline DevSecOps (SAST/DAST/SCA/SBOM).',
        },
        {
          name: 'Sensores de Telemetria (EDR/NDR/IDS)',
          role: 'Deteção comportamental de TTPs',
          details: 'Sysmon/EDR, Suricata/Zeek, regras Sigma/YARA mapeadas ao MITRE ATT&CK.',
        },
        {
          name: 'Operações & Risco (SIEM/SOAR/IR)',
          role: 'Resposta coordenada e governação',
          details: 'Playbooks NIST SP 800-61r3, cadeia de custódia, backups imutáveis e registo contínuo de riscos.',
        },
      ],
      diagramId: 'soc-incident-lifecycle',
    },
    usageExamples: [
      'Implementar validação de integridade forense com SHA-256/SHA-3, assinatura digital Ed25519 e armazenamento em *WORM / Object Lock*.',
      'Endurecer uma aplicação web crítica removendo SQL concatenado, adicionando CSP/HSTS, MFA FIDO2 e revisão contínua de dependências (SBOM/Trivy).',
      'Executar exercício *tabletop* de resposta a ransomware testando deteção no SIEM, isolamento rápido de endpoints, rotação de `krbtgt` e restauro em *clean room*.',
    ],
    codeExamples: [
      {
        title: 'Inspeção de Certificados X.509/TLS, Hashes e Cadeia PKI (OpenSSL)',
        language: 'bash',
        code: `# Calcular hashes criptográficos seguros (evitar MD5/SHA-1 para integridade)
sha256sum evidencia_imagem.dd
sha512sum evidencia_imagem.dd

# Inspecionar cadeia de certificados TLS, SANs, validade e TLS 1.3
echo | openssl s_client -connect example.pt:443 -servername example.pt -tls1_3 2>/dev/null | \\
  openssl x509 -noout -subject -issuer -dates -ext subjectAltName

# Verificar assinatura de um certificado contra a CA raiz/intermédia
openssl verify -CAfile ca_bundle.pem servidor.crt

# Gerar par de chaves Ed25519 e assinar manifesto de integridade
openssl genpkey -algorithm ED25519 -out signer_priv.pem
openssl pkey -in signer_priv.pem -pubout -out signer_pub.pem
openssl pkeyutl -sign -inkey signer_priv.pem -rawin -in manifesto.txt -out manifesto.sig`,
        explanation:
          'Operações OpenSSL de rotina para integridade criptográfica, auditoria de certificados X.509v3, validação de cadeias PKI e assinatura digital Ed25519.',
      },
      {
        title: 'Regra Sigma Defensiva (Mapeada ao MITRE ATT&CK)',
        language: 'yaml',
        code: `title: Execução Suspeita de PowerShell Codificado
id: 9f4d8c1e-2b7a-4e0f-9a11-7d5c2b3a1091
status: stable
description: Deteta utilização de flags de codificação Base64/hidden típicas de execução ofuscada (T1059.001).
references:
  - https://attack.mitre.org/techniques/T1059/001/
logsource:
  category: process_creation
  product: windows
detection:
  selection_img:
    Image|endswith:
      - '\\powershell.exe'
      - '\\pwsh.exe'
  selection_flags:
    CommandLine|contains:
      - ' -enc '
      - ' -encodedcommand '
      - ' -w hidden '
  condition: selection_img and selection_flags
level: high
tags:
  - attack.execution
  - attack.t1059.001`,
        explanation:
          'Exemplo de deteção como código (Sigma) portável para SIEMs (Sentinel/KQL, Splunk/SPL, Elastic/ES|QL) focada em TTP em vez de hashes estáticos.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Primitivas Criptográficas Modernas',
      headers: ['Categoria', 'Objetivo Principal', 'Algoritmos Recomendados', 'Obsoletos / Evitar', 'Exemplo de Aplicação'],
      rows: [
        ['Hash Criptográfico', 'Integridade, digests', 'SHA-256, SHA-384, SHA-3, BLAKE3', 'MD5, SHA-1', 'Cadeia de custódia, Merkle trees, assinaturas'],
        ['KDF de Palavras-passe', 'Derivação lenta anti-brute-force', 'Argon2id, scrypt, bcrypt', 'SHA-256 simples, MD5', 'Armazenamento seguro de credenciais'],
        ['Simétrica (AEAD)', 'Confidencialidade + Integridade rápida', 'AES-256-GCM, ChaCha20-Poly1305', 'DES, 3DES, RC4, AES-ECB', 'TLS 1.3, VPN, encriptação de disco/BD'],
        ['Assimétrica (Troca/Assin.)', 'Autenticidade, não-repúdio, acordo de chave', 'X25519, Ed25519, ECDSA P-256/384', 'RSA-1024, DSA, SHA-1 sigs', 'PKI X.509, SSH, mTLS, JWT EdDSA'],
        ['Pós-Quântica (PQC)', 'Resistência a computadores quânticos', 'ML-KEM (FIPS 203), ML-DSA (FIPS 204)', 'Esquemas pré-standard não auditados', 'TLS híbrido, comunicações de longa duração'],
      ],
    },
    advantages: [
      'A abordagem orientada a risco + TTP (MITRE ATT&CK) concentra investimento nos cenários com maior impacto operacional real.',
      'A combinação de AEAD, KDFs modernas, PKI automatizada e MFA FIDO2 neutraliza a maioria das classes históricas de ataque a credenciais e trânsito.',
      'Deteção como código (Sigma/YARA) permite resposta repetível, auditável e versionada.',
    ],
    limitations: [
      'Criptografia robusta não protege contra falhas de autorização (*BOLA*), endpoints já comprometidos ou engenharia social dirigida.',
      'A gestão de PKI, rotação de chaves e HSMs introduz complexidade operacional que requer automação (ACME, Vault).',
      'Modelos de risco qualitativos podem sofrer de viés subjetivo se não forem calibrados com telemetria histórica e cenários reais.',
    ],
    bestPractices: [
      'Usar sempre bibliotecas criptográficas auditadas (OpenSSL, libsodium, WebCrypto); nunca inventar algoritmos próprios.',
      'Adotar MFA resistente a phishing (FIDO2/Passkeys) e SSO centralizado antes de adicionar controlos periféricos.',
      'Manter inventário atualizado de ativos, SBOM e backups imutáveis **3-2-1-1-0** testados periodicamente.',
      'Separar estritamente recolha de evidências (leitura/hash/cadeia de custódia) da remediação apressada durante incidentes.',
    ],
    enterpriseUseCases: [
      'Operações de SOC/CSIRT com correlação SIEM/EDR/NDR, triagem assistida e resposta conforme NIS2/RGPD.',
      'Programas de segurança aplicacional (SSDLC) integrando revisão de arquitetura, SAST/DAST/SCA e testes de penetração autorizados.',
      'Infraestruturas PKI internas para mTLS entre microsserviços, autenticação 802.1X e assinatura digital qualificada.',
    ],
    relatedTechnologies: [
      { name: 'MITRE ATT&CK & D3FEND', relationship: 'Catálogos estruturados de TTPs adversariais e contramedidas técnicas.' },
      { name: 'HashiCorp Vault / HSM', relationship: 'Custódia segura, rotação e geração de chaves criptográficas.' },
      { name: 'YARA & Sigma', relationship: 'Linguagens padrão para identificação de artefactos maliciosos e eventos suspeitos.' },
      { name: 'NIST CSF 2.0 & ISO 27001', relationship: 'Referenciais de governação, risco e melhoria contínua.' },
    ],
    callouts: [
      {
        variant: 'note',
        title: 'Segurança Ética e Legal',
        content:
          'Técnicas de análise de vulnerabilidades, malware ou resposta a incidentes devem ser exercitadas exclusivamente em sistemas próprios ou com autorização escrita explícita, respeitando o enquadramento legal aplicável (incluindo a Lei do Cibercrime em Portugal e o RGPD).',
      },
    ],
    summary: [
      'A cibersegurança assenta na tríade CIA, Zero Trust e defesa em profundidade combinando controlos preventivos, detetivos e corretivos.',
      'A criptografia moderna recorre a hashes SHA-2/3, Argon2id para passwords, cifras AEAD (AES-GCM/ChaCha20), PKI X.509/Ed25519 e adoção gradual de PQC.',
      'Focar em TTPs (ATT&CK), segurança web estrutural, resposta disciplinada (NIST 800-61r3) e gestão quantitativa do risco eleva a resiliência organizacional.',
    ],
  },
  {
    id: 'mod26-cap04',
    number: '04',
    title: '4. Telecomunicações',
    subtitle:
      'Espetro, multiplexagem e modulação; redes de transporte e fixas; redes móveis 2G a 5G e identificadores (IMEI, IMSI, MSISDN, SUPI); IMS e VoIP; PMR/TETRA e SIRESP; dados de base e de tráfego; arquitetura de Lawful Interception (3GPP e ETSI).',
    definition: [
      'As **telecomunicações** englobam os sistemas físicos, óticos e radioelétricos que transportam voz, vídeo, sinalização e dados à escala nacional e internacional — desde redes fixas de fibra ótica e redes móveis comerciais (2G–5G) até redes de emergência e segurança pública (**PMR/TETRA**, como o **SIRESP** em Portugal).',
      'A compreensão rigorosa da sinalização, dos identificadores de terminal/assinante, da diferença entre dados de base e de tráfego e das interfaces normalizadas de interceção legal (**ETSI/3GPP**) é essencial para engenharia de operadores, resposta a emergências e cooperação técnica com autoridades judiciárias.',
    ],
    theory: [
      'Toda a transmissão eletromagnética está sujeita a **ruído térmico**, **atenuação**, **desvanecimento (*fading*/multipath)** e **largura de banda finita**. O **Teorema de Nyquist** limita a taxa máxima de símbolos em canal sem ruído (`2B`), enquanto o **Limite de Shannon-Hartley** define a capacidade teórica máxima em canal com ruído branco gaussiano: `C = B · log₂(1 + SNR)`.',
      'Para partilhar o meio físico entre múltiplos utilizadores, aplicam-se esquemas de **multiplexagem** no tempo (**TDM/TDMA**), frequência (**FDM/FDMA/WDM**), código (**CDMA**) ou subportadoras ortogonais (**OFDM/OFDMA**).',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap04-sub01',
        title: 'Fundamentos: Espetro, Multiplexagem e Modulação',
        content: [
          '**Espetro Radioelétrico:** organizado pela UIT (e ANACOM em Portugal) de **LF/HF** (ondas longas/curtas, propagação ionosférica) a **VHF/UHF** (30 MHz–3 GHz, radiocomunicações móveis/PMR/TV), **SHF/EHF** (3–300 GHz, micro-ondas, satélite e **5G mmWave**).',
          '**Modulação:** analógica (**AM, FM, PM**) e digital (**ASK, FSK/GMSK** em GSM, **π/4-DQPSK** em TETRA, **QPSK, 16-QAM, 64-QAM, 256-QAM, 1024-QAM** em LTE/5G NR). Ordens superiores aumentam bits por símbolo mas exigem maior **SNR/EVM**.',
          '**Multiplexagem e Duplexagem:** **FDD** (uplink/downlink em frequências separadas) vs. **TDD** (mesma frequência em *slots* temporais distintos). **DWDM** em fibra ótica multiplica dezenas/centenas de comprimentos de onda (λ) numa única fibra monomodo.',
        ],
      },
      {
        id: 'mod26-cap04-sub02',
        title: 'Redes de Transporte e Redes Fixas',
        content: [
          '**Transporte Ótico e Core:** evolução de **PDH/SDH** para **OTN (Optical Transport Network)** sobre **DWDM**, **Ethernet Carrier (MEF)** e **MPLS / Segment Routing (SRv6/SR-MPLS)** para engenharia de tráfego com proteção sub-50 ms e *QoS* rigorosa (DiffServ).',
          '**Redes de Acesso Fixo:** **xDSL** (par de cobre, legado), **HFC/DOCSIS 3.1/4.0** (cabo coaxial), e **FTTx / PON** (**GPON**, **XGS-PON** simétrico 10 Gbps e **25G/50G-PON**) utilizando *splitters* óticos passivos (**OLT** na central → **ONT/ONU** no cliente).',
        ],
      },
      {
        id: 'mod26-cap04-sub03',
        title: 'Redes Móveis (2G ao 5G): Arquitetura, Sinalização e Identificadores',
        content: [
          '**Evolução Arquitetural:** **2G (GSM/GPRS/EDGE)** — circuito (BTS/BSC/MSC/HLR) + pacotes (SGSN/GGSN), sinalização **SS7**; **3G (UMTS/HSPA)** — NodeB/RNC, WCDMA; **4G (LTE/EPC)** — tudo-IP (eNodeB → MME/SGW/PGW/HSS), sinalização **Diameter** e **S1AP**; **5G (NR / 5GC)** — gNodeB, arquitetura baseada em serviços (**SBA** sobre HTTP/2/JSON) com **AMF, SMF, UPF, UDM, AUSF, PCF**, **Network Slicing** e modos **NSA** vs. **SA**.',
          '**Identificadores Fundamentais:**\n- **IMEI** (15 dígitos: TAC + SNR + dígito Luhn; `IMEISV` inclui versão de software) — identifica o **equipamento físico** (terminal).\n- **IMSI** (até 15 dígitos: **MCC** + **MNC** + **MSIN**; Portugal MCC=`268`) — identifica permanentemente o **assinante/SIM** em 2G/3G/4G.\n- **MSISDN** — número telefónico marcável (formato **E.164**, ex.: `+351 9xxxxxxxx`), mapeado ao IMSI/SUPI na rede (não é enviado no rádio).\n- **SUPI / SUCI (5G)** — *Subscription Permanent Identifier* (substitui IMSI exposto em texto claro); em trânsito rádio vai sempre cifrado com a chave pública da operadora como **SUCI** (*Subscription Concealed Identifier*), prevenindo *IMSI-catchers* passivos.\n- **Temporários:** *TMSI/GUTI* (reduzem rastreio no rádio) e **CGI/ECGI/NCGI** (identificam a célula/torre).',
        ],
      },
      {
        id: 'mod26-cap04-sub04',
        title: 'IMS e VoIP',
        content: [
          '**IMS (IP Multimedia Subsystem):** núcleo padronizado pelo 3GPP que unifica voz/vídeo/SMS sobre redes IP (**VoLTE**, **VoWiFi**, **VoNR/5G**), substituindo gradualmente a comutação de circuitos 2G/3G. Principais elementos: **P-CSCF**, **I-CSCF**, **S-CSCF**, **HSS/UDM** e **TAS** (*Telephony Application Server*).',
          '**Protocolos VoIP:** **SIP** (RFC 3261 — sinalização `INVITE`, `200 OK`, `ACK`, `BYE`, UDP/TCP 5060 ou **SIPS/TLS 5061**), **SDP** (negociação de codecs como Opus, G.711, AMR-WB, EVS e portas) e **RTP/SRTP** (transporte de áudio/vídeo e versão cifrada). Segurança VoIP exige **SRTP + TLS**, **SBC (Session Border Controller)** e validação anti-fraude contra *SIP trunk hijacking* e *caller ID spoofing* (ex.: **STIR/SHAKEN**).',
        ],
      },
      {
        id: 'mod26-cap04-sub05',
        title: 'Redes PMR (Professional Mobile Radio): TETRA e SIRESP',
        content: [
          '**TETRA (Terrestrial Trunked Radio — ETSI):** padrão europeu digital para forças de segurança, proteção civil, bombeiros e infraestruturas críticas. Opera tipicamente em **380–400 MHz** (serviços de emergência), canais de **25 kHz** com **4 time-slots TDMA**, modulação **π/4-DQPSK**. Principais capacidades: estabelecimento de chamada < 300 ms, chamadas de grupo (*PTT — Push-to-Talk*), prioridade/preempção, **DMO (Direct Mode Operation)** sem cobertura de infraestrutura, **TMO (Trunked Mode)** e encriptação **TEA** (air interface) + **E2EE** (fim-a-fim).',
          '**SIRESP (Sistema Integrado de Redes de Emergência e Segurança de Portugal):** rede nacional de comunicações de emergência baseada em tecnologia **TETRA** que interliga forças e serviços de segurança (PSP, GNR, PJ, ANEPC, INEM, entre outros). Em arquitetura moderna de resiliência, destaca-se a redundância de ligações de *backhaul* (fibra + satélite/micro-ondas), estações móveis de apoio e a convergência gradual com banda larga de missão crítica (**MCX / MCPTT sobre 4G/5G**).',
        ],
      },
      {
        id: 'mod26-cap04-sub06',
        title: 'Dados de Base e Dados de Tráfego (Metadados)',
        content: [
          '**Dados de Base (Subscritor):** informações estáticas ou administrativas que identificam o titular do contrato/serviço (nome, morada, NIF/identificação, número MSISDN, IMSI/ICCID associado, estado de ativação, morada de faturação/instalação).',
          '**Dados de Tráfego / Localização (CDRs / xDRs / IPDRs):** registos técnicos gerados automaticamente pelo encaminhamento de comunicações: origem/destino (A-number/B-number), **data/hora (UTC/fuso)**, duração, tipo de evento (voz, SMS, sessão de dados), **IMEI**, **Cell-ID / Azimute / LAC-TAC**, e em dados móveis/fixos **IP público + porta de origem (especialmente em CGNAT!) + carimbo temporal** para correlacionar sessões NAT. Em Portugal e na UE, o acesso e conservação regem-se por legislação estrita e decisão judicial competente (jurisprudência TJUE/TC sobre conservação proporcional e seletiva).',
        ],
      },
      {
        id: 'mod26-cap04-sub07',
        title: 'Lawful Interception (LI): Arquitetura Técnica (3GPP e ETSI)',
        content: [
          'A **Interceção Legal (LI)** é uma capacidade padronizada exclusivamente para execução sob **autorização judicial/legal válida**, com auditabilidade, integridade criptográfica e separação rigorosa face ao tráfego comercial. Normas chave: **ETSI TS 101 671**, **TS 102 232** (IP/email/VoIP), **TS 103 120** (HI1 moderno) e **3GPP TS 33.106 / TS 33.107 / TS 33.108** (2G–4G) e **TS 33.127 / TS 33.128** (5G SA/SBA).',
          '**Componentes Lógicos:** **ADMF** (*Administration Function* — gere mandados e ativa/desativa alvos de forma segregada), **POI** (*Point of Interception* integrado nos nós de rede como AMF/SMF/UPF/IMS), **DF / MDF** (*Delivery / Mediation Function* — recolhe, formata e entrega em tempo real) e **LEMF** (*Law Enforcement Monitoring Facility* — recetor oficial da autoridade competente).',
          '**Interfaces Normalizadas (HI):**\n- **HI1 (Handover Interface 1):** plano administrativo (envio/gestão do pedido/mandado, parâmetros de alvo e confirmação).\n- **HI2 (Handover Interface 2):** **IRI** (*Intercept Related Information*) — metadados de sinalização (início/fim de chamada, identidades, alterações de localização/célula).\n- **HI3 (Handover Interface 3):** **CC** (*Content of Communication*) — conteúdo efetivo da comunicação quando legalmente autorizado.',
        ],
      },
    ],
    architecture: {
      description: [
        'O diagrama abaixo integra a arquitetura de telecomunicações moderna: redes móveis 2G–5G (com proteção SUPI→SUCI), redes críticas PMR/TETRA (como o SIRESP), e o plano normalizado de Interceção Legal ETSI/3GPP (ADMF, POI, MDF/DF e interfaces HI1/HI2/HI3 com o LEMF).',
        'A separação física e lógica entre o plano operacional da operadora e o plano LI/auditoria assegura que nenhum operador não autorizado tem visibilidade sobre mandados ativos.',
      ],
      components: [
        {
          name: 'RAN & Core Móvel (2G–5G SBA)',
          role: 'Acesso rádio, mobilidade e sessão IP',
          details: 'gNodeB/eNodeB, AMF, SMF, UPF, UDM e IMS (VoLTE/VoNR) com identificadores IMEI, IMSI/SUPI/SUCI e MSISDN.',
        },
        {
          name: 'Redes PMR / TETRA (SIRESP)',
          role: 'Missão crítica e emergência',
          details: 'Canais 25 kHz (4 slots TDMA), PTT < 300 ms, DMO/TMO, encriptação TEA/E2EE e backhaul redundante.',
        },
        {
          name: 'ADMF / POI / MDF (3GPP TS 33.127)',
          role: 'Mediação e execução controlada de LI',
          details: 'Ativação auditada de alvos (POI no UPF/AMF/IMS) e normalização de IRI/CC.',
        },
        {
          name: 'Interfaces HI1 / HI2 / HI3 → LEMF',
          role: 'Entrega segura e cadeia de custódia',
          details: 'HI1 (gestão do mandado), HI2 (IRI/metadados), HI3 (CC/conteúdo autorizado) sob canais TLS/IPsec dedicados.',
        },
      ],
      diagramId: 'telecom-li-tetra-arch',
    },
    usageExamples: [
      'Correlação técnica de um registo CDR/IPDR atrás de CGNAT: exigir sempre **IP público + porta de origem + protocolo + timestamp UTC exato** para identificar corretamente o subscritor.',
      'Planeamento de interoperabilidade entre equipas de proteção civil operando em TETRA/SIRESP (modo TMO com cobertura e modo DMO em túneis/incêndios sem rede).',
      'Validação de migração de voz fixa/móvel legado para IMS/SIP com TLS + SRTP e verificação de assinatura STIR/SHAKEN.',
    ],
    codeExamples: [
      {
        title: 'Validação de IMEI (Algoritmo Luhn), Parse de IMSI (MCC/MNC) e E.164',
        language: 'python',
        code: `def validar_imei_luhn(imei: str) -> bool:
    """Valida os 15 dígitos de um IMEI segundo o algoritmo de Luhn (check digit)."""
    digits = [int(c) for c in imei if c.isdigit()]
    if len(digits) != 15:
        return False
    total = 0
    for idx, d in enumerate(digits[:-1]):
        if idx % 2 == 1:
            doubled = d * 2
            total += doubled - 9 if doubled > 9 else doubled
        else:
            total += d
    check_digit = (10 - (total % 10)) % 10
    return check_digit == digits[-1]

def analisar_imsi(imsi: str) -> dict[str, str]:
    """Separa TAC/MCC/MNC ilustrativo (ex.: Portugal MCC=268)."""
    imsi = imsi.strip()
    return {
        "mcc": imsi[:3],       # Mobile Country Code (ex.: 268 = Portugal)
        "mnc": imsi[3:5],      # Mobile Network Code (2 ou 3 dígitos consoante país)
        "msin": imsi[5:],      # Mobile Subscription Identification Number
    }

print("IMEI exemplo válido:", validar_imei_luhn("490154203237518"))
print("IMSI PT:", analisar_imsi("268011234567890"))`,
        explanation:
          'Script Python de referência para verificação estrutural do check digit Luhn em IMEIs (15 dígitos) e decomposição de IMSIs em MCC/MNC/MSIN.',
      },
      {
        title: 'Fluxo de Sinalização SIP/SDP (VoIP / IMS)',
        language: 'text',
        code: `INVITE sip:+351210000000@ims.mnc001.mcc268.3gppnetwork.org SIP/2.0
Via: SIP/2.0/TLS 10.10.20.15:5061;branch=z9hG4bK-7f3a1c
From: <sip:+351910000000@ims.mnc001.mcc268.3gppnetwork.org>;tag=9a81f
To: <sip:+351210000000@ims.mnc001.mcc268.3gppnetwork.org>
Call-ID: 8f9c2e10-4b7d@10.10.20.15
CSeq: 1 INVITE
Content-Type: application/sdp

v=0
o=- 123456 123456 IN IP4 10.10.20.15
s=Sessao IMS VoNR
c=IN IP4 10.10.20.15
t=0 0
m=audio 49170 RTP/SAVP 96
a=rtpmap:96 EVS/16000
a=crypto:1 AEAD_AES_256_GCM inline:<chave-negociada-por-SRTP>`,
        explanation:
          'Exemplo simplificado de uma chamada SIP sobre TLS (SIPS) negociando transporte de áudio cifrado (`RTP/SAVP` / SRTP) com codec EVS típico de VoLTE/VoNR.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Gerações Móveis (2G a 5G) e PMR/TETRA',
      headers: ['Tecnologia', 'Acesso Rádio', 'Core / Sinalização', 'Identificador Assinante', 'Segurança & Encriptação', 'Destaque Técnico'],
      rows: [
        ['2G (GSM/GPRS)', 'TDMA / FDMA (GMSK)', 'CS/PS + SS7', 'IMSI (exposto no rádio)', 'A5/1–A5/3 (fraca em legados)', 'Cobertura ampla; em phase-out na Europa'],
        ['3G (UMTS/HSPA)', 'WCDMA (5 MHz)', 'CS/PS + SS7/SIGTRAN', 'IMSI + Autent. mútua', 'KASUMI / SNOW 3G', 'Em descomissionamento progressivo'],
        ['4G (LTE/EPC)', 'OFDMA / SC-FDMA', 'Tudo-IP + Diameter/S1AP', 'IMSI / GUTI', 'AES/SNOW 3G/ZUC (128-bit)', 'VoLTE sobre IMS; alta eficiência'],
        ['5G (NR / 5GC)', 'OFDMA + mmWave/Sub-6', 'SBA (HTTP/2) + PFCP/NGAP', 'SUPI (cifrado como SUCI)', '256-bit opcional, SUCI, SEPP', 'Network Slicing, URLLC, VoNR'],
        ['TETRA (SIRESP)', 'TDMA 4 slots (25 kHz)', 'SwMI / ISI / ISI-IP', 'ITSI / ISSI', 'TEA (air) + E2EE opcional', 'PTT < 300 ms, DMO sem torre, missão crítica'],
      ],
    },
    advantages: [
      'O 5G SA com SUCI e SBA reforça significativamente a privacidade de assinantes face a ataques de interceção passiva de IMSI.',
      'Redes TETRA/SIRESP garantem latência ultrabaixa, chamadas de grupo e operação direta (DMO) essenciais em emergências quando redes comerciais colapsam.',
      'As normas ETSI/3GPP (HI1/HI2/HI3) asseguram interoperabilidade, segurança jurídica e auditabilidade estrita nos fluxos de interceção legal.',
    ],
    limitations: [
      'Redes legadas 2G/SS7 e 4G/Diameter expõem historicamente riscos de sinalização se não houver firewalls dedicados (STP/DRA/SEPP).',
      'TETRA tem largura de banda limitada para vídeo e dados pesados, impulsionando convergência híbrida com banda larga de missão crítica (MCX/5G).',
      'A utilização crescente de CGNAT em operadores exige registo exato da porta de origem em IPDRs para atribuição inequívoca.',
    ],
    bestPractices: [
      'Tratar todos os identificadores e metadados de telecomunicações sob rigorosa confidencialidade, minimização e cadeia de custódia legal.',
      'Proteger infraestruturas de sinalização com firewalls SS7/Diameter e **SEPP** nas interligações 5G *roaming*.',
      'Em VoIP/IMS, impor TLS + SRTP, SBCs hardened e monitorização ativa contra fraude de tarifação e spoofing.',
      'Sincronizar sempre registos CDR/IPDR/LI em **UTC (NTP/PTP)** para evitar erros de fuso horário ou horário de verão.',
    ],
    enterpriseUseCases: [
      'Operação e resiliência de redes nacionais de emergência (SIRESP/TETRA) integradas com banda larga crítica.',
      'Engenharia de core 4G/5G/IMS em operadores de telecomunicações e redes privadas 5G industriais.',
      'Colaboração técnica normalizada com autoridades judiciárias ao abrigo das normas ETSI TS 102 232 / 3GPP TS 33.128.',
    ],
    relatedTechnologies: [
      { name: '3GPP Release 18/19 (5G-Advanced)', relationship: 'Evolução de rádio NR, NTN (satélite) e capacidades MCX.' },
      { name: 'Open5GS / srsRAN', relationship: 'Stacks open-source de referência para estudo em laboratório isolado de 4G/5G.' },
      { name: 'Kamailio / Asterisk / FreeSWITCH', relationship: 'Servidores SIP/IMS/VoIP amplamente usados para testes e enterprise.' },
      { name: 'ETSI TC LI', relationship: 'Comité técnico europeu que mantém as normas HI1/HI2/HI3.' },
    ],
    callouts: [
      {
        variant: 'warning',
        title: 'Enquadramento Legal Estrito (Interceção e Dados de Tráfego)',
        content:
          'A arquitetura de Lawful Interception (ETSI/3GPP) e o acesso a dados de tráfego ou localização existem exclusivamente para execução por entidades legalmente mandatadas mediante ordem judicial válida. Experimentação técnica com rádio (ex.: 4G/5G) só é permitida em gaiola de Faraday/cabo atenuado ou em espectro licenciado.',
      },
    ],
    summary: [
      'A transmissão em telecomunicações obedece ao limite de Shannon-Hartley e recorre a multiplexagem (TDM/FDM/WDM/OFDMA) e modulações adaptativas.',
      'As redes móveis evoluíram de 2G/SS7 (IMSI exposto) para 5G SA/SBA (SUPI protegido como SUCI); TETRA/SIRESP assegura voz crítica de emergência.',
      'A distinção entre dados de base e de tráfego e o padrão HI1/HI2/HI3 (ETSI/3GPP) garantem rigor técnico e conformidade jurídica.',
    ],
  },
  {
    id: 'mod26-cap05',
    number: '05',
    title: '5. Desenvolvimento de Software, Bases de Dados e Sistemas de Informação',
    subtitle:
      'Arquitetura de SI, modelação de dados, SQL/Oracle e NoSQL, estruturas de dados e algoritmos, TypeScript/Java/Python/PHP, engenharia de software, HTML/CSS/JS, XML/JSON/APIs, gestão de projetos e ITSM.',
    definition: [
      'O **desenvolvimento de software, bases de dados e sistemas de informação** transforma regras de negócio e necessidades operacionais em plataformas fiáveis, escaláveis, seguras e sustentáveis durante todo o seu ciclo de vida.',
      'Esta área abrange desde o alinhamento estratégico dos sistemas de informação e modelação relacional/NoSQL (incluindo particularidades de **Oracle Database**) até engenharia de código em **TypeScript, Java, Python e PHP**, APIs modernas, gestão de projetos e operação de serviços através de **ITSM/ITIL 4**.',
    ],
    theory: [
      'Um **Sistema de Informação (SI)** não é apenas software: integra **pessoas, processos, dados, tecnologia e governação**. Arquiteturas bem desenhadas separam preocupações (**Camadas / Hexagonal / Clean Architecture**), reduzem acoplamento e aumentam coesão, privilegiando evoluções incrementais testáveis.',
      'Na persistência de dados, a escolha do motor responde ao compromisso **ACID vs. BASE** e ao teorema **CAP/PACELC**: sistemas transacionais críticos exigem integridade relacional estrita, enquanto catálogos dinâmicos, grafos, séries temporais ou cache distribuído beneficiam de motores NoSQL especializados.',
    ],
    technicalDetails: [
      {
        id: 'mod26-cap05-sub01',
        title: 'Arquitetura e Gestão dos Sistemas de Informação',
        content: [
          'Frameworks de arquitetura empresarial (**TOGAF**, **C4 Model** — Context, Containers, Components, Code), catálogos de sistemas, gestão de *master data* (**MDM**), interoperabilidade (ex.: APIs abertas e barramentos de eventos) e decisões documentadas (**ADRs — Architecture Decision Records**).',
          'Padrões arquiteturais: **Monólito Modular** (menor complexidade operacional inicial), **Microsserviços** (escala e deploy independentes ao custo de latência/observabilidade distribuída), **Event-Driven Architecture** (Kafka/RabbitMQ) e **CQRS** (separação leitura/escrita).',
        ],
      },
      {
        id: 'mod26-cap05-sub02',
        title: 'Modelação de Dados (Conceptual, Lógica, Física e Dimensional)',
        content: [
          '**OLTP:** diagrama **Entidade-Relacionamento (ER)** e normalização até **3FN / BCNF** para eliminar anomalias de inserção, atualização e eliminação.',
          '**OLAP / Data Warehousing:** modelação **Dimensional** (*Star Schema* e *Snowflake* — tabelas de factos e dimensões, SCD Tipo 1/2/3) ou **Data Vault 2.0** (Hubs, Links, Satellites) para histórico auditável.',
        ],
      },
      {
        id: 'mod26-cap05-sub03',
        title: 'Bases de Dados Relacionais e SQL (incluindo Oracle) & NoSQL',
        content: [
          '**Relacionais & SQL:** DDL, DML, DQL (*joins*, *CTEs*, *window functions* `ROW_NUMBER`/`LAG`/`LEAD`, *subqueries*), **transações ACID**, níveis de isolamento (`Read Committed`, `Repeatable Read`, `Serializable`), **MVCC** e índices (**B-Tree**, composto, parcial, GIN/Bitmap).',
          '**Oracle Database (23ai / 19c):** arquitetura **Multitenant** (`CDB` + `PDB` — Pluggable Databases), **Tablespaces**, **Redo Logs** + **Archive Logs**, **Undo Segments** (consistência de leitura), **SGA/PGA**, linguagem **PL/SQL** (packages, procedures, triggers, `BULK COLLECT`), **Data Guard**, **RAC** e *execution plans* (`EXPLAIN PLAN`, `DBMS_XPLAN`, *optimizer hints*, estatísticas com `DBMS_STATS`). Destacam-se no Oracle 23ai tipos **JSON Relational Duality Views** e **AI Vector Search**.',
          '**Bases de Dados NoSQL:** **Documento** (MongoDB, Couchbase), **Chave-Valor** (Redis, Valkey, DynamoDB), **Colunar Larga** (Cassandra, ScyllaDB), **Grafo** (Neo4j — ideal para *link analysis*), **Pesquisa** (OpenSearch/Elasticsearch) e **Vetorial** (pgvector, Qdrant).',
        ],
      },
      {
        id: 'mod26-cap05-sub04',
        title: 'Estruturas de Dados e Algoritmos',
        content: [
          '**Estruturas:** *Arrays*, *Linked Lists*, *Stacks (LIFO)*, *Queues (FIFO)*, *Hash Tables* (O(1) médio), *Trees* (**BST, AVL, Red-Black, B/B+ Tree** — base dos índices de BD), *Heaps/Priority Queues*, *Tries* e *Grafos* (listas/matrizes de adjacência).',
          '**Algoritmos e Complexidade (Big-O):** ordenação (`Merge Sort`, `Quick Sort`, `Timsort` — O(n log n)), pesquisa binária (O(log n)), travessia de grafos (**BFS, DFS, Dijkstra, A\***), *Programação Dinâmica* e análise de complexidade **temporal e espacial**.',
        ],
      },
      {
        id: 'mod26-cap05-sub05',
        title: 'Programação em TypeScript, Java, Python e PHP',
        content: [
          '**TypeScript (ESNext):** superset tipado de JavaScript (tipagem estrutural, *generics*, *union/discriminated types*, *narrowing*), ideal para **React/Vue/Angular** no frontend e **Node.js/NestJS/Deno** no backend.',
          '**Java (21/25 LTS):** fortemente tipado na JVM (*garbage collectors* ZGC/G1, *Virtual Threads* / Project Loom para alta concorrência), ecossistema **Spring Boot 3/4**, Maven/Gradle, Hibernate/JPA — referência em sistemas bancários e setor público.',
          '**Python (3.12–3.14):** sintaxe concisa e ecossistema imbatível para automação, **ciência de dados/ML** (Pandas, Polars, PyTorch, scikit-learn), forense/OSINT e APIs rápidas (**FastAPI, Django**). Atenção a tipagem gradual (`typing`/`mypy`), ambientes virtuais (`uv`/`venv`) e concorrência (`asyncio` vs. multiprocessing / evolução free-threaded).',
          '**PHP (8.3/8.4):** muito presente na web e administração pública; versões modernas incluem JIT, tipos union/readonly, enums e atributos. Ecossistema **Laravel** e **Symfony**, Composer e PDO com *prepared statements*.',
        ],
      },
      {
        id: 'mod26-cap05-sub06',
        title: 'Engenharia de Software: Requisitos, Design, Testes e Manutenção',
        content: [
          '**Requisitos:** funcionais vs. não funcionais (latência, disponibilidade, acessibilidade WCAG 2.2 AA, segurança, RGPD), histórias de utilizador e critérios de aceitação testáveis.',
          '**Design & Qualidade:** princípios **SOLID**, *Design Patterns* (Factory, Strategy, Observer, Adapter, Repository), *clean code*, revisão de código (*Pull Requests*), **CI/CD** e **análise estática**.',
          '**Pirâmide de Testes:** **Unitários** (rápidos, isolados) → **Integração** (Testcontainers com BD real) → **Contrato/API** (OpenAPI, Pact) → **End-to-End** (Playwright) + testes de carga (k6). **Manutenção:** corretiva, adaptativa, perfeita e preventiva (gestão ativa de dívida técnica).',
        ],
      },
      {
        id: 'mod26-cap05-sub07',
        title: 'Tecnologias Web: HTML, CSS e JavaScript',
        content: [
          '**HTML5 Semântico:** estrutura acessível (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, ARIA, `alt`, labels de formulários).',
          '**CSS3 Moderno:** *Box Model*, **Flexbox**, **CSS Grid**, *Custom Properties* (`var(--...)`), *Container Queries*, *media queries* responsivas e *Tailwind CSS*.',
          '**JavaScript (ES6+):** *Event Loop* (Call Stack, Microtasks, Macrotasks), *Promises* e `async/await`, `fetch`, módulos ESM, manipulação segura do DOM (prevenir `innerHTML` com input não fiável contra XSS).',
        ],
      },
      {
        id: 'mod26-cap05-sub08',
        title: 'Formatos de Dados (XML, JSON) e APIs',
        content: [
          '**JSON vs. XML:** **JSON** é leve, nativo em JS/APIs REST (validado por **JSON Schema**); **XML** suporta namespaces, validação estrita **XSD**, transformações **XSLT** e assinaturas digitais (**XMLDSig**), comum em **SOAP/WSDL** e faturação/interoperabilidade pública europeia. (Em XML, desativar sempre entidades externas contra **XXE**.)',
          '**Estilos de API:** **REST** (recursos, verbos HTTP, **OpenAPI 3.1/3.2**, paginação cursor), **GraphQL** (queries tipadas pelo cliente, cuidado com profundidade), **gRPC** (Protobuf binário sobre HTTP/2, baixa latência entre microsserviços) e **SOAP** (contratos rígidos WSDL, WS-Security).',
        ],
      },
      {
        id: 'mod26-cap05-sub09',
        title: 'Gestão de Projetos (Preditiva, Ágil e Híbrida)',
        content: [
          '**Abordagens:** **Preditiva (Waterfall/PMBOK/PRINCE2)** para âmbito fixo e elevado rigor contratual; **Ágil (Scrum/Kanban)** para entregas iterativas com feedback rápido (*sprints*, *backlog*, *WIP limits*, *retrospectivas*); **Híbrida** (governação/marcos contratuais + execução ágil).',
          '**Controlo e Métricas:** WBS/EAP, caminho crítico, gestão de riscos/dependências, **DORA Metrics** (*Deployment Frequency, Lead Time for Changes, Change Failure Rate, MTTR*) e controlo orçamental (*Earned Value Management*).',
        ],
      },
      {
        id: 'mod26-cap05-sub10',
        title: 'Gestão de Serviços de TI (ITSM / ITIL 4)',
        content: [
          '**Service Desk:** ponto único de contacto (**SPOC**) entre utilizadores e TI, triagem inicial, comunicação de estado e base de conhecimento (**KEDB**).',
          '**Gestão de Incidentes vs. Gestão de Problemas:** o **Incidente** restaura o serviço normal o mais depressa possível (contorno/*workaround*, impacto vs. urgência → prioridade, SLA); o **Problema** investiga a **causa raiz (RCA)** de incidentes recorrentes ou graves para eliminação definitiva (*Known Error*).',
          '**Outras Práticas ITIL 4:** *Change Enablement* (Standard, Normal, Emergency), **CMDB** (inventário de itens de configuração e dependências), *Service Level Management* (**SLA/OLA**) e melhoria contínua.',
        ],
      },
    ],
    architecture: {
      description: [
        'Um sistema de informação empresarial típico desacopla a apresentação web (HTML/CSS/JS/TS) dos serviços de negócio via APIs REST/gRPC/SOAP protegidas por OAuth2/OIDC, persistindo em motores relacionais (Oracle/PostgreSQL) ou NoSQL conforme o perfil de acesso.',
        'Em paralelo, a operação profissional fecha o ciclo com CI/CD, observabilidade e ITSM/ITIL 4 (Service Desk → Incidentes → Problemas → Mudanças controladas).',
      ],
      components: [
        {
          name: 'Frontend Web (HTML5 / CSS3 / TypeScript)',
          role: 'Interface acessível e segura',
          details: 'Semântica WCAG 2.2 AA, estado previsível, consumo tipado de APIs e proteção contra XSS/CSRF.',
        },
        {
          name: 'Camada de APIs & Lógica de Domínio',
          role: 'Regras de negócio e interoperabilidade',
          details: 'Java/Spring Boot, Python/FastAPI, PHP/Laravel ou Node/TS com OpenAPI 3.1+, JSON/XML e testes automatizados.',
        },
        {
          name: 'Persistência Poliglota (Oracle / SQL / NoSQL)',
          role: 'Integridade transacional e escala',
          details: 'OLTP normalizado 3FN/ACID, PL/SQL/índices B-Tree e motores NoSQL para documentos, grafos ou cache.',
        },
        {
          name: 'Gestão de Projeto & ITSM (ITIL 4)',
          role: 'Sustentação operacional e melhoria',
          details: 'Service Desk, SLA, gestão de incidentes/problemas (RCA/KEDB), mudanças e CMDB.',
        },
      ],
      diagramId: 'software-hexagonal-rest',
    },
    usageExamples: [
      'Otimização de uma consulta crítica em Oracle analisando o plano `DBMS_XPLAN.DISPLAY_CURSOR`, substituindo *full table scan* por índice composto e corrigindo *bind peeking*.',
      'Construção de API REST em TypeScript/Python com validação JSON Schema/Pydantic e contrato OpenAPI publicado automaticamente no CI/CD.',
      'Redução de incidentes recorrentes numa organização pública ligando tickets repetidos do Service Desk a um registo formal de Problema (RCA + KEDB + Change controlada).',
    ],
    codeExamples: [
      {
        title: 'SQL / Oracle: Window Functions, CTE e Inspeção de Plano',
        language: 'sql',
        code: `-- Ranking de incidentes mais longos por serviço (Oracle / ANSI SQL)
WITH duracoes AS (
  SELECT
    i.servico_id,
    i.ticket_id,
    i.prioridade,
    ROUND((i.resolvido_em - i.aberto_em) * 24, 2) AS horas_resolucao,
    ROW_NUMBER() OVER (
      PARTITION BY i.servico_id
      ORDER BY (i.resolvido_em - i.aberto_em) DESC
    ) AS rn
  FROM itsm_incidentes i
  WHERE i.estado = 'RESOLVIDO'
)
SELECT servico_id, ticket_id, prioridade, horas_resolucao
FROM duracoes
WHERE rn <= 3
ORDER BY servico_id, horas_resolucao DESC;

-- Verificar plano de execução no Oracle
EXPLAIN PLAN FOR
  SELECT * FROM itsm_incidentes WHERE estado = 'ABERTO' AND prioridade = 'P1';
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);`,
        explanation:
          'Consulta analítica portátil (Oracle e PostgreSQL) com CTE e `ROW_NUMBER()`, seguida do padrão Oracle para avaliar planos de execução e uso de índices.',
      },
      {
        title: 'Poliglota Rápido: Tipagem Segura em TypeScript e Python',
        language: 'python',
        code: `# Python 3.12+: BFS em grafo (análise de caminhos mínimos / dependências)
from collections import deque

def caminho_mais_curto(grafo: dict[str, list[str]], origem: str, destino: str) -> list[str]:
    fila: deque[list[str]] = deque([[origem]])
    visitados: set[str] = {origem}
    while fila:
        caminho = fila.popleft()
        atual = caminho[-1]
        if atual == destino:
            return caminho
        for vizinho in grafo.get(atual, []):
            if vizinho not in visitados:
                visitados.add(vizinho)
                fila.append(caminho + [vizinho])
    return []

rede = {"A": ["B", "C"], "B": ["D"], "C": ["E"], "D": ["E"], "E": []}
print("Caminho mínimo A->E:", caminho_mais_curto(rede, "A", "E"))`,
        explanation:
          'Implementação limpa de procura em largura (BFS, complexidade O(V + E)) aplicável tanto a dependências de software como a grafos de rede ou *link analysis*.',
      },
    ],
    comparisonTable: {
      title: 'Comparação de Linguagens (TypeScript, Java, Python, PHP)',
      headers: ['Linguagem', 'Tipagem & Runtime', 'Pontos Fortes', 'Ecossistema Chave', 'Uso Típico'],
      rows: [
        ['TypeScript', 'Estática estrutural → JS/V8/Node', 'Segurança de tipos no browser e backend', 'React, Next.js, NestJS, Playwright', 'SPAs, BFFs, full-stack moderno'],
        ['Java (21/25)', 'Estática nominal / JVM (ZGC, VThreads)', 'Alta concorrência, maturidade enterprise', 'Spring Boot, Hibernate, Maven/Gradle', 'Banca, Estado, microsserviços críticos'],
        ['Python (3.12+)', 'Dinâmica + type hints / CPython', 'Produtividade, ciência de dados e automação', 'FastAPI, Django, Polars, PyTorch', 'APIs, ML/IA, OSINT, scripting forense'],
        ['PHP (8.3/8.4)', 'Dinâmica + tipos estritos opcionais', 'Simplicidade de deploy e forte base web', 'Laravel, Symfony, Composer, PDO', 'Portais web, CMS, backoffices'],
      ],
    },
    advantages: [
      'A combinação de modelação relacional sólida (3FN/Oracle) com NoSQL direcionado evita forçar um único paradigma a todos os problemas.',
      'Estruturas de dados adequadas e complexidade Big-O controlada garantem desempenho estável quando o volume multiplica.',
      'Integrar gestão de projetos ágil/híbrida com ITIL 4 (Incidentes vs. Problemas) fecha o hiato entre equipas de desenvolvimento e operações.',
    ],
    limitations: [
      'Microsserviços adotados prematuramente multiplicam custos de rede, consistência eventual e observabilidade sem benefício real.',
      'Bases de dados NoSQL sacrificam frequentemente integridade referencial ou transações multi-registo, exigindo validação na camada de aplicação.',
      'Sem testes automatizados e ADRs, a manutenção de sistemas multi-linguagem degrada rapidamente em dívida técnica.',
    ],
    bestPractices: [
      'Usar sempre *prepared statements*/ORMs parametrizados (Oracle, PostgreSQL, MySQL, PDO) e desativar resolução de entidades externas em XML.',
      'Documentar contratos de API com OpenAPI 3.1+/XSD e validar todas as entradas no servidor.',
      'Separar métricas de Incidentes (rapidez de restauro/MTTR) de métricas de Problemas (eliminação definitiva da causa raiz).',
    ],
    enterpriseUseCases: [
      'Plataformas core em Java/Oracle com integração SOAP/REST e camada web acessível em TypeScript/HTML5.',
      'Serviços de automação, análise e APIs de dados em Python/FastAPI integrados em pipelines CI/CD.',
      'Centros de operações TI regidos por ITIL 4 com CMDB, gestão de mudanças e base de conhecimento de erros conhecidos.',
    ],
    relatedTechnologies: [
      { name: 'PostgreSQL & Oracle 23ai', relationship: 'Principais SGBDR empresariais e de código aberto.' },
      { name: 'Neo4j & OpenSearch', relationship: 'Motores complementares para grafos e pesquisa textual em escala.' },
      { name: 'OpenAPI 3.1 & Playwright', relationship: 'Contratos de API e testes E2E automatizados.' },
      { name: 'ITIL 4 & Scrum/PRINCE2', relationship: 'Referenciais complementares de entrega de projetos e operação de serviços.' },
    ],
    summary: [
      'Arquitetura de SI eficaz alinha negócios, dados (3FN/dimensional), código modular (TS/Java/Python/PHP) e APIs bem especificadas (JSON/XML).',
      'Dominar SQL/Oracle (incluindo planos de execução e ACID) e saber quando aplicar NoSQL resolve problemas de persistência com rigor.',
      'Engenharia disciplinada (testes, CI/CD), gestão de projeto adequada e ITSM (Incidentes vs. Problemas) sustentam o serviço a longo prazo.',
    ],
  },
];
