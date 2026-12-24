import { PecExamAttempt } from '../types/pec';
import { QuestionBankState } from '../types/questionBank';

export type MasteryLevel =
  | 'elevado'
  | 'satisfatorio'
  | 'consolidacao'
  | 'insuficiente'
  | 'nao_avaliado';

export type SpacedRating = 'errei' | 'dificil' | 'bom' | 'facil';

export interface SpacedRepetitionConfig {
  baseIntervalDays: number;
  goodMultiplier: number;
  easyMultiplier: number;
  hardMultiplier: number;
  examDate: string | null; // YYYY-MM-DD optional
}

export interface SpacedRepetitionCard {
  id: string; // e.g. area-1 or question id
  label: string;
  areaNumber: number;
  intervalDays: number;
  ease: number;
  reps: number;
  lastReviewedAt: string;
  nextReviewAt: string;
  lastRating: SpacedRating;
}

export interface SpacedRepetitionState {
  config: SpacedRepetitionConfig;
  cards: Record<string, SpacedRepetitionCard>;
}

export const DEFAULT_SR_CONFIG: SpacedRepetitionConfig = {
  baseIntervalDays: 1,
  goodMultiplier: 2.0,
  easyMultiplier: 2.8,
  hardMultiplier: 1.2,
  examDate: null,
};

export const EMPTY_SR_STATE: SpacedRepetitionState = {
  config: DEFAULT_SR_CONFIG,
  cards: {},
};

export const MASTERY_LABELS: Record<MasteryLevel, string> = {
  elevado: 'Domínio elevado',
  satisfatorio: 'Domínio satisfatório',
  consolidacao: 'Necessita de consolidação',
  insuficiente: 'Conhecimento insuficiente',
  nao_avaliado: 'Não avaliado',
};

/**
 * Classificação estritamente baseada em dados reais de tentativas/avaliações.
 * Se não existem tentativas reais, retorna sempre 'nao_avaliado'.
 */
export function classifyMastery(totalAnswered: number, correctCount: number): MasteryLevel {
  if (totalAnswered <= 0) return 'nao_avaliado';
  const pct = (correctCount / totalAnswered) * 100;
  if (pct >= 85 && totalAnswered >= 3) return 'elevado';
  if (pct >= 70) return 'satisfatorio';
  if (pct >= 50) return 'consolidacao';
  return 'insuficiente';
}

export function scheduleNextReview(
  prev: SpacedRepetitionCard | undefined,
  cardId: string,
  label: string,
  areaNumber: number,
  rating: SpacedRating,
  config: SpacedRepetitionConfig,
  now: Date = new Date()
): SpacedRepetitionCard {
  const prevInterval = prev?.intervalDays ?? config.baseIntervalDays;
  const prevEase = prev?.ease ?? 2.5;
  const prevReps = prev?.reps ?? 0;

  let intervalDays = config.baseIntervalDays;
  let ease = prevEase;
  let reps = prevReps;

  if (rating === 'errei') {
    intervalDays = Math.max(0.5, config.baseIntervalDays);
    ease = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
    reps = 0;
  } else if (rating === 'dificil') {
    intervalDays = Math.max(1, Math.round(prevInterval * config.hardMultiplier));
    ease = Math.max(1.3, Number((prevEase - 0.1).toFixed(2)));
    reps = prevReps + 1;
  } else if (rating === 'bom') {
    intervalDays =
      prevReps === 0
        ? Math.max(1, config.baseIntervalDays)
        : Math.max(2, Math.round(prevInterval * config.goodMultiplier));
    reps = prevReps + 1;
  } else {
    intervalDays =
      prevReps === 0
        ? Math.max(2, Math.round(config.baseIntervalDays * config.easyMultiplier))
        : Math.max(4, Math.round(prevInterval * config.easyMultiplier));
    ease = Math.min(3.2, Number((prevEase + 0.15).toFixed(2)));
    reps = prevReps + 1;
  }

  // Cap interval if exam date is set and close
  if (config.examDate) {
    const target = new Date(`${config.examDate}T00:00:00`);
    const daysToExam = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (daysToExam > 1) {
      intervalDays = Math.min(intervalDays, Math.max(1, Math.floor(daysToExam / 2)));
    }
  }

  const nextDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
  return {
    id: cardId,
    label,
    areaNumber,
    intervalDays,
    ease,
    reps,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextDate.toISOString(),
    lastRating: rating,
  };
}

export interface AreaRealMetrics {
  areaNumber: number;
  answered: number;
  correct: number;
  wrong: number;
  accuracyPct: number | null;
  mastery: MasteryLevel;
}

/** Agrega exclusivamente tentativas reais de simulador + banco multiformato por área. */
export function computeAreaMasteryFromRealData(
  simHistory: PecExamAttempt[],
  qbank: QuestionBankState
): AreaRealMetrics[] {
  const buckets = Array.from({ length: 10 }, (_, idx) => ({
    areaNumber: idx + 1,
    answered: 0,
    correct: 0,
    wrong: 0,
  }));

  for (const att of simHistory) {
    for (const ar of att.areaResults ?? []) {
      const b = buckets[ar.areaNumber - 1];
      if (!b) continue;
      const evaluated = ar.correct + ar.wrong;
      b.answered += evaluated;
      b.correct += ar.correct;
      b.wrong += ar.wrong;
    }
  }

  for (const rec of Object.values(qbank.records ?? {})) {
    const b = buckets[rec.areaNumber - 1];
    if (!b) continue;
    b.answered += rec.correctCount + rec.wrongCount;
    b.correct += rec.correctCount;
    b.wrong += rec.wrongCount;
  }

  return buckets.map((b) => ({
    ...b,
    accuracyPct: b.answered > 0 ? Math.round((b.correct / b.answered) * 100) : null,
    mastery: classifyMastery(b.answered, b.correct),
  }));
}
