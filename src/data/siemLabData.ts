export type SiemLabStepId =
  | 'setup'
  | 'logs'
  | 'siem'
  | 'simulate'
  | 'investigate'
  | 'report'
  | 'github';

export interface SiemLabStepMeta {
  id: SiemLabStepId;
  number: string;
  shortTitle: string;
  title: string;
  goal: string;
}

export const SIEM_LAB_STEPS: SiemLabStepMeta[] = [
  {
    id: 'setup',
    number: '01',
    shortTitle: 'Setup Lab',
    title: 'Configurar o Laboratório SOC Isolado',
    goal: 'Montar uma topologia segura e económica com VM Windows, VM Linux, plataforma SIEM (Wazuh ou Splunk), amostras de logs e caderno de investigação.',
  },
  {
    id: 'logs',
    number: '02',
    shortTitle: 'Logs',
    title: 'Recolher e Compreender Logs de Segurança',
    goal: 'Perceber o significado real de cada evento Windows, Sysmon e Linux antes de o enviar para o SIEM.',
  },
  {
    id: 'siem',
    number: '03',
    shortTitle: 'SIEM',
    title: 'Enviar Logs, Pesquisar e Criar Regras',
    goal: 'Configurar agentes, escrever pesquisas úteis (SPL / Wazuh / Sigma) e desenhar dashboards focados em deteção real.',
  },
  {
    id: 'simulate',
    number: '04',
    shortTitle: 'Simulação',
    title: 'Gerar Atividade Suspeita de Forma Segura',
    goal: 'Executar cenários controlados e não destrutivos em sandbox isolada para observar telemetria real de alerta.',
  },
  {
    id: 'investigate',
    number: '05',
    shortTitle: 'Investigar',
    title: 'Examinar e Investigar o Alerta',
    goal: 'Responder às 6 perguntas críticas de triagem SOC usando uma timeline realista e comparar com a análise de referência.',
  },
  {
    id: 'report',
    number: '06',
    shortTitle: 'Relatório',
    title: 'Redigir o Relatório de Incidente',
    goal: 'Documentar evidências, timeline, conclusão e recomendações num relatório profissional exportável em Markdown.',
  },
  {
    id: 'github',
    number: '07',
    shortTitle: 'GitHub',
    title: 'Profissionalizar o Repositório no GitHub',
    goal: 'Estruturar arquitetura, instruções, regras, capturas sanitizadas e relatórios como portfólio técnico auditável.',
  },
];

// ---------- STEP 1: SETUP LAB ----------
export interface LabHardwareProfile {
  name: string;
  ram: string;
  cpu: string;
  disk: string;
  stack: string;
  note: string;
}

export const LAB_HARDWARE_PROFILES: LabHardwareProfile[] = [
  {
    name: 'Mínimo (Económico)',
    ram: '8 GB RAM total no host',
    cpu: '4 cores / 8 threads',
    disk: '80 GB SSD livre',
    stack: 'Windows 10/11 Eval (3 GB) + Wazuh Single-Node/Splunk em Linux (3 GB) + 2 GB para o host',
    note: 'Comece apenas com 1 VM Windows + 1 VM Linux/SIEM (sem GUI pesada no Linux). Use snapshots limpos.',
  },
  {
    name: 'Recomendado',
    ram: '16 GB RAM total no host',
    cpu: '6+ cores / 12 threads',
    disk: '120 GB SSD livre',
    stack: 'Windows 10/11 Eval (4 GB) + Ubuntu SIEM Wazuh/Splunk (6 GB) + Ubuntu Endpoint extra (2 GB)',
    note: 'Permite correlacionar eventos Windows (Sysmon + Security) e Linux (SSH + auditd) em simultâneo com boa fluidez.',
  },
  {
    name: 'Cloud (Sem PC potente)',
    ram: 'Local leve + VMs cloud temporárias',
    cpu: '2–4 vCPUs por VM',
    disk: '50–80 GB',
    stack: 'Credits/Free Tier em lab isolado com firewall estrita ao teu IP público',
    note: 'Desliga as VMs sempre que terminares a sessão e nunca abras portas do SIEM (:443/:8000/:9997) para 0.0.0.0/0.',
  },
];

export const LAB_COMPONENTS_STEP1 = [
  {
    component: 'VM Windows (Alvo / Endpoint)',
    tool: 'Windows 10/11 Enterprise Eval (ISO oficial Microsoft, 90 dias)',
    network: 'Host-Only 192.168.56.10/24 (NAT apenas temporário para updates)',
    role: 'Gerar eventos de autenticação, criação de contas, execução de processos (Sysmon) e PowerShell (4104).',
  },
  {
    component: 'VM Linux (SIEM + Endpoint)',
    tool: 'Ubuntu Server 24.04 LTS (sem ambiente gráfico, poupa RAM)',
    network: 'Host-Only 192.168.56.20/24',
    role: 'Alojar Wazuh (ou Splunk Free/Trial) e gerar logs Linux (auth.log, sudo, auditd) para prática adicional.',
  },
  {
    component: 'Plataforma SIEM',
    tool: 'Wazuh 4.x (Docker, open-source) ou Splunk Enterprise (Free/Trial)',
    network: 'Interface Web apenas na rede Host-Only (:443 ou :8000)',
    role: 'Receber, indexar, pesquisar, correlacionar alertas e criar regras de deteção e dashboards práticos.',
  },
  {
    component: 'Amostras de Logs',
    tool: 'EVTX-ATTACK-SAMPLES / logs gerados no próprio lab (sample-logs/)',
    network: 'Local (offline)',
    role: 'Testar parsers e regras mesmo quando uma VM estiver desligada ou antes de gerar atividade manual.',
  },
  {
    component: 'Caderno de Investigação',
    tool: 'Obsidian, Logseq ou pasta Markdown (notes/ no Git)',
    network: 'Local',
    role: 'Registar hipóteses, comandos executados, timestamps, falsos positivos, dúvidas e lições aprendidas.',
  },
];

export const SETUP_COMMANDS = {
  virtualboxNet: `# VirtualBox — Criar rede isolada Host-Only (executar no host)
# Windows PowerShell ou Terminal Linux/macOS:
VBoxManage hostonlyif create
VBoxManage hostonlyif ipconfig vboxnet0 --ip 192.168.56.1 --netmask 255.255.255.0

# Validar que nao existe bridge para a rede domestica/corporativa
VBoxManage list hostonlyifs

# Dica critica: assim que terminar updates, desligue o adaptador NAT
# e mantenha apenas "Host-Only Adapter (vboxnet0)" em todas as VMs.`,
  sysmonInstall: `# Windows VM (PowerShell como Administrador) — Instalar Sysmon + config comunitaria
New-Item -ItemType Directory -Force -Path C:\\LabTools | Out-Null
Set-Location C:\\LabTools

# 1. Descarregar Sysmon oficial (Sysinternals) e configuracao curada (ex.: SwiftOnSecurity / Olaf Hartong)
Invoke-WebRequest -Uri "https://download.sysinternals.com/files/Sysmon.zip" -OutFile "Sysmon.zip"
Expand-Archive -Path "Sysmon.zip" -DestinationPath "C:\\LabTools\\Sysmon" -Force

# 2. (Opcional) Configuracao base SwiftOnSecurity (rever antes de aplicar)
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/SwiftOnSecurity/sysmon-config/master/sysmonconfig-export.xml" -OutFile "sysmonconfig.xml"

# 3. Instalar o servico Sysmon
.\\Sysmon\\Sysmon64.exe -accepteula -i .\\sysmonconfig.xml

# 4. Confirmar que o servico e o canal de eventos estao ativos
Get-Service Sysmon64
Get-WinEvent -ListLog "Microsoft-Windows-Sysmon/Operational" | Select-Object LogName, IsEnabled, RecordCount`,
  linuxAuditSetup: `# Ubuntu Server VM (Endpoint / SIEM host) — Ativar auditd e monitorizacao basica
sudo apt-get update && sudo apt-get install -y auditd audispd-plugins curl jq git

# Adicionar regras basicas para monitorizar utilizadores e execucoes suspeitas
sudo tee /etc/audit/rules.d/99-soc-lab.rules > /dev/null << 'EOF'
-w /etc/passwd -p wa -k identity_changes
-w /etc/shadow -p wa -k identity_changes
-w /etc/sudoers -p wa -k sudoers_changes
-a always,exit -F arch=b64 -S execve -F auid>=1000 -F auid!=4294967295 -k user_exec
EOF

sudo augenrules --load
sudo systemctl enable --now auditd
sudo auditctl -l | grep -E "identity_changes|sudoers_changes|user_exec"`,
  notebookTemplate: `# Lab SOC — Caderno de Investigação (YYYY-MM-DD)

## Objetivo da sessão
- Ex.: Testar ingestão de Event ID 4625/4624 e validar regra de brute force.

## Snapshot & Rede
- VM Windows: snapshot \`win-clean-sysmon-v1\` | IP \`192.168.56.10\`
- VM Linux/SIEM: snapshot \`ubuntu-siem-v1\` | IP \`192.168.56.20\`
- Modo de rede: Host-Only isolado (sem acesso WAN durante simulação)

## Hipótese / O que quero validar
- ...

## Comandos executados (com hora UTC)
- \`2026-12-28T10:15:00Z\` — ...

## Observações / Dúvidas técnicas
- O que me surpreendeu nos logs?
- Que campos faltavam para concluir rapidamente?

## Próximo passo
- ...`,
};

