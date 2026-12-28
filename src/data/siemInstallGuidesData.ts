import { CodeLanguage } from '../types/knowledge';

export interface SiemGuideStep {
  phase: 'Instalar' | 'Configurar' | 'Ligar Agentes' | 'Executar & Validar';
  title: string;
  summary: string;
  expectedOutcome: string;
  snippets: Array<{
    title: string;
    language: CodeLanguage;
    code: string;
    explanation?: string;
  }>;
  troubleshooting?: Array<{
    issue: string;
    fix: string;
  }>;
}

export interface SiemPortRow {
  port: string;
  protocol: string;
  direction: string;
  purpose: string;
}

export const SIEM_COMPARISON_ROWS = [
  {
    feature: 'Licença & Custo',
    wazuh: '100% Open-Source (gratuito, sem limite diário de ingestão)',
    splunk: 'Trial Enterprise 60 dias → depois Free (500 MB/dia, sem alertas nativos)',
  },
  {
    feature: 'RAM Recomendada (VM Linux)',
    wazuh: '4–6 GB RAM (single-node Docker com OpenSearch)',
    splunk: '3–4 GB RAM (excelente em máquinas mais leves)',
  },
  {
    feature: 'Portas Principais',
    wazuh: '443 (Dashboard), 1514 (Logs), 1515 (Registo), 55000 (API)',
    splunk: '8000 (Web UI), 9997 (Forwarders), 8089 (Gestão/API)',
  },
  {
    feature: 'Linguagem de Pesquisa & Regras',
    wazuh: 'OpenSearch/DQL + XML (local_rules.xml) + decoders',
    splunk: 'SPL (Search Processing Language) — padrão muito pedido em entrevistas SOC',
  },
  {
    feature: 'Melhor Estratégia no Mini SOC',
    wazuh: 'Ótimo para SIEM completo, FIM, SCA e alertas contínuos sem expirar',
    splunk: 'Ótimo para treinar SPL, dashboards e pesquisas rápidas com forwarder',
  },
];

export const COMMON_LINUX_PREP_SNIPPET = `# Executar na VM Linux Ubuntu Server 24.04 LTS (192.168.56.20)
# 1. Atualizar sistema e instalar utilitarios essenciais
sudo apt-get update && sudo apt-get upgrade -y
sudo apt-get install -y curl wget git jq ufw ca-certificates apt-transport-https

# 2. Confirmar IP da interface Host-Only (substituir enp0s8 se necessario)
ip -br addr

# 3. Verificar RAM e disco livre (Wazuh: >= 4 GB RAM, >= 50 GB disco | Splunk: >= 3 GB RAM)
free -h && df -h /

# 4. Ativar firewall UFW permitindo trafego apenas da rede Host-Only do lab
sudo ufw allow 22/tcp
sudo ufw allow from 192.168.56.0/24 to any port 443 proto tcp    # Wazuh Dashboard
sudo ufw allow from 192.168.56.0/24 to any port 1514 proto tcp   # Wazuh Agent logs
sudo ufw allow from 192.168.56.0/24 to any port 1515 proto tcp   # Wazuh Agent enrollment
sudo ufw allow from 192.168.56.0/24 to any port 8000 proto tcp   # Splunk Web UI
sudo ufw allow from 192.168.56.0/24 to any port 9997 proto tcp   # Splunk Forwarder receiving
sudo ufw --force enable && sudo ufw status verbose`;

export const WAZUH_PORTS: SiemPortRow[] = [
  { port: '443', protocol: 'TCP', direction: 'Browser → SIEM', purpose: 'Wazuh Dashboard (interface web HTTPS)' },
  { port: '1514', protocol: 'TCP', direction: 'Agentes → SIEM', purpose: 'Envio contínuo de eventos de segurança (cifrado)' },
  { port: '1515', protocol: 'TCP', direction: 'Agentes → SIEM', purpose: 'Registo inicial (enrollment) de novos agentes' },
  { port: '55000', protocol: 'TCP', direction: 'Interno / API', purpose: 'REST API do Wazuh Manager (autenticação JWT)' },
];

