import { CodeLanguage } from '../types/knowledge';

export interface MicroK8sProfile {
  name: string;
  ram: string;
  cpu: string;
  disk: string;
  os: string;
  note: string;
}

export interface MicroK8sAddonRow {
  name: string;
  priority: 'Essencial' | 'Recomendado' | 'Opcional';
  purpose: string;
  command: string;
}

export interface MicroK8sPortRow {
  port: string;
  protocol: string;
  purpose: string;
  scope: string;
}

export interface MicroK8sPhase {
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
  checks: string[];
}

export interface MicroK8sIssue {
  issue: string;
  cause: string;
  fix: string;
}

export const MICROK8S_PROFILES: MicroK8sProfile[] = [
  {
    name: 'Mínimo (Single-Node)',
    ram: '4 GB RAM livre',
    cpu: '2 vCPUs',
    disk: '20 GB SSD livre',
    os: 'Ubuntu 22.04 / 24.04 LTS',
    note: 'Suficiente para o cluster base + dns + hostpath-storage e alguns pods leves de laboratório.',
  },
  {
    name: 'Recomendado (Cluster Pronto)',
    ram: '8–16 GB RAM',
    cpu: '4 vCPUs',
    disk: '40+ GB SSD livre',
    os: 'Ubuntu Server 24.04 LTS (ou Debian 12 com snapd)',
    note: 'Corre confortavelmente dns, hostpath-storage, ingress, metrics-server, helm3 e aplicações reais.',
  },
  {
    name: 'Multi-Node / HA (3 Nós)',
    ram: '4–8 GB RAM por nó',
    cpu: '2–4 vCPUs por nó',
    disk: '30 GB SSD por nó',
    os: '3 VMs Ubuntu na mesma rede privada',
    note: 'Permite ativar alta disponibilidade real do datastore dqlite ao juntar 3 nós com microk8s join.',
  },
];

export const MICROK8S_ADDONS: MicroK8sAddonRow[] = [
  {
    name: 'dns',
    priority: 'Essencial',
    purpose: 'CoreDNS para resolução de nomes entre Pods e Services (ex.: api.default.svc.cluster.local).',
    command: 'microk8s enable dns',
  },
  {
    name: 'hostpath-storage',
    priority: 'Essencial',
    purpose: 'StorageClass padrão (microk8s-hostpath) para provisionamento automático de volumes locais (PVC).',
    command: 'microk8s enable hostpath-storage',
  },
  {
    name: 'ingress',
    priority: 'Recomendado',
    purpose: 'NGINX Ingress Controller para expor serviços HTTP/HTTPS por domínio ou caminho.',
    command: 'microk8s enable ingress',
  },
  {
    name: 'metrics-server',
    priority: 'Recomendado',
    purpose: 'Recolhe uso de CPU/RAM para usar kubectl top nodes, kubectl top pods e HPA.',
    command: 'microk8s enable metrics-server',
  },
  {
    name: 'helm3',
    priority: 'Recomendado',
    purpose: 'Gestor de pacotes Kubernetes embutido (microk8s helm3) para instalar stacks rapidamente.',
    command: 'microk8s enable helm3',
  },
  {
    name: 'registry',
    priority: 'Opcional',
    purpose: 'Registry privado local em localhost:32000 para testar imagens Docker criadas por si.',
    command: 'microk8s enable registry',
  },
  {
    name: 'dashboard',
    priority: 'Opcional',
    purpose: 'Interface web gráfica oficial do Kubernetes (acedida via port-forward ou proxy seguro).',
    command: 'microk8s enable dashboard',
  },
];

export const MICROK8S_PORTS: MicroK8sPortRow[] = [
  { port: '16443', protocol: 'TCP', purpose: 'Kubernetes API Server (kubectl, kubeconfig e clientes)', scope: 'Local / Rede de gestão' },
  { port: '25000', protocol: 'TCP', purpose: 'Token e emparelhamento de novos nós (add-node / join)', scope: 'Apenas LAN interna do cluster' },
  { port: '10250', protocol: 'TCP', purpose: 'Kubelet API (métricas, exec e logs de contentores)', scope: 'Apenas entre nós do cluster' },
  { port: '12379 / 19001', protocol: 'TCP', purpose: 'Replicação interna do datastore dqlite (HA)', scope: 'Apenas entre nós do cluster' },
  { port: '80 / 443', protocol: 'TCP', purpose: 'Tráfego HTTP/HTTPS do NGINX Ingress Controller', scope: 'Local / LAN autorizada' },
  { port: '32000', protocol: 'TCP', purpose: 'Container Registry privado embutido (se ativado)', scope: 'Localhost / LAN interna' },
];

