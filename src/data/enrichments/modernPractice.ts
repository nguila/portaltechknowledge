import { ModernPracticeSummary } from '../../types/knowledge';

export const MODERN_PRACTICE_BY_MODULE: Record<string, ModernPracticeSummary> = {
  'arquiteturas-dados': {
    dayToDayContext:
      'No dia a dia de arquitetura de dados (dez/2026), equipas operam arquiteturas Lakehouse abertas sobre Apache Iceberg 1.12 (spec v3 com deletion vectors) e Delta Lake 4.5 (conditional writes nativos em S3), contratos de dados versionados e pipelines híbridos com governança e controlo rigoroso de custos cloud (FinOps).',
    modernTrends: [
      'Adoção de Table Formats abertos (Apache Iceberg 1.12 / v3 e Delta Lake 4.5) para ACID, Time Travel, deletion vectors e interoperabilidade sem vendor lock-in.',
      'Data Contracts versionados em Git com validação automática de schemas antes de publicar eventos ou tabelas Gold.',
      'Observabilidade de dados fim-a-fim (freshness, volume, drift) e FinOps integrado para evitar custos descontrolados de queries cloud.',
    ],
    commonPitfalls: [
      'Construir Data Lakes sem metadados transacionais ("Data Swamps") cheios de ficheiros Parquet pequenos (small files problem).',
      'Ignorar idempotência e compatibilidade retroativa na evolução de schemas, partindo consumidores downstream em produção.',
    ],
  },
  'engenharia-dados': {
    dayToDayContext:
      'A engenharia de dados moderna opera maioritariamente em padrão ELT com CDC log-based (Debezium 3.8), orquestração asset-aware (Apache Airflow 3.4 / Dagster), testes automatizados de dados (dbt Core 1.12 / transição v2.x) e processamento rápido in-process (DuckDB 2.0 LTS / Polars 2.2) para datasets médios.',
    modernTrends: [
      'Pipelines declarativos com Apache Airflow 3.4 e dbt (1.12 / v2.x) com testes de unicidade, não-nulidade e linhagem automática antes de promover dados para BI/ML.',
      'Substituição de polling SQL pesado por CDC em tempo real via Debezium 3.8 ou ingestão incremental padronizada.',
      'Uso de Polars 2.2 e DuckDB 2.0 LTS em jobs médios para reduzir custos de clusters Spark em 5–10x quando não há escala multi-TB.',
    ],
    commonPitfalls: [
      'Processar reprocessamentos sem particionamento idempotente, gerando duplicação silenciosa de receitas e métricas.',
      'Misturar lógica de negócio crítica em notebooks ad-hoc sem CI/CD, revisão de código nem gestão de segredos.',
    ],
  },
  'apache-kafka': {
    dayToDayContext:
      'Em produção atual, o Apache Kafka 4.4 corre exclusivamente em modo KRaft (100% sem ZooKeeper), ligado a Schema Registry (Avro/Protobuf), protocolo KIP-848 para rebalanceamentos suaves, Dead Letter Queues estruturadas e monitorização contínua de consumer lag e ISR.',
    modernTrends: [
      'Consolidação na série Kafka 4.x (4.4) exclusivamente em KRaft, eliminando ZooKeeper e acelerando failover do controlador.',
      'Governança rigorosa com Schema Registry (BACKWARD/FULL compatibility), KIP-848 e padrão Transactional Outbox para consistência BD-Kafka.',
      'Tiered Storage (descarregar segmentos antigos para Object Storage S3/Azure Blob) para retenção longa a baixo custo.',
    ],
    commonPitfalls: [
      'Subdimensionar partições ou escolher chaves de particionamento enviesadas (hot partitions), bloqueando consumidores paralelos.',
      'Fazer chamadas HTTP síncronas lentas dentro do loop `poll()` do consumidor provocando rebalanceamentos em cascata.',
    ],
  },
  'apache-spark': {
    dayToDayContext:
      'Equipas de dados modernas exploram Apache Spark 4.3 com Adaptive Query Execution (AQE) ativo por omissão, Spark Connect para desacoplar clientes leves (Python/IDE) do cluster e otimização contínua de shuffle, skew joins e compactação Iceberg v3 / Delta Lake 4.5.',
    modernTrends: [
      'Adaptive Query Execution (AQE) no Spark 4.3 ajustando partições pós-shuffle, convertendo joins e mitigando Data Skew automaticamente.',
      'Spark Connect consolidado permitindo desenvolver e depurar localmente contra clusters remotos sem empacotar JARs manualmente.',
      'Escrita em tabelas Delta Lake 4.5 / Iceberg 1.12 com deletion vectors, Liquid Clustering e manutenção programada (`OPTIMIZE` e `VACUUM`).',
    ],
    commonPitfalls: [
      'Usar `.collect()` ou UDFs Python row-by-row em datasets grandes, anulando a vetorização Catalyst/Tungsten.',
      'Deixar jobs Structured Streaming sem `watermark` nem `checkpointLocation` durável, causando crescimento infinito de estado.',
    ],
  },
  'bases-dados-relacionais': {
    dayToDayContext:
      'No quotidiano de backend e DBA (dez/2026), PostgreSQL 19, MySQL 9.7 LTS (e linha CalVer 26.x) e SQL Server 2025 (17.0) suportam workloads transacionais e híbridos (incluindo pesquisa vetorial com `pgvector` e vetores nativos), exigindo migrações Zero-Downtime (Expand-and-Contract), Connection Pooling (PgBouncer) e análise via `EXPLAIN (ANALYZE, BUFFERS)`.',
    modernTrends: [
      'Adoção de PostgreSQL 19, MySQL 9.7 LTS e SQL Server 2025 (17.0) com migrações Expand-and-Contract e índices `CONCURRENTLY` sem bloqueios.',
      'Workloads híbridos ACID + Vetorial (`pgvector` e suporte vetorial nativo no SQL Server 2025) para RAG/AI sem duplicar infraestruturas.',
      'Observabilidade contínua com `pg_stat_statements`, Performance Schema e Query Store para otimizar top queries por tempo, I/O e cache miss.',
    ],
    commonPitfalls: [
      'Abrir milhares de ligações diretas de microserviços ou lambdas à base de dados sem connection pooler.',
      'Executar `ALTER TABLE ... ADD COLUMN NOT NULL DEFAULT` ou `CREATE INDEX` bloqueantes em horário de pico.',
    ],
  },
  'data-warehousing': {
    dayToDayContext:
      'Os Data Warehouses modernos combinam modelação dimensional (Star Schema + SCD Tipo 2) com motores colunares elásticos (Snowflake, BigQuery, ClickHouse, Fabric/Databricks SQL), interoperabilidade Iceberg v3 / Delta 4.5, separação compute/storage e governança Medallion (Bronze/Silver/Gold).',
    modernTrends: [
      'Camada semântica unificada (MetricFlow / Cube / LookML) evitando que cada dashboard defina "Receita Líquida" de forma diferente.',
      'Controlo de custos FinOps por warehouse/cluster, clustering keys em tabelas grandes e limites de timeout/bytes por query.',
      'SCD Tipo 2 declarativo (`dbt snapshots` em dbt 1.12 / v2.x) para auditar alterações históricas de clientes, contratos e tabelas de preços.',
    ],
    commonPitfalls: [
      'Expor tabelas Bronze brutas diretamente aos utilizadores finais de BI, gerando consultas lentas e números inconsistentes.',
      'Fazer `SELECT *` em tabelas colunares cloud faturadas por bytes lidos (BigQuery/Athena).',
    ],
  },
  'business-intelligence': {
    dayToDayContext:
      'Equipas de BI e Observabilidade operam hoje métricas de negócio e técnicas lado a lado: Power BI com Semantic Models governados e RLS, aliado a Grafana 13.4, Prometheus 3.17 (3.13 LTS) e OpenTelemetry (Collector Contrib v1.6+ com Transform Processor estável) para rastreio unificado de latência, erros e SLAs.',
    modernTrends: [
      'Adoção do OpenTelemetry Collector + Grafana Alloy com Grafana 13.4 e Prometheus 3.x (3.13 LTS / 3.17) como padrão único de métricas, logs e traces.',
      'Exemplars no Prometheus/Grafana ligando diretamente um pico de latência p99 no gráfico ao Trace ID exato que falhou.',
      'Governança BI com certificação de datasets, Row-Level Security (RLS) e versionamento Git (PBIP) de relatórios críticos.',
    ],
    commonPitfalls: [
      'Criar métricas Prometheus com labels de cardinalidade infinita (ex.: `user_id`, `request_id`), esgotando a memória do TSDB.',
      'Construir painéis cheios de gráficos sem definir alertas acionáveis orientados a SLOs (Error Budget Burn Rate).',
    ],
  },
  'linux-infraestrutura': {
    dayToDayContext:
      'A administração Linux atual apoia-se em Ubuntu 26.04 LTS (Resolute Raccoon, Kernel 7.0 e coreutils/sudo em Rust), Debian 13 (Trixie) e RHEL 10.3/9.9 — geridos como código (Ansible/cloud-init), systemd completo (timers, cgroups v2, `systemd-oomd`), troubleshooting com `ss`/`journalctl`/eBPF e firewall `nftables`.',
    modernTrends: [
      'Transição para Ubuntu 26.04 LTS (Kernel 7.0, Wayland, Inference Snaps), Debian 13 e RHEL 10 com `nftables` e observabilidade eBPF.',
      'Substituição de `cron` isolado por `systemd` Timers com `OnCalendar`, limites cgroups v2 (`MemoryMax`) e logs estruturados no `journald`.',
      'Automação 100% declarativa via Ansible/OpenTofu evitando alterações manuais ad-hoc via SSH (*snowflake servers*).',
    ],
    commonPitfalls: [
      'Usar `chmod 777` ou desativar SELinux/AppArmor para "resolver rápido" erros de permissões em produção.',
      'Ignorar rotação e limites de retenção do `/var/log/journal`, enchendo a partição raiz e parando serviços críticos.',
    ],
  },
  docker: {
    dayToDayContext:
      'No dia a dia de contentorização atual (Docker Engine 29.x com containerd image store por omissão e TLS pós-quântico), equipas constroem imagens mínimas multi-stage (`distroless`/Alpine) com Buildx/Bake, utilizador não-root obrigatório, Compose Watch e análise de CVEs + SBOM no build.',
    modernTrends: [
      'Docker Engine 29.x com containerd image store por omissão, imagens multi-arch (`amd64`/`arm64`) e scans Trivy 0.77 / Docker Scout integrados.',
      'Execução em modo non-root (`USER 10001`), sistema de ficheiros `read_only: true` e remoção de Linux Capabilities (`cap_drop: ALL`).',
      'Geração automática de SBOM (Software Bill of Materials) e assinatura de imagens com Cosign/Sigstore.',
    ],
    commonPitfalls: [
      'Copiar `.env`, chaves SSH ou tokens para dentro de camadas do `Dockerfile` (ficam expostos no histórico da imagem).',
      'Usar tags mutáveis `:latest` em ambientes de staging/produção perdendo reprodutibilidade.',
    ],
  },
  kubernetes: {
    dayToDayContext:
      'Clusters Kubernetes v1.38 atuais consolidam in-place pod resizing e pod-level resource budgets estáveis, Gateway API v1.6 (substituindo Ingress legado), Cilium v1.20 (eBPF) com NetworkPolicies zero-trust, GitOps (Argo CD v3.6), autoscaling KEDA v2.21 / Karpenter v1.15 e Pod Security Standards.',
    modernTrends: [
      'Kubernetes v1.38 com in-place resource resizing estável e migração de Ingress legado para Gateway API v1.6 (canary/header routing e TLS gerido).',
      'Cilium v1.20 (eBPF) para NetworkPolicies L3/L4/L7 e observabilidade Hubble, aliado a KEDA v2.21 e Karpenter v1.15 (GPU-aware provisioning).',
      'Uso de External Secrets Operator + Workload Identity (IRSA/Azure Workload ID) eliminando Secrets estáticos em YAML.',
    ],
    commonPitfalls: [
      'Deixar Pods sem `resources.requests/limits` ou sem `ReadinessProbe`, causando OOMKills em cadeia ou tráfego enviado para Pods frios.',
      'Operar clusters sem `PodDisruptionBudget` (PDB) nem `TopologySpreadConstraints`, derrubando apps durante upgrades de nós.',
    ],
  },
  'devops-cicd': {
    dayToDayContext:
      'Equipas DevOps e Platform Engineering atuais eliminam credenciais cloud estáticas usando OIDC federation, gerem IaC com OpenTofu v1.13 ou Terraform v1.17, promovem apps via Argo CD v3.6 (Server-Side Diff por omissão) e reforçam Supply Chain Security com Trivy v0.77 e pinning obrigatório por commit SHA em Actions.',
    modernTrends: [
      'Autenticação sem segredos em CI/CD (GitHub Actions / GitLab CI OIDC -> AWS IAM / Azure Entra Federated Identity) e pinning de Actions por commit SHA.',
      'GitOps com Argo CD v3.6 (Server-Side Diff padrão) e IaC testável com OpenTofu v1.13 / Terraform v1.17 com drift detection.',
      'Deployment progressivo (Canary / Blue-Green) com rollback automático baseado em métricas Prometheus/Grafana e scans Trivy v0.77 + SBOM/SLSA.',
    ],
    commonPitfalls: [
      'Referenciar GitHub Actions ou imagens de segurança por tags mutáveis em vez de commit SHA/digest, abrindo riscos de supply chain.',
      'Guardar estado Terraform/OpenTofu localmente ou sem locking/encriptação, corrompendo infraestrutura em equipa.',
    ],
  },
  'desenvolvimento-software': {
    dayToDayContext:
      'O desenvolvimento backend moderno combina Arquitetura Hexagonal/Clean, Java 25 LTS + Spring Boot 4.2 (Spring Framework 7), .NET 10 LTS ou TypeScript/Python tipado, contratos OpenAPI 3.2, testes reais com Testcontainers e resiliência distribuída (Idempotency Keys, Outbox, Circuit Breaker).',
    modernTrends: [
      'Adoção de Java 25 LTS (com Virtual Threads amadurecidos), Spring Boot 4.2 e .NET 10 LTS com Testcontainers para testes reais de SQL, Kafka e Redis no CI.',
      'Contratos API-First em OpenAPI 3.2 (com suporte nativo a método QUERY, tags hierárquicas e streaming) e erros padronizados RFC 9457.',
      'Rate limiting, Idempotency-Key em APIs de escrita e observabilidade nativa com OpenTelemetry + OAuth 2.1 (PKCE obrigatório).',
    ],
    commonPitfalls: [
      'Fazer chamadas HTTP síncronas sem timeouts nem Circuit Breaker, esgotando threads de toda a aplicação em cascata.',
      'Validar apenas no frontend ou expor entidades de base de dados diretamente nos DTOs da API REST.',
    ],
  },
  'backup-protecao-dados': {
    dayToDayContext:
      'Na proteção de dados atual, backup sem imutabilidade é considerado insuficiente: equipas implementam a regra 3-2-1-1-0 com Object Lock (Compliance mode), Linux Hardened Repositories, Veeam B&R v13.2 com deteção avançada de malware, credenciais fora do domínio AD e testes automáticos regulares de restauro.',
    modernTrends: [
      'Imutabilidade WORM obrigatória tanto on-premises (XFS + fast clone + single-use creds) como em cloud (S3/Azure Immutable Blob).',
      'Automação de testes de recuperação (*SureBackup* / validação de hash e arranque de BD) e análise inline anti-malware (Veeam v13.2) com registo auditável.',
      'Proteção dedicada de workloads SaaS (Microsoft 365 Exchange/SharePoint/Entra ID) fora da retenção nativa do fornecedor.',
    ],
    commonPitfalls: [
      'Ligar o servidor de backup e a gestão de storage ao mesmo Active Directory de produção (compromisso único apaga tudo).',
      'Confiar em "Backup Job Succeeded" sem nunca ter testado um restauro completo até ao arranque da aplicação.',
    ],
  },
  'plataformas-backup-storage': {
    dayToDayContext:
      'A administração enterprise atual integra VMware/Proxmox/KVM com Veeam Backup & Replication v13.2 (Web UI expandida e deteção avançada de malware), Veeam Kasten K10 v9.0 para Kubernetes e arrays NetApp ONTAP 9.19/9.20 com SnapMirror, SnapLock e Autonomous Ransomware Protection (ARP).',
    modernTrends: [
      'Veeam v13.2 com gestão Web UI ampliada e deteção proativa de ameaças, combinado com NetApp ONTAP 9.19/9.20 e ARP automático.',
      'Backup application-consistent para Kubernetes com Veeam Kasten K10 v9.0 + Kanister capturando PVCs e manifestos em simultâneo.',
      'Separação estrita de redes SAN/Backup/Mgmt com autenticação MFA obrigatória nas consolas vCenter, Veeam e ONTAP.',
    ],
    commonPitfalls: [
      'Usar Network Mode (NBD) lento para centenas de VMs em vez de Direct SAN / HotAdd corretamente dimensionado.',
      'Permitir snapshots VMware abertos durante semanas em produção degradando performance de disco e bloqueando consolidação.',
    ],
  },
  'continuidade-negocio-dr': {
    dayToDayContext:
      'Planos modernos de BCDR evoluíram para ciber-recuperação (ransomware e ataque à identidade) alinhada ao RJC/NIS2 (Decreto-Lei n.º 125/2025 em vigor em Portugal desde abril/2026): incluem BIA atualizado, Tiering de RPO/RTO, recuperação isolada em Clean Room e dupla rotação de `krbtgt` no Active Directory.',
    modernTrends: [
      'Clean Room Recovery (ambiente isolado sem rede de produção) para analisar forensemente e validar backups antes de restaurar.',
      'Planos de continuidade e notificação de incidentes em 24h alinhados com o RJC/NIS2 (DL 125/2025) e exercícios Tabletop multidisciplinares.',
      'Recuperação de identidade (Active Directory Forest Recovery + Entra ID Break-Glass) tratada formalmente como Prioridade Zero.',
    ],
    commonPitfalls: [
      'Tratar replicação síncrona/assíncrona (SnapMirror/Zerto) como substituta de backup imutável (a replicação propaga dados encriptados em segundos).',
      'Manter o plano DR guardado apenas num SharePoint ou Wiki interno que fica inacessível durante o incidente.',
    ],
  },
  'ciberseguranca-sgsi-iso27001': {
    dayToDayContext:
      'Analistas e gestores de segurança atuais unem operação técnica diária (triagem SIEM/EDR, priorização CISA KEV + EPSS, gestão IAM/PAM) com governação **ISO/IEC 27001:2022** (93 controlos + emenda climática), **NIST CSF 2.0** (6 funções com *Govern*) e o novo **Regime Jurídico da Cibersegurança (RJC / NIS2, DL 125/2025 + Reg. 756/2026)** em vigor em Portugal desde abril/2026.',
    modernTrends: [
      'Conformidade prática NIS2/RJC em Portugal: registo obrigatório no *MyCiber* (CNCS), reporte em 24h e responsabilização da gestão de topo.',
      'Vulnerability Management orientado a risco real (KEV + EPSS + exposição Internet) e recolha contínua de evidências ISO 27001:2022 (*Compliance-as-Code*).',
      'Alinhamento estratégico entre NIST CSF 2.0 (*Govern*), gestão de fornecedores (TPRM) e Security-by-Design em projetos cloud e IA.',
    ],
    commonPitfalls: [
      'Acumular alertas SIEM sem tuning, levando a fadiga de alertas onde incidentes reais passam despercebidos.',
      'Tratar a ISO 27001 ou o RJC/NIS2 como exercício documental isolado dos controlos técnicos reais em endpoints, cloud e IAM.',
    ],
  },
  'seguranca-microsoft-cloud-secops': {
    dayToDayContext:
      'Em ambientes híbridos atuais, o SecOps Microsoft unifica AD Tiering + LAPS/gMSA com Entra ID + PIM + Conditional Access, opera a plataforma unificada **Microsoft Sentinel + Defender XDR** (incluindo o **Microsoft Sentinel MCP Server** autenticado via Entra ID para consultas assistidas) e endurece endpoints e redes.',
    modernTrends: [
      'Microsoft Sentinel Data Lake & MCP Server (autenticado via Entra ID) permitindo consultas KQL e triagem assistida por agentes com RBAC estrito.',
      'Substituição de acessos admin permanentes por Entra ID PIM Just-In-Time + Phishing-Resistant MFA (FIDO2/Passkeys).',
      'Correlação híbrida com Data Collection Rules (DCR), regras ASR (Attack Surface Reduction) e Windows LAPS gerido no Entra ID/AD.',
    ],
    commonPitfalls: [
      'Deixar interfaces de gestão de switches/firewalls ou contas Domain Admin (Tier 0) utilizáveis a partir de portáteis comuns de utilizadores.',
      'Ativar regras SIEM/Defender ou integrações MCP sem testar exclusões, escopos mínimos de leitura e contenção de tokens roubados (AiTM).',
    ],
  },
  'ecossistema-microsoft-defender-auditorias': {
    dayToDayContext:
      'Equipas Microsoft operam a consola unificada Defender XDR (MDE/MDO/MDI/MDA) integrada ao Sentinel Data Lake e MCP Server, gerem conformidade no Intune (MDM/MAM) ligada ao Conditional Access, auditam tenants com Maester/Graph e sustentam auditorias ISO 27001:2022, RJC/NIS2 (*MyCiber*) e TPRM.',
    modernTrends: [
      'Automatic Attack Disruption no Defender XDR isolando dispositivos e contas comprometidas em segundos fora de horas.',
      'Compliance-as-Code com frameworks como Maester / Microsoft Graph para validar continuamente dezenas de controlos Entra/M365/Intune.',
      'Validação contínua de eficácia defensiva (Purple Teaming / BAS) cruzando testes ofensivos com alertas reais no Sentinel e Defender.',
    ],
    commonPitfalls: [
      'Permitir consentimento livre de apps OAuth no Entra ID ou esquecer contas Guest B2B inativas com acesso a SharePoint/Teams.',
      'Ativar políticas Conditional Access sem exclusão rigorosa e monitorização das duas contas Break-Glass.',
    ],
  },
  'ai-ciberseguranca': {
    dayToDayContext:
      'Em dezembro de 2026, equipas de cibersegurança operam em duas frentes maduras: copilotos RAG/UEBA e servidores MCP no SOC com revisão humana (*Human-in-the-Loop*) e defesa contra o **OWASP Top 10 for Agentic Applications (2026)** (`ASI01`–`ASI10`), sob aplicação efetiva das regras de transparência/GPAI do **EU AI Act** (desde 2/ago/2026) e do **RJC/NIS2**.',
    modernTrends: [
      'Defesa específica para agentes autónomos alinhada ao **OWASP Agentic Top 10 (2026)**: mitigação de *Goal Hijack*, *Tool Misuse*, *Privilege Abuse* e *Memory Poisoning*.',
      'Enterprise AI Gateways com Zero Data Retention (ZDR), DLP e conformidade com Art. 50 do EU AI Act (marcação/transparência de conteúdo gerado por IA) e ajustes do Digital Omnibus (Reg. 2026/1744).',
      'AI Red Teaming contínuo (PyRIT / Garak) medindo Attack Success Rate (ASR) vs. False Refusal Rate antes de cada release.',
    ],
    commonPitfalls: [
      'Dar permissões amplas de escrita ou acesso direto a APIs internas a um agente LLM sem validação determinística nem aprovação humana.',
      'Fazer indexing de documentos confidenciais num Vector DB partilhado sem respeitar as ACLs do utilizador que pergunta.',
    ],
  },
  'detection-engineering': {
    dayToDayContext:
      'Equipas modernas de Detection Engineering tratam regras como software (Detection-as-Code em Git com Sigma/pySigma e testes em CI), gerem cobertura ponderada por telemetria real no MITRE ATT&CK, operam múltiplos SIEMs (Sentinel/Data Lake, Google SecOps, Splunk ES, XSIAM, CrowdStrike Next-Gen SIEM) com RBA e alavancam assistentes via MCP Server para acelerar tuning.',
    modernTrends: [
      'Detection-as-Code (DaC) obrigatório com validação automática de metadados MITRE, unit tests positivos/negativos e transpilação multi-SIEM.',
      'Adoção de modelos comuns de telemetria (OCSF / ASIM / UDM) e monitorização proativa de fontes silenciosas e atrasos de ingestão.',
      'Risk-Based Alerting (RBA) e correlação comportamental híbrida (AD Kerberos/DCSync + Entra ID AiTM/OAuth + DNS/JA4) reduzindo ruído em > 70%.',
    ],
    commonPitfalls: [
      'Criar exclusões amplas por conta ou host para calar falsos positivos, abrindo atalhos cegos triviais para atacantes.',
      'Pintar técnicas de verde no MITRE ATT&CK sem validar se a telemetria real chega a 100% dos ativos nem testar com Atomic Red Team.',
    ],
  },
  'ai-products-engineering-hub': {
    dayToDayContext:
      'Equipas de AI Engineering em Hubs internos combinam engenharia Full Stack (SSE streaming, BFFs OAuth 2.1/OIDC, pgvector hybrid search) com plataformas partilhadas (AI Router, servidores **MCP** governados, Prompt Registry SemVer e Eval Gates em CI), cumprindo **ISO/IEC 42001:2023**, obrigações de transparência do **EU AI Act (Art. 50)** e mitigação **OWASP Agentic AI (2026)**.',
    modernTrends: [
      'Eval-Driven Development & Eval Gates em CI/CD bloqueando regressões de Faithfulness, JSON Schema compliance ou custo antes de chegar a produção.',
      'Adoção de Model Context Protocol (MCP) como interface padrão com ferramentas internas, com OAuth 2.1 e least-privilege capability scoping.',
      'AI-First Engineering estruturado com `AGENTS.md`, OpenTelemetry GenAI traces e templates Golden Path multiplicando produtividade sem acumular dívida técnica.',
    ],
    commonPitfalls: [
      'Reimplementar clientes LLM, chunking e guardrails em cada novo produto em vez de evoluir frameworks reutilizáveis no Hub.',
      'Usar coding agents sem regras arquiteturais (`AGENTS.md`) nem testes determinísticos, gerando dívida técnica e regressões silenciosas.',
    ],
  },
  'automacao-n8n-soar-workflows': {
    dayToDayContext:
      'Equipas modernas de Engenharia, IT Ops e SecOps usam **n8n v3.x** (3.7.x) self-hosted em Queue Mode (ou Shuffle/Windmill/Power Automate) como plano de controlo e orquestração **MCP**: normalizam alertas SIEM, enriquecem IoCs com VirusTotal/AbuseIPDB/MISP, aplicam OAuth 2.1 / capability scoping e exigem aprovações Human-in-the-Loop antes de contenções críticas.',
    modernTrends: [
      'n8n v3.x atuando como camada segura de orquestração MCP (com OAuth 2.1, least-privilege tool scoping e proteção anti-Tool Poisoning).',
      'AI Workflows com Structured Output (JSON Schema) e delimitadores anti-Indirect Prompt Injection para triagem de emails, tickets e resumos SOC.',
      'GitOps de automatismos (exportação contínua de workflows JSON, Error Workflows globais, idempotência e métricas Prometheus).',
    ],
    commonPitfalls: [
      'Expor webhooks sem validação HMAC-SHA256 ou deixar nós de HTTP Request abertos a SSRF contra redes internas e cloud metadata.',
      'Automatizar contenção (bloqueio IP / isolamento EDR) sem allowlist nem proteção explícita para contas Break-Glass e ativos Tier 0.',
    ],
  },
  'mlops-engenharia-ml-producao': {
    dayToDayContext:
      'Equipas modernas de MLOps operam pipelines reprodutíveis CI/CD/CT com **MLflow 3.18** (tracking, prompts, evals e observabilidade unificados), DVC/Iceberg 1.12/Delta 4.5, Feature Stores (Feast), serving em Triton/KServe/BentoML/vLLM, deteção de Drift (PSI, KS, Evidently) e conformidade **ISO/IEC 42001:2023** e **EU AI Act** (transparência/GPAI desde ago/2026).',
    modernTrends: [
      'Substituição de formatos `.pkl` inseguros por ONNX e Safetensors auditados via ModelScan e acompanhados de AIBOM (CycloneDX).',
      'Convergência MLOps + LLMOps no MLflow 3.18: a mesma plataforma gere modelos preditivos, prompts, traces e Eval Gates com OpenTelemetry.',
      'FinOps GPU ativo com Spot Instances para treino, quantização FP8/4-bit, Multi-LoRA serving e autoscale-to-zero em não-produção.',
    ],
    commonPitfalls: [
      'Deixar lógica de transformação de features fora do artefacto do modelo/Feature Store, criando Training-Serving Skew silencioso em produção.',
      'Fazer Continuous Training automático sem validar primeiro se o drift veio de falha de ETL (null spikes / schema break) e sem Quality Gate Champion vs. Challenger.',
    ],
  },
  'agent-soc-inteligencia-artificial': {
    dayToDayContext:
      'SOCs modernos combinam Agentes de IA em arquitetura Supervisor + Especialistas (Phishing, Identidade, EDR, Intel) ligados via servidores **MCP Read-Only** (incluindo o **Microsoft Sentinel MCP Server** via Entra ID), automatizando triagem Tier 1 e Text-to-KQL/SPL com Schema Grounding, protegidos contra o **OWASP Agentic Top 10 (2026)** e preservando contenção sob aprovação **HITL**.',
    modernTrends: [
      'Adoção do Microsoft Sentinel MCP Server e servidores MCP Read-Only com OAuth 2.1, allowlists de queries e sanitização anti-Log Poisoning.',
      'Hardening específico contra riscos OWASP Agentic AI (2026): *ASI01 Goal Hijack*, *ASI02 Tool Misuse*, *ASI03 Privilege Abuse* e *ASI06 Memory Poisoning*.',
      'Avaliação contínua com Golden Incidents (FNR = 0% obrigatório, Precision@Verdict e custo/latência por alerta) para promoção Shadow -> Co-Pilot -> Autonomia Condicional.',
    ],
    commonPitfalls: [
      'Injetar campos brutos não sanitizados de User-Agent, emails ou processos diretamente no prompt do agente, permitindo Log Poisoning e falsos encerramentos.',
      'Conceder permissões de escrita/contenção autónoma ao agente sem aprovação humana explícita nem proteção de contas Break-Glass e ativos Tier 0.',
    ],
  },
  'engenharia-publica-db-devops-seg-ai': {
    dayToDayContext:
      'Equipas técnicas na Administração Pública (dez/2026) gerem ambientes híbridos com SQL Server 2025 (17.0), MySQL 9.7 LTS e PostgreSQL 19, Azure DevOps YAML + Docker 29 não-root, servidores Ubuntu 26.04 LTS / Debian 13 / RHEL 10 e Windows Server, sob cumprimento do **RJC/NIS2 (DL 125/2025, registo *MyCiber*)**, RGPD e **EU AI Act** (transparência Art. 50 em vigor desde ago/2026; prazos ajustados pelo Digital Omnibus para alto risco Anexo III).',
    modernTrends: [
      'Migrações versionadas (Flyway/Liquibase/EF Migrations) em SQL Server 2025, PostgreSQL 19 e MySQL 9.7 LTS com Query Store e pg_stat_statements.',
      'Pipelines Azure DevOps YAML com Quality Gates bloqueantes (SAST, SCA, Trivy 0.77 e aprovações por Environment) e cumprimento RJC/NIS2 (notificação 24h CNCS).',
      'Integração segura de IA com gateways internos, mascaramento PII/RGPD, marcação/transparência Art. 50 do EU AI Act e revisão humana obrigatória (HITL).',
    ],
    commonPitfalls: [
      'Manter snapshots/checkpoints Hyper-V abertos semanas em produção achando que substituem backups testados e imutáveis.',
      'Enviar dados pessoais identificáveis (NIF, CC, IBAN, processos clínicos/académicos) em claro para APIs externas de IA ou deixar decisões administrativas sem revisão humana.',
    ],
  },
  'engenharia-publica-software-webservices': {
    dayToDayContext:
      'Projetos públicos de software e integração (dez/2026) combinam **Java 25 LTS / Spring Boot 4.2**, **.NET 10 LTS**, **PHP 8.6 / Laravel 13** (atenção: PHP 8.2 chega a EOL em 31/dez/2026) e **Django 6.1**, frontends acessíveis (**WCAG 2.2 / ISO/IEC 40500:2025**), contratos **OpenAPI 3.2** / WSDL e autenticação federada **OAuth 2.1 / OIDC** com JWT.',
    modernTrends: [
      'Conceção API-First com OpenAPI 3.2 (tags hierárquicas, método QUERY e streaming), linting automático (Spectral) e mocks imediatos (WireMock).',
      'Acessibilidade obrigatória segundo **WCAG 2.2 AA (ISO/IEC 40500:2025)** e interoperabilidade aberta (OOAPI, iAP, Autenticação.Gov, princípio Once-Only).',
      'Adoção das diretrizes **OAuth 2.1** (draft-18): Authorization Code + PKCE obrigatório, Client Credentials + mTLS (M2M) e eliminação total de Implicit/ROPC.',
    ],
    commonPitfalls: [
      'Manter PHP 8.2 ou runtimes em fim de suporte após dezembro de 2026 sem plano de upgrade, acumulando CVEs sem correção.',
      'Aceitar XML/SOAP sem desativar entidades externas (XXE), renderizar dados com innerHTML (XSS) ou descodificar JWT sem validar assinatura via JWKS.',
    ],
  },
};
