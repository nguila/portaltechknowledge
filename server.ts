import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-helium';

function isApiKeyConfigured(): boolean {
  const key = (process.env.GEMINI_API_KEY || '').trim();
  if (!key) return false;
  if (key === 'MY_GEMINI_API_KEY' || key.startsWith('YOUR_')) return false;
  return true;
}

let cachedAiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  if (!isApiKeyConfigured()) return null;
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

function requireAi(res: Response): GoogleGenAI | null {
  const ai = getAiClient();
  if (!ai) {
    res.status(503).json({
      error:
        'Serviço de IA indisponível: a chave GEMINI_API_KEY não está configurada no ambiente do servidor.',
      code: 'AI_NOT_CONFIGURED',
    });
    return null;
  }
  return ai;
}

function clampString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

// Simple in-memory rate limiter per IP for /api/ai/*
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 30;

function aiRateLimiter(req: Request, res: Response, next: NextFunction): void {
  if (req.method === 'GET' && req.path === '/status') {
    next();
    return;
  }
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    next();
    return;
  }
  if (bucket.count >= RATE_MAX_REQ) {
    res.status(429).json({
      error: 'Demasiados pedidos ao serviço de IA. Aguarda um minuto e tenta novamente.',
      code: 'RATE_LIMITED',
    });
    return;
  }
  bucket.count += 1;
  next();
}

function handleAiError(res: Response, err: unknown, fallbackMsg: string): void {
  console.error('[PJ SCIENCE AI error]', err instanceof Error ? err.message : err);
  const message =
    err instanceof Error && err.message
      ? `${fallbackMsg}: ${err.message.slice(0, 220)}`
      : fallbackMsg;
  res.status(502).json({ error: message, code: 'AI_UPSTREAM_ERROR' });
}

function safeParseJson<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

