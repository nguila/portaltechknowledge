import { CodeLanguage } from '../types/knowledge';

export interface ArtexManualHardwareProfile {
  name: string;
  ram: string;
  cpu: string;
  disk: string;
  model: string;
  note: string;
}

export interface ArtexManualPortRow {
  port: string;
  bind: string;
  protocol: string;
  exposure: 'Apenas Loopback' | 'Interno Docker' | 'Loopback / Bridge';
  purpose: string;
}

export interface ArtexManualComponent {
  num: string;
  name: string;
  role: string;
  details: string;
}

export interface ArtexManualEnvVar {
  name: string;
  example: string;
  required: boolean;
  description: string;
}

export interface ArtexManualPhase {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  snippets: Array<{
    title: string;
    language: CodeLanguage;
    code: string;
    explanation?: string;
  }>;
  expectedOutput?: string;
  verificationPoints: string[];
}

export interface ArtexTroubleshootingItem {
  issue: string;
  cause: string;
  fix: string;
}

export const ARTEX_MANUAL_HARDWARE: ArtexManualHardwareProfile[] = [
  {
    name: 'Mínimo (CPU / Portátil)',
    ram: '8–16 GB RAM',
    cpu: '4 vCPUs',
    disk: '40 GB SSD livres',
    model: 'qwen2.5:3b (Ollama local)',
    note: 'Suficiente para testar a consola, grafos e pequenos alvos locais como OWASP Juice Shop. Inferência mais lenta em CPU.',
  },
  {
    name: 'Recomendado (Lab Dedicado)',
    ram: '16–32 GB RAM',
    cpu: '6–8 vCPUs',
    disk: '60+ GB SSD livres',
    model: 'qwen2.5:14b (Ollama + GPU)',
    note: 'Melhor qualidade de planeamento do Planner e menor taxa de erros de formato JSON. Ideal com GPU NVIDIA (>= 12 GB VRAM).',
  },
  {
    name: 'Alternativa API Externa',
    ram: '8 GB RAM',
    cpu: '4 vCPUs',
    disk: '30 GB SSD livres',
    model: 'Endpoint compatível OpenAI',
    note: 'Dispensa GPU local, mas exige atenção à privacidade: nunca envie dados sensíveis ou redes internas reais para APIs públicas.',
  },
];

export const ARTEX_MANUAL_PORTS: ArtexManualPortRow[] = [
  {
    port: '8787',
    bind: '127.0.0.1:8787',
    protocol: 'TCP / HTTP',
    exposure: 'Apenas Loopback',
    purpose: 'Consola Web ARTEX (Next.js embutido) e API REST. NUNCA publicar em 0.0.0.0.',
  },
  {
    port: '8788',
    bind: '127.0.0.1:8788',
    protocol: 'TCP / HTTP(S)',
    exposure: 'Apenas Loopback',
    purpose: 'Proxy MITM de gravação que regista pedidos/respostas como prova reproduzível.',
  },
  {
    port: '11434',
    bind: 'localhost / bridge',
    protocol: 'TCP / HTTP',
    exposure: 'Loopback / Bridge',
    purpose: 'API local do Ollama (compatível com /v1). Bloquear sempre na placa de rede externa (UFW).',
  },
  {
    port: '5432',
    bind: 'Sem -p externo',
    protocol: 'TCP',
    exposure: 'Interno Docker',
    purpose: 'PostgreSQL 16 (Asset Graph e Exploration Graph). Acessível apenas na rede interna de controlo.',
  },
];