export const WAZUH_GUIDE_STEPS: SiemGuideStep[] = [
  {
    phase: 'Instalar',
    title: 'Instalar o Wazuh 4.x na VM Ubuntu 24.04 (Docker ou All-in-One)',
    summary:
      'Pode escolher a Opção A (Docker Compose, ideal para ligar/desligar e atualizar facilmente) ou a Opção B (script oficial All-in-One nativo, se não quiser instalar Docker).',
    expectedOutcome:
      'Os três componentes (Wazuh Indexer, Wazuh Manager e Wazuh Dashboard) ficam ativos e acessíveis em https://192.168.56.20.',
    snippets: [
      {
        title: 'Opção A — Instalar via Docker Compose (recomendado)',
        language: 'bash',
        code: `# 1. Instalar Docker Engine + Compose v2 (caso ainda nao existam)
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker "$USER"
newgrp docker

# 2. Obrigatorio para o Wazuh Indexer (OpenSearch): aumentar vm.max_map_count
sudo sysctl -w vm.max_map_count=262144
echo "vm.max_map_count=262144" | sudo tee -a /etc/sysctl.conf

# 3. Clonar stack oficial single-node (ajustar tag para a ultima 4.9.x/4.x estavel se desejar)
git clone https://github.com/wazuh/wazuh-docker.git -b v4.9.2
cd wazuh-docker/single-node

# 4. Gerar certificados TLS internos e arrancar o SIEM
docker compose -f generate-indexer-certs.yml run --rm generator
docker compose up -d`,
        explanation:
          'A primeira execução demora cerca de 2 a 4 minutos enquanto o OpenSearch inicializa os índices internos.',
      },
      {
        title: 'Opção B — Instalação Nativa All-in-One (sem Docker)',
        language: 'bash',
        code: `# Executar na VM Ubuntu limpa com >= 4 GB RAM
curl -sO https://packages.wazuh.com/4.9/wazuh-install.sh
sudo bash ./wazuh-install.sh -a

# No final serao mostrados o utilizador admin e uma password aleatoria forte.
# Guardar uma copia segura fora do Git:
sudo tar -O -xvf wazuh-install-files.tar wazuh-install-files/wazuh-passwords.txt | head -n 30`,
        explanation:
          'O instalador nativo instala tudo diretamente no systemd (wazuh-manager, wazuh-indexer, wazuh-dashboard).',
      },
    ],
  },
  {
    phase: 'Configurar',
    title: 'Aceder ao Dashboard, trocar passwords e criar regras customizadas',
    summary:
      'No modo Docker, a credencial inicial é admin / SecretPassword — altere-a imediatamente. De seguida, adicione regras customizadas para brute force (4625), nova conta local (4720) e PowerShell ofuscado.',
    expectedOutcome:
      'Login bem-sucedido no Wazuh Dashboard e regras 100101–100103 validadas sem erros de sintaxe.',
    snippets: [
      {
        title: 'Acesso inicial e adição de regras customizadas (local_rules.xml)',
        language: 'text',
        code: `<!-- Docker: copiar/editar em single-node/config/wazuh_cluster/local_rules.xml -->
<!-- Nativo: editar /var/ossec/etc/rules/local_rules.xml -->
<group name="soc_lab,windows_detections,">

  <rule id="100101" level="10" frequency="5" timeframe="120">
    <if_matched_sid>60122</if_matched_sid>
    <same_field>win.eventdata.targetUserName</same_field>
    <description>Mini SOC: Multiplas falhas de login Windows (4625)</description>
    <mitre><id>T1110.001</id></mitre>
  </rule>

  <rule id="100102" level="8">
    <if_sid>60109</if_sid>
    <field name="win.system.eventID">^4720$</field>
    <description>Mini SOC: Nova conta local criada (4720)</description>
    <mitre><id>T1136.001</id></mitre>
  </rule>

  <rule id="100103" level="10">
    <if_group>sysmon_event1</if_group>
    <field name="win.eventdata.image" type="pcre2">(?i)powershell\\.exe$</field>
    <field name="win.eventdata.commandLine" type="pcre2">(?i)(-enc|-encodedcommand|-w\\s+hidden)</field>
    <description>Mini SOC: PowerShell com EncodedCommand ou janela oculta</description>
    <mitre><id>T1059.001</id></mitre>
  </rule>

</group>`,
      },
      {
        title: 'Reiniciar o Manager e validar sintaxe das regras',
        language: 'bash',
        code: `# Docker:
docker compose -f ~/wazuh-docker/single-node/docker-compose.yml restart wazuh.manager
docker exec -it single-node-wazuh.manager-1 /var/ossec/bin/wazuh-analysisd -t

# Instalacao nativa:
sudo systemctl restart wazuh-manager
sudo /var/ossec/bin/wazuh-analysisd -t`,
        explanation: 'O comando wazuh-analysisd -t confirma que o XML não tem erros antes de colocar as regras em produção.',
      },
    ],
  },
  {
    phase: 'Ligar Agentes',
    title: 'Instalar e configurar o Wazuh Agent no Windows e no Linux',
    summary:
      'Registe a VM Windows (com canais Security, Sysmon e PowerShell 4104) e, se desejar, uma VM Linux para monitorizar SSH e sudo.',
    expectedOutcome:
      'Ambos os endpoints aparecem com estado Active no menu Endpoints → Summary do Wazuh Dashboard.',
    snippets: [
      {
        title: 'Windows VM (PowerShell Admin) — Instalar Agente MSI e apontar para 192.168.56.20',
        language: 'powershell',
        code: `# 1. Descarregar instalador oficial Wazuh Agent Windows
Invoke-WebRequest -Uri "https://packages.wazuh.com/4.x/windows/wazuh-agent-4.9.2-1.msi" -OutFile "$env:TEMP\\wazuh-agent.msi"

# 2. Instalar silenciosamente registando no Manager (192.168.56.20)
msiexec.exe /i "$env:TEMP\\wazuh-agent.msi" /q WAZUH_MANAGER="192.168.56.20" WAZUH_AGENT_NAME="WIN11-LAB01" WAZUH_REGISTRATION_SERVER="192.168.56.20"

# 3. Iniciar o servico
Start-Service WazuhSvc
Get-Service WazuhSvc`,
      },
      {
        title: 'Windows VM — Adicionar Sysmon e PowerShell Operational ao ossec.conf',
        language: 'text',
        code: `<!-- Abrir como Admin: C:\\Program Files (x86)\\ossec-agent\\ossec.conf -->
<!-- Inserir dentro da tag <ossec_config> -->
<localfile>
  <location>Microsoft-Windows-Sysmon/Operational</location>
  <log_format>eventchannel</log_format>
</localfile>

<localfile>
  <location>Microsoft-Windows-PowerShell/Operational</location>
  <log_format>eventchannel</log_format>
  <query>Event/System[EventID=4104]</query>
</localfile>

<!-- Depois reiniciar no PowerShell Admin: Restart-Service WazuhSvc -->`,
      },
      {
        title: 'Linux VM (Ubuntu) — Instalar Agente .deb',
        language: 'bash',
        code: `wget https://packages.wazuh.com/4.x/apt/pool/main/w/wazuh-agent/wazuh-agent_4.9.2-1_amd64.deb
sudo WAZUH_MANAGER="192.168.56.20" WAZUH_AGENT_NAME="UBUNTU-ENDPOINT01" dpkg -i ./wazuh-agent_4.9.2-1_amd64.deb
sudo systemctl daemon-reload
sudo systemctl enable --now wazuh-agent
sudo systemctl status wazuh-agent --no-pager`,
      },
    ],
  },
  {
    phase: 'Executar & Validar',
    title: 'Operação diária, teste de ingestão e resolução de erros comuns',
    summary:
      'Use estes comandos para arrancar/parar o laboratório entre sessões de estudo, confirmar agentes ativos e resolver os 4 problemas mais frequentes.',
    expectedOutcome:
      'Agente WIN11-LAB01 com estado Active e eventos visíveis em Threat Hunting → Events após gerar um teste.',
    snippets: [
      {
        title: 'Comandos de controlo e validação rápida (Wazuh Manager)',
        language: 'bash',
        code: `# Docker — Ver estado dos 3 contentores, parar e retomar
cd ~/wazuh-docker/single-node
docker compose ps
docker exec -it single-node-wazuh.manager-1 /var/ossec/bin/agent_control -l

# Testar envio de log pela VM Linux e procurar no Dashboard:
logger -p auth.warning "MINI-SOC-WAZUH-TESTE-01"

# Para poupar RAM ao terminar a sessao:
docker compose stop    # mantem dados; para retomar: docker compose start`,
      },
    ],
    troubleshooting: [
      {
        issue: 'Contentor wazuh.indexer sai logo após arrancar',
        fix: 'Falta definir vm.max_map_count=262144 no host Linux ou a VM tem menos de 4 GB de RAM livre.',
      },
      {
        issue: 'Agente Windows aparece "Never connected" ou "Disconnected"',
        fix: 'Confirmar que as portas TCP 1514 e 1515 estão abertas no UFW da VM Linux e que ambas as VMs estão na mesma rede Host-Only 192.168.56.0/24.',
      },
      {
        issue: 'Aviso de certificado inseguro no browser',
        fix: 'Normal em laboratório porque o TLS usa CA auto-assinada interna; confirme que o endereço é exatamente https://192.168.56.20.',
      },
      {
        issue: 'Sysmon gera eventos mas não aparecem no Wazuh',
        fix: 'Confirmar se <log_format>eventchannel</log_format> foi adicionado ao ossec.conf e se o serviço WazuhSvc foi reiniciado.',
      },
    ],
  },
];

