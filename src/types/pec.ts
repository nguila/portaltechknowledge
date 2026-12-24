export type PecPriority = 'alta-1' | 'alta-2' | 'media';

export type PecTab = 'manual' | 'bank' | 'development' | 'simulator';

export interface PecAreaMeta {
  areaNumber: number; // 1..10
  chapterId: string; // mod26-cap01..mod26-cap10
  shortTitle: string;
  title: string;
  priority: PecPriority;
  priorityLabel: 'Alta' | 'Média';
  objective: string;
  keyTopics: string[];
  bilingualTerms: { pt: string; en: string; note: string }[];
  reviewQuestions: { question: string; expectedAnswer: string }[];
}

export interface PecDeepManualSection {
  id: string;
  title: string;
  summary: string;
  keyConcepts: string[];
  protocolsAndStandards: string[];
  comparisonRows?: { item: string; featureA: string; featureB: string; examTrap: string }[];
  practicalExample: string;
}

export interface PecMcqQuestion {
  id: string;
  areaNumber: number; // 1..10
  topic: string;
  difficulty: 'Base' | 'Intermédia' | 'Avançada';
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
}

export interface PecDevQuestion {
  id: string;
  areaNumber: number;
  title: string;
  category: string;
  estimatedMinutes: number;
  scenario: string;
  prompt: string;
  rubricItems: string[];
  modelAnswer: string[];
  commonMistakes: string[];
}

export interface PecAreaResult {
  areaNumber: number;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  accuracyPct: number;
}

export interface PecAiDevEvaluation {
  estimatedScore: number;
  maxScore: number;
  metCriteria: string[];
  missingPoints: string[];
  clarityNotes: string;
  spellingNote: string;
  disclaimer: string;
  evaluatedAt: string;
}

export interface PecExamAttempt {
  id: string;
  completedAt: string;
  durationSeconds: number;
  usedToleranceSeconds?: number;
  mode?: 'integral' | 'area' | 'dificuldade' | 'personalizada' | 'treino_livre';
  mcqIds: string[];
  mcqAnswers: Record<string, number | null>;
  devIds: string[];
  devResponses: Record<string, string>;
  devRubricChecked: Record<string, boolean[]>;
  aiDevFeedback?: Record<string, PecAiDevEvaluation>;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  rawMcqScore?: number;
  mcqScore: number; // padrão oficial: máx. 16.00 (0.40 right, -0.10 wrong)
  mcqMaxScore?: number;
  devScore: number; // padrão oficial: máx. 4.00 (2 x 2.00)
  devMaxScore?: number;
  spellingErrorsCount?: number;
  spellingPenalty?: number;
  totalScore: number; // máx. 20.00
  areaResults: PecAreaResult[];
  scoringRuleSummary?: string;
}
