export interface KaliLabPlatformOption {
  method: string;
  ramRecommended: string;
  diskRecommended: string;
  difficulty: 'Iniciante' | 'Intermédio';
  pros: string;
  cons: string;
  bestFor: string;
}

export interface KaliLabPhase {
  id: string;
  number: string;
  phase: 'Instalar' | 'Configurar' | 'Testar';
  title: string;
  estimatedTime: string;
  summary: string;
  prerequisites: string[];
  beginnerTip: string;
  codeTitle: string;
  code: string;
  expectedOutput: string;
  commonErrors: { error: string; fix: string }[];
}

export interface KaliWorkflowPlaybook {
  id: string;
  title: string;
  level: 'Iniciante' | 'Intermédio';
  duration: string;
  goal: string;
  toolsUsed: string[];
  steps: { label: string; command: string; note: string }[];
  blueTeamTakeaway: string;
}

export interface KaliGlossaryItem {
  term: string;
  shortDef: string;
  example: string;
}

export interface KaliTroubleshootingItem {
  symptom: string;
  cause: string;
  solution: string;
}

export const KALI_PLATFORM_OPTIONS: KaliLabPlatformOption[] = [
  {
    method: 'VM Oficial (VirtualBox / VMware)',
    ramRecommended: '4 GB RAM (8 GB ideal)',
    diskRecommended: '60–80 GB dinâmico',
    difficulty: 'Iniciante',
    pros: 'Pronta a usar em minutos, com snapshots instantâneos e isolamento total via rede Host-Only.',
    cons: 'Consome mais memória RAM do que Docker ou WSL2.',
    bestFor: 'Recomendada para 90% dos iniciantes e para ligar ao Mini SOC Lab.',
  },
  {
    method: 'WSL2 (Windows 11/10)',
    ramRecommended: '2–4 GB RAM',
    diskRecommended: '15–25 GB',
    difficulty: 'Iniciante',
    pros: 'Arranque em segundos, integração direta com o terminal Windows e baixo consumo.',
    cons: 'Menos indicado para raw Wi-Fi ou isolamento Host-Only completo com múltiplas VMs.',
    bestFor: 'Prática rápida de ferramentas CLI (nmap, curl, ffuf, john, jq).',
  },
  {
    method: 'Docker (kalilinux/kali-rolling)',
    ramRecommended: '1–2 GB RAM',
    diskRecommended: '5–15 GB',
    difficulty: 'Intermédio',
    pros: 'Contentor descartável em segundos, ótimo para automação CI/CD e rede Docker interna com Juice Shop.',
    cons: 'Sem ambiente gráfico por padrão; requer instalar metapacotes manualmente.',
    bestFor: 'Testes headless repetíveis e laboratórios efémeros.',
  },
  {
    method: 'Live USB com Persistência',
    ramRecommended: '4+ GB RAM',
    diskRecommended: 'Pen USB 3.0 32+ GB',
    difficulty: 'Intermédio',
    pros: 'Acesso direto a hardware físico (placas Wi-Fi e dongles SDR) sem alterar o disco interno.',
    cons: 'Mais lento do que SSD e não permite snapshots rápidos.',
    bestFor: 'Laboratórios físicos de wireless e forense de disco read-only.',
  },
];

