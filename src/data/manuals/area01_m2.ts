import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A1_M2: TechnicalManualModule = {
  id: 'a1-m2',
  code: 'A1-M2',
  areaNumber: 1,
  title: 'Sistemas de Ficheiros e Estruturas em Disco',
  subtitle:
    'Análise interna, estruturas de metadados, journaling, Copy-on-Write, ACLs e recuperação de artefactos em APFS, ext4, NTFS, exFAT e FAT.',
  status: 'completo',
  estimatedReadingMinutes: 60,
  officialScopeNote:
    'Cobre integralmente os cinco sistemas de ficheiros expressamente listados no Anexo II: APFS, ext4, NTFS, exFAT e FAT. Aspetos de preservação forense e análise de timestamps são sinalizados como complementares.',
  relatedPecArea: 1,
  introduction: [
    'O sistema de ficheiros traduz uma sequência linear de blocos lógicos (LBA) numa hierarquia utilizável de diretórios, ficheiros, atributos, permissões e carimbos temporais. A arquitetura interna difere profundamente entre sistemas legados simples (FAT/exFAT), sistemas com journaling (ext4, NTFS) e sistemas modernos Copy-on-Write (APFS).',
    'Para um Especialista de Polícia Científica, conhecer estas estruturas é decisivo em recuperação de ficheiros eliminados, verificação de adulteração temporal (timestomping), identificação de fluxos ocultos (ADS) e garantia de integridade em operações de aquisição e preservação digital.',
  ],
  learningObjectives: [
    'Explicar a estrutura de alocação e metadados de FAT12/16/32, exFAT, NTFS, ext4 e APFS.',
    'Distinguir resiliência via journaling (metadados vs. dados) de arquiteturas Copy-on-Write com snapshots.',
    'Interpretar carimbos temporais (MACB / MFT `$STANDARD_INFORMATION` vs. `$FILE_NAME`), identificando indícios de manipulação.',
    'Reconhecer particularidades como Alternate Data Streams (NTFS), extents e inodes órfãos (ext4) e space sharing/encriptação por ficheiro (APFS).',
    'Avaliar limites técnicos (tamanho máximo de ficheiro/volume), compatibilidade entre plataformas e comportamento após eliminação de ficheiros.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Unidades de alocação, slack space e fragmentação',
      origin: 'oficial',
      body: 'Os sistemas de ficheiros não alocam bytes individuais, mas sim clusters ou blocos (ex.: 4 KiB em NTFS/ext4/APFS, até 32 MiB em exFAT). Um ficheiro de 500 bytes num cluster de 4 KiB desperdiça 3596 bytes no final do último cluster — o denominado file slack (composto por RAM slack legado em setores ou drive/cluster slack).',
    },
    {
      heading: 'Journaling vs. Copy-on-Write (CoW)',
      origin: 'oficial',
      body: 'Em sistemas sem journaling (FAT/exFAT), uma queda de energia a meio da atualização deixa tabelas inconsistentes. O journaling (ext4 JBD2, NTFS `$LogFile`) escreve primeiro a intenção num log transacional antes de atualizar as estruturas finais. O Copy-on-Write (APFS) nunca sobrescreve blocos ativos: escreve alterações em novos blocos livres e atualiza atomicamente o ponteiro da árvore raiz.',
    },
    {
      heading: 'Timestamps e resolução temporal',
      origin: 'complementar',
      body: 'FAT armazena hora local (sem fuso horário) com resolução de 2 s na modificação e apenas data no último acesso. NTFS usa UTC em intervalos de 100 ns desde 1 de janeiro de 1601 (FILETIME). ext4 e APFS utilizam UTC com resolução de nanossegundos (ext4 requer inode ≥ 256 bytes).',
    },
  ],
  deepExplanation: [
    {
      heading: '1. FAT (FAT12/16/32) e exFAT',
      origin: 'oficial',
      body: 'A família FAT organiza o volume em área reservada (VBR/boot sector), duas cópias da File Allocation Table (lista ligada de clusters), diretório raiz e área de dados. Cada entrada de diretório ocupa 32 bytes (mais entradas LFN — Long File Name — em UTF-16). Em FAT32, o tamanho máximo de ficheiro é 4 GiB − 1 (campo de 32 bits em bytes).',
      bulletPoints: [
        'Eliminação em FAT: substitui o primeiro byte do nome por `0xE5` e zera as entradas correspondentes na tabela FAT (fragmentação torna a recuperação difícil sem carving).',
        'exFAT: desenvolvido para media flash de grande capacidade (SDXC), elimina a limitação de 4 GiB (ficheiros até 16 EiB teóricos), introduz bitmap de alocação livre, campo NoFatChain para ficheiros contíguos e checksums em entradas de diretório. Continua sem journaling nem ACLs nativas.',
      ],
    },
    {
      heading: '2. NTFS (New Technology File System)',
      origin: 'oficial',
      body: 'Tudo no NTFS é um ficheiro — incluindo os próprios metadados — centrado na Master File Table (`$MFT`). Cada registo MFT tem normalmente 1024 bytes e contém atributos como `$STANDARD_INFORMATION` (0x10), `$FILE_NAME` (0x30), `$DATA` (0x80) e `$INDEX_ROOT`/`$INDEX_ALLOCATION` (0x90/0xA0) para diretórios em árvores B+.',
      bulletPoints: [
        'Atributos residentes vs. não residentes: ficheiros muito pequenos (ex.: ~700 bytes) residem diretamente dentro do registo `$MFT`, sem alocar cluster externo.',
        'Alternate Data Streams (ADS): múltiplos atributos `$DATA` com nome no mesmo ficheiro (ex.: `documento.pdf:Zone.Identifier`), usados pelo Windows para Mark-of-the-Web ou, abusivamente, para ocultação de payload.',
        'Journaling e auditoria: `$LogFile` garante consistência transacional; `$UsnJrnl` (`$J`) regista histórico de alterações de ficheiros e diretórios com grande valor de linha temporal.',
        'Segurança: Security Descriptors com DACL/SACL armazenados de forma deduplicada em `$Secure`.',
      ],
    },
    {
      heading: '3. ext4 (Fourth Extended Filesystem)',
      origin: 'oficial',
      body: 'Organizado em Block Groups contendo superblock (com backups), group descriptors, bitmaps de blocos e inodes, tabela de inodes e blocos de dados. Os nomes de ficheiro residem exclusivamente nas entradas de diretório (dentries), que mapeiam nome → número de inode.',
      bulletPoints: [
        'Extents: substituem ponteiros indiretos clássicos de ext2/ext3; cada extent descreve um intervalo contíguo de até 128 MiB (blocos de 4 KiB), reduzindo metadados e fragmentação.',
        'Modos de journaling (JBD2): `journal` (metadados + dados, mais lento), `ordered` (padrão: dados escritos antes do commit dos metadados) e `writeback` (apenas metadados, risco de dados antigos após crash).',
        'Timestamps em inodes de 256 bytes: `mtime`, `atime`, `ctime` (alteração de metadados/inode, não criação!) e `crtime`/`btime` (criação).',
        'Eliminação: remove a dentry do diretório, decrementa `link count` e, quando chega a zero e nenhum processo mantém o ficheiro aberto, liberta o inode e marca os blocos livres no bitmap.',
      ],
    },
    {
      heading: '4. APFS (Apple File System)',
      origin: 'oficial',
      body: 'Projetado para SSDs flash e encriptação nativa em macOS, iOS, iPadOS e watchOS. Um Container APFS agrega múltiplos volumes que partilham dinamicamente o mesmo espaço livre (space sharing), eliminando redimensionamento fixo de partições.',
      bulletPoints: [
        'Copy-on-Write e árvores B: cada alteração escreve novos blocos e cria um novo checkpoint; em caso de falha elétrica, o volume reverte para o último checkpoint consistente.',
        'Clones e Snapshots: clones partilham extents até haver modificação (cópia instantânea sem ocupar espaço); snapshots congelam o estado do volume num ponto temporal.',
        'Encriptação nativa (FileVault / Data Protection): suporta modos sem encriptação, chave única e múltiplas chaves com encriptação independente por ficheiro e metadados sensíveis (AES-XTS).',
        'TRIM em SSDs: em conjunto com flash NVMe, pode limpar rapidamente blocos libertados após eliminação, dificultando recuperação em discos ativos.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Estruturas críticas de metadados por sistema',
      origin: 'oficial',
      body: 'Cada sistema de ficheiros concentra o estado lógico em tabelas bem definidas.',
      bulletPoints: [
        'FAT/exFAT: VBR, Allocation Table (FAT), Allocation Bitmap (exFAT), Directory Entries.',
        'NTFS: `$MFT`, `$MFTMirr`, `$LogFile`, `$Volume`, `$Bitmap`, `$Secure`, `$Extend\\$UsnJrnl`.',
        'ext4: Superblock, Block Group Descriptor Table, Inode Table, Directory Hash Trees (HTree), JBD2 Journal.',
        'APFS: Container Superblock (NXSB), Object Map, Volume Superblock (APSB), File-System B-Tree, Snapshot Metadata Tree.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Abertura por caminho',
      detail: 'O sistema resolve recursivamente cada segmento do caminho nas árvores de diretório (HTree em ext4, B+ `$I30` em NTFS, B-Tree em APFS) até obter o identificador do ficheiro (inode / MFT entry / CNID).',
    },
    {
      step: 2,
      title: 'Verificação de controlo de acessos',
      detail: 'Valida bits POSIX/ACL (ext4), DACL do Security Descriptor (NTFS) ou permissões/Data Protection class (APFS) contra o UID/GID ou Access Token do processo.',
    },
    {
      step: 3,
      title: 'Alocação de espaço na escrita',
      detail: 'Em NTFS/ext4 reserva clusters/extents livres no bitmap e regista intenção no journal (`$LogFile`/JBD2). Em APFS aloca novos blocos livres sem tocar nos blocos do checkpoint anterior.',
    },
    {
      step: 4,
      title: 'Atualização de timestamps e commit',
      detail: 'Atualiza atributos temporais e confirma a transação (journal commit em ext4/NTFS ou atualização do superblock de checkpoint em APFS).',
    },
    {
      step: 5,
      title: 'Eliminação e efeito de TRIM',
      detail: 'A eliminação lógica remove a referência do diretório e marca espaço como livre; em SSDs com TRIM/UNMAP ativo, o controlador pode descartar eletronicamente o mapeamento físico dos blocos.',
    },
  ],
  protocolsAndStandards: [
    { name: 'Microsoft exFAT File System Specification', scope: 'Especificação oficial aberta do formato exFAT', relevance: 'Referência primária para estrutura de boot sector, bitmaps e directory entries.' },
    { name: 'ISO/IEC 27037:2012', scope: 'Identificação, recolha, aquisição e preservação de evidência digital', relevance: 'Orientação sobre preservação de suportes e integridade lógica/física.' },
    { name: 'Apple File System Reference', scope: 'Documentação oficial da Apple sobre contentores, CoW e encriptação APFS', relevance: 'Define estruturas NXSB/APSB, snapshots e gestão de chaves.' },
    { name: 'ext4 Disk Layout (kernel.org)', scope: 'Especificação oficial de inodes, extents e JBD2', relevance: 'Base técnica para interpretação de block groups e timestamps de 64 bits.' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção de inode, extents e timestamps completos em Linux (ext4)',
      language: 'bash',
      origin: 'oficial',
      code: `# Ver todos os timestamps (atime, mtime, ctime, btime) e número de inode
stat /var/log/syslog

# Inspecionar alocação física de extents (ficheiro vs. LBA)
filefrag -v /var/log/syslog

# Consultar parâmetros do superblock (tamanho de bloco, inode, features)
sudo tune2fs -l /dev/sda2 | grep -E "Block size|Inode size|Filesystem features|Journal"`,
      explanation: 'Permite verificar o tamanho real do inode (256 B necessário para nanossegundos e crtime/btime), confirmar `extents` ativos e mapear fragmentação física.',
    },
    {
      title: 'Deteção de Alternate Data Streams (ADS) em NTFS (Windows PowerShell)',
      language: 'powershell',
      origin: 'complementar',
      code: `# Listar todos os fluxos de dados (incluindo ocultos) num ficheiro
Get-Item -Path ".\\relatorio.pdf" -Stream *

# Ler o fluxo Zone.Identifier (Mark-of-the-Web)
Get-Content -Path ".\\relatorio.pdf" -Stream Zone.Identifier

# Consultar metadados resumidos do USN Journal (requer privilégios de Admin)
fsutil usn queryjournal C:`,
      explanation: 'O fluxo `Zone.Identifier` preserva frequentemente a origem de transferência (URL/referrer) de um ficheiro descarregado; outros nomes de fluxo podem ocultar conteúdo adicional.',
    },
  ],
  practicalCases: [
    {
      title: 'Suspeita de Timestomping em Ficheiro NTFS',
      context: 'Um executável suspeito apresenta data de criação e modificação de há 4 anos, incompatível com o restante contexto de instalação.',
      analysisSteps: [
        'Comparar os 4 timestamps MACB do atributo `$STANDARD_INFORMATION` (0x10) com os do atributo `$FILE_NAME` (0x30) no registo `$MFT`.',
        'Ferramentas comuns em espaço de utilizador alteram `$SI` mas normalmente não conseguem alterar `$FN` (gerido pelo kernel).',
        'Correlacionar com registos `$UsnJrnl` e eventos de sistema para estabelecer o intervalo temporal real.',
      ],
      outcome: 'Quando `$SI` é anterior a `$FN` ou apresenta zeros nos campos de sub-segundo (nanossegundos truncados), existe forte indicador técnico de manipulação temporal.',
      legalSecurityNote: 'Documentar sempre o fuso horário configurado no sistema, origem dos dados e trabalhar exclusivamente sobre cópia forense verificada por hash.',
    },
    {
      title: 'Recuperação em Pen USB formatada em exFAT vs. SSD com APFS',
      context: 'Eliminação acidental de documentos num volume exFAT removível e num portátil recente com SSD APFS.',
      analysisSteps: [
        'No exFAT, desligar imediatamente gravações e efetuar imagem bit-a-bit antes de analisar entradas libertadas e executar carving.',
        'No APFS, verificar existência de snapshots locais (ex.: Time Machine local snapshots) antes de tentar carving.',
        'Registar se o disco interno suportava TRIM/FileVault, que altera drasticamente a recuperabilidade de blocos apagados.',
      ],
      outcome: 'No exFAT a ausência de TRIM e journaling simples costuma permitir recuperação elevada em ficheiros contíguos; no APFS ativo com TRIM/FileVault, os snapshots locais são a principal via de recuperação.',
      legalSecurityNote: 'A análise de um dispositivo cifrado requer credenciais/chave legítimas de recuperação ou autorização legal aplicável.',
    },
  ],
  diagrams: [
    {
      id: 'a1-m2-ntfs',
      title: 'Anatomia Simplificada de um Registo $MFT (NTFS — 1024 bytes)',
      caption: 'Atributos pequenos podem ser residentes (dados dentro do próprio registo MFT) ou não residentes (data runs apontando para clusters).',
      layout: 'flow',
      nodes: [
        { id: 'hdr', label: 'Cabeçalho MFT', sublabel: 'FILE signature, seq, flags', tone: 'default' },
        { id: 'si', label: '$STANDARD_INFO', sublabel: '0x10 · MACB (UTC) + flags', tone: 'primary' },
        { id: 'fn', label: '$FILE_NAME', sublabel: '0x30 · Nome + MACB kernel', tone: 'accent' },
        { id: 'data', label: '$DATA (0x80)', sublabel: 'Residente ou Data Runs + ADS', tone: 'success' },
      ],
    },
    {
      id: 'a1-m2-apfs',
      title: 'Arquitetura de Contentor e Space Sharing (APFS)',
      caption: 'Vários volumes lógicos partilham dinamicamente o mesmo conjunto de blocos físicos com Copy-on-Write.',
      layout: 'layers',
      nodes: [
        { id: 'vols', label: 'Volumes APFS (Partilha Dinâmica)', sublabel: 'Volume Sistema (RO) · Volume Data (RW) · Preboot · VM · Recovery', tone: 'primary' },
        { id: 'snap', label: 'Snapshots & Clones', sublabel: 'Árvores B imutáveis e extents partilhados Copy-on-Write', tone: 'accent' },
        { id: 'cnt', label: 'Container APFS (NXSB)', sublabel: 'Object Map · Space Manager · Encriptação AES-XTS', tone: 'warning' },
        { id: 'ssd', label: 'Dispositivo Físico (NVMe/SSD)', sublabel: 'Partição GPT + TRIM nativo', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação Técnica Oficial: APFS vs. ext4 vs. NTFS vs. exFAT vs. FAT32',
      headers: ['Sistema', 'Integridade / Escrita', 'ACLs / Segurança', 'Max. Ficheiro', 'Timestamps', 'Uso típico'],
      rows: [
        ['APFS', 'Copy-on-Write + Checkpoints', 'POSIX + ACL + AES-XTS nativo', '8 EiB (teórico)', 'UTC, ns', 'macOS / iOS / SSD'],
        ['ext4', 'Journaling (JBD2)', 'POSIX + xattr / ACL / SELinux', '16 TiB (blocos 4 KiB)', 'UTC, ns (inode 256B)', 'Linux'],
        ['NTFS', 'Journaling ($LogFile/$UsnJrnl)', 'DACL/SACL ($Secure) + EFS', '16 TiB – 8 PiB*', 'UTC, 100 ns', 'Windows'],
        ['exFAT', 'Sem journaling', 'Não nativas', '16 EiB (teórico)', 'Local + offset, 10 ms/2 s', 'SDXC / USB flash'],
        ['FAT32', 'Sem journaling', 'Não nativas', '4 GiB − 1 byte', 'Hora local, 2 s (mod.)', 'ESP UEFI / Legado'],
      ],
      note: '*Em NTFS, o limite prático depende da versão do Windows e do tamanho de cluster configurado.',
    },
  ],
  bilingualGlossary: [
    { pt: 'Tabela Mestra de Ficheiros', en: 'Master File Table (MFT)', definition: 'Base de dados central do NTFS com um registo por ficheiro/diretório.' },
    { pt: 'Fluxos alternativos de dados', en: 'Alternate Data Streams (ADS)', definition: 'Atributos `$DATA` adicionais associados a um ficheiro NTFS.' },
    { pt: 'Registo transacional', en: 'Journaling', definition: 'Mecanismo que regista alterações pendentes antes do commit para consistência após falhas.' },
    { pt: 'Partilha dinâmica de espaço', en: 'Space sharing', definition: 'Capacidade de vários volumes APFS usarem livremente o espaço não alocado do container.' },
    { pt: 'Instantâneo', en: 'Snapshot', definition: 'Vista imutável e pontual do estado de um volume num dado instante.' },
    { pt: 'Espaço residual', en: 'Slack space', definition: 'Espaço não utilizado no final do último cluster alocado a um ficheiro.' },
    { pt: 'Manipulação temporal', en: 'Timestomping', definition: 'Alteração deliberada de carimbos temporais de ficheiros para ocultar atividade.' },
  ],
  commonErrors: [
    {
      misconception: 'Em Linux (ext4), `ctime` significa creation time.',
      correction: '`ctime` é change time — regista a última alteração aos metadados/inode (permissões, dono, nome/hardlink). O tempo de criação é `btime` / `crtime`.',
      examTip: 'Clássico de exame: `mtime` (conteúdo), `atime` (acesso), `ctime` (inode), `btime` (criação).',
    },
    {
      misconception: 'Formatação rápida apaga fisicamente todos os dados do disco.',
      correction: 'A formatação rápida recria apenas estruturas essenciais do sistema de ficheiros (tabelas/superblocks), mantendo a maioria dos blocos de dados intactos até serem sobrescritos ou descartados por TRIM.',
      examTip: 'Em SSDs modernos com TRIM, uma formatação rápida pode enviar comandos Discard/UNMAP que impossibilitam a recuperação.',
    },
  ],
  summary: [
    'FAT32 limita ficheiros a 4 GiB − 1 e não tem journaling nem ACLs; exFAT remove o limite de 4 GiB para media flash, mas continua sem journaling.',
    'NTFS centra-se na `$MFT`, suporta journaling (`$LogFile`/`$UsnJrnl`), ACLs (`$Secure`), atributos residentes e Alternate Data Streams.',
    'ext4 utiliza Block Groups, inodes, extents e journaling JBD2 (padrão `ordered`), diferenciando `mtime`, `atime`, `ctime` e `btime`.',
    'APFS foi concebido para flash SSD com contentores de space sharing, Copy-on-Write, clones, snapshots e encriptação nativa.',
  ],
  consolidationQuestions: [
    {
      id: 'a1-m2-q1',
      kind: 'tecnica',
      question: 'Explique porque é que a análise comparada entre `$STANDARD_INFORMATION` e `$FILE_NAME` no NTFS ajuda a detetar timestomping.',
      expectedPoints: [
        'Ambos guardam timestamps MACB em UTC (resolução 100 ns).',
        'APIs de utilizador conseguem modificar `$SI`, mas `$FN` é atualizado sobretudo pelo kernel em operações de criação/renomeação.',
        'Inconsistências (`$SI` anterior a `$FN`) ou truncagem de sub-segundos são indicadores técnicos de adulteração.',
      ],
    },
    {
      id: 'a1-m2-q2',
      kind: 'desenvolvimento',
      question: 'Compare os mecanismos de resiliência após falha elétrica em FAT32, ext4 (modo ordered) e APFS.',
      expectedPoints: [
        'FAT32: sem journal, risco elevado de perda ou inconsistência na FAT e diretórios.',
        'ext4 ordered: grava dados antes de registar commit de metadados no JBD2, prevenindo metadados a apontar para lixo.',
        'APFS: Copy-on-Write nunca sobrescreve blocos do checkpoint válido; falha reverte atomicamente ao último checkpoint íntegro.',
      ],
    },
  ],
  references: [
    {
      title: 'File System Forensic Analysis',
      source: 'Brian Carrier (Addison-Wesley)',
      category: 'livro_referencia',
      detail: 'Referência técnica de referência sobre estruturas internas de FAT, NTFS e família ext.',
    },
    {
      title: 'Apple File System Reference',
      source: 'Apple Developer Documentation',
      category: 'documentacao_oficial',
      detail: 'Estruturas oficiais de contentores, checkpoints, B-trees, snapshots e encriptação APFS.',
    },
    {
      title: 'ext4 Disk Layout & JBD2',
      source: 'The Linux Kernel Documentation (kernel.org)',
      category: 'documentacao_oficial',
      detail: 'Especificação de inodes, extents, HTree e modos de journaling.',
    },
    {
      title: 'exFAT File System Specification',
      source: 'Microsoft Learn',
      category: 'documentacao_oficial',
      detail: 'Especificação técnica oficial do sistema de ficheiros exFAT.',
    },
  ],
};
