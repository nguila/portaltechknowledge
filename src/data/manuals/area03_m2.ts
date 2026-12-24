import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A3_M2: TechnicalManualModule = {
  id: 'a3-m2',
  code: 'A3-M2',
  areaNumber: 3,
  title: 'Segurança de Redes e Aplicações Web',
  subtitle:
    'Defesa em profundidade, zonas/DMZ, microssegmentação, firewalls/NGFW/WAF, IDS/IPS e mitigação estrutural de SQLi, XSS, CSRF, SSRF e Broken Access Control.',
  status: 'completo',
  estimatedReadingMinutes: 55,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 3: «Segurança de redes: segmentação, firewalls e IDS/IPS» e «Vulnerabilidades e segurança em aplicações web».',
  relatedPecArea: 3,
  introduction: [
    'Mesmo com criptografia forte, arquiteturas planas sem segmentação ou APIs web com falhas de validação permitem compromisso rápido e movimentação lateral. A defesa moderna combina segmentação de rede com segurança estrutural na camada aplicacional.',
    'Este módulo aborda zonas de confiança (Internet/DMZ/LAN/Gestão), evolução de firewalls (stateless, stateful, NGFW, WAF), deteção/prevenção de intrusão (IDS vs. IPS) e as principais classes de vulnerabilidades web referenciadas pela OWASP.',
  ],
  learningObjectives: [
    'Desenhar segmentação de rede em zonas de confiança (DMZ, produção, gestão OOB) e aplicar princípios Zero Trust.',
    'Distinguir firewall stateless, stateful, NGFW, WAF, IDS passivo e IPS inline.',
    'Explicar a causa raiz e a mitigação estrutural de SQL Injection, XSS, CSRF, SSRF, XXE e Broken Access Control.',
    'Reconhecer cabeçalhos HTTP de segurança defensiva (`CSP`, `HSTS`, `X-Content-Type-Options`, cookies `HttpOnly`/`Secure`/`SameSite`).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Defesa em Profundidade e Segmentação',
      origin: 'oficial',
      body: 'Nenhum controlo isolado é infalível. A segmentação separa serviços expostos (DMZ) de dados internos sensíveis e interfaces de administração (rede de gestão isolada), contendo o raio de impacto (*blast radius*) em caso de intrusão.',
    },
    {
      heading: 'IDS vs. IPS',
      origin: 'oficial',
      body: '**IDS (Intrusion Detection System)** atua fora de banda (cópia SPAN/TAP), analisa e gera alertas sem bloquear o pacote. **IPS (Intrusion Prevention System)** está *inline* no caminho do tráfego e pode descartar pacotes ou cortar sessões em tempo real.',
    },
    {
      heading: 'Causa Raiz das Vulnerabilidades Web',
      origin: 'oficial',
      body: 'A maioria das falhas de injeção ocorre porque a aplicação mistura **código/sintaxe** com **dados não confiáveis** fornecidos pelo utilizador (SQLi, XSS, Command Injection). A mitigação estrutural separa sempre estrutura de dados.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Evolução de Firewalls e WAF',
      origin: 'oficial',
      body: 'Os filtros de rede evoluem consoante o contexto que mantêm sobre o tráfego:',
      bulletPoints: [
        'Stateless (ACL): avalia cada pacote isoladamente por IP, porto e protocolo (não sabe se faz parte de uma sessão iniciada internamente).',
        'Stateful Inspection: mantém tabela de estado de ligações (TCP handshake, fluxos UDP pseudo-stateful), permitindo tráfego de retorno legítimo.',
        'NGFW (Next-Generation Firewall): adiciona identificação aplicacional (L7), integração com identidade de utilizador e IPS integrado.',
        'WAF (Web Application Firewall): inspeciona especificamente HTTP/HTTPS (JSON, parâmetros, cabeçalhos) para mitigar padrões de ataque web — atua como camada complementar, **nunca** substituindo correção do código fonte.',
      ],
    },
    {
      heading: '2. Deteção por Assinaturas vs. Anomalias',
      origin: 'oficial',
      body: 'Sistemas IDS/IPS (ex.: Suricata, Snort) combinam dois métodos: **assinaturas** (regras exatas para ameaças conhecidas — baixa taxa de falsos positivos mas cega a zero-days inéditos) e **anomalias/comportamento** (desvios face a uma *baseline* — pode detetar comportamentos novos mas exige tuning para reduzir falsos positivos).',
    },
    {
      heading: '3. Vulnerabilidades Web Críticas (OWASP Top 10)',
      origin: 'oficial',
      body: 'Cada classe exige uma defesa específica no lado do servidor:',
      bulletPoints: [
        'Broken Access Control (A01): falha em validar no servidor se o utilizador autenticado tem permissão sobre aquele registo específico (IDOR). Mitigação: negar por omissão e validar posse/função em cada endpoint.',
        'SQL Injection (SQLi, CWE-89): concatenação direta de input em queries SQL. Mitigação: **consultas parametrizadas (prepared statements)** e conta BD com menor privilégio.',
        'Cross-Site Scripting (XSS, CWE-79): injeção de script executado no browser da vítima (Refletido, Armazenado, DOM). Mitigação: *output encoding* contextual, evitar `innerHTML` e aplicar `Content-Security-Policy` (CSP).',
        'CSRF (Cross-Site Request Forgery): browser envia cookies automaticamente numa ação forjada por site terceiro. Mitigação: cookies `SameSite=Lax/Strict`, tokens anti-CSRF e verificação de `Origin`/`Referer`.',
        'SSRF (Server-Side Request Forgery): o servidor é induzido a fazer pedidos HTTP a endereços internos (ex.: `169.254.169.254` metadata cloud). Mitigação: allowlist de destinos, bloqueio de gamas internas/link-local e IMDSv2.',
      ],
    },
    {
      heading: '4. Cabeçalhos de Segurança e Cookies',
      origin: 'oficial',
      body: 'Configuração defensiva mínima para aplicações web modernas: `Strict-Transport-Security` (HSTS), `Content-Security-Policy` (CSP), `X-Content-Type-Options: nosniff`, `Referrer-Policy` e cookies de sessão com `HttpOnly; Secure; SameSite=Lax` (ou `None; Secure` apenas quando cross-site explícito).',
    },
  ],
  architectureComponents: [
    {
      heading: 'Zonas típicas numa arquitetura segmentada',
      origin: 'oficial',
      body: 'Regras explícitas entre fronteiras (default deny).',
      bulletPoints: [
        'Internet (não confiável) → Firewall Perimetral / WAF.',
        'DMZ (serviços públicos: proxy reverso, portal web, DNS público).',
        'Rede Interna / Aplicacional (servidores de aplicação, APIs).',
        'Zona de Dados Restrita (bases de dados, storage — nunca acessível diretamente da Internet).',
        'Rede de Gestão (Out-of-Band: IPMI/iLO, consolas SSH/RDP via bastion + MFA).',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'Validação de entrada e AuthN/AuthZ', detail: 'A API valida formato/esquema, confirma identidade da sessão e verifica permissão explícita para o recurso pedido.' },
    { step: 2, title: 'Processamento seguro', detail: 'Aceder à base de dados exclusivamente via prepared statements; escapar saída na renderização.' },
    { step: 3, title: 'Monitorização e alerta', detail: 'Logs estruturados (firewall, WAF, proxy reverso, app) são enviados centralizadamente para SIEM para deteção e resposta.' },
  ],
  protocolsAndStandards: [
    { name: 'OWASP Top 10 / ASVS', scope: 'Segurança de aplicações web e APIs', relevance: 'Referencial técnico público para identificação e verificação de vulnerabilidades.' },
    { name: 'NIST SP 800-41', scope: 'Políticas de Firewalls', relevance: 'Boas práticas de filtragem e segmentação.' },
    { name: 'RFC 6797 / RFC 9110', scope: 'HSTS e semântica HTTP', relevance: 'Endurecimento de transporte web e validação segura.' },
  ],
  technicalExamples: [
    {
      title: 'Exemplo comparativo SQLi: concatenação vulnerável vs. consulta parametrizada',
      language: 'python',
      origin: 'oficial',
      code: `# INSEGURO — concatenação direta (vulnerável a SQL Injection)
# query = f"SELECT id, ref FROM processos WHERE ref = '{user_ref}'"

# SEGURO — consulta parametrizada (código separado de dados)
def obter_processo(cursor, user_ref: str):
    cursor.execute(
        "SELECT id, ref, estado FROM processos WHERE ref = %s",
        (user_ref,),
    )
    return cursor.fetchone()`,
      explanation: 'A parametrização impede que caracteres especiais como aspas ou `--` alterem a sintaxe SQL executada pelo SGBD.',
    },
  ],
  practicalCases: [
    {
      title: 'Acesso indevido via IDOR numa API interna de documentos',
      context: 'Um utilizador autenticado com perfil padrão altera o URL `/api/relatorios/1042` para `/api/relatorios/1043` e consegue ler um relatório reservado de outra equipa.',
      analysisSteps: [
        'Classificar a falha como **Broken Access Control / IDOR** (Insecure Direct Object Reference): houve autenticação (AuthN), mas falhou a autorização por objeto (AuthZ).',
        'A solução estrutural **não é** apenas trocar IDs sequenciais por UUIDs (ajuda contra enumeração, mas não substitui permissão): é validar no servidor que o utilizador pertence à equipa/âmbito do registo solicitado.',
        'Garantir auditoria de acessos negados (HTTP 403) e revisão de todos os endpoints semelhantes.',
      ],
      outcome: 'Corrigida a verificação de posse/função no servidor e registado alerta para tentativas repetidas de acesso não autorizado.',
      legalSecurityNote: 'Em testes de validação/auditoria, atuar sempre sob autorização expressa escrita e âmbito definido.',
    },
  ],
  diagrams: [
    {
      id: 'a3-m2-zones',
      title: 'Arquitetura de Segmentação por Zonas (Default Deny)',
      caption: 'Cada camada comunica apenas com o mínimo estritamente necessário na camada seguinte.',
      layout: 'flow',
      nodes: [
        { id: 'inet', label: 'Internet', sublabel: 'Não confiável', tone: 'warning' },
        { id: 'dmz', label: 'DMZ', sublabel: 'WAF / Reverse Proxy', tone: 'accent' },
        { id: 'app', label: 'Zona App / API', sublabel: 'Lógica & AuthZ', tone: 'primary' },
        { id: 'db', label: 'Zona Dados', sublabel: 'BD sem acesso externo', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Firewall vs. WAF vs. IDS vs. IPS',
      headers: ['Controlo', 'Camada Foco', 'Modo', 'Mitiga Principalmente'],
      rows: [
        ['Firewall Stateful', 'L3–L4', 'Inline (bloqueio)', 'Portos/IPs não autorizados, segmentação'],
        ['NGFW', 'L3–L7', 'Inline (bloqueio)', 'Aplicações, identidade, tráfego malicioso conhecido'],
        ['WAF', 'L7 (HTTP)', 'Inline (bloqueio/alerta)', 'Padrões SQLi, XSS, bots, abuso HTTP'],
        ['IDS', 'L3–L7', 'Passivo (SPAN/TAP)', 'Deteção e alerta sem interromper tráfego'],
        ['IPS', 'L3–L7', 'Inline (bloqueio)', 'Prevenção automática de exploits conhecidos'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Injeção SQL', en: 'SQL Injection (SQLi)', definition: 'Vulnerabilidade onde dados externos alteram a estrutura de uma consulta à base de dados.' },
    { pt: 'Referência direta insegura a objeto', en: 'IDOR', definition: 'Falha de autorização que permite aceder a registos de terceiros alterando um identificador.' },
    { pt: 'Falsificação de pedido pelo servidor', en: 'SSRF', definition: 'Ataque que induz o servidor a contactar recursos internos ou serviços de metadados.' },
    { pt: 'Microssegmentação', en: 'Microsegmentation', definition: 'Isolamento granular entre workloads/aplicações dentro do mesmo datacenter ou cloud.' },
  ],
  commonErrors: [
    {
      misconception: 'Usar um WAF permite manter código vulnerável a SQLi sem corrigir a aplicação.',
      correction: 'Um WAF é apenas defesa complementar/temporária (pode ser contornado com codificações ou novos payloads). A correção real é usar consultas parametrizadas no código.',
      examTip: 'Sempre distinguir mitigação compensatória (WAF) de correção estrutural (código seguro).',
    },
    {
      misconception: 'Substituir IDs numéricos por UUIDs corrige completamente falhas IDOR.',
      correction: 'UUIDs apenas dificultam adivinhação (segurança por obscuridade); se o URL vazar, o acesso indevido mantém-se sem verificação de autorização no servidor.',
      examTip: 'A defesa primária é sempre verificação AuthZ server-side em cada pedido.',
    },
  ],
  summary: [
    'Segmentação por zonas (DMZ, App, Dados, Gestão) limita a movimentação lateral.',
    'IDS monitoriza passivamente; IPS bloqueia inline; WAF protege HTTP sem substituir código seguro.',
    'Mitigações estruturais: AuthZ server-side (Broken Access Control), prepared statements (SQLi), output encoding/CSP (XSS), SameSite/tokens (CSRF) e allowlists (SSRF).',
  ],
  consolidationQuestions: [
    {
      id: 'a3-m2-q1',
      kind: 'tecnica',
      question: 'Diferencie IDS e IPS em termos de posicionamento na rede, risco de falso positivo e impacto de falha.',
      expectedPoints: [
        'IDS recebe cópia passiva (SPAN/TAP); falso positivo gera apenas alerta e falha não interrompe o tráfego.',
        'IPS está inline; falso positivo pode bloquear serviço legítimo e falha sem fail-open/bypass pode parar a rede.',
      ],
    },
    {
      id: 'a3-m2-q2',
      kind: 'desenvolvimento',
      question: 'Uma aplicação web sofre de XSS armazenado e SQL Injection no módulo de comentários. Explique a causa raiz comum e indique as correções definitivas para ambas.',
      expectedPoints: [
        'Causa raiz comum: mistura de dados não confiáveis do utilizador com sintaxe executável (SQL no servidor e HTML/JS no browser).',
        'SQLi: consultas parametrizadas (prepared statements) + menor privilégio na BD.',
        'XSS: output encoding contextual na renderização, evitar injeção direta no DOM (`innerHTML`) e configurar CSP restritiva.',
      ],
    },
  ],
  references: [
    { title: 'OWASP Top 10 & Application Security Verification Standard (ASVS)', source: 'OWASP Foundation', category: 'documentacao_oficial', detail: 'Classificação e controlos de verificação de segurança web.' },
    { title: 'CWE-89 (SQLi), CWE-79 (XSS), CWE-918 (SSRF)', source: 'MITRE', category: 'norma', detail: 'Catálogo técnico de fraquezas de software.' },
    { title: 'NIST SP 800-41 Rev. 1 — Guidelines on Firewalls and Firewall Policy', source: 'NIST', category: 'norma', detail: 'Arquitetura e operação de firewalls.' },
  ],
};