export const ARTEX_ARCHITECTURE_PARTS: ArtexManualComponent[] = [
  {
    num: '01',
    name: 'Consola Web & Goals Agent (Go + Next.js)',
    role: 'Porta de entrada do operador e definição de fronteiras.',
    details:
      'Compilado num binário Go com a interface web Next.js embutida. O Goals Agent traduz o objetivo escrito pelo utilizador em sub-objetivos verificáveis e impõe limites rígidos de escopo (deny-gates).',
  },
  {
    num: '02',
    name: 'Planner Central (Contexto Limpo)',
    role: 'Cérebro de decisão event-driven sem context drift.',
    details:
      'Cada vez que um worker grava novos factos na base de dados, o Planner acorda com uma sessão LLM limpa, lê o estado atual dos grafos e gera a próxima intenção (intent) — evitando acumular alucinações.',
  },
  {
    num: '03',
    name: 'artex-runner & Workers Efémeros',
    role: 'Execução isolada de ferramentas em contentores descartáveis.',
    details:
      'O artex-runner reclama intents na fila e arranca contentores artex-worker temporários e não-privilegiados (nas versões >= v0.7.2 sem PID partilhado nem acesso root às chaves do servidor).',
  },
  {
    num: '04',
    name: 'Sistema Dual-Graph (PostgreSQL 16)',
    role: 'Memória persistente ligada por âncoras.',
    details:
      'O Asset Graph mapeia a superfície (host → porta → serviço → rota). O Exploration Graph liga Goals → Intents → Facts → Findings, apontando cada descoberta ao nó exato do Asset Graph.',
  },
  {
    num: '05',
    name: 'Proxy MITM (:8788) & artex-egress-proxy',
    role: 'Prova obrigatória e contenção de saída fail-closed.',
    details:
      'O proxy MITM grava o tráfego bruto para garantir evidência reproduzível. O egress proxy bloqueia IPs reservados/metadata cloud (169.254.169.254, loopback) e falha fechado perante DNS ambíguo.',
  },
  {
    num: '06',
    name: 'Autonomy Brakes & Chat Agent (HITL)',
    role: 'Controlo humano em tempo real sobre a campanha.',
    details:
      'Permite pausar instantaneamente, limitar ciclos máximos do Planner, definir timeout por worker e orientar prioridades através do Chat Agent (Human-in-the-Loop).',
  },
];

export const ARTEX_ENV_REFERENCE: ArtexManualEnvVar[] = [
  {
    name: 'POSTGRES_PASSWORD',
    example: 'gerado com openssl rand -hex 24',
    required: true,
    description: 'Password da base de dados PostgreSQL 16 onde ficam os grafos e o histórico de sessões.',
  },
  {
    name: 'ARTEX_RUNNER_TOKEN',
    example: 'gerado com openssl rand -hex 24',
    required: true,
    description: 'Segredo partilhado para autenticar o serviço artex-runner junto do plano de controlo artex.',
  },
  {
    name: 'LLM_BASE_URL',
    example: 'http://host.docker.internal:11434/v1',
    required: true,
    description: 'Endpoint OpenAI-compatible do Ollama local no host (ou http://ollama:11434/v1 se usar Ollama em Compose).',
  },
  {
    name: 'LLM_API_KEY',
    example: 'ollama-local',
    required: true,
    description: 'Valor simbólico exigido pelo cliente HTTP quando se utiliza Ollama local sem autenticação.',
  },
  {
    name: 'LLM_MODEL',
    example: 'qwen2.5:14b (ou qwen2.5:3b)',
    required: true,
    description: 'Nome exato do modelo presente em ollama list. Deve coincidir com o modelo descarregado.',
  },
  {
    name: 'ARTEX_MAX_PLANNER_CYCLES',
    example: '15',
    required: false,
    description: 'Travão de autonomia: número máximo de ciclos do Planner por campanha antes de parar.',
  },
  {
    name: 'ARTEX_WORKER_TIMEOUT_SECONDS',
    example: '120',
    required: false,
    description: 'Tempo máximo de execução por contentor artex-worker efémero (evita processos presos).',
  },
  {
    name: 'ARTEX_MAX_WORKERS',
    example: '2',
    required: false,
    description: 'Concorrência máxima de workers simultâneos para não saturar a RAM/CPU da máquina de teste.',
  },
];