export const STEP1_CHECKLIST = [
  'Rede Host-Only (192.168.56.0/24) criada e confirmada sem bridge para a rede pessoal.',
  'VM Windows com snapshot limpo criado antes de qualquer simulação.',
  'VM Linux / SIEM operacional e acessível apenas a partir da rede do laboratório.',
  'Sysmon (Windows) e auditd (Linux) instalados e a gerar eventos locais.',
  'Amostras de logs guardadas numa pasta local e caderno de investigação iniciado.',
];

// ---------- STEP 1 (OPÇÃO 2): SETUP LAB 2 (LINUX + LINUX SIEM) ----------
export const LAB_HARDWARE_PROFILES_LINUX: LabHardwareProfile[] = [
  {
    name: 'Mínimo (Muito Leve)',
    ram: '6–8 GB RAM total no host',
    cpu: '4 cores',
    disk: '50 GB SSD livre',
    stack: 'VM Linux Endpoint Ubuntu (1–1,5 GB) + VM Linux SIEM Splunk/Wazuh (3–4 GB) + ~2 GB host',
    note: 'Excelente para portáteis modestos: sem licença Windows nem interface gráfica pesada, arranca em poucos segundos.',
  },
  {
    name: 'Recomendado',
    ram: '12–16 GB RAM total no host',
    cpu: '4–6+ cores',
    disk: '80 GB SSD livre',
    stack: 'VM Linux Endpoint Ubuntu (2 GB) + VM Linux SIEM Wazuh 4.x / Splunk (6 GB)',
    note: 'Separação real de funções: os logs saem da máquina alvo para um servidor SIEM dedicado com boa folga de memória.',
  },
  {
    name: 'Cloud (2 VMs Ubuntu)',
    ram: 'Local leve + 2 instâncias Linux',
    cpu: '1 vCPU Endpoint + 2 vCPUs SIEM',
    disk: '20 GB + 40 GB SSD',
    stack: 'VPC privada isolada ligando apenas o agente (1514/9997) ao servidor SIEM',
    note: 'Desligue as duas VMs após estudar e restrinja o acesso Web (:443/:8000) exclusivamente ao seu IP público.',
  },
];

export const LAB_COMPONENTS_LAB2 = [
  {
    component: 'VM Linux 1 (Alvo / Endpoint)',
    tool: 'Ubuntu Server 24.04 LTS ou Debian 12 (sem ambiente gráfico)',
    network: 'Host-Only 192.168.56.15/24 (NAT apenas temporário para updates)',
    role: 'Gerar eventos reais Linux: autenticações SSH (auth.log), uso de sudo, alterações em /etc/passwd, tarefas cron e execuções via auditd.',
  },
  {
    component: 'VM Linux 2 (SIEM Dedicado)',
    tool: 'Ubuntu Server 24.04 LTS dedicada (Wazuh 4.x ou Splunk Enterprise)',
    network: 'Host-Only 192.168.56.20/24',
    role: 'Receber, indexar, pesquisar e correlacionar alertas numa máquina separada do endpoint monitorizado (boas práticas SOC).',
  },
  {
    component: 'Agente / Forwarder Linux',
    tool: 'Wazuh Agent (.deb) ou Splunk Universal Forwarder',
    network: 'Saída TCP 1514/1515 (Wazuh) ou 9997 (Splunk) → 192.168.56.20',
    role: 'Encaminhar continuamente /var/log/auth.log, /var/log/audit/audit.log e syslog de forma fiável e segura.',
  },
  {
    component: 'Amostras de Logs Linux',
    tool: 'Registos exportados do próprio lab (auth.log, audit.log, syslog em sample-logs/)',
    network: 'Local (offline)',
    role: 'Validar decoders, expressões regulares e regras mesmo quando a VM Endpoint estiver desligada.',
  },
  {
    component: 'Caderno de Investigação',
    tool: 'Obsidian, Logseq ou pasta Markdown (notes/ no Git)',
    network: 'Local',
    role: 'Documentar snapshots, timestamps UTC, hipóteses, falsos positivos e relatórios de incidentes Linux.',
  },
];

export const SETUP_COMMANDS_LAB2 = {
  linuxEndpointNetAndAudit: `# VM Linux 1 — Endpoint (192.168.56.15) — Instalar SSH, auditd e regras de seguranca
sudo apt-get update && sudo apt-get install -y openssh-server rsyslog auditd audispd-plugins curl jq

# Garantir que os logs de autenticacao e auditoria estao ativos
sudo systemctl enable --now ssh rsyslog auditd

# Regras essenciais para vigiar utilizadores, sudo, persistencia cron e comandos
sudo tee /etc/audit/rules.d/99-soc-lab2.rules > /dev/null << 'EOF'
-w /etc/passwd -p wa -k identity_changes
-w /etc/shadow -p wa -k identity_changes
-w /etc/group -p wa -k identity_changes
-w /etc/sudoers -p wa -k sudoers_changes
-w /etc/crontab -p wa -k cron_persistence
-w /var/spool/cron/crontabs -p wa -k cron_persistence
-a always,exit -F arch=b64 -S execve -F auid>=1000 -F auid!=4294967295 -k user_exec
EOF

sudo augenrules --load
sudo auditctl -l | grep -E "identity_changes|sudoers_changes|cron_persistence|user_exec"`,
  linuxSiemFirewall: `# VM Linux 2 — SIEM Dedicado (192.168.56.20) — Isolar ingestao por IP e porta
sudo apt-get update && sudo apt-get install -y ufw curl jq

# Permitir SSH local e ingestao APENAS vinda da VM Linux Endpoint (192.168.56.15)
sudo ufw allow from 192.168.56.0/24 to any port 22 proto tcp
sudo ufw allow from 192.168.56.15 to any port 1514 proto tcp   # Wazuh Agent logs
sudo ufw allow from 192.168.56.15 to any port 1515 proto tcp   # Wazuh Agent enrollment
sudo ufw allow from 192.168.56.15 to any port 9997 proto tcp   # Splunk Universal Forwarder

# Permitir acesso a Web UI do SIEM apenas na rede Host-Only
sudo ufw allow from 192.168.56.0/24 to any port 443 proto tcp    # Wazuh Dashboard
sudo ufw allow from 192.168.56.0/24 to any port 8000 proto tcp   # Splunk Web UI
sudo ufw --force enable && sudo ufw status verbose`,
  linuxConnectivityTest: `# Executar na VM Linux 1 (Endpoint - 192.168.56.15) para validar comunicacao com o SIEM
# 1. Confirmar alcance IP na rede Host-Only
ip -br addr
ping -c 3 192.168.56.20

# 2. Testar porta do SIEM escolhido (substituir 1514 por 9997 no Splunk)
nc -zv 192.168.56.20 1514 || nc -zv 192.168.56.20 9997

# 3. Gerar evento de teste identificavel no auth.log e confirmar no Dashboard do SIEM
logger -p auth.warning "MINI-SOC-LAB2-TESTE-01"
sudo tail -n 5 /var/log/auth.log`,
  notebookTemplateLab2: `# Lab SOC 2 (Linux + Linux) — Caderno de Investigação (YYYY-MM-DD)

## Objetivo da sessão
- Ex.: Detetar falhas SSH (brute force), uso de sudo anómalo e persistência em crontab.

## Snapshots & Rede
- VM Linux 1 (Endpoint): snapshot \`ubuntu-endpoint-clean-v1\` | IP \`192.168.56.15\`
- VM Linux 2 (SIEM): snapshot \`ubuntu-siem-clean-v1\` | IP \`192.168.56.20\`
- Modo de rede: Host-Only isolado (sem acesso WAN durante simulação)

## Hipótese / Regra a validar
- ...

## Comandos executados (com hora UTC)
- \`2026-12-29T10:15:00Z\` — ...

## Observações / Campos úteis nos logs
- Que campos em auth.log / audit.log permitiram confirmar origem e utilizador?

## Próximo passo
- ...`,
};

