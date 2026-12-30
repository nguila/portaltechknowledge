import { ModuleBeginnerSetup } from './beginnerSetupTypes';

export const BEGINNER_SETUP_01_13: Record<string, ModuleBeginnerSetup> = {
  'arquiteturas-dados': {
    estimatedTime: '25–35 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Subir localmente um pequeno Data Lakehouse completo (MinIO + catálogo Iceberg + Trino), criar uma tabela ACID e consultar uma versão antiga dos dados (Time Travel).',
    cleanupCommand: 'docker compose down -v --remove-orphans',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker Desktop (Windows/macOS) ou Docker Engine + Compose v2 (Linux) aberto e a correr.',
          'Pelo menos 6 GB de RAM livre e 10 GB de espaço em disco para imagens e dados temporários.',
          'Portas locais 9000, 9001, 8080 e 8181 livres no computador.',
        ],
        beginnerTip:
          'Pense no Lakehouse em 3 peças: o MinIO guarda os ficheiros (como um S3 local), o Iceberg REST organiza os metadados das tabelas e o Trino executa o SQL. Na primeira vez o download das imagens pode demorar 2 a 4 minutos.',
        commonErrors: [
          {
            error: 'Cannot connect to the Docker daemon',
            fix: 'O Docker não está iniciado. Abra o Docker Desktop (ou execute sudo systemctl start docker no Linux) e repita o comando.',
          },
          {
            error: 'port is already allocated (8080 ou 9000)',
            fix: 'Outro programa já usa essa porta. Pare o serviço conflituoso ou altere a porta da esquerda no docker-compose.yml (ex.: 18080:8080).',
          },
        ],
        extraChecks: [
          'Consegue abrir a consola do MinIO no browser em http://localhost:9001.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Todos os contentores da etapa 01 em estado Up / healthy em docker compose ps.',
          'Bucket criado no MinIO e catálogo Iceberg REST a responder.',
        ],
        beginnerTip:
          'O ficheiro iceberg.properties diz ao Trino onde estão os metadados (Iceberg REST) e onde estão os ficheiros Parquet reais (MinIO). Copie os nomes de bucket e credenciais exatamente como definidos no Compose.',
        commonErrors: [
          {
            error: 'Trino falha ao carregar catálogo iceberg',
            fix: 'Confirme que o nome do ficheiro é exatamente iceberg.properties e que foi montado na pasta /etc/trino/catalog/ dentro do contentor.',
          },
          {
            error: 'Access Denied ao gravar no MinIO',
            fix: 'Verifique se as chaves S3 (access-key / secret-key) coincidem com MINIO_ROOT_USER e MINIO_ROOT_PASSWORD.',
          },
        ],
        extraChecks: [
          'SHOW CATALOGS no Trino lista o catálogo iceberg sem erros.',
        ],
      },
      Testar: {
        prerequisites: [
          'Catálogo iceberg ativo no Trino e CLI trino pronta a aceitar queries.',
          'Acesso de rede interno entre Trino, Iceberg REST e MinIO.',
        ],
        beginnerTip:
          'Ao fazer dois INSERTs ou um UPDATE na tabela Iceberg, cada operação cria um novo snapshot. É assim que consegue consultar o passado com FOR VERSION AS OF — sem perder o histórico.',
        commonErrors: [
          {
            error: 'Schema does not exist',
            fix: 'Execute primeiro CREATE SCHEMA IF NOT EXISTS iceberg.lab; antes de criar a tabela.',
          },
          {
            error: 'Snapshot ID inválido no Time Travel',
            fix: 'Liste os IDs reais com SELECT snapshot_id FROM iceberg.lab."tabela$snapshots"; e use um ID devolvido.',
          },
        ],
        extraChecks: [
          'A query histórica devolve o número de linhas anterior ao último INSERT/UPDATE.',
        ],
      },
    },
  },

  'engenharia-dados': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Transformar dados locais em modelos SQL organizados com dbt + DuckDB, correr testes automáticos de qualidade e validar uma DAG no Apache Airflow.',
    cleanupCommand: 'deactivate 2>/dev/null || true; rm -rf .venv airflow_lab',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Python 3.10+ instalado (confirme com python3 --version).',
          'Ligação à Internet apenas para descarregar os pacotes PyPI no ambiente virtual.',
          'Acesso a terminal (Bash, Zsh ou WSL2 no Windows).',
        ],
        beginnerTip:
          'Use sempre um ambiente virtual (.venv) para que as bibliotecas deste laboratório não misturem versões com outros projetos Python no seu computador.',
        commonErrors: [
          {
            error: 'command not found: dbt ou airflow',
            fix: 'Esqueceu-se de ativar o ambiente virtual. Execute source .venv/bin/activate (Linux/macOS) antes de correr os comandos.',
          },
          {
            error: 'Erro de compilação ao instalar dependências',
            fix: 'Atualize o instalador com pip install --upgrade pip wheel setuptools e confirme que está a usar Python 3.10 a 3.12.',
          },
        ],
        extraChecks: [
          'O prompt do terminal mostra (.venv) antes do nome do utilizador.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Etapa 01 concluída com dbt-duckdb, duckdb e airflow instalados no .venv.',
          'Pasta do projeto dbt criada.',
        ],
        beginnerTip:
          'O ficheiro profiles.yml diz ao dbt onde guardar o ficheiro DuckDB local. Não precisa de nenhum servidor de base de dados pesado — tudo fica num único ficheiro .duckdb!',
        commonErrors: [
          {
            error: 'Could not find profile named ...',
            fix: 'Confirme que o nome em profile: no dbt_project.yml é idêntico ao bloco principal em ~/.dbt/profiles.yml.',
          },
          {
            error: 'Erro de indentação YAML',
            fix: 'Em ficheiros YAML use apenas espaços (nunca tabs) e mantenha 2 espaços por nível.',
          },
        ],
        extraChecks: [
          'dbt debug devolve "All checks passed!" no final.',
        ],
      },
      Testar: {
        prerequisites: [
          'dbt debug aprovado na etapa 02.',
          'Ficheiro SQL do modelo e ficheiro schema.yml guardados dentro de models/.',
        ],
        beginnerTip:
          'Execute sempre dbt run seguido de dbt test: o primeiro cria as tabelas/views e o segundo verifica automaticamente se existem nulos, duplicados ou chaves inválidas.',
        commonErrors: [
          {
            error: 'Database Error / tabela não encontrada',
            fix: 'Confirme se usou {{ ref("nome_modelo") }} em vez de escrever o nome da tabela diretamente.',
          },
          {
            error: 'Airflow DAG import error',
            fix: 'Teste o ficheiro Python diretamente com python3 dags/sua_dag.py para ver a linha exata do erro de sintaxe.',
          },
        ],
        extraChecks: [
          'Zero testes em falha (PASS=..., WARN=0, ERROR=0) no resumo final do dbt test.',
        ],
      },
    },
  },

  'apache-kafka': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Arrancar um broker Apache Kafka moderno em modo KRaft (sem ZooKeeper), criar um tópico com partições, enviar mensagens com chave e lê-las em tempo real.',
    cleanupCommand: 'pkill -f kafka.Kafka || docker compose down -v',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Java JDK 17 ou 21 instalado (verifique com java -version).',
          'Espaço livre mínimo de 2 GB e porta 9092 disponível.',
        ],
        beginnerTip:
          'Nas versões atuais do Kafka já não precisa de instalar o ZooKeeper! O modo KRaft gere os metadados dentro do próprio broker, tornando o laboratório muito mais simples.',
        commonErrors: [
          {
            error: 'UnsupportedClassVersionError / Java antigo',
            fix: 'O Kafka recente requer Java 17+. Instale OpenJDK 17/21 e confirme com java -version.',
          },
          {
            error: 'kcat: command not found',
            fix: 'Em Ubuntu instale com sudo apt-get install -y kcat (ou use os scripts nativos kafka-console-producer.sh incluídos na pasta bin/).',
          },
        ],
        extraChecks: [
          'bin/kafka-topics.sh --version responde com a versão do Kafka.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Binários do Kafka extraídos ou contentor pronto na etapa 01.',
          'Pasta de armazenamento de logs com permissões de escrita.',
        ],
        beginnerTip:
          'O passo de "formatar armazenamento" (kafka-storage.sh format) faz-se apenas UMA vez quando cria o cluster pela primeira vez. Gera um CLUSTER_ID único que identifica o broker.',
        commonErrors: [
          {
            error: 'No readable meta.properties files found',
            fix: 'Faltou formatar o diretório KRaft. Corra kafka-storage.sh format -t <CLUSTER_ID> -c config/kraft/server.properties antes de arrancar.',
          },
          {
            error: 'Address already in use (:9092)',
            fix: 'Já existe outro Kafka a correr em segundo plano. Pare-o ou confirme com ss -tlnp | grep 9092.',
          },
        ],
        extraChecks: [
          'O broker responde na porta TCP 9092 sem mensagens de erro FATAL no log.',
        ],
      },
      Testar: {
        prerequisites: [
          'Broker Kafka em execução e a escutar em localhost:9092.',
          'Dois terminais abertos (um para produzir mensagens e outro para consumir).',
        ],
        beginnerTip:
          'Se abrir o consumidor com --from-beginning, consegue ler todas as mensagens enviadas antes mesmo de o consumidor ter arrancado — excelente para confirmar que nada se perdeu!',
        commonErrors: [
          {
            error: 'Consumidor não mostra mensagens antigas',
            fix: 'Adicione a flag --from-beginning (ou -o beginning no kcat) para ler desde o offset 0.',
          },
          {
            error: 'Connection refused localhost:9092',
            fix: 'O broker pode ter parado ou estar ainda a arrancar; confirme o estado com jps ou docker ps.',
          },
        ],
        extraChecks: [
          'Consegue ver a chave, valor e número da partição nas mensagens recebidas.',
        ],
      },
    },
  },

  'apache-spark': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Executar um job PySpark com Adaptive Query Execution (AQE) ativa, guardar logs de execução e inspecionar como o Spark otimizou o plano físico.',
    cleanupCommand: 'deactivate 2>/dev/null || true; rm -rf /tmp/spark-events',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Java JDK 11 ou 17 instalado e variável JAVA_HOME definida.',
          'Python 3.10+ e pelo menos 4 GB de RAM livre.',
        ],
        beginnerTip:
          'O PySpark precisa do Java por baixo dos panos porque o motor Spark corre na JVM. Quando o comando python3 -c "import pyspark" e java -version funcionam, já está pronto para começar.',
        commonErrors: [
          {
            error: 'JAVA_HOME is not set',
            fix: 'Defina export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which java)))) no terminal e adicione ao ~/.bashrc.',
          },
          {
            error: 'Python worker failed to connect back',
            fix: 'Defina PYSPARK_PYTHON=python3 e PYSPARK_DRIVER_PYTHON=python3 para garantir a mesma versão no driver e no worker.',
          },
        ],
        extraChecks: [
          'pyspark --version imprime a versão do Spark e do Scala sem erros.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Spark e PyArrow instalados na etapa 01.',
          'Pasta local criada para guardar os event logs (ex.: /tmp/spark-events).',
        ],
        beginnerTip:
          'Ativar spark.sql.adaptive.enabled=true (AQE) permite ao Spark ajustar partições automaticamente durante a execução — evitando tarefas lentas ou excesso de ficheiros pequenos.',
        commonErrors: [
          {
            error: 'Event log directory does not exist',
            fix: 'Crie manualmente a pasta com mkdir -p /tmp/spark-events antes de lançar o job.',
          },
          {
            error: 'OutOfMemoryError Java heap space',
            fix: 'Em máquinas leves reduza spark.driver.memory para 1g ou 2g e trabalhe com amostras menores.',
          },
        ],
        extraChecks: [
          'O ficheiro spark-defaults.conf está sem espaços extra antes das chaves.',
        ],
      },
      Testar: {
        prerequisites: [
          'Configuração AQE e diretório de event logs prontos.',
          'Variável de ambiente SPARK_HOME configurada (se usar binários).',
        ],
        beginnerTip:
          'Use df.explain(True) para ver a diferença entre o plano lógico e o plano físico: é a ferramenta nº 1 de qualquer engenheiro de dados para perceber se o Spark está a fazer Broadcast Join ou Shuffle pesado.',
        commonErrors: [
          {
            error: 'Erro no Arrow optimization',
            fix: 'Confirme que o pacote pyarrow está instalado no mesmo ambiente Python usado pelo Spark.',
          },
          {
            error: 'Spark UI :4040 não abre',
            fix: 'A UI :4040 só fica viva enquanto o script está a correr; para ver depois de terminar, use o Spark History Server.',
          },
        ],
        extraChecks: [
          'O plano físico contém AdaptiveSparkPlan e o ficheiro de evento foi gravado na pasta de logs.',
        ],
      },
    },
  },

  'bases-dados-relacionais': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Subir PostgreSQL 17 com PgBouncer, aplicar boas práticas de segurança (SCRAM-SHA-256) e comprovar com EXPLAIN ANALYZE o ganho real de velocidade de um índice.',
    cleanupCommand: 'sudo systemctl stop pgbouncer 2>/dev/null || true; docker compose down -v 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Ubuntu/Debian Linux (ou WSL2/Docker) com permissões sudo.',
          'Portas 5432 (PostgreSQL) e 6432 (PgBouncer) livres.',
        ],
        beginnerTip:
          'Pense no PgBouncer como um "gestor de filas" à frente do PostgreSQL: permite que centenas de apps partilhem poucas ligações reais à base de dados sem esgotar a memória.',
        commonErrors: [
          {
            error: 'psql: connection refused na porta 5432',
            fix: 'Confirme que o serviço está ativo com sudo systemctl status postgresql (ou docker ps se usou contentor).',
          },
          {
            error: 'peer authentication failed',
            fix: 'Use sudo -u postgres psql na primeira entrada ou conecte-se com -h 127.0.0.1 -U seu_utilizador para usar password.',
          },
        ],
        extraChecks: [
          'SELECT version(); devolve PostgreSQL 17 (ou 16/15 instalado).',
        ],
      },
      Configurar: {
        prerequisites: [
          'PostgreSQL em execução e acesso administrativo via postgres.',
          'Conhecimento de onde estão postgresql.conf e pg_hba.conf (use SHOW config_file;).',
        ],
        beginnerTip:
          'Nunca use o utilizador superadmin "postgres" no código das suas aplicações. Crie sempre uma role dedicada apenas com os privilégios mínimos necessários.',
        commonErrors: [
          {
            error: 'Alterações no pg_hba.conf não têm efeito',
            fix: 'Recarregue a configuração com SELECT pg_reload_conf(); ou reinicie o serviço PostgreSQL.',
          },
          {
            error: 'Erro de sintaxe em postgresql.conf',
            fix: 'Faça cópia de segurança do ficheiro antes de editar e consulte /var/log/postgresql/ se o serviço falhar ao reiniciar.',
          },
        ],
        extraChecks: [
          'Consegue autenticar com a nova role aplicacional via SCRAM-SHA-256.',
        ],
      },
      Testar: {
        prerequisites: [
          'Base de dados de teste e utilizador aplicacional criados na etapa 02.',
          'Terminal psql ligado à base de dados correta.',
        ],
        beginnerTip:
          'No resultado do EXPLAIN ANALYZE procure duas palavras: "Seq Scan" (lê a tabela inteira, lento em tabelas grandes) vs. "Index Scan" / "Index Only Scan" (salta direto aos registos, muito rápido!).',
        commonErrors: [
          {
            error: 'PostgreSQL ignora o índice numa tabela com poucas linhas',
            fix: 'Isso é normal! Em tabelas minúsculas um Seq Scan é mais rápido. Gere dezenas de milhares de linhas sintéticas para ver o índice a entrar em ação.',
          },
          {
            error: 'Permission denied for table',
            fix: 'Conceda privilégios à role com GRANT SELECT, INSERT ON ALL TABLES IN SCHEMA public TO app_user;.',
          },
        ],
        extraChecks: [
          'O plano mostra Index Only Scan (ou Index Scan) e tempo de execução na casa dos milissegundos.',
        ],
      },
    },
  },

  'data-warehousing': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Subir ClickHouse e DuckDB localmente, criar uma tabela colunar MergeTree, carregar 5 milhões de linhas sintéticas e observar agregações analíticas abaixo de 1 segundo.',
    cleanupCommand: 'docker rm -f clickhouse-lab 2>/dev/null || true; rm -f lab.duckdb',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker instalado para correr o servidor ClickHouse em poucos segundos.',
          'Pelo menos 3 GB de RAM livre e 3 GB de disco.',
        ],
        beginnerTip:
          'Bases de dados colunares (OLAP) como ClickHouse e DuckDB leem apenas as colunas necessárias para o cálculo — por isso somam milhões de linhas muito mais depressa do que um PostgreSQL tradicional.',
        commonErrors: [
          {
            error: 'clickhouse-client: command not found',
            fix: 'Execute o cliente dentro do próprio contentor com docker exec -it <nome> clickhouse-client.',
          },
          {
            error: 'DuckDB não encontrado',
            fix: 'Pode usá-lo facilmente via Python (pip install duckdb) se preferir não instalar o binário CLI.',
          },
        ],
        extraChecks: [
          'SELECT 1; funciona tanto no ClickHouse como no DuckDB.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Servidor ClickHouse ativo e cliente ligado.',
          'Base de dados de laboratório selecionada.',
        ],
        beginnerTip:
          'A cláusula ORDER BY em MergeTree define como os dados são fisicamente ordenados no disco. Coloque primeiro as colunas usadas com mais frequência nos filtros WHERE (ex.: data, região).',
        commonErrors: [
          {
            error: 'Code: 44. Illegal column / Missing ORDER BY',
            fix: 'Todas as tabelas ENGINE = MergeTree() exigem uma cláusula ORDER BY (...) explícita.',
          },
          {
            error: 'Tipo de dados incompatível',
            fix: 'No ClickHouse os tipos começam por maiúscula (UInt64, DateTime, String, Float64).',
          },
        ],
        extraChecks: [
          'SHOW CREATE TABLE mostra o motor MergeTree e a chave ORDER BY configurada.',
        ],
      },
      Testar: {
        prerequisites: [
          'Tabela MergeTree criada com sucesso na etapa 02.',
          'Memória RAM disponível >= 2 GB para o INSERT em bloco.',
        ],
        beginnerTip:
          'Nunca insira milhões de linhas uma a uma em ClickHouse: envie sempre em grandes lotes (batches) ou com generateRandom()/numbers() para testar desempenho realista.',
        commonErrors: [
          {
            error: 'Query demora demasiado ou falha por memória',
            fix: 'Reduza o teste inicial de 5.000.000 para 500.000 linhas em portáteis modestos e confirme o fluxo antes de escalar.',
          },
          {
            error: 'Too many parts',
            fix: 'Evite repetir dezenas de INSERTs minúsculos seguidos; agrupe os dados num único INSERT SELECT.',
          },
        ],
        extraChecks: [
          'COUNT(*) confirma o total de linhas inseridas e a agregação imprime o tempo de execução em segundos.',
        ],
      },
    },
  },

  'business-intelligence': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Arrancar Prometheus e Grafana já pré-configurados por ficheiros YAML, validar alertas com promtool e executar as primeiras consultas PromQL.',
    cleanupCommand: 'docker compose down -v --remove-orphans',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker e Docker Compose v2 ativos.',
          'Portas 9090 (Prometheus) e 3000 (Grafana) livres no computador.',
        ],
        beginnerTip:
          'Configurar dashboards e datasources em YAML (em vez de clicar manualmente) chama-se "provisionamento declarativo": se apagar tudo e voltar a subir, tudo reaparece igual!',
        commonErrors: [
          {
            error: 'Porta 3000 já em uso no Grafana',
            fix: 'Altere o mapeamento para 3001:3000 no Compose e aceda em http://localhost:3001.',
          },
          {
            error: 'Login Grafana falha',
            fix: 'A credencial inicial por omissão é admin / admin (ou a variável GF_SECURITY_ADMIN_PASSWORD definida no Compose).',
          },
        ],
        extraChecks: [
          'Prometheus abre em http://localhost:9090 e Grafana abre em http://localhost:3000.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Ficheiros prometheus.yml e datasource.yml criados na pasta do laboratório.',
          'Sem tabs nos ficheiros YAML (apenas espaços).',
        ],
        beginnerTip:
          'Dentro do Docker Compose, o Grafana alcança o Prometheus pelo nome do serviço (http://prometheus:9090), e NÃO por localhost!',
        commonErrors: [
          {
            error: 'Grafana diz "Connection refused" ao testar Prometheus',
            fix: 'Troque http://localhost:9090 por http://prometheus:9090 no ficheiro YAML do datasource.',
          },
          {
            error: 'Erro de sintaxe em prometheus.yml',
            fix: 'Valide sempre antes de reiniciar usando promtool check config prometheus.yml.',
          },
        ],
        extraChecks: [
          'Em Status → Targets no Prometheus, os alvos aparecem em estado UP.',
        ],
      },
      Testar: {
        prerequisites: [
          'Prometheus em estado UP a recolher métricas há pelo menos 30 segundos.',
          'Datasource configurado no Grafana.',
        ],
        beginnerTip:
          'A query mais simples para confirmar que tudo está vivo é "up": devolve 1 para cada serviço saudável e 0 se algum estiver em baixo.',
        commonErrors: [
          {
            error: 'Consulta PromQL devolve "No data"',
            fix: 'Confirme se o intervalo de tempo (ex.: Last 15 minutes) está certo e se o alvo aparece UP em /targets.',
          },
          {
            error: 'promtool não encontrado',
            fix: 'Execute-o dentro do contentor Prometheus: docker exec <nome> promtool check config /etc/prometheus/prometheus.yml.',
          },
        ],
        extraChecks: [
          'A chamada à API HTTP /api/v1/query?query=up devolve status "success".',
        ],
      },
    },
  },

  'linux-infraestrutura': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Instalar ferramentas de diagnóstico Linux, criar um serviço systemd com segurança reforçada (hardening) e auditar sockets, memória e disco.',
    cleanupCommand: 'sudo systemctl stop meu-servico-lab 2>/dev/null || true; sudo systemctl disable meu-servico-lab 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'VM ou máquina Ubuntu/Debian Linux com privilégios sudo (não execute regras de firewall em servidores remotos sem plano de acesso).',
          'Espaço livre mínimo de 1 GB.',
        ],
        beginnerTip:
          'Pratique sempre numa VM Linux descartável com snapshot antes de mexer em regras nftables ou permissões systemd.',
        commonErrors: [
          {
            error: 'Unable to locate package ...',
            fix: 'Atualize primeiro a lista de pacotes com sudo apt-get update.',
          },
          {
            error: 'Operation not permitted',
            fix: 'Falta o prefixo sudo antes dos comandos administrativos (apt, systemctl, nft).',
          },
        ],
        extraChecks: [
          'sysstat, lvm2, nftables e ss/iostat respondem no terminal.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Utilitários da etapa 01 instalados.',
          'Nome de serviço de teste escolhido apenas em ambiente de laboratório.',
        ],
        beginnerTip:
          'Sempre que cria ou edita um ficheiro em /etc/systemd/system/, execute sudo systemctl daemon-reload antes de reiniciar — caso contrário o systemd ignora as mudanças!',
        commonErrors: [
          {
            error: 'Failed to start: Unit file changed on disk',
            fix: 'Execute sudo systemctl daemon-reload e depois sudo systemctl restart <servico>.',
          },
          {
            error: 'Serviço falha com Permission denied',
            fix: 'Rever diretivas restritivas (ProtectSystem, ReadOnlyPaths) no ficheiro .service e consultar sudo journalctl -u <servico> -n 30.',
          },
        ],
        extraChecks: [
          'sudo systemctl status <servico> mostra active (running).',
        ],
      },
      Testar: {
        prerequisites: [
          'Serviço systemd ativo na etapa 02.',
        ],
        beginnerTip:
          'O comando systemd-analyze security <servico> dá uma nota de 0 a 10 de exposição — quanto mais baixa a nota, mais seguro está o seu serviço!',
        commonErrors: [
          {
            error: 'journalctl vazio',
            fix: 'Confirme o nome exato do ficheiro .service (sem erros de digitação) e se o processo escreve para stdout/stderr.',
          },
          {
            error: 'iostat: command not found',
            fix: 'Instale o pacote sysstat com sudo apt-get install -y sysstat.',
          },
        ],
        extraChecks: [
          'Consegue ver a pontuação de segurança no systemd-analyze security e os sockets abertos em ss -tulpn.',
        ],
      },
    },
  },

  docker: {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Instalar Docker Engine + Trivy, endurecer a configuração do daemon (rotação de logs e live-restore), analisar vulnerabilidades numa imagem e testar isolamento de rede.',
    cleanupCommand: 'docker network rm lab-internal 2>/dev/null || true; docker system prune -f',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Linux (Ubuntu/Debian) com sudo ou Docker Desktop no Windows/macOS.',
          'Ligação à Internet para descarregar pacotes oficiais e base de CVEs do Trivy.',
        ],
        beginnerTip:
          'A rotação de logs no Docker evita o erro clássico de discos cheios em produção, onde um único contentor gera gigabytes de logs até parar o servidor.',
        commonErrors: [
          {
            error: 'permission denied while trying to connect to docker.sock',
            fix: 'Adicione o utilizador ao grupo docker (sudo usermod -aG docker $USER) e execute newgrp docker.',
          },
          {
            error: 'trivy: command not found',
            fix: 'Pode correr o Trivy também como contentor sem instalar nada: docker run --rm aquasec/trivy image nginx:alpine.',
          },
        ],
        extraChecks: [
          'docker --version, docker compose version e trivy --version respondem corretamente.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Docker Engine instalado e a correr na etapa 01.',
          'Cópia de segurança de /etc/docker/daemon.json caso já exista.',
        ],
        beginnerTip:
          'Um único erro de vírgula num ficheiro JSON impede o Docker de arrancar. Valide sempre com jq . /etc/docker/daemon.json antes de reiniciar o serviço!',
        commonErrors: [
          {
            error: 'docker.service failed after editing daemon.json',
            fix: 'Verifique a sintaxe JSON com jq . /etc/docker/daemon.json (atenção a vírgulas sobrando no último item).',
          },
          {
            error: 'Configuração não aplicada aos contentores antigos',
            fix: 'Opções de logging só valem para contentores criados depois de reiniciar o daemon Docker.',
          },
        ],
        extraChecks: [
          'docker info mostra Live Restore Enabled: true e o driver de logs configurado.',
        ],
      },
      Testar: {
        prerequisites: [
          'Daemon Docker reiniciado com daemon.json válido.',
          'Trivy pronto a fazer scan.',
        ],
        beginnerTip:
          'Criar uma rede com --internal corta o acesso à Internet mas mantém a comunicação entre contentores dessa rede — excelente prática para bases de dados e serviços privados.',
        commonErrors: [
          {
            error: 'First Trivy scan demora 1–2 minutos',
            fix: 'Normal na primeira vez porque está a descarregar a base atualizada de vulnerabilidades.',
          },
          {
            error: 'network already exists',
            fix: 'Remova a rede antiga de teste com docker network rm <nome> ou escolha outro nome.',
          },
        ],
        extraChecks: [
          'O Trivy exibe a tabela de CVEs e o ping/curl externo falha dentro da rede --internal.',
        ],
      },
    },
  },

  kubernetes: {
    estimatedTime: '25–35 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Instalar kubectl, kind e Helm, criar um cluster Kubernetes multi-nó local com rede Calico e testar políticas de segurança (Pod Security Standards e RBAC).',
    cleanupCommand: 'kind delete cluster --name lab-k8s',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker instalado e a correr (o kind cria nós Kubernetes dentro de contentores Docker).',
          'Pelo menos 6 GB de RAM livre para correr control-plane + workers.',
        ],
        beginnerTip:
          'O kind (Kubernetes IN Docker) é ótimo para testes rápidos descartáveis. Se quiser um cluster persistente em Linux com add-ons integrados, espreite também o separador "MicroK8s (Linux)" aqui ao lado!',
        commonErrors: [
          {
            error: 'kind: command not found ou kubectl: command not found',
            fix: 'Confirme se os binários foram movidos para /usr/local/bin e têm permissão de execução (chmod +x).',
          },
          {
            error: 'Erro de arquitetura (amd64 vs arm64)',
            fix: 'Em Macs Apple Silicon ou VMs ARM, descarregue a variante arm64 dos binários oficiais.',
          },
        ],
        extraChecks: [
          'kubectl version --client, kind version e helm version respondem sem erros.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Docker Engine ativo e binários instalados na etapa 01.',
          'Ficheiro kind-config.yaml com disableDefaultCNI: true guardado localmente.',
        ],
        beginnerTip:
          'É totalmente normal os nós aparecerem como NotReady logo após kind create cluster quando disableDefaultCNI: true. Só passam a Ready segundos depois de instalar o Calico!',
        commonErrors: [
          {
            error: 'Nós ficam presos em NotReady',
            fix: 'Verifique os pods de rede com kubectl get pods -n kube-system e confirme que aplicou o manifesto Calico.',
          },
          {
            error: 'too many open files (inotify)',
            fix: 'Em Linux aumente os limites: sudo sysctl fs.inotify.max_user_watches=524288 fs.inotify.max_user_instances=512.',
          },
        ],
        extraChecks: [
          'kubectl get nodes mostra todos os nós em estado Ready.',
        ],
      },
      Testar: {
        prerequisites: [
          'Cluster multi-nó Ready com Calico em execução.',
        ],
        beginnerTip:
          'Aplicar pod-security.kubernetes.io/enforce=restricted num namespace protege automaticamente contra contentores privilegiados a correr como root.',
        commonErrors: [
          {
            error: 'Pod de teste privilegiado é bloqueado (Warning/Forbidden)',
            fix: 'Isso é o resultado esperado! Prova que o Pod Security Standard restricted está ativo e a proteger o cluster.',
          },
          {
            error: 'Contexto kubectl errado',
            fix: 'Confirme com kubectl config current-context (deve começar por kind-).',
          },
        ],
        extraChecks: [
          'A criação de um pod inseguro falha com mensagem violates PodSecurity e kubectl auth can-i confirma RBAC.',
        ],
      },
    },
  },

  'devops-cicd': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Instalar Terraform, pre-commit e Gitleaks, criar um projeto local reproduzível sem custos cloud, aplicar alterações e detetar drift automático.',
    cleanupCommand: 'terraform destroy -auto-approve 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Git instalado e repositório de testes inicializado (git init).',
          'Python 3 / pip (para pre-commit) ou gestor de pacotes (apt/brew).',
        ],
        beginnerTip:
          'O Gitleaks impede que envie acidentalmente passwords ou chaves API para o Git — um hábito essencial mesmo em projetos pessoais.',
        commonErrors: [
          {
            error: 'terraform: command not found',
            fix: 'Confirme se a pasta do binário Terraform está no PATH ou abra um novo terminal após a instalação.',
          },
          {
            error: 'pre-commit falha sem repositório Git',
            fix: 'Execute git init na pasta do projeto antes de correr pre-commit install.',
          },
        ],
        extraChecks: [
          'terraform version, pre-commit --version e gitleaks version funcionam.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Terraform instalado na etapa 01.',
          'Pasta vazia criada para o projeto de teste.',
        ],
        beginnerTip:
          'Corra sempre terraform init uma vez por projeto (descarrega o provider) e terraform fmt para formatar o código de forma limpa automaticamente.',
        commonErrors: [
          {
            error: 'Required plugins are not installed',
            fix: 'Execute terraform init antes de plan ou apply.',
          },
          {
            error: 'Unexpected block / erro de sintaxe HCL',
            fix: 'Corra terraform validate para ver a linha e a coluna exata que precisa de correção.',
          },
        ],
        extraChecks: [
          'terraform validate devolve "Success! The configuration is valid.".',
        ],
      },
      Testar: {
        prerequisites: [
          'Projeto validado com terraform init e terraform validate.',
        ],
        beginnerTip:
          'A flag -detailed-exitcode é a favorita em pipelines CI/CD: devolve 0 se não há alterações, 1 se houve erro e 2 se detetou alterações/drift!',
        commonErrors: [
          {
            error: 'Exit code 2 parece um erro no terminal',
            fix: 'Não é erro! Com -detailed-exitcode, o código 2 significa exatamente que o Terraform detetou alterações por aplicar.',
          },
          {
            error: 'Ficheiro .tfstate aparece no git status',
            fix: 'Adicione *.tfstate e .terraform/ ao ficheiro .gitignore para nunca enviar estado para o Git.',
          },
        ],
        extraChecks: [
          'terraform apply cria o recurso local e uma alteração manual faz o plan detetar exit code 2.',
        ],
      },
    },
  },

  'desenvolvimento-software': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Configurar um projeto Python moderno e tipado com uv, FastAPI, Ruff, Mypy e Pytest (com Redis e JDK 21 prontos), correndo todo o pipeline de qualidade local.',
    cleanupCommand: 'deactivate 2>/dev/null || true; sudo systemctl stop redis-server 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Linux, macOS ou WSL2 com curl e acesso à Internet.',
          'Pelo menos 2 GB de disco livre.',
        ],
        beginnerTip:
          'O uv substitui pip, virtualenv e pip-tools com velocidade muito superior — cria o ambiente e instala pacotes em menos de 2 segundos.',
        commonErrors: [
          {
            error: 'uv: command not found após instalar',
            fix: 'Feche e reabra o terminal ou execute source $HOME/.local/bin/env.',
          },
          {
            error: 'redis-cli ping falha',
            fix: 'Arranque o serviço com sudo systemctl enable --now redis-server (ou corra Redis via Docker).',
          },
        ],
        extraChecks: [
          'uv --version, java -version e redis-cli ping (PONG) respondem corretamente.',
        ],
      },
      Configurar: {
        prerequisites: [
          'uv instalado na etapa 01.',
          'Pasta de projeto nova criada.',
        ],
        beginnerTip:
          'Centralizar tudo no ficheiro pyproject.toml evita ter 5 ficheiros de configuração espalhados (requirements.txt, setup.cfg, mypy.ini, .flake8).',
        commonErrors: [
          {
            error: 'No module named fastapi',
            fix: 'Use uv run pytest / uv run ruff para garantir que o comando corre dentro do ambiente virtual gerido pelo uv.',
          },
          {
            error: 'TOML parse error',
            fix: 'Confirme aspas duplas em strings e nomes de secções entre colchetes ([project], [tool.ruff]).',
          },
        ],
        extraChecks: [
          'Ficheiros pyproject.toml e uv.lock gerados na raiz do projeto.',
        ],
      },
      Testar: {
        prerequisites: [
          'Dependências sincronizadas (uv sync) e código de exemplo criado.',
        ],
        beginnerTip:
          'Execute sempre nesta ordem: lint (ruff) → tipos (mypy) → testes (pytest). Apanha erros de estilo e bugs subtis antes mesmo de correr a aplicação.',
        commonErrors: [
          {
            error: 'Mypy acusa Missing type annotation',
            fix: 'Adicione tipos nos parâmetros e no retorno das funções (ex.: def soma(a: int, b: int) -> int:).',
          },
          {
            error: 'Pytest encontra 0 testes',
            fix: 'Garanta que os ficheiros se chamam test_*.py e as funções começam por def test_.',
          },
        ],
        extraChecks: [
          'Ruff sem erros, Mypy "Success: no issues found" e Pytest todos a verde (passed).',
        ],
      },
    },
  },

  'backup-protecao-dados': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Criar um repositório de backup encriptado e deduplicado com Restic, executar cópias com retenção GFS, verificar integridade real e restaurar ficheiros.',
    cleanupCommand: 'rm -rf /tmp/restic-lab-repo /tmp/restic-restore',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'VM ou máquina Linux (Ubuntu/Debian) com privilégios sudo.',
          '2 GB de espaço em disco livre para ficheiros de teste.',
        ],
        beginnerTip:
          'Um backup só conta como válido depois de testado o restauro! Este guia leva-o até ao restauro completo com verificação de checksums.',
        commonErrors: [
          {
            error: 'restic: command not found',
            fix: 'Instale com sudo apt-get update && sudo apt-get install -y restic.',
          },
          {
            error: 'mkfs.xfs não encontrado',
            fix: 'Instale o pacote xfsprogs com sudo apt-get install -y xfsprogs.',
          },
        ],
        extraChecks: [
          'restic version e mkfs.xfs -V respondem no terminal.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Restic e xfsprogs instalados na etapa 01.',
          'Pasta de destino escolhida exclusivamente para testes.',
        ],
        beginnerTip:
          'Nunca perca a variável RESTIC_PASSWORD: o Restic encripta todos os dados localmente e sem a password ninguém (nem o suporte) consegue restaurar!',
        commonErrors: [
          {
            error: 'repository already initialized',
            fix: 'Já inicializou esta pasta antes. Use uma pasta nova ou avance diretamente para o backup.',
          },
          {
            error: 'Fatal: wrong password or no key found',
            fix: 'Confirme que RESTIC_PASSWORD está exatamente igual à usada no comando restic init.',
          },
        ],
        extraChecks: [
          'restic snapshots lista o repositório sem pedir erros de chave.',
        ],
      },
      Testar: {
        prerequisites: [
          'Repositório Restic inicializado e RESTIC_PASSWORD exportada no terminal.',
          'Pasta de dados de teste criada com alguns ficheiros.',
        ],
        beginnerTip:
          'Execute sempre restic check após backups críticos: verifica a estrutura interna do repositório e deteta ficheiros corrompidos silenciosamente.',
        commonErrors: [
          {
            error: 'restic restore não copia para a pasta esperada',
            fix: 'Use sempre --target /pasta/de/restauro e confirme que não está a sobrescrever os ficheiros originais.',
          },
          {
            error: 'Esqueceu-se da flag --prune no forget',
            fix: 'restic forget apenas apaga o snapshot; para libertar espaço em disco real acrescente --prune.',
          },
        ],
        extraChecks: [
          'restic check devolve "no errors were found" e os ficheiros restaurados têm o mesmo conteúdo (sha256sum).',
        ],
      },
    },
  },
};
