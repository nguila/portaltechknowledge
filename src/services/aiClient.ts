import { PecAiDevEvaluation } from '../types/pec';

export type AiTutorMode = 'professor' | 'examinador' | 'orientador' | 'revisor' | 'tecnico';

export interface AiStatusResponse {
  configured: boolean;
  model: string;
}

export interface AiGeneratedQuestionDraft {
  areaNumber: number;
  difficulty: 'Base' | 'Intermédia' | 'Avançada';
  topic: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongRationales: string[];
  reference: string;
  origin: 'original';
  validated: false;
}

export interface AiInterviewFeedback {
  clarity: string;
  coherence: string;
  objectivity: string;
  structure: string;
  argumentation: string;
  scenarioFit: string;
  consistency: string;
  strengths: string[];
  improvements: string[];
  suggestedRewrite: string;
  disclaimer: string;
  model?: string;
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  let data: unknown = null;
  try {
    data = await res.json();
  } catch {
    // non-JSON response
  }
  if (!res.ok) {
    const errMsg =
      data && typeof data === 'object' && 'error' in data && typeof (data as { error?: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `Erro HTTP ${res.status} ao comunicar com o servidor.`;
    throw new Error(errMsg);
  }
  return data as T;
}

export async function fetchAiStatus(): Promise<AiStatusResponse> {
  const res = await fetch('/api/ai/status');
  if (!res.ok) {
    throw new Error(`Não foi possível verificar o estado da IA (HTTP ${res.status}).`);
  }
  return (await res.json()) as AiStatusResponse;
}

export async function askAiTutor(payload: {
  message: string;
  mode: AiTutorMode;
  areaLabel?: string;
  contextTitle?: string;
  contextExcerpt?: string;
  history: { role: 'user' | 'assistant'; content: string }[];
}): Promise<{ reply: string; model: string; hasContext: boolean }> {
  return postJson('/api/ai/tutor', payload);
}

export async function generateQuestionDrafts(payload: {
  areaNumber: number;
  topic: string;
  difficulty: 'Base' | 'Intermédia' | 'Avançada';
  excerpt?: string;
  count: number;
}): Promise<{ drafts: AiGeneratedQuestionDraft[]; model: string }> {
  return postJson('/api/ai/generate-questions', payload);
}

export async function evaluateDevAnswer(payload: {
  scenario: string;
  prompt: string;
  answer: string;
  rubricItems: string[];
  maxScore: number;
}): Promise<PecAiDevEvaluation> {
  return postJson('/api/ai/evaluate-dev', payload);
}

export async function evaluateInterviewAnswer(payload: {
  domain: string;
  question: string;
  answer: string;
}): Promise<AiInterviewFeedback> {
  return postJson('/api/ai/evaluate-interview', payload);
}
