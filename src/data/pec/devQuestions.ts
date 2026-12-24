import { PecDevQuestion } from '../../types/pec';

export const PEC_DEV_QUESTIONS: PecDevQuestion[] = [
  {
    id: 'pec-dev01',
    areaNumber: 1,
    title: 'Preservação e Recolha de Prova Digital',
    category: 'Forense & Sistemas Operativos',
    estimatedMinutes: 20,
    scenario:
      'Durante uma diligência técnica autorizada, encontra dois computadores ligados e em sessão ativa: um servidor Linux com volumes ext4 em NVMe e um posto de trabalho Windows 11 com BitLocker ativo, além de uma pen USB formatada em exFAT.',
    prompt:
      'Descreva, por ordem de volatilidade, os procedimentos técnicos corretos para preservar e recolher a evidência digital garantindo integridade, minimização de alteração e cadeia de custódia.',
    rubricItems: [
      'Aplica corretamente a ordem de volatilidade (RFC 3227): RAM/ligações/processos antes de disco persistente.',
      'Identifica o risco crítico de desligar um Windows com BitLocker ativo sem obter a chave de recuperação ou imagem/memória.',
      'Menciona o impacto do TRIM/UNMAP em SSDs NVMe sobre dados eliminados.',
      'Refere o uso de bloqueador de escrita por hardware (write-blocker) para aquisição forense bit-a-bit da pen exFAT e discos.',
      'Garante integridade por hash criptográfico (SHA-256/SHA-512), recusa MD5/SHA-1 como único mecanismo, e documenta timestamps UTC.',
      'Documenta formalmente a cadeia de custódia (quem, quando, local, número de série, selagem, transferências).',
      'Trabalha sempre sobre cópia de trabalho verificada, mantendo o original em só de leitura/arquivamento selado.',
    ],
    modelAnswer: [
      '1. Registo inicial e isolamento: fotografar ecrãs, ligações de rede e estado físico; isolar da rede de forma controlada se houver risco de wipe remoto (sem desligar abruptamente). Registar fuso horário e desvio do relógio face a UTC/NTP.',
      '2. Recolha de evidência volátil (RFC 3227): no Linux e Windows ainda ligados, capturar memória RAM (ex.: LiME/WinPmem/DumpIt), tabela de ligações de rede, processos ativos, utilizadores ligados e descritores abertos antes de qualquer encerramento.',
      '3. Encriptação e SSDs: no Windows com BitLocker, recolher a imagem lógica/desbloqueada ou exportar a chave de recuperação enquanto a sessão está ativa (evitando perda irreversível pós-shutdown). Reconhecer que em SSDs NVMe com TRIM ativo, ficheiros apagados podem ser zerados pelo controlador.',
      '4. Aquisição não volátil: para a pen exFAT e discos removidos, ligar exclusivamente através de bloqueador de escrita (write-blocker) de hardware e criar imagem forense (E01/raw) validada imediatamente com SHA-256.',
      '5. Cadeia de custódia: atribuir identificador único a cada suporte, registar marca/modelo/n.º série, selar fisicamente em saco antiestático, registar cada acesso/transferência e efetuar toda a análise pericial apenas sobre cópias verificadas.',
    ],
    commonMistakes: [
      'Desligar imediatamente os computadores pela tomada, perdendo RAM, ligações ativas e acesso ao volume BitLocker.',
      'Ligar a pen USB diretamente num computador normal sem write-blocker (alterando timestamps/metadados).',
      'Calcular apenas hash MD5 sem SHA-256 nem registo de cadeia de custódia.',
    ],
  },
  {
    id: 'pec-dev02',
    areaNumber: 3,
    title: 'Investigação de Incidente de Cibersegurança (Ransomware/AD)',
    category: 'Resposta a Incidentes',
    estimatedMinutes: 20,
    scenario:
      'Uma organização reporta às 08h30 que vários servidores Windows ficaram inacessíveis, com ficheiros cifrados e um alerta prévio no SIEM referente a criação inesperada de conta privilegiada e execução de PowerShell codificado às 03h12.',
    prompt:
      'Estruture o plano técnico de investigação e resposta segundo o ciclo NIST SP 800-61, indicando fontes de evidência prioritárias, medidas de contenção, erradicação, recuperação e obrigações de notificação.',
    rubricItems: [
      'Organiza a resposta nas fases NIST (Preparação, Deteção/Análise, Contenção/Erradicação/Recuperação, Pós-Incidente).',
      'Distingue contenção imediata (isolamento de rede/VLAN/contas) de desligamento destrutivo.',
      'Indica artefactos concretos AD/Windows: EVTX (4624/4625/4688/4720/4104), Sysmon, hives do Registo, $MFT/$UsnJrnl, logs NDR/Firewall.',
      'Prevê revogação de sessões/credenciais comprometidas e rotação dupla da conta `krbtgt` em caso de comprometimento de Tier 0.',
      'Propõe recuperação em ambiente isolado (Clean Room) a partir de backups imutáveis/offline (3-2-1-1-0) com validação EDR.',
      'Menciona obrigações legais/regulatórias (RGPD 72h se dados pessoais afetados; NIS2/RJC 24h alerta precoce) e preservação de evidência.',
    ],
    modelAnswer: [
      '1. Deteção e Análise: abrir sala de crise/CSIRT, fixar linha temporal em UTC a partir do evento das 03h12. Correlacionar EVTX de Segurança (4624/4625 logons, 4688 processos, 4720 criação de contas, 4732 alteração de grupos), PowerShell Operational (4104 — descodificar payload em sandbox isolada), Sysmon, logs AD/KDC e telemetria EDR/Firewall.',
      '2. Contenção (curto e longo prazo): isolar endpoints/servidores comprometidos via EDR ou ACL/VLAN (evitando apagar memória volátil); bloquear IPs/domínios C2; desativar contas suspeitas e revogar tokens de sessão (incl. Entra ID/M365 se híbrido).',
      '3. Erradicação: identificar vetor inicial (ex.: VPN exposta, phishing, vulnerabilidade não corrigida), remover mecanismos de persistência (Run keys, tarefas agendadas, serviços, GPOs adulteradas), aplicar patches e, havendo suspeita de acesso a Domain Controllers, executar rotação dupla de `krbtgt` (com intervalo de replicação).',
      '4. Recuperação: reconstruir sistemas críticos a partir de imagens limpas e restaurar dados de backups imutáveis/offline em ambiente Clean Room; validar ausência de persistência/malware antes de reintegrar em produção e monitorizar de perto.',
      '5. Pós-Incidente e Conformidade: avaliar exfiltração de dados para cumprimento RGPD (CNPD em 72h se aplicável) e NIS2/RJC (notificação precoce 24h ao CNCS); elaborar relatório de lições aprendidas e atualizar regras Sigma/playbooks.',
    ],
    commonMistakes: [
      'Formatar servidores imediatamente sem recolher evidências nem determinar o vetor de entrada.',
      'Esquecer a rotação dupla de `krbtgt` e revogação de tokens cloud quando o AD é comprometido.',
      'Restaurar backups diretamente em rede ainda infetada.',
    ],
  },
  {
    id: 'pec-dev03',
    areaNumber: 2,
    title: 'Análise de Tráfego de Rede (PCAP)',
    category: 'Redes & Monitorização',
    estimatedMinutes: 20,
    scenario:
      'Recebe um ficheiro `incidente.pcapng` recolhido num TAP de rede entre um segmento interno de servidores e a saída para a Internet. Suspeita-se de comunicação de comando e controlo (C2) e potencial exfiltração através de DNS ou HTTPS.',
    prompt:
      'Explique a metodologia sistemática para analisar o ficheiro PCAP, indicando os protocolos, campos, padrões temporais e ferramentas que utilizaria — incluindo limitações impostas por TLS 1.3.',
    rubricItems: [
      'Verifica integridade do ficheiro PCAP (SHA-256) e período temporal (UTC).',
      'Usa ferramentas adequadas (Wireshark, tshark, Zeek, Suricata) com resumo inicial de conversas e hierarquia de protocolos.',
      'Explica deteção de C2: beaconing periódico (intervalos regulares/jitter baixo), User-Agents/destinos raros e bytes anómalos sent vs received.',
      'Explica deteção de túnel/exfiltração DNS: subdomínios longos/alta entropia, elevado volume TXT/NULL/CNAME, domínios recém-registados.',
      'Aborda TLS 1.3: impossibilidade de ver payload sem chaves de sessão/endpoint, recorrendo a SNI, certificados, JA3/JA4, ALPN e volume/tempo de fluxos.',
      'Correlaciona com logs DNS/Firewall/Endpoint para atribuir o processo/utilizador interno responsável.',
    ],
    modelAnswer: [
      '1. Preparação e Visão Geral: validar hash SHA-256 do `.pcapng`. No `tshark`/Wireshark/Zeek, inspecionar hierarquia de protocolos (`io,phs`), top conversas IP (`conv,ip`), estatísticas de portas e linha temporal global.',
      '2. Análise DNS (exfiltração/túneis): filtrar consultas com subdomínios excessivamente longos e elevada entropia (ex.: codificação Base32/Hex), picos de pedidos `TXT`/`NULL`/`MX` para um único domínio raiz, ou grande volume de respostas `NXDOMAIN` (típico de algoritmos DGA).',
      '3. Análise HTTP/TCP e Beaconing C2: identificar ligações persistentes ou periódicas (intervalos regulares de segundos/minutos, pequeno *jitter*) para IPs sem PTR ou domínios suspeitos; verificar razão anómala entre bytes enviados (upload) e recebidos (download).',
      '4. Limitações de TLS 1.3/QUIC: com PFS (Perfect Forward Secrecy), o payload permanece cifrado. A análise centra-se em metadados visíveis: SNI (Server Name Indication), validade/emissor do certificado (ou autoassinado), fingerprints **JA3/JA4**, tamanho de pacotes e duração do fluxo (eventual análise de payload só é possível com chave efémera no endpoint).',
      '5. Correlação e Relatório: cruzar o IP/porta/timestamp interno com logs de DHCP/AD/EDR/Sysmon para identificar o computador, conta e processo exacto, documentando IOCs com confiança e recomendações de bloqueio/remediação.',
    ],
    commonMistakes: [
      'Tentar apenas ler payload em texto claro e desistir quando o tráfego é HTTPS/TLS 1.3.',
      'Confundir tráfego CDN/telemetria legítima (atualizações OS) com beaconing sem validar reputação nem correlação de endpoint.',
    ],
  },
  {
    id: 'pec-dev04',
    areaNumber: 4,
    title: 'Identificação e Correlação de Evidências Digitais (AD + CDR/CGNAT)',
    category: 'Correlação & Telecom',
    estimatedMinutes: 20,
    scenario:
      'Uma ação indevida num portal externo ocorreu às 14:22:18 UTC a partir do endereço IPv4 público `203.0.113.45`. No mesmo período, existem registos de um operador móvel atrás de CGNAT e logs internos de uma rede empresarial com Active Directory e DHCP.',
    prompt:
      'Explique rigorosamente como correlacionar evidências técnicas para determinar, sem falsos positivos, a ligação entre o acesso externo, o subscritor móvel ou posto interno, o terminal e o utilizador efetivo.',
    rubricItems: [
      'Sublinha a necessidade crítica de sincronismo horário em UTC (NTP) em todas as fontes e verificação de desvios (clock skew).',
      'Identifica que em CGNAT o IPv4 público isolado é insuficiente — exige IP público + porta de origem + protocolo + timestamp UTC exato.',
      'Distingue dados de base (titular contratual) de dados de tráfego/localização (CDR/IPDR, Cell-ID/TA, IMEI, IMSI/SUPI).',
      'No contexto interno, correlaciona NAT/proxy/firewall → lease DHCP → MAC/porta switch (802.1X) → EVTX 4624/Kerberos AD.',
      'Diferencia atribuição técnica (equipamento/conta) de autoria pessoal (não assumir automaticamente que o titular do contrato/conta foi quem executou a ação).',
    ],
    modelAnswer: [
      '1. Normalização Temporal: converter todos os carimbos de data/hora para **UTC** e verificar eventuais desvios de relógio nos servidores de logs, firewalls e portais (mesmo segundos podem trocar leases ou portas CGNAT).',
      '2. Lado Operador Móvel (CGNAT): solicitar legalmente ao operador o registo IPDR correspondente a **`203.0.113.45` + porta de origem + protocolo TCP/UDP + timestamp exato (UTC)** para mapear univocamente a sessão ao IMSI/SUPI, MSISDN, IMEI (terminal) e dados de localização (Cell-ID/azimute/TA). Dados de base identificam o titular contratual.',
      '3. Lado Rede Empresarial: cruzar IP/porta de saída nos logs do firewall/NAT/proxy com o **lease DHCP** ativo nesse segundo, endereço **MAC** e autenticação **802.1X/RADIUS**, correlacionando depois com logs do Active Directory (EVTX 4624, Kerberos TGT/TGS, VPN/Entra ID) para identificar o equipamento e a conta autenticada.',
      '4. Ressalva Probatória Rigorosa: documentar claramente os limites técnicos — um registo atribui a comunicação a uma ligação/terminal/conta autenticada; provar quem operou fisicamente o dispositivo exige corroboração adicional (ex.: CCTV, controlo de acessos, sessões subsequentes, artefactos locais no dispositivo).',
    ],
    commonMistakes: [
      'Tratar o IPv4 público de um operador CGNAT como exclusivo de um único cliente.',
      'Ignorar fusos horários (WET/WEST em Portugal vs. UTC).',
      'Concluir que o titular do contrato SIM é necessariamente o autor material.',
    ],
  },
  {
    id: 'pec-dev05',
    areaNumber: 9,
    title: 'Autenticidade e Integridade de Ficheiros Multimédia',
    category: 'Multimédia Forense',
    estimatedMinutes: 20,
    scenario:
      'Recebe um ficheiro vídeo `.mp4` e uma fotografia `.jpg` descarregados de uma rede social que podem documentar um incidente relevante. Há suspeita de corte temporal no áudio e de edição digital na imagem.',
    prompt:
      'Descreva o protocolo técnico de verificação de integridade, análise estrutural, deteção de sinais de manipulação e principais limitações causadas pelo trânsito em redes sociais.',
    rubricItems: [
      'Distingue integridade pós-aquisição (SHA-256 + cadeia de custódia) de autenticidade original (prova de que não houve edição prévia).',
      'Executa inspeção técnica com `ffprobe`/MediaInfo/ExifTool (codec, bitrate, CFR/VFR, atoms MP4, magic bytes vs extensão).',
      'Propõe verificação de áudio via espetrograma contínuo (descontinuidade de ruído de fundo/clicks) e análise **ENF** (50 Hz na Europa).',
      'Propõe verificação de imagem/vídeo: consistência física (sombras/luz/perspetiva), dupla compressão/ELA com ressalva heurística, PRNU (quando disponível) e assinatura **C2PA**.',
      'Reconhece claramente o impacto das redes sociais: remoção de EXIF/XMP e recompressão agressiva limitam PRNU/ELA e impedem conclusões isoladas.',
    ],
    modelAnswer: [
      '1. Preservação e Integridade: gerar imediatamente hash **SHA-256** dos ficheiros recebidos e registar origem/URL/data UTC. Todas as análises decorrem exclusivamente sobre cópias de trabalho. Ressalvar que o SHA-256 garante que o ficheiro não mudou *após a recolha*, não que é autêntico na origem.',
      '2. Análise Estrutural e Metadados: inspecionar com `ffprobe` e `ExifTool` (extensão vs. assinatura binária, *atoms/boxes* MP4 como `ftyp/moov/mdat`, codec, taxa de bits, CFR vs. VFR, software codificador). Metadados EXIF/XMP podem ser forjados — nunca são prova única — mas inconsistências de software ou data levantam alertas. Verificar eventual manifesto criptográfico **C2PA**.',
      '3. Análise de Áudio (cortes/montagens): extrair faixa PCM lossless (`.wav`) sem alterar o original e analisar o **espetrograma** em busca de saltos abruptos no *noise floor*, cortes de reverberação ou descontinuidades de fase. Quando viável, aplicar análise **ENF** (flutuações da rede elétrica de 50 Hz) comparando com base histórica de referência.',
      '4. Análise de Imagem e Limitações de Redes Sociais: avaliar coerência física (direção de sombras, reflexos, perspetiva, distorção de lente), artefactos de compressão/ELA (como indicador auxiliar, nunca conclusivo isoladamente) e ruído de sensor **PRNU** apenas se houver cópia próxima do original. Explicitar que redes sociais apagam metadados e recomprimem severamente, obrigando à procura do ficheiro mestre original do dispositivo captador e à corroboração externa (OSINT/geolocalização).',
    ],
    commonMistakes: [
      'Confundir SHA-256 (integridade após aquisição) com prova de autenticidade original.',
      'Tratar Error Level Analysis (ELA) ou ausência de EXIF como prova absoluta de falsificação.',
      'Aplicar super-resolução por IA generativa em prova visual (inventa detalhe inexistente).',
    ],
  },
  {
    id: 'pec-dev06',
    areaNumber: 6,
    title: 'OSINT, Geolocalização de Imagem e Matriz ACH',
    category: 'Inteligência de Dados',
    estimatedMinutes: 20,
    scenario:
      'Uma publicação viral apresenta uma imagem de um incidente alegadamente ocorrido numa avenida específica no dia anterior às 16h00 locais.',
    prompt:
      'Descreva passo a passo como verificaria a localização, a data e a veracidade da publicação combinando técnicas OSINT, avaliação NATO/Almirantado e a técnica estruturada ACH.',
    rubricItems: [
      'Preserva imediatamente a página/imagem original com captura completa, metadados de rede e SHA-256.',
      'Aplica pesquisa reversa de imagens em múltiplos motores para despistar reciclagem antiga.',
      'Identifica pistas visuais fixas (arquitetura, sinalização, vegetação, postes, relevo) e cruza com satélite histórico + Street View.',
      'Valida hora/data pela direção e comprimento relativo de sombras solares (SunCalc) e meteorologia histórica.',
      'Aplica avaliação NATO (fiabilidade da fonte A–F e credibilidade 1–6) e matriz ACH focada em refutar hipóteses concorrentes.',
    ],
    modelAnswer: [
      '1. Preservação e Triagem: arquivar a publicação (URL, snapshot HTML/PDF, imagem original, hash SHA-256, timestamp UTC). Executar pesquisa reversa de imagem para confirmar se circulou em anos ou países anteriores.',
      '2. Geolocalização: inventariar pontos de referência invariantes (fachadas, tipo de passeio/sinalização, relevo ao fundo, postes elétricos) e angular a perspetiva contra imagens de satélite recentes/históricas e vistas de rua.',
      '3. Cronolocalização: comparar ângulo/comprimento de sombras projetadas (SunCalc) para a latitude/data alegada (16h00) e cruzar com registos meteorológicos históricos (nebulosidade, chuva, estação do ano/folhagem).',
      '4. Estruturação Analítica (NATO + ACH): formular hipóteses concorrentes (H1: foto autêntica no local/data; H2: foto real antiga reciclada; H3: outro local; H4: imagem manipulada/gerada por IA). Avaliar cada evidência tentando refutar hipóteses inconsistentes, classificar fonte/informação segundo código NATO (A–F/1–6) e declarar explicitamente o grau de confiança e eventuais lacunas.',
    ],
    commonMistakes: [
      'Aceitar como verdade o carimbo temporal da publicação sem pesquisa reversa nem exame de sombras/meteorologia.',
      'Omitir salvaguarda de evidência online sujeita a eliminação.',
    ],
  },
  {
    id: 'pec-dev07',
    areaNumber: 4,
    title: 'Arquitetura Técnica de Lawful Interception (ETSI / 3GPP)',
    category: 'Telecomunicações & Normas',
    estimatedMinutes: 20,
    scenario:
      'Pretende-se explicar a uma equipa técnica multidisciplinar como funciona uma interceção legal de comunicações numa rede 5G Standalone (SA) sem comprometer a confidencialidade nem a auditabilidade.',
    prompt:
      'Identifique os elementos lógicos, as interfaces normalizadas (HI1/HI2/HI3), o fluxo de ativação e as diferenças de segurança face a redes legadas 2G/3G.',
    rubricItems: [
      'Clarifica que a LI exige exclusivamente ordem/autorização judicial válida e auditabilidade total.',
      'Descreve ADMF, POI (AMF/SMF/UPF/IMS), DF/MDF e LEMF.',
      'Distingue corretamente HI1 (administrativo), HI2 (IRI — metadados) e HI3 (CC — conteúdo).',
      'Explica segregação estrita face aos sistemas comerciais/operadores da operadora.',
      'Aponta evolução 5G SA: proteção SUPI→SUCI no rádio, normas 3GPP TS 33.127/33.128 e sincronismo UTC.',
    ],
    modelAnswer: [
      '1. Fundamento Legal e Segregação: a arquitetura LI (3GPP TS 33.127/33.128 e ETSI TS 102 232/103 120) é isolada lógica e fisicamente dos sistemas comerciais da operadora e ativada apenas sob mandado judicial válido, garantindo registo de auditoria imutável.',
      '2. Componentes Lógicos: a **ADMF** recebe e valida o mandado, provisionando de forma reservada os **POIs** (Points of Interception integrados no AMF, SMF, UPF ou IMS). Os fluxos são agregados e formatados pela **DF/MDF** e entregues em tempo real por canais cifrados ao **LEMF** da autoridade competente.',
      '3. Interfaces Normalizadas: **HI1** (plano administrativo — início, alteração e término da medida), **HI2** (**IRI** — sinalização e metadados como início/fim de sessão, identidades e célula/localização) e **HI3** (**CC** — conteúdo efetivo quando autorizado).',
      '4. Diferença face a 2G/3G: no 5G SA o identificador permanente (**SUPI**) é protegido no ar como **SUCI**, mitigando interceção passiva de rádio (IMSI-catchers); a mediação no núcleo SBA baseia-se em serviços HTTP/2 autenticados e carimbos temporais UTC rigorosos.',
    ],
    commonMistakes: [
      'Trocar as funções de HI2 (IRI) e HI3 (CC).',
      'Ignorar a segregação da ADMF face aos engenheiros de operação diária da operadora.',
    ],
  },
  {
    id: 'pec-dev08',
    areaNumber: 8,
    title: 'Plano de Segurança Física e TSCM para Sala Reservada',
    category: 'Segurança Física & Contravigilância',
    estimatedMinutes: 15,
    scenario:
      'Uma sala de reuniões onde serão discutidos assuntos sensíveis vai ser preparada do zero. Pretende-se mitigar tanto intrusão física fora de horas como eventual colocação de dispositivos clandestinos de escuta ou imagem.',
    prompt:
      'Proponha uma arquitetura integrada (Deter, Detetar, Atrasar, Responder) e descreva o protocolo de inspeção técnica TSCM antes da utilização.',
    rubricItems: [
      'Especifica barreiras e cilindros certificados (EN 1303 / EN 12209) e controlo de acessos cifrado (DESFire EV3 + OSDP v2).',
      'Inclui alarme EN 50131 Grau 3/4 com cablagem DEOL, anti-masking e dupla via IP+LTE.',
      'Prevê CCTV exterior em VLAN isolada (DORI, NTP, RGPD) e gestão de dispositivos móveis à entrada.',
      'Descreve TSCM completo: inspeção física/ótica, varredura RF/SDR contra baseline, NLJD (deteta eletrónica desligada), termografia e inspeção de linhas (TDR).',
    ],
    modelAnswer: [
      '1. Proteção Física Concêntrica: porta reforçada com cilindro certificado **EN 1303** (anti-picking/anti-bumping/anti-snap, chave patenteada), controlo de acessos com **MIFARE DESFire EV3 + OSDP v2** (nunca Wiegand/125 kHz) e alarme **EN 50131 Grau 3** com laços **DEOL**, sensores dupla tecnologia PIR+MW com anti-masking e dupla comunicação IP+LTE. CCTV de corredor em VLAN isolada, NTP sincronizado e conforme RGPD.',
      '2. Regras Operacionais: registo de acessos/visitantes, proibição de equipamentos pessoais (telemóveis/smartwatches) depositados em cacifo blindado fora da sala.',
      '3. Inspeção TSCM: (a) verificação física e ótica meticulosa de tetos falsos, tomadas, mobília e cablagens; (b) varredura **RF/analisador de espetro/SDR** comparando contra um perfil de referência (*baseline*) para detetar transmissores contínuos, *burst* ou Wi-Fi/BLE anómalos; (c) **NLJD** para localizar semicondutores ocultos mesmo desligados ou sem bateria; (d) **termografia IR** e análise de linhas (**TDR**) contra acoplamentos elétricos/telefónicos.',
    ],
    commonMistakes: [
      'Confiar apenas numa varredura RF rápida (não deteta gravadores locais passivos nem dispositivos programados para transmitir mais tarde).',
      'Instalar câmaras CCTV ligadas à rede corporativa principal.',
    ],
  },
  {
    id: 'pec-dev09',
    areaNumber: 7,
    title: 'Análise de Interferência RF com SDR e Espetro',
    category: 'Eletrónica & RF',
    estimatedMinutes: 15,
    scenario:
      'Um equipamento de radiocomunicações na faixa UHF (400–470 MHz) apresenta degradação severa de alcance e elevação súbita do nível de ruído em determinado período do dia.',
    prompt:
      'Descreva como abordaria tecnicamente o diagnóstico utilizando análise de espetro/SDR, verificação de antenas/linhas e identificação de causas prováveis.',
    rubricItems: [
      'Verifica primeiro a instalação física (antena correta para a faixa, cabos coaxiais 50 Ω, conectores e VSWR < 1,5:1).',
      'Ajusta corretamente RBW, atenuação e span no analisador de espetro/SDR (evitando saturação do front-end).',
      'Usa waterfall/persistência para distinguir portadora contínua, intermodulação, banda larga (ex.: fontes comutadas/LED) ou *burst*.',
      'Compara com espectro de referência e utiliza antena diretiva (Yagi/log-periódica) para triangular a direção da fonte (sem transmitir ilegalmente).',
    ],
    modelAnswer: [
      '1. Verificação da Linha RF: confirmar que o problema não é interno — medir **VSWR / Return Loss (S11)** da antena e do cabo coaxial 50 Ω (infiltração de humidade ou conector danificado pode degradar drasticamente a receção).',
      '2. Medição Espetral / SDR: ligar analisador de espetro ou SDR com atenuador/filtro passa-banda pré-seletor (evitando sobrecarga/produtos espúrios). Observar *Noise Floor* e *Waterfall* ajustando **RBW** adequadamente.',
      '3. Classificação do Sinal Interferente: ruído elevado de banda larga sugere fonte comutada, inversor solar ou luminária LED defeituosa; portadoras estreitas ou periódicas podem indicar transmissor espúrio, harmónica ou intermodulação entre transmissores próximos.',
      '4. Localização e Mitigação: comutando para antena diretiva e variando atenuação, identificar o azimute/direção da fonte interferente no horário crítico; mitigar afastando/blindando a fonte EMI, corrigindo filtros notch/cavity ou reportando à autoridade reguladora do espetro (ANACOM).',
    ],
    commonMistakes: [
      'Aumentar ao máximo o ganho do LNA do SDR, gerando falsos sinais por saturação do ADC.',
      'Ignorar testes básicos de VSWR e integridade do cabo coaxial antes de culpar interferência externa.',
    ],
  },
  {
    id: 'pec-dev10',
    areaNumber: 10,
    title: 'Análise Crítica de Geolocalização (GNSS + Célula + Datum)',
    category: 'Geolocalização & Cartografia',
    estimatedMinutes: 15,
    scenario:
      'Um relatório junta três conjuntos de coordenadas sobre o mesmo trajeto: um log GPS (WGS84), um ponto de um registo de rede móvel (Cell-ID + azimute + TA) e uma planta antiga em Datum 73. Quando sobrepostos num mapa web, os pontos apresentam desvios de ~180 metros.',
    prompt:
      'Explique as causas técnicas prováveis do desvio, os erros conceituais a evitar e como padronizar corretamente a representação cartográfica e o grau de incerteza.',
    rubricItems: [
      'Identifica a mistura de datums (WGS84 vs. Datum 73 vs. PT-TM06/ETRS89) como causa clássica de desvios de dezenas/centenas de metros.',
      'Explica que Cell-ID/Azimute/TA representa uma área/setor probabilístico e não uma coordenada pontual exata.',
      'Alerta para a ordem de eixos em GeoJSON (`[lon, lat]`) e para a distorção de distâncias/áreas em Web Mercator (`EPSG:3857`).',
      'Propõe reprojeção rigorosa via PROJ/GDAL/QGIS para um sistema único (ex.: `EPSG:3763` PT-TM06/ETRS89 em Portugal Continental).',
      'Menciona boa prática GNSS: validar HDOP/PDOP, multipath urbano e proteção contra spoofing (Galileo OSNMA).',
    ],
    modelAnswer: [
      '1. Diagnóstico do Desvio (~180 m): a causa mais provável é a **sobreposição direta de datums distintos sem transformação geodésica** (ex.: coordenadas em **Datum 73 / Hayford-Gauss** interpretadas como se fossem **WGS84 / ETRS89**). Em Portugal Continental, a diferença típica entre Datum 73 e WGS84/ETRS89 é justamente dessa ordem de grandeza.',
      '2. Padronização Rigorosa (PROJ/GDAL/QGIS): declarar explicitamente o EPSG de cada fonte e transformar todas as camadas para um sistema métrico comum — em Portugal Continental **`EPSG:3763` (PT-TM06/ETRS89)** — evitando calcular distâncias ou áreas diretamente em **Web Mercator (`EPSG:3857`)** e validando a ordem `[lon, lat]` em ficheiros GeoJSON.',
      '3. Interpretação Correta de Rede Móvel vs. GNSS: nunca representar o Cell-ID como o local exato do terminal; desenhar o **setor angular (azimute + abertura)** cruzado com o **anel de distância TA/RTT**, apresentando a incerteza espacial. No log GPS, avaliar **HDOP/PDOP**, eventual *multipath* urbano ou anomalias de *spoofing* (mitigadas por multi-constelação e **Galileo OSNMA**).',
      '4. Relatório Final: todas as coordenadas devem incluir CRS/EPSG, unidade, carimbo UTC e raio/área de incerteza.',
    ],
    commonMistakes: [
      'Colar coordenadas de sistemas antigos diretamente no Google Maps sem transformação de datum.',
      'Representar a localização de um telemóvel como um alfinete exato no centro da torre GSM/LTE.',
    ],
  },
];