export const STEP1_CHECKLIST_LAB2 = [
  'Rede Host-Only (192.168.56.0/24) criada e confirmada sem bridge para a rede pessoal.',
  'VM Linux 1 (Endpoint — 192.168.56.15) com SSH, rsyslog, auditd e snapshot limpo.',
  'VM Linux 2 (SIEM — 192.168.56.20) operacional e com UFW a aceitar ingestão apenas de .15.',
  'Conectividade validada entre Endpoint e SIEM (TCP 1514/1515 Wazuh ou 9997 Splunk).',
  'Evento teste MINI-SOC-LAB2-TESTE-01 visível no SIEM e caderno de investigação iniciado.',
];

// ---------- STEP 2: GATHER SECURITY LOGS ----------
export interface SecurityEventDoc {
  id: string;
  platform: 'Windows Security' | 'Windows Sysmon' | 'PowerShell' | 'Linux';
  code: string;
  category: 'Autenticação' | 'Falha Login' | 'Processos' | 'Contas' | 'Rede / Script';
  title: string;
  whyItMatters: string;
  keyFields: string[];
  normalVsSuspicious: string;
  sampleLog: string;
}

export const SECURITY_EVENTS_CATALOG: SecurityEventDoc[] = [
  {
    id: 'win-4624',
    platform: 'Windows Security',
    code: 'Event ID 4624',
    category: 'Autenticação',
    title: 'An account was successfully logged on',
    whyItMatters:
      'Confirma que uma sessão foi iniciada com sucesso. Crucial para distinguir logins interativos (Type 2), rede/SMB (Type 3), desbloqueio (Type 7) e RDP (Type 10).',
    keyFields: ['TargetUserName', 'LogonType', 'IpAddress', 'LogonProcessName', 'AuthenticationPackageName', 'TargetLogonId'],
    normalVsSuspicious:
      'Normal: Type 2 na consola no horário esperado. Suspeito: Type 3 ou Type 10 a partir de um IP interno não habitual, sobretudo imediatamente após vários 4625.',
    sampleLog: `{
  "EventID": 4624,
  "TimeCreated": "2026-12-28T10:18:42Z",
  "Computer": "WIN11-LAB01.lab.local",
  "TargetUserName": "analista",
  "LogonType": 3,
  "IpAddress": "192.168.56.20",
  "WorkstationName": "UBUNTU-TEST",
  "AuthenticationPackageName": "NTLM",
  "TargetLogonId": "0x1a9f4c"
}`,
  },
  {
    id: 'win-4625',
    platform: 'Windows Security',
    code: 'Event ID 4625',
    category: 'Falha Login',
    title: 'An account failed to log on',
    whyItMatters:
      'Indica tentativas falhadas de autenticação. O campo SubStatus revela a causa exata: password errada (0xC000006A), utilizador inexistente (0xC0000064) ou conta bloqueada (0xC0000234).',
    keyFields: ['TargetUserName', 'LogonType', 'SubStatus', 'Status', 'IpAddress', 'ProcessName'],
    normalVsSuspicious:
      'Normal: 1–2 erros isolados por gralha. Suspeito: >= 5 falhas em poucos minutos, vários utilizadores do mesmo IP (password spraying) ou conta inexistente.',
    sampleLog: `{
  "EventID": 4625,
  "TimeCreated": "2026-12-28T10:17:09Z",
  "Computer": "WIN11-LAB01.lab.local",
  "TargetUserName": "admin_lab",
  "LogonType": 3,
  "Status": "0xC000006D",
  "SubStatus": "0xC000006A",
  "IpAddress": "192.168.56.20",
  "FailureReason": "Unknown user name or bad password"
}`,
  },
  {
    id: 'win-4688',
    platform: 'Windows Security',
    code: 'Event ID 4688',
    category: 'Processos',
    title: 'A new process has been created',
    whyItMatters:
      'Regista cada processo lançado. Sem ativar a GPO "Include command line in process creation events", perde-se o argumento exato (CommandLine) — o campo mais valioso para triagem.',
    keyFields: ['NewProcessName', 'ParentProcessName', 'CommandLine', 'SubjectUserName', 'SubjectLogonId', 'TokenElevationType'],
    normalVsSuspicious:
      'Normal: explorer.exe → chrome.exe. Suspeito: winword.exe → powershell.exe, ou execução a partir de C:\\Users\\Public\\ / %TEMP% com flags ofuscadas.',
    sampleLog: `{
  "EventID": 4688,
  "TimeCreated": "2026-12-28T10:25:14Z",
  "Computer": "WIN11-LAB01.lab.local",
  "SubjectUserName": "analista",
  "ParentProcessName": "C:\\\\Windows\\\\System32\\\\cmd.exe",
  "NewProcessName": "C:\\\\Windows\\\\System32\\\\WindowsPowerShell\\\\v1.0\\\\powershell.exe",
  "CommandLine": "powershell.exe -NoProfile -EncodedCommand VwByAGkAdABlAC0ATwB1AHQAcAB1AHQAIAAiAFAASgAtAFMAQwBJAEUATgBDAEUALQBMAEEAQgAtAFQARQBTAFQAIgA="
}`,
  },
  {
    id: 'win-4720',
    platform: 'Windows Security',
    code: 'Event ID 4720 / 4732',
    category: 'Contas',
    title: 'A user account was created / added to privileged group',
    whyItMatters:
      'A criação de uma conta local (4720) seguida da sua adição a grupos locais privilegiados como Administrators (4732, SID S-1-5-32-544) é um indicador clássico de persistência.',
    keyFields: ['SubjectUserName', 'TargetUserName', 'MemberName', 'TargetSid', 'PrivilegeList'],
    normalVsSuspicious:
      'Normal: provisionamento documentado por IT. Suspeito: conta criada fora do horário, com nome aleatório ou por processo PowerShell/cmd de sessão anómala.',
    sampleLog: `{
  "EventID": 4720,
  "TimeCreated": "2026-12-28T10:21:03Z",
  "Computer": "WIN11-LAB01.lab.local",
  "SubjectUserName": "analista",
  "TargetUserName": "lab_backup_svc",
  "SamAccountName": "lab_backup_svc",
  "UserAccountControl": "%%2080 %%2082"
}`,
  },
  {
    id: 'sysmon-1',
    platform: 'Windows Sysmon',
    code: 'Sysmon ID 1 & 3',
    category: 'Processos',
    title: 'Process Create (com hashes) & Network Connection',
    whyItMatters:
      'Complementa o Security Log com hashes SHA256 do executável, ParentCommandLine completa, OriginalFileName (deteta binários renomeados!) e ligações TCP/UDP por processo.',
    keyFields: ['Image', 'OriginalFileName', 'CommandLine', 'ParentImage', 'Hashes', 'User', 'IntegrityLevel'],
    normalVsSuspicious:
      'Normal: Image coincide com OriginalFileName e hash assinado. Suspeito: utilitário sistema renomeado (Image != OriginalFileName) ou ligação externa iniciada por powershell.exe.',
    sampleLog: `{
  "Channel": "Microsoft-Windows-Sysmon/Operational",
  "EventID": 1,
  "UtcTime": "2026-12-28 10:25:14.218",
  "Image": "C:\\\\Windows\\\\System32\\\\WindowsPowerShell\\\\v1.0\\\\powershell.exe",
  "OriginalFileName": "PowerShell.EXE",
  "ParentImage": "C:\\\\Windows\\\\System32\\\\cmd.exe",
  "Hashes": "SHA256=9F86D081884C7D659A2FEAA0C55AD015A3BF4F1B2B0B822CD15D6C15B0F00A08",
  "IntegrityLevel": "High"
}`,
  },
  {
    id: 'ps-4104',
    platform: 'PowerShell',
    code: 'Event ID 4104',
    category: 'Rede / Script',
    title: 'PowerShell Script Block Logging',
    whyItMatters:
      'Mostra o código PowerShell efetivamente interpretado/desofuscado em memória, mesmo quando invocado via -EncodedCommand (Base64).',
    keyFields: ['ScriptBlockText', 'Path', 'MessageNumber', 'MessageTotal', 'Level'],
    normalVsSuspicious:
      'Normal: scripts administrativos assinados em pastas de gestão. Suspeito: Invocation de Base64, IEX/Invoke-Expression, DownloadString ou desativação de AMSI.',
    sampleLog: `{
  "Channel": "Microsoft-Windows-PowerShell/Operational",
  "EventID": 4104,
  "TimeCreated": "2026-12-28T10:25:14Z",
  "MessageNumber": 1,
  "MessageTotal": 1,
  "ScriptBlockText": "Write-Output \\"PJ-SCIENCE-LAB-TEST\\""
}`,
  },
  {
    id: 'linux-auth',
    platform: 'Linux',
    code: 'auth.log / auditd',
    category: 'Autenticação',
    title: 'SSH Failed/Accepted password, sudo e EXECVE',
    whyItMatters:
      'Em Linux, o `/var/log/auth.log` (Debian/Ubuntu) e `/var/log/audit/audit.log` captam tentativas SSH, escalamento `sudo` e alterações em `/etc/passwd`.',
    keyFields: ['sshd_pid', 'src_ip', 'user', 'tty', 'exe', 'comm', 'key'],
    normalVsSuspicious:
      'Normal: Accepted publickey do IP de gestão. Suspeito: dezenas de "Failed password" por minuto ou `useradd` fora de mudança planeada.',
    sampleLog: `2026-12-28T10:19:02Z ubuntu-lab sshd[4821]: Failed password for invalid user testadmin from 192.168.56.10 port 51422 ssh2
2026-12-28T10:19:06Z ubuntu-lab useradd[4890]: new user: name=lab_tmp, UID=1002, GID=1002, home=/home/lab_tmp, shell=/bin/bash`,
  },
];