export const KALI_LAB_PHASES: KaliLabPhase[] = [
  {
    id: 'fase-1-vm',
    number: '01',
    phase: 'Instalar',
    title: 'Descarregar a Imagem Oficial e Validar Integridade (SHA-256)',
    estimatedTime: '10–15 min',
    summary: 'Obtenha sempre o Kali Linux exclusivamente no site oficial kali.org e valide o checksum SHA-256 antes de importar a máquina virtual.',
    prerequisites: [
      'VirtualBox ou VMware Workstation Player instalado no computador anfitrião.',
      'Virtualização de CPU (VT-x / AMD-V) ativada na BIOS/UEFI.',
      'Mínimo 40 GB livres no SSD (80 GB recomendados para snapshots e wordlists).',
    ],
    beginnerTip: 'Escolha o ficheiro "Virtual Machines" pré-construído (7z) em vez do Installer ISO — poupa 30 minutos de instalação manual.',
    codeTitle: 'Verificar checksum oficial (macOS / Linux / Windows PowerShell)',
    code: `# Linux / macOS
sha256sum kali-linux-virtualbox-amd64.7z

# Windows (PowerShell)
Get-FileHash .\\kali-linux-virtualbox-amd64.7z -Algorithm SHA256

# Credenciais padrão da VM oficial (MUDE IMEDIATAMENTE!)
# Utilizador: kali  |  Password: kali`,
    expectedOutput: 'Hash SHA-256 idêntico ao publicado em https://www.kali.org/get-kali/#kali-virtual-machines',
    commonErrors: [
      {
        error: 'VT-x/AMD-V disabled ou ecrã preto ao iniciar a VM',
        fix: 'Reinicie o PC, ative Intel Virtualization Technology / SVM Mode na BIOS e desative Hyper-V se estiver em conflito no VirtualBox antigo.',
      },
      {
        error: 'Login não aceita "kali" no teclado português',
        fix: 'A imagem arranca em teclado US; evite símbolos especiais na primeira entrada ou mude depois com "setxkbmap pt".',
      },
    ],
  },
  {
    id: 'fase-2-update',
    number: '02',
    phase: 'Configurar',
    title: 'Mudar Password, Teclado PT, Atualizar e Descomprimir rockyou',
    estimatedTime: '10–20 min',
    summary: 'Proteja imediatamente a conta padrão, configure o teclado português, atualize o sistema (rolling release) e prepare a wordlist principal.',
    prerequisites: [
      'VM Kali iniciada com ligação NAT temporária apenas para atualizações.',
      'Sessão iniciada com o utilizador padrão kali.',
    ],
    beginnerTip: 'Em Kali Linux use sempre "apt full-upgrade" em vez de "apt upgrade" simples, porque resolve mudanças de dependências entre ferramentas.',
    codeTitle: 'Pós-instalação essencial no terminal do Kali',
    code: `# 1. Mudar a palavra-passe padrão "kali"
passwd

# 2. Definir teclado português (sessão atual + permanente)
setxkbmap pt
sudo dpkg-reconfigure keyboard-configuration

# 3. Atualizar pacotes do repositório oficial
sudo apt update && sudo apt full-upgrade -y

# 4. Instalar utilitários extra leves (ou kali-tools-top10)
sudo apt install -y jq tmux flameshot seclists kali-tools-top10

# 5. Descomprimir a wordlist rockyou.txt
sudo gzip -dk /usr/share/wordlists/rockyou.txt.gz`,
    expectedOutput: '0 upgraded, 0 newly installed, ... e ficheiro /usr/share/wordlists/rockyou.txt (~134M) pronto a usar.',
    commonErrors: [
      {
        error: 'E: Unable to locate package <ferramenta>',
        fix: 'Execute primeiro "sudo apt update" para descarregar o índice atualizado dos repositórios oficiais kali-rolling.',
      },
      {
        error: 'Erro de espaço em disco durante full-upgrade',
        fix: 'Limpe a cache do APT com "sudo apt clean && sudo apt autoremove -y" e aumente o disco virtual para pelo menos 60 GB.',
      },
    ],
  },
  {
    id: 'fase-3-network',
    number: '03',
    phase: 'Configurar',
    title: 'Configurar Rede Isolada (Host-Only 192.168.56.0/24)',
    estimatedTime: '5–10 min',
    summary: 'Adicione uma segunda placa de rede em modo Host-Only para que o Kali fale apenas com as suas VMs de laboratório e com o SIEM local.',
    prerequisites: [
      'Máquina virtual desligada antes de alterar adaptadores no VirtualBox/VMware.',
      'Rede Host-Only criada (ex.: vboxnet0 / 192.168.56.0/24).',
    ],
    beginnerTip: 'Mantenha o Adaptador 1 em NAT apenas quando precisar de atualizar pacotes; desligue-o (cabo desligado) quando estiver a testar malware ou ferramentas intrusivas.',
    codeTitle: 'Confirmar IP isolado e ativar firewall local UFW',
    code: `# Confirmar interfaces e endereços IP (procure 192.168.56.x em eth1)
ip -br addr

# Testar comunicação apenas com a VM alvo ou SIEM do lab
ping -c 3 192.168.56.20

# Ativar firewall local defensivo no Kali
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow in on eth1 to any port 22 proto tcp
sudo ufw enable && sudo ufw status verbose`,
    expectedOutput: 'eth1  UP  192.168.56.10/24\n3 packets transmitted, 3 received, 0% packet loss',
    commonErrors: [
      {
        error: 'O Kali não vê o IP da VM alvo (192.168.56.x)',
        fix: 'Verifique se AMBAS as VMs estão na mesma rede Host-Only / Internal Network e se a firewall da VM alvo permite ICMP/portas de teste.',
      },
      {
        error: 'Interface eth1 aparece como DOWN',
        fix: 'Execute "sudo ip link set eth1 up && sudo dhclient eth1" ou configure IP estático em NetworkManager.',
      },
    ],
  },
  {
    id: 'fase-4-targets',
    number: '04',
    phase: 'Testar',
    title: 'Subir Alvos Legais Locais (OWASP Juice Shop / DVWA)',
    estimatedTime: '10 min',
    summary: 'Nunca teste contra websites externos. Em 1 minuto pode subir uma aplicação vulnerável oficial dentro do seu próprio computador via Docker.',
    prerequisites: [
      'Docker instalado na VM alvo (ou na própria VM Kali para treino offline).',
      'Porta local 3000 livre.',
    ],
    beginnerTip: 'Publique sempre em 127.0.0.1:3000:3000 (ou apenas no IP Host-Only) para garantir que ninguém na sua rede Wi-Fi consegue aceder à app vulnerável.',
    codeTitle: 'Arrancar OWASP Juice Shop e DVWA exclusivamente em localhost',
    code: `# Instalar Docker caso ainda não exista na VM de laboratório
sudo apt install -y docker.io && sudo systemctl enable --now docker

# Alvo 1: OWASP Juice Shop (aplicação moderna Node/Angular com desafios guiados)
sudo docker run -d --name juice-shop -p 127.0.0.1:3000:3000 bkimminich/juice-shop

# Alvo 2 (opcional): DVWA (SQLi, XSS, CSRF, Command Injection clássicos)
sudo docker run -d --name dvwa -p 127.0.0.1:8088:80 vulnerables/web-dvwa

# Validar que respondem apenas em loopback
curl -I http://127.0.0.1:3000 | head -n 5`,
    expectedOutput: 'HTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8',
    commonErrors: [
      {
        error: 'Error starting userland proxy: address already in use',
        fix: 'A porta 3000 já está ocupada; troque "-p 127.0.0.1:3000:3000" por "-p 127.0.0.1:3005:3000".',
      },
      {
        error: 'permission denied while trying to connect to Docker daemon',
        fix: 'Use "sudo" antes de docker ou adicione o utilizador ao grupo docker (apenas em VM de laboratório).',
      },
    ],
  },
  {
    id: 'fase-5-snapshot',
    number: '05',
    phase: 'Testar',
    title: 'Validar Ferramentas Essenciais e Criar Snapshot "Clean Base"',
    estimatedTime: '5 min',
    summary: 'Execute um smoke test rápido das ferramentas principais e tire um snapshot limpo no hipervisor para recuperar a VM em segundos se algo correr mal.',
    prerequisites: [
      'Fases 01 a 04 concluídas.',
      'Password padrão alterada e teclado configurado.',
    ],
    beginnerTip: 'Sempre que for testar um script desconhecido ou instalar ferramentas pesadas, tire um snapshot antes — é o botão "Desfazer" da cibersegurança.',
    codeTitle: 'Smoke test rápido das ferramentas principais + limpeza dos alvos',
    code: `# Confirmar versões das ferramentas base (Top 10)
for tool in nmap tshark ffuf gobuster sqlmap john hydra curl jq; do
  command -v "$tool" >/dev/null && echo "[OK] $tool" || echo "[FALTA] $tool"
done

# Testar scan inofensivo apenas contra loopback local
nmap -sV -p 3000 127.0.0.1

# Quando terminar a prática, parar e remover os contentores de treino:
sudo docker rm -f juice-shop dvwa`,
    expectedOutput: '[OK] nmap\n[OK] tshark\n[OK] ffuf\n...\n3000/tcp open  http  (Node.js Express framework)',
    commonErrors: [
      {
        error: 'Alguma ferramenta aparece como [FALTA]',
        fix: 'Instale-a individualmente com "sudo apt install -y <nome>" ou instale o metapacote da categoria respetiva.',
      },
      {
        error: 'VM fica lenta depois de vários testes pesados',
        fix: 'Feche o Burp/Ghidra quando não precisar, limpe snapshots antigos desnecessários e dê pelo menos 4 GB de RAM.',
      },
    ],
  },
];