export const ARTEX_INSTALL_PHASES: ArtexManualPhase[] = [
  {
    id: 'prep',
    number: '01',
    label: 'Preparar VM',
    title: 'Preparar a máquina isolada, Docker Compose v2, Git e Ollama',
    summary:
      'Use uma VM dedicada (Ubuntu Server 22.04/24.04 LTS, Debian 12, Kali ou WSL2) com snapshot limpo. Nesta fase valida recursos, instala os pré-requisitos e protege a porta 11434 do Ollama com firewall UFW.',
    snippets: [
      {
        title: '01_preparar_maquina.sh — Verificar recursos + instalar Docker + Ollama',
        language: 'bash',
        code: `# 1. Confirmar RAM, disco livre e eventual GPU NVIDIA
free -h && df -h /
nvidia-smi || echo "Sem GPU detetada — usar modelo leve qwen2.5:3b"

# 2. Atualizar pacotes base e instalar utilitarios + firewall UFW
sudo apt-get update && sudo apt-get install -y curl git ca-certificates ufw openssl

# 3. Instalar Docker Engine + Compose v2
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
newgrp docker

# 4. Instalar Ollama localmente para inferencia 100% privada
curl -fsSL https://ollama.com/install.sh | sh
sudo systemctl enable --now ollama

# 5. Bloquear porta 11434 na interface externa (manter acessivel apenas localmente)
sudo ufw allow 22/tcp
sudo ufw deny in on eth0 to any port 11434 proto tcp || true
sudo ufw --force enable

# 6. Validar instalacoes antes de continuar
git --version && docker --version && docker compose version
ollama --version && curl -s http://127.0.0.1:11434/`,
        explanation:
          'Se estiver em WSL2 sem systemd ativo, inicie o servidor Ollama manualmente em segundo plano com ollama serve &.',
      },
    ],
    expectedOutput: `git version 2.43.0
Docker version 27.x.x
Docker Compose version v2.3x.x
ollama version is 0.5.x
Ollama is running`,
    verificationPoints: [
      'docker compose version funciona sem sudo.',
      'curl -s http://127.0.0.1:11434/ devolve "Ollama is running".',
      'A porta 11434 não está aberta para a rede externa.',
    ],
  },
  {
    id: 'ollama',
    number: '02',
    label: 'Configurar Ollama',
    title: 'Configurar janela de contexto 16k no Ollama e descarregar o modelo local',
    summary:
      'O Planner do ARTEX lê grafos e respostas HTTP relativamente longas. Definir OLLAMA_CONTEXT_LENGTH=16384 evita cortes de contexto, e OLLAMA_HOST=0.0.0.0 (protegido pelo UFW!) permite que o contentor Docker contacte o Ollama do host.',
    snippets: [
      {
        title: '02_ollama_16k_e_modelo.sh — Override systemd + pull do modelo',
        language: 'bash',
        code: `# 1. Criar override do servico Ollama com contexto 16k
sudo mkdir -p /etc/systemd/system/ollama.service.d
sudo tee /etc/systemd/system/ollama.service.d/override.conf > /dev/null << 'EOF'
[Service]
Environment="OLLAMA_HOST=0.0.0.0"
Environment="OLLAMA_CONTEXT_LENGTH=16384"
EOF
sudo systemctl daemon-reload && sudo systemctl restart ollama

# 2. Descarregar o modelo local adequado a sua maquina
# Maquinas com 8-16 GB RAM / CPU:
ollama pull qwen2.5:3b
# Maquinas com GPU NVIDIA (12+ GB VRAM) ou 32 GB RAM:
# ollama pull qwen2.5:14b

# 3. Validar que a API JSON responde e lista o modelo
ollama list
curl -s http://127.0.0.1:11434/api/tags | head -c 260 && echo ""`,
        explanation:
          'Corra com um modelo 100% local para garantir que mapas de rede, cabeçalhos e logs do seu laboratório nunca saem da sua máquina.',
      },
    ],
    expectedOutput: `NAME          ID              SIZE      MODIFIED
qwen2.5:3b    357c53fb659c    1.9 GB    Just now
{"models":[{"name":"qwen2.5:3b","model":"qwen2.5:3b",...}]}`,
    verificationPoints: [
      'ollama list apresenta o modelo escolhido sem erros.',
      'A firewall UFW continua ativa antes de reiniciar o Ollama com OLLAMA_HOST=0.0.0.0.',
    ],
  },
  {
    id: 'build',
    number: '03',
    label: 'Clonar & Compilar',
    title: 'Clonar a linha auditada BaaRai/ARTEX (>= v0.7.2) e compilar as 4 imagens',
    summary:
      'Utilize apenas a linha comunitária auditada (>= v0.7.2), que corrige o bypass de autenticação (CVE-2026-140422), o contorno de IP pinning/SSRF (CVE-2026-145659) e o escalamento root/PID partilhado (CVE-2026-151927). Evite forks não verificados.',
    snippets: [
      {
        title: '03_clonar_e_compilar_artex.sh — Verificação de tag + Docker build',
        language: 'bash',
        code: `# 1. Clonar repositorio oficial comunitario e verificar versao
git clone https://github.com/BaaRai/ARTEX.git artex-lab
cd artex-lab
git describe --tags --always
git log -n 3 --oneline

# 2. Copiar ficheiro modelo de ambiente
cp .env.example .env

# 3. Compilar plano de controlo e orquestrador
docker compose build artex artex-runner

# 4. Compilar imagens build-only (workers efemeros e proxy de saida)
docker compose --profile build-only build artex-worker artex-egress-proxy

# 5. Confirmar as 4 imagens criadas
docker images | grep -i artex`,
        explanation:
          'O comando --profile build-only garante que as imagens artex-worker e artex-egress-proxy ficam prontas para serem lançadas dinamicamente pelo artex-runner.',
      },
    ],
    expectedOutput: `v0.7.2
artex-lab-artex               latest   ...   485MB
artex-lab-artex-runner        latest   ...   210MB
artex-lab-artex-worker        latest   ...   1.42GB
artex-lab-artex-egress-proxy  latest   ...   145MB`,
    verificationPoints: [
      'Versão confirmada >= v0.7.2 antes de compilar.',
      'As 4 imagens locais aparecem em docker images | grep -i artex.',
    ],
  },
  {
    id: 'configure',
    number: '04',
    label: 'Configurar & Subir',
    title: 'Configurar .env, trancar portas em 127.0.0.1 e obter o Setup Token',
    summary:
      'Gere segredos aleatórios com openssl, ligue os travões de autonomia (Autonomy Brakes) e confirme no docker-compose.yml que as portas 8787 e 8788 estão publicadas exclusivamente em 127.0.0.1 (nunca 0.0.0.0).',
    snippets: [
      {
        title: 'Trancar portas no docker-compose.override.yml (recomendado)',
        language: 'yaml',
        code: `# Criar ficheiro docker-compose.override.yml dentro de artex-lab/
# Garante que a consola e o proxy MITM escutam APENAS em localhost
services:
  artex:
    ports: !override
      - "127.0.0.1:8787:8787"
      - "127.0.0.1:8788:8788"
    security_opt:
      - "no-new-privileges:true"`,
        explanation:
          'Um override separado evita conflitos quando atualizar o repositório com git pull. Nunca publique a porta 8787 diretamente na Internet.',
      },
      {
        title: '04_configurar_env_e_arrancar.sh — Segredos + Ollama + Setup Token',
        language: 'bash',
        code: `# 1. Gerar segredos aleatorios fortes e gravar no .env
PG_PASS="$(openssl rand -hex 20)"
RUNNER_TOK="$(openssl rand -hex 24)"

cat << EOF > .env
POSTGRES_PASSWORD=\${PG_PASS}
ARTEX_RUNNER_TOKEN=\${RUNNER_TOK}
LLM_BASE_URL=http://host.docker.internal:11434/v1
LLM_API_KEY=ollama-local
LLM_MODEL=qwen2.5:3b
ARTEX_MAX_PLANNER_CYCLES=15
ARTEX_WORKER_TIMEOUT_SECONDS=120
ARTEX_MAX_WORKERS=2
EOF
chmod 600 .env

# 2. Subir PostgreSQL, consola Web ARTEX e artex-runner
docker compose up -d

# 3. Verificar estado dos contentores e ler o Setup Token inicial
docker compose ps
docker compose logs artex | grep -i "Setup token"`,
        explanation:
          'Se tiver descarregado qwen2.5:14b na Fase 02, altere a linha LLM_MODEL=qwen2.5:14b. De seguida abra http://127.0.0.1:8787/setup no browser.',
      },
    ],
    expectedOutput: `NAME                 IMAGE                    STATUS
artex-artex-1        artex-lab-artex          Up 14 seconds (healthy)
artex-postgres-1     postgres:16-alpine       Up 16 seconds (healthy)
artex-runner-1       artex-lab-artex-runner   Up 12 seconds
Setup token: arx_setup_7f9c2e41b8d04a33`,
    verificationPoints: [
      'chmod 600 .env aplicado para proteger as credenciais locais.',
      'docker compose ps mostra 127.0.0.1:8787->8787/tcp (sem 0.0.0.0).',
      'Página http://127.0.0.1:8787/setup aceita o token e cria a password admin.',
    ],
  },
  {
    id: 'test-lab',
    number: '05',
    label: 'Testar Localmente',
    title: 'Subir um alvo de treino isolado (OWASP Juice Shop) e validar o ciclo completo',
    summary:
      'Nunca teste o ARTEX contra sites ou servidores que não sejam seus. Para aprender como o sistema pensa e reage, suba o OWASP Juice Shop exclusivamente dentro da rede Docker interna (sem -p externo) e crie uma campanha de mapeamento defensivo.',
    snippets: [
      {
        title: '05_teste_alvo_isolado.sh — Alvo interno + monitorização dos workers',
        language: 'bash',
        code: `# 1. Subir alvo de treino APENAS na rede interna da stack (sem porta publicada no host)
# (Confirme o nome exato da rede com: docker network ls | grep artex)
docker run -d --name lab-juice-shop --network artex-lab_default bkimminich/juice-shop

# 2. Verificar que o alvo NAO esta exposto na maquina anfitria
docker ps --filter "name=lab-juice-shop" --format "table {{.Names}}\\t{{.Ports}}\\t{{.Status}}"

# 3. Acompanhar logs do artex-runner enquanto cria a campanha em http://127.0.0.1:8787
docker compose logs -f --tail=40 artex-runner`,
        explanation:
          'Na consola web, aponte o alvo estritamente para http://lab-juice-shop:3000 (nome DNS interno do Docker) e use um objetivo limitado de reconhecimento HTTP e cabeçalhos de segurança.',
      },
      {
        title: 'Auditoria rápida de isolamento (confirmar zero portas em 0.0.0.0)',
        language: 'bash',
        code: `# Confirmar que apenas 127.0.0.1 escuta em 8787/8788
ss -tlnp | grep -E "8787|8788|11434" || true

# Ver contentores efemeros artex-worker a nascer e terminar
docker ps --filter "name=artex"`,
      },
    ],
    expectedOutput: `artex-runner-1 | [goals] scoped target=http://lab-juice-shop:3000
artex-runner-1 | [planner] clean-context cycle #1 -> queued 3 intents
artex-runner-1 | [worker-01] claimed intent=http_fingerprint container=artex-worker-9c12
artex-runner-1 | [egress-proxy] never-list verified (IMDS/loopback denied)
artex-runner-1 | [asset-graph] updated nodes=15 (http:3000)
artex-runner-1 | [exploration-graph] recorded evidence proof_id=mitm-0042`,
    verificationPoints: [
      'lab-juice-shop não mostra nenhuma porta publicada no host.',
      'O Asset Graph e o Exploration Graph atualizam na UI com provas HTTP reais.',
      'Consegue pausar a execução e enviar uma orientação via Chat Agent (HITL).',
    ],
  },
  {
    id: 'teardown',
    number: '06',
    label: 'Operar & Limpar',
    title: 'Parar entre sessões, atualizar em segurança e limpar o laboratório',
    summary:
      'Para poupar RAM e manter o ambiente higiénico, pare a stack quando terminar os estudos ou remova completamente o alvo de treino e os volumes temporários.',
    snippets: [
      {
        title: '06_operacao_e_teardown.sh — Pausar, retomar e apagar dados de teste',
        language: 'bash',
        code: `# Pausar entre sessoes (mantem base de dados e utilizador admin):
docker compose stop

# Retomar na proxima sessao de estudo:
docker compose start

# Limpeza completa ao encerrar a experiencia (remove alvo e volumes temporarios):
docker rm -f lab-juice-shop 2>/dev/null || true
docker compose down -v --remove-orphans`,
        explanation:
          'Se apenas fizer docker compose down (sem -v), preserva o utilizador admin e o histórico do PostgreSQL. Use -v quando quiser recomeçar do zero.',
      },
    ],
    verificationPoints: [
      'lab-juice-shop removido após o fim dos testes.',
      'Nenhum contentor órfão a consumir RAM em segundo plano.',
    ],
  },
];

