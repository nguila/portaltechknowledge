import { PEC_DEV_QUESTIONS, PEC_MCQ_BANK } from '../pec';
import { QuestionBankItem, QuestionBankState } from '../../types/questionBank';

export const EMPTY_QBANK_STATE: QuestionBankState = {
  records: {},
  approvedCustomItems: [],
  pendingDrafts: [],
  lastUpdatedAt: null,
};

/**
 * Questões originais complementares cobrindo os 7 tipos pedagógicos:
 * verdadeiro/falso, associação, identificação de componentes, interpretação
 * de cenários, resposta curta e questões adicionais de escolha múltipla.
 * Nenhuma destas questões é apresentada como oficial de concursos anteriores.
 */
export const EXTENDED_QUESTION_ITEMS: QuestionBankItem[] = [
  // VERDADEIRO / FALSO
  {
    id: 'qb-vf-01',
    type: 'verdadeiro_falso',
    areaNumber: 1,
    moduleCode: 'A1-M1',
    topic: 'Memória virtual e paginação',
    subtopic: 'TLB vs. Page Fault',
    difficulty: 'Base',
    origin: 'original',
    reference: 'Silberschatz et al. — Operating System Concepts (conceito fundamental)',
    statement:
      'Um TLB miss (falha na Translation Lookaside Buffer) implica necessariamente que ocorreu uma page fault e que o sistema operativo tem de ler a página a partir do disco.',
    correctBoolean: false,
    explanation:
      'Falso. Um TLB miss significa apenas que a tradução virtual→física não estava em cache na TLB; a MMU ou o SO consulta as tabelas de páginas em RAM. Só ocorre page fault se a entrada da tabela de páginas indicar que a página não está presente em memória física.',
  },
  {
    id: 'qb-vf-02',
    type: 'verdadeiro_falso',
    areaNumber: 1,
    moduleCode: 'A1-M2',
    topic: 'Sistemas de ficheiros (ext4 / NTFS)',
    subtopic: 'Journaling vs. Cópia de segurança',
    difficulty: 'Base',
    origin: 'original',
    reference: 'Kernel Linux ext4 documentation; Microsoft Learn NTFS Overview',
    statement:
      'O mecanismo de journaling (registo em diário) de metadados no ext4 ou no NTFS substitui uma política de backups, pois recupera automaticamente o conteúdo de ficheiros apagados pelo utilizador.',
    correctBoolean: false,
    explanation:
      'Falso. O journaling assegura consistência estrutural do sistema de ficheiros após falhas súbitas (como quebra de energia), evitando corrupção de metadados; não protege contra eliminação lógica pelo utilizador, ransomware ou falha física do disco.',
  },
  {
    id: 'qb-vf-03',
    type: 'verdadeiro_falso',
    areaNumber: 2,
    moduleCode: 'A2-M1',
    topic: 'Modelo OSI e TCP/IP',
    subtopic: 'Cabeçalhos de transporte',
    difficulty: 'Base',
    origin: 'original',
    reference: 'RFC 9293 (TCP) e RFC 768 (UDP)',
    statement:
      'O protocolo UDP não garante ordem de entrega, retransmissão de pacotes perdidos nem controlo de congestionamento na própria camada de transporte.',
    correctBoolean: true,
    explanation:
      'Verdadeiro. O UDP oferece um serviço leve sem ligação (connectionless) com checksum opcional em IPv4 (obrigatório em IPv6). Funcionalidades de fiabilidade ou ordenação, quando necessárias, têm de ser implementadas na camada de aplicação (como no QUIC).',
  },
  {
    id: 'qb-vf-04',
    type: 'verdadeiro_falso',
    areaNumber: 3,
    moduleCode: 'A3-M2',
    topic: 'Criptografia aplicada',
    subtopic: 'Funções de hash vs. cifragem',
    difficulty: 'Base',
    origin: 'original',
    reference: 'NIST FIPS 180-4 (SHA-2)',
    statement:
      'Uma função de hash criptográfica como o SHA-256 permite reverter matematicamente o resumo (digest) para recuperar o ficheiro original mediante a chave pública do autor.',
    correctBoolean: false,
    explanation:
      'Falso. Funções de hash criptográficas são unidirecionais (resistentes à pré-imagem) e não utilizam chave para produzir o resumo. São usadas para verificação de integridade (por exemplo, preservação de prova digital), não para cifragem reversível.',
  },
  {
    id: 'qb-vf-05',
    type: 'verdadeiro_falso',
    areaNumber: 1,
    moduleCode: 'A1-M3',
    topic: 'Active Directory e Kerberos',
    subtopic: 'TGT e relógios',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'RFC 4120 (Kerberos v5)',
    statement:
      'No Kerberos v5, a dessincronização acentuada de relógios (clock skew) entre o cliente e o KDC pode provocar rejeição da autenticação para mitigação de ataques de repetição (replay).',
    correctBoolean: true,
    explanation:
      'Verdadeiro. Os autenticadores Kerberos incluem carimbos temporais (timestamps). Por norma, desvios superiores à janela configurada (tipicamente 5 minutos) levam à recusa do pedido para impedir reutilização de bilhetes intercetados.',
  },
  {
    id: 'qb-vf-06',
    type: 'verdadeiro_falso',
    areaNumber: 6,
    moduleCode: 'A6-M1',
    topic: 'Bases de dados relacionais',
    subtopic: 'Propriedades ACID',
    difficulty: 'Base',
    origin: 'original',
    reference: 'Literatura clássica de SGBD (ACID)',
    statement:
      'A propriedade de Durabilidade (D em ACID) garante que, após uma transação ser confirmada (COMMIT), os seus efeitos persistem mesmo em caso de falha subsequente do processo ou reinício do sistema.',
    correctBoolean: true,
    explanation:
      'Verdadeiro. A durabilidade é habitualmente implementada com Write-Ahead Logging (WAL) e sincronização periódica ou imediata para armazenamento não volátil antes de devolver sucesso ao cliente.',
  },
  {
    id: 'qb-vf-07',
    type: 'verdadeiro_falso',
    areaNumber: 10,
    moduleCode: 'A10-M1',
    topic: 'Computação forense e cadeia de custódia',
    subtopic: 'Aquisição forense',
    difficulty: 'Base',
    origin: 'original',
    reference: 'ISO/IEC 27037:2012 (conceitos gerais)',
    statement:
      'Na análise forense de discos apreendidos, recomenda-se executar ferramentas diretamente no disco original em modo escrita para acelerar a indexação de ficheiros.',
    correctBoolean: false,
    explanation:
      'Falso. A boa prática forense exige preservar o original intacto, recorrendo a bloqueador de escrita (write blocker) de hardware ou software validado para gerar imagem forense bit-a-bit acompanhada de hash criptográfico verificável em cada etapa.',
  },

  // ASSOCIAÇÃO DE CONCEITOS
  {
    id: 'qb-as-01',
    type: 'associacao',
    areaNumber: 1,
    moduleCode: 'A1-M2',
    topic: 'Estruturas internas de sistemas de ficheiros',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'Documentação NTFS (Microsoft) e ext4 (Linux kernel)',
    statement:
      'Associa cada estrutura de sistema de ficheiros à sua função principal.',
    pairs: [
      { left: 'MFT (NTFS)', right: 'Tabela mestre onde cada ficheiro ou diretório possui um ou mais registos com atributos ($STANDARD_INFORMATION, $DATA)' },
      { left: 'Inode (ext4)', right: 'Estrutura de metadados (permissões, timestamps, tamanho, ponteiros/extents) separada do nome do ficheiro' },
      { left: 'Superblock (ext4)', right: 'Metadados globais do volume (tamanho de bloco, total de inodes, estado de montagem e UUID)' },
      { left: 'USN Journal ($UsnJrnl)', right: 'Registo sequencial de alterações a ficheiros e diretórios útil em reconstrução temporal NTFS' },
    ],
    explanation:
      'Em forense de sistemas de ficheiros, distinguir estruturas globais (Superblock), registos de metadados (Inode / MFT) e registos de atividade (USN Journal) é essencial para correlacionar criação, modificação e eliminação de artefactos.',
  },
  {
    id: 'qb-as-02',
    type: 'associacao',
    areaNumber: 2,
    moduleCode: 'A2-M2',
    topic: 'Protocolos de rede e portas típicas',
    difficulty: 'Base',
    origin: 'original',
    reference: 'IANA Service Name and Transport Protocol Port Number Registry',
    statement:
      'Associa cada protocolo ao respetivo papel operacional e porta padrão.',
    pairs: [
      { left: 'DNS (UDP/TCP 53)', right: 'Resolução hierárquica de nomes de domínio para endereços IP e registos auxiliares (MX, TXT)' },
      { left: 'SSH (TCP 22)', right: 'Administração remota cifrada, transferência segura (SFTP/SCP) e tunelamento de sessões' },
      { left: 'TLS/HTTPS (TCP 443)', right: 'Confidencialidade, integridade e autenticação do servidor na comunicação HTTP' },
      { left: 'SMB (TCP 445)', right: 'Partilha de ficheiros, impressoras e comunicação IPC em redes Windows/Samba' },
    ],
    explanation:
      'Conhecer portas padrão e funções permite triagem rápida de capturas de tráfego (PCAP) e logs de firewall, sem ignorar que serviços maliciosos ou legítimos podem operar em portas não padronizadas.',
  },
  {
    id: 'qb-as-03',
    type: 'associacao',
    areaNumber: 3,
    moduleCode: 'A3-M1',
    topic: 'Controlo de acessos e segurança de sistemas',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'NIST SP 800-53 (conceitos de controlo de acesso)',
    statement:
      'Associa cada conceito de cibersegurança à definição que melhor o representa.',
    pairs: [
      { left: 'Autenticação (AuthN)', right: 'Verificação da identidade declarada por um utilizador, dispositivo ou serviço' },
      { left: 'Autorização (AuthZ)', right: 'Determinação das ações e recursos permitidos a uma identidade já autenticada' },
      { left: 'Não-repúdio', right: 'Propriedade que dificulta negar a autoria ou emissão de uma ação/mensagem assinada digitalmente' },
      { left: 'Princípio do menor privilégio', right: 'Atribuir apenas as permissões estritamente necessárias ao desempenho da função' },
    ],
    explanation:
      'Em auditorias de segurança e incidentes, falhas de autorização (ex.: escalação horizontal) são frequentemente confundidas com falhas de autenticação.',
  },
  {
    id: 'qb-as-04',
    type: 'associacao',
    areaNumber: 1,
    moduleCode: 'A1-M4',
    topic: 'Virtualização, contentores e cloud',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'NIST SP 800-145; documentação Linux namespaces/cgroups',
    statement:
      'Associa cada mecanismo técnico ao ambiente correspondente.',
    pairs: [
      { left: 'Namespaces (Linux)', right: 'Isolamento de visibilidade de PIDs, rede, pontos de montagem e utilizadores num contentor' },
      { left: 'cgroups (Linux)', right: 'Limitação e contabilização de recursos (CPU, memória, I/O) entre grupos de processos' },
      { left: 'Hypervisor Tipo 1', right: 'Camada bare-metal que executa diretamente sobre o hardware físico para alojar VMs' },
      { left: 'Modelo de responsabilidade partilhada', right: 'Divisão de deveres de segurança entre fornecedor cloud e cliente consoante IaaS, PaaS ou SaaS' },
    ],
    explanation:
      'Contentores partilham o kernel do anfitrião e isolam via namespaces/cgroups; VMs virtualizam hardware através de hypervisor.',
  },

  // IDENTIFICAÇÃO DE COMPONENTES
  {
    id: 'qb-id-01',
    type: 'identificacao',
    areaNumber: 1,
    moduleCode: 'A1-M3',
    topic: 'Hive do Registo do Windows',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'Microsoft Learn — Registry Hives',
    statement:
      'Numa análise forense offline a um sistema Windows, em que ficheiro de hive do Registo (localizado tipicamente em C:\\Windows\\System32\\config) encontras prioritariamente as associações de controladores de arranque, serviços do sistema e configuração de rede da máquina?',
    options: [
      'SYSTEM',
      'NTUSER.DAT',
      'UsrClass.dat',
      'SAM',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: o ficheiro SYSTEM armazena a chave HKLM\\SYSTEM (ControlSet001, serviços, interfaces de rede, dispositivos USBSTOR).',
      'NTUSER.DAT pertence ao perfil de cada utilizador (HKCU) — guarda preferências, RecentDocs e UserAssist.',
      'UsrClass.dat contém extensões de shell do utilizador (como ShellBags).',
      'SAM guarda contas locais e metadados de autenticação local, não serviços nem interfaces de rede.',
    ],
    explanation:
      'A hive SYSTEM é fundamental para identificar fuso horário configurado, serviços persistentes, interfaces TCP/IP e histórico de ligação de dispositivos USB.',
  },
  {
    id: 'qb-id-02',
    type: 'identificacao',
    areaNumber: 1,
    moduleCode: 'A1-M1',
    topic: 'Hierarquia de arranque moderno (UEFI)',
    difficulty: 'Base',
    origin: 'original',
    reference: 'UEFI Specification (conceitos gerais)',
    statement:
      'Qual componente de hardware/firmware valida a assinatura digital do bootloader quando o modo Secure Boot está ativo num sistema moderno?',
    options: [
      'Firmware UEFI (usando bases de chaves PK, KEK, db e dbx)',
      'Gestor de janelas em modo utilizador (user space)',
      'Tabela de rotas IPv4 do kernel',
      'Cache L1 de instruções do processador',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: o firmware UEFI verifica a cadeia de confiança comparando assinaturas contra db (autorizadas) e dbx (revogadas).',
      'O gestor de janelas executa muito depois do arranque do kernel.',
      'A tabela de rotas pertence à pilha de rede.',
      'A cache L1 apenas armazena temporariamente instruções/dados sem política criptográfica de arranque.',
    ],
    explanation:
      'O Secure Boot impede a execução de bootloaders ou drivers de arranque não assinados por certificados confiáveis, mitigando bootkits.',
  },
  {
    id: 'qb-id-03',
    type: 'identificacao',
    areaNumber: 9,
    moduleCode: 'A9-M1',
    topic: 'Componentes de geolocalização e GNSS',
    difficulty: 'Base',
    origin: 'original',
    reference: 'Conceitos gerais de metadados EXIF e GNSS',
    statement:
      'Qual componente ou fonte técnica permite registar coordenadas geográficas diretamente no cabeçalho de uma fotografia captada por um smartphone?',
    options: [
      'Segmento de metadados EXIF (GPS IFD)',
      'Cabeçalho HTTP Referer',
      'Registo ARP da placa de rede',
      'Campo TTL do datagrama IPv4',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: o EXIF pode conter etiquetas GPSLatitude, GPSLongitude, GPSAltitude e GPSTimeStamp (nota: podem ser removidas ou manipuladas).',
      'Referer é um cabeçalho HTTP de origem de navegação.',
      'ARP mapeia endereços IP para MAC na rede local.',
      'TTL limita o número de saltos (hops) de um pacote IP.',
    ],
    explanation:
      'Na avaliação pericial de imagens digitais, metadados EXIF constituem indício relevante, mas devem ser sempre corroborados por outras fontes (antenas, logs, sombras/contexto) pois são facilmente adulteráveis.',
  },

  // INTERPRETAÇÃO DE CENÁRIOS TÉCNICOS
  {
    id: 'qb-cn-01',
    type: 'cenario',
    areaNumber: 1,
    moduleCode: 'A1-M3',
    topic: 'Investigação de persistência e execução remota',
    difficulty: 'Avançada',
    origin: 'original',
    reference: 'Conceitos operacionais de Windows Event Log e resposta a incidentes',
    scenarioContext:
      'Durante uma triagem a um servidor Windows Server, detetas uma tarefa agendada recém-criada às 03:14 UTC que executa powershell.exe a partir de uma conta de serviço que normalmente apenas inicia um serviço local de base de dados. Não há histórico de acesso interativo pela consola física.',
    statement:
      'Qual combinação inicial de artefactos oferece maior valor probatório imediato para esclarecer a origem e o âmbito da atividade?',
    options: [
      'Eventos de segurança (4624/4672, 4698), Operational log de TaskScheduler, logs de PowerShell (Script Block 4104) e verificação da árvore de processos/ligações ativas.',
      'Reiniciar imediatamente o servidor para limpar a memória RAM e reexecutar a verificação de antivírus no arranque.',
      'Apenas alterar a palavra-passe do administrador local e eliminar a tarefa agendada sem exportação prévia.',
      'Desativar o registo de eventos (Event Log service) para evitar sobrecarga de disco durante a análise.',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: preserva contexto de autenticação (4624), privilégios (4672), criação de tarefa (4698) e conteúdo de script (4104) antes de qualquer ação disruptiva.',
      'Reiniciar destrói artefactos voláteis críticos em memória RAM (ligações, processos em execução, chaves ou código injetado).',
      'Apagar a tarefa sem recolha prévia compromete a preservação da evidência e a cronologia do incidente.',
      'Desativar logs interrompe a visibilidade forense.',
    ],
    explanation:
      'Antes de conter ou erradicar, é crucial recolher evidência volátil e exportar logs relevantes garantindo integridade temporal e hash criptográfico das exportações.',
  },
  {
    id: 'qb-cn-02',
    type: 'cenario',
    areaNumber: 3,
    moduleCode: 'A3-M2',
    topic: 'Análise de exfiltração e tráfego DNS',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'NIST SP 800-61 (conceitos de deteção e análise de incidentes)',
    scenarioContext:
      'Um analista observa milhares de pedidos DNS TXT sequenciais para subdomínios muito longos com aspeto codificado (Base32/hex) pertencentes a um domínio recém-registado, originados por um único posto interno fora do horário laboral.',
    statement:
      'Qual hipótese técnica explica de forma mais plausível este padrão de tráfego?',
    options: [
      'Possível tunelamento ou canal de comando/exfiltração sobre DNS (DNS tunneling).',
      'Atualização normal de cache ARP da rede local.',
      'Balanceamento de carga nativo do protocolo ICMP.',
      'Negociação rotineira de renovação DHCP na sub-rede.',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: payloads longos e de elevada entropia em labels DNS e respostas TXT são indicadores clássicos de DNS tunneling (embora exija validação pericial para afastar falsos positivos de telemetria legítima).',
      'ARP opera em camada 2 local e não gera pedidos DNS TXT.',
      'ICMP não faz balanceamento DNS.',
      'DHCP usa UDP 67/68 em broadcast/unicast para atribuição IP.',
    ],
    explanation:
      'É essencial distinguir hipótese de confirmação: deve cruzar-se o tráfego DNS com o processo gerador no endpoint, histórico de reputação e conteúdo efetivamente transmitido.',
  },
  {
    id: 'qb-cn-03',
    type: 'cenario',
    areaNumber: 5,
    moduleCode: 'A5-M1',
    topic: 'Segurança de APIs e código',
    difficulty: 'Intermédia',
    origin: 'original',
    reference: 'OWASP Top 10 / CWE-89 (SQL Injection)',
    scenarioContext:
      'Numa aplicação web interna, uma pesquisa de registos constrói diretamente uma instrução SQL concatenando texto do utilizador: "SELECT * FROM processos WHERE ref = \'" + q + "\'".',
    statement:
      'Qual correção estrutural mitiga eficazmente o risco de injeção SQL (SQL Injection)?',
    options: [
      'Utilizar consultas parametrizadas (prepared statements) separando código SQL de dados fornecidos pelo utilizador.',
      'Esconder o campo de pesquisa em dispositivos móveis.',
      'Converter a palavra "SELECT" para minúsculas no lado do cliente.',
      'Substituir o método HTTP GET por POST mantendo a concatenação no servidor.',
    ],
    correctIndex: 0,
    wrongRationales: [
      'Correto: consultas parametrizadas garantem que a entrada do utilizador é tratada estritamente como valor de dados e nunca interpretada como sintaxe SQL.',
      'A ocultação visual não protege a API nem o servidor.',
      'A validação apenas no cliente ou alteração de capitalização é trivialmente contornável.',
      'Mudar de GET para POST não impede a concatenação insegura no servidor.',
    ],
    explanation:
      'A parametrização, aliada ao princípio do menor privilégio na conta da base de dados e à validação de formato de entrada, constitui a defesa padrão contra SQLi.',
  },

  // RESPOSTA CURTA
  {
    id: 'qb-rc-01',
    type: 'resposta_curta',
    areaNumber: 1,
    moduleCode: 'A1-M2',
    topic: 'Timestamps NTFS',
    difficulty: 'Avançada',
    origin: 'original',
    reference: 'Documentação NTFS — $STANDARD_INFORMATION vs $FILE_NAME',
    statement:
      'Indica o nome dos dois atributos da MFT em NTFS frequentemente comparados por analistas forenses para detetar eventual manipulação temporal (timestomping).',
    expectedKeywords: ['STANDARD_INFORMATION', 'FILE_NAME'],
    modelAnswer:
      '$STANDARD_INFORMATION (mais facilmente alterável por chamadas de API de utilizador) e $FILE_NAME (atualizado normalmente pelo kernel em operações de nome/pasta).',
    explanation:
      'Inconsistências sistemáticas em que o $STANDARD_INFORMATION apresenta datas anteriores ao $FILE_NAME num ficheiro recém-criado podem sinalizar timestomping, embora cópias/extrações legítimas também possam produzir diferenças.',
  },
  {
    id: 'qb-rc-02',
    type: 'resposta_curta',
    areaNumber: 2,
    moduleCode: 'A2-M1',
    topic: 'Resolução de nomes e tradução IP/MAC',
    difficulty: 'Base',
    origin: 'original',
    reference: 'RFC 826 (ARP) / RFC 4861 (NDP)',
    statement:
      'Que protocolo desempenha em redes IPv6 a função análoga ao ARP em redes IPv4 (descoberta de endereço de ligação/MAC a partir de endereço lógico)?',
    expectedKeywords: ['NDP', 'Neighbor Discovery', 'ICMPv6'],
    modelAnswer: 'NDP (Neighbor Discovery Protocol), baseado em mensagens ICMPv6.',
    explanation:
      'Em IPv6 o broadcast tradicional do ARP é substituído por mensagens multicast ICMPv6 (Neighbor Solicitation / Neighbor Advertisement) do protocolo NDP.',
  },
  {
    id: 'qb-rc-03',
    type: 'resposta_curta',
    areaNumber: 10,
    moduleCode: 'A10-M1',
    topic: 'Integridade de prova digital',
    difficulty: 'Base',
    origin: 'original',
    reference: 'ISO/IEC 27037 (conceitos de preservação e integridade)',
    statement:
      'Indica uma função criptográfica de hash recomendada atualmente para selagem de integridade de imagens forenses (evitando algoritmos obsoletos sujeitos a colisões práticas como MD5 ou SHA-1).',
    expectedKeywords: ['SHA-256', 'SHA-512', 'SHA-3', 'SHA256'],
    modelAnswer: 'SHA-256 (ou SHA-512 / SHA-3).',
    explanation:
      'Por razões de resistência a colisões, recomenda-se SHA-256 ou superior. MD5 ou SHA-1 podem surgir apenas por compatibilidade histórica ou dupla verificação complementar, nunca como único garante.',
  },
];