export const KALI_WORKFLOW_PLAYBOOKS: KaliWorkflowPlaybook[] = [
  {
    id: 'wf-recon',
    title: 'Playbook 1 · Reconhecimento & Mapeamento de Rede Isolada',
    level: 'Iniciante',
    duration: '15 min',
    goal: 'Descobrir que máquinas existem na rede Host-Only do laboratório, identificar portas/versões abertas e pesquisar possíveis CVEs offline.',
    toolsUsed: ['netdiscover', 'nmap', 'searchsploit', 'nc'],
    steps: [
      {
        label: '1. Descobrir hosts ativos na LAN isolada',
        command: 'nmap -sn 192.168.56.0/24',
        note: 'Ping/ARP sweep rápido sem varrer portas — identifica IPs vivos.',
      },
      {
        label: '2. Mapear portas e versões apenas do host alvo',
        command: 'nmap -sV -sC -p- --min-rate 1000 192.168.56.101 -oN recon_alvo.txt',
        note: 'Guarda evidência em ficheiro para não repetir varreduras.',
      },
      {
        label: '3. Confirmar banner manual e pesquisar CVEs conhecidas',
        command: 'nc -zv -w 2 192.168.56.101 22 80 && searchsploit openssh 8.2',
        note: 'Valida manualmente o serviço e verifica se há falhas públicas documentadas.',
      },
    ],
    blueTeamTakeaway: 'No Mini SOC Lab (Wazuh/Suricata), este workflow gera um alerta claro de Port Scan / Network Discovery — ótimo para criar a sua primeira regra de correlação.',
  },
  {
    id: 'wf-web',
    title: 'Playbook 2 · Auditoria Web Contra OWASP Juice Shop (Local)',
    level: 'Iniciante',
    duration: '25 min',
    goal: 'Avaliar cabeçalhos de segurança, descobrir rotas ocultas e inspecionar pedidos HTTP/JSON de forma segura contra o contentor local.',
    toolsUsed: ['curl', 'nikto', 'ffuf', 'burpsuite'],
    steps: [
      {
        label: '1. Inspecionar cabeçalhos HTTP de segurança',
        command: 'curl -sI http://127.0.0.1:3000',
        note: 'Procure CSP, HSTS, X-Content-Type-Options e X-Frame-Options.',
      },
      {
        label: '2. Descobrir diretórios e endpoints REST com rate-limit suave',
        command: 'ffuf -u http://127.0.0.1:3000/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,403 -rate 30',
        note: 'Mapeia rotas acessíveis sem saturar o servidor Node.js.',
      },
      {
        label: '3. Verificar boas práticas gerais com Nikto',
        command: 'nikto -h http://127.0.0.1:3000 -maxtime 90s',
        note: 'Complemente sempre abrindo a app no browser interno do Burp Suite para rever tokens e APIs.',
      },
    ],
    blueTeamTakeaway: 'Verifique nos logs web o pico de erros 404 e a assinatura do User-Agent "Nikto" — aprenda a distinguir ruído de scanner de tráfego legítimo.',
  },
  {
    id: 'wf-soc-pcap',
    title: 'Playbook 3 · Análise de Tráfego e Resposta a Incidentes (PCAP)',
    level: 'Iniciante',
    duration: '20 min',
    goal: 'Capturar tráfego numa interface isolada, preservar integridade por hash e extrair domínios/IPs suspeitos via CLI.',
    toolsUsed: ['tcpdump', 'sha256sum', 'tshark', 'wireshark'],
    steps: [
      {
        label: '1. Capturar amostra controlada e parar ao fim de 200 pacotes',
        command: 'sudo tcpdump -i eth1 -n -c 200 -w incidente_lab.pcap',
        note: 'O limite -c evita ficheiros gigantes acidentais.',
      },
      {
        label: '2. Registar hash de integridade (cadeia de custódia)',
        command: 'sha256sum incidente_lab.pcap > incidente_lab.sha256',
        note: 'Garante que a evidência não sofreu alterações durante a análise.',
      },
      {
        label: '3. Listar rapidamente domínios DNS e IPs contactados',
        command: 'tshark -r incidente_lab.pcap -Y "dns.qry.name" -T fields -e dns.qry.name | sort -u',
        note: 'Se preferir interface gráfica, abra com "wireshark incidente_lab.pcap &".',
      },
    ],
    blueTeamTakeaway: 'Este é literalmente o fluxo diário de um Analista SOC Nível 1/2 ao validar um alerta de comunicação suspeita.',
  },
  {
    id: 'wf-siem-test',
    title: 'Playbook 4 · Gerar Eventos Seguros para Testar Wazuh / Splunk',
    level: 'Iniciante',
    duration: '15 min',
    goal: 'Produzir ruído controlado contra a sua própria VM Linux/Windows do Mini SOC Lab para confirmar que as regras de alerta disparam.',
    toolsUsed: ['hydra', 'nmap', 'nikto', 'jq'],
    steps: [
      {
        label: '1. Simular 6 falhas de autenticação SSH (conta de teste)',
        command: 'hydra -l conta_inexistente -P <(printf "err1\\nerr2\\nerr3\\nerr4\\nerr5\\nerr6\\n") -t 1 ssh://192.168.56.20',
        note: 'Dispara eventos Failed password em /var/log/auth.log sem bloquear contas reais.',
      },
      {
        label: '2. Confirmar chegada dos alertas no Wazuh / Splunk',
        command: 'sudo tail -n 5 /var/ossec/logs/alerts/alerts.json | jq "{rule:.rule.description,src:.data.srcip}"',
        note: 'Valida o ciclo completo: Ataque simulado -> Log -> Regra SIEM -> Alerta JSON.',
      },
    ],
    blueTeamTakeaway: 'Integra diretamente o separador Kali Linux com o separador Mini SOC Lab — prova real de engenharia de deteção.',
  },
  {
    id: 'wf-forensics',
    title: 'Playbook 5 · Triagem Forense Estática de um Ficheiro Suspeito',
    level: 'Intermédio',
    duration: '15 min',
    goal: 'Analisar um ficheiro desconhecido sem o executar, recolhendo tipo real, hash, metadados, strings e regras YARA.',
    toolsUsed: ['sha256sum', 'file', 'strings', 'exiftool', 'binwalk', 'yara'],
    steps: [
      {
        label: '1. Calcular hash e descobrir o verdadeiro formato pelos magic bytes',
        command: 'sha256sum amostra.bin && file amostra.bin',
        note: 'Nunca confie apenas na extensão (.pdf.exe ou imagem disfarçada).',
      },
      {
        label: '2. Extrair metadados, texto legível e verificar ficheiros embutidos',
        command: 'exiftool amostra.bin && binwalk amostra.bin && strings -n 6 amostra.bin | head -n 30',
        note: 'Procure URLs, endereços IP, nomes de funções ou ficheiros ZIP concatenados.',
      },
      {
        label: '3. Correr assinatura YARA própria sobre o ficheiro',
        command: 'yara regra_triagem.yar amostra.bin',
        note: 'Permite automatizar a deteção do mesmo padrão em milhares de endpoints.',
      },
    ],
    blueTeamTakeaway: 'Princípio de ouro DFIR: analise primeiro de forma estática e offline antes de pensar em executar qualquer amostra numa sandbox.',
  },
  {
    id: 'wf-hardening',
    title: 'Playbook 6 · Auditoria Defensiva & Relatório Profissional',
    level: 'Iniciante',
    duration: '20 min',
    goal: 'Auditar o hardening de um servidor Linux próprio, validar TLS e compilar conclusões limpas em PDF/Markdown.',
    toolsUsed: ['lynis', 'testssl.sh', 'trivy', 'flameshot', 'pandoc'],
    steps: [
      {
        label: '1. Auditar configurações CIS/boas práticas na VM Linux',
        command: 'sudo lynis audit system --quick',
        note: 'Anote o Hardening Index inicial e os 5 avisos prioritários.',
      },
      {
        label: '2. Validar imagem Docker e TLS local',
        command: 'trivy image --severity HIGH,CRITICAL nginx:1.25 && testssl --fast https://127.0.0.1:8443',
        note: 'Combina segurança de contentores com boas práticas criptográficas.',
      },
      {
        label: '3. Gerar relatório final em PDF a partir do Markdown',
        command: 'pandoc relatorio_hardening.md -o relatorio_hardening.pdf --toc',
        note: 'Use "flameshot gui" para incluir capturas com dados sensíveis desfocados.',
      },
    ],
    blueTeamTakeaway: 'Transforma cada exercício técnico num entregável profissional pronto para equipas de gestão ou portfólio GitHub.',
  },
];