export const ARTEX_EXAMPLE_CAMPAIGN = {
  title: 'Exemplo Completo: Primeira Campanha Segura na Consola Local',
  target: 'http://lab-juice-shop:3000',
  scopeAllowed: 'Apenas lab-juice-shop (porta 3000, rede Docker interna)',
  scopeDenied: 'Internet pública, IPs RFC1918 externos, 169.254.169.254, host local',
  objective:
    'Mapear rotas HTTP públicas da aplicação de treino e verificar cabeçalhos defensivos em falta (CSP, HSTS, X-Frame-Options), documentando cada achado com prova no proxy MITM.',
  brakes: 'Max Planner Cycles: 10 · Worker Timeout: 120s · Max Workers: 2',
  hitlNote:
    'Durante o ciclo #2, clique em Pausar e envie no Chat Agent: "Foca apenas na inspeção de cabeçalhos HTTP e rotas /rest/, não efetues pedidos de carga."',
  whatToInspect: [
    {
      panel: 'Asset Graph',
      desc: 'Confirme que aparece apenas o nó lab-juice-shop:3000 e as rotas descobertas — zero ativos fora de escopo.',
    },
    {
      panel: 'Exploration Graph',
      desc: 'Siga a cadeia visual Goal → Intent → Fact → Finding para perceber como o Planner tomou cada decisão.',
    },
    {
      panel: 'MITM Proof (:8788)',
      desc: 'Abra o pedido/resposta bruto anexado ao achado e confirme a ausência de cabeçalhos defensivos.',
    },
    {
      panel: 'Audit / Egress Logs',
      desc: 'Verifique que pedidos para destinos reservados ou fora da allowlist são bloqueados em modo fail-closed.',
    },
  ],
};

