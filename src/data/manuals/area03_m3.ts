import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A3_M3: TechnicalManualModule = {
  id: 'a3-m3',
  code: 'A3-M3',
  areaNumber: 3,
  title: 'Ameaças, TTPs, Resposta a Incidentes e Gestão do Risco',
  subtitle:
    'Taxonomia e análise defensiva de malware, MITRE ATT&CK (TTPs), ciclo de resposta a incidentes (NIST SP 800-61), cadeia de custódia (ISO/IEC 27037) e gestão do risco.',
  status: 'completo',
  estimatedReadingMinutes: 60,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 3: «Malware», «Táticas, técnicas e procedimentos (TTP)», «Deteção e resposta a incidentes» e «Gestão do risco».',
  relatedPecArea: 3,
  introduction: [
    'Quando ocorre um incidente cibernético, a eficácia da resposta depende de rigor metodológico: preservar prova volátil antes de conter, mapear comportamentos do adversário (TTPs) em vez de depender apenas de indicadores efémeros e gerir o risco de forma estruturada.',
    'Este módulo aborda as principais famílias de malware, a Pirâmide da Dor (IoCs vs. TTPs) e o enquadramento MITRE ATT&CK, o ciclo de resposta a incidentes, princípios de cadeia de custódia digital e conceitos fundamentais de gestão do risco (ISO/IEC 27005 / NIST).',
  ],
  learningObjectives: [
    'Classificar famílias de malware (ransomware, trojan, infostealer, rootkit, worm, fileless) e distinguir análise estática vs. dinâmica isolada.',
    'Explicar o conceito de TTPs, o papel da matriz MITRE ATT&CK e a diferença face a IoCs estáticos.',
    'Aplicar as fases do ciclo de resposta a incidentes (preparação, deteção/análise, contenção/erradicação/recuperação e lições aprendidas) preservando a cadeia de custódia.',
    'Calcular e tratar risco (probabilidade × impacto, risco inerente vs. residual; mitigar, evitar, transferir, aceitar).',
  ],
  fundamentalConcepts: [
    {
      heading: 'IoCs vs. TTPs (Pirâmide da Dor)',
      origin: 'oficial',
      body: 'Indicadores simples como **hashes** ou **IPs** mudam trivialmente pelo atacante. **TTPs (Táticas, Técnicas e Procedimentos)** descrevem *como* o atacante opera (ex.: criação de tarefa agendada para persistência, dumping de credenciais) — detetar TTPs é muito mais resiliente.',
    },
    {
      heading: 'Ordem de Volatilidade e Cadeia de Custódia',
      origin: 'oficial',
      body: 'Na recolha de evidência digital prioriza-se o mais volátil (registos/RAM/ligações ativas → processos → ficheiros temporários → disco → backups). A **cadeia de custódia** documenta quem recolheu, selou, transportou, analisou e guardou cada evidência, com hashes SHA-256 em cada transferência.',
    },
    {
      heading: 'Equação de Gestão do Risco',
      origin: 'oficial',
      body: 'Risco é função da probabilidade/verosimilhança de uma ameaça explorar uma vulnerabilidade e do impacto resultante. Após aplicar controlos, obtém-se o **risco residual**.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Taxonomia de Malware e Análise Defensiva Isolada',
      origin: 'oficial',
      body: 'Classificação por comportamento e persistência:',
      bulletPoints: [
        'Ransomware: cifra ficheiros/volumes (frequentemente com dupla extorsão: cifragem + exfiltração prévia).',
        'Infostealer: furta credenciais guardadas em browsers, cookies de sessão, tokens e carteiras.',
        'Rootkit: esconde processos, ficheiros ou ligações (user-mode ou kernel-mode).',
        'Malware *fileless* (Living-off-the-Land / LotL): executa em memória usando binários legítimos do SO (PowerShell, WMI, mshta).',
        'Análise estática (sem executar: hashes, strings, cabeçalhos PE/ELF, entropia, imports) vs. Análise dinâmica (executar em sandbox/VM estritamente isolada sem rede real, observando processos, ficheiros, registo e DNS/HTTP simulados).',
      ],
    },
    {
      heading: '2. MITRE ATT&CK (Táticas e Técnicas)',
      origin: 'oficial',
      body: 'Base de conhecimento aberta que organiza comportamentos adversários reais em **táticas** (o objetivo: ex. Acesso Inicial, Execução, Persistência, Escalação de Privilégios, Movimento Lateral, Exfiltração, Impacto) e **técnicas/subtécnicas** (como o objetivo é atingido, ex. `T1053` Tarefa Agendada).',
    },
    {
      heading: '3. Ciclo de Resposta a Incidentes',
      origin: 'oficial',
      body: 'Seguindo o enquadramento clássico NIST SP 800-61:',
      bulletPoints: [
        'Preparação: runbooks, contactos, backups offline testados (regra 3-2-1), logging centralizado e sincronização NTP.',
        'Deteção e Análise: triagem de alertas, validação de falso positivo vs. incidente real, determinação de âmbito e cronologia UTC.',
        'Contenção, Erradicação e Recuperação: isolar rede (evitando desligar máquinas com prova volátil relevante), remover persistência, restaurar a partir de backups limpos e monitorizar reforçadamente.',
        'Atividade Pós-Incidente (Lessons Learned): relatório factual sem procura de culpados individuais, melhorias de deteção e atualização de procedimentos.',
      ],
    },
    {
      heading: '4. Tratamento do Risco',
      origin: 'oficial',
      body: 'Quatro opções clássicas perante um risco avaliado: **Mitigar** (reduzir probabilidade/impacto com controlos), **Evitar** (descontinuar a atividade/sistema), **Transferir/Partilhar** (seguro cibernético, contrato) e **Aceitar** (decisão formal informada pela gestão quando o custo do controlo supera o impacto esperado).',
    },
  ],
  architectureComponents: [
    {
      heading: 'Elementos de preservação probatória (ISO/IEC 27037)',
      origin: 'oficial',
      body: 'Requisitos essenciais para integridade e auditabilidade de evidência digital.',
      bulletPoints: [
        'Identificação e isolamento do suporte original (ex.: Faraday para dispositivos móveis ativos).',
        'Aquisição com bloqueador de escrita (write blocker) validado → imagem bit-a-bit.',
        'Selagem criptográfica imediata (SHA-256) e registo contínuo de custódia.',
        'Exame exclusivamente sobre cópia de trabalho verificada.',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'Triagem sem destruição', detail: 'Avaliar criticidade e recolher prova volátil (RAM, processos, ligações) antes de reiniciar ou formatar.' },
    { step: 2, title: 'Contenção proporcional', detail: 'Isolar o segmento/host afetado da rede mantendo alimentação e telemetria quando apropriado à investigação.' },
    { step: 3, title: 'Erradicação e recuperação validada', detail: 'Fechar o vetor de entrada (patch/rotação de credenciais), repor backups verificados e vigiar indicadores de persistência.' },
  ],
  protocolsAndStandards: [
    { name: 'NIST SP 800-61', scope: 'Computer Security Incident Handling Guide', relevance: 'Ciclo estruturado de resposta a incidentes.' },
    { name: 'ISO/IEC 27037', scope: 'Identificação, recolha, aquisição e preservação de prova digital', relevance: 'Boas práticas internacionais de cadeia de custódia.' },
    { name: 'MITRE ATT&CK', scope: 'Matriz de TTPs adversários', relevance: 'Linguagem comum para deteção, threat hunting e análise defensiva.' },
    { name: 'ISO/IEC 27005', scope: 'Gestão de riscos de segurança da informação', relevance: 'Análise, avaliação e tratamento formal do risco.' },
  ],
  technicalExamples: [
    {
      title: 'Triagem estática segura de um ficheiro suspeito (sem execução)',
      language: 'bash',
      origin: 'oficial',
      code: `# 1. Calcular hashes de identificação (sem executar o binário)
sha256sum amostra.bin

# 2. Identificar tipo real de ficheiro (não confiar na extensão)
file amostra.bin

# 3. Extrair strings legíveis (mín. 8 caracteres) para ficheiro de análise
strings -n 8 amostra.bin > strings_amostra.txt

# 4. Inspecionar metadados/secções se for ELF (ou ferramentas PE equivalentes)
readelf -hS amostra.bin | head -n 40`,
      explanation: 'A triagem estática inicial fornece hashes, formato real e potenciais indicadores sem correr código potencialmente malicioso.',
    },
  ],
  practicalCases: [
    {
      title: 'Ransomware detetado em servidor de ficheiros durante o turno noturno',
      context: 'Vários ficheiros aparecem com extensão desconhecida e um aviso de resgate surge numa pasta partilhada.',
      analysisSteps: [
        'Desligar imediatamente o servidor da rede (cabo/VLAN isolation) — **não** desligar da corrente se for possível preservar RAM para análise de processo/chaves efémeras.',
        'Identificar a máquina de origem (logs SMB/4624/EDR) e revogar credenciais potencialmente expostas.',
        'Verificar integridade e isolamento dos backups (cópias imutáveis/offline) antes de iniciar qualquer restauro.',
        'Mapear TTPs observados (ex.: vetor inicial RDP/phishing, desativação de backups `vssadmin`, movimentação lateral SMB).',
      ],
      outcome: 'Contenção rápida reduz propagação a outros servidores e preserva prova técnica essencial para investigação.',
      legalSecurityNote: 'Documentar hora UTC de deteção, ações de contenção e preservação de logs/imagens; avaliar obrigações legais de reporte (ex.: CNCS/RGPD).',
    },
  ],
  diagrams: [
    {
      id: 'a3-m3-ir',
      title: 'Ciclo de Resposta a Incidentes (NIST SP 800-61)',
      caption: 'Fluxo iterativo de melhoria contínua após cada incidente.',
      layout: 'flow',
      nodes: [
        { id: 'p', label: '1. Preparação', sublabel: 'Runbooks, NTP, backups 3-2-1', tone: 'default' },
        { id: 'd', label: '2. Deteção & Análise', sublabel: 'Triagem, âmbito, cronologia UTC', tone: 'primary' },
        { id: 'c', label: '3. Contenção / Errad. / Recup.', sublabel: 'Isolar preservando evidência', tone: 'warning' },
        { id: 'l', label: '4. Lições Aprendidas', sublabel: 'Relatório factual e hardening', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Análise Estática vs. Análise Dinâmica de Malware',
      headers: ['Critério', 'Estática', 'Dinâmica'],
      rows: [
        ['Execução da amostra', 'Não (risco mínimo)', 'Sim (exige sandbox/VM isolada)'],
        ['Informação obtida', 'Hash, strings, imports, secções, assinatura', 'Processos, rede, ficheiros, registo em runtime'],
        ['Evasão típica', 'Ofuscação / packing / encriptação', 'Anti-VM / sleep / deteção de debugger'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Cadeia de custódia', en: 'Chain of custody', definition: 'Registo cronológico que prova a integridade e rastreabilidade da evidência desde a apreensão.' },
    { pt: 'Táticas, Técnicas e Procedimentos', en: 'TTPs', definition: 'Padrões de comportamento do adversário descritos em matrizes como MITRE ATT&CK.' },
    { pt: 'Indicador de compromisso', en: 'Indicator of Compromise (IoC)', definition: 'Artefacto técnico observável (hash, IP, domínio) associado a uma intrusão.' },
    { pt: 'Risco residual', en: 'Residual risk', definition: 'Risco que subsiste após a aplicação das medidas de controlo e mitigação.' },
  ],
  commonErrors: [
    {
      misconception: 'Em caso de ransomware, a primeira ação deve ser formatar imediatamente todas as máquinas afetadas.',
      correction: 'Formatar de imediato destrói a prova digital necessária para perceber o vetor de entrada e confirmar se houve exfiltração prévia — o atacante pode reentrar pela mesma falha após o restauro.',
      examTip: 'Sempre preservar evidências e determinar a causa raiz antes de reconstruir.',
    },
    {
      misconception: 'Risco residual zero é um objetivo realista em cibersegurança.',
      correction: 'Nenhum sistema operacional conectado tem risco zero; o objetivo da gestão de risco é reduzir o risco para níveis aceitáveis face ao impacto e recursos.',
      examTip: 'Memorizar as 4 opções de tratamento: mitigar, evitar, transferir, aceitar.',
    },
  ],
  summary: [
    'TTPs são indicadores comportamentais muito mais duradouros do que hashes ou endereços IP isolados.',
    'A análise defensiva combina triagem estática (segura) e dinâmica (isolada em sandbox).',
    'Resposta a incidentes segue Preparação → Deteção/Análise → Contenção/Erradicação/Recuperação → Lições Aprendidas, respeitando a ordem de volatilidade.',
    'Cadeia de custódia documentada e selagem SHA-256 asseguram auditabilidade e valor probatório.',
  ],
  consolidationQuestions: [
    {
      id: 'a3-m3-q1',
      kind: 'tecnica',
      question: 'Explique por que motivo o bloqueio baseado exclusivamente em hashes MD5/SHA-256 é considerado menos resiliente do que regras focadas em TTPs.',
      expectedPoints: [
        'Um único byte alterado (recompilação, padding ou packing) produz um hash completamente diferente.',
        'TTPs (ex.: criação de tarefa agendada suspeita ou dump de credenciais) mantêm-se mais estáveis entre campanhas.',
      ],
    },
    {
      id: 'a3-m3-q2',
      kind: 'desenvolvimento',
      question: 'Enumere as quatro opções clássicas de tratamento do risco e dê um exemplo concreto de cada numa organização pública que gere dados sensíveis.',
      expectedPoints: [
        'Mitigar: implementar MFA FIDO2 e backups offline.',
        'Evitar: desativar serviços legados expostos sem necessidade operacional.',
        'Transferir: cláusulas contratuais/SLA ou seguro aplicável.',
        'Aceitar: decisão formal documentada para riscos de impacto negligenciável face ao custo de controlo.',
      ],
    },
  ],
  references: [
    { title: 'NIST SP 800-61 — Computer Security Incident Handling Guide', source: 'NIST', category: 'norma', detail: 'Ciclo formal de resposta a incidentes.' },
    { title: 'ISO/IEC 27037:2012 — Digital Evidence Preservation', source: 'ISO/IEC', category: 'norma', detail: 'Identificação, recolha, aquisição e preservação de evidência digital.' },
    { title: 'MITRE ATT&CK Enterprise Matrix', source: 'MITRE', category: 'documentacao_oficial', detail: 'Base pública de táticas e técnicas adversárias.' },
    { title: 'ISO/IEC 27005 — Information Security Risk Management', source: 'ISO/IEC', category: 'norma', detail: 'Processo estruturado de gestão de riscos.' },
  ],
};
