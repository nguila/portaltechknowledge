import { AiInterviewFeedback } from '../services/aiClient';

export type InterviewCategory =
  | 'apresentacao'
  | 'motivacao'
  | 'experiencia'
  | 'conflitos'
  | 'decisao'
  | 'pressao'
  | 'etica_sigilo'
  | 'rigor_tecnico';

export interface InterviewDomain {
  id: string;
  title: string;
  description: string;
}

export interface InterviewQuestion {
  id: string;
  domainId: string;
  category: InterviewCategory;
  kind: 'comportamental' | 'situacional' | 'motivacional';
  question: string;
  guidance: string;
  strongExample: string;
  weakExample: string;
  suggestedSeconds: number;
}

export interface InterviewPracticeEntry {
  id: string;
  questionId: string;
  questionText: string;
  domainTitle: string;
  answer: string;
  inputMode: 'texto' | 'voz';
  durationSeconds: number;
  createdAt: string;
  aiFeedback?: AiInterviewFeedback;
}

export const INTERVIEW_CATEGORY_LABELS: Record<InterviewCategory, string> = {
  apresentacao: 'Apresentação pessoal',
  motivacao: 'Motivação para ingresso na PJ',
  experiencia: 'Experiência profissional',
  conflitos: 'Resolução de conflitos',
  decisao: 'Tomada de decisão',
  pressao: 'Situações de pressão',
  etica_sigilo: 'Ética, integridade e confidencialidade',
  rigor_tecnico: 'Rigor técnico e científico',
};