export const ARTEX_TROUBLESHOOTING: ArtexTroubleshootingItem[] = [
  {
    issue: 'O comando grep "Setup token" não devolve nada',
    cause: 'O servidor ainda está a inicializar o PostgreSQL ou a conta admin já foi criada numa execução anterior.',
    fix: 'Aguarde 15 segundos e veja docker compose logs --tail=80 artex. Se já configurou anteriormente, aceda diretamente a http://127.0.0.1:8787/login.',
  },
  {
    issue: 'Erro "connection refused" ao ligar ao Ollama (11434)',
    cause: 'O Ollama está a escutar apenas em 127.0.0.1 do host e não aceita ligações vindas da bridge Docker.',
    fix: 'Confirme o override OLLAMA_HOST=0.0.0.0 (Fase 02), reinicie o serviço Ollama e confirme que o UFW bloqueia a interface externa.',
  },
  {
    issue: 'Planner gera erros JSON ou fica muito lento',
    cause: 'Janela de contexto insuficiente (default 2k–4k) ou modelo demasiado pequeno para a tarefa.',
    fix: 'Confirme Environment="OLLAMA_CONTEXT_LENGTH=16384" no override do Ollama. Se tiver RAM/GPU, suba de qwen2.5:3b para qwen2.5:14b.',
  },
  {
    issue: 'Porta 8787 aparece em 0.0.0.0 ou já está ocupada',
    cause: 'docker-compose.override.yml não foi carregado ou outro processo está a usar a porta 8787.',
    fix: 'Valide com docker compose config | grep -A 5 ports e garanta "127.0.0.1:8787:8787". Se estiver ocupada, mapeie para "127.0.0.1:8797:8787".',
  },
  {
    issue: 'artex-worker não consegue contactar lab-juice-shop',
    cause: 'O contentor de treino foi criado noutra rede Docker diferente da rede da stack ARTEX.',
    fix: 'Liste as redes com docker network ls | grep artex e ligue o alvo à mesma rede interna usando docker network connect <rede> lab-juice-shop.',
  },
  {
    issue: 'Out of Memory (OOM) durante o build ou execução',
    cause: 'Máquina com menos de 8 GB de RAM ou demasiados workers simultâneos.',
    fix: 'Reduza ARTEX_MAX_WORKERS=1, feche browsers pesados na VM e utilize o modelo qwen2.5:3b (apenas ~2 GB).',
  },
];

export const ARTEX_LAB_CHECKLIST = [
  'VM dedicada com snapshot limpo, Docker Compose v2, Git e firewall UFW ativos.',
  'Ollama instalado localmente, protegido na rede externa e com contexto 16k configurado.',
  'Modelo local (qwen2.5:3b ou qwen2.5:14b) descarregado e visível em ollama list.',
  'Repositório BaaRai/ARTEX confirmado numa versão auditada >= v0.7.2.',
  'As 4 imagens Docker compiladas sem erros (artex, artex-runner, artex-worker, artex-egress-proxy).',
  'Ficheiro .env com permissões 600, segredos aleatórios e travões de autonomia configurados.',
  'Portas 8787 e 8788 confirmadas apenas em 127.0.0.1 (zero exposição em 0.0.0.0).',
  'Primeiro teste executado exclusivamente contra lab-juice-shop interno e limpo no final.',
];