const TUTOR_MODE_INSTRUCTIONS: Record<string, string> = {
  professor:
    'Atuas como Professor Técnico: explica conceitos de forma progressiva, rigorosa e estruturada, com exemplos práticos, distinção de termos vizinhos e glossário PT↔EN quando útil.',
  examinador:
    'Atuas como Examinador de Prova de Conhecimentos: propões perguntas desafiantes, indicas armadilhas comuns e avalias a precisão técnica e a clareza da resposta do candidato sem atribuir nota oficial.',
  orientador:
    'Atuas como Orientador de Estudo: ajudas a priorizar matérias, planear blocos de revisão e consolidar fraquezas identificadas nas avaliações do candidato.',
  revisor:
    'Atuas como Revisor Crítico: comparas tecnologias/protocolos, apontas erros conceptuais frequentes, clarificas diferenças finas e sintetizas pontos-chave para consolidação.',
  tecnico:
    'Atuas como Especialista Técnico Forense: respondes com profundidade de arquitetura, protocolos, normas RFC/ISO/NIST e casos práticos orientados ao trabalho de laboratório e preservação de prova.',
};

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  app.use('/api/ai', aiRateLimiter);

  // 1) Read-only status (never exposes key)
  app.get('/api/ai/status', (_req: Request, res: Response) => {
    res.json({
      configured: isApiKeyConfigured(),
      model: MODEL_NAME,
    });
  });

  // 2) Tutor IA PJ SCIENCE
  app.post('/api/ai/tutor', async (req: Request, res: Response) => {
    const ai = requireAi(res);
    if (!ai) return;

    const message = clampString(req.body?.message, 4000);
    if (!message) {
      res.status(400).json({ error: 'A mensagem não pode estar vazia.' });
      return;
    }

    const modeRaw = clampString(req.body?.mode, 32).toLowerCase();
    const modeInstruction =
      TUTOR_MODE_INSTRUCTIONS[modeRaw] ?? TUTOR_MODE_INSTRUCTIONS.professor;

    const areaLabel = clampString(req.body?.areaLabel, 200);
    const contextTitle = clampString(req.body?.contextTitle, 240);
    const contextExcerpt = clampString(req.body?.contextExcerpt, 8000);

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history.slice(-12) : [];
    const formattedHistory = rawHistory
      .map((item: unknown) => {
        if (!item || typeof item !== 'object') return null;
        const r = item as { role?: unknown; content?: unknown };
        const role = r.role === 'assistant' ? 'Tutor' : 'Candidato';
        const content = clampString(r.content, 2000);
        if (!content) return null;
        return `${role}: ${content}`;
      })
      .filter(Boolean)
      .join('\n\n');

    const systemInstruction = [
      'És o Tutor IA PJ SCIENCE, assistente pedagógico especializado na preparação para o concurso de ingresso na carreira de Especialista de Polícia Científica da Polícia Judiciária (Portugal).',
      'Responde sempre em português europeu (PT-PT), com clareza, rigor técnico e sobriedade institucional.',
      modeInstruction,
      'Regras estritas de rigor:',
      '1. Distingue sempre o que pertence ao programa oficial (Anexo II) do que é conhecimento técnico complementar.',
      '2. Separa claramente factos verificáveis, hipóteses de trabalho e recomendações de estudo.',
      '3. NUNCA inventes artigos de lei, normas, RFCs, versões de software, datas, ponderadores oficiais não publicados ou perguntas oficiais de provas anteriores.',
      '4. Quando não tiveres base suficiente ou certeza sobre um detalhe normativo/técnico, declara essa limitação explicitamente.',
      '5. Prioriza o excerto de contexto fornecido pelo utilizador (currículo / manuais PJ SCIENCE) quando disponível.',
    ].join('\n');

    const inputParts: string[] = [];
    if (areaLabel || contextTitle || contextExcerpt) {
      inputParts.push('=== CONTEXTO SELECIONADO DA PLATAFORMA PJ SCIENCE ===');
      if (areaLabel) inputParts.push(`Área: ${areaLabel}`);
      if (contextTitle) inputParts.push(`Referência: ${contextTitle}`);
      if (contextExcerpt) inputParts.push(`Excerto:\n${contextExcerpt}`);
      inputParts.push('=== FIM DO CONTEXTO ===');
    }
    if (formattedHistory) {
      inputParts.push(`Histórico recente da sessão:\n${formattedHistory}`);
    }
    inputParts.push(`Nova questão do candidato:\n${message}`);

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction: systemInstruction,
        input: inputParts.join('\n\n'),
        store: false,
      });
      const text = (interaction.output_text || '').trim();
      if (!text) {
        res.status(502).json({ error: 'O modelo devolveu uma resposta vazia.' });
        return;
      }
      res.json({
        reply: text,
        model: MODEL_NAME,
        hasContext: Boolean(contextExcerpt || contextTitle),
      });
    } catch (err) {
      handleAiError(res, err, 'Erro ao consultar o Tutor IA');
    }
  });

  // 3) Draft Question Generator (Fase D — human validation required)
  app.post('/api/ai/generate-questions', async (req: Request, res: Response) => {
    const ai = requireAi(res);
    if (!ai) return;

    const areaNumber = Number(req.body?.areaNumber);
    if (!Number.isInteger(areaNumber) || areaNumber < 1 || areaNumber > 10) {
      res.status(400).json({ error: 'Indica uma área temática válida (1 a 10).' });
      return;
    }

    const topic = clampString(req.body?.topic, 200) || `Área ${areaNumber}`;
    const excerpt = clampString(req.body?.excerpt, 7000);
    const difficulty = clampString(req.body?.difficulty, 32) || 'Intermédia';
    const countRaw = Number(req.body?.count);
    const count = Number.isInteger(countRaw) ? Math.max(1, Math.min(5, countRaw)) : 3;

    const prompt = [
      `Gera exatamente ${count} rascunho(s) de questões ORIGINAIS de escolha múltipla em português europeu (PT-PT) para preparação técnica da Área ${areaNumber} (${topic}).`,
      `Dificuldade alvo: ${difficulty}.`,
      excerpt
        ? `Baseia-te prioritariamente neste excerto do manual técnico PJ SCIENCE:\n"""\n${excerpt}\n"""`
        : 'Baseia-te nos conceitos técnicos consolidados desta área do Anexo II, sem inventar artigos legais nem versões não confirmadas.',
      'Cada questão deve ter 4 opções plausíveis, apenas 1 correta (correctIndex de 0 a 3), explicação técnica clara e justificação concisa das 3 opções incorretas.',
      'NUNCA classifiques as questões como oficiais ou de exames anteriores.',
    ].join('\n\n');

    const schema = {
      type: 'object',
      properties: {
        drafts: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              question: { type: 'string' },
              topic: { type: 'string' },
              options: {
                type: 'array',
                items: { type: 'string' },
              },
              correctIndex: { type: 'integer' },
              explanation: { type: 'string' },
              wrongRationales: {
                type: 'array',
                items: { type: 'string' },
              },
              reference: { type: 'string' },
            },
            required: [
              'question',
              'topic',
              'options',
              'correctIndex',
              'explanation',
              'wrongRationales',
              'reference',
            ],
          },
        },
      },
      required: ['drafts'],
    };

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction:
          'És um autor pedagógico técnico rigoroso em língua portuguesa (PT-PT). Devolves exclusivamente JSON válido conforme o esquema pedido.',
        input: prompt,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });
      const parsed = safeParseJson<{ drafts?: unknown[] }>(interaction.output_text || '');
      if (!parsed || !Array.isArray(parsed.drafts)) {
        res.status(502).json({ error: 'Formato inesperado devolvido pelo modelo de IA.' });
        return;
      }

      const normalized = parsed.drafts
        .slice(0, 5)
        .map((item) => {
          if (!item || typeof item !== 'object') return null;
          const d = item as Record<string, unknown>;
          const options = Array.isArray(d.options)
            ? d.options.map((o) => clampString(o, 400)).slice(0, 4)
            : [];
          if (options.length !== 4) return null;
          const idx = Number(d.correctIndex);
          const correctIndex = Number.isInteger(idx) && idx >= 0 && idx <= 3 ? idx : 0;
          const wrongRationales = Array.isArray(d.wrongRationales)
            ? d.wrongRationales.map((w) => clampString(w, 400)).slice(0, 4)
            : [];
          return {
            areaNumber,
            difficulty:
              difficulty === 'Base' || difficulty === 'Avançada' ? difficulty : 'Intermédia',
            topic: clampString(d.topic, 160) || topic,
            question: clampString(d.question, 1000),
            options,
            correctIndex,
            explanation: clampString(d.explanation, 1000),
            wrongRationales,
            reference: clampString(d.reference, 240) || 'Rascunho gerado por IA (requer revisão)',
            origin: 'original' as const,
            validated: false as const,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x && x.question));

      res.json({ drafts: normalized, model: MODEL_NAME });
    } catch (err) {
      handleAiError(res, err, 'Erro ao gerar rascunhos de questões');
    }
  });

  // 4) Development Question Rubric Evaluator (Fase E — pedagogical estimate only)
  app.post('/api/ai/evaluate-dev', async (req: Request, res: Response) => {
    const ai = requireAi(res);
    if (!ai) return;

    const scenario = clampString(req.body?.scenario, 3000);
    const promptText = clampString(req.body?.prompt, 2000);
    const answer = clampString(req.body?.answer, 8000);
    const maxScoreRaw = Number(req.body?.maxScore);
    const maxScore = Number.isFinite(maxScoreRaw) && maxScoreRaw > 0 ? Math.min(20, maxScoreRaw) : 2;
    const rubricItems = Array.isArray(req.body?.rubricItems)
      ? req.body.rubricItems.map((r: unknown) => clampString(r, 300)).filter(Boolean).slice(0, 15)
      : [];

    if (!answer) {
      res.status(400).json({ error: 'A resposta de desenvolvimento está vazia.' });
      return;
    }

    const schema = {
      type: 'object',
      properties: {
        estimatedScore: { type: 'number' },
        metCriteria: { type: 'array', items: { type: 'string' } },
        missingPoints: { type: 'array', items: { type: 'string' } },
        clarityNotes: { type: 'string' },
        spellingNote: { type: 'string' },
      },
      required: ['estimatedScore', 'metCriteria', 'missingPoints', 'clarityNotes', 'spellingNote'],
    };

    const userInput = [
      `Cenário técnico:\n${scenario}`,
      `Questão:\n${promptText}`,
      rubricItems.length > 0
        ? `Critérios de referência (escala máxima ${maxScore.toFixed(2)} valores):\n- ${rubricItems.join('\n- ')}`
        : `Escala pedagógica máxima: ${maxScore.toFixed(2)} valores.`,
      `Resposta redigida pelo candidato:\n"""\n${answer}\n"""`,
      'Avalia tecnicamente com rigor, em português europeu (PT-PT). Atribui estimatedScore entre 0 e o máximo indicado, apenas como ESTIMATIVA PEDAGÓGICA (nunca como classificação oficial). Não inventes penalizações ortográficas oficiais; descreve apenas observações linguísticas objetivas em spellingNote.',
    ].join('\n\n');

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction:
          'És um revisor técnico pedagógico. Avalias respostas escritas com justiça e fundamentação. Devolves exclusivamente JSON válido conforme o esquema.',
        input: userInput,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });
      const parsed = safeParseJson<{
        estimatedScore?: number;
        metCriteria?: string[];
        missingPoints?: string[];
        clarityNotes?: string;
        spellingNote?: string;
      }>(interaction.output_text || '');
      if (!parsed || typeof parsed.estimatedScore !== 'number') {
        res.status(502).json({ error: 'Não foi possível interpretar a avaliação da IA.' });
        return;
      }

      const boundedScore = Math.max(0, Math.min(maxScore, Number(parsed.estimatedScore.toFixed(2))));
      res.json({
        estimatedScore: boundedScore,
        maxScore,
        metCriteria: Array.isArray(parsed.metCriteria)
          ? parsed.metCriteria.map((s) => clampString(s, 300)).filter(Boolean)
          : [],
        missingPoints: Array.isArray(parsed.missingPoints)
          ? parsed.missingPoints.map((s) => clampString(s, 300)).filter(Boolean)
          : [],
        clarityNotes: clampString(parsed.clarityNotes, 1000),
        spellingNote: clampString(parsed.spellingNote, 600),
        disclaimer:
          'Estimativa pedagógica gerada por IA com base na rubrica de estudo. Não constitui classificação oficial nem substitui a apreciação de um júri.',
        evaluatedAt: new Date().toISOString(),
        model: MODEL_NAME,
      });
    } catch (err) {
      handleAiError(res, err, 'Erro ao avaliar questão de desenvolvimento');
    }
  });

  // 5) Interview Feedback Evaluator (Fase F — qualitative feedback, no official grade)
  app.post('/api/ai/evaluate-interview', async (req: Request, res: Response) => {
    const ai = requireAi(res);
    if (!ai) return;

    const question = clampString(req.body?.question, 1200);
    const domain = clampString(req.body?.domain, 160);
    const answer = clampString(req.body?.answer, 6000);
    if (!question || !answer) {
      res.status(400).json({ error: 'Indica a pergunta e a resposta para avaliação.' });
      return;
    }

    const schema = {
      type: 'object',
      properties: {
        clarity: { type: 'string' },
        coherence: { type: 'string' },
        objectivity: { type: 'string' },
        structure: { type: 'string' },
        argumentation: { type: 'string' },
        scenarioFit: { type: 'string' },
        consistency: { type: 'string' },
        strengths: { type: 'array', items: { type: 'string' } },
        improvements: { type: 'array', items: { type: 'string' } },
        suggestedRewrite: { type: 'string' },
      },
      required: [
        'clarity',
        'coherence',
        'objectivity',
        'structure',
        'argumentation',
        'scenarioFit',
        'consistency',
        'strengths',
        'improvements',
        'suggestedRewrite',
      ],
    };

    const userInput = [
      `Eixo de preparação (não critério oficial): ${domain || 'Entrevista de competências'}`,
      `Pergunta:\n${question}`,
      `Resposta do candidato:\n"""\n${answer}\n"""`,
      'Analisa qualitativamente a resposta em português europeu (PT-PT) segundo: clareza, coerência, objetividade, estruturação (ex. STAR), argumentação, adequação ao cenário profissional na PJ e consistência. NÃO atribuas nota numérica nem simules pontuação oficial de entrevista.',
    ].join('\n\n');

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction:
          'És um orientador de preparação para entrevistas técnicas e comportamentais. Forneces feedback qualitativo construtivo, sem atribuir notas oficiais. Devolves exclusivamente JSON válido.',
        input: userInput,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });
      const parsed = safeParseJson<Record<string, unknown>>(interaction.output_text || '');
      if (!parsed || typeof parsed.clarity !== 'string') {
        res.status(502).json({ error: 'Não foi possível interpretar o feedback da IA.' });
        return;
      }

      res.json({
        clarity: clampString(parsed.clarity, 500),
        coherence: clampString(parsed.coherence, 500),
        objectivity: clampString(parsed.objectivity, 500),
        structure: clampString(parsed.structure, 500),
        argumentation: clampString(parsed.argumentation, 500),
        scenarioFit: clampString(parsed.scenarioFit, 500),
        consistency: clampString(parsed.consistency, 500),
        strengths: Array.isArray(parsed.strengths)
          ? parsed.strengths.map((s) => clampString(s, 300)).filter(Boolean)
          : [],
        improvements: Array.isArray(parsed.improvements)
          ? parsed.improvements.map((s) => clampString(s, 300)).filter(Boolean)
          : [],
        suggestedRewrite: clampString(parsed.suggestedRewrite, 1400),
        disclaimer:
          'Feedback qualitativo formativo gerado por IA. Não representa nota nem critério oficial de avaliação da Polícia Judiciária.',
        model: MODEL_NAME,
      });
    } catch (err) {
      handleAiError(res, err, 'Erro ao avaliar resposta de entrevista');
    }
  });

  // 5) Live ARTEX Global Threat Intelligence (5-min server cache + Google Search Grounding)
  const ARTEX_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
  const ARTEX_MIN_REFRESH_COOLDOWN_MS = 30 * 1000; // avoid abusive rapid clicks

  interface ArtexLivePayload {
    updatedAt: string;
    nextRefreshAt: string;
    sourceMode: 'live' | 'cached' | 'unconfigured' | 'error';
    model: string;
    summary: string;
    highlights: Array<{
      title: string;
      target: string;
      sector: string;
      howExecuted: string;
      dataAccessed: string;
      dateLabel: string;
      sourceName: string;
    }>;
    sources: Array<{ url: string; title: string }>;
    notice?: string;
    error?: string;
  }

  let artexIntelCache: { data: ArtexLivePayload; fetchedAt: number } | null = null;
  let artexInFlight: Promise<ArtexLivePayload> | null = null;

  function extractJsonBlock(text: string): Record<string, unknown> | null {
    const trimmed = text.trim();
    const direct = safeParseJson<Record<string, unknown>>(trimmed);
    if (direct) return direct;
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      const parsed = safeParseJson<Record<string, unknown>>(fenced[1].trim());
      if (parsed) return parsed;
    }
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      return safeParseJson<Record<string, unknown>>(trimmed.slice(firstBrace, lastBrace + 1));
    }
    return null;
  }

  async function fetchLiveArtexIntel(): Promise<ArtexLivePayload> {
    const ai = getAiClient();
    const now = Date.now();
    if (!ai) {
      return {
        updatedAt: new Date(now).toISOString(),
        nextRefreshAt: new Date(now + ARTEX_CACHE_TTL_MS).toISOString(),
        sourceMode: 'unconfigured',
        model: MODEL_NAME,
        summary: '',
        highlights: [],
        sources: [],
        notice:
          'A atualização web em tempo real requer a variável GEMINI_API_KEY configurada no servidor. Estão a ser apresentados os dados verificados da base local.',
      };
    }

    const todayIso = new Date(now).toISOString().slice(0, 10);
    const prompt = [
      `Data atual: ${todayIso}.`,
      'Pesquisa na web as notícias, avisos governamentais e relatórios técnicos MAIS RECENTES sobre ciberataques envolvendo o framework ARTEX (Autonomous Red Team Execution / Agentic Offensive Framework).',
      'Prioriza exclusivamente fontes credíveis: FBI IC3, CISA, CERT-EU, CNCS, Microsoft Threat Intelligence, CrowdStrike, Google Threat Intelligence Group (GTIG), Cloudflare, Akamai, BleepingComputer, SecurityAffairs, NVD/NIST, Huntress e GitHub BaaRai/ARTEX.',
      'Regras estritas: NUNCA inventes vítimas, números, CVEs ou datas. Reporta apenas factos efetivamente encontrados nos resultados de pesquisa.',
      'Responde em português europeu (PT-PT) exclusivamente em JSON válido com esta estrutura:',
      `{
  "summary": "Síntese factual em 2-4 frases sobre o estado global mais recente dos ataques ARTEX.",
  "highlights": [
    {
      "title": "Título curto do incidente/alerta/atualização",
      "target": "Organização, setor ou país alvo (se público)",
      "sector": "Saúde | Financeiro | Governo | Cadeia de Fornecimento | Retalho | Telecom/Tech | Vulnerabilidade",
      "howExecuted": "Como o ataque foi realizado (técnicas/CVEs/fluxo)",
      "dataAccessed": "Que dados foram acedidos/exfiltrados ou impacto reportado (ou 'Não divulgado')",
      "dateLabel": "Data ou mês/ano reportado",
      "sourceName": "Nome da fonte"
    }
  ]
}`,
      'Inclui entre 4 e 8 itens mais relevantes e recentes em highlights.',
    ].join('\n\n');

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        system_instruction:
          'És um analista sénior de Threat Intelligence a escrever em PT-PT. Baseia-te exclusivamente em resultados de pesquisa web reais e nunca fabriques factos nem vítimas.',
        input: prompt,
        tools: [{ type: 'google_search' }],
        store: false,
      });

      const rawText = (interaction.output_text || '').trim();
      const parsed = extractJsonBlock(rawText);

      // Extract grounded web citation URLs from interaction steps
      const seenUrls = new Set<string>();
      const sources: Array<{ url: string; title: string }> = [];
      const steps = (interaction as { steps?: Array<Record<string, unknown>> }).steps ?? [];
      for (const step of steps) {
        if (step.type === 'model_output' && Array.isArray(step.content)) {
          for (const block of step.content as Array<Record<string, unknown>>) {
            if (block.type === 'text' && Array.isArray(block.annotations)) {
              for (const ann of block.annotations as Array<Record<string, unknown>>) {
                if (ann.type === 'url_citation' && typeof ann.url === 'string') {
                  try {
                    const parsedUrl = new URL(ann.url);
                    if (
                      (parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:') &&
                      !seenUrls.has(ann.url)
                    ) {
                      seenUrls.add(ann.url);
                      sources.push({
                        url: ann.url,
                        title:
                          typeof ann.title === 'string' && ann.title.trim()
                            ? ann.title.trim().slice(0, 140)
                            : parsedUrl.hostname,
                      });
                    }
                  } catch {
                    // ignore malformed url
                  }
                }
              }
            }
          }
        }
      }

      const rawHighlights = Array.isArray(parsed?.highlights) ? parsed.highlights : [];
      const highlights = rawHighlights
        .slice(0, 10)
        .map((item: unknown) => {
          if (!item || typeof item !== 'object') return null;
          const obj = item as Record<string, unknown>;
          const title = clampString(obj.title, 200);
          if (!title) return null;
          return {
            title,
            target: clampString(obj.target, 180) || 'Global / Não especificado',
            sector: clampString(obj.sector, 80) || 'Geral',
            howExecuted: clampString(obj.howExecuted, 600) || 'Sem detalhe adicional divulgado.',
            dataAccessed: clampString(obj.dataAccessed, 500) || 'Não divulgado.',
            dateLabel: clampString(obj.dateLabel, 60) || todayIso,
            sourceName: clampString(obj.sourceName, 120) || 'Fontes web',
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const summary =
        clampString(parsed?.summary, 1200) ||
        (rawText && !parsed ? rawText.slice(0, 1200) : 'Atualização concluída via pesquisa web.');

      const payload: ArtexLivePayload = {
        updatedAt: new Date(now).toISOString(),
        nextRefreshAt: new Date(now + ARTEX_CACHE_TTL_MS).toISOString(),
        sourceMode: 'live',
        model: MODEL_NAME,
        summary,
        highlights,
        sources: sources.slice(0, 16),
      };

      artexIntelCache = { data: payload, fetchedAt: now };
      return payload;
    } catch (err) {
      const msg = err instanceof Error ? err.message.slice(0, 220) : 'Erro desconhecido';
      console.error('[PJ SCIENCE ARTEX Intel error]', msg);
      if (artexIntelCache) {
        return {
          ...artexIntelCache.data,
          sourceMode: 'cached',
          notice: `A pesquisa web mais recente falhou (${msg}). A mostrar última atualização válida em cache.`,
        };
      }
      return {
        updatedAt: new Date(now).toISOString(),
        nextRefreshAt: new Date(now + ARTEX_CACHE_TTL_MS).toISOString(),
        sourceMode: 'error',
        model: MODEL_NAME,
        summary: '',
        highlights: [],
        sources: [],
        error: `Não foi possível consultar fontes web em tempo real: ${msg}`,
      };
    }
  }

  app.get('/api/artex/intel', aiRateLimiter, async (_req: Request, res: Response) => {
    const now = Date.now();
    if (artexIntelCache && now - artexIntelCache.fetchedAt < ARTEX_CACHE_TTL_MS) {
      res.json({
        ...artexIntelCache.data,
        sourceMode: 'cached',
      });
      return;
    }
    if (!artexInFlight) {
      artexInFlight = fetchLiveArtexIntel().finally(() => {
        artexInFlight = null;
      });
    }
    const payload = await artexInFlight;
    res.json(payload);
  });

  app.post('/api/artex/intel/refresh', aiRateLimiter, async (_req: Request, res: Response) => {
    const now = Date.now();
    if (artexIntelCache && now - artexIntelCache.fetchedAt < ARTEX_MIN_REFRESH_COOLDOWN_MS) {
      res.json({
        ...artexIntelCache.data,
        sourceMode: 'cached',
        notice: 'Aguarda alguns segundos antes de forçar nova pesquisa web (intervalo mínimo de proteção: 30s).',
      });
      return;
    }
    if (!artexInFlight) {
      artexInFlight = fetchLiveArtexIntel().finally(() => {
        artexInFlight = null;
      });
    }
    const payload = await artexInFlight;
    res.json(payload);
  });

  // Unknown API route guard
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Rota API não encontrada.' });
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PJ SCIENCE server listening on http://localhost:${PORT} (mode: ${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PJ SCIENCE server:', err);
  process.exit(1);
});