export const KALI_GLOSSARY: KaliGlossaryItem[] = [
  {
    term: 'Metapacote (kali-tools-*)',
    shortDef: 'Pacote-agrupador APT que instala automaticamente todas as ferramentas de uma categoria inteira de uma só vez.',
    example: 'sudo apt install kali-tools-web',
  },
  {
    term: 'CIDR (/24, /16)',
    shortDef: 'Notação para definir uma gama de endereços IP. /24 cobre 254 hosts utilizáveis (ex.: 192.168.56.1 até .254).',
    example: 'nmap -sn 192.168.56.0/24',
  },
  {
    term: 'SYN Scan (-sS) vs Connect (-sT)',
    shortDef: '-sS envia apenas SYN e é mais rápido/discreto (requer sudo). -sT completa o handshake TCP inteiro (funciona sem root).',
    example: 'sudo nmap -sS 192.168.56.101',
  },
  {
    term: 'Wordlist (rockyou / SecLists)',
    shortDef: 'Ficheiro de texto com milhares ou milhões de palavras usadas para testar diretórios web, subdomínios ou hashes em lab.',
    example: '/usr/share/wordlists/rockyou.txt',
  },
  {
    term: 'Loopback (127.0.0.1)',
    shortDef: 'Endereço que aponta apenas para a própria máquina — ideal para expor apps vulneráveis sem as abrir à rede.',
    example: '-p 127.0.0.1:3000:3000',
  },
  {
    term: 'Host-Only Network',
    shortDef: 'Rede virtual isolada onde só as suas VMs e o seu PC comunicam entre si, sem sair para a internet pública.',
    example: '192.168.56.0/24',
  },
  {
    term: 'PCAP (.pcap / .pcapng)',
    shortDef: 'Formato padrão de captura de pacotes de rede gravado por tcpdump/Wireshark para análise e evidência forense.',
    example: 'tshark -r incidente.pcap',
  },
  {
    term: 'Hash (MD5 / SHA-256 / bcrypt)',
    shortDef: 'Impressão digital matemática unidirecional. MD5/SHA-1 são obsoletos para passwords; use Argon2id/bcrypt.',
    example: 'sha256sum ficheiro.iso',
  },
];

