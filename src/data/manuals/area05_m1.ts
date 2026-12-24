import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A5_M1: TechnicalManualModule = {
  id: 'a5-m1',
  code: 'A5-M1',
  areaNumber: 5,
  title: 'Sistemas de Informação, Modelação e Bases de Dados',
  subtitle: 'Arquitetura de SI, modelação ER/normalização/dimensional, SQL, ACID, índices, Oracle Database e NoSQL',
  status: 'completo',
  estimatedReadingMinutes: 48,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 5 — Desenvolvimento de Software, Bases de Dados e Sistemas de Informação): arquitetura/governação SI, modelação relacional e dimensional, SQL/ACID/índices, Oracle Database (CDB/PDB, Undo/Redo, PL/SQL) e NoSQL.',
  relatedPecArea: 5,
  introduction: [
    'Os Sistemas de Informação (SI) e as Bases de Dados (BD) sustentam o registo estruturado, a pesquisa fiável, a rastreabilidade e a análise cruzada de grandes volumes de informação operacional e pericial. Para o EPC, compreender não apenas a sintaxe SQL mas a teoria relacional, a normalização (1FN–3FN), as garantias transacionais ACID, o funcionamento interno dos índices B-Tree, a arquitetura Oracle Database e os modelos NoSQL é indispensável para projetar, auditar, otimizar e extrair dados sem distorção semântica.',
    'Uma consulta mal formulada ou uma ausência de entendimento sobre níveis de isolamento transacional pode produzir contagens duplicadas, perder registos nulos ou apresentar vistas inconsistentes dos dados. Este módulo percorre desde a modelação conceptual até ao plano de execução físico de um SGBD.',
  ],
  learningObjectives: [
    'Explicar componentes e princípios de arquitetura e governação de Sistemas de Informação (camadas, integração, qualidade e ciclo de vida dos dados).',
    'Elaborar modelos Entidade-Relacionamento (ER) e aplicar as regras de normalização (1FN, 2FN, 3FN), distinguindo-as da modelação dimensional (esquema em estrela/floco de neve) para análise.',
    'Dominar SQL (JOINs, CTEs, funções de janela, transações ACID, níveis de isolamento), estruturas de índices (B-Tree, Hash, GIN/invertido) e leitura de planos de execução.',
    'Descrever a arquitetura multitenant da Oracle Database (CDB/PDB), memória/processos, mecanismos Undo e Redo Log e papel do PL/SQL.',
    'Comparar modelos NoSQL (documento, chave-valor, colunar e grafo) segundo o caso de uso, consistência e teorema CAP.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Sistemas de Informação: arquitetura e governação',
      origin: 'oficial',
      body: 'Um Sistema de Informação integra pessoas, processos, dados, software e infraestrutura tecnológica para recolher, processar, armazenar e disponibilizar informação relevante para a tomada de decisão.',
      bulletPoints: [
        'OLTP (Online Transaction Processing): otimizado para transações curtas, concorrentes, escrita frequente e integridade forte (esquema normalizado).',
        'OLAP (Online Analytical Processing): otimizado para leituras agregadas massivas sobre histórico (Data Warehouse / modelação dimensional).',
        'Governação de dados: definição clara de proprietários (data owners), dicionário de dados, linhagem (lineage), retenção, controlo de acessos e auditoria.',
      ],
    },
    {
      heading: 'Modelação relacional (ER) e normalização (1FN–3FN)',
      origin: 'oficial',
      body: 'A normalização elimina redundâncias e anomalias de inserção, atualização e remoção ao organizar os dados segundo dependências funcionais.',
      bulletPoints: [
        '1FN (Primeira Forma Normal): atributos atómicos (sem listas ou grupos repetitivos numa célula) e existência de chave primária.',
        '2FN (Segunda Forma Normal): em 1FN e sem dependências parciais — todos os atributos não-chave dependem da totalidade da chave primária composta.',
        '3FN (Terceira Forma Normal): em 2FN e sem dependências transitivas — atributos não-chave não dependem de outros atributos não-chave.',
        'BCNF (forma complementar): reforça a 3FN garantindo que todo o determinante é uma superchave candidata.',
      ],
    },
    {
      heading: 'Modelação dimensional para análise',
      origin: 'oficial',
      body: 'Em repositórios analíticos (Data Warehouses / BI), desnormaliza-se controladamente para simplificar consultas agregadas e acelerar junções.',
      bulletPoints: [
        'Tabela de factos (Fact Table): regista métricas numéricas ou eventos (ex.: transações, ocorrências, chamadas) e chaves estrangeiras para dimensões.',
        'Tabelas de dimensão (Dimension Tables): descrevem o contexto de análise (tempo, localização, equipamento, categoria) com atributos legíveis.',
        'Star Schema (estrela): dimensões diretamente ligadas à tabela de factos (menos JOINs). Snowflake Schema (floco de neve): dimensões parcialmente normalizadas em sub-tabelas.',
      ],
    },
    {
      heading: 'Propriedades ACID e níveis de isolamento SQL',
      origin: 'oficial',
      body: 'As transações relacionais garantem consistência mesmo perante falhas de energia ou elevada concorrência.',
      bulletPoints: [
        'Atomicity (Atomicidade): «tudo ou nada» — se uma operação falhar, toda a transação reverte (ROLLBACK).',
        'Consistency (Consistência): a transação leva a base de dados de um estado válido para outro estado válido, respeitando restrições (PK, FK, UNIQUE, CHECK).',
        'Isolation (Isolamento): transações concorrentes não interferem indevidamente (níveis ANSI/SQL: Read Uncommitted, Read Committed, Repeatable Read, Serializable).',
        'Durability (Durabilidade): após COMMIT confirmado, os dados sobrevivem a quedas do sistema através de Write-Ahead Logging / Redo Logs.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Índices B-Tree e planos de execução',
      origin: 'oficial',
      body: 'O otimizador de consultas (CBO — Cost-Based Optimizer) decide como aceder às tabelas comparando custos estimados de I/O e CPU com base em estatísticas.',
      bulletPoints: [
        'Índice B-Tree (balanced tree): mantém chaves ordenadas em estrutura balanceada de pesquisa O(log n). Excelente para igualdade (=), intervalos (BETWEEN, <, >) e ordenação (ORDER BY).',
        'Índice composto (a, b): segue a regra do prefixo mais à esquerda — acelera filtros por (a) e por (a, b), mas geralmente não é eficiente para filtrar apenas por (b).',
        'Leituras típicas no plano: Full Table Scan (lê toda a tabela — vantajoso se a consulta devolver grande percentagem das linhas), Index Range/Unique Scan e junções (Nested Loops, Hash Join, Sort-Merge Join).',
        'Índices sobre-dimensionados penalizam escritas (INSERT/UPDATE/DELETE) porque cada alteração exige atualizar todos os índices afetados.',
      ],
    },
    {
      heading: 'Arquitetura Oracle Database: CDB/PDB, Undo, Redo e PL/SQL',
      origin: 'oficial',
      body: 'A Oracle Database é amplamente utilizada em grandes sistemas públicos e empresariais críticos, distinguindo-se pela arquitetura multitenant e pelo modelo de concorrência multiversão.',
      bulletPoints: [
        'Multitenant (CDB / PDB): um Container Database (CDB) aloja a instância (memória SGA/PGA e processos de fundo como DBWn, LGWR, CKPT, SMON, PMON) e o catálogo raiz (CDB$ROOT), contendo uma ou mais Pluggable Databases (PDBs) logicamente isoladas com os dados das aplicações.',
        'Undo (consistência de leitura e ROLLBACK): armazena imagens anteriores dos dados modificados (antes da alteração) para permitir leitura consistente sem bloqueio entre leitores e escritores (leitores nunca bloqueiam escritores e vice-versa em Oracle) e reverter transações abortadas.',
        'Redo Logs (durabilidade e recuperação): registam sequencialmente todas as alterações efetuadas aos blocos de dados (escritos pelo LGWR no COMMIT antes de confirmar ao cliente — write-ahead), permitindo recuperação após falha (crash recovery) e arquivamento (ARCHIVELOG) para point-in-time recovery.',
        'PL/SQL (Procedural Language/SQL): extensão procedural integrada no motor Oracle (blocos DECLARE/BEGIN/EXCEPTION/END, procedures, functions, packages, triggers), reduzindo tráfego de rede entre aplicação e BD em lógica transacional complexa.',
      ],
    },
    {
      heading: 'Bases de dados NoSQL e teorema CAP',
      origin: 'oficial',
      body: 'Sistemas NoSQL privilegiam escalabilidade horizontal, esquemas flexíveis ou modelos otimizados para relações densas, assumindo compromissos específicos face ao modelo relacional.',
      bulletPoints: [
        'Documento (ex.: MongoDB): armazena documentos semi-estruturados JSON/BSON; excelente para catálogos heterogéneos e agregados.',
        'Chave-valor (ex.: Redis): acesso em memória O(1) por chave; ideal para caches, sessões, contadores e filas simples.',
        'Colunar / Wide-Column (ex.: Apache Cassandra): famílias de colunas particionadas para ingestão massiva de séries temporais e escrita distribuída.',
        'Grafo (ex.: Neo4j): nós, arestas tipificadas e propriedades; ideal para análise de ligações (link analysis), deteção de caminhos curtos e redes de entidades.',
        'Teorema CAP: na presença de uma partição de rede (P), um sistema distribuído tem de priorizar Consistência forte (CP) ou Disponibilidade contínua (AP).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Componentes internos da instância Oracle Database',
      origin: 'oficial',
      body: 'A instância (memória + processos) separa-se da base de dados física (ficheiros em disco).',
      bulletPoints: [
        'SGA (System Global Area): memória partilhada incluindo Buffer Cache (blocos de dados), Shared Pool (SQL/PL/SQL analisado) e Redo Log Buffer.',
        'PGA (Program Global Area): memória privada por sessão (ordenações, hash joins, cursores).',
        'Processos de fundo: LGWR (escreve redo), DBWn (grava blocos sujos nos datafiles), CKPT (atualiza checkpoints), SMON/PMON (recuperação e limpeza).',
        'Ficheiros físicos: Datafiles (tablespaces SYSTEM, SYSAUX, UNDO, utilizador), Control Files e Online/Archived Redo Log Files.',
      ],
    },
    {
      heading: 'Camadas de acesso a dados seguros',
      origin: 'oficial',
      body: 'A aplicação nunca deve interpolar strings de utilizador em comandos SQL.',
      bulletPoints: [
        'Consultas parametrizadas (Prepared Statements / Bind Variables): previnem SQL Injection e permitem reutilização de planos de execução na Shared Pool.',
        'Princípio do menor privilégio: contas aplicacionais separadas da conta de administração/DDL.',
        'Auditoria e backup testado: backups regulares (ex.: RMAN em Oracle, pg_dump/WAL em PostgreSQL) validados por restauro periódico.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Parsing e geração do plano de execução',
      detail: 'O SGBD valida sintaxe, verifica privilégios, procura o cursor em cache (soft parse) ou otimiza o acesso com base em estatísticas (hard parse).',
    },
    {
      step: 2,
      title: 'Execução de uma alteração (UPDATE) e registo em Undo/Redo',
      detail: 'O bloco alvo é carregado no Buffer Cache; a imagem antiga é guardada em Undo (para rollback e leitores consistentes) e o vetor de alteração é colocado no Redo Log Buffer.',
    },
    {
      step: 3,
      title: 'Confirmação durável (COMMIT)',
      detail: 'O processo LGWR descarrega de forma síncrona o Redo Log Buffer para os Online Redo Logs em disco. Só após escrita confirmada é devolvido sucesso ao cliente; o DBWn pode persistir o bloco alterado no datafile mais tarde.',
    },
    {
      step: 4,
      title: 'Leitura consistente concorrente',
      detail: 'Outra sessão que leu antes do COMMIT reconstrói transparentemente a versão do bloco no seu SCN (System Change Number) utilizando os segmentos Undo, sem esperar pelo bloqueio de escrita.',
    },
  ],
  protocolsAndStandards: [
    { name: 'ISO/IEC 9075 (SQL)', scope: 'Linguagem estruturada de consulta', relevance: 'Normaliza DDL, DML, CTEs, funções de janela e transações.' },
    { name: 'Oracle Database Multitenant Architecture', scope: 'CDB/PDB, Undo/Redo, PL/SQL', relevance: 'Padrão de referência explícito no programa oficial.' },
    { name: 'Codd’s Relational Model & Normal Forms (1FN–3FN)', scope: 'Modelação relacional', relevance: 'Fundamento matemático para integridade e eliminação de anomalias.' },
    { name: 'Modelação Dimensional (Kimball)', scope: 'Data Warehousing / OLAP', relevance: 'Esquemas em estrela e floco de neve para análise agregada.' },
  ],
  technicalExamples: [
    {
      title: 'SQL com CTE e função de janela (ranking sem colapsar linhas)',
      language: 'sql',
      origin: 'oficial',
      code: `WITH totais_por_entidade AS (
    SELECT
        e.id_entidade,
        e.designacao,
        e.categoria,
        COUNT(r.id_registo) AS num_registos,
        SUM(r.valor_eur)    AS total_eur
    FROM entidades e
    LEFT JOIN registos r
      ON r.id_entidade = e.id_entidade
    WHERE e.estado = 'ATIVO'
    GROUP BY e.id_entidade, e.designacao, e.categoria
)
SELECT
    designacao,
    categoria,
    num_registos,
    total_eur,
    DENSE_RANK() OVER (
        PARTITION BY categoria
        ORDER BY total_eur DESC NULLS LAST
    ) AS pos_na_categoria
FROM totais_por_entidade
ORDER BY categoria, pos_na_categoria;`,
      explanation: 'Combina LEFT JOIN (preservando entidades sem registos), CTE legível e função de janela DENSE_RANK() para classificar dentro de cada categoria sem perder o detalhe das linhas.',
    },
    {
      title: 'Bloco PL/SQL parametrizado com tratamento de exceções (Oracle)',
      language: 'sql',
      origin: 'oficial',
      code: `CREATE OR REPLACE PROCEDURE registar_evento (
    p_id_caso   IN NUMBER,
    p_tipo      IN VARCHAR2,
    p_descricao IN VARCHAR2
) IS
    v_existe NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_existe
    FROM casos
    WHERE id_caso = p_id_caso;

    IF v_existe = 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Caso inexistente.');
    END IF;

    INSERT INTO eventos (id_evento, id_caso, tipo, descricao, criado_em)
    VALUES (seq_eventos.NEXTVAL, p_id_caso, p_tipo, p_descricao, SYS_EXTRACT_UTC(SYSTIMESTAMP));

    COMMIT;
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        RAISE;
END registar_evento;
/`,
      explanation: 'Demonstra encapsulamento transacional em PL/SQL com validação de pré-condição, carimbo temporal UTC, COMMIT explícito e ROLLBACK seguro em caso de erro.',
    },
  ],
  practicalCases: [
    {
      title: 'Diagnóstico de consulta lenta e resultado incorreto com NULL em NOT IN',
      context: 'Um relatório operacional demora minutos a executar e devolve inesperadamente zero linhas após a entrada de um único registo com identificador nulo.',
      analysisSteps: [
        'Inspecionar o SQL e detetar o uso de WHERE x NOT IN (SELECT y FROM outra_tabela) quando a subconsulta contém NULL (lógica trivalorada SQL: UNKNOWN anula toda a condição NOT IN).',
        'Substituir NOT IN por NOT EXISTS (imune a valores NULL na subconsulta e frequentemente mais eficiente para o otimizador).',
        'Analisar o plano de execução (EXPLAIN PLAN) e criar índice composto alinhado com as colunas filtradas no WHERE e na junção.',
      ],
      outcome: 'O relatório passou a devolver o conjunto correto de linhas em milissegundos, eliminando o risco de falsos negativos analíticos.',
      legalSecurityNote: 'Em relatórios técnicos baseados em bases de dados, documentar sempre a versão da consulta SQL executada, a data/hora de extração e o tratamento aplicado a valores NULL ou duplicados.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a5m1-oracle-cdb',
      title: 'Arquitetura Multitenant Oracle Database (CDB / PDB)',
      caption: 'Uma instância partilhada serve múltiplas bases de dados plugáveis isoladas logicamente.',
      layout: 'layers',
      nodes: [
        { id: 'inst', label: 'Instância Oracle', sublabel: 'SGA (Buffer Cache, Shared Pool, Redo Buffer) + PGA + LGWR/DBWn', tone: 'primary' },
        { id: 'root', label: 'CDB$ROOT', sublabel: 'Metadados comuns e catálogo do contentor', tone: 'accent' },
        { id: 'pdbs', label: 'PDB_APP1 · PDB_APP2 · PDB_BI', sublabel: 'Esquemas, utilizadores e datafiles isolados', tone: 'success' },
        { id: 'logs', label: 'Undo & Redo Logs', sublabel: 'Consistência de leitura, rollback e recuperação', tone: 'warning' },
      ],
    },
    {
      id: 'diag-a5m1-oltp-olap',
      title: 'Do OLTP normalizado ao OLAP dimensional',
      caption: 'Fluxo típico ETL/ELT de separação entre operação transacional e análise.',
      layout: 'flow',
      nodes: [
        { id: 'oltp', label: 'BD OLTP (3FN)', sublabel: 'Integridade · ACID', tone: 'primary' },
        { id: 'etl', label: 'ETL / ELT', sublabel: 'Limpeza e validação', tone: 'accent' },
        { id: 'dw', label: 'Data Warehouse', sublabel: 'Star Schema (Factos/Dims)', tone: 'success' },
        { id: 'bi', label: 'Análise / BI', sublabel: 'Agregações e KPIs', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre tipos de bases de dados NoSQL e relacional',
      headers: ['Modelo', 'Estrutura', 'Ponto forte', 'Limitação típica', 'Exemplo'],
      rows: [
        ['Relacional (SQL)', 'Tabelas, linhas e colunas', 'ACID forte, junções ricas, integridade', 'Escala horizontal de escrita mais complexa', 'Oracle, PostgreSQL'],
        ['Documento', 'JSON / BSON', 'Esquema flexível, dados hierárquicos', 'Junções complexas menos naturais', 'MongoDB'],
        ['Chave-Valor', 'Mapa chave → valor', 'Latência sub-milissegundo', 'Pesquisas apenas por chave', 'Redis'],
        ['Colunar (Wide)', 'Famílias de colunas', 'Escrita massiva distribuída', 'Modelação orientada à consulta fixa', 'Apache Cassandra'],
        ['Grafo', 'Nós e arestas', 'Travessia rápida de relações/caminhos', 'Menos indicado para faturação transacional clássica', 'Neo4j'],
      ],
    },
    {
      title: 'Undo vs. Redo em Oracle Database',
      headers: ['Mecanismo', 'O que guarda', 'Finalidade principal'],
      rows: [
        ['Undo', 'Estado anterior dos blocos modificados (before image)', 'ROLLBACK, leitura consistente (MVCC) e Flashback'],
        ['Redo', 'Alterações realizadas (forward change vectors)', 'Durabilidade no COMMIT, crash recovery e replicação'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Chave primária', en: 'Primary Key (PK)', definition: 'Conjunto mínimo de atributos que identifica univocamente cada linha de uma tabela e não aceita NULL.' },
    { pt: 'Chave estrangeira', en: 'Foreign Key (FK)', definition: 'Restrição que garante integridade referencial entre uma tabela filha e uma chave única/primária da tabela pai.' },
    { pt: 'Normalização', en: 'Normalization', definition: 'Processo de decomposição de relações para eliminar redundância e anomalias (1FN, 2FN, 3FN).' },
    { pt: 'Base de dados contentor / plugável', en: 'Container / Pluggable Database (CDB/PDB)', definition: 'Conceitos da arquitetura multitenant da Oracle Database para consolidar múltiplas BD numa única instância.' },
    { pt: 'Plano de execução', en: 'Execution Plan', definition: 'Sequência de operações físicas decidida pelo otimizador do SGBD para executar uma consulta SQL.' },
    { pt: 'Escrita antecipada em registo', en: 'Write-Ahead Logging (WAL)', definition: 'Princípio de persistir alterações no log (redo) antes de modificar os ficheiros principais de dados.' },
  ],
  commonErrors: [
    {
      misconception: 'Confundir Undo com Redo na arquitetura Oracle.',
      correction: 'Undo permite «voltar atrás» (reverter alterações e servir leituras antigas consistentes). Redo permite «refazer» (reaplicar transações confirmadas após uma queda).',
      examTip: 'Associa Undo → Rollback/Leitura consistente; Redo → Durabilidade/Recuperação.',
    },
    {
      misconception: 'Assumir que um índice B-Tree composto em (data, categoria) acelera igualmente bem WHERE categoria = \'X\'.',
      correction: 'Sem o prefixo mais à esquerda (data), um B-Tree composto não permite um range scan direto pela segunda coluna (exceto eventual index skip scan mais dispendioso).',
      examTip: 'Ordena sempre as colunas do índice composto pela igualdade e seletividade / padrão das consultas.',
    },
    {
      misconception: 'Usar NOT IN com subconsulta que possa conter valores NULL.',
      correction: 'Em lógica trivalorada SQL, qualquer comparação com NULL devolve UNKNOWN, fazendo com que NOT IN devolva zero resultados. Prefere NOT EXISTS.',
      examTip: 'Revê sempre o efeito de NULL em comparações, COUNT(col) vs. COUNT(*) e NOT IN.',
    },
  ],
  summary: [
    'A modelação relacional (ER + 1FN–3FN) protege sistemas OLTP contra anomalias; a modelação dimensional (Star Schema) otimiza sistemas analíticos OLAP.',
    'ACID, níveis de isolamento e índices B-Tree determinam simultaneamente correção e desempenho em SQL.',
    'Na Oracle Database, a arquitetura CDB/PDB separa a instância partilhada das PDBs; Undo assegura consistência de leitura e rollback, enquanto Redo assegura durabilidade.',
    'Os modelos NoSQL (documento, chave-valor, colunar, grafo) complementam o SQL para casos específicos de escala, flexibilidade ou análise de relações.',
  ],
  consolidationQuestions: [
    {
      id: 'a5m1-q1',
      kind: 'tecnica',
      question: 'Explique a diferença entre a 2FN e a 3FN na normalização relacional, ilustrando com um pequeno exemplo de anomalia.',
      expectedPoints: [
        '2FN elimina dependências parciais em chaves primárias compostas.',
        '3FN elimina dependências transitivas entre atributos não-chave (ex.: guardar codigo_postal → localidade repetidamente na tabela de pessoas).',
        'A ausência de normalização gera anomalias de inserção, atualização e eliminação.',
      ],
    },
    {
      id: 'a5m1-q2',
      kind: 'desenvolvimento',
      question: 'Descreva o papel complementar dos segmentos Undo e dos Redo Logs durante uma transação Oracle UPDATE seguida de COMMIT e de uma falha elétrica.',
      expectedPoints: [
        'Undo guarda a imagem anterior para permitir ROLLBACK e leituras consistentes de outras sessões sem bloqueios.',
        'Redo regista as alterações de forma sequencial; o LGWR persiste-as no disco antes de confirmar o COMMIT.',
        'Após falha elétrica, o crash recovery usa Redo (roll-forward) e Undo (roll-back de transações não confirmadas).',
      ],
    },
  ],
  references: [
    {
      title: 'Oracle Database Concepts — Multitenant Architecture, Undo & Redo',
      source: 'Oracle Official Documentation',
      category: 'documentacao_oficial',
      detail: 'Referência técnica oficial sobre CDB/PDB, SGA/PGA, LGWR, Undo e PL/SQL.',
    },
    {
      title: 'ISO/IEC 9075 — Information technology — Database languages — SQL',
      source: 'ISO/IEC',
      category: 'norma',
      detail: 'Norma internacional da linguagem SQL.',
    },
    {
      title: 'Designing Data-Intensive Applications',
      source: 'Martin Kleppmann (O’Reilly)',
      category: 'livro_referencia',
      detail: 'Obra de referência sobre transações, índices, replicação, consistência e sistemas distribuídos.',
    },
  ],
};
