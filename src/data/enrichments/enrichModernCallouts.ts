import { ChapterEnrichmentMap } from './types';

export const enrichModernCallouts: ChapterEnrichmentMap = {
  'mod01-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Padrão 2026: Table Formats Abertos (Iceberg 1.12 / Delta 4.5)',
        content:
          'Em plataformas modernas, evite acoplar tabelas críticas ao formato proprietário de um único motor: Apache Iceberg 1.12 (spec v3 com deletion vectors) ou Delta Lake 4.5 (native S3 conditional writes) sobre Object Storage garantem ACID, Time Travel e leitura simultânea por Spark, Trino, DuckDB e Snowflake.',
      },
    ],
  },
  'mod02-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Armadilha Real: Pipelines Sem Idempotência (Airflow 3.4 / dbt)',
        content:
          'Reexecutar um pipeline de ingestão (Apache Airflow 3.4 ou Debezium 3.8) após falha de rede nunca pode duplicar registos. Desenhe sempre cargas com `MERGE`/upsert ou substituição atómica por partição (`INSERT OVERWRITE` / `DELETE+INSERT`).',
      },
    ],
  },
  'mod03-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'Padrão Atual: Apache Kafka 4.4 em Modo KRaft (Sem ZooKeeper)',
        content:
          'Na série Apache Kafka 4.x (4.4), o KRaft é obrigatório e o ZooKeeper foi completamente removido. Combine com o novo protocolo de consumidor KIP-848 para rebalanceamentos suaves e maior estabilidade de produção.',
      },
    ],
  },
  'mod04-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Spark 4.3 vs. Motores In-Process (DuckDB 2.0 LTS / Polars 2.2)',
        content:
          'Avalie a escala real antes de subir um cluster Spark 4.3: se o dataset tem dezenas de GB e cabe num nó moderno, motores vetorizados como DuckDB 2.0 LTS ou Polars 2.2 executam em segundos e reduzem custos de compute drasticamente.',
      },
    ],
  },
  'mod05-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Cuidado em Produção: Migrações e Índices Bloqueantes',
        content:
          'Mesmo no PostgreSQL 19, MySQL 9.7 LTS ou SQL Server 2025, nunca crie um índice padrão nem altere tipos de coluna numa tabela quente em horário laboral sem `CONCURRENTLY` (PostgreSQL) ou `ALGORITHM=INPLACE` (MySQL) — o lock de metadados pode bloquear toda a API.',
      },
    ],
  },
  'mod06-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Governança de Métricas com Camada Semântica',
        content:
          'Centralize definições de KPIs (ex.: Margem Líquida, Churn Mensal) na camada Gold / Semântica (dbt 1.12 / v2.x, MetricFlow ou Cube) em vez de cada analista recriar fórmulas diferentes nos seus relatórios locais.',
      },
    ],
  },
  'mod07-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Explosão de Cardinalidade (Prometheus 3.x / Grafana 13.4)',
        content:
          'Nunca coloque IDs de utilizador, URLs completas com query strings ou UUIDs como labels em métricas Prometheus (3.13 LTS / 3.17) — envie esses detalhes para logs estruturados e Traces OpenTelemetry correlacionados por Trace ID no Grafana 13.4.',
      },
    ],
  },
  'mod08-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Baseline Linux 2026 & Diagnóstico Rápido',
        content:
          'Em ambientes atuais (Ubuntu 26.04 LTS / Debian 13 / RHEL 10), capture sempre `systemctl status`, `journalctl -u <servico> -n 100`, `ss -tulnp` e `df -h` antes de reiniciar um serviço que falhou — reiniciar primeiro destrói a pista da causa raiz.',
      },
    ],
  },
  'mod09-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Segurança Base em Contentores (Docker Engine 29.x)',
        content:
          'Contentores a correr como `root` ou com tags `:latest` não verificadas são risco imediato: utilize multi-stage builds, `USER` não-privilegiado, containerd image store, digests fixos e scan Trivy v0.77 antes do push.',
      },
    ],
  },
  'mod10-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Checklist de Resiliência Kubernetes v1.38',
        content:
          'Em produção (Kubernetes v1.38 + Gateway API v1.6 + Cilium v1.20), todo Deployment crítico deve definir `requests/limits` realistas, `readinessProbe`, `livenessProbe`, `PodDisruptionBudget` e `NetworkPolicy` restritiva por omissão.',
      },
    ],
  },
  'mod11-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'OIDC Sem Segredos & Hardening de Supply Chain CI/CD',
        content:
          'Use federação OIDC (sem Access Keys estáticas), fixe GitHub Actions críticas por commit SHA (após incidentes de supply chain em 2026), e valide builds com Trivy v0.77, OpenTofu v1.13 e Argo CD v3.6 (Server-Side Diff padrão).',
      },
    ],
  },
  'mod12-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'Stack Backend Atual: Java 25 LTS, Spring Boot 4.2 & .NET 10 LTS',
        content:
          'Em equipas modernas, combine Java 25 LTS / Spring Boot 4.2 ou .NET 10 LTS com contratos OpenAPI 3.2 e testes reais via Testcontainers (PostgreSQL/Kafka em contentores) para eliminar bugs subtis de dialeto SQL e serialização antes do deploy.',
      },
    ],
  },
  'mod13-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Imutabilidade WORM Não Negociável (Regra 3-2-1-1-0)',
        content:
          'Backup sem imutabilidade (Object Lock Compliance mode ou Linux Hardened Repository) é vulnerável a ransomware com privilégios elevados. Valide restauros regularmente com testes automatizados e análise anti-malware.',
      },
    ],
  },
  'mod14-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Isolamento de Consola (Veeam v13.2 / Kasten v9.0 / ONTAP 9.20)',
        content:
          'Nunca junte o servidor de backup ou as interfaces de gestão de storage ao domínio Active Directory corporativo nem partilhe passwords entre produção e plano de recuperação. Mantenha MFA ativo nas consolas Veeam v13.2, vCenter e ONTAP.',
      },
    ],
  },
  'mod15-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Replicação Não É Backup Imutável & Prazos RJC/NIS2',
        content:
          'Snapshots replicados propagam também ficheiros encriptados; combine sempre replicação (RTO baixo) com cópias imutáveis WORM e recuperação em Clean Room para cumprir as metas de continuidade e notificação em 24h do RJC/NIS2 (DL 125/2025).',
      },
    ],
  },
  'mod16-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Portugal 2026: RJC / NIS2 em Pleno Vigor (DL 125/2025)',
        content:
          'Desde 3 de abril de 2026, o Regime Jurídico da Cibersegurança (Decreto-Lei n.º 125/2025 + Reg. 756/2026) está em vigor: exige registo obrigatório no *MyCiber* (CNCS), reporte de incidentes significativos em 24h e alinhamento com ISO/IEC 27001:2022 e NIST CSF 2.0.',
      },
    ],
  },
  'mod17-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'Microsoft Sentinel MCP Server & Zero Trust Híbrido',
        content:
          'Em 2026, o Microsoft Sentinel oferece um servidor MCP nativo autenticado por Entra ID para consultar o Sentinel Data Lake e Defender XDR via linguagem natural — mantenha sempre RBAC de privilégio mínimo, PIM JIT e FIDO2/Passkeys.',
      },
    ],
  },
  'mod18-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Auditorias Contínuas (Maester / Graph) & Automatic Attack Disruption',
        content:
          'Substitua auditorias anuais estáticas por validação contínua com Maester/Microsoft Graph, mantenha o Automatic Attack Disruption ativo no Defender XDR e registe evidências contínuas para ISO 27001:2022 e RJC/NIS2.',
      },
    ],
  },
  'mod19-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Detection-as-Code + OCSF + Transpilação Multi-SIEM',
        content:
          'Normalize telemetria com OCSF/ASIM/UDM, versione regras Sigma em Git com testes unitários positivos/negativos em CI e priorize correlação comportamental (RBA) antes de ampliar o volume de alertas.',
      },
    ],
  },
  'mod20-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'Padrão 2026 para Produtos de IA: MCP, Eval Gates & Art. 50 EU AI Act',
        content:
          'Adoção de Model Context Protocol (MCP) com OAuth 2.1, Eval Regression Gates em CI/CD, ISO/IEC 42001:2023 e transparência de conteúdo gerado por IA (Art. 50 do EU AI Act em vigor desde agosto de 2026) tornam-se requisitos base de produção.',
      },
    ],
  },
  'mod21-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'n8n v3.x como Plano de Controlo Seguro para MCP',
        content:
          'Ao orquestrar agentes e Playbooks SOAR no n8n v3.x, enforce OAuth 2.1, capability scoping por ferramenta (privilégio mínimo), proteção anti-Tool Poisoning e aprovação Human-in-the-Loop antes de qualquer ação de contenção.',
      },
    ],
  },
  'mod22-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'MLOps + LLMOps Unificados no MLflow 3.18',
        content:
          'O MLflow 3.18 consolida tracking de treino, versionamento de prompts, observabilidade e avaliação de LLMs. Combine com Safetensors/ModelScan, AIBOM (CycloneDX) e governação ISO/IEC 42001:2023.',
      },
    ],
  },
  'mod23-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'OWASP Top 10 for Agentic Applications (2026) no SOC',
        content:
          'Agentes SOC ligados via MCP devem mitigar explicitamente `ASI01` (Goal Hijack), `ASI02` (Tool Misuse), `ASI03` (Privilege Abuse) e `ASI06` (Memory Poisoning) — nunca injete logs brutos sem sanitização e mantenha ferramentas MCP em modo Read-Only.',
      },
    ],
  },
  'mod24-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Enquadramento Legal 2026 na Administração Pública',
        content:
          'Sistemas públicos com BD híbrida (SQL Server 2025 / PostgreSQL 19 / MySQL 9.7 LTS) e IA devem cumprir em simultâneo o RGPD, o RJC/NIS2 (DL 125/2025, registo *MyCiber* CNCS) e o EU AI Act (transparência Art. 50 ativa desde ago/2026; prazos de alto risco Anexo III ajustados pelo Digital Omnibus).',
      },
    ],
  },
  'mod25-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Aviso de Ciclo de Vida & Normas 2026',
        content:
          'O PHP 8.2 atinge fim de suporte de segurança a 31 de dezembro de 2026 — planeie migração para PHP 8.3–8.6 (Laravel 13). Nos novos projetos, adote Java 25 LTS / Spring Boot 4.2, .NET 10 LTS, Django 6.1, OpenAPI 3.2, OAuth 2.1 (PKCE obrigatório) e WCAG 2.2 (ISO/IEC 40500:2025).',
      },
    ],
  },
  'ai-sec-cap01': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'best-practice',
        title: 'Human-in-the-Loop & OWASP Agentic Top 10 (2026)',
        content:
          'Use LLMs e agentes via MCP (Read-Only) para resumir incidentes, gerar queries KQL e enriquecer alertas em segundos, mas exija aprovação humana determinística antes de executar ações destrutivas e proteja contra `ASI01`–`ASI10` (OWASP Agentic Top 10 2026).',
      },
    ],
  },
  'ai-sec-cap07': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'warning',
        title: 'Obrigações Reais em 2026: EU AI Act (Art. 50 / Omnibus) + RGPD + RJC/NIS2',
        content:
          'As regras de transparência (Art. 50) e GPAI do EU AI Act estão em aplicação desde 2 de agosto de 2026 (com prazos de alto risco Anexo III ajustados pelo Digital Omnibus / Reg. 2026/1744), em paralelo com o RJC/NIS2 em Portugal (DL 125/2025). Submeter dados pessoais a APIs públicas sem ZDR e DPIA configura incidente direto.',
      },
    ],
  },
  'ai-sec-cap11': {
    extraSubtopics: [],
    extraCodeExamples: [],
    callouts: [
      {
        variant: 'note',
        title: 'Visão Integrada: Soberania Tecnológica + Treino Prático + Literacia Escolar',
        content:
          'Reutilizar a mesma infraestrutura soberana (on-premises/UE, modelos Safetensors e redes VLAN isoladas) para I&D em IA defensiva, exercícios Cyber Range e oficinas escolares seguras maximiza impacto estratégico, cumpre RGPD/EU AI Act/RJC-NIS2 e forma a próxima geração de talento ético.',
      },
    ],
  },
};
