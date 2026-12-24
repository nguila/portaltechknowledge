import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A6_M1: TechnicalManualModule = {
  id: 'a6-m1',
  code: 'A6-M1',
  areaNumber: 6,
  title: 'Ciclo de Informações, SATs e Qualidade de Dados',
  subtitle: 'Ciclo de informações, escala Admiralty/NATO, técnicas analíticas estruturadas (ACH) e preparação/qualidade de dados',
  status: 'completo',
  estimatedReadingMinutes: 42,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 6 — Inteligência de Dados e OSINT): ciclo de informações, avaliação de fontes (código alfanumérico padrão), técnicas analíticas estruturadas (SATs) e limpeza/normalização/resolução de entidades.',
  relatedPecArea: 6,
  introduction: [
    'A transformação de dados em bruto em conhecimento acionável e defensável exige método. No contexto da investigação criminal e da polícia científica, não basta recolher grandes volumes de informação: é indispensável seguir um ciclo estruturado de informações, qualificar separadamente a fiabilidade da fonte e a credibilidade do conteúdo, mitigar vieses cognitivos através de Técnicas Analíticas Estruturadas (SATs) e assegurar rigor técnico na limpeza e resolução de entidades.',
    'Um único erro de duplicação de identidade, um viés de confirmação ou uma avaliação acrítica de uma fonte anónima pode distorcer toda a análise posterior. Este módulo sistematiza os fundamentos metodológicos da análise de informações moderna.',
  ],
  learningObjectives: [
    'Descrever as etapas do ciclo de informações (planeamento/direção, recolha, avaliação, análise, disseminação e feedback).',
    'Aplicar corretamente a matriz alfanumérica de avaliação de informações (fiabilidade da fonte A–F × credibilidade da informação 1–6).',
    'Aplicar Técnicas Analíticas Estruturadas (SATs), em especial Analysis of Competing Hypotheses (ACH) e verificação de pressupostos-chave.',
    'Executar etapas rigorosas de qualidade de dados: limpeza, normalização, deduplicação e resolução de entidades preservando os dados originais.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Dado, informação e inteligência (conhecimento analítico)',
      origin: 'oficial',
      body: 'A análise segue uma progressão qualitativa onde contexto e avaliação crítica acrescentam valor.',
      bulletPoints: [
        'Dado (Data): facto em bruto sem interpretação (ex.: «2026-04-12 03:14:22Z; 198.51.100.24»).',
        'Informação (Information): dados organizados, contextualizados e compreensíveis (ex.: «acesso autenticado proveniente de um pool CGNAT»).',
        'Inteligência / Informações (Intelligence): informação avaliada, integrada, analisada e disseminada para apoiar decisão operacional ou estratégica.',
      ],
    },
    {
      heading: 'Ciclo de informações',
      origin: 'oficial',
      body: 'Processo iterativo contínuo que evita recolha cega ou análises desconectadas das necessidades de decisão.',
      bulletPoints: [
        '1. Direção / Planeamento: definição clara das perguntas-chave (requisitos de informação), âmbito e prazos.',
        '2. Recolha (Collection): obtenção lícita e documentada de dados em fontes fechadas e/ou abertas (OSINT).',
        '3. Processamento e Avaliação: normalização, estruturação, verificação de integridade e atribuição de código de fiabilidade/credibilidade.',
        '4. Análise e Produção: integração, deteção de padrões, formulação e teste de hipóteses concorrentes (SATs).',
        '5. Disseminação e Feedback: produto claro que distingue factos, suposições e grau de confiança; revisão com o decisor.',
      ],
    },
    {
      heading: 'Avaliação de fontes e conteúdo (sistema alfanumérico padrão)',
      origin: 'oficial',
      body: 'O sistema clássico Admiralty / NATO (adotado internacionalmente em múltiplos manuais de informações e polícia) avalia independentemente duas dimensões: quem fornece (letra A–F) e quão credível/corroborado é o facto específico (número 1–6).',
      bulletPoints: [
        'Fiabilidade da fonte: A (Totalmente fiável), B (Geralmente fiável), C (Razoavelmente fiável), D (Geralmente não fiável), E (Não fiável), F (Fiabilidade não avaliável).',
        'Credibilidade da informação: 1 (Confirmada por outras fontes independentes), 2 (Provavelmente verdadeira), 3 (Possivelmente verdadeira), 4 (Duvidosa), 5 (Improvável), 6 (Verdade não avaliável).',
        'Regra essencial: uma fonte A (habitualmente fiável) pode transmitir uma informação 4 ou 6 (ex.: rumor que ela própria ouviu); uma fonte E pode, excecionalmente, fornecer um dado 1 se corroborado por prova independente.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Vieses cognitivos e Técnicas Analíticas Estruturadas (SATs)',
      origin: 'oficial',
      body: 'A análise humana é vulnerável a heurísticas rápidas que podem conduzir a conclusões prematuras: viés de confirmação (procurar apenas provas que apoiem a teoria inicial), ancoragem, pensamento de grupo (groupthink) e confusão entre correlação e causalidade.',
      bulletPoints: [
        'ACH (Analysis of Competing Hypotheses — Heuer): listar todas as hipóteses plausíveis e toda a evidência relevante; avaliar cada evidência contra cada hipótese (Consistente / Inconsistente / N/A). O objetivo não é «provar» a hipótese favorita, mas **tentar refutar** cada hipótese; a mais forte tende a ser a que tem menos inconsistências com evidência fiável.',
        'Key Assumptions Check (Verificação de Pressupostos-Chave): explicitar e questionar todas as premissas tácitas que sustentam uma conclusão (ex.: «assumimos que o telemóvel esteve sempre na posse do titular»).',
        'Analysis of Alternatives / Red Team / Devil’s Advocate: desafiar deliberadamente a narrativa dominante para testar robustez.',
        'Importância da evidência diagnóstica: evidência que é igualmente consistente com todas as hipóteses tem baixo poder discriminatório; evidência inconsistente com uma ou mais hipóteses é altamente diagnóstica.',
      ],
    },
    {
      heading: 'Limpeza, normalização e resolução de entidades',
      origin: 'oficial',
      body: 'Dados reais chegam com erros tipográficos, formatos incompatíveis, fusos horários misturados, valores em falta e duplicados. A preparação rigorosa preserva sempre o ficheiro original intacto (imutável) e gera um conjunto derivado com log de transformações.',
      bulletPoints: [
        'Limpeza (Cleaning): tratamento documentado de nulos, outliers de sensor/exportação, caracteres corrompidos (encoding UTF-8 vs. Latin-1) e duplicados exatos.',
        'Normalização (Normalization): datas em ISO-8601 UTC, telefones em formato E.164 (+351...), maiúsculas/acentos controlados e unidades homogéneas.',
        'Resolução de entidades (Entity Resolution): determinar quando dois registos distintos se referem à mesma entidade do mundo real (matching determinístico por ID único vs. probabilístico/fuzzy por distância de Levenshtein, Jaro-Winkler ou bloqueio fonético).',
        'Risco de falsas fusões (over-merging): unir erradamente duas pessoas homónimas cria relações fictícias graves em análise de ligações.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Pipeline auditável de preparação de dados',
      origin: 'oficial',
      body: 'Separação clara de camadas garante reprodutibilidade pericial.',
      bulletPoints: [
        'Camada Bronze (Raw / Original): dados brutos exatos, só de leitura, acompanhados de hash SHA-256.',
        'Camada Silver (Normalizada / Limpa): formatos padronizados (UTC, E.164, UTF-8) com registo das regras aplicadas e exceções.',
        'Camada Gold (Analítica / Entidades): entidades resolvidas com grau de confiança explícito e ligações auditáveis à origem.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Fixação de requisitos e recolha controlada',
      detail: 'Definem-se as perguntas analíticas concretas e recolhem-se os dados preservando hashes de integridade e metadados de proveniência.',
    },
    {
      step: 2,
      title: 'Avaliação alfanumérica independente',
      detail: 'Cada peça de informação recebe código de fonte (A–F) e de credibilidade do conteúdo (1–6), distinguindo factos diretos de relatos indiretos ou duplicações circulares (circular reporting).',
    },
    {
      step: 3,
      title: 'Normalização e resolução prudente de entidades',
      detail: 'Padronizam-se identificadores e aplicam-se regras determinísticas e revisão humana para possíveis fusões probabilísticas.',
    },
    {
      step: 4,
      title: 'Matriz ACH e produto analítico',
      detail: 'Testam-se hipóteses concorrentes procurando inconsistências; redige-se o relatório distinguindo factos, inferências, pressupostos e lacunas.',
    },
  ],
  protocolsAndStandards: [
    { name: 'Sistema Admiralty / NATO (A–F / 1–6)', scope: 'Avaliação de fontes e credibilidade', relevance: 'Referência internacional para classificar fiabilidade e corroboração de forma independente.' },
    { name: 'SATs / ACH (Richards Heuer)', scope: 'Análise estruturada de informações', relevance: 'Redução de vieses cognitivos na avaliação de hipóteses concorrentes.' },
    { name: 'ISO 8601 / ITU-T E.164', scope: 'Normalização de datas e números telefónicos', relevance: 'Reduz erros de cruzamento entre bases heterogéneas.' },
    { name: 'Diretrizes de qualidade de dados (ISO/IEC 25012)', scope: 'Dimensões de qualidade de dados', relevance: 'Exatidão, completude, consistência, credibilidade e atualidade.' },
  ],
  technicalExamples: [
    {
      title: 'Normalização básica de contactos e datas em Python preservando original',
      language: 'python',
      origin: 'oficial',
      code: `import re
from datetime import datetime, timezone

def normalize_pt_phone(raw: str) -> str:
    digits = re.sub(r"\\D", "", raw)
    if digits.startswith("00351") and len(digits) == 14:
        digits = digits[5:]
    elif digits.startswith("351") and len(digits) == 12:
        digits = digits[3:]
    if len(digits) == 9:
        return f"+351{digits}"
    return raw  # mantém original sinalizado se formato não reconhecido

def to_iso_utc(raw_dt: str) -> str:
    dt = datetime.fromisoformat(raw_dt.replace("Z", "+00:00"))
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

print(normalize_pt_phone("912 345 678"))      # +351912345678
print(normalize_pt_phone("00351-912-345-678")) # +351912345678
print(to_iso_utc("2026-07-01T10:00:00+01:00")) # 2026-07-01T09:00:00Z`,
      explanation: 'Ilustra normalização reprodutível: o valor original é sempre preservado numa coluna separada e casos anómalos são sinalizados para revisão manual.',
    },
    {
      title: 'Esqueleto de matriz ACH (evidência vs. hipóteses)',
      language: 'text',
      origin: 'oficial',
      code: `Evidência (Avaliação)               | H1: Ação intencional | H2: Erro humano | H3: Falha técnica
------------------------------------+----------------------+-----------------+------------------
E1: Log NTP mostra acesso às 03:12  | C (Consistente)      | C               | I (Inconsistente)
E2: Ausência de erro no sistema     | C                    | C               | I (Inconsistente)
E3: Padrão habitual do utilizador   | I (Inconsistente)    | C               | C
------------------------------------+----------------------+-----------------+------------------
Total de Inconsistências (I)        | 1                    | 0               | 2  (mais fraca)

Nota: E1 e E2 são diagnósticas para enfraquecer H3; nunca se deve «contar consistências».`,
      explanation: 'Exemplifica o núcleo do método ACH: eliminar hipóteses com base em evidências inconsistentes e fiáveis.',
    },
  ],
  practicalCases: [
    {
      title: 'Reportagem circular (Circular Reporting) em fontes abertas',
      context: 'Três notícias distintas online repetem o mesmo pormenor técnico, dando aparente impressão de corroboração tripla (grau 1).',
      analysisSteps: [
        'Rastrear a origem primária de cada artigo (data/hora de publicação, citações, expressões idênticas).',
        'Detetar que os três textos citam direta ou indiretamente o mesmo post inicial de uma fonte não verificada.',
        'Reclassificar a credibilidade: uma única origem repetida três vezes continua a ser **uma** fonte (não corroboração independente).',
      ],
      outcome: 'Evitou-se atribuir falsamente grau 1 (confirmada) a uma alegação não corroborada.',
      legalSecurityNote: 'A separação transparente entre origem independente e republicação protege o rigor científico e a credibilidade do relatório perante terceiros.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a6m1-cycle',
      title: 'Ciclo clássico de informações',
      caption: 'Fluxo iterativo contínuo orientado por perguntas claras e feedback.',
      layout: 'flow',
      nodes: [
        { id: 'dir', label: '1. Direção', sublabel: 'Requisitos / Perguntas', tone: 'primary' },
        { id: 'col', label: '2. Recolha', sublabel: 'Fontes abertas/fechadas', tone: 'default' },
        { id: 'eva', label: '3. Avaliação', sublabel: 'A–F / 1–6 · Limpeza', tone: 'accent' },
        { id: 'ana', label: '4. Análise', sublabel: 'ACH / Pressupostos', tone: 'warning' },
        { id: 'dis', label: '5. Disseminação', sublabel: 'Relatório + Feedback', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Resumo da escala Admiralty / NATO',
      headers: ['Fiabilidade da Fonte', 'Descrição', 'Credibilidade do Conteúdo', 'Descrição'],
      rows: [
        ['A', 'Totalmente fiável', '1', 'Confirmada por outras fontes independentes'],
        ['B', 'Geralmente fiável', '2', 'Provavelmente verdadeira'],
        ['C', 'Razoavelmente fiável', '3', 'Possivelmente verdadeira'],
        ['D', 'Geralmente não fiável', '4', 'Duvidosa'],
        ['E', 'Não fiável', '5', 'Improvável'],
        ['F', 'Não avaliável', '6', 'Verdade não avaliável'],
      ],
      note: 'As duas dimensões são independentes. Um código B1, D2 ou A6 é perfeitamente válido.',
    },
    {
      title: 'Resolução de entidades: determinística vs. probabilística',
      headers: ['Abordagem', 'Critério', 'Risco principal', 'Recomendação'],
      rows: [
        ['Determinística', 'Identificador único exato (ex.: hash, NIF)', 'Falsos negativos por erro de digitação', 'Aplicar primeiro com limpeza'],
        ['Probabilística / Fuzzy', 'Similaridade de nome, morada, data', 'Falsos positivos (over-merging)', 'Exigir revisão humana antes de fundir'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Técnicas analíticas estruturadas', en: 'Structured Analytic Techniques (SATs)', definition: 'Métodos formalizados para externalizar raciocínio e mitigar vieses cognitivos na análise.' },
    { pt: 'Análise de hipóteses concorrentes', en: 'Analysis of Competing Hypotheses (ACH)', definition: 'Matriz que confronta evidências contra múltiplas hipóteses tentando refutar as menos plausíveis.' },
    { pt: 'Resolução de entidades', en: 'Entity Resolution', definition: 'Processo de identificar e ligar registos distintos que representam a mesma entidade real.' },
    { pt: 'Reportagem circular', en: 'Circular Reporting', definition: 'Ilusão de múltiplas confirmações quando várias fontes apenas reproduzem a mesma origem inicial.' },
    { pt: 'Viés de confirmação', en: 'Confirmation Bias', definition: 'Tendência para procurar ou valorizar informação que confirma uma crença prévia.' },
  ],
  commonErrors: [
    {
      misconception: 'Interpretar que A1 significa «absolutamente infalível» ou que uma fonte A gera sempre informação 1.',
      correction: 'A fiabilidade (A–F) avalia o histórico da fonte; a credibilidade (1–6) avalia o item de informação concreto face a outras fontes independentes.',
      examTip: 'Nunca couples automaticamente a letra ao número.',
    },
    {
      misconception: 'Contar apenas quantas evidências são «consistentes» com a hipótese favorita no ACH.',
      correction: 'No ACH foca-se nas **inconsistências** e na evidência **diagnóstica**. Uma hipótese vaga pode ser consistente com tudo e não provar nada.',
      examTip: 'Refutar hipóteses é cientificamente mais robusto do que procurar confirmações.',
    },
  ],
  summary: [
    'O ciclo de informações organiza direção, recolha, avaliação, análise e disseminação de forma iterativa.',
    'A avaliação alfanumérica (A–F × 1–6) separa rigorosamente a fiabilidade da fonte da credibilidade da informação.',
    'SATs como ACH e verificação de pressupostos-chave mitigam vieses cognitivos e distinguem evidência diagnóstica.',
    'A preparação de dados deve preservar os originais (imutabilidade/hash) e evitar fusões automáticas excessivas na resolução de entidades.',
  ],
  consolidationQuestions: [
    {
      id: 'a6m1-q1',
      kind: 'tecnica',
      question: 'Como classificaria uma informação recebida de uma fonte habitualmente fiável, mas que relata um facto isolado ainda sem qualquer corroboração independente e que contraria indícios conhecidos?',
      expectedPoints: [
        'Fonte: B (geralmente fiável) — ou A se totalmente fiável conforme histórico.',
        'Conteúdo: 4 (duvidosa) ou 6 (não avaliável), nunca 1 (confirmada).',
        'Justificar a independência das duas escalas.',
      ],
    },
    {
      id: 'a6m1-q2',
      kind: 'desenvolvimento',
      question: 'Explique por que razão o método ACH privilegia a refutação (inconsistências) e a evidência diagnóstica na análise de situações complexas.',
      expectedPoints: [
        'Combate o viés de confirmação inerente à procura de provas a favor de uma hipótese única.',
        'Evidência consistente com todas as hipóteses não discrimina entre elas.',
        'Uma única evidência altamente fiável e inconsistente pode enfraquecer ou eliminar uma hipótese.',
      ],
    },
  ],
  references: [
    {
      title: 'Psychology of Intelligence Analysis',
      source: 'Richards J. Heuer Jr. (CIA Center for the Study of Intelligence)',
      category: 'livro_referencia',
      detail: 'Obra seminal sobre vieses cognitivos e Analysis of Competing Hypotheses (ACH).',
    },
    {
      title: 'Structured Analytic Techniques for Intelligence Analysis',
      source: 'Randolph H. Pherson & Richards J. Heuer Jr.',
      category: 'livro_referencia',
      detail: 'Guia prático de referência para SATs e verificação de pressupostos.',
    },
    {
      title: 'ISO/IEC 25012 — Data quality model',
      source: 'ISO/IEC',
      category: 'norma',
      detail: 'Modelo de referência para dimensões de qualidade de dados.',
    },
  ],
};