export const MICROK8S_PHASES: MicroK8sPhase[] = [
  {
    id: 'prep',
    number: '01',
    label: 'Preparar Linux',
    title: 'Preparar o sistema Linux, snapd e firewall UFW',
    summary:
      'Atualize o sistema, confirme espaço em disco/RAM, garanta que o snapd está ativo (em Debian/outros Linux pode ser preciso instalá-lo) e permita o tráfego interno dos pods na interface cni0 do UFW — um dos erros mais comuns em Ubuntu.',
    snippets: [
      {
        title: '01_preparar_linux.sh — Recursos, snapd e regras UFW para MicroK8s',
        language: 'bash',
        code: `# 1. Atualizar pacotes e verificar recursos (minimo: 4 GB RAM, 20 GB disco livre)
sudo apt-get update && sudo apt-get upgrade -y
free -h && df -h /

# 2. Garantir snapd instalado e ativo (ja vem por omissao no Ubuntu)
sudo apt-get install -y snapd curl jq
sudo systemctl enable --now snapd.socket

# 3. Se usar firewall UFW: permitir trafego pod-a-pod e pod-a-host (interface cni0)
if sudo ufw status | grep -q "Status: active"; then
  sudo ufw allow in on cni0
  sudo ufw allow out on cni0
  sudo ufw default allow routed
  sudo ufw status verbose
fi

# 4. (Recomendado em K8s) Confirmar se o kernel suporta cgroups v2 / modulos base
ls -la /sys/fs/cgroup/cgroup.controllers 2>/dev/null || echo "A usar cgroups v1"`,
        explanation:
          'Sem as regras UFW para a interface cni0, os pods ficam no ar mas não conseguem resolver DNS nem aceder à Internet/serviços internos.',
      },
    ],
    expectedOutput: `Mem:   7.8Gi   512Mi   6.5Gi ...
Status: active
To                         Action      From
Anywhere on cni0           ALLOW IN    Anywhere
Anywhere                   ALLOW OUT   Anywhere on cni0`,
    checks: [
      'RAM >= 4 GB e disco livre >= 20 GB confirmados.',
      'Serviço snapd.socket ativo.',
      'Regras UFW para cni0 aplicadas (se o UFW estiver ligado).',
    ],
  },
  {
    id: 'install',
    number: '02',
    label: 'Instalar',
    title: 'Instalar o MicroK8s via Snap (canal estável)',
    summary:
      'O MicroK8s é distribuído oficialmente pela Canonical como pacote Snap isolado com todas as dependências (containerd, kube-apiserver, kubelet, dqlite) num só comando. Escolha um canal estável explícito para evitar atualizações surpresa entre versões minor.',
    snippets: [
      {
        title: '02_instalar_microk8s.sh — Instalação oficial via Snap',
        language: 'bash',
        code: `# 1. Consultar canais estaveis disponiveis (opcional)
snap info microk8s | head -n 30

# 2. Instalar versao estavel (ex.: canal 1.31/stable ou o estavel atual)
sudo snap install microk8s --classic --channel=1.31/stable

# 3. Confirmar versao instalada e servicos systemd do snap
snap list microk8s
sudo microk8s status --wait-ready`,
        explanation:
          'O parâmetro --classic permite ao MicroK8s gerir namespaces do kernel, cgroups e interfaces de rede (cni0/Calico) necessários para executar contentores Kubernetes.',
      },
    ],
    expectedOutput: `microk8s 1.31/stable installed from Canonical**
microk8s is running
high-availability: no
  datastore master nodes: 127.0.0.1:19001
  datastore standby nodes: none`,
    checks: [
      'snap list microk8s mostra o pacote instalado.',
      'microk8s status --wait-ready devolve "microk8s is running".',
    ],
  },
  {
    id: 'permissions',
    number: '03',
    label: 'Permissões & CLI',
    title: 'Configurar permissões do utilizador, alias kubectl e kubeconfig',
    summary:
      'Por omissão apenas root pode executar comandos microk8s. Adicione o seu utilizador ao grupo microk8s, ajuste a pasta ~/.kube e exporte o kubeconfig para trabalhar sem sudo e integrar ferramentas como k9s, Lens ou Helm.',
    snippets: [
      {
        title: '03_configurar_permissoes_e_kubectl.sh — Sem sudo + kubeconfig',
        language: 'bash',
        code: `# 1. Adicionar utilizador atual ao grupo microk8s e preparar pasta ~/.kube
sudo usermod -a -G microk8s "$USER"
mkdir -p ~/.kube
chmod 0700 ~/.kube
sudo chown -R "$USER":"$USER" ~/.kube

# 2. Ativar o novo grupo na sessao atual (ou faca logout/login SSH)
newgrp microk8s

# 3. Criar alias pratico para usar 'kubectl' e 'helm' diretamente
echo "alias kubectl='microk8s kubectl'" >> ~/.bashrc
echo "alias helm='microk8s helm3'" >> ~/.bashrc
source ~/.bashrc

# 4. (Opcional, recomendado para k9s / VS Code / clientes externos locais)
microk8s config > ~/.kube/config
chmod 600 ~/.kube/config`,
        explanation:
          'O ficheiro ~/.kube/config contém certificados administrativos do cluster: mantenha sempre permissão 600 e nunca o envie para repositórios Git.',
      },
    ],
    expectedOutput: `# Após newgrp microk8s, já não precisa de sudo:
$ microk8s kubectl get nodes
NAME        STATUS   ROLES    AGE   VERSION
ubuntu-k8s  Ready    <none>   2m    v1.31.x`,
    checks: [
      'microk8s kubectl get nodes funciona sem pedir sudo.',
      '~/.kube/config protegido com permissões 600 (se exportado).',
    ],
  },
  {
    id: 'validate',
    number: '04',
    label: 'Validar Cluster',
    title: 'Verificar estado dos nós, pods de sistema e diagnóstico',
    summary:
      'Antes de ativar add-ons ou lançar aplicações, confirme que o nó está Ready, que os pods em kube-system (Calico, kube-apiserver/controler) estão em Running e conheça o comando oficial de diagnóstico.',
    snippets: [
      {
        title: '04_validar_cluster.sh — Saúde do nó e pods de sistema',
        language: 'bash',
        code: `# 1. Ver estado resumido do MicroK8s
microk8s status --wait-ready

# 2. Confirmar no em estado Ready com versao e IP interno
microk8s kubectl get nodes -o wide

# 3. Confirmar pods do sistema em Running (ex.: calico-node, calico-kube-controllers)
microk8s kubectl get pods -A

# 4. Verificar info basica do plano de controlo
microk8s kubectl cluster-info`,
        explanation:
          'Se algum serviço falhar ao arrancar, execute sudo microk8s inspect para gerar um tarball de diagnóstico com logs de containerd, kubelet e Calico.',
      },
    ],
    expectedOutput: `NAME          STATUS   ROLES    AGE   VERSION   INTERNAL-IP     OS-IMAGE
ubuntu-k8s    Ready    <none>   4m    v1.31.x   192.168.56.20   Ubuntu 24.04.1 LTS

NAMESPACE     NAME                                       READY   STATUS    RESTARTS   AGE
kube-system   calico-kube-controllers-xxxx               1/1     Running   0          3m
kube-system   calico-node-xxxx                           1/1     Running   0          3m`,
    checks: [
      'Nó aparece com STATUS = Ready.',
      'Todos os pods em kube-system estão Running (1/1).',
    ],
  },
  {
    id: 'addons',
    number: '05',
    label: 'Add-ons Essenciais',
    title: 'Ativar DNS, Storage, Ingress, Metrics Server e Helm 3',
    summary:
      'O MicroK8s arranca propositadamente mínimo para poupar RAM. Ative agora o conjunto essencial que deixa o cluster totalmente funcional para aplicações reais e laboratórios.',
    snippets: [
      {
        title: '05_ativar_addons_essenciais.sh — Deixar o cluster pronto a usar',
        language: 'bash',
        code: `# 1. Ativar add-ons essenciais + recomendados (aguarde ~1-2 min)
microk8s enable dns hostpath-storage ingress metrics-server helm3

# 2. (Opcionais) Descomente apenas se precisar:
# microk8s enable registry     # Registry local em localhost:32000
# microk8s enable dashboard    # UI web oficial do Kubernetes

# 3. Confirmar add-ons ativos e novos pods prontos
microk8s status
microk8s kubectl get pods -A
microk8s kubectl get storageclass`,
        explanation:
          'O add-on hostpath-storage cria a StorageClass padrão microk8s-hostpath, permitindo que qualquer PersistentVolumeClaim (PVC) seja aprovisionado automaticamente.',
      },
    ],
    expectedOutput: `enabled:
  dns                  # (core) CoreDNS
  ha-cluster           # (core) Configure high availability on the current node
  helm3                # (core) Helm 3 - the package manager for Kubernetes
  hostpath-storage     # (core) Storage class; allocates storage from host directory
  ingress              # (core) Ingress controller for external access
  metrics-server       # (core) K8s Metrics Server for API access to service metrics`,
    checks: [
      'Add-ons dns, hostpath-storage, ingress, metrics-server e helm3 listados em enabled.',
      'StorageClass microk8s-hostpath aparece como (default).',
    ],
  },
  {
    id: 'test',
    number: '06',
    label: 'Testar Workload',
    title: 'Fazer o primeiro deploy, validar DNS/métricas e limpar',
    summary:
      'Valide todo o stack na prática lançando um Deployment NGINX num namespace isolado, testando um Service interno, resolução CoreDNS, métricas de CPU/RAM e acesso HTTP local.',
    snippets: [
      {
        title: '06_teste_funcional_cluster.sh — Deploy + Service + DNS + Métricas',
        language: 'bash',
        code: `# 1. Criar namespace de teste, Deployment (2 replicas) e Service
microk8s kubectl create namespace demo-lab
microk8s kubectl -n demo-lab create deployment web --image=nginx:alpine --replicas=2
microk8s kubectl -n demo-lab expose deployment web --port=80 --type=ClusterIP

# 2. Aguardar Pods ficarem Ready e verificar rollout
microk8s kubectl -n demo-lab rollout status deployment/web
microk8s kubectl -n demo-lab get pods,svc

# 3. Testar resolucao CoreDNS e HTTP interno a partir de um pod temporario
microk8s kubectl -n demo-lab run curl-test --rm -i --restart=Never --image=curlimages/curl:8.11.1 -- \\
  curl -sI http://web.demo-lab.svc.cluster.local | head -n 5

# 4. Validar Metrics Server (pode demorar ~60s a recolher primeira amostra)
microk8s kubectl top nodes
microk8s kubectl -n demo-lab top pods

# 5. Limpar recursos de teste
microk8s kubectl delete namespace demo-lab`,
        explanation:
          'Se o curl devolver HTTP/1.1 200 OK usando o nome DNS web.demo-lab.svc.cluster.local, tanto o CNI (Calico) como o CoreDNS e os Services estão 100% funcionais.',
      },
    ],
    expectedOutput: `deployment "web" successfully rolled out
HTTP/1.1 200 OK
Server: nginx/1.27.x
NAME         CPU(cores)   CPU%   MEMORY(bytes)   MEMORY%
ubuntu-k8s   145m         3%     1420Mi          18%`,
    checks: [
      'Deployment web com 2/2 réplicas em Running.',
      'CoreDNS resolveu web.demo-lab.svc.cluster.local com HTTP 200 OK.',
      'kubectl top nodes apresenta CPU e RAM e o namespace demo-lab foi limpo.',
    ],
  },
  {
    id: 'ops',
    number: '07',
    label: 'Operação & HA',
    title: 'Parar/retomar, adicionar nós (Multi-Node) e desinstalar',
    summary:
      'Use estes comandos para gerir o MicroK8s no dia a dia, poupar RAM entre sessões de estudo, expandir para vários nós Linux em alta disponibilidade ou remover tudo de forma limpa.',
    snippets: [
      {
        title: '07_operacao_ha_e_remocao.sh — Controlo diário & expansão Multi-Node',
        language: 'bash',
        code: `# Parar e retomar para poupar RAM quando nao estiver a estudar
microk8s stop
microk8s start
microk8s status --wait-ready

# Adicionar outro no Linux ao cluster (executar no no principal)
microk8s add-node
# -> Copie o comando "microk8s join <IP>:25000/<TOKEN>" mostrado e execute na 2.a VM Linux!

# Diagnostico completo se ocorrer algum problema
sudo microk8s inspect

# Remover completamente o MicroK8s (so quando quiser desinstalar tudo)
# sudo snap remove microk8s --purge`,
        explanation:
          'Ao juntar 3 nós Linux, o MicroK8s ativa automaticamente o quórum de alta disponibilidade (high-availability: yes) no datastore dqlite.',
      },
    ],
    checks: [
      'Sabe parar/retomar o cluster sem perder deployments (stop/start).',
      'Sabe gerar relatório de diagnóstico com sudo microk8s inspect.',
    ],
  },
];

