export type DifficultyLevel = 'fundamental' | 'intermedio' | 'avancado';

export type LearningStatus = 'nao_iniciado' | 'em_progresso' | 'concluido' | 'revisao';

export type ContentOrigin = 'oficial' | 'complementar';

export interface CurriculumSubtopic {
  id: string;
  title: string;
  origin: ContentOrigin;
  difficulty: DifficultyLevel;
}

export interface CurriculumTopic {
  id: string;
  title: string;
  origin: ContentOrigin;
  subtopics: CurriculumSubtopic[];
}

export interface CurriculumRelation {
  targetModuleId: string;
  targetAreaNumber: number;
  label: string;
  kind: 'pre-requisito' | 'articulacao';
}

export interface CurriculumModule {
  id: string;
  code: string; // ex.: A1-M1
  areaNumber: number;
  orderInPath: number; // sequência global recomendada
  title: string;
  description: string;
  origin: ContentOrigin;
  difficulty: DifficultyLevel;
  estimatedHours: number; // estimativa pedagógica
  objectives: string[];
  prerequisites: string[];
  competencies: string[];
  completionCriteria: string[];
  relatedModules: CurriculumRelation[];
  complementaryChapterId?: string; // ligação opcional ao Módulo 26 (recurso complementar existente)
  topics: CurriculumTopic[];
}

export interface CurriculumArea {
  areaNumber: number; // 1..10
  code: string; // A1..A10
  officialTitle: string;
  shortTitle: string;
  officialNoticeNote: string;
  recommendedOrder: number;
  complementaryChapterId: string;
  modules: CurriculumModule[];
}

export interface DiagnosticItem {
  id: string;
  areaNumber: number;
  topicRef: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  rationale: string;
}

export interface AreaDiagnosticRecord {
  confidence: 1 | 2 | 3 | 4; // 1: Iniciante .. 4: Domínio sólido
  selectedOption: number | null;
  isCorrect: boolean | null;
}

export interface CurriculumProgressState {
  subtopicStatus: Record<string, LearningStatus>;
  moduleStatusOverride: Record<string, LearningStatus>;
  diagnostic: Record<number, AreaDiagnosticRecord>;
  diagnosticCompletedAt: string | null;
  lastVisitedModuleId: string | null;
}

export const LEARNING_STATUS_META: Record<
  LearningStatus,
  { label: string; shortLabel: string; badgeClass: string; dotClass: string }
> = {
  nao_iniciado: {
    label: 'Não iniciado',
    shortLabel: 'Não iniciado',
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    dotClass: 'bg-slate-400',
  },
  em_progresso: {
    label: 'Em progresso',
    shortLabel: 'Em progresso',
    badgeClass: 'bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    dotClass: 'bg-blue-600 dark:bg-blue-400',
  },
  concluido: {
    label: 'Concluído',
    shortLabel: 'Concluído',
    badgeClass: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
  },
  revisao: {
    label: 'Necessita de revisão',
    shortLabel: 'Revisão',
    badgeClass: 'bg-amber-50 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
    dotClass: 'bg-amber-500',
  },
};

export const DIFFICULTY_META: Record<DifficultyLevel, { label: string; badgeClass: string }> = {
  fundamental: {
    label: 'Fundamental',
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
  intermedio: {
    label: 'Intermédio',
    badgeClass: 'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
  },
  avancado: {
    label: 'Avançado',
    badgeClass: 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
};