export const WINDOWS_AUDIT_POLICY_CMD = `# Windows VM (PowerShell Admin) — Ativar politicas de auditoria essenciais + CmdLine + Script Block Logging
# 1. Ativar auditoria de Logon, Logoff, Criacao de Processos e Gestao de Contas
auditpol /set /subcategory:"Logon" /success:enable /failure:enable
auditpol /set /subcategory:"Process Creation" /success:enable
auditpol /set /subcategory:"User Account Management" /success:enable /failure:enable
auditpol /set /subcategory:"Security Group Management" /success:enable /failure:enable

# 2. Incluir linha de comandos no Event ID 4688 (CommandLine)
New-Item -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit" -Force | Out-Null
New-ItemProperty -Path "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System\\Audit" -Name "ProcessCreationIncludeCmdLine_Enabled" -Value 1 -PropertyType DWord -Force | Out-Null

# 3. Ativar PowerShell Script Block Logging (Event ID 4104)
$psKey = "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\PowerShell\\ScriptBlockLogging"
New-Item -Path $psKey -Force | Out-Null
New-ItemProperty -Path $psKey -Name "EnableScriptBlockLogging" -Value 1 -PropertyType DWord -Force | Out-Null

# 4. Validar politicas aplicadas
auditpol /get /category:"Logon/Logoff","Detailed Tracking","Account Management"`;

// ---------- STEP 3: SEND LOGS TO SIEM ----------
export const SIEM_CONFIGS = {
  wazuhDocker: `# Ubuntu Server (192.168.56.20) — Arranque rapido Wazuh Single-Node (Docker Compose oficial)
git clone https://github.com/wazuh/wazuh-docker.git -b v4.9.2
cd wazuh-docker/single-node

# 1. Aumentar vm.max_map_count exigido pelo OpenSearch/Wazuh Indexer
sudo sysctl -w vm.max_map_count=262144
echo "vm.max_map_count=262144" | sudo tee -a /etc/sysctl.conf

# 2. Gerar certificados TLS internos e subir os contentores
docker compose -f generate-indexer-certs.yml run --rm generator
docker compose up -d

# 3. Confirmar servicos e aceder apenas via rede Host-Only
docker compose ps
# UI: https://192.168.56.20 (nota: altere a password por omissao no primeiro acesso)`,
  wazuhAgentWindows: `<!-- Windows VM: C:\\Program Files (x86)\\ossec-agent\\ossec.conf -->
<!-- Adicionar dentro de <ossec_config> para enviar Sysmon e PowerShell Operational -->
<localfile>
  <location>Security</location>
  <log_format>eventchannel</log_format>
  <query>Event/System[EventID=4624 or EventID=4625 or EventID=4648 or EventID=4688 or EventID=4720 or EventID=4722 or EventID=4724 or EventID=4732]</query>
</localfile>

<localfile>
  <location>Microsoft-Windows-Sysmon/Operational</location>
  <log_format>eventchannel</log_format>
</localfile>

<localfile>
  <location>Microsoft-Windows-PowerShell/Operational</location>
  <log_format>eventchannel</log_format>
  <query>Event/System[EventID=4104]</query>
</localfile>

<!-- Reiniciar agente apos guardar:
     Restart-Service WazuhSvc -->`,
  splunkInputs: `# Splunk Universal Forwarder — Windows VM
# Ficheiro: C:\\Program Files\\SplunkUniversalForwarder\\etc\\system\\local\\inputs.conf
[WinEventLog://Security]
disabled = 0
index = win_security
whitelist = 4624,4625,4648,4688,4720,4722,4724,4732,4740

[WinEventLog://Microsoft-Windows-Sysmon/Operational]
disabled = 0
index = win_sysmon
renderXml = true

[WinEventLog://Microsoft-Windows-PowerShell/Operational]
disabled = 0
index = win_powershell
whitelist = 4104

# outputs.conf apontando para o indexer na rede Host-Only:
# [tcpout:default-autolb-group]
# server = 192.168.56.20:9997`,
  wazuhLocalRule: `<!-- Wazuh Manager: /var/ossec/etc/rules/local_rules.xml -->
<group name="soc_lab,windows_detections,">

  <!-- Regra 1: >= 5 falhas 4625 em 2 minutos do mesmo utilizador/IP -->
  <rule id="100101" level="10" frequency="5" timeframe="120">
    <if_matched_sid>60122</if_matched_sid>
    <same_field>win.eventdata.targetUserName</same_field>
    <description>SOC Lab: Multiplas falhas de login Windows (Event ID 4625) — possivel brute force</description>
    <mitre>
      <id>T1110.001</id>
    </mitre>
  </rule>

  <!-- Regra 2: Criacao de conta local (4720) -->
  <rule id="100102" level="8">
    <if_sid>60109</if_sid>
    <field name="win.system.eventID">^4720$</field>
    <description>SOC Lab: Nova conta local criada (Event ID 4720)</description>
    <mitre>
      <id>T1136.001</id>
    </mitre>
  </rule>

  <!-- Regra 3: PowerShell com EncodedCommand -->
  <rule id="100103" level="10">
    <if_group>sysmon_event1</if_group>
    <field name="win.eventdata.image" type="pcre2">(?i)powershell\\.exe$</field>
    <field name="win.eventdata.commandLine" type="pcre2">(?i)(-enc|-encodedcommand|-w\\s+hidden)</field>
    <description>SOC Lab: PowerShell com parametro EncodedCommand/Hidden</description>
    <mitre>
      <id>T1059.001</id>
    </mitre>
  </rule>

</group>`,
};

