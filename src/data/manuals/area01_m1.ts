import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A1_M1: TechnicalManualModule = {
  id: 'a1-m1',
  code: 'A1-M1',
  areaNumber: 1,
  title: 'Arquitetura de Computadores e Fundamentos de SO',
  subtitle:
    'Hierarquia física, firmware UEFI/BIOS, modelos de kernel, processos/threads, paginação de memória virtual e subsistemas de I/O.',
  status: 'completo',
  estimatedReadingMinutes: 55,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais da Área 1: «Organização e arquitetura de computadores» e «Sistemas operativos (arquitetura); armazenamento, memória e processos». Secções marcadas como «Complementar» aprofundam o contexto forense e de segurança.',
  relatedPecArea: 1,
  introduction: [
    'A compreensão rigorosa de um sistema informático exige atravessar verticalmente todas as camadas de abstração: do silício e registos da CPU até às chamadas de sistema expostas pelo kernel ao espaço de utilizador. Em contexto de perícia e administração avançada, falhas de desempenho, persistência maliciosa, artefactos em memória volátil e problemas de arranque explicam-se diretamente por esta arquitetura.',
    'Este módulo estabelece a base técnica para toda a Área 1 (Sistemas operativos, virtualização e sistemas de ficheiros). Sem dominar separação de privilégios, endereçamento virtual, caches, interrupções e DMA, torna-se impossível interpretar com rigor estruturas de sistemas de ficheiros, hipervisores, contentores ou evidências extraídas de RAM.',
  ],
  learningObjectives: [
    'Descrever a organização interna da CPU (ALU, UC, registos, pipeline), a hierarquia de memória (L1/L2/L3, RAM, NVMe) e o papel do barramento PCIe e DMA.',
    'Explicar a sequência completa de arranque em UEFI/GPT (SEC, PEI, DXE, BDS, bootloader, kernel) e a função do Secure Boot e do TPM 2.0.',
    'Distinguir arquiteturas de kernel (monolítico, microkernel e híbrido) e os anéis de privilégio (Ring 0 / Ring 3 em x86-64; EL0–EL3 em ARM64).',
    'Explicar criação, transição de estados e escalonamento de processos e threads, bem como mecanismos de comunicação e sincronização (mutex, semáforo, IPC).',
    'Analisar tradução de endereços virtuais em físicos (tabelas de páginas multinível, TLB, page fault, copy-on-write, swapping).',
    'Descrever o caminho de uma operação de I/O do espaço de utilizador até ao dispositivo físico (VFS, page cache, I/O scheduler, driver, interrupções/NVMe).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Arquitetura von Neumann vs. Harvard e ciclo de instrução',
      origin: 'oficial',
      body: 'Os computadores de uso geral seguem conceptualmente o modelo von Neumann (instruções e dados na mesma memória principal), enquanto caches L1 modernas adotam internamente uma organização Harvard modificada (L1i para instruções e L1d para dados) para eliminar conflitos estruturais durante o pipeline fetch → decode → execute → memory → writeback.',
      bulletPoints: [
        'ISA (Instruction Set Architecture): contrato entre hardware e software (ex.: x86-64 CISC com descodificação interna em micro-operações; ARM64/RISC-V RISC com instruções de largura fixa).',
        'Endianness: x86-64 é little-endian (byte menos significativo no endereço mais baixo), essencial ao interpretar cabeçalhos binários e dumps de memória.',
        'Alinhamento de memória: acessos desalinhados podem exigir duas transações de cache ou gerar exceções em certas ISAs.',
      ],
    },
    {
      heading: 'Hierarquia de memória e localidade',
      origin: 'oficial',
      body: 'O desempenho real é governado pela exploração da localidade temporal (reutilizar o mesmo dado em breve) e espacial (aceder a endereços vizinhos). A latência cresce ordens de grandeza entre registos (~0,3–1 ns), L1 (~1 ns), L2 (~4 ns), L3 (~12–20 ns), DRAM (~60–100 ns), NVMe (~15–100 µs) e HDD magnético (~5–12 ms).',
      bulletPoints: [
        'Linha de cache (cache line): tipicamente 64 bytes em x86-64; modificações concorrentes na mesma linha por cores diferentes provocam false sharing.',
        'Coerência de cache: mantida em hardware através de protocolos como MESI/MOESI (Modified, Exclusive, Shared, Invalid).',
      ],
    },
    {
      heading: 'Separação de privilégios e chamadas de sistema (syscalls)',
      origin: 'oficial',
      body: 'O código de utilizador não pode executar instruções privilegiadas (ex.: configurar CR3, aceder diretamente a portas I/O ou mascarar interrupções). A transição controlada para o kernel ocorre via instrução dedicada (SYSCALL/SYSRET em x86-64; SVC em ARM64), interrupção de hardware ou exceção síncrona (ex.: page fault).',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Paginação multinível, TLB e proteção de memória',
      origin: 'oficial',
      body: 'Em x86-64 (modo long, 48 bits virtuais de utilizador/kernel com 4 níveis), o registo CR3 aponta para o endereço físico da PML4 (Page Map Level 4). Cada endereço virtual é repartido em índices: 9 bits PML4 + 9 bits PDPT + 9 bits PD + 9 bits PT + 12 bits offset (página de 4 KiB). A tradução de 4 níveis exigiria 4 leituras adicionais de memória sem a TLB (Translation Lookaside Buffer), que guarda traduções recentes.',
      bulletPoints: [
        'Bits de controlo na entrada de página (PTE): Present (P), Read/Write (R/W), User/Supervisor (U/S), Accessed (A), Dirty (D) e No-Execute (NX/XD), fundamental contra execução de código em stack/heap.',
        'Copy-on-Write (CoW): após fork() em Linux, pai e filho partilham inicialmente as mesmas páginas físicas marcadas como read-only; a primeira escrita dispara page fault e o kernel duplica apenas a página afetada.',
        'ASLR (Address Space Layout Randomization): aleatoriza base de executável, bibliotecas partilhadas, stack e heap para dificultar exploração de corrupção de memória.',
        'Meltdown/Spectre (contexto de segurança): motivaram KPTI (Kernel Page-Table Isolation), separando tabelas de páginas de utilizador e kernel para impedir leitura especulativa de memória privilegiada.',
      ],
    },
    {
      heading: '2. DMA, IOMMU e interrupções (MSI-X)',
      origin: 'oficial',
      body: 'Sem DMA (Direct Memory Access), a CPU teria de copiar cada byte de rede ou disco através de PIO (Programmed I/O). Com DMA, o controlador PCIe lê/escreve diretamente em buffers na DRAM e notifica a CPU no fim via interrupção (modernamente MSI/MSI-X, entregues como escritas em memória para o APIC local).',
      bulletPoints: [
        'IOMMU (Intel VT-d / AMD-Vi): traduz e isola endereços de DMA por dispositivo, impedindo que placas PCIe maliciosas ou defeituosas (ex.: ataques DMA via Thunderbolt) acedam a toda a RAM.',
        'Interrupções vs. polling: sob carga muito elevada (ex.: 100 GbE ou NVMe rápido), sistemas combinam interrupções com polling adaptativo (ex.: NAPI no Linux ou io_uring em modo SQPOLL) para reduzir overhead de context switch.',
      ],
    },
    {
      heading: '3. Processos, threads e escalonamento moderno',
      origin: 'oficial',
      body: 'Um processo define uma unidade de isolamento e posse de recursos (espaço de endereçamento virtual, tabela de descritores de ficheiros/handles, credenciais UID/GID ou Token SID). Uma thread é a unidade escalonada pela CPU e partilha espaço de endereçamento e ficheiros com as restantes threads do mesmo processo, mantendo apenas a sua própria stack, registos e TLS (Thread-Local Storage).',
      bulletPoints: [
        'Linux: historicamente usa clone() unificando processos e threads sob task_struct; desde o kernel 6.6 adota EEVDF (Earliest Eligible Virtual Deadline First), substituindo o antigo CFS (Completely Fair Scheduler).',
        'Windows: utiliza objetos EPROCESS/KPROCESS e ETHREAD/KTHREAD com 32 níveis de prioridade preemptiva (0–15 dinâmica, 16–31 tempo real) e quantum ajustado para janelas em primeiro plano.',
        'Context switch entre threads do mesmo processo é mais barato do que entre processos distintos porque evita trocar o CR3 e invalidar entradas não-globais da TLB.',
      ],
    },
    {
      heading: '4. Implicações de aquisição em memória volátil',
      origin: 'complementar',
      body: 'A memória RAM contém estruturas voláteis ausentes do disco: chaves de cifragem de volumes montados (ex.: BitLocker/LUKS), ligações de rede ativas, comandos em memória, código injetado (fileless malware) e processos terminados ainda em páginas livres. Um desligamento abrupto destrói estes artefactos; contudo, hibernação (hiberfil.sys no Windows) e swap/pagefile podem reter parte do conteúdo em disco.',
    },
  ],
  architectureComponents: [
    {
      heading: 'Camada de Firmware e Confiança de Arranque (UEFI + TPM)',
      origin: 'oficial',
      body: 'O firmware UEFI substituiu o BIOS legado de 16 bits, operando em 32/64 bits, com suporte nativo a partições GPT (GUID Partition Table), partição EFI System (ESP em FAT32) e execução de carregadores assinados (Secure Boot).',
      bulletPoints: [
        'Sequência UEFI: SEC (Security) → PEI (Pre-EFI Initialization) → DXE (Driver Execution Environment) → BDS (Boot Device Selection) → TSL (OS Loader) → RT (Runtime).',
        'TPM 2.0: mede cada etapa nos registos PCR (Platform Configuration Registers), viabilizando Measured Boot e selagem de chaves de disco.',
      ],
    },
    {
      heading: 'Modelos de Kernel',
      origin: 'oficial',
      body: 'A escolha arquitetural determina onde correm drivers, sistemas de ficheiros e pilha de rede.',
      bulletPoints: [
        'Monolítico (Linux): todos os subsistemas principais partilham Ring 0; elevado desempenho e chamadas internas diretas, mas uma falha crítica num módulo de kernel (ex.: driver) pode causar Kernel Panic.',
        'Microkernel (QNX, seL4): apenas IPC, escalonamento mínimo e gestão básica de endereçamento correm em modo privilegiado; drivers e FS correm em espaço de utilizador, maximizando isolamento.',
        'Híbrido (Windows NT, XNU/macOS): combina base inspirada em microkernel com subsistemas críticos (Win32k, NTFS, pilha TCP/IP) carregados em modo kernel para reduzir sobrecarga de IPC.',
      ],
    },
    {
      heading: 'Subsistema de Armazenamento (Bloco e Ficheiros)',
      origin: 'oficial',
      body: 'Entre a chamada read()/write() da aplicação e o SSD NVMe existem: VFS (Virtual File System) → sistema de ficheiros concreto (ext4, NTFS, APFS) → page cache / buffer cache → camada de bloco (blk-mq no Linux, Storport no Windows) → driver do controlador (NVMe/AHCI).',
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Ligação elétrica e verificação inicial (SEC/PEI)',
      detail: 'A CPU salta para o reset vector, inicializa caches como RAM temporária (CAR), deteta a DRAM e carrega módulos UEFI a partir da memória flash SPI.',
    },
    {
      step: 2,
      title: 'Inicialização de dispositivos e Secure Boot (DXE/BDS)',
      detail: 'Drivers UEFI enumeram PCIe/NVMe/rede, validam a assinatura do bootloader (ex.: shim/GRUB2 ou bootmgfw.efi) contra a base de dados `db` (e revogações `dbx`) e medem hashes nos PCRs do TPM.',
    },
    {
      step: 3,
      title: 'Carga do Kernel e initramfs / HAL',
      detail: 'O bootloader carrega o kernel e a imagem inicial em RAM (initramfs no Linux), transfere controlo com ExitBootServices() e o kernel assume paginação, interrupções e controladores nativos.',
    },
    {
      step: 4,
      title: 'Espaço de utilizador inicial (PID 1 / Session Manager)',
      detail: 'No Linux arranca o systemd/init (PID 1), montando o root FS real e iniciando serviços. No Windows, smss.exe lança csrss.exe, wininit.exe, services.exe e lsass.exe.',
    },
    {
      step: 5,
      title: 'Execução normal e ciclo de syscall / I/O',
      detail: 'Aplicações em Ring 3 solicitam leitura/escrita via syscalls; o kernel verifica permissões, consulta page cache e, em caso de cache miss, submete pedido DMA assíncrono ao controlador NVMe.',
    },
  ],
  protocolsAndStandards: [
    { name: 'UEFI Specification 2.10', scope: 'Firmware de arranque, ESP e Secure Boot', relevance: 'Referência oficial para inicialização segura em x86-64 e ARM64.' },
    { name: 'ACPI 6.5', scope: 'Configuração de energia e enumeração de hardware', relevance: 'Fornece tabelas DSDT/SSDT/MADT para descoberta de CPUs e APIC.' },
    { name: 'PCIe 4.0 / 5.0 & NVMe 2.0', scope: 'Barramento e protocolo de armazenamento SSD', relevance: 'Suporta até 64K filas de submissão/conclusão paralelas diretamente sobre PCIe.' },
    { name: 'POSIX (IEEE Std 1003.1)', scope: 'Interface de processos, sinais, threads e ficheiros', relevance: 'Garante portabilidade entre Linux e sistemas UNIX-like.' },
    { name: 'TPM 2.0 (ISO/IEC 11889)', scope: 'Raiz de confiança por hardware e medição PCR', relevance: 'Suporta atestação remota e proteção de chaves de encriptação.' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção de hierarquia de CPU, NUMA e caches em Linux',
      language: 'bash',
      origin: 'oficial',
      code: `# Ver topologia de cores, threads SMT, caches e nós NUMA
lscpu --extended=CPU,CORE,SOCKET,NODE,CACHE
lscpu | grep -E "Model name|Byte Order|Virtualization|L1d|L2|L3"

# Verificar isolamento IOMMU e suporte a KPTI/mitigações de CPU
grep . /sys/devices/system/cpu/vulnerabilities/*

# Analisar page faults (minor vs major) e context switches por processo
pidstat -w -r -p 1 1 3`,
      explanation: 'Permite correlacionar latência de aplicação com major page faults (acessos reais ao disco), false sharing/topologia NUMA e estado das mitigações especulativas do kernel.',
    },
    {
      title: 'Inspeção de Secure Boot e arranque UEFI em Linux / Windows',
      language: 'bash',
      origin: 'oficial',
      code: `# Linux: confirmar modo UEFI, Secure Boot e entradas NVRAM
ls /sys/firmware/efi/efivars/
mokutil --sb-state
efibootmgr -v

# Windows (PowerShell como Administrador):
Confirm-SecureBootUEFI
Get-Tpm | Select-Object TpmPresent, TpmReady, ManagedAuthLevel
bcdedit /enum firmware`,
      explanation: 'Confirma se o sistema arrancou sob UEFI com Secure Boot ativo e permite auditar a ordem de entradas de boot em NVRAM (essencial em análise de persistência pré-SO / bootkits).',
    },
  ],
  practicalCases: [
    {
      title: 'Degradação súbita por Thrashing de Memória Virtual',
      context: 'Um servidor de análise apresenta 98% de utilização de I/O de disco e resposta extremamente lenta, apesar de utilização de CPU útil inferior a 15%.',
      analysisSteps: [
        'Verificar pressão de memória via `vmstat 1` (colunas `si`/`so` elevadas) ou `psi` (`/proc/pressure/memory`).',
        'Identificar processos com elevado crescimento de RSS e major page faults (`pidstat -r`).',
        'Confirmar se o pagefile/swap está saturado e se existe memory leak num serviço ou configuração excessiva de caches.',
        'Avaliar ajuste de cgroups/limites de memória ou redimensionamento de RAM física.',
      ],
      outcome: 'O sistema estava em thrashing: passava a maior parte do tempo a paginar páginas entre RAM e disco em vez de executar trabalho útil.',
      legalSecurityNote: 'Em sistemas sob investigação, evitar reiniciar ou alterar limites de swap antes de preservar dados voláteis autorizados.',
    },
    {
      title: 'Verificação de Integridade da Cadeia de Arranque em Estação Suspeita',
      context: 'Suspeita-se de persistência abaixo do sistema operativo (bootkit UEFI) após alteração anómala da ordem de arranque.',
      analysisSteps: [
        'Documentar estado atual de `Confirm-SecureBootUEFI` ou `mokutil --sb-state` e registar hashes da partição ESP (EFI System Partition).',
        'Inspecionar entradas anómalas na NVRAM (`efibootmgr -v` / `bcdedit /enum firmware`).',
        'Comparar binários `.efi` presentes em `/EFI/Boot/` e `/EFI/Microsoft/Boot/` com referências oficiais assinadas.',
      ],
      outcome: 'A alteração de um carregador `.efi` não assinado só é bloqueada se o Secure Boot estiver ativo e o `dbx` atualizado.',
      legalSecurityNote: 'Qualquer exame a equipamento apreendido deve respeitar autorização legal, bloqueador de escrita em aquisições de disco e cadeia de custódia documentada.',
    },
  ],
  diagrams: [
    {
      id: 'a1-m1-stack',
      title: 'Pilha de Execução: Hardware → Firmware → Kernel → Espaço de Utilizador',
      caption: 'Separação de privilégios entre Ring 0 (kernel) e Ring 3 (utilizador), mediada por syscalls e interrupções.',
      layout: 'layers',
      nodes: [
        { id: 'u', label: 'Espaço de Utilizador (Ring 3 / EL0)', sublabel: 'Aplicações, shells, serviços, bibliotecas (glibc / Win32)', tone: 'primary' },
        { id: 'k', label: 'Kernel (Ring 0 / EL1)', sublabel: 'Escalonador, Memória Virtual (MMU/TLB), VFS, Pilha de Rede, Drivers', tone: 'accent' },
        { id: 'f', label: 'Firmware (UEFI / ACPI / TPM 2.0)', sublabel: 'SEC → PEI → DXE → BDS · Secure Boot · Medição PCR', tone: 'warning' },
        { id: 'h', label: 'Hardware', sublabel: 'CPU (ALU/Registos/L1-L3) · DRAM · IOMMU · Barramento PCIe · NVMe/NIC', tone: 'default' },
      ],
    },
    {
      id: 'a1-m1-vmem',
      title: 'Caminho de Tradução de Endereço Virtual → Físico (x86-64)',
      caption: 'Se existir acerto (hit) na TLB evita-se o page walk de 4 níveis a partir do registo CR3.',
      layout: 'flow',
      nodes: [
        { id: 'va', label: 'Endereço Virtual', sublabel: '48 bits + 12 bits offset', tone: 'primary' },
        { id: 'tlb', label: 'Consulta TLB', sublabel: 'Cache de traduções', tone: 'success' },
        { id: 'pw', label: 'Page Walk (CR3)', sublabel: 'PML4 → PDPT → PD → PT', tone: 'warning' },
        { id: 'pa', label: 'Endereço Físico', sublabel: 'Frame DRAM ou Page Fault', tone: 'accent' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre Modelos de Kernel',
      headers: ['Critério', 'Monolítico (Linux)', 'Microkernel (seL4/QNX)', 'Híbrido (Windows NT/XNU)'],
      rows: [
        ['Drivers e FS', 'Espaço de kernel (Ring 0)', 'Espaço de utilizador (Ring 3)', 'Maioritariamente em kernel'],
        ['Desempenho IPC', 'Muito elevado (chamadas diretas)', 'Overhead de troca de mensagens', 'Intermédio / elevado'],
        ['Isolamento de falhas', 'Baixo (falha pode causar panic)', 'Muito elevado', 'Moderado'],
        ['Tamanho da TCB', 'Grande', 'Mínima (auditável formalmente)', 'Grande'],
      ],
    },
    {
      title: 'Processo vs. Thread',
      headers: ['Aspeto', 'Processo', 'Thread'],
      rows: [
        ['Espaço de endereçamento', 'Isolado (tabelas de páginas próprias)', 'Partilhado com o mesmo processo'],
        ['Recursos (ficheiros/sockets)', 'Independentes (salvo herança)', 'Partilhados'],
        ['Context switch', 'Mais caro (troca CR3/TLB)', 'Mais leve (troca registos/stack)'],
        ['Falha não tratada (ex.: segfault)', 'Termina apenas o processo', 'Pode derrubar todo o processo'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Escalonador', en: 'Scheduler', definition: 'Componente do kernel que decide que thread executa em cada núcleo de CPU.' },
    { pt: 'Falha de página', en: 'Page fault', definition: 'Exceção da MMU quando uma página virtual não está mapeada ou viola permissões.' },
    { pt: 'Mudança de contexto', en: 'Context switch', definition: 'Gravação do estado da thread atual e restauro da próxima thread pela CPU.' },
    { pt: 'Acesso direto à memória', en: 'Direct Memory Access (DMA)', definition: 'Transferência direta entre periférico e RAM sem intervenção byte-a-byte da CPU.' },
    { pt: 'Cópia na escrita', en: 'Copy-on-Write (CoW)', definition: 'Otimização que adia a duplicação de páginas partilhadas até à primeira escrita.' },
    { pt: 'Espaço de utilizador', en: 'User space', definition: 'Modo não privilegiado onde executam aplicações comuns.' },
    { pt: 'Raiz de confiança', en: 'Root of Trust', definition: 'Componente de hardware/firmware imutável que inicia a cadeia de verificação.' },
  ],
  commonErrors: [
    {
      misconception: 'Confundir memória virtual com ficheiro de swap/pagefile.',
      correction: 'A memória virtual é a abstração de endereçamento gerida pela MMU/tabelas de páginas para todos os processos; o swap/pagefile é apenas armazenamento secundário usado como backing store para páginas anónimas sob pressão.',
      examTip: 'Mesmo sem swap ativo, Linux e Windows utilizam memória virtual plenamente.',
    },
    {
      misconception: 'Afirmar que UEFI Secure Boot impede a instalação de qualquer sistema operativo não-Windows.',
      correction: 'O Secure Boot valida assinaturas criptográficas face às chaves presentes na NVRAM (`PK`, `KEK`, `db`). Distribuições Linux funcionam normalmente usando bootloaders assinados (ex.: shim) ou chaves próprias.',
      examTip: 'Secure Boot protege contra código não autorizado no arranque, não é sinónimo de bloqueio exclusivo a um fabricante.',
    },
    {
      misconception: 'Dizer que um context switch entre threads nunca afeta o desempenho.',
      correction: 'Apesar de não trocar CR3, excesso de threads concorrentes degrada caches L1/L2, gera contenção de locks e aumenta overhead de escalonamento.',
      examTip: 'Relacionar sempre número de threads prontas com núcleos físicos e carga de I/O.',
    },
  ],
  summary: [
    'A hierarquia de memória (registos → L1/L2/L3 → DRAM → NVMe/HDD) e a localidade de referência determinam o desempenho efetivo.',
    'UEFI + GPT + Secure Boot + TPM 2.0 estruturam a cadeia de arranque segura e mensurável antes do kernel.',
    'O kernel impõe isolamento através de anéis de privilégio, syscalls, paginação multinível (CR3/TLB/NX) e controlo de DMA via IOMMU.',
    'Processos isolam recursos e memória; threads partilham o espaço do processo para execução concorrente mais leve.',
    'As operações de I/O atravessam VFS, page cache, camada de bloco, drivers e interrupções/DMA.',
  ],
  consolidationQuestions: [
    {
      id: 'a1-m1-q1',
      kind: 'tecnica',
      question: 'Explique a diferença entre uma minor page fault e uma major page fault e indique qual delas penaliza mais o desempenho.',
      expectedPoints: [
        'Minor page fault: página já reside em RAM (ex.: CoW ou mapeamento lazy), apenas requer atualização da PTE.',
        'Major page fault: exige operação de I/O ao armazenamento secundário (swap ou ficheiro em disco).',
        'Major page fault é ordens de grandeza mais lenta devido à latência de SSD/HDD.',
      ],
    },
    {
      id: 'a1-m1-q2',
      kind: 'desenvolvimento',
      question: 'Descreva passo a passo o que ocorre desde que liga um computador com UEFI e Secure Boot até à execução de uma aplicação em espaço de utilizador que lê um ficheiro do disco NVMe.',
      expectedPoints: [
        'Fases UEFI: SEC → PEI → DXE → BDS, validação de assinatura do bootloader e medição TPM.',
        'Carga do kernel, ExitBootServices(), inicialização de paginação, interrupções e PID 1/smss.exe.',
        'Syscall read() (Ring 3 → Ring 0), verificação de permissões, VFS → FS → page cache → bloco/NVMe via DMA/MSI-X.',
      ],
    },
  ],
  references: [
    {
      title: 'Operating System Concepts (10th ed.)',
      source: 'Silberschatz, Galvin & Gagne (Wiley)',
      category: 'livro_referencia',
      detail: 'Referência clássica sobre processos, escalonamento, paginação, sincronização e subsistemas de I/O.',
    },
    {
      title: 'Modern Operating Systems (5th ed.)',
      source: 'Andrew S. Tanenbaum & Herbert Bos (Pearson)',
      category: 'livro_referencia',
      detail: 'Modelos de kernel, gestão de memória, virtualização e sistemas POSIX.',
    },
    {
      title: 'Windows Internals, Part 1 & 2 (7th ed.)',
      source: 'Pavel Yosifovich, Mark Russinovich, David Solomon & Alex Ionescu (Microsoft Press)',
      category: 'livro_referencia',
      detail: 'Arquitetura NT, EPROCESS/ETHREAD, gestão de memória e processo de arranque do Windows.',
    },
    {
      title: 'UEFI Specification 2.10',
      source: 'UEFI Forum',
      category: 'norma',
      detail: 'Especificação oficial das fases de arranque UEFI, GPT e variáveis de Secure Boot.',
    },
    {
      title: 'The Linux Kernel Documentation — Scheduler & Memory Management',
      source: 'kernel.org',
      category: 'documentacao_oficial',
      detail: 'Documentação técnica oficial sobre EEVDF, page tables, cgroups e blk-mq.',
    },
  ],
};
