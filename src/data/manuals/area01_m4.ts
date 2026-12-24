import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A1_M4: TechnicalManualModule = {
  id: 'a1-m4',
  code: 'A1-M4',
  areaNumber: 1,
  title: 'Cloud Computing, Containers e Virtualização',
  subtitle:
    'Hipervisores Tipo 1 e Tipo 2, VT-x/AMD-V, isolamento Linux (namespaces/cgroups), imagens OCI, Docker/Kubernetes e modelos NIST de cloud.',
  status: 'completo',
  estimatedReadingMinutes: 50,
  officialScopeNote:
    'Cobre integralmente o tópico oficial do Anexo II: «Cloud computing, containers e virtualização». Aspetos de segurança de contentores e responsabilidade partilhada são identificados como complementares.',
  relatedPecArea: 1,
  introduction: [
    'A virtualização e os contentores transformaram a forma como serviços de rede, aplicações e laboratórios isolados são executados. Contudo, a fronteira de isolamento entre uma Máquina Virtual (VM) e um contentor é radicalmente distinta — confundi-las conduz a erros graves de arquitetura e segurança.',
    'Este módulo aprofunda o funcionamento interno dos hipervisores modernos, o suporte de CPU/IOMMU, a mecânica dos contentores Linux (`namespaces`, `cgroups v2`, `seccomp`, OverlayFS), o padrão OCI e os modelos de serviço e implementação de cloud computing definidos pelo NIST.',
  ],
  learningObjectives: [
    'Distinguir virtualização completa assistida por hardware (hipervisores Tipo 1 e Tipo 2) de contentorização a nível de SO.',
    'Explicar o papel de Intel VT-x/AMD-V, EPT/NPT (nested paging) e VirtIO/SR-IOV na redução de overhead.',
    'Descrever como `namespaces`, `cgroups v2`, `capabilities` e OverlayFS constroem um contentor Linux moderno.',
    'Compreender a arquitetura em camadas de imagens OCI, runtime (`runc`/`containerd`) e orquestração básica em Kubernetes.',
    'Classificar modelos de serviço (IaaS, PaaS, SaaS) e implementação (pública, privada, híbrida, comunitária) segundo a NIST SP 800-145 e o modelo de responsabilidade partilhada.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Hipervisor Tipo 1 vs. Tipo 2',
      origin: 'oficial',
      body: 'O hipervisor **Tipo 1 (bare-metal)** executa diretamente sobre o hardware físico (ex.: VMware ESXi, Microsoft Hyper-V, Linux KVM). O hipervisor **Tipo 2 (hosted)** executa como aplicação sobre um sistema operativo anfitrião (ex.: VirtualBox, VMware Workstation). Em ambos os casos, cada VM inclui um kernel próprio completo.',
    },
    {
      heading: 'Contentores não são mini-VMs',
      origin: 'oficial',
      body: 'Um contentor é apenas um conjunto de processos isolados no espaço de utilizador que **partilham o mesmo kernel Linux do host**. Por isso arrancam em milissegundos e têm baixo overhead de memória, mas uma vulnerabilidade de escalação no kernel do host pode permitir container escape.',
    },
    {
      heading: 'Modelos Cloud (NIST SP 800-145)',
      origin: 'oficial',
      body: 'As cinco características essenciais da cloud são: *on-demand self-service*, *broad network access*, *resource pooling*, *rapid elasticity* e *measured service*.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Virtualização assistida por hardware (VT-x / AMD-V / EPT)',
      origin: 'oficial',
      body: 'As extensões Intel VT-x e AMD-V introduzem um modo privilegiado ortogonal (VMX Root para o hipervisor e VMX Non-Root para o guest OS). Instruções sensíveis provocam um *VM Exit* controlado para o hipervisor, que trata a operação e regressa com *VM Entry*.',
      bulletPoints: [
        'EPT (Extended Page Tables) / NPT (Nested Page Tables): aceleram em hardware a tradução de dois níveis (Guest Virtual → Guest Physical → Host Physical), evitando shadow page tables em software.',
        'VirtIO (paravirtualização de I/O): drivers conscientes do hipervisor que usam ring buffers partilhados (`virtqueue`) em vez de emular placas IDE/E1000 antigas.',
        'SR-IOV: permite que uma placa de rede física apresente múltiplas Virtual Functions (VF) diretamente às VMs via PCI passthrough/IOMMU.',
      ],
    },
    {
      heading: '2. Anatomia de um contentor Linux (namespaces, cgroups, OverlayFS)',
      origin: 'oficial',
      body: 'O runtime OCI (`runc`, `crun`) configura um processo comum com quatro pilares nativos do kernel Linux:',
      bulletPoints: [
        'Namespaces (isolamento de visibilidade): `pid`, `net`, `mnt`, `ipc`, `uts`, `user` (user namespaces mapeiam UID 0 interno para UID sem privilégio no host) e `cgroup`.',
        'cgroups v2 (controlo de recursos): limita e contabiliza CPU (`cpu.max`), memória (`memory.max`, OOM killer), I/O (`io.max`) e número de processos (`pids.max`).',
        'OverlayFS (sistema de ficheiros em camadas): empilha camadas imutáveis (`lowerdir`) da imagem com uma camada gravável efémera (`upperdir`) usando Copy-on-Write.',
        'Segurança de superfície (`seccomp-bpf` + `capabilities`): restringe as syscalls permitidas ao processo (bloqueando ~40+ syscalls perigosas por omissão) e remove Linux capabilities desnecessárias.',
      ],
    },
    {
      heading: '3. Padrão OCI e Orquestração (Docker / containerd / Kubernetes)',
      origin: 'oficial',
      body: 'A Open Container Initiative (OCI) padroniza o formato de imagem (`image-spec`) e de execução (`runtime-spec`). Ferramentas como Docker Engine ou Podman delegam a criação do contentor em `containerd` + `runc` (ou execução rootless sem daemon).',
      bulletPoints: [
        'Kubernetes: organiza contentores em **Pods** (menor unidade agendável, partilham `net`/`ipc` namespaces) geridos por um Control Plane (`kube-apiserver`, `etcd`, `kube-scheduler`, `kube-controller-manager`) e nós trabalhadores (`kubelet`, `kube-proxy`, CRI).',
      ],
    },
    {
      heading: '4. Segurança e responsabilidade partilhada na Cloud',
      origin: 'complementar',
      body: 'No modelo de responsabilidade partilhada, o fornecedor cloud protege a segurança **da** cloud (hardware físico, hipervisor, redes físicas), enquanto o cliente protege a segurança **na** cloud (identidades IAM, encriptação de dados, configuração de buckets/grupos de segurança e patching de VMs/contentores). Em contexto judicial/forense, a preservação em cloud exige APIs auditadas, preservação de logs (`CloudTrail`/Activity Logs) e atenção à jurisdição de dados.',
    },
  ],
  architectureComponents: [
    {
      heading: 'Camadas de uma stack de contentorização moderna',
      origin: 'oficial',
      body: 'Separação clara entre CLI de utilizador, gestão de imagens, daemon/orquestrador e primitivas do kernel.',
      bulletPoints: [
        'Orquestrador / CLI: Kubernetes (`kubectl`), Docker CLI ou Podman.',
        'Container Runtime Interface (CRI) / High-level: `containerd` ou `CRI-O`.',
        'Low-level OCI Runtime: `runc` ou `crun`.',
        'Kernel Linux: namespaces, cgroups v2, OverlayFS, seccomp, netfilter/eBPF.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Download e verificação de imagem OCI',
      detail: 'O runtime transfere o manifesto JSON e as camadas comprimidas (blobs identificados por hash SHA-256) de um registry OCI.',
    },
    {
      step: 2,
      title: 'Montagem do rootfs com OverlayFS',
      detail: 'As camadas só de leitura são montadas em `lowerdir` e combinadas com um `upperdir` gravável e efémero (que se perde ao remover o contentor sem volume persistente).',
    },
    {
      step: 3,
      title: 'Aplicação de isolamento e limites',
      detail: '`runc` invoca `clone()` com flags de namespaces, aplica limites em `cgroups v2`, configura `veth pair` ligada à bridge virtual e ativa perfis `seccomp`/AppArmor.',
    },
    {
      step: 4,
      title: 'Execução do processo ENTRYPOINT',
      detail: 'O processo principal inicia como PID 1 dentro do seu namespace `pid`, partilhando diretamente o kernel do anfitrião.',
    },
  ],
  protocolsAndStandards: [
    { name: 'NIST SP 800-145', scope: 'Definição formal de Cloud Computing', relevance: 'Modelos IaaS/PaaS/SaaS, modelos de implementação e 5 características essenciais.' },
    { name: 'NIST SP 800-190', scope: 'Application Container Security Guide', relevance: 'Segurança de imagens, registry, orquestradores, contentores e host OS.' },
    { name: 'OCI Image & Runtime Spec', scope: 'Padrão aberto de imagens e execução de contentores', relevance: 'Garante interoperabilidade entre Docker, Podman, containerd e CRI-O.' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção de namespaces, cgroups e execução hardened de contentor',
      language: 'bash',
      origin: 'oficial',
      code: `# Ver namespaces ativos do sistema / de um processo
lsns -t pid,net,mnt,user

# Executar contentor com menor privilégio (read-only rootfs, sem capabilities extras)
docker run --rm \\
  --read-only \\
  --cap-drop=ALL \\
  --security-opt=no-new-privileges:true \\
  --memory="256m" --cpus="0.5" \\
  --user 1000:1000 \\
  alpine:3.20 id

# Verificar se um processo está confinado por cgroups v2
cat /proc/self/cgroup`,
      explanation: 'Demonstra boas práticas de isolamento em produção: sistema de ficheiros raiz só de leitura, remoção de capabilities, utilizador não-root e limites de memória/CPU.',
    },
  ],
  practicalCases: [
    {
      title: 'Análise de contentor suspeito em modo privilegiado (`--privileged`)',
      context: 'Num servidor Linux comprometeu-se um serviço em contentor; verificou-se que foi lançado com a flag `--privileged` e bind mount de `/var/run/docker.sock`.',
      analysisSteps: [
        'Reconhecer que `--privileged` desativa praticamente todo o isolamento (concede todas as capabilities e expõe dispositivos do host em `/dev`).',
        'A montagem de `docker.sock` permite criar novos contentores com acesso total ao sistema de ficheiros do host (equivalente a root no host).',
        'Auditar processos ativos, ligações de rede e alterações no OverlayFS (`upperdir` em `/var/lib/docker/overlay2/` ou `containerd`).',
      ],
      outcome: 'O compromisso de um contentor privilegiado não fica contido: deve ser tratado como potencial compromisso total do host.',
      legalSecurityNote: 'Em resposta a incidentes, preservar primeiro metadados do runtime, imagens por digest SHA-256 e logs de auditoria antes de remover contentores.',
    },
  ],
  diagrams: [
    {
      id: 'a1-m4-vm-vs-ctr',
      title: 'Comparação Estrutural: Máquina Virtual vs. Contentor',
      caption: 'A VM virtualiza o hardware e corre um kernel próprio; o contentor isola processos partilhando o kernel do anfitrião.',
      layout: 'flow',
      nodes: [
        { id: 'vm', label: 'Máquina Virtual (VM)', sublabel: 'App + Libs + Guest OS/Kernel → Hipervisor', tone: 'primary' },
        { id: 'vs', label: 'Fronteira de Isolamento', sublabel: 'Hardware (VM Exit) vs. Kernel (syscalls)', tone: 'warning' },
        { id: 'ctr', label: 'Contentor OCI', sublabel: 'App + Libs → Namespaces/cgroups → Host Kernel', tone: 'success' },
      ],
    },
    {
      id: 'a1-m4-cloud',
      title: 'Responsabilidade Partilhada por Modelo Cloud (NIST)',
      caption: 'À medida que sobe de On-Premises → IaaS → PaaS → SaaS, mais camadas passam para a responsabilidade do fornecedor.',
      layout: 'layers',
      nodes: [
        { id: 'saas', label: 'SaaS (ex.: e-mail, suites)', sublabel: 'Cliente gere dados/identidades · Fornecedor gere aplicação até hardware', tone: 'success' },
        { id: 'paas', label: 'PaaS (ex.: App Services, DB gerida)', sublabel: 'Cliente gere código/dados · Fornecedor gere SO/runtime/infraestrutura', tone: 'accent' },
        { id: 'iaas', label: 'IaaS (ex.: VMs, VPC, storage)', sublabel: 'Cliente gere SO, patching, rede lógica e dados · Fornecedor gere hardware/hipervisor', tone: 'primary' },
        { id: 'onp', label: 'On-Premises', sublabel: 'Cliente responsável por toda a pilha física e lógica', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Virtualização (VM) vs. Contentores',
      headers: ['Critério', 'Máquina Virtual (VM)', 'Contentor Linux (OCI)'],
      rows: [
        ['Kernel', 'Kernel próprio (Guest OS)', 'Kernel partilhado com o host'],
        ['Isolamento', 'Forte (CPU VT-x/AMD-V + IOMMU)', 'Lógico (namespaces, cgroups, seccomp)'],
        ['Tempo de arranque', 'Segundos a minutos', 'Milissegundos a poucos segundos'],
        ['Pegada de disco/RAM', 'Elevada (GBs)', 'Reduzida (MBs, camadas partilhadas)'],
        ['Heterogeneidade de SO', 'Permite Linux em Windows e vice-versa', 'Mesma família de kernel do host'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Hipervisor nativo', en: 'Bare-metal hypervisor (Type 1)', definition: 'Camada de virtualização executada diretamente sobre o hardware.' },
    { pt: 'Contentor', en: 'Container', definition: 'Grupo de processos isolados por namespaces e cgroups partilhando o kernel do host.' },
    { pt: 'Espaço de nomes', en: 'Namespace', definition: 'Primitiva Linux que isola visibilidade de recursos (PID, rede, montagem, utilizadores).' },
    { pt: 'Grupos de controlo', en: 'Control groups (cgroups)', definition: 'Mecanismo Linux para limitar e medir consumo de CPU, memória e I/O.' },
    { pt: 'Responsabilidade partilhada', en: 'Shared Responsibility Model', definition: 'Divisão de obrigações de segurança entre fornecedor cloud e cliente.' },
  ],
  commonErrors: [
    {
      misconception: 'KVM é um hipervisor Tipo 2 porque corre dentro do Linux.',
      correction: 'KVM é amplamente classificado como **Tipo 1** na prática arquitetural, pois o kernel Linux transforma-se diretamente no hipervisor acedendo a VT-x/AMD-V sem outro kernel intermédio.',
      examTip: 'Identificar sempre a nuance: módulo KVM integrado no kernel Linux + QEMU para emulação de dispositivos em espaço de utilizador.',
    },
    {
      misconception: 'Executar um contentor como `root` é inofensivo porque está isolado.',
      correction: 'Sem `user namespaces` (rootless), UID 0 no contentor corresponde a UID 0 no host; se ocorrer escape ou mount perigoso, o impacto no host é crítico.',
      examTip: 'Boas práticas exigem `--user` não-root, `--cap-drop=ALL` e `read-only rootfs`.',
    },
  ],
  summary: [
    'Hipervisores Tipo 1 e Tipo 2 virtualizam hardware e executam kernels independentes por VM; VT-x/AMD-V e EPT/NPT aceleram o processo.',
    'Contentores partilham o kernel Linux do anfitrião, isolando processos através de namespaces, cgroups v2, OverlayFS, capabilities e seccomp.',
    'O padrão OCI garante portabilidade de imagens (camadas SHA-256) e runtimes (`runc`, `crun`).',
    'Na cloud (NIST SP 800-145), o modelo escolhido (IaaS/PaaS/SaaS) determina a fronteira do modelo de responsabilidade partilhada.',
  ],
  consolidationQuestions: [
    {
      id: 'a1-m4-q1',
      kind: 'tecnica',
      question: 'Indique três primitivas do kernel Linux usadas para criar contentores e explique o papel específico de cada uma.',
      expectedPoints: [
        'Namespaces: isolam o que o processo vê (PIDs, rede, mountpoints, utilizadores).',
        'cgroups v2: limitam e contabilizam quanto pode usar (CPU, RAM, I/O, PIDs).',
        'OverlayFS: fornece rootfs em camadas imutáveis + camada gravável Copy-on-Write (e seccomp/capabilities para reduzir superfície).',
      ],
    },
    {
      id: 'a1-m4-q2',
      kind: 'desenvolvimento',
      question: 'Uma equipa pretende executar código de terceiros não confiável. Compare a adequação de um contentor Docker padrão versus uma VM isolada (ou microVM), justificando em termos de superfície de ataque.',
      expectedPoints: [
        'Contentor padrão partilha o kernel do host; uma falha no kernel pode levar a container escape.',
        'Uma VM/microVM (ex.: KVM/Firecracker) adiciona isolamento por hardware (VT-x/EPT) e kernel dedicado por workload.',
        'Para código não confiável, recomenda-se VM/microVM ou sandboxing adicional, combinando defesa em profundidade.',
      ],
    },
  ],
  references: [
    {
      title: 'The NIST Definition of Cloud Computing (SP 800-145)',
      source: 'NIST',
      category: 'norma',
      detail: 'Definição oficial das 5 características essenciais, modelos de serviço e modelos de implementação.',
    },
    {
      title: 'Application Container Security Guide (SP 800-190)',
      source: 'NIST',
      category: 'norma',
      detail: 'Guia técnico de referência para segurança de imagens, registries, orquestradores e contentores.',
    },
    {
      title: 'OCI Image & Runtime Specifications',
      source: 'Open Container Initiative',
      category: 'documentacao_oficial',
      detail: 'Especificações abertas para camadas de imagem e ciclo de vida de contentores.',
    },
    {
      title: 'Linux Kernel Documentation — Namespaces, cgroup v2 & OverlayFS',
      source: 'kernel.org',
      category: 'documentacao_oficial',
      detail: 'Documentação técnica oficial das primitivas nativas de isolamento Linux.',
    },
  ],
};
