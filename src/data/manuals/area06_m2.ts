import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A6_M2: TechnicalManualModule = {
  id: 'a6-m2',
  code: 'A6-M2',
  areaNumber: 6,
  title: 'Estatística, Link Analysis, ML e OSINT',
  subtitle: 'Estatística descritiva e visualização honesta, grafos e centralidades, fundamentos de ML e OSINT ético/preservação',
  status: 'completo',
  estimatedReadingMinutes: 46,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 6 — Inteligência de Dados e OSINT): estatística descritiva e visualização honesta, análise de ligações (grafos/centralidades/comunidades), fundamentos de Machine Learning e metodologia OSINT (geolocalização/cronolocalização e preservação).',
  relatedPecArea: 6,
  introduction: [
    'A análise moderna combina rigor estatístico, modelação em grafos (Link Analysis), compreensão crítica de Machine Learning (ML) e exploração metódica de fontes abertas (OSINT). Para o EPC, o objetivo não é apenas produzir gráficos ou modelos, mas saber **onde falham**: como uma média mascara valores extremos, como uma centralidade alta não implica liderança, como o overfitting invalida previsões e como uma captura web sem hash nem carimbo temporal perde valor probatório.',
    'Este módulo aborda cada uma destas disciplinas de forma rigorosa e aplicada ao contexto técnico-científico da polícia judiciária.',
  ],
  learningObjectives: [
    'Escolher e interpretar medidas de tendência central e dispersão (média, mediana, IQR, desvio-padrão) e identificar manipulações em visualizações de dados.',
    'Modelar redes de entidades como grafos e interpretar métricas de centralidade (Degree, Betweenness, Closeness) e deteção de comunidades.',
    'Distinguir aprendizagem supervisionada e não supervisionada, identificar overfitting/underfitting e calcular/interpretar Precision, Recall e F1-score em classes desbalanceadas.',
    'Aplicar boas práticas OSINT de recolha ética/legal, preservação (captura, hash SHA-256, timestamp UTC) e verificação por geolocalização e cronolocalização visual (sombras, satélite, marcos).',
  ],
  fundamentalConcepts: [
    {
      heading: 'Estatística descritiva e visualização honesta',
      origin: 'oficial',
      body: 'Em dados reais de ocorrências, tráfego ou valores financeiros, distribuições assimétricas (enviesadas) são a regra, não a exceção.',
      bulletPoints: [
        'Média vs. Mediana: a média é muito sensível a outliers (valores extremos); a mediana (P50) é robusta e representa melhor o caso típico em distribuições assimétricas.',
        'Dispersão: desvio-padrão acompanha a média em distribuições aproximadamente normais; IQR (Intervalo Interquartil = P75 − P25) acompanha a mediana em distribuições enviesadas.',
        'Visualização honesta: gráficos de barras devem iniciar o eixo vertical em zero; evitar eixos duplos enganadores, escalas não lineares sem aviso ou cherry-picking de janelas temporais.',
        'Correlação ≠ Causalidade: duas variáveis podem correlacionar-se por mero acaso ou por uma variável confundidora (confounder).',
      ],
    },
    {
      heading: 'Análise de ligações (Link Analysis) e grafos',
      origin: 'oficial',
      body: 'Um grafo G = (V, E) representa entidades (nós/vértices V: pessoas, telefones, contas, IPs, empresas) e relações (arestas E: chamadas, transferências, propriedades), permitindo revelar estruturas ocultas que tabelas planas dificultam.',
      bulletPoints: [
        'Degree Centrality (Grau): número de ligações diretas de um nó — identifica nós muito ativos ou «hubs» (ex.: linhas de atendimento).',
        'Betweenness Centrality (Intermediação): frequência com que um nó surge nos caminhos mais curtos entre outros pares — identifica pontes ou intermediários (brokers) entre grupos.',
        'Closeness / Eigenvector / PageRank: medem proximidade global ou importância das ligações de um nó.',
        'Deteção de comunidades (ex.: Louvain/Leiden): agrupa nós densamente conectados entre si face ao resto da rede.',
      ],
    },
    {
      heading: 'Fundamentos de Machine Learning (ML)',
      origin: 'oficial',
      body: 'A aprendizagem automática permite extrair padrões de grandes volumes de dados, mas exige avaliação estatística rigorosa para evitar decisões erradas.',
      bulletPoints: [
        'Supervisionado: treina com dados rotulados (classificação: spam/não-spam; regressão: estimativa de valor).',
        'Não supervisionado: descobre estrutura sem rótulos (clustering, redução dimensional, deteção de anomalias).',
        'Overfitting vs. Underfitting: overfitting ocorre quando o modelo memoriza ruído do treino e falha em dados novos; mitiga-se com validação cruzada, separação treino/validação/teste, regularização e mais dados representativos.',
        'Armadilha da Accuracy: num conjunto com 99% de casos negativos e 1% de fraude, prever sempre «negativo» dá 99% de accuracy e 0% de utilidade! Por isso usam-se Precision, Recall e F1-score.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Métricas de classificação em problemas desbalanceados',
      origin: 'oficial',
      body: 'Numa matriz de confusão distinguem-se Verdadeiros Positivos (TP), Falsos Positivos (FP), Verdadeiros Negativos (TN) e Falsos Negativos (FN).',
      bulletPoints: [
        'Precision (Precisão) = TP / (TP + FP): dos alertas emitidos, quantos eram realmente relevantes? (Prioritária quando falsos positivos têm custo elevado.)',
        'Recall (Sensibilidade) = TP / (TP + FN): dos casos realmente positivos, quantos o sistema detetou? (Prioritária quando deixar escapar um caso crítico é inaceitável.)',
        'F1-Score = 2 · (Precision · Recall) / (Precision + Recall): média harmónica entre ambas.',
        'Data Leakage (fuga de dados): usar inadvertidamente informação do futuro ou do conjunto de teste durante o treino produz métricas artificialmente otimistas.',
      ],
    },
    {
      heading: 'OSINT: metodologia, verificação visual e preservação',
      origin: 'oficial',
      body: 'OSINT (Open-Source Intelligence) não consiste apenas em «pesquisar na Internet», mas na recolha sistemática, avaliação crítica, verificação e preservação auditável de informação publicamente acessível dentro da lei.',
      bulletPoints: [
        'Geolocalização visual: cruzamento de fachadas, sinalização rodoviária, mobiliário urbano, relevo, postes elétricos, linhas de vegetação e cobertura de imagem de satélite/Street View.',
        'Cronolocalização visual: análise de sombras e elevação/azimute solar (ex.: posição relativa das sombras em relação ao norte), meteorologia histórica, obras/alterações visíveis em imagens de satélite multi-data e metadados (com cautela, pois EXIF é facilmente alterável ou removido).',
        'Recolha ética e legal: evitar criação de pretextos ilícitos, intrusão em áreas privadas ou recolha desproporcional de dados pessoais sem enquadramento legal.',
        'Preservação probatória de fontes abertas: captura integral da página (ex.: WARC / PDF + captura de ecrã com barra de URL visível), cabeçalhos HTTP, carimbo temporal UTC e hash SHA-256 imediato.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Fluxo de trabalho OSINT e verificação reprodutível',
      origin: 'oficial',
      body: 'Minimiza a contaminação e preserva a capacidade de outro perito repetir a verificação.',
      bulletPoints: [
        'Ambiente isolado de pesquisa (VM/browser limpo, sem contas pessoais, controlo de DNS/extensões).',
        'Identificação inequívoca do URL original, data/hora UTC e método de obtenção.',
        'Arquivo local (ex.: formato WARC ou pacote ZIP com código HTML, média e metadados) protegido por SHA-256 e registo de cadeia de custódia.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Definição do âmbito e ambiente limpo',
      detail: 'Estabelecem-se os requisitos de pesquisa e utiliza-se uma máquina virtual dedicada sem vestígios ou enviesamento de perfis pessoais.',
    },
    {
      step: 2,
      title: 'Recolha e preservação imediata',
      detail: 'Ao encontrar um recurso relevante online, preserva-se imediatamente (ex.: WARC + screenshot + hash SHA-256 + timestamp UTC), pois publicações digitais podem ser editadas ou removidas.',
    },
    {
      step: 3,
      title: 'Corroboração e geolocalização/cronolocalização',
      detail: 'Verificam-se marcos físicos em imagens de satélite de várias datas, ângulo de sombras e pesquisa reversa de imagem para detetar reciclagem de fotografias antigas.',
    },
    {
      step: 4,
      title: 'Análise integrada (estatística / grafos) e relatório',
      detail: 'Os factos verificados integram-se em linha temporal ou grafo de ligações, distinguindo claramente o que foi verificado do que permanece como hipótese.',
    },
  ],
  protocolsAndStandards: [
    { name: 'ISO 28500 (WARC — Web ARChive)', scope: 'Preservação fiel de conteúdos web', relevance: 'Armazena simultaneamente pedidos/respostas HTTP, recursos e metadados.' },
    { name: 'ISO/IEC 27037', scope: 'Preservação de prova digital', relevance: 'Enquadra boas práticas de integridade, hash e cadeia de custódia na recolha digital.' },
    { name: 'Berkeley Protocol on Digital Open Source Investigations', scope: 'Metodologia internacional OSINT', relevance: 'Referência amplamente reconhecida para recolha, verificação, ética e preservação de fontes abertas.' },
  ],
  technicalExamples: [
    {
      title: 'Média vs. Mediana/IQR e métricas Precision/Recall em Python',
      language: 'python',
      origin: 'oficial',
      code: `import statistics

valores = [12, 15, 14, 13, 16, 15, 14, 13, 850]  # 850 é um outlier extremo
print("Média:", round(statistics.mean(valores), 2))      # 107,56 (distorcida!)
print("Mediana:", statistics.median(valores))            # 14 (robusta)

# Matriz de confusão (exemplo com classe rara)
tp, fp, fn, tn = 80, 20, 10, 9890
precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)
accuracy = (tp + tn) / (tp + fp + fn + tn)
print(f"Accuracy={accuracy:.4f} | Precision={precision:.2f} | Recall={recall:.2f} | F1={f1:.2f}")`,
      explanation: 'Evidencia dois erros clássicos de interpretação: confiar na média perante outliers e confiar na accuracy em classes fortemente desbalanceadas.',
    },
    {
      title: 'Cálculo de centralidades (Degree e Betweenness) com conceito simples',
      language: 'text',
      origin: 'oficial',
      code: `Grafo:   A -- B -- C -- D -- E
                   |
                   F

- Nó C: Degree = 3, Betweenness = muito elevada (ponte crítica entre {A,B} e {D,E} e {F}).
- Nó B: Degree = 2, Betweenness = intermédia.
- Nós A, E, F: Degree = 1, Betweenness = 0.

Cuidado interpretativo: um nó com elevada centralidade pode ser apenas um serviço
partilhado (ex.: central telefónica, morada de escritório ou plataforma intermediária),
não necessariamente o decisor ou líder de um grupo.`,
      explanation: 'Reforça que métricas matemáticas de grafos são indicadores estruturais, exigindo sempre contextualização factual.',
    },
  ],
  practicalCases: [
    {
      title: 'Verificação de imagem alegadamente recente de um incidente urbano',
      context: 'Uma fotografia circula nas redes sociais associada a um evento ocorrido no inverno às 16:00 em Portugal.',
      analysisSteps: [
        'Executar pesquisa reversa de imagem para verificar se a fotografia já existia anteriormente.',
        'Identificar marcos arquitetónicos e confirmar a localização exata através de imagens de satélite e vistas de rua.',
        'Analisar o comprimento e direção das sombras (no inverno às 16:00 no hemisfério norte, sombras muito longas para nordeste/leste) e a vegetação/estado de obras.',
      ],
      outcome: 'As sombras curtas e a presença de folhas num lote de árvores caducifólias demonstraram incompatibilidade com o horário/estação alegados, confirmando-se ser uma foto reciclada.',
      legalSecurityNote: 'Documentar URLs originais, data/hora UTC da captura e hashes dos ficheiros preservados. Nunca alterar a imagem original analisada.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a6m2-graph-metrics',
      title: 'Papéis estruturais típicos num grafo de ligações',
      caption: 'Diferença visual entre hub de alto grau e nó ponte (alta intermediação).',
      layout: 'flow',
      nodes: [
        { id: 'c1', label: 'Comunidade A', sublabel: 'Densidade interna alta', tone: 'primary' },
        { id: 'brk', label: 'Nó Ponte (Broker)', sublabel: 'Alta Betweenness', tone: 'warning' },
        { id: 'c2', label: 'Comunidade B', sublabel: 'Densidade interna alta', tone: 'accent' },
        { id: 'hub', label: 'Hub / Serviço', sublabel: 'Alto Degree (pode ser neutro)', tone: 'default' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Métricas de centralidade em análise de ligações',
      headers: ['Métrica', 'O que mede', 'Cuidado interpretativo'],
      rows: [
        ['Degree', 'Número de ligações diretas', 'Pode destacar apenas números centrais ou contas de pagamento partilhadas'],
        ['Betweenness', 'Quantos caminhos mais curtos passam pelo nó', 'Útil para encontrar intermediários; sensível a nós em falta'],
        ['Closeness', 'Distância média a todos os outros nós', 'Afetada por componentes desconexos'],
        ['Comunidades', 'Clusters densos', 'Algoritmos probabilísticos podem variar ligeiramente entre execuções'],
      ],
    },
    {
      title: 'Aprendizagem supervisionada vs. não supervisionada',
      headers: ['Aspeto', 'Supervisionada', 'Não supervisionada'],
      rows: [
        ['Dados de treino', 'Rotulados (com resposta conhecida)', 'Sem rótulos'],
        ['Tarefas típicas', 'Classificação e regressão', 'Clustering e deteção de anomalias'],
        ['Avaliação', 'Precision, Recall, F1, ROC-AUC, RMSE', 'Silhueta, validação qualitativa de domínio'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Intervalo interquartil', en: 'Interquartile Range (IQR)', definition: 'Medida de dispersão robusta definida como Q3 − Q1 (50% centrais da distribuição).' },
    { pt: 'Centralidade de intermediação', en: 'Betweenness Centrality', definition: 'Métrica de grafo que quantifica o papel de ponte de um nó entre pares de outros nós.' },
    { pt: 'Sobreajuste', en: 'Overfitting', definition: 'Situação em que um modelo de ML memoriza ruído do treino e perde capacidade de generalização.' },
    { pt: 'Precisão / Sensibilidade', en: 'Precision / Recall', definition: 'Métricas que equilibram falsos positivos (Precision) e falsos negativos (Recall).' },
    { pt: 'Inteligência de fontes abertas', en: 'Open-Source Intelligence (OSINT)', definition: 'Recolha, verificação e análise sistemática de informação publicamente acessível.' },
    { pt: 'Cronolocalização', en: 'Chronolocation', definition: 'Determinação aproximada da data/hora de uma imagem ou vídeo através de sombras, clima, obras ou eventos.' },
  ],
  commonErrors: [
    {
      misconception: 'Interpretar um nó com elevada Degree ou Betweenness Centrality como prova automática de liderança.',
      correction: 'A centralidade mede apenas topologia das ligações registadas (incluindo viés de recolha). Uma linha telefónica pública, advogado ou plataforma partilhada pode ter centralidade elevadíssima sem qualquer papel de comando.',
      examTip: 'Trata métricas de grafo como pistas analíticas, nunca como veredictos causais.',
    },
    {
      misconception: 'Confiar em accuracy elevada quando a classe alvo é rara.',
      correction: 'Com 1% de casos positivos, um classificador trivial obtém 99% de accuracy falhando todos os positivos. Avalia sempre Precision, Recall e F1-score.',
      examTip: 'Identifica sempre se as classes estão desbalanceadas antes de interpretar métricas de ML.',
    },
  ],
  summary: [
    'Use mediana e IQR em distribuições enviesadas e exija gráficos honestos (eixo zero em barras, sem confusão entre correlação e causalidade).',
    'Na análise de grafos, Degree identifica hubs e Betweenness identifica pontes — sempre com interpretação contextual prudente.',
    'Em ML, controle overfitting e data leakage, e avalie classes desbalanceadas através de Precision, Recall e F1-score.',
    'Em OSINT, a credibilidade depende de verificação independente (geolocalização/cronolocalização) e preservação rigorosa (WARC, captura, timestamp UTC e SHA-256).',
  ],
  consolidationQuestions: [
    {
      id: 'a6m2-q1',
      kind: 'tecnica',
      question: 'Num modelo de deteção de transações fraudulentas (0,5% de fraude), prefere maximizar Precision ou Recall? Explique o compromisso operacional.',
      expectedPoints: [
        'Maximizar Recall reduz falsos negativos (não deixar escapar fraudes), mas tende a aumentar falsos positivos (mais alertas para revisão).',
        'Maximizar Precision reduz falsos positivos (alertas mais fiáveis), mas pode deixar passar fraudes reais.',
        'O equilíbrio adequado (ex.: limiar ajustado e F1/PR-AUC) depende do custo operacional de cada erro.',
      ],
    },
    {
      id: 'a6m2-q2',
      kind: 'desenvolvimento',
      question: 'Descreva um procedimento rigoroso para recolher, verificar e preservar uma publicação de fonte aberta (OSINT) contendo uma fotografia alegadamente tirada num local e hora específicos.',
      expectedPoints: [
        'Ambiente limpo e isolado (VM/browser dedicado).',
        'Preservação imediata: formato WARC ou captura integral + URL + cabeçalhos + timestamp UTC + hash SHA-256.',
        'Verificação: pesquisa reversa, geolocalização por marcos/satélite e cronolocalização por sombras/clima.',
        'Observância ética e legal e registo claro de limitações (ex.: metadados EXIF removidos/alteráveis).',
      ],
    },
  ],
  references: [
    {
      title: 'Berkeley Protocol on Digital Open Source Investigations',
      source: 'UN OHCHR & UC Berkeley Human Rights Center',
      category: 'documentacao_oficial',
      detail: 'Norma metodológica de referência para recolha, verificação e preservação OSINT.',
    },
    {
      title: 'ISO 28500 — Information and documentation — WARC file format',
      source: 'ISO',
      category: 'norma',
      detail: 'Formato normalizado para arquivo fiel de conteúdos web.',
    },
    {
      title: 'The Visual Display of Quantitative Information',
      source: 'Edward R. Tufte',
      category: 'livro_referencia',
      detail: 'Obra de referência sobre integridade gráfica e visualização honesta de dados.',
    },
  ],
};