export const MICROK8S_TROUBLESHOOTING: MicroK8sIssue[] = [
  {
    issue: 'Insufficient permissions to access MicroK8s',
    cause: 'O utilizador atual ainda não pertence ao grupo microk8s ou não recarregou a sessão após o usermod.',
    fix: 'Execute sudo usermod -a -G microk8s $USER, sudo chown -R $USER ~/.kube e depois newgrp microk8s (ou volte a iniciar sessão SSH).',
  },
  {
    issue: 'Pods não resolvem DNS ou não têm acesso à Internet',
    cause: 'A firewall UFW do Ubuntu está a bloquear o encaminhamento da interface virtual cni0.',
    fix: 'Execute sudo ufw allow in on cni0 && sudo ufw allow out on cni0 && sudo ufw default allow routed e teste novamente.',
  },
  {
    issue: 'Nó fica preso em NotReady ou kube-system reinicia em loop',
    cause: 'Falta de memória RAM (< 4 GB livres), disco quase cheio ou falta de acesso aos recursos cgroup.',
    fix: 'Verifique free -h e df -h /, desative add-ons pesados não usados (microk8s disable dashboard) e corra sudo microk8s inspect.',
  },
  {
    issue: 'kubectl top devolve "Metrics API not available"',
    cause: 'O add-on metrics-server ainda não foi ativado ou acabou de arrancar (precisa de ~60s).',
    fix: 'Confirme com microk8s enable metrics-server e aguarde até o pod metrics-server em kube-system estar 1/1 Running.',
  },
  {
    issue: 'PersistentVolumeClaim (PVC) fica em estado Pending',
    cause: 'Nenhum provisionador de armazenamento local está ativo no cluster.',
    fix: 'Execute microk8s enable hostpath-storage e confirme que microk8s kubectl get sc mostra microk8s-hostpath como (default).',
  },
  {
    issue: 'Comando kubectl liga-se a outro cluster antigo',
    cause: 'O ~/.kube/config antigo continua a ser o contexto ativo por omissão.',
    fix: 'Use microk8s kubectl diretamente ou atualize o ficheiro com microk8s config > ~/.kube/config && chmod 600 ~/.kube/config.',
  },
];

export const MICROK8S_CHECKLIST = [
  'Linux preparado (Ubuntu 22.04/24.04), snapd ativo e firewall UFW liberada em cni0.',
  'MicroK8s instalado num canal estável (--classic --channel=1.31/stable).',
  'Utilizador no grupo microk8s (funciona sem sudo) e alias/kubeconfig configurados.',
  'Estado Ready confirmado em microk8s kubectl get nodes e pods em kube-system Running.',
  'Add-ons essenciais ativados: dns, hostpath-storage, ingress, metrics-server e helm3.',
  'Teste completo NGINX validado (Rollout 2/2, DNS interno HTTP 200 OK e kubectl top).',
  'Namespace demo-lab limpo e comandos stop/start/inspect testados.',
];
