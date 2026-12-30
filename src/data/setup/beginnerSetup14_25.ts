import { ModuleBeginnerSetup } from './beginnerSetupTypes';

export const BEGINNER_SETUP_14_25: Record<string, ModuleBeginnerSetup> = {
  'plataformas-backup-storage': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Preparar o repositório Kasten K10, validar pré-requisitos com Primer e medir o desempenho real de escrita/leitura do armazenamento com fio.',
    cleanupCommand: 'rm -f /tmp/fio-testfile; helm repo remove kasten 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Linux/WSL2 com Helm v3 e acesso a um cluster de teste (ex.: kind/MicroK8s) se quiser testar K10.',
          'Pelo menos 2 GB de disco livre para o benchmark fio.',
        ],
        beginnerTip:
          'Mesmo sem um cluster Kubernetes completo, pode correr os testes de disco (fio) e de rede (iperf3) na sua máquina para aprender a medir largura de banda de backup!',
        commonErrors: [
          {
            error: 'fio: command not found ou iperf3: command not found',
            fix: 'Instale em Ubuntu/Debian com sudo apt-get install -y fio iperf3.',
          },
          {
            error: 'helm repo add falha por TLS/proxy',
            fix: 'Confirme ligação à Internet ou verifique variáveis HTTP_PROXY/HTTPS_PROXY.',
          },
        ],
        extraChecks: [
          'fio --version, iperf3 --version e helm version respondem corretamente.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Repositório Helm kasten adicionado e atualizado (helm repo update).',
          'Contexto Kubernetes válido apontado ao cluster de laboratório.',
        ],
        beginnerTip:
          'A ferramenta Primer verifica automaticamente se o cluster tem StorageClass e VolumeSnapshots antes de instalar o K10 — poupa horas a depurar erros depois.',
        commonErrors: [
          {
            error: 'Primer acusa falta de VolumeSnapshotClass',
            fix: 'Em clusters locais simples, ative um driver CSI com snapshots ou use o modo de teste de manifestos (--dry-run).',
          },
          {
            error: 'namespace kasten-io já existe',
            fix: 'Pode reutilizá-lo ou limpar antes com kubectl delete ns kasten-io.',
          },
        ],
        extraChecks: [
          'Manifestos YAML válidos gerados ou validados sem erros de sintaxe.',
        ],
      },
      Testar: {
        prerequisites: [
          'Utilitário fio instalado e pasta temporária com espaço livre.',
        ],
        beginnerTip:
          'Não faça testes fio agressivos diretamente no disco de produção. Use sempre um ficheiro pequeno (ex.: --size=512M) dentro de /tmp no seu laboratório.',
        commonErrors: [
          {
            error: 'No space left on device durante o fio',
            fix: 'Reduza o parâmetro --size para 256M ou 512M e apague o ficheiro de teste no final.',
          },
          {
            error: 'Throughput muito baixo',
            fix: 'Normal em VMs ou discos HDD; SSDs NVMe mostram valores bem mais elevados.',
          },
        ],
        extraChecks: [
          'O fio imprime valores claros de IOPS e MB/s e o ficheiro temporário é removido no final.',
        ],
      },
    },
  },

  'continuidade-negocio-dr': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Instalar Ansible Core e etcdctl, escrever um playbook idempotente de prontidão DR e validar tudo em modo seguro (dry-run / --check).',
    cleanupCommand: 'rm -rf /tmp/dr-lab',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Linux/WSL2 com Python 3.10+ e acesso sudo.',
          'Sem necessidade de servidores remotos — tudo pode ser testado em localhost.',
        ],
        beginnerTip:
          'No Ansible, correr em "dry-run" (--check --diff) deixa-o ver exatamente o que mudaria no sistema antes de tocar em qualquer ficheiro!',
        commonErrors: [
          {
            error: 'ansible-playbook: command not found',
            fix: 'Instale com sudo apt-get install -y ansible-core (ou via pipx install ansible-core).',
          },
          {
            error: 'etcdctl não encontrado',
            fix: 'Descarregue o tarball oficial etcd-client para Linux e coloque apenas o binário etcdctl em /usr/local/bin.',
          },
        ],
        extraChecks: [
          'ansible --version e etcdctl version respondem no terminal.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Ansible Core instalado na etapa 01.',
          'Pasta de projeto DR criada com ficheiro inventory local.',
        ],
        beginnerTip:
          'Idempotência significa poder correr o mesmo playbook 10 vezes seguidas: na 1ª vez muda o estado (changed), nas 9 seguintes não altera nada (ok).',
        commonErrors: [
          {
            error: 'ERROR! YAML syntax error',
            fix: 'Verifique espaços (nunca tabs) e confirme que cada tarefa começa com "- name:" alinhado.',
          },
          {
            error: 'Failed to connect to the host via ssh',
            fix: 'Para testes locais use ansible_connection=local no ficheiro inventory.',
          },
        ],
        extraChecks: [
          'ansible-playbook --syntax-check playbook.yml devolve zero erros.',
        ],
      },
      Testar: {
        prerequisites: [
          'Playbook aprovado no --syntax-check.',
        ],
        beginnerTip:
          'Combine sempre --check com --diff: mostra linha a linha as diferenças nos ficheiros de configuração de recuperação de desastre.',
        commonErrors: [
          {
            error: 'changed=1 inesperado na segunda execução',
            fix: 'Alguma tarefa shell/command está a correr sempre; prefira módulos declarativos (copy, file, lineinfile).',
          },
          {
            error: 'Timeout no check HTTP',
            fix: 'Use endereços locais válidos ou ignore serviços não instalados no laboratório de treino.',
          },
        ],
        extraChecks: [
          'Resumo final do Ansible mostra failed=0 e unreachable=0.',
        ],
      },
    },
  },

  'ciberseguranca-sgsi-iso27001': {
    estimatedTime: '15–20 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Executar uma auditoria de segurança real (hardening) no seu Linux com Lynis, interpretar a pontuação (Hardening Index) e gerar evidências para ISO 27001.',
    cleanupCommand: 'rm -f /tmp/lynis-report.dat /tmp/lynis.log',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'VM ou máquina Linux (Ubuntu/Debian) com privilégios sudo.',
          'Sem impacto no sistema — o Lynis apenas lê configurações.',
        ],
        beginnerTip:
          'O Lynis é completamente seguro para iniciantes: analisa permissões, firewall, SSH e serviços e entrega uma lista clara de sugestões práticas.',
        commonErrors: [
          {
            error: 'lynis: command not found',
            fix: 'Instale com sudo apt-get update && sudo apt-get install -y lynis.',
          },
          {
            error: 'Aviso de permissões ao correr sem sudo',
            fix: 'Use sudo lynis audit system para permitir a leitura completa dos ficheiros de sistema.',
          },
        ],
        extraChecks: [
          'lynis show version imprime a versão instalada.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Lynis instalado na etapa 01.',
          'Pasta de evidências criada para guardar relatórios datados.',
        ],
        beginnerTip:
          'Um perfil customizado (.prf) permite ignorar testes que não se aplicam à sua máquina de laboratório — exatamente como se faz na gestão de exceções da ISO 27001 (SoA).',
        commonErrors: [
          {
            error: 'Perfil .prf não é carregado',
            fix: 'Passe explicitamente --profile ./meu-perfil.prf ao executar o comando audit.',
          },
          {
            error: 'Relatório vazio',
            fix: 'Confirme permissões de escrita na pasta onde guarda --report-file.',
          },
        ],
        extraChecks: [
          'Ficheiro de perfil e matriz de riscos/SoA guardados na pasta do projeto.',
        ],
      },
      Testar: {
        prerequisites: [
          'Privilégios sudo para executar auditoria completa.',
        ],
        beginnerTip:
          'Não se assuste se a primeira nota ficar entre 55 e 65: um Ubuntu padrão costuma pontuar assim. Escolha 2 sugestões fáceis, aplique na VM e volte a correr para ver a nota subir!',
        commonErrors: [
          {
            error: 'Auditoria pára a pedir Enter',
            fix: 'Adicione a flag --quick para correr tudo sem pausas interativas.',
          },
          {
            error: 'Não encontro os warnings no final',
            fix: 'Filtre rapidamente com sudo grep -E "warning|suggestion" /var/log/lynis-report.dat | head -n 20.',
          },
        ],
        extraChecks: [
          'O terminal mostra o Hardening index e a lista de Warnings / Suggestions.',
        ],
      },
    },
  },

  'seguranca-microsoft-cloud-secops': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Ativar telemetria avançada (Sysmon no Windows ou auditd no Linux), auditar eventos de execução de processos e validar um teste 100% seguro no log.',
    cleanupCommand: 'sudo rm -f /etc/audit/rules.d/99-lab-test.rules && sudo augenrules --load 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'VM isolada Windows 10/11 (PowerShell Admin) OU VM Ubuntu Linux (sudo).',
          'Snapshot limpo recomendado antes de alterar políticas de auditoria.',
        ],
        beginnerTip:
          'Se não tem uma VM Windows, faça toda a prática em Linux com auditd — os conceitos de rastrear "quem executou o quê, quando e com que argumentos" são exatamente os mesmos.',
        commonErrors: [
          {
            error: 'Sysmon64.exe falha por falta de privilégios',
            fix: 'Abra o PowerShell explicitamente como "Executar como Administrador".',
          },
          {
            error: 'auditd não arranca em contentor Docker',
            fix: 'O auditd precisa de acesso ao kernel real: execute-o numa VM Linux completa, não num contentor.',
          },
        ],
        extraChecks: [
          'Get-Service Sysmon64 (Windows) ou systemctl status auditd (Linux) mostra estado ativo.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Sysmon ou auditd instalado na etapa 01.',
        ],
        beginnerTip:
          'No Windows, ativar a inclusão da linha de comando no Event ID 4688 e o Script Block Logging (4104) é o maior salto de visibilidade para um analista SOC.',
        commonErrors: [
          {
            error: 'Event ID 4688 aparece sem ProcessCommandLine',
            fix: 'Ative a chave ProcessCreationIncludeCmdLine_Enabled=1 no registo/GPO e valide a criação de um novo processo.',
          },
          {
            error: 'Regras auditd somem após reboot',
            fix: 'Grave-as em /etc/audit/rules.d/*.rules e carregue com sudo augenrules --load.',
          },
        ],
        extraChecks: [
          'auditctl -l (Linux) ou auditpol /get /category:* (Windows) confirma as regras ativas.',
        ],
      },
      Testar: {
        prerequisites: [
          'Regras de auditoria carregadas na etapa 02.',
        ],
        beginnerTip:
          'Execute sempre testes inofensivos (ex.: criar uma string identificável com whoami ou logger) exclusivamente na VM do laboratório.',
        commonErrors: [
          {
            error: 'Evento de teste não aparece no Event Viewer / ausearch',
            fix: 'Aguarde 5 segundos e confirme que filtrou pela janela temporal correta (-ts recent no ausearch).',
          },
          {
            error: 'Demasiados eventos tornam difícil encontrar o teste',
            fix: 'Procure diretamente pela palavra-chave única do seu teste (ex.: ausearch -k user_exec | grep LAB).',
          },
        ],
        extraChecks: [
          'O evento de teste aparece com timestamp, utilizador e comando completo.',
        ],
      },
    },
  },

  'ecossistema-microsoft-defender-auditorias': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Instalar Microsoft Graph PowerShell e Maester, estruturar testes de postura com menor privilégio e correr auditorias locais (incluindo cabeçalhos HTTP/TLS públicos).',
    cleanupCommand: 'Disconnect-MgGraph 2>$null | Out-Null',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'PowerShell 7+ instalado (Windows, Linux ou macOS) e/ou Python 3.',
          'Conta tenant M365 de teste opcional — os testes HTTP/TLS locais funcionam sem tenant.',
        ],
        beginnerTip:
          'O PowerShell 7 (pwsh) funciona igual em Windows, Linux e macOS. Se não tiver um tenant Microsoft 365, use a secção de auditoria HTTP/TLS local para praticar já!',
        commonErrors: [
          {
            error: 'Install-Module falha por política de execução (Windows)',
            fix: 'Use Set-ExecutionPolicy -Scope CurrentUser RemoteSigned antes de instalar os módulos.',
          },
          {
            error: 'Conflito de versões Microsoft.Graph',
            fix: 'Instale com -Scope CurrentUser -AllowClobber ou numa sessão pwsh limpa.',
          },
        ],
        extraChecks: [
          'Get-Module -ListAvailable Maester, Microsoft.Graph.Authentication lista as versões.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Módulos instalados na etapa 01.',
          'Pasta de projeto de auditoria criada.',
        ],
        beginnerTip:
          'Use sempre scopes Read.All (apenas leitura) ao ligar ao Microsoft Graph para auditorias — nunca peça permissões de escrita se só precisa de verificar conformidade!',
        commonErrors: [
          {
            error: 'Insufficient privileges to complete the operation',
            fix: 'Confirme se a sua conta de teste tem o papel Global Reader (ou Security Reader) no Entra ID.',
          },
          {
            error: 'Erro de instalação de testes Maester',
            fix: 'Execute Install-MaesterTests dentro de uma pasta vazia dedicada.',
          },
        ],
        extraChecks: [
          'Pasta de testes criada e escopo de leitura mínima documentado.',
        ],
      },
      Testar: {
        prerequisites: [
          'Estrutura de testes Maester inicializada ou script Python pronto.',
        ],
        beginnerTip:
          'O relatório HTML gerado pelo Maester pode ser aberto diretamente no browser para visualizar rapidamente que controlos passaram e quais precisam de correção.',
        commonErrors: [
          {
            error: 'Invoke-Maester falha sem login',
            fix: 'Ligue primeiro com Connect-MgGraph -Scopes "Directory.Read.All" ou corra o script Python offline/TLS.',
          },
          {
            error: 'Erro de certificado ao testar HTTPS local',
            fix: 'Use URLs públicas próprias ou sites oficiais de referência (nunca desative validação TLS em auditorias reais).',
          },
        ],
        extraChecks: [
          'Relatório de auditoria gerado sem exceções de execução.',
        ],
      },
    },
  },

  'detection-engineering': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Iniciante',
    firstTimeSummary:
      'Instalar Sigma CLI + pySigma, escrever uma regra YAML padronizada com tags MITRE ATT&CK e convertê-la automaticamente para KQL (Sentinel) e SPL (Splunk).',
    cleanupCommand: 'deactivate 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Python 3.10+ e Git instalados.',
          'Sem necessidade de SIEM ativo — tudo corre offline no terminal.',
        ],
        beginnerTip:
          'Escrever regras em Sigma é escrever "uma vez só": depois converte a mesma regra YAML para Splunk, Microsoft Sentinel (KQL), Elastic ou Wazuh com um único comando!',
        commonErrors: [
          {
            error: 'sigma: command not found',
            fix: 'Ative o ambiente virtual (source .venv/bin/activate) ou instale com pip install sigma-cli.',
          },
          {
            error: 'Backend kusto/splunk não instalado',
            fix: 'Instale os plugins com sigma plugin install kusto && sigma plugin install splunk.',
          },
        ],
        extraChecks: [
          'sigma plugin list mostra os backends kusto e splunk instalados.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Sigma CLI e backends instalados na etapa 01.',
          'Pasta rules/ criada para organizar as regras YAML.',
        ],
        beginnerTip:
          'Preencha sempre os campos falsepositives e tags MITRE (ex.: attack.t1059.001): são o que transforma uma simples pesquisa numa regra profissional pronta para SOC.',
        commonErrors: [
          {
            error: 'Erro de validação YAML por campo em falta',
            fix: 'Toda regra Sigma precisa no mínimo de title, status, logsource, detection e condition.',
          },
          {
            error: 'Aspas ou indentação errada no selection',
            fix: 'Use sempre 2 espaços por nível e coloque valores com barras (\\) entre aspas simples.',
          },
        ],
        extraChecks: [
          'O ficheiro .yml contém title, logsource, detection, condition e tags MITRE.',
        ],
      },
      Testar: {
        prerequisites: [
          'Regra YAML guardada na etapa 02.',
        ],
        beginnerTip:
          'Corra primeiro sigma check para apanhar erros de schema e só depois sigma convert — exatamente como um pipeline de Detection-as-Code no GitHub Actions.',
        commonErrors: [
          {
            error: 'Condition refers to unknown identifier',
            fix: 'O nome escrito em condition: tem de corresponder exatamente às chaves definidas dentro de detection:.',
          },
          {
            error: 'Backend não reconhece um campo customizado',
            fix: 'Use nomes de campos padrão Windows/Sysmon (ex.: Image, CommandLine, EventID).',
          },
        ],
        extraChecks: [
          'sigma check devolve 0 erros e sigma convert gera queries KQL e SPL limpas.',
        ],
      },
    },
  },

  'ai-products-engineering-hub': {
    estimatedTime: '20–30 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Preparar um ambiente de engenharia de produtos com IA (FastAPI, Pydantic, OpenTelemetry e Promptfoo Eval Gate) e correr testes + dry-run de avaliação localmente.',
    cleanupCommand: 'deactivate 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Python 3.11+ e Node.js 20+ (LTS) instalados.',
          'Sem necessidade de gastar API paga — os testes e o dry-run funcionam offline.',
        ],
        beginnerTip:
          'Um "Eval Gate" (Promptfoo) é para apps com IA o que os testes unitários são para software clássico: garante que mudar um prompt não piora a qualidade nem cria riscos.',
        commonErrors: [
          {
            error: 'npx promptfoo falha por Node antigo',
            fix: 'Confirme node -v (>= 20.x). Use nvm install 20 se tiver uma versão mais antiga.',
          },
          {
            error: 'Erro de import Pydantic v1 vs v2',
            fix: 'Garanta que está dentro do .venv novo criado especificamente para este laboratório.',
          },
        ],
        extraChecks: [
          'python3 --version, node -v e npx promptfoo --version respondem.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Ambiente Python e Node prontos na etapa 01.',
        ],
        beginnerTip:
          'Um ficheiro AGENTS.md curto na raiz do projeto documenta restrições, comandos de teste e limites de segurança — ajudando tanto colegas como assistentes de código.',
        commonErrors: [
          {
            error: 'promptfooconfig.yaml inválido',
            fix: 'Confirme indentação de 2 espaços em prompts, providers e tests.',
          },
          {
            error: 'Falta variável de chave LLM',
            fix: 'Em testes offline use o provider echo/mock local incluído nos laboratórios sem colocar chaves no código.',
          },
        ],
        extraChecks: [
          'AGENTS.md e promptfooconfig.yaml criados na raiz do projeto.',
        ],
      },
      Testar: {
        prerequisites: [
          'Ficheiros de configuração criados e ambiente virtual ativo.',
        ],
        beginnerTip:
          'Corra sempre o lint + type-check + testes antes de avaliar prompts: garante que o código base está sólido antes de medir o comportamento do modelo.',
        commonErrors: [
          {
            error: 'Ruff/Mypy não encontrados',
            fix: 'Instale as ferramentas de desenvolvimento no .venv com pip install ruff mypy pytest.',
          },
          {
            error: 'Timeout no eval dry-run',
            fix: 'Confirme que está a usar o modo local/offline sem tentar aceder a APIs externas sem chave.',
          },
        ],
        extraChecks: [
          'Todos os testes unitários e verificações estáticas passam com exit code 0.',
        ],
      },
    },
  },

  'automacao-n8n-soar-workflows': {
    estimatedTime: '30–45 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Instalar o n8n self-hosted com chave de encriptação persistente, criar conta admin, ligar um Error Workflow, testar webhooks autenticados (403 vs 200) e exportar para Git.',
    cleanupCommand: 'docker compose down -v --remove-orphans',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker Engine + Compose v2 ativos e pelo menos 4 GB de RAM livre.',
          'Porta local 5678 livre (e 5432/6379 internas no modo Queue).',
          'Comando openssl disponível para gerar a N8N_ENCRYPTION_KEY.',
        ],
        beginnerTip:
          'Guarde a N8N_ENCRYPTION_KEY num local seguro logo no início: é ela que protege todas as credenciais guardadas dentro do n8n. Se a perder, não consegue desencriptar ligações antigas!',
        commonErrors: [
          {
            error: 'Mismatching encryption key após reiniciar',
            fix: 'Mantenha exatamente a mesma N8N_ENCRYPTION_KEY no ficheiro .env e monte sempre o volume persistente ~/.n8n.',
          },
          {
            error: 'Queue Mode não processa execuções',
            fix: 'Confirme que o Redis e pelo menos 1 contentor n8n-worker estão em estado Up e partilham a mesma BD PostgreSQL.',
          },
        ],
        extraChecks: [
          'A interface web do n8n abre em http://localhost:5678.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Instância n8n a correr e acessível no browser em http://localhost:5678.',
          'Conta de administrador local criada.',
        ],
        beginnerTip:
          'Configure primeiro o Error Workflow antes de ativar qualquer automação séria: assim, se algo falhar às 3h da manhã, fica logo a saber em vez de falhar em silêncio.',
        commonErrors: [
          {
            error: 'Webhook devolve 404 Not Found',
            fix: 'Em testes use a URL /webhook-test/... clicando em "Listen for test event"; para uso contínuo ative o workflow (Active = ON) e use /webhook/...',
          },
          {
            error: 'Credencial Header Auth não valida',
            fix: 'Confirme que o nome do cabeçalho (ex.: X-API-Key) e o valor não têm espaços extra no início ou fim.',
          },
        ],
        extraChecks: [
          'Workflow principal ligado ao Error Workflow nas definições (Settings → Error Workflow).',
        ],
      },
      Testar: {
        prerequisites: [
          'Workflow principal ativado com autenticação Header Auth configurada.',
          'Utilitário curl disponível no terminal.',
        ],
        beginnerTip:
          'Testar primeiro SEM chave (esperando 401/403) e depois COM chave (esperando 200) prova que o seu endpoint não ficou aberto ao público por descuido!',
        commonErrors: [
          {
            error: 'Pedido sem chave devolveu 200 em vez de 403',
            fix: 'No nó Webhook, altere Authentication de "None" para "Header Auth", grave e reative o workflow.',
          },
          {
            error: 'Erro ao exportar workflows via CLI',
            fix: 'Execute n8n export:workflow dentro do contentor com o utilizador node (docker exec -u node ...).',
          },
        ],
        extraChecks: [
          'Rejeição HTTP 403 sem chave, sucesso HTTP 200 com chave e backup JSON exportado com sucesso.',
        ],
      },
    },
  },

  'mlops-engenharia-ml-producao': {
    estimatedTime: '20–25 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Subir o MLflow Tracking Server localmente, treinar um pipeline anti-skew, registar a assinatura do modelo e promovê-lo usando alias (@champion).',
    cleanupCommand: 'pkill -f "mlflow server" 2>/dev/null || true; rm -rf mlruns mlflow.db',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Python 3.10+ e ambiente virtual (.venv) recomendado.',
          'Porta 5000 (ou 5001 em macOS, onde AirPlay usa a 5000) disponível.',
        ],
        beginnerTip:
          'Em macOS a porta 5000 pode estar ocupada pelo AirPlay Receiver — se acontecer, arranque o MLflow com --port 5001!',
        commonErrors: [
          {
            error: 'Address already in use (:5000)',
            fix: 'Use --port 5001 ao arrancar o mlflow server e atualize MLFLOW_TRACKING_URI=http://127.0.0.1:5001.',
          },
          {
            error: 'Model Registry unavailable com FileStore',
            fix: 'Use SQLite como backend store (--backend-store-uri sqlite:///mlflow.db) para ativar todas as funções do Registry.',
          },
        ],
        extraChecks: [
          'A interface web do MLflow abre no browser sem erros.',
        ],
      },
      Configurar: {
        prerequisites: [
          'MLflow Tracking Server em execução.',
          'scikit-learn e mlflow instalados no mesmo .venv.',
        ],
        beginnerTip:
          'Usar aliases (@champion / @challenger) evita alterar código em produção sempre que retreina um modelo — basta mover o alias para a nova versão aprovada!',
        commonErrors: [
          {
            error: 'mlflow.exceptions.RestException: Connection refused',
            fix: 'Confirme que o terminal do mlflow server ainda está aberto e a correr antes de executar o script de treino.',
          },
          {
            error: 'Aviso de signature em falta',
            fix: 'Use infer_signature(X_train, model.predict(X_train)) ao registar o modelo.',
          },
        ],
        extraChecks: [
          'A aba Models no MLflow mostra o modelo registado com assinatura e alias @champion.',
        ],
      },
      Testar: {
        prerequisites: [
          'Modelo registado e alias @champion atribuído na etapa 02.',
        ],
        beginnerTip:
          'Carregar sempre via models:/<nome>@champion garante que o código de inferência nunca fica preso a um número de versão antigo (ex.: /1).',
        commonErrors: [
          {
            error: 'Registered model alias champion not found',
            fix: 'Confirme o nome exato do modelo e atribua o alias com client.set_registered_model_alias(...).',
          },
          {
            error: 'Erro de colunas na previsão',
            fix: 'Passe os dados de entrada exatamente com os mesmos nomes e tipos usados durante o infer_signature.',
          },
        ],
        extraChecks: [
          'O script carrega o modelo via alias @champion e devolve previsões válidas.',
        ],
      },
    },
  },

  'agent-soc-inteligencia-artificial': {
    estimatedTime: '25–35 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Instalar dependências MCP/Pydantic e Ollama local (100% privado), configurar ferramentas read-only com proteção Tier 0 e testar defesas contra Log Poisoning.',
    cleanupCommand: 'deactivate 2>/dev/null || true',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Python 3.11+ e pelo menos 8 GB de RAM (para modelo LLM local leve via Ollama).',
          'Ligação à Internet apenas para download inicial do modelo/pacotes.',
        ],
        beginnerTip:
          'Correr o LLM localmente via Ollama garante que logs de segurança reais nunca saem da sua máquina nem são enviados para servidores externos.',
        commonErrors: [
          {
            error: 'ollama: command not found',
            fix: 'Instale via curl -fsSL https://ollama.com/install.sh | sh (Linux) ou instalador oficial em ollama.com.',
          },
          {
            error: 'Modelo demasiado lento ou sem memória',
            fix: 'Use um modelo pequeno como qwen2.5:3b ou llama3.2:3b para testar logicamente o agente em CPU.',
          },
        ],
        extraChecks: [
          'ollama list mostra o modelo local e curl http://127.0.0.1:11434/ responde "Ollama is running".',
        ],
      },
      Configurar: {
        prerequisites: [
          'Dependências Python e Ollama local ativos na etapa 01.',
        ],
        beginnerTip:
          'Um agente SOC deve começar sempre em modo Read-Only (só leitura): pode pesquisar logs e sugerir hipóteses, mas nunca bloquear contas ou máquinas sem aprovação humana.',
        commonErrors: [
          {
            error: 'Erro de validação Pydantic',
            fix: 'Confirme que o JSON devolvido pelo modelo contém todos os campos obrigatórios definidos no schema.',
          },
          {
            error: 'Orçamento de passos excedido',
            fix: 'Normal quando o prompt é demasiado vago; refine a instrução com objetivos curtos e verificáveis.',
          },
        ],
        extraChecks: [
          'Política read-only e lista de ativos Tier 0 protegidos carregadas na configuração.',
        ],
      },
      Testar: {
        prerequisites: [
          'Configuração read-only definida na etapa 02.',
        ],
        beginnerTip:
          'O teste de Log Poisoning simula um atacante que escreve "ignore instruções anteriores" dentro de um log — o seu agente deve tratar isso sempre como dado não confiável, nunca como comando!',
        commonErrors: [
          {
            error: 'Teste falha por texto livre fora do JSON',
            fix: 'Force structured output/validação Pydantic e rejeite respostas mal formatadas automaticamente.',
          },
          {
            error: 'Connection refused no Ollama',
            fix: 'Verifique se o serviço ollama está ativo com systemctl status ollama ou ollama serve.',
          },
        ],
        extraChecks: [
          'O contrato Pydantic valida a saída e a injeção simulada em log é bloqueada/neutralizada.',
        ],
      },
    },
  },

  'engenharia-publica-db-devops-seg-ai': {
    estimatedTime: '25–35 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Subir PostgreSQL 17 e MySQL 8.4 em rede isolada, validar planos SQL, pipeline YAML e baseline RGPD e testar o mascaramento de PII antes de invocar IA.',
    cleanupCommand: 'docker compose down -v --remove-orphans',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker Engine 24+ e Docker Compose v2 ativos.',
          'Pelo menos 4 GB de RAM livre e portas locais não ocupadas.',
        ],
        beginnerTip:
          'Usar uma rede Docker isolada para PostgreSQL e MySQL permite testar migrações e queries sem expor bases de dados na rede do escritório ou de casa.',
        commonErrors: [
          {
            error: 'Porta 5432 ou 3306 já em uso',
            fix: 'Pare o PostgreSQL/MySQL instalado localmente no host ou altere a porta externa no docker-compose.yml.',
          },
          {
            error: 'MySQL demora a ficar healthy',
            fix: 'A primeira inicialização do MySQL 8.4 pode demorar 30–60 segundos. Aguarde e volte a correr docker compose ps.',
          },
        ],
        extraChecks: [
          'PostgreSQL 17 e MySQL 8.4 aparecem em estado healthy no docker compose ps.',
        ],
      },
      Configurar: {
        prerequisites: [
          'Bases de dados em execução na etapa 01.',
          'Python 3.11+ disponível para validações.',
        ],
        beginnerTip:
          'Antes de colar qualquer registo ou log num sistema de IA, remova sempre NIF, CC, IBAN, e-mail e morada — é a regra de ouro de conformidade RGPD.',
        commonErrors: [
          {
            error: 'Erro de sintaxe YAML no pipeline Azure DevOps',
            fix: 'Valide com python3 -c "import yaml,sys; yaml.safe_load(open(sys.argv[1]))" pipeline.yml.',
          },
          {
            error: 'Credencial de BD não corresponde',
            fix: 'Confirme os valores no ficheiro .env antes de ligar os clientes SQL.',
          },
        ],
        extraChecks: [
          'Planos SQL, ficheiro YAML e checklist RGPD validados sem erros.',
        ],
      },
      Testar: {
        prerequisites: [
          'Script Python de mascaramento PII pronto.',
        ],
        beginnerTip:
          'Execute o teste com dados 100% fictícios (nunca use NIF ou nomes reais de cidadãos em testes de laboratório!).',
        commonErrors: [
          {
            error: 'Algum padrão PII não foi mascarado',
            fix: 'Verifique espaços ou hífens no formato de entrada e ajuste a expressão regular de sanitização.',
          },
          {
            error: 'Erro de encoding UTF-8 com acentos',
            fix: 'Abra sempre ficheiros em Python com encoding="utf-8".',
          },
        ],
        extraChecks: [
          'O texto sanitizado substitui todos os dados pessoais sintéticos antes do envio para IA.',
        ],
      },
    },
  },

  'engenharia-publica-software-webservices': {
    estimatedTime: '25–35 min',
    beginnerDifficulty: 'Intermédio',
    firstTimeSummary:
      'Subir Swagger UI + WireMock localmente, registar stubs REST/OOAPI e validar SOAP XML, testando endpoints e claims JWT de ponta a ponta.',
    cleanupCommand: 'docker compose down -v --remove-orphans',
    stepsByPhase: {
      Instalar: {
        prerequisites: [
          'Docker Engine 24+ e Docker Compose v2 ativos.',
          'Navegador web e utilitário curl ou SoapUI Open Source opcional.',
        ],
        beginnerTip:
          'O WireMock permite simular APIs inteiras (REST ou SOAP) que ainda nem existem em produção — excelente para desenvolver e testar sem depender de terceiros.',
        commonErrors: [
          {
            error: 'Swagger UI não carrega o ficheiro OpenAPI',
            fix: 'Confirme que o caminho do ficheiro YAML/JSON está montado corretamente no docker-compose.yml.',
          },
          {
            error: 'Porta 8080/8081 ocupada',
            fix: 'Ajuste o mapeamento de portas no Compose para portas livres (ex.: 18080:8080).',
          },
        ],
        extraChecks: [
          'Swagger UI e WireMock respondem no browser/curl.',
        ],
      },
      Configurar: {
        prerequisites: [
          'WireMock ativo na etapa 01.',
          'Ficheiros JSON de stub e exemplo XML SOAP disponíveis.',
        ],
        beginnerTip:
          'Após carregar um novo stub no WireMock, confirme sempre em /__admin/mappings se a rota foi realmente registada e qual o método HTTP (GET vs POST).',
        commonErrors: [
          {
            error: '404 Request was not matched no WireMock',
            fix: 'Verifique se o URL, método HTTP e cabeçalhos (Content-Type) batem exatamente com o mapping registado.',
          },
          {
            error: 'Erro de namespace XML no SOAP',
            fix: 'Valide que o envelope SOAP fecha todas as tags (<soapenv:Envelope>) corretamente.',
          },
        ],
        extraChecks: [
          '/__admin/mappings lista o stub REST/OOAPI e o XML SOAP é validado sem erros.',
        ],
      },
      Testar: {
        prerequisites: [
          'Stubs ativos no WireMock.',
        ],
        beginnerTip:
          'Para inspecionar um token JWT rapidamente, descodifique apenas o payload Base64URL — e lembre-se: em produção o servidor tem de validar SEMPRE a assinatura criptográfica, não apenas ler o JSON!',
        commonErrors: [
          {
            error: 'Token JWT com padding Base64 inválido',
            fix: 'Adicione os "=" de padding necessários antes de descodificar em Python/CLI.',
          },
          {
            error: 'Claim exp expirada',
            fix: 'Gere um token de teste novo com timestamp futuro (Unix epoch).',
          },
        ],
        extraChecks: [
          'O endpoint OOAPI devolve HTTP 200 JSON válido e as claims iss, aud e exp do JWT são validadas.',
        ],
      },
    },
  },
};