export const WAZUH_CHECKLIST = [
  'vm.max_map_count=262144 aplicado e VM Ubuntu com >= 4 GB RAM.',
  'Wazuh Dashboard acessível em https://192.168.56.20 e password inicial alterada.',
  'Regras 100101–100103 validadas com wazuh-analysisd -t.',
  'Agente Windows (WIN11-LAB01) ligado, com Sysmon e PowerShell 4104 ativos.',
  'Estado Active confirmado em agent_control -l e primeiro evento teste visível.',
];

// ============== SPLUNK ENTERPRISE ==============
export const SPLUNK_PORTS: SiemPortRow[] = [
  { port: '8000', protocol: 'TCP', direction: 'Browser → SIEM', purpose: 'Splunk Web UI (pesquisa SPL e dashboards)' },
  { port: '9997', protocol: 'TCP', direction: 'Forwarder → SIEM', purpose: 'Receção de logs enviados pelo Universal Forwarder' },
  { port: '8089', protocol: 'TCP', direction: 'Gestão / CLI', purpose: 'API REST de gestão e CLI splunkd' },
];

export const SPLUNK_GUIDE_STEPS: SiemGuideStep[] = [
  {
    phase: 'Instalar',
    title: 'Instalar o Splunk Enterprise (Trial 60 dias / Free) no Ubuntu 24.04',
    summary:
      'Descarregue o pacote oficial .tgz ou .deb no portal splunk.com (conta gratuita necessária para o download). Depois dos 60 dias de Trial, pode mudar para licença Free (500 MB/dia, sem alertas agendados).',
    expectedOutcome:
      'Serviço splunkd ativo no arranque do sistema e interface web acessível em http://192.168.56.20:8000.',
    snippets: [
      {
        title: 'Instalação via pacote .deb ou .tgz oficial (Ubuntu 24.04)',
        language: 'bash',
        code: `# Opcao 1 (se descarregou o ficheiro .deb para ~/):
sudo dpkg -i ~/splunk-9.*-linux-amd64.deb

# Opcao 2 (se descarregou o pacote .tgz):
# sudo tar -xzf ~/splunk-9.*-Linux-x86_64.tgz -C /opt

# 1. Primeiro arranque — aceitar licenca e definir utilizador/password admin
sudo /opt/splunk/bin/splunk start --accept-license --answer-yes

# 2. Ativar arranque automatico com o systemd
sudo /opt/splunk/bin/splunk enable boot-start -systemd-managed 1

# 3. Confirmar estado e porta web 8000
sudo /opt/splunk/bin/splunk status
ss -tlnp | grep -E "8000|8089"`,
        explanation:
          'Aceda no browser da sua rede de laboratório a http://192.168.56.20:8000 com o utilizador admin criado no passo 1.',
      },
    ],
  },
  {
    phase: 'Configurar',
    title: 'Ativar porta de receção 9997 e criar índices organizados',
    summary:
      'Separar logs por índice facilita pesquisas rápidas, evita misturar eventos Linux/Windows e simplifica a limpeza de dados de teste.',
    expectedOutcome:
      'Porta 9997 em escuta e índices win_security, win_sysmon, win_powershell e linux_auth prontos a receber dados.',
    snippets: [
      {
        title: 'Ativar Receiving (9997) e criar índices por CLI',
        language: 'bash',
        code: `# 1. Ativar rececao de logs na porta TCP 9997 (vai pedir login admin do Splunk)
sudo /opt/splunk/bin/splunk enable listen 9997

# 2. Criar indices separados para o Mini SOC
for idx in win_security win_sysmon win_powershell linux_auth; do
  sudo /opt/splunk/bin/splunk add index "$idx"
done

# 3. Confirmar que a porta 9997 esta a escutar
ss -tlnp | grep 9997`,
        explanation:
          'Também pode fazer exatamente o mesmo pela Web UI em Settings → Forwarding and receiving → Configure receiving e Settings → Indexes.',
      },
    ],
  },
  {
    phase: 'Ligar Agentes',
    title: 'Instalar o Splunk Universal Forwarder (Windows e Linux)',
    summary:
      'O Universal Forwarder (UF) é o agente leve que lê os logs locais e os envia para a porta 9997 do servidor Splunk. Filtrar apenas os Event IDs importantes poupa a quota diária de 500 MB.',
    expectedOutcome:
      'O Windows e o Linux enviam logs contínuos para os respetivos índices no Splunk.',
    snippets: [
      {
        title: 'Windows VM — Instalar UF e configurar inputs.conf / outputs.conf',
        language: 'ini',
        code: `; 1. Descarregar o MSI oficial "Splunk Universal Forwarder" em splunk.com
;    Durante o assistente, indicar Receiving Indexer: 192.168.56.20 | Porta: 9997

; 2. Criar C:\\Program Files\\SplunkUniversalForwarder\\etc\\system\\local\\inputs.conf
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

; 3. Confirmar outputs.conf na mesma pasta:
[tcpout]
defaultGroup = soc_lab

[tcpout:soc_lab]
server = 192.168.56.20:9997`,
      },
      {
        title: 'Windows VM (PowerShell Admin) — Reiniciar UF e validar',
        language: 'powershell',
        code: `Restart-Service SplunkForwarder
Get-Service SplunkForwarder`,
      },
      {
        title: 'Linux VM — Monitorizar /var/log/auth.log via UF',
        language: 'ini',
        code: `; Ficheiro: /opt/splunkforwarder/etc/system/local/inputs.conf
[monitor:///var/log/auth.log]
disabled = 0
index = linux_auth
sourcetype = linux_secure

; Ficheiro: /opt/splunkforwarder/etc/system/local/outputs.conf
[tcpout]
defaultGroup = soc_lab

[tcpout:soc_lab]
server = 192.168.56.20:9997

; Reiniciar: sudo /opt/splunkforwarder/bin/splunk restart`,
      },
    ],
  },
  {
    phase: 'Executar & Validar',
    title: 'Executar pesquisas SPL iniciais e resolver erros comuns',
    summary:
      'Abra Search & Reporting na Web UI (http://192.168.56.20:8000) e valide que ambos os forwarders estão a entregar eventos nos índices corretos.',
    expectedOutcome:
      'Resultados reais a surgir em menos de 30 segundos para os índices criados.',
    snippets: [
      {
        title: '3 pesquisas SPL de validação imediata',
        language: 'text',
        code: `# 1. Confirmar que o servidor esta a receber ligacoes dos Forwarders
index=_internal source=*metrics.log* group=tcpin_connections
| stats count by hostname, sourceIp, fwdType

# 2. Ver contagem de eventos por indice nos ultimos 60 minutos
| tstats count where index IN (win_security, win_sysmon, win_powershell, linux_auth) by index, host

# 3. Listar ultimas falhas ou sucessos de logon Windows (4625 / 4624)
index=win_security EventCode IN (4624, 4625)
| table _time, host, EventCode, TargetUserName, LogonType, IpAddress
| sort - _time`,
      },
      {
        title: 'Gestão diária do serviço Splunk (Linux)',
        language: 'bash',
        code: `sudo /opt/splunk/bin/splunk status
sudo /opt/splunk/bin/splunk restart
sudo /opt/splunk/bin/splunk stop   # parar quando nao estiver a usar a VM`,
      },
    ],
    troubleshooting: [
      {
        issue: 'Nenhum evento aparece nos índices win_security / win_sysmon',
        fix: 'Verifique se criou exatamente os índices com esses nomes no Splunk (se o índice não existir, os eventos são descartados!) e confirme a porta 9997 no UFW.',
      },
      {
        issue: 'Aviso de limite diário de 500 MB (Licença Free)',
        fix: 'Mantenha a lista whitelist apenas com os Event IDs essenciais (4624, 4625, 4688, 4720, 4732, 4104) e não indexe o canal Application/System completo.',
      },
      {
        issue: 'Forwarder Linux não consegue ler /var/log/auth.log',
        fix: 'Em Ubuntu, /var/log/auth.log pertence a syslog:adm. Adicione o utilizador splunkfwd (ou splunk) ao grupo adm: sudo usermod -aG adm splunkfwd.',
      },
      {
        issue: 'Web UI :8000 não abre a partir do browser do host',
        fix: 'Confirme sudo ufw status e teste curl -I http://192.168.56.20:8000 a partir do terminal.',
      },
    ],
  },
];

export const SPLUNK_CHECKLIST = [
  'Splunk Enterprise instalado em /opt/splunk com boot-start ativado.',
  'Web UI acessível em http://192.168.56.20:8000 com utilizador admin criado.',
  'Porta TCP 9997 ativada (enable listen 9997) e permitida no UFW.',
  'Índices win_security, win_sysmon, win_powershell e linux_auth criados.',
  'Universal Forwarder configurado e confirmado na pesquisa tcpin_connections.',
];
