import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A5_M2: TechnicalManualModule = {
  id: 'a5-m2',
  code: 'A5-M2',
  areaNumber: 5,
  title: 'Programação, Engenharia de Software e Tecnologias Web',
  subtitle: 'Estruturas de dados, Big-O, linguagens, SOLID, testes, DOM seguro, XML/JSON e estilos de API',
  status: 'completo',
  estimatedReadingMinutes: 48,
  officialScopeNote:
    'Baseado no programa oficial do Anexo II (Área 5 — Desenvolvimento de Software, Bases de Dados e Sistemas de Informação): algoritmos/Big-O, linguagens TypeScript/Java/Python/PHP, princípios SOLID, testes, HTML/CSS/JS/DOM seguro, XML/JSON e REST/GraphQL/gRPC/SOAP.',
  relatedPecArea: 5,
  introduction: [
    'A engenharia de software moderna exige equilibrar correção algorítmica, manutenibilidade arquitetural, desempenho e segurança desde a conceção (security by design). Para o EPC, compreender estruturas de dados, complexidade assintótica, paradigmas das principais linguagens (TypeScript, Java, Python e PHP), formatos de intercâmbio (XML/JSON) e APIs (REST, GraphQL, gRPC, SOAP) permite analisar código-fonte, auditar integrações, validar aplicações web e desenvolver ferramentas fiáveis de automatização.',
    'Este módulo liga fundamentos de ciência da computação — complexidade temporal/espacial e escolha de estruturas de dados — às práticas de engenharia de software (SOLID, pirâmide de testes) e aos riscos práticos da web moderna (manipulação insegura do DOM e parsing XML/XXE).',
  ],
  learningObjectives: [
    'Avaliar algoritmos e estruturas de dados (array, lista ligada, pilha, fila, tabela de dispersão, árvore, grafo) recorrendo à notação Big-O.',
    'Comparar características de execução e tipagem entre TypeScript, Java, Python e PHP.',
    'Aplicar princípios SOLID, manutenibilidade e a pirâmide de testes (unitários, integração e E2E).',
    'Explicar o funcionamento seguro do DOM no browser, validação de XML (XSD/mitigação de XXE) e JSON Schema.',
    'Comparar estilos de API: REST, GraphQL, gRPC e SOAP.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Estruturas de dados e complexidade Big-O',
      origin: 'oficial',
      body: 'A notação Big-O descreve como o tempo de execução ou a memória utilizada crescem assintoticamente com o tamanho n da entrada (pior caso típico), ignorando constantes multiplicativas.',
      bulletPoints: [
        'O(1) constante: acesso por índice num array; pesquisa média numa Hash Table (dicionário/Map).',
        'O(log n) logarítmico: pesquisa binária em array ordenado; operações em árvore equilibrada (ex.: AVL, Red-Black, B-Tree).',
        'O(n) linear: percurso de lista ligada ou array não ordenado.',
        'O(n log n): algoritmos eficientes de ordenação (Mergesort, Timsort, Heapsort).',
        'O(n²) quadrático: dois ciclos aninhados sobre a mesma coleção — problemático quando n cresce para dezenas ou centenas de milhares de registos.',
      ],
    },
    {
      heading: 'Comparação entre linguagens: TypeScript, Java, Python e PHP',
      origin: 'oficial',
      body: 'As linguagens distinguem-se pelo modelo de execução, sistema de tipos e ecossistema predominante.',
      bulletPoints: [
        'TypeScript: tipagem estática estrutural compilada para JavaScript; forte em front-end moderno e APIs Node.js com deteção antecipada de erros de contrato.',
        'Java: tipagem estática nominal, compilada para bytecode executado na JVM (Garbage Collection, elevado desempenho JIT e ecossistema empresarial robusto).',
        'Python: tipagem dinâmica forte (com type hints opcionais), interpretada; referência em ciência de dados, automatização, scripting técnico e análise forense/OSINT.',
        'PHP: linguagem orientada para servidores web, historicamente interpretada com otimizações JIT recentes; amplamente presente em CMS e aplicações empresariais legadas.',
      ],
    },
    {
      heading: 'Princípios SOLID de desenho orientado a objetos',
      origin: 'oficial',
      body: 'Os princípios SOLID visam reduzir acoplamento e facilitar a evolução segura de sistemas de média e grande dimensão.',
      bulletPoints: [
        'S (Single Responsibility): uma classe/módulo deve ter apenas uma razão para mudar.',
        'O (Open/Closed): aberto a extensão, fechado a modificação desnecessária.',
        'L (Liskov Substitution): subtipos devem poder substituir os tipos base sem quebrar o comportamento esperado.',
        'I (Interface Segregation): interfaces pequenas e coesas em vez de contratos monolíticos.',
        'D (Dependency Inversion): depender de abstrações (interfaces), não de implementações concretas.',
      ],
    },
  ],
  deepExplanation: [
    {
      heading: 'Pirâmide de testes e qualidade de software',
      origin: 'oficial',
      body: 'Uma estratégia equilibrada de testes permite detetar regressões rapidamente e com custo reduzido.',
      bulletPoints: [
        'Base — Testes unitários: isolados, rápidos, testam funções ou classes individuais com dependências simuladas (mocks/stubs).',
        'Meio — Testes de integração: validam a interação real entre módulos, APIs, base de dados ou filas.',
        'Topo — Testes End-to-End (E2E): exercitam fluxos completos na perspetiva do utilizador; são valiosos mas mais lentos e frágeis.',
        'Análise estática e revisão de código (linters, type checkers, SAST) complementam os testes dinâmicos antes da integração contínua (CI).',
      ],
    },
    {
      heading: 'Tecnologias Web: HTML/CSS/JS e manipulação segura do DOM',
      origin: 'oficial',
      body: 'O browser representa documentos HTML numa árvore em memória designada DOM (Document Object Model). A manipulação incorreta de dados externos nessa árvore constitui uma das principais fontes de vulnerabilidades XSS.',
      bulletPoints: [
        'Perigo: atribuir entrada não fiável a innerHTML, outerHTML ou eval() permite execução arbitrária de scripts no contexto da sessão do utilizador.',
        'Prática segura: usar textContent / createElement() ou escape automático oferecido por frameworks modernas (React/Angular/Vue) e Content Security Policy (CSP) como defesa em profundidade.',
        'HTTP/Fetch/CORS: compreender o modelo de mesma origem (Same-Origin Policy) e que CORS é uma proteção do browser, não um substituto de autenticação no servidor.',
      ],
    },
    {
      heading: 'Formatos estruturados: XML/XSD/XXE vs. JSON/JSON Schema',
      origin: 'oficial',
      body: 'A troca fiável de dados entre sistemas requer validação estrita contra esquemas formais.',
      bulletPoints: [
        'XML e XSD: linguagem verbosa com suporte a namespaces, atributos e esquemas formais XSD (XML Schema Definition).',
        'Vulnerabilidade XXE (XML External Entity): parsers XML mal configurados podem resolver entidades externas DTD (<!DOCTYPE ...>), permitindo leitura de ficheiros locais, SSRF ou negação de serviço (Billion Laughs). Mitigação: desativar DTDs e entidades externas no parser.',
        'JSON e JSON Schema: mais leve e nativo no ecossistema JavaScript/REST. A validação runtime (ex.: AJV, Zod, Pydantic) garante tipos, campos obrigatórios e limites antes de processar dados.',
      ],
    },
    {
      heading: 'Estilos de arquitetura de APIs: REST, GraphQL, gRPC e SOAP',
      origin: 'oficial',
      body: 'Cada estilo de API otimiza aspetos distintos de acoplamento, desempenho, tipagem e interoperabilidade.',
      bulletPoints: [
        'REST (sobre HTTP/JSON): orientado a recursos (URIs), verbos semânticos (GET, POST, PUT, PATCH, DELETE), códigos de estado HTTP, sem estado (stateless) e facilmente cacheável.',
        'GraphQL: um único endpoint onde o cliente especifica exatamente os campos pretendidos (evita over-fetching/under-fetching); exige limites de profundidade/custo para evitar consultas abusivas.',
        'gRPC (sobre HTTP/2 + Protocol Buffers): binário, altamente eficiente, tipagem forte via ficheiros .proto, suporta streaming bidirecional; ideal para microsserviços internos.',
        'SOAP (sobre XML + WSDL): fortemente contratualizado, suporte histórico a padrões WS-Security/WS-ReliableMessaging em banca e administração pública.',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Pipeline moderno de entrega segura (CI/CD)',
      origin: 'complementar',
      body: 'Automatiza verificação, construção e publicação mantendo rastreabilidade.',
      bulletPoints: [
        'Controlo de versões (Git): revisões via Pull Request, proteção de ramos e histórico assinável.',
        'Build e verificação automática: compilação, lint, testes unitários/integração, SAST e auditoria de dependências (SCA/SBOM).',
        'Gestão de segredos: nunca commitar palavras-passe ou chaves API no repositório — injetar via variáveis de ambiente protegidas ou cofres de segredos.',
      ],
    },
  ],
  systemOperation: [
    {
      step: 1,
      title: 'Receção do pedido HTTP/API no servidor',
      detail: 'O gateway ou router identifica o endpoint e aplica TLS, limites de débito (rate limiting) e cabeçalhos de segurança.',
    },
    {
      step: 2,
      title: 'Autenticação e autorização',
      detail: 'Valida-se a identidade (sessão/token) e verifica-se permissão específica sobre o recurso (evitando IDOR/BOLA).',
    },
    {
      step: 3,
      title: 'Validação de esquema na fronteira',
      detail: 'O corpo JSON ou XML é validado contra o esquema (JSON Schema/Zod/XSD seguro com DTD desativado) antes de atingir a lógica de negócio.',
    },
    {
      step: 4,
      title: 'Lógica de domínio, persistência e resposta',
      detail: 'A camada de serviço executa regras de negócio, acede à BD via consultas parametrizadas e devolve apenas os campos autorizados com código HTTP adequado.',
    },
  ],
  protocolsAndStandards: [
    { name: 'RFC 9110 — HTTP Semantics', scope: 'Semântica REST/HTTP', relevance: 'Define métodos, idempotência, caching e códigos de estado.' },
    { name: 'RFC 8259 — JSON Data Interchange Format', scope: 'Formato JSON', relevance: 'Normaliza codificação UTF-8 e sintaxe de interoperabilidade.' },
    { name: 'W3C XML 1.0 & XML Schema (XSD)', scope: 'Intercâmbio XML', relevance: 'Base de SOAP e documentos institucionais estruturados.' },
    { name: 'Protocol Buffers / HTTP/2 (gRPC)', scope: 'RPC de alto desempenho', relevance: 'Contratos binários fortemente tipados entre serviços.' },
    { name: 'OpenAPI Specification (OAS)', scope: 'Documentação e contratos REST', relevance: 'Permite validação automática, geração de clientes e revisão de segurança.' },
  ],
  technicalExamples: [
    {
      title: 'Comparação algorítmica: pesquisa de duplicados O(n²) vs. O(n)',
      language: 'python',
      origin: 'oficial',
      code: `# Abordagem ingénua O(n^2) — lenta para grandes volumes:
def has_duplicates_slow(items: list[str]) -> bool:
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            if items[i] == items[j]:
                return True
    return False

# Abordagem eficiente O(n) com conjunto (hash set):
def has_duplicates_fast(items: list[str]) -> bool:
    seen: set[str] = set()
    for item in items:
        if item in seen:
            return True
        seen.add(item)
    return False`,
      explanation: 'Com 100 000 identificadores, a abordagem O(n²) exige ~5 mil milhões de comparações; a abordagem com set/hash table conclui em tempo linear O(n).',
    },
    {
      title: 'Parsing seguro de XML em Python (evitando XXE) e manipulação DOM segura',
      language: 'python',
      origin: 'oficial',
      code: `# Em produção Python, preferir a biblioteca defusedxml em vez do xml.etree padrão
# para bloquear ataques XXE e expansão exponencial de entidades (Billion Laughs):
#
# pip install defusedxml
from defusedxml import ElementTree as SafeET

xml_payload = "<registo><id>1042</id><estado>OK</estado></registo>"
root = SafeET.fromstring(xml_payload)
print("ID:", root.findtext("id"))`,
      explanation: 'Demonstra a defesa explícita contra XXE através de parsers endurecidos que recusam DTDs e entidades externas por omissão.',
    },
  ],
  practicalCases: [
    {
      title: 'Auditoria rápida a um endpoint REST que expõe dados internos e aceita XML',
      context: 'Uma integração entre duas aplicações aceita uploads XML com parser padrão e devolve objetos JSON completos da tabela de utilizadores.',
      analysisSteps: [
        'Verificar a configuração do parser XML: confirmar se DTD/entidades externas estão desativados para eliminar risco XXE.',
        'Inspecionar a resposta JSON para detetar excessive data exposure (ex.: hashes de palavras-passe ou flags internas devolvidas ao cliente).',
        'Validar se o endpoint verifica autorização ao nível do objeto (evitando que alterar um ID no URL aceda a registos de terceiros).',
      ],
      outcome: 'Recomendaram-se DTOs explícitos (allowlist de campos de saída), desativação de DTD no parser XML e validação estrita de esquema e propriedade.',
      legalSecurityNote: 'Qualquer teste de segurança (ex.: validação de XXE ou IDOR) deve ocorrer exclusivamente sobre sistemas próprios ou expressamente autorizados.',
    },
  ],
  diagrams: [
    {
      id: 'diag-a5m2-test-pyramid',
      title: 'Pirâmide de testes em engenharia de software',
      caption: 'Maior volume de testes rápidos na base e menor número de testes integrados/E2E no topo.',
      layout: 'stack',
      nodes: [
        { id: 'e2e', label: 'End-to-End (E2E)', sublabel: 'Poucos · fluxos críticos completos', tone: 'warning' },
        { id: 'int', label: 'Testes de Integração', sublabel: 'Moderados · APIs, BD, filas', tone: 'accent' },
        { id: 'unit', label: 'Testes Unitários', sublabel: 'Muitos · rápidos · isolados · determinísticos', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Comparação entre estilos de API',
      headers: ['Estilo', 'Transporte / Formato', 'Contrato', 'Ponto forte', 'Uso típico'],
      rows: [
        ['REST', 'HTTP / JSON', 'OpenAPI (opcional)', 'Simplicidade, cache HTTP, adoção universal', 'APIs públicas e web/mobile'],
        ['GraphQL', 'HTTP / JSON', 'SDL (Schema)', 'Consulta flexível sem over-fetching', 'Aggregators para front-ends ricos'],
        ['gRPC', 'HTTP/2 / Protobuf', '.proto (estrito)', 'Baixa latência, streaming, tipagem forte', 'Microsserviços internos'],
        ['SOAP', 'HTTP / XML', 'WSDL / XSD', 'Normas empresariais maduras (WS-Security)', 'Integrações legadas / Estado / Banca'],
      ],
    },
    {
      title: 'Complexidade média/típica de estruturas de dados comuns',
      headers: ['Estrutura', 'Acesso por índice', 'Pesquisa', 'Inserção', 'Uso típico'],
      rows: [
        ['Array', 'O(1)', 'O(n) / O(log n) ord.', 'O(n) no meio', 'Buffers, coleções densas'],
        ['Lista ligada', 'O(n)', 'O(n)', 'O(1) na cabeça', 'Filas e pilhas dinâmicas'],
        ['Hash Table / Dict', '—', 'O(1) média', 'O(1) média', 'Contagens, deduplicação, cache'],
        ['Árvore equilibrada', '—', 'O(log n)', 'O(log n)', 'Índices ordenados, intervalos'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Notação Grande-O', en: 'Big-O Notation', definition: 'Notação matemática que caracteriza o crescimento assintótico do custo temporal ou espacial de um algoritmo.' },
    { pt: 'Modelo de objetos do documento', en: 'Document Object Model (DOM)', definition: 'Representação em árvore de um documento HTML/XML acessível e manipulável por código.' },
    { pt: 'Entidade externa XML', en: 'XML External Entity (XXE)', definition: 'Vulnerabilidade resultante da resolução de entidades externas num parser XML inseguro.' },
    { pt: 'Injeção de dependências', en: 'Dependency Injection', definition: 'Técnica que implementa inversão de dependência fornecendo abstrações externas a um componente.' },
    { pt: 'Idempotência', en: 'Idempotency', definition: 'Propriedade de uma operação (ex.: HTTP PUT ou DELETE) cujo efeito repetido equivale a executá-la uma única vez.' },
  ],
  commonErrors: [
    {
      misconception: 'Considerar que usar TypeScript elimina a necessidade de validar dados recebidos da rede em runtime.',
      correction: 'Os tipos TypeScript são removidos na compilação para JavaScript. Dados vindos de APIs, formulários ou ficheiros têm de ser validados em runtime (ex.: JSON Schema ou Zod).',
      examTip: 'Distingue verificação estática (tempo de compilação) de validação dinâmica (tempo de execução).',
    },
    {
      misconception: 'Confundir POST (não idempotente por omissão) com PUT (idempotente).',
      correction: 'Repetir um pedido POST cria tipicamente múltiplos recursos; repetir o mesmo PUT para o mesmo URI deve produzir o mesmo estado final no servidor.',
      examTip: 'GET, HEAD, PUT e DELETE são idempotentes segundo a semântica HTTP (RFC 9110).',
    },
  ],
  summary: [
    'A escolha adequada de estruturas de dados e complexidade Big-O determina a escalabilidade do software perante grandes volumes.',
    'TypeScript, Java, Python e PHP apresentam compromissos distintos de tipagem, desempenho e ecossistema.',
    'SOLID e a pirâmide de testes promovem código manutenível e menor taxa de regressões.',
    'Na web, segurança começa no DOM seguro (evitar innerHTML inseguro), validação em runtime (JSON Schema/XSD sem DTD) e escolha consciente entre REST, GraphQL, gRPC e SOAP.',
  ],
  consolidationQuestions: [
    {
      id: 'a5m2-q1',
      kind: 'tecnica',
      question: 'Por que motivo substituir uma pesquisa em lista por um conjunto (Hash Set) altera drasticamente o tempo de deduplicação de milhões de registos?',
      expectedPoints: [
        'Procurar numa lista não ordenada é O(n), tornando a deduplicação O(n²).',
        'A pesquisa num Hash Set é O(1) em média, reduzindo o algoritmo global para O(n).',
        'Troca-se maior uso de memória (estrutura de hash) por ganho massivo de tempo.',
      ],
    },
    {
      id: 'a5m2-q2',
      kind: 'desenvolvimento',
      question: 'Compare REST e gRPC quanto a formato, desempenho, contratos e segurança, indicando um cenário apropriado para cada um.',
      expectedPoints: [
        'REST usa HTTP/JSON (legível, cacheável, OpenAPI opcional) — ideal para APIs públicas e clientes web.',
        'gRPC usa HTTP/2 e Protocol Buffers binários (.proto obrigatório, streaming) — ideal para comunicação eficiente entre microsserviços internos.',
        'Ambos requerem TLS, validação de entrada e autorização no servidor.',
      ],
    },
  ],
  references: [
    {
      title: 'RFC 9110 — HTTP Semantics',
      source: 'IETF',
      category: 'norma',
      detail: 'Semântica oficial dos métodos HTTP, idempotência e códigos de estado.',
    },
    {
      title: 'OWASP XML External Entity (XXE) Prevention Cheat Sheet',
      source: 'OWASP Foundation',
      category: 'documentacao_oficial',
      detail: 'Recomendações práticas de endurecimento de parsers XML.',
    },
    {
      title: 'RFC 8259 — The JavaScript Object Notation (JSON) Data Interchange Format',
      source: 'IETF',
      category: 'norma',
      detail: 'Especificação oficial de interoperabilidade JSON.',
    },
  ],
};
