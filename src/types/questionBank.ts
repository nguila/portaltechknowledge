export type QuestionType =
  | 'escolha_multipla'
  | 'verdadeiro_falso'
  | 'associacao'
  | 'identificacao'
  | 'cenario'
  | 'resposta_curta'
  | 'desenvolvimento';

export type QuestionOrigin = 'original' | 'adaptada' | 'fonte_autorizada';
export type QuestionDifficulty = 'Base' | 'Intermédia' | 'Avançada';

export interface MatchingPair {
  left: string;
  right: string;
}

export interface QuestionBankItem {
  id: string;
  type: QuestionType;
  areaNumber: number; // 1..10
  moduleCode?: string; // e.g., A1-M1
  topic: string;
  subtopic?: string;
  difficulty: QuestionDifficulty;
  origin: QuestionOrigin;
  reference: string;
  statement: string;
  scenarioContext?: string;
  // Choice-based (escolha_multipla, cenario, identificacao)
  options?: string[];
  correctIndex?: number;
  wrongRationales?: string[];
  // Boolean (verdadeiro_falso)
  correctBoolean?: boolean;
  // Matching (associacao)
  pairs?: MatchingPair[];
  // Short answer / development
  expectedKeywords?: string[];
  modelAnswer?: string | string[];
  rubricItems?: string[];
  commonMistakes?: string[];
  explanation: string;
  isAiDraftApproved?: boolean;
}

export interface QuestionAttemptRecord {
  questionId: string;
  areaNumber: number;
  type: QuestionType;
  attempts: number;
  correctCount: number;
  wrongCount: number;
  lastCorrect: boolean;
  lastAnsweredAt: string;
  lastUserAnswer?: string;
}

export interface PendingAiDraft {
  draftId: string;
  createdAt: string;
  areaNumber: number;
  difficulty: QuestionDifficulty;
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

export interface QuestionBankState {
  records: Record<string, QuestionAttemptRecord>;
  approvedCustomItems: QuestionBankItem[];
  pendingDrafts: PendingAiDraft[];
  lastUpdatedAt: string | null;
}

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  escolha_multipla: 'Escolha múltipla',
  verdadeiro_falso: 'Verdadeiro / Falso',
  associacao: 'Associação de conceitos',
  identificacao: 'Identificação de componentes',
  cenario: 'Interpretação de cenário',
  resposta_curta: 'Resposta curta',
  desenvolvimento: 'Desenvolvimento',
};

export const QUESTION_ORIGIN_LABELS: Record<QuestionOrigin, string> = {
  original: 'Original (pedagógica)',
  adaptada: 'Adaptada (pedagógica)',
  fonte_autorizada: 'Fonte autorizada / norma pública',
};