/** Constrói o banco unificado preservando integralmente as 60 MCQs e 10 cenários de desenvolvimento existentes. */
export function buildUnifiedQuestionBank(customItems: QuestionBankItem[] = []): QuestionBankItem[] {
  const fromExistingMcq: QuestionBankItem[] = PEC_MCQ_BANK.map((q) => ({
    id: q.id,
    type: 'escolha_multipla',
    areaNumber: q.areaNumber,
    topic: q.topic,
    difficulty: q.difficulty,
    origin: 'original',
    reference: q.reference,
    statement: q.question,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanation: q.explanation,
  }));

  const fromExistingDev: QuestionBankItem[] = PEC_DEV_QUESTIONS.map((d) => ({
    id: d.id,
    type: 'desenvolvimento',
    areaNumber: d.areaNumber,
    topic: d.title,
    subtopic: d.category,
    difficulty: 'Avançada',
    origin: 'original',
    reference: 'Cenário pedagógico original PJ SCIENCE (não oficial)',
    scenarioContext: d.scenario,
    statement: d.prompt,
    rubricItems: d.rubricItems,
    modelAnswer: d.modelAnswer,
    commonMistakes: d.commonMistakes,
    explanation: `Critérios de referência: ${d.rubricItems.length} itens. Tempo estimado: ${d.estimatedMinutes} min.`,
  }));

  return [...fromExistingMcq, ...EXTENDED_QUESTION_ITEMS, ...fromExistingDev, ...customItems];
}

export function normalizeQuestionText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isDuplicateQuestion(
  candidateText: string,
  existingItems: { statement: string }[]
): boolean {
  const norm = normalizeQuestionText(candidateText);
  if (norm.length < 15) return false;
  return existingItems.some((item) => normalizeQuestionText(item.statement) === norm);
}