export interface DetectionRuleExample {
  id: string;
  title: string;
  mitre: string;
  severity: 'Alta' | 'Média';
  splunkSpl: string;
  wazuhQuery: string;
  sigmaYaml: string;
  whyUseful: string;
}

export const DETECTION_QUERIES: DetectionRuleExample[] = [
  {
    id: 'det-bruteforce',
    title: 'Múltiplas Falhas de Login seguidas de Sucesso (4625 → 4624)',
    mitre: 'T1110.001',
    severity: 'Alta',
    splunkSpl: `index=win_security EventCode IN (4625, 4624)
| stats count(eval(EventCode==4625)) as falhas,
        count(eval(EventCode==4624)) as sucessos,
        values(IpAddress) as origens,
        values(LogonType) as tipos
  by TargetUserName, host _time span=5m
| where falhas >= 5`,
    wazuhQuery: `data.win.system.eventID:(4625 OR 4624) AND data.win.eventdata.targetUserName:*`,
    sigmaYaml: `title: Windows Multiple Failed Logons Possible Brute Force
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4625
  condition: selection | count() by TargetUserName > 5
  timeframe: 2m
level: high
tags:
  - attack.credential_access
  - attack.t1110.001`,
    whyUseful:
      'Reduz ruído de erros acidentais individuais e destaca imediatamente se houve sucesso (4624) após rajada de falhas.',
  },
  {
    id: 'det-new-user',
    title: 'Criação de Conta Local + Adição a Grupo Privilegiado (4720 / 4732)',
    mitre: 'T1136.001 · T1098',
    severity: 'Alta',
    splunkSpl: `index=win_security EventCode IN (4720, 4732)
| table _time, host, EventCode, SubjectUserName, TargetUserName, MemberName
| sort - _time`,
    wazuhQuery: `data.win.system.eventID:(4720 OR 4732) AND NOT data.win.eventdata.subjectUserName:"SYSTEM"`,
    sigmaYaml: `title: Local Account Created and Added to Administrators
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection_create:
    EventID: 4720
  selection_group:
    EventID: 4732
    TargetSid: S-1-5-32-544
  condition: selection_create or selection_group
level: high`,
    whyUseful:
      'Identifica rapidamente contas criadas fora de processos formais de IT (persistência típica pós-compromisso).',
  },
  {
    id: 'det-ps-encoded',
    title: 'PowerShell com EncodedCommand ou Ocultação de Janela',
    mitre: 'T1059.001 · T1027',
    severity: 'Alta',
    splunkSpl: `(index=win_security EventCode=4688) OR (index=win_sysmon EventCode=1)
| search CommandLine="*powershell*" (CommandLine="*-enc*" OR CommandLine="*-EncodedCommand*" OR CommandLine="*-w hidden*")
| table _time, host, User, ParentImage, Image, CommandLine`,
    wazuhQuery: `data.win.eventdata.image:*powershell.exe AND data.win.eventdata.commandLine:(*-enc* OR *-EncodedCommand* OR *-hidden*)`,
    sigmaYaml: `title: Suspicious Encoded PowerShell Execution
status: experimental
logsource:
  category: process_creation
  product: windows
detection:
  selection_img:
    Image|endswith: '\\powershell.exe'
  selection_flags:
    CommandLine|contains:
      - ' -enc '
      - ' -EncodedCommand '
      - ' -w hidden '
  condition: selection_img and selection_flags
level: high`,
    whyUseful:
      'Força o analista a descodificar o payload (via Script Block 4104 ou CyberChef) e verificar o processo-pai.',
  },
];

export const USEFUL_DASHBOARD_PANELS = [
  {
    title: '1. Autenticações por Resultado (4625 vs 4624)',
    purpose: 'Série temporal de 5 em 5 min para detetar picos súbitos de falhas de login ou password spraying.',
    avoid: 'Gráfico circular decorativo sem contexto temporal.',
  },
  {
    title: '2. Contas Locais & Alterações de Grupo (4720 / 4732)',
    purpose: 'Tabela enxuta com quem criou (SubjectUserName), conta alvo e grupo alterado.',
    avoid: 'Contagem agregada sem mostrar o nome da conta e o host.',
  },
  {
    title: '3. Top Processos-Pai → Filho Invulgares',
    purpose: 'Pares `ParentImage → Image` (Sysmon 1) raros para apanhar cmd/powershell lançados por apps não esperadas.',
    avoid: 'Lista genérica de "Top 10 processos" dominada por svchost.exe.',
  },
  {
    title: '4. Alertas PowerShell & Script Block (4104)',
    purpose: 'Fila acionável com timestamp, utilizador, argumentos e estado da triagem.',
    avoid: 'Métricas de volume bruto de logs sem ligação a hipóteses de ameaça.',
  },
];

// ---------- STEP 4: SAFE SIMULATIONS ----------
export interface SafeSimulationScenario {
  id: string;
  code: string;
  title: string;
  platform: 'Windows Sandbox' | 'Linux Sandbox';
  mitre: string;
  expectedEvents: string[];
  whatItSimulates: string;
  command: string;
  cleanupCommand: string;
  whatToVerifyInSiem: string[];
}