export const KALI_TROUBLESHOOTING: KaliTroubleshootingItem[] = [
  {
    symptom: 'E: Unable to locate package <nome>',
    cause: 'Lista local de pacotes APT desatualizada ou nome ligeiramente diferente do pacote Debian/Kali.',
    solution: 'Execute "sudo apt update" e pesquise o nome exato com "apt search <palavra>". Confirme que não adicionou repositórios Ubuntu.',
  },
  {
    symptom: '/usr/share/wordlists/rockyou.txt: No such file',
    cause: 'Por defeito o Kali fornece o ficheiro comprimido como rockyou.txt.gz para poupar disco.',
    solution: 'Descomprima com "sudo gzip -dk /usr/share/wordlists/rockyou.txt.gz" (mantém o .gz original).',
  },
  {
    symptom: 'Operation not permitted (nmap -sS / tcpdump)',
    cause: 'Capturar pacotes em bruto ou enviar pacotes SYN personalizados exige privilégios raw socket.',
    solution: 'Use "sudo" antes do comando ou, no Nmap, opte por "-sT" (TCP connect scan).',
  },
  {
    symptom: 'Browser mostra erro HTTPS ao usar Burp Suite',
    cause: 'O proxy Burp assina o tráfego HTTPS com o seu próprio certificado CA local.',
    solution: 'Mais fácil para iniciantes: use o botão "Open Browser" dentro de Proxy -> Intercept no Burp, ou importe o certificado em http://burpsuite.',
  },
  {
    symptom: 'VM Kali não comunica com VM alvo / SIEM',
    cause: 'Uma VM está em modo NAT e outra em Host-Only, ou a firewall local está a bloquear pacotes.',
    solution: 'Coloque ambas as VMs na mesma rede Host-Only (192.168.56.0/24) e confirme com "ip -br addr" e "ping".',
  },
  {
    symptom: 'Erro "key expired" ou falha GPG no apt update',
    cause: 'Imagem antiga do Kali Linux cuja chave de assinatura de repositório expirou.',
    solution: 'Instale o pacote oficial atualizado kali-archive-keyring conforme indicado em kali.org/docs/troubleshooting/.',
  },
];

export const KALI_LAB_CHECKLIST: string[] = [
  'Descarreguei a imagem oficial em kali.org e validei o SHA-256.',
  'Alterei a password padrão "kali" e configurei o teclado português.',
  'Executei "sudo apt update && sudo apt full-upgrade -y".',
  'Descomprimi /usr/share/wordlists/rockyou.txt.gz e testei o acesso.',
  'Configurei uma rede isolada Host-Only (192.168.56.0/24) entre VMs.',
  'Criei um snapshot limpo ("Clean Base") no hipervisor antes de praticar.',
  'Subi um alvo legal local (OWASP Juice Shop ou DVWA) apenas em 127.0.0.1.',
  'Executei o meu primeiro scan Nmap guardado em ficheiro (-oN) e interpretei portas/versões.',
  'Inspecionei pedidos HTTP num proxy local (Burp Suite CE ou OWASP ZAP).',
  'Capturei e abri um ficheiro .pcap com tcpdump + Wireshark/TShark.',
  'Corri uma auditoria defensiva com Lynis na minha própria VM Linux.',
  'Pratiquei a geração segura de alertas para correlacionar com o Mini SOC Lab (Wazuh/Splunk).',
];
