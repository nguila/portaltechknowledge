import { CurriculumArea } from '../../types/curriculum';

export const CURRICULUM_AREAS_01_05: CurriculumArea[] = [
  {
    areaNumber: 1,
    code: 'A1',
    officialTitle: '1 - Sistemas operativos, virtualização e sistemas de ficheiros',
    shortTitle: 'Sistemas, Virtualização & FS',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 1,
    complementaryChapterId: 'mod26-cap01',
    modules: [
      {
        id: 'a1-m1',
        code: 'A1-M1',
        areaNumber: 1,
        orderInPath: 1,
        title: 'Arquitetura de Computadores e Fundamentos de SO',
        description:
          'Estrutura física do computador e arquitetura interna dos sistemas operativos na gestão de processos, memória e armazenamento.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 8,
        objectives: [
          'Identificar os componentes essenciais de organização e arquitetura de computadores.',
          'Explicar como o kernel gere processos, memória virtual e acesso ao armazenamento.',
        ],
        prerequisites: ['Noções básicas de informática e representação binária.'],
        competencies: [
          'Análise estrutural da pilha hardware → firmware → kernel → espaço de utilizador.',
          'Interpretação de consumo de memória, escalonamento e I/O.',
        ],
        completionCriteria: [
          'Todos os subtemas marcados como concluídos.',
          'Capacidade de distinguir modelos de kernel, processos vs. threads e paginação.',
        ],
        relatedModules: [
          { targetModuleId: 'a1-m2', targetAreaNumber: 1, label: 'Sistemas de Ficheiros', kind: 'articulacao' },
          { targetModuleId: 'a7-m1', targetAreaNumber: 7, label: 'Eletrónica Digital', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap01',
        topics: [
          {
            id: 'a1-m1-t1',
            title: 'Organização e arquitetura de computadores',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m1-t1-s1', title: 'CPU, registos, ISA e hierarquia de memória (cache/RAM)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a1-m1-t1-s2', title: 'Barramentos, DMA e interface hardware-software', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m1-t1-s3', title: 'Firmware e processo de arranque do sistema', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a1-m1-t2',
            title: 'Sistemas operativos (arquitetura): armazenamento, memória e processos',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m1-t2-s1', title: 'Modelos de kernel e separação de privilégios', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a1-m1-t2-s2', title: 'Gestão de processos, threads e escalonamento', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m1-t2-s3', title: 'Gestão de memória virtual e paginação', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m1-t2-s4', title: 'Subsistemas de armazenamento e operações de I/O', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a1-m2',
        code: 'A1-M2',
        areaNumber: 1,
        orderInPath: 2,
        title: 'Sistemas de Ficheiros e Estruturas em Disco',
        description:
          'Comparação técnica dos sistemas de ficheiros oficiais previstos no Anexo II: APFS, ext4, NTFS, exFAT e FAT.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 6,
        objectives: [
          'Distinguir a organização interna de metadados, alocação e resiliência de APFS, ext4, NTFS, exFAT e FAT.',
          'Selecionar o sistema de ficheiros adequado e identificar implicações de integridade e recuperação.',
        ],
        prerequisites: ['A1-M1 — Arquitetura de Computadores e Fundamentos de SO.'],
        competencies: [
          'Comparação rigorosa entre journaling, copy-on-write e sistemas sem journaling.',
          'Reconhecimento de estruturas relevantes para auditoria e preservação digital.',
        ],
        completionCriteria: [
          'Todos os 5 sistemas de ficheiros assinalados como concluídos.',
          'Conseguir comparar limites, ACLs, metadados e resiliência sem consulta.',
        ],
        relatedModules: [
          { targetModuleId: 'a1-m1', targetAreaNumber: 1, label: 'Armazenamento e I/O', kind: 'pre-requisito' },
          { targetModuleId: 'a3-m3', targetAreaNumber: 3, label: 'Resposta a Incidentes', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap01',
        topics: [
          {
            id: 'a1-m2-t1',
            title: 'Sistemas de ficheiros: APFS, ext4, NTFS, exFAT e FAT',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m2-t1-s1', title: 'APFS (contentores, CoW, snapshots e encriptação)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m2-t1-s2', title: 'ext4 (inodes, extents e journaling)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m2-t1-s3', title: 'NTFS (MFT, ACLs, journaling e fluxos alternativos)', origin: 'oficial', difficulty: 'avancado' },
              { id: 'a1-m2-t1-s4', title: 'exFAT e FAT (FAT12/FAT16/FAT32, limites e compatibilidade)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
        ],
      },
      {
        id: 'a1-m3',
        code: 'A1-M3',
        areaNumber: 1,
        orderInPath: 3,
        title: 'Administração Linux, Windows Server, Registo e AD/GPO',
        description:
          'Operação, configuração e governação de servidores Linux e Windows Server, incluindo o Registo do Windows, Active Directory e Group Policy.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 10,
        objectives: [
          'Dominar tarefas essenciais de administração e auditoria em Linux e Windows Server.',
          'Compreender a hierarquia do Registo do Windows e o funcionamento lógico/físico de Active Directory e GPO.',
        ],
        prerequisites: ['A1-M1 — Fundamentos de SO', 'A1-M2 — Sistemas de Ficheiros'],
        competencies: [
          'Administração segura de serviços, permissões e eventos de sistema.',
          'Governação centralizada de identidades e políticas de grupo.',
        ],
        completionCriteria: [
          'Subtemas de Linux, Windows Server, Registo e AD/GPO concluídos.',
          'Explicar precedência GPO e função dos principais hives do Registo.',
        ],
        relatedModules: [
          { targetModuleId: 'a3-m1', targetAreaNumber: 3, label: 'Controlo de Acessos e Autenticação', kind: 'articulacao' },
          { targetModuleId: 'a2-m3', targetAreaNumber: 2, label: 'Serviços DNS/DHCP', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap01',
        topics: [
          {
            id: 'a1-m3-t1',
            title: 'Administração de sistemas Linux e Windows Server; registo do Windows',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m3-t1-s1', title: 'Administração de sistemas Linux (serviços, utilizadores, permissões e logs)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a1-m3-t1-s2', title: 'Administração de Windows Server (funções, PowerShell e eventos)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m3-t1-s3', title: 'Registo do Windows (estrutura hierárquica, hives e chaves críticas)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a1-m3-t2',
            title: 'Active Directory e Group Policy',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m3-t2-s1', title: 'Arquitetura Active Directory (floresta, domínio, OU, DC e replicação)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m3-t2-s2', title: 'Group Policy (GPO): âmbito, precedência e aplicação', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a1-m4',
        code: 'A1-M4',
        areaNumber: 1,
        orderInPath: 4,
        title: 'Cloud Computing, Containers e Virtualização',
        description:
          'Conceitos de abstração de computação: hipervisores, virtualização de recursos, contentores e modelos de cloud computing.',
        origin: 'oficial',
        difficulty: 'avancado',
        estimatedHours: 6,
        objectives: [
          'Distinguir virtualização por hipervisor (Tipo 1 e Tipo 2) de contentorização.',
          'Classificar modelos de serviço e implementação em cloud computing.',
        ],
        prerequisites: ['A1-M1 — Fundamentos de SO (processos e memória).'],
        competencies: [
          'Avaliação de isolamento, portabilidade e modelo de responsabilidade partilhada.',
        ],
        completionCriteria: [
          'Todos os subtemas concluídos e comparação VM vs. container consolidada.',
        ],
        relatedModules: [
          { targetModuleId: 'a2-m1', targetAreaNumber: 2, label: 'Redes e Segmentação', kind: 'articulacao' },
          { targetModuleId: 'a3-m2', targetAreaNumber: 3, label: 'Segurança de Redes', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap01',
        topics: [
          {
            id: 'a1-m4-t1',
            title: 'Cloud computing, containers e virtualização',
            origin: 'oficial',
            subtopics: [
              { id: 'a1-m4-t1-s1', title: 'Virtualização e hipervisores (Tipo 1 e Tipo 2)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a1-m4-t1-s2', title: 'Containers (isolamento por kernel partilhado e imagens)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a1-m4-t1-s3', title: 'Cloud computing (IaaS, PaaS, SaaS e modelos de implementação)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 2,
    code: 'A2',
    officialTitle: '2 - Redes informáticas',
    shortTitle: 'Redes Informáticas',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 2,
    complementaryChapterId: 'mod26-cap02',
    modules: [
      {
        id: 'a2-m1',
        code: 'A2-M1',
        areaNumber: 2,
        orderInPath: 5,
        title: 'Arquitetura de Redes, Switching e Endereçamento IP',
        description:
          'Modelos de referência TCP/IP e OSI, comutação Ethernet/VLAN e esquemas de endereçamento IPv4 e IPv6.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 8,
        objectives: [
          'Mapear protocolos e PDUs entre os modelos OSI e TCP/IP.',
          'Compreender Ethernet, VLANs e planeamento de sub-redes IPv4/IPv6.',
        ],
        prerequisites: ['A1-M1 — Noções de sistemas operativos.'],
        competencies: [
          'Interpretação de topologias de camada 2 e camada 3.',
          'Cálculo e identificação de gamas de endereçamento IPv4 e IPv6.',
        ],
        completionCriteria: ['Subtemas concluídos e domínio de CIDR e VLAN 802.1Q.'],
        relatedModules: [
          { targetModuleId: 'a2-m2', targetAreaNumber: 2, label: 'Routing e Transporte', kind: 'articulacao' },
          { targetModuleId: 'a3-m2', targetAreaNumber: 3, label: 'Segmentação e Firewalls', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap02',
        topics: [
          {
            id: 'a2-m1-t1',
            title: 'Modelos TCP/IP e OSI',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m1-t1-s1', title: 'Camadas, encapsulamento e correspondência OSI ↔ TCP/IP', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a2-m1-t2',
            title: 'VLAN, switching e Ethernet',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m1-t2-s1', title: 'Ethernet, comutação L2 e aprendizagem MAC', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a2-m1-t2-s2', title: 'VLANs (IEEE 802.1Q), access e trunk', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a2-m1-t3',
            title: 'Endereçamento, IPv4 e IPv6',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m1-t3-s1', title: 'Endereçamento IPv4, CIDR, sub-redes e gamas privadas/CGNAT', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m1-t3-s2', title: 'Endereçamento IPv6 (tipos de endereço e autoconfiguração)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a2-m2',
        code: 'A2-M2',
        areaNumber: 2,
        orderInPath: 6,
        title: 'Routing Dinâmico/Estático e Camada de Transporte',
        description:
          'Encaminhamento IP estático e dinâmico (OSPF, BGP) e protocolos de transporte QUIC, UDP e TCP.',
        origin: 'oficial',
        difficulty: 'avancado',
        estimatedHours: 8,
        objectives: [
          'Distinguir encaminhamento estático, OSPF (IGP link-state) e BGP (EGP path-vector).',
          'Comparar garantias, overhead e casos de uso de TCP, UDP e QUIC.',
        ],
        prerequisites: ['A2-M1 — Arquitetura de Redes e Endereçamento IP.'],
        competencies: [
          'Leitura de tabelas de encaminhamento e diagnóstico de ligações de transporte.',
        ],
        completionCriteria: ['Subtemas concluídos e domínio das diferenças TCP/UDP/QUIC e OSPF/BGP.'],
        relatedModules: [
          { targetModuleId: 'a2-m1', targetAreaNumber: 2, label: 'Endereçamento IP', kind: 'pre-requisito' },
          { targetModuleId: 'a2-m3', targetAreaNumber: 2, label: 'Serviços e Análise PCAP', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap02',
        topics: [
          {
            id: 'a2-m2-t1',
            title: 'Routing dinâmico e estático (BGP, OSPF)',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m2-t1-s1', title: 'Routing estático e Longest Prefix Match', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a2-m2-t1-s2', title: 'OSPF (áreas, LSDB e algoritmo SPF)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m2-t1-s3', title: 'BGP (Sistemas Autónomos, atributos e segurança)', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
          {
            id: 'a2-m2-t2',
            title: 'QUIC, UDP e TCP',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m2-t2-s1', title: 'TCP (handshake, controlo de fluxo e congestionamento)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m2-t2-s2', title: 'UDP (datagramas sem ligação)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a2-m2-t2-s3', title: 'QUIC (transporte sobre UDP, TLS 1.3 e streams)', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
        ],
      },
      {
        id: 'a2-m3',
        code: 'A2-M3',
        areaNumber: 2,
        orderInPath: 7,
        title: 'Serviços de Rede, Wireless, VPN/NAT e Análise de Tráfego',
        description:
          'Protocolos aplicacionais (email, HTTP, DHCP, DNS), redes sem fios IEEE 802.11, VPN/NAT e captura/análise de pacotes.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 8,
        objectives: [
          'Descrever o funcionamento operacional de HTTP, DNS, DHCP e correio eletrónico.',
          'Analisar princípios de IEEE 802.11, VPN, NAT e técnicas de packet capture.',
        ],
        prerequisites: ['A2-M2 — Routing e Transporte.'],
        competencies: [
          'Diagnóstico de serviços essenciais e inspeção estruturada de capturas PCAP.',
        ],
        completionCriteria: ['Subtemas concluídos e compreensão da metodologia de análise de tráfego.'],
        relatedModules: [
          { targetModuleId: 'a3-m2', targetAreaNumber: 3, label: 'IDS/IPS e Segurança de Redes', kind: 'articulacao' },
          { targetModuleId: 'a4-m2', targetAreaNumber: 4, label: 'IMS/VoIP e CGNAT', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap02',
        topics: [
          {
            id: 'a2-m3-t1',
            title: 'Correio eletrónico, HTTP, DHCP e DNS',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m3-t1-s1', title: 'Correio eletrónico (SMTP, IMAP, POP3 e autenticação SPF/DKIM/DMARC)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m3-t1-s2', title: 'HTTP (métodos, códigos, cabeçalhos e versões)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a2-m3-t1-s3', title: 'DHCP (ciclo DORA, leases e relay)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a2-m3-t1-s4', title: 'DNS (resolução, registos e segurança DNSSEC)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a2-m3-t2',
            title: 'Redes sem fios (IEEE 802.11), VPN e NAT',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m3-t2-s1', title: 'Redes sem fios IEEE 802.11 (bandas, canais e segurança WPA3)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m3-t2-s2', title: 'VPN (IPsec, WireGuard e túneis TLS)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m3-t2-s3', title: 'NAT (SNAT, DNAT, PAT e implicações)', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a2-m3-t3',
            title: 'Packet capture e análise de tráfego',
            origin: 'oficial',
            subtopics: [
              { id: 'a2-m3-t3-s1', title: 'Métodos de captura (SPAN, TAP, filtros BPF)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a2-m3-t3-s2', title: 'Análise de fluxos, retransmissões e metadados', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 3,
    code: 'A3',
    officialTitle: '3 - Cibersegurança',
    shortTitle: 'Cibersegurança',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 3,
    complementaryChapterId: 'mod26-cap03',
    modules: [
      {
        id: 'a3-m1',
        code: 'A3-M1',
        areaNumber: 3,
        orderInPath: 8,
        title: 'Princípios, Criptografia, PKI e Controlo de Acessos',
        description:
          'Fundamentos da segurança da informação, primitivas criptográficas, certificados digitais/PKI e modelos de autenticação e autorização.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 9,
        objectives: [
          'Aplicar princípios CIA, autenticidade e não-repúdio.',
          'Distinguir funções de hash, criptografia simétrica, assimétrica e cadeia PKI.',
          'Comparar modelos de controlo de acessos e mecanismos modernos de autenticação.',
        ],
        prerequisites: ['A1-M3 — Noções de diretórios/identidades', 'A2-M3 — Conceitos TLS/HTTP'],
        competencies: [
          'Seleção rigorosa de algoritmos criptográficos e validação de certificados digitais.',
        ],
        completionCriteria: ['Todos os subtemas concluídos e domínio de hash vs. KDF vs. cifragem.'],
        relatedModules: [
          { targetModuleId: 'a3-m2', targetAreaNumber: 3, label: 'Segurança de Redes e Web', kind: 'articulacao' },
          { targetModuleId: 'a9-m2', targetAreaNumber: 9, label: 'Integridade e Proveniência', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap03',
        topics: [
          {
            id: 'a3-m1-t1',
            title: 'Segurança da informação (princípios)',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m1-t1-s1', title: 'Confidencialidade, integridade, disponibilidade, autenticidade e não-repúdio', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a3-m1-t2',
            title: 'Funções de hash, criptografia assimétrica e criptografia simétrica',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m1-t2-s1', title: 'Funções de hash criptográficas e derivação de palavras-passe (KDF)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a3-m1-t2-s2', title: 'Criptografia simétrica e modos autenticados (AEAD)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a3-m1-t2-s3', title: 'Criptografia assimétrica, troca de chaves e assinatura digital', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a3-m1-t3',
            title: 'Certificados digitais e PKI (Public Key Infrastructure)',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m1-t3-s1', title: 'Certificados X.509, cadeias de confiança CA e revogação (CRL/OCSP)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a3-m1-t4',
            title: 'Controlo de acessos e autenticação',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m1-t4-s1', title: 'MFA, federação e modelos RBAC/ABAC/MAC/DAC', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a3-m2',
        code: 'A3-M2',
        areaNumber: 3,
        orderInPath: 9,
        title: 'Segurança de Redes e Aplicações Web',
        description:
          'Mecanismos defensivos de rede (segmentação, firewalls, IDS/IPS) e mitigação de vulnerabilidades em aplicações web.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 7,
        objectives: [
          'Projetar segmentação de rede e distinguir funções de firewall, WAF e IDS/IPS.',
          'Identificar e mitigar principais classes de vulnerabilidades web.',
        ],
        prerequisites: ['A2-M1/M3 — VLANs, HTTP e análise de tráfego.'],
        competencies: ['Definição de arquiteturas defensivas de perímetro e aplicação.'],
        completionCriteria: ['Subtemas concluídos e compreensão das defesas OWASP essenciais.'],
        relatedModules: [
          { targetModuleId: 'a5-m2', targetAreaNumber: 5, label: 'Tecnologias Web e APIs', kind: 'articulacao' },
          { targetModuleId: 'a3-m3', targetAreaNumber: 3, label: 'Ameaças e Resposta', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap03',
        topics: [
          {
            id: 'a3-m2-t1',
            title: 'Segurança de redes: segmentação, firewalls e IDS/IPS',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m2-t1-s1', title: 'Segmentação por zonas de confiança e microssegmentação', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a3-m2-t1-s2', title: 'Firewalls (stateless, stateful, NGFW e WAF)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a3-m2-t1-s3', title: 'IDS/IPS (deteção vs. prevenção, assinaturas e anomalias)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a3-m2-t2',
            title: 'Vulnerabilidades e segurança em aplicações web',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m2-t2-s1', title: 'Injeções (SQLi), XSS, CSRF, SSRF e controlo de acessos quebrado', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a3-m2-t2-s2', title: 'Defesas estruturais (parametrização, cabeçalhos e validação server-side)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a3-m3',
        code: 'A3-M3',
        areaNumber: 3,
        orderInPath: 10,
        title: 'Ameaças, TTPs, Resposta a Incidentes e Gestão do Risco',
        description:
          'Taxonomia e análise defensiva de malware, mapeamento de TTPs, deteção/resposta a incidentes e gestão formal do risco.',
        origin: 'oficial',
        difficulty: 'avancado',
        estimatedHours: 9,
        objectives: [
          'Classificar famílias de malware e descrever princípios de análise defensiva isolada.',
          'Estruturar a resposta a incidentes e o tratamento de risco residual.',
        ],
        prerequisites: ['A1-M3 — Eventos e artefactos de sistema', 'A3-M1/M2 — Fundamentos e segurança de rede'],
        competencies: ['Aplicação de frameworks de TTPs, resposta estruturada e cálculo de risco.'],
        completionCriteria: ['Subtemas concluídos e domínio do ciclo de resposta a incidentes.'],
        relatedModules: [
          { targetModuleId: 'a6-m1', targetAreaNumber: 6, label: 'Ciclo de Informações e SATs', kind: 'articulacao' },
          { targetModuleId: 'a5-m3', targetAreaNumber: 5, label: 'ITSM (Incidentes vs Problemas)', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap03',
        topics: [
          {
            id: 'a3-m3-t1',
            title: 'Malware',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m3-t1-s1', title: 'Taxonomia (ransomware, trojans, infostealers, rootkits, fileless)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a3-m3-t1-s2', title: 'Análise estática e dinâmica defensiva em ambiente isolado', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
          {
            id: 'a3-m3-t2',
            title: 'Táticas, técnicas e procedimentos de ataque (TTP)',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m3-t2-s1', title: 'Conceitos de TTPs e mapeamento defensivo (MITRE ATT&CK)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a3-m3-t3',
            title: 'Deteção e resposta a incidentes',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m3-t3-s1', title: 'Ciclo de resposta (preparação, análise, contenção, erradicação, recuperação e lições)', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a3-m3-t3-s2', title: 'Cadeia de custódia e preservação de evidência digital', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
          {
            id: 'a3-m3-t4',
            title: 'Gestão do risco',
            origin: 'oficial',
            subtopics: [
              { id: 'a3-m3-t4-s1', title: 'Identificação, análise qualitativa/quantitativa e opções de tratamento', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 4,
    code: 'A4',
    officialTitle: '4 - Telecomunicações',
    shortTitle: 'Telecomunicações',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 4,
    complementaryChapterId: 'mod26-cap04',
    modules: [
      {
        id: 'a4-m1',
        code: 'A4-M1',
        areaNumber: 4,
        orderInPath: 11,
        title: 'Fundamentos de Comunicações e Redes Fixas/Transporte',
        description:
          'Espetro radioelétrico, multiplexagem, modulação e arquitetura das redes de transporte e acesso fixo.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 6,
        objectives: [
          'Relacionar largura de banda, modulação, multiplexagem e capacidade de canal.',
          'Descrever topologias modernas de transporte ótico e acesso fixo.',
        ],
        prerequisites: ['Noções básicas de física ondulatória e redes.'],
        competencies: ['Interpretação de técnicas de transmissão e arquiteturas óticas/fixas.'],
        completionCriteria: ['Subtemas concluídos e compreensão de TDM/FDM/OFDM/WDM.'],
        relatedModules: [
          { targetModuleId: 'a7-m2', targetAreaNumber: 7, label: 'Propagação, Antenas e RF', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap04',
        topics: [
          {
            id: 'a4-m1-t1',
            title: 'Fundamentos de comunicações: espetro, multiplexagem e modulação',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m1-t1-s1', title: 'Espetro eletromagnético e limites de canal (Nyquist/Shannon)', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a4-m1-t1-s2', title: 'Multiplexagem (TDM, FDM, CDMA, OFDM, WDM) e modulação analógica/digital', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a4-m1-t2',
            title: 'Redes de transporte e redes fixas',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m1-t2-s1', title: 'Transporte (DWDM/OTN, MPLS/SR) e acesso fixo (xDSL, HFC, GPON/XGS-PON)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a4-m2',
        code: 'A4-M2',
        areaNumber: 4,
        orderInPath: 12,
        title: 'Redes Móveis (2G–5G), IMS/VoIP e PMR/TETRA (SIRESP)',
        description:
          'Arquitetura e sinalização celular do 2G ao 5G, identificadores fundamentais, voz sobre IP/IMS e radiocomunicações profissionais TETRA/SIRESP.',
        origin: 'oficial',
        difficulty: 'avancado',
        estimatedHours: 9,
        objectives: [
          'Distinguir arquiteturas 2G, 3G, 4G e 5G e os identificadores IMEI, IMSI, MSISDN e SUPI/SUCI.',
          'Explicar IMS/VoIP e o papel do TETRA/SIRESP em comunicações críticas.',
        ],
        prerequisites: ['A4-M1 — Fundamentos de comunicações', 'A2-M2 — UDP/TCP/IP'],
        competencies: ['Identificação rigorosa de elementos de rede móvel e emergência.'],
        completionCriteria: ['Subtemas concluídos e diferenciação clara entre IMEI, IMSI, MSISDN e SUPI.'],
        relatedModules: [
          { targetModuleId: 'a10-m1', targetAreaNumber: 10, label: 'Posicionamento nas Redes Móveis', kind: 'articulacao' },
          { targetModuleId: 'a4-m3', targetAreaNumber: 4, label: 'Dados de Tráfego e LI', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap04',
        topics: [
          {
            id: 'a4-m2-t1',
            title: 'Redes móveis, do 2G ao 5G: sinalização, arquitetura e identificadores (IMEI, IMSI, MSISDN, SUPI)',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m2-t1-s1', title: 'Evolução de arquitetura e sinalização (SS7, Diameter, 5G SBA)', origin: 'oficial', difficulty: 'avancado' },
              { id: 'a4-m2-t1-s2', title: 'Identificadores: IMEI, IMSI, MSISDN, SUPI e SUCI', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a4-m2-t2',
            title: 'IMS e VoIP',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m2-t2-s1', title: 'Arquitetura IMS e protocolos SIP/SDP/RTP/SRTP', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a4-m2-t3',
            title: 'Redes de radiocomunicações profissionais (PMR): TETRA, incluindo o SIRESP',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m2-t3-s1', title: 'Fundamentos TETRA (TDMA, TMO/DMO, encriptação) e rede SIRESP', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a4-m3',
        code: 'A4-M3',
        areaNumber: 4,
        orderInPath: 13,
        title: 'Dados de Base/Tráfego e Arquitetura Lawful Interception',
        description:
          'Distinção técnica entre dados de base e de tráfego (CDRs/IPDRs/CGNAT) e arquitetura técnica normalizada 3GPP/ETSI para interceção legal.',
        origin: 'oficial',
        difficulty: 'avancado',
        estimatedHours: 6,
        objectives: [
          'Distinguir dados de base de dados de tráfego/localização e requisitos CGNAT.',
          'Identificar componentes (ADMF, POI, DF/MDF, LEMF) e interfaces HI1/HI2/HI3.',
        ],
        prerequisites: ['A4-M2 — Redes Móveis e Identificadores'],
        competencies: ['Rigor concetual na articulação técnica entre telecomunicações e procedimentos legais.'],
        completionCriteria: ['Subtemas concluídos e domínio das interfaces HI1/HI2/HI3.'],
        relatedModules: [
          { targetModuleId: 'a3-m3', targetAreaNumber: 3, label: 'Cadeia de Custódia', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap04',
        topics: [
          {
            id: 'a4-m3-t1',
            title: 'Dados de base e de tráfego',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m3-t1-s1', title: 'Diferenças entre dados de subscritor, CDR/IPDR e correlação CGNAT', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a4-m3-t2',
            title: 'Lawful interception: arquitetura técnica (normas 3GPP e ETSI)',
            origin: 'oficial',
            subtopics: [
              { id: 'a4-m3-t2-s1', title: 'Funções ADMF, POI, DF/MDF e LEMF', origin: 'oficial', difficulty: 'avancado' },
              { id: 'a4-m3-t2-s2', title: 'Interfaces normalizadas HI1, HI2 (IRI) e HI3 (CC)', origin: 'oficial', difficulty: 'avancado' },
            ],
          },
        ],
      },
    ],
  },
  {
    areaNumber: 5,
    code: 'A5',
    officialTitle: '5 - Desenvolvimento de software, bases de dados e sistemas de informação',
    shortTitle: 'Software, BD & SI',
    officialNoticeNote: 'Conteúdo oficial listado no Anexo II (sem ponderação oficial por área).',
    recommendedOrder: 5,
    complementaryChapterId: 'mod26-cap05',
    modules: [
      {
        id: 'a5-m1',
        code: 'A5-M1',
        areaNumber: 5,
        orderInPath: 14,
        title: 'Sistemas de Informação, Modelação e Bases de Dados',
        description:
          'Arquitetura e gestão de SI, modelação de dados, bases de dados relacionais/SQL (incluindo Oracle) e bases de dados NoSQL.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 10,
        objectives: [
          'Modelar esquemas relacionais (3FN) e dimensionais adequados.',
          'Escrever e interpretar consultas SQL, particularidades Oracle e modelos NoSQL.',
        ],
        prerequisites: ['Raciocínio lógico e noções de estruturas tabulares.'],
        competencies: ['Modelação estruturada de dados e avaliação de motores OLTP/NoSQL.'],
        completionCriteria: ['Subtemas concluídos e domínio de ACID, Oracle e famílias NoSQL.'],
        relatedModules: [
          { targetModuleId: 'a6-m1', targetAreaNumber: 6, label: 'Integração e Qualidade de Dados', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap05',
        topics: [
          {
            id: 'a5-m1-t1',
            title: 'Arquitetura e gestão dos sistemas de informação',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m1-t1-s1', title: 'Padrões arquiteturais, interoperabilidade e governação de SI', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a5-m1-t2',
            title: 'Modelação de dados',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m1-t2-s1', title: 'Diagrama ER, normalização (1FN–3FN) e modelação dimensional', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a5-m1-t3',
            title: 'Bases de dados relacionais e SQL, incluindo Oracle; bases de dados NoSQL',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m1-t3-s1', title: 'SQL, transações ACID, índices e planos de execução', origin: 'oficial', difficulty: 'intermedio' },
              { id: 'a5-m1-t3-s2', title: 'Oracle Database (arquitetura CDB/PDB, Undo/Redo e PL/SQL)', origin: 'oficial', difficulty: 'avancado' },
              { id: 'a5-m1-t3-s3', title: 'Bases de dados NoSQL (documento, chave-valor, colunar e grafo)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a5-m2',
        code: 'A5-M2',
        areaNumber: 5,
        orderInPath: 15,
        title: 'Programação, Engenharia de Software e Tecnologias Web',
        description:
          'Estruturas de dados/algoritmos, linguagens TypeScript/Java/Python/PHP, engenharia de software, web (JS/CSS/HTML), XML/JSON e APIs.',
        origin: 'oficial',
        difficulty: 'intermedio',
        estimatedHours: 10,
        objectives: [
          'Avaliar complexidade algorítmica e escolher estruturas de dados adequadas.',
          'Compreender características das linguagens oficiais, formatos XML/JSON e estilos de API.',
        ],
        prerequisites: ['A5-M1 — Lógica de dados e modelação.'],
        competencies: ['Leitura crítica de código, contratos de API e qualidade de software.'],
        completionCriteria: ['Subtemas concluídos e comparação segura de XML vs. JSON e REST/SOAP/gRPC.'],
        relatedModules: [
          { targetModuleId: 'a3-m2', targetAreaNumber: 3, label: 'Segurança em Aplicações Web', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap05',
        topics: [
          {
            id: 'a5-m2-t1',
            title: 'Estruturas de dados e algoritmos',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m2-t1-s1', title: 'Listas, pilhas, filas, hash tables, árvores, grafos e Big-O', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a5-m2-t2',
            title: 'Programação em TypeScript, Java, Python e PHP',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m2-t2-s1', title: 'Tipagem, runtimes e ecossistemas (TS, Java, Python e PHP)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a5-m2-t3',
            title: 'Engenharia de software: requisitos, design, testes e manutenção',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m2-t3-s1', title: 'Ciclo de vida, princípios SOLID, pirâmide de testes e manutenção', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
          {
            id: 'a5-m2-t4',
            title: 'Tecnologias web: JavaScript, CSS e HTML',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m2-t4-s1', title: 'HTML semântico, CSS moderno e JavaScript ES6+ / DOM seguro', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a5-m2-t5',
            title: 'Formatos de dados (XML, JSON) e APIs',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m2-t5-s1', title: 'XML/XSD/XXE, JSON/JSON Schema e estilos REST/GraphQL/gRPC/SOAP', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
      {
        id: 'a5-m3',
        code: 'A5-M3',
        areaNumber: 5,
        orderInPath: 16,
        title: 'Gestão de Projetos e Gestão de Serviços de TI (ITSM)',
        description:
          'Metodologias de gestão de projetos e práticas ITSM/ITIL 4: service desk, gestão de incidentes e gestão de problemas.',
        origin: 'oficial',
        difficulty: 'fundamental',
        estimatedHours: 5,
        objectives: [
          'Distinguir abordagens preditivas, ágeis e híbridas de gestão de projetos.',
          'Diferenciar claramente Incidentes, Problemas (RCA/KEDB) e papel do Service Desk.',
        ],
        prerequisites: ['Nenhum pré-requisito técnico obrigatório.'],
        competencies: ['Organização de entregas técnicas e governação de níveis de serviço (SLA).'],
        completionCriteria: ['Subtemas concluídos e domínio das diferenças Incidente vs. Problema.'],
        relatedModules: [
          { targetModuleId: 'a3-m3', targetAreaNumber: 3, label: 'Resposta a Incidentes de Segurança', kind: 'articulacao' },
        ],
        complementaryChapterId: 'mod26-cap05',
        topics: [
          {
            id: 'a5-m3-t1',
            title: 'Gestão de projetos',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m3-t1-s1', title: 'Abordagens preditiva, ágil (Scrum/Kanban) e híbrida', origin: 'oficial', difficulty: 'fundamental' },
            ],
          },
          {
            id: 'a5-m3-t2',
            title: 'Gestão de serviços de TI (ITSM): service desk e gestão de incidentes e de problemas',
            origin: 'oficial',
            subtopics: [
              { id: 'a5-m3-t2-s1', title: 'Service Desk (SPOC), SLA e Gestão de Incidentes', origin: 'oficial', difficulty: 'fundamental' },
              { id: 'a5-m3-t2-s2', title: 'Gestão de Problemas (RCA, KEDB e melhoria contínua)', origin: 'oficial', difficulty: 'intermedio' },
            ],
          },
        ],
      },
    ],
  },
];