export const SAFE_SIMULATION_SCENARIOS: SafeSimulationScenario[] = [
  {
    id: 'sim-brute-force',
    code: 'SIM-01',
    title: 'Múltiplas tentativas de login falhadas',
    platform: 'Windows Sandbox',
    mitre: 'T1110.001',
    expectedEvents: ['4625 (6x)', '4624 (opcional se terminar com login correto)'],
    whatItSimulates:
      'Gera 6 falhas de autenticação controladas contra uma conta local de teste inexistente ou com password errada para disparar a regra de brute force.',
    command: `# Executar APENAS na VM Windows isolada (PowerShell)
1..6 | ForEach-Object {
  net use \\\\127.0.0.1\\IPC$ /user:lab_wrong_user "SenhaIncorreta$_" 2>&1 | Out-Null
  Start-Sleep -Seconds 2
}
Write-Host "Simulacao SIM-01 concluida (6 falhas enviadas)."`,
    cleanupCommand: `# Sem alteracoes persistentes no sistema — apenas limpar mapeamentos IPC$ se existirem
net use \\\\127.0.0.1\\IPC$ /delete /y 2>$null`,
    whatToVerifyInSiem: [
      'Confirmar 6 eventos Event ID 4625 em menos de 1 minuto com SubStatus `0xC0000064` (user inexistente) ou `0xC000006A` (password errada).',
      'Verificar se a regra de deteção (`100101` no Wazuh ou query SPL) disparou alerta com severidade Alta.',
    ],
  },
  {
    id: 'sim-new-user',
    code: 'SIM-02',
    title: 'Criação de nova conta local e adição a Administrators',
    platform: 'Windows Sandbox',
    mitre: 'T1136.001 · T1098',
    expectedEvents: ['4720', '4724', '4732', 'Sysmon 1 (net.exe)'],
    whatItSimulates:
      'Simula um atacante (ou erro operacional) criando uma conta local fora do processo formal e concedendo privilégios administrativos.',
    command: `# Executar APENAS na VM Windows isolada (PowerShell como Administrador)
$pw = "LabTemp!2026#Safe"
net user lab_test_soc $pw /add
net localgroup Administrators lab_test_soc /add
net localgroup Administrators`,
    cleanupCommand: `# OBRIGATORIO: remover conta de teste imediatamente apos validar no SIEM
net localgroup Administrators lab_test_soc /delete
net user lab_test_soc /delete`,
    whatToVerifyInSiem: [
      'Correlacionar `4720` (criação) e `4732` (adição ao grupo SID `S-1-5-32-544`) no mesmo minuto.',
      'Identificar que o processo-pai foi `powershell.exe` → `net.exe` → `net1.exe` no Sysmon Event ID 1.',
    ],
  },
  {
    id: 'sim-unusual-proc',
    code: 'SIM-03',
    title: 'Execução de processo invulgar (binário benigno em %TEMP%)',
    platform: 'Windows Sandbox',
    mitre: 'T1036.003 · T1082',
    expectedEvents: ['4688', 'Sysmon 1 (OriginalFileName mismatch)'],
    whatItSimulates:
      'Demonstra como um analista deteta execução de um utilitário legítimo copiado/renomeado para uma pasta de utilizador — técnica inofensiva aqui, pois apenas executa `whoami`.',
    command: `# Executar APENAS na VM Windows isolada (PowerShell)
$dst = "$env:TEMP\\lab_check.exe"
Copy-Item "C:\\Windows\\System32\\whoami.exe" $dst -Force
& $dst /priv`,
    cleanupCommand: `Remove-Item "$env:TEMP\\lab_check.exe" -Force -ErrorAction SilentlyContinue`,
    whatToVerifyInSiem: [
      'No Sysmon ID 1, comparar `Image` (`...\\Temp\\lab_check.exe`) com `OriginalFileName` (`whoami.exe`) — discrepância imediata!',
      'Notar a localização fora de `C:\\Windows\\System32\\`.',
    ],
  },
  {
    id: 'sim-ps-encoded',
    code: 'SIM-04',
    title: 'Atividade PowerShell suspeita mas 100% benigna (-EncodedCommand)',
    platform: 'Windows Sandbox',
    mitre: 'T1059.001 · T1027',
    expectedEvents: ['4688', 'Sysmon 1', 'PowerShell 4104'],
    whatItSimulates:
      'Codifica em Base64 UTF-16LE um simples `Write-Output` inofensivo para aprender a detetar `-EncodedCommand` e descodificá-lo usando o Event ID 4104.',
    command: `# Executar APENAS na VM Windows isolada (PowerShell)
$plain = 'Write-Output "PJ-SCIENCE-LAB-TEST-BENIGNO"'
$b64 = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($plain))
Write-Host "Payload Base64 gerado: $b64"
powershell.exe -NoProfile -EncodedCommand $b64`,
    cleanupCommand: `# Sem ficheiros ou alteracoes persistentes (apenas limpeza de variaveis da sessao)
Remove-Variable plain, b64 -ErrorAction SilentlyContinue`,
    whatToVerifyInSiem: [
      'Confirmar que `4688` / Sysmon `1` captaram a flag `-EncodedCommand`.',
      'Localizar o Event ID `4104` correspondente e confirmar o texto descodificado em claro (`Write-Output "PJ-SCIENCE-LAB-TEST-BENIGNO"`).',
    ],
  },
  {
    id: 'sim-linux-ssh',
    code: 'SIM-05',
    title: 'Bónus Linux: Falhas SSH & criação/remoção de utilizador',
    platform: 'Linux Sandbox',
    mitre: 'T1110.001 · T1136.001',
    expectedEvents: ['auth.log (Failed password)', 'auditd (identity_changes)'],
    whatItSimulates:
      'Valida a recolha de telemetria Linux tentando SSH inválido contra a própria VM e criando/apagando um utilizador temporário.',
    command: `# Executar APENAS na VM Linux isolada
for i in 1 2 3 4 5; do
  ssh -o BatchMode=yes -o ConnectTimeout=2 -o StrictHostKeyChecking=no lab_fake@127.0.0.1 2>/dev/null || true
done
sudo useradd -m -s /bin/bash lab_soc_tmp`,
    cleanupCommand: `sudo userdel -r lab_soc_tmp`,
    whatToVerifyInSiem: [
      'Rever entradas `Failed password for invalid user lab_fake` em `/var/log/auth.log`.',
      'Rever evento `auditd` com chave `identity_changes` ao correr `useradd`.',
    ],
  },
];

// ---------- STEP 5: EXAMINE THE ALERT (INTERACTIVE) ----------
export interface AlertTimelineEvent {
  id: string;
  time: string;
  eventId: string;
  source: 'Security' | 'Sysmon' | 'PowerShell';
  severity: 'info' | 'medium' | 'high';
  summary: string;
  host: string;
  user: string;
  process: string;
  raw: Record<string, string | number>;
}

export interface AlertInvestigationCase {
  id: string;
  alertName: string;
  detectedAt: string;
  severity: 'Alta' | 'Média';
  ruleId: string;
  mitre: string;
  briefing: string;
  timeline: AlertTimelineEvent[];
  referenceAnswers: {
    q1Host: string;
    q2User: string;
    q3Process: string;
    q4Before: string;
    q5After: string;
    q6Verdict: string;
  };
}

export const INVESTIGATION_QUESTIONS = [
  { key: 'q1Host', num: '1', label: 'Que anfitrião (host) originou o evento?' },
  { key: 'q2User', num: '2', label: 'Que utilizador esteve envolvido?' },
  { key: 'q3Process', num: '3', label: 'Que atividade ou processo iniciou o evento?' },
  { key: 'q4Before', num: '4', label: 'O que ocorreu ANTES do evento?' },
  { key: 'q5After', num: '5', label: 'O que aconteceu DEPOIS do evento?' },
  { key: 'q6Verdict', num: '6', label: 'O comportamento é normal ou suspeito? (justifique)' },
] as const;

export const ALERT_CASES: AlertInvestigationCase[] = [
  {
    id: 'case-ps-encoded',
    alertName: 'PowerShell com EncodedCommand após Rajada de Falhas de Login',
    detectedAt: '2026-12-28T10:25:14Z',
    severity: 'Alta',
    ruleId: '100103 (Wazuh) / SIGMA-PS-ENC',
    mitre: 'T1059.001 · T1027 · T1136.001',
    briefing:
      'O SIEM disparou um alerta de severidade Alta quando o host `WIN11-LAB01` executou `powershell.exe -EncodedCommand`. Analise os eventos antes e depois na timeline abaixo antes de tirar conclusões.',
    timeline: [
      {
        id: 'ev1',
        time: '10:17:04Z',
        eventId: '4625',
        source: 'Security',
        severity: 'medium',
        summary: 'Falha de logon (SubStatus 0xC000006A — password incorreta) para conta analista (6x em 40s)',
        host: 'WIN11-LAB01.lab.local',
        user: 'analista',
        process: 'C:\\Windows\\System32\\net.exe',
        raw: { EventID: 4625, IpAddress: '192.168.56.20', LogonType: 3, SubStatus: '0xC000006A', Count: 6 },
      },
      {
        id: 'ev2',
        time: '10:18:42Z',
        eventId: '4624',
        source: 'Security',
        severity: 'info',
        summary: 'Logon bem-sucedido (LogonType 3 / NTLM) para conta analista a partir de 192.168.56.20',
        host: 'WIN11-LAB01.lab.local',
        user: 'analista',
        process: 'NtLmSsp',
        raw: { EventID: 4624, IpAddress: '192.168.56.20', LogonType: 3, TargetLogonId: '0x1a9f4c' },
      },
      {
        id: 'ev3',
        time: '10:25:14Z',
        eventId: 'Sysmon 1',
        source: 'Sysmon',
        severity: 'high',
        summary: 'ALERTA: cmd.exe → powershell.exe -NoProfile -EncodedCommand (payload Base64)',
        host: 'WIN11-LAB01.lab.local',
        user: 'WIN11-LAB01\\analista',
        process: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
        raw: {
          EventID: 1,
          ParentImage: 'C:\\Windows\\System32\\cmd.exe',
          CommandLine:
            'powershell.exe -NoProfile -EncodedCommand VwByAGkAdABlAC0ATwB1AHQAcAB1AHQAIAAiAFAASgAtAFMAQwBJAEUATgBDAEUALQBMAEEAQgAtAFQARQBTAFQAIgA=',
          IntegrityLevel: 'High',
        },
      },
      {
        id: 'ev4',
        time: '10:25:14Z',
        eventId: '4104',
        source: 'PowerShell',
        severity: 'medium',
        summary: 'Script Block descodificado: Write-Output "PJ-SCIENCE-LAB-TEST"',
        host: 'WIN11-LAB01.lab.local',
        user: 'WIN11-LAB01\\analista',
        process: 'powershell.exe',
        raw: {
          EventID: 4104,
          MessageNumber: 1,
          ScriptBlockText: 'Write-Output "PJ-SCIENCE-LAB-TEST"',
        },
      },
      {
        id: 'ev5',
        time: '10:26:10Z',
        eventId: '4720',
        source: 'Security',
        severity: 'high',
        summary: 'Nova conta local criada: lab_backup_svc (por analista)',
        host: 'WIN11-LAB01.lab.local',
        user: 'analista',
        process: 'net.exe',
        raw: { EventID: 4720, SubjectUserName: 'analista', TargetUserName: 'lab_backup_svc' },
      },
      {
        id: 'ev6',
        time: '10:26:12Z',
        eventId: '4732',
        source: 'Security',
        severity: 'high',
        summary: 'lab_backup_svc adicionada ao grupo Administrators (SID S-1-5-32-544)',
        host: 'WIN11-LAB01.lab.local',
        user: 'analista',
        process: 'net1.exe',
        raw: { EventID: 4732, MemberName: 'lab_backup_svc', TargetSid: 'S-1-5-32-544' },
      },
    ],
    referenceAnswers: {
      q1Host: 'WIN11-LAB01.lab.local (com origem de rede prévia em 192.168.56.20).',
      q2User: 'analista (sessão elevada IntegrityLevel High), criando posteriormente a conta lab_backup_svc.',
      q3Process: 'cmd.exe iniciou powershell.exe com a flag -NoProfile -EncodedCommand.',
      q4Before: 'Ocorreram 6 falhas de logon (4625, 0xC000006A) seguidas de um logon com sucesso Type 3 (4624) de 192.168.56.20.',
      q5After: 'Script Block 4104 revelou apenas um Write-Output de teste, mas 56 segundos depois a conta lab_backup_svc foi criada (4720) e adicionada a Administrators (4732).',
      q6Verdict: 'SUSPEITO (Verdadeiro Positivo de cadeia de ataque simulada em lab): embora o comando PowerShell codificado fosse benigno, o padrão completo (brute force → logon → EncodedCommand → persistência admin) deve ser tratado como incidente real até confirmação de autorização.',
    },
  },
  {
    id: 'case-renamed-bin',
    alertName: 'Execução de Utilitário Sistema Renomeado em %TEMP%',
    detectedAt: '2026-12-28T14:09:31Z',
    severity: 'Média',
    ruleId: 'SYSMON-MASQUERADE-01',
    mitre: 'T1036.003 · T1082',
    briefing:
      'Um evento Sysmon Event ID 1 reportou discrepância entre o nome do ficheiro no disco e o metadado `OriginalFileName` numa pasta temporária.',
    timeline: [
      {
        id: 'rb1',
        time: '14:09:20Z',
        eventId: 'Sysmon 11',
        source: 'Sysmon',
        severity: 'medium',
        summary: 'FileCreate: C:\\Users\\analista\\AppData\\Local\\Temp\\lab_check.exe',
        host: 'WIN11-LAB01.lab.local',
        user: 'WIN11-LAB01\\analista',
        process: 'powershell.exe',
        raw: { EventID: 11, TargetFilename: 'C:\\Users\\analista\\AppData\\Local\\Temp\\lab_check.exe' },
      },
      {
        id: 'rb2',
        time: '14:09:31Z',
        eventId: 'Sysmon 1',
        source: 'Sysmon',
        severity: 'medium',
        summary: 'ALERTA: lab_check.exe executado com OriginalFileName=whoami.exe (/priv)',
        host: 'WIN11-LAB01.lab.local',
        user: 'WIN11-LAB01\\analista',
        process: 'C:\\Users\\analista\\AppData\\Local\\Temp\\lab_check.exe',
        raw: { EventID: 1, OriginalFileName: 'whoami.exe', CommandLine: 'lab_check.exe /priv', ParentImage: 'powershell.exe' },
      },
    ],
    referenceAnswers: {
      q1Host: 'WIN11-LAB01.lab.local.',
      q2User: 'WIN11-LAB01\\analista.',
      q3Process: 'powershell.exe copiou e executou lab_check.exe (OriginalFileName: whoami.exe) com /priv.',
      q4Before: 'Evento Sysmon 11 registou a criação do executável em AppData\\Local\\Temp 11 segundos antes.',
      q5After: 'Nenhum evento subsequente de persistência ou ligação externa (confirmar se não existem mais Sysmon 3/11).',
      q6Verdict: 'SUSPEITO (técnica T1036.003 Masquerading): mesmo sendo apenas o whoami.exe benigno, copiar binários de sistema para %TEMP% para enumerar privilégios não é comportamento típico de utilizador comum.',
    },
  },
];

// ---------- STEP 6: INCIDENT REPORT ----------
export interface IncidentReportData {
  alertName: string;
  detectionTime: string;
  affectedHost: string;
  userInvolved: string;
  correlatedEvidence: string;
  investigationSteps: string;
  results: string;
  conclusion: string;
  nextRecommendedStep: string;
  verdict: 'Verdadeiro Positivo (Simulação Lab)' | 'Verdadeiro Positivo (Incidente Real)' | 'Falso Positivo' | 'Benigno / Autorizado';
}

export const EMPTY_INCIDENT_REPORT: IncidentReportData = {
  alertName: '',
  detectionTime: '',
  affectedHost: '',
  userInvolved: '',
  correlatedEvidence: '',
  investigationSteps: '',
  results: '',
  conclusion: '',
  nextRecommendedStep: '',
  verdict: 'Verdadeiro Positivo (Simulação Lab)',
};

export const EXAMPLE_INCIDENT_REPORT: IncidentReportData = {
  alertName: 'PowerShell com EncodedCommand após Rajada de Falhas de Login',
  detectionTime: '2026-12-28T10:25:14Z (UTC)',
  affectedHost: 'WIN11-LAB01.lab.local (192.168.56.10)',
  userInvolved: 'analista (origem 192.168.56.20) → criação de lab_backup_svc',
  correlatedEvidence: `- Event ID 4625 (6x, 10:17:04Z–10:17:44Z): SubStatus 0xC000006A, IpAddress 192.168.56.20, LogonType 3.
- Event ID 4624 (10:18:42Z): Logon bem-sucedido NTLM Type 3 para "analista" (TargetLogonId 0x1a9f4c).
- Sysmon Event ID 1 (10:25:14Z): cmd.exe -> powershell.exe -NoProfile -EncodedCommand (IntegrityLevel: High).
- Event ID 4104 (10:25:14Z): Script Block descodificado -> Write-Output "PJ-SCIENCE-LAB-TEST".
- Event ID 4720 (10:26:10Z) e 4732 (10:26:12Z): Criação e adição de "lab_backup_svc" a Administrators (S-1-5-32-544).`,
  investigationSteps: `1. Validada a severidade do alerta Wazuh 100103 (T1059.001) e identificado o host WIN11-LAB01.
2. Analisada a janela temporal de ±10 minutos antes e depois da execução PowerShell.
3. Identificadas 6 falhas de autenticação prévias (4625) seguidas de logon bem-sucedido (4624) do IP 192.168.56.20.
4. Descodificado o Script Block no Event ID 4104 confirmando texto de teste benigno (PJ-SCIENCE-LAB-TEST).
5. Detetada persistência pós-execução: criação da conta local lab_backup_svc e elevação a Administrators.`,
  results:
    'Confirmada uma sequência completa de brute force → acesso autenticado → execução codificada → persistência administrativa em ambiente de laboratório isolado (sem exfiltração nem tráfego externo).',
  conclusion:
    'Verdadeiro Positivo (Simulação Lab). Embora o payload PowerShell fosse inofensivo, a cadeia correlacionada reproduz TTPs reais de intrusão (T1110.001, T1059.001, T1136.001).',
  nextRecommendedStep:
    '1. Remover a conta de teste lab_backup_svc e reverter a VM para o snapshot limpo.\n2. Ajustar a regra de correlação no SIEM para elevar severidade automaticamente quando 4720/4732 ocorrer até 15 min após 4625/4624.\n3. Confirmar bloqueio de NTLM Type 3 entre estações em redes reais e exigir MFA.',
  verdict: 'Verdadeiro Positivo (Simulação Lab)',
};

export function formatIncidentReportMarkdown(r: IncidentReportData): string {
  return `# Relatório de Investigação de Incidente SOC

| Campo | Detalhe |
| :--- | :--- |
| **Nome do Alerta** | ${r.alertName || 'N/D'} |
| **Data/Hora de Deteção** | ${r.detectionTime || 'N/D'} |
| **Anfitrião Afetado** | ${r.affectedHost || 'N/D'} |
| **Utilizador Envolvido** | ${r.userInvolved || 'N/D'} |
| **Classificação / Veredito** | ${r.verdict} |

## 1. Evidências de Logs Correlacionados
${r.correlatedEvidence || '_Por preencher._'}

## 2. Passos da Investigação
${r.investigationSteps || '_Por preencher._'}

## 3. Resultados
${r.results || '_Por preencher._'}

## 4. Conclusão
${r.conclusion || '_Por preencher._'}

## 5. Próximo Passo Recomendado
${r.nextRecommendedStep || '_Por preencher._'}
`;
}

// ---------- STEP 7: GITHUB PORTFOLIO ----------
export const GITHUB_REPO_TREE = `soc-siem-lab-portfolio/
├── README.md                       # Resumo do projeto, arquitetura, ferramentas e resultados
├── SECURITY.md                     # Aviso ético, isolamento sandbox e política de sanitização
├── .gitignore                      # Bloqueia .evtx reais, PCAPs, credenciais e volumes Docker
├── architecture/
│   └── lab-topology.png            # Diagrama de rede Host-Only (192.168.56.0/24)
├── setup/
│   ├── windows-audit-sysmon.ps1    # Políticas auditpol + CmdLine + Script Block + Sysmon
│   ├── linux-auditd-rules.sh       # Regras auditd e syslog
│   ├── wazuh-docker-notes.md       # Como levantar o SIEM em 10 minutos
│   └── splunk-inputs.conf          # Configuração do Universal Forwarder
├── detections/
│   ├── wazuh-local-rules.xml       # Regras customizadas (100101–100103)
│   ├── splunk-queries.spl          # Pesquisas SPL comentadas
│   └── sigma/
│       └── ps-encoded-command.yml  # Regra Sigma agnóstica de SIEM
├── sample-logs/                    # Logs ANONIMIZADOS em JSON/TXT (nunca dados reais!)
│   ├── win-4625-bruteforce.json
│   ├── win-4720-new-user.json
│   └── sysmon-ps-encoded.json
├── screenshots/                    # Capturas recortadas e sem IPs/nomes pessoais
│   ├── 01-siem-dashboard.png
│   └── 02-alert-timeline.png
├── reports/                        # Relatórios de investigação (Markdown)
│   ├── INC-001-bruteforce-ps.md
│   └── INC-002-masquerading.md
└── lessons-learned.md              # Falsos positivos, lacunas e melhorias futuras`;

export const GITHUB_README_TEMPLATE = `# SOC Home Lab — Recolha de Logs, Deteção & Investigação em SIEM

> Laboratório prático isolado construído para demonstrar competências de recolha de telemetria Windows/Linux, engenharia de deteção (Wazuh/Splunk/Sigma), simulação controlada e investigação de alertas com relatórios de incidente.

## Resumo do Projeto
Este repositório documenta a construção ponta a ponta de um laboratório SOC económico e reproduzível:
- Ingestão de eventos **Windows Security** (\`4624\`, \`4625\`, \`4688\`, \`4720\`, \`4732\`), **Sysmon** (\`1\`, \`3\`, \`11\`), **PowerShell** (\`4104\`) e **Linux** (\`auth.log\`, \`auditd\`).
- Regras de deteção customizadas alinhadas a **MITRE ATT&CK**.
- Simulações seguras e não destrutivas em rede *Host-Only*.
- **2 relatórios completos de investigação** documentando evidências e recomendações.

## Arquitetura do Laboratório
- **Rede isolada:** Host-Only \`192.168.56.0/24\` (sem bridge para rede doméstica).
- **Windows 11 Eval (\`192.168.56.10\`):** Sysmon + Audit Policies + Wazuh Agent / Splunk UF.
- **Ubuntu Server 24.04 (\`192.168.56.20\`):** Wazuh Single-Node (Docker) ou Splunk Enterprise + \`auditd\`.

*(Inserir diagrama: \`![Arquitetura](architecture/lab-topology.png)\`)*

## Ferramentas Utilizadas
- VirtualBox / VMware (snapshots limpos)
- Wazuh 4.x **ou** Splunk Enterprise (Free/Trial)
- Microsoft Sysinternals Sysmon
- Sigma CLI / regras YAML
- Markdown / Obsidian (caderno de investigação)

## Instruções de Configuração
Consulte a pasta [\`setup/\`](setup/) para os scripts completos de preparação do Windows, Linux e SIEM.

## Lógica de Deteção
| Regra | Eventos | MITRE | Ficheiro |
| :--- | :--- | :--- | :--- |
| Brute Force Login | \`4625\` (>= 5 / 2 min) → \`4624\` | \`T1110.001\` | [\`detections/\`](detections/) |
| Persistência Conta Local | \`4720\` + \`4732\` (SID \`544\`) | \`T1136.001\` | [\`detections/\`](detections/) |
| PowerShell Ofuscado | Sysmon \`1\` + \`4104\` | \`T1059.001\` | [\`detections/\`](detections/) |

## Relatórios de Investigação & Capturas
- [\`reports/INC-001-bruteforce-ps.md\`](reports/INC-001-bruteforce-ps.md)
- [\`reports/INC-002-masquerading.md\`](reports/INC-002-masquerading.md)
- Capturas sanitizadas em [\`screenshots/\`](screenshots/) e logs anonimizados em [\`sample-logs/\`](sample-logs/).

## O que Aprendemos (Lessons Learned)
- Sem ativar \`CommandLine\` no Event ID \`4688\` nem \`4104\`, alertas de PowerShell perdem quase todo o contexto.
- Dashboards úteis priorizam séries temporais e correlação de utilizador/processo, não gráficos decorativos.
- Investigar um alerta exige sempre analisar **antes** e **depois** do evento disparador.

## Aviso Ético
Todas as simulações foram executadas exclusivamente em máquinas virtuais isoladas sob controlo próprio. Nenhum dado pessoal, credencial ou IP real é exposto neste repositório.`;

export const GITHUB_GITIGNORE = `# Ficheiros binarios ou grandes de laboratorio
*.evtx
*.pcap
*.pcapng
*.vmdk
*.vdi
*.ova

# Segredos, chaves e configuracoes locais
.env
*.env
*.key
*.pem
*secret*
*password*

# Volumes e caches temporarios
wazuh-docker/
splunk_data/
.DS_Store
Thumbs.db`;

export const GITHUB_CHECKLIST = [
  'Resumo do projeto claro logo no início do README.md (objetivo, o que prova e como reproduzir).',
  'Diagrama da arquitetura do laboratório (rede Host-Only e fluxos de logs).',
  'Lista de ferramentas utilizadas e versões exatas.',
  'Instruções de instalação passo a passo (`setup/`) reproduzíveis por terceiros.',
  'Lógica de deteção comentada (XML Wazuh / SPL Splunk / YAML Sigma + mapeamento MITRE).',
  'Capturas de ecrã legíveis e recortadas (sem barra pessoal, emails ou IPs públicos).',
  'Amostras de logs anonimizadas em `sample-logs/` (substituir usernames/domínios pessoais).',
  'Pelo menos 1–2 relatórios completos de investigação em `reports/`.',
  'Secção "O que aprendemos" com falsos positivos encontrados e próximas melhorias.',
];
