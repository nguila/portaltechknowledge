export interface PecScoringConfig {
  durationMinutes: number;
  toleranceMinutes: number;
  totalMcq: number;
  totalDev: number;
  maxScore: number;
  correctPoints: number;
  wrongPenalty: number;
  blankPoints: number;
  devPointsEach: number;
  spellingPenaltyPerError: number;
  spellingPenaltyMax: number;
  areaDistribution: Record<number, number>;
  isOfficialLocked: boolean;
}

/**
 * Parâmetros oficiais da Prova de Conhecimentos (conforme aviso do concurso):
 * - 90 min + 15 min tolerância
 * - 42 questões: 40 escolha múltipla + 2 desenvolvimento
 * - Máximo: 20,00 valores
 * - EM: +0,40 certa | −0,10 errada | 0,00 branco (máx. 16,00)
 * - Desenvolvimento: 2,00 cada (máx. 4,00)
 * - Penalização ortográfica/gramatical: 0 por defeito (configurável caso aplicável;
 *   a plataforma não inventa critérios oficiais não publicados no aviso).
 */
export const DEFAULT_PEC_CONFIG: PecScoringConfig = {
  durationMinutes: 90,
  toleranceMinutes: 15,
  totalMcq: 40,
  totalDev: 2,
  maxScore: 20.0,
  correctPoints: 0.4,
  wrongPenalty: 0.1,
  blankPoints: 0.0,
  devPointsEach: 2.0,
  spellingPenaltyPerError: 0.0,
  spellingPenaltyMax: 0.0,
  areaDistribution: {
    1: 4,
    2: 4,
    3: 4,
    4: 4,
    5: 4,
    6: 4,
    7: 4,
    8: 4,
    9: 4,
    10: 4,
  },
  isOfficialLocked: true,
};

export interface PecAreaBreakdown {
  areaNumber: number;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  rawPoints: number;
  accuracyPct: number;
}

export interface PecScoreInput {
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  devScores: number[]; // pontuações atribuídas (0..devPointsEach) por cada questão de desenvolvimento
  spellingErrorsCount?: number;
  areaResults?: {
    areaNumber: number;
    total: number;
    correct: number;
    wrong: number;
    blank: number;
  }[];
  config?: PecScoringConfig;
}

export interface PecScoreBreakdown {
  mcqMaxScore: number;
  devMaxScore: number;
  rawMcqScore: number;
  mcqScore: number;
  rawDevScore: number;
  devScore: number;
  spellingErrorsCount: number;
  spellingPenalty: number;
  rawTotalScore: number;
  totalScore: number;
  answeredCount: number;
  totalMcqEvaluated: number;
  accuracyPct: number;
  passedMinimum95: boolean;
  areaResults: PecAreaBreakdown[];
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculatePecScore(input: PecScoreInput): PecScoreBreakdown {
  const cfg = input.config ?? DEFAULT_PEC_CONFIG;
  const correct = Math.max(0, Math.floor(input.correctCount));
  const wrong = Math.max(0, Math.floor(input.wrongCount));
  const blank = Math.max(0, Math.floor(input.blankCount));
  const totalMcqEvaluated = correct + wrong + blank;
  const answeredCount = correct + wrong;

  const mcqMaxScore = round2(totalMcqEvaluated > 0 ? totalMcqEvaluated * cfg.correctPoints : cfg.totalMcq * cfg.correctPoints);
  const effectiveMcqMax = round2(cfg.totalMcq * cfg.correctPoints);
  const effectiveDevMax = round2(cfg.totalDev * cfg.devPointsEach);

  const rawMcqScore = round2(
    correct * cfg.correctPoints - wrong * cfg.wrongPenalty + blank * cfg.blankPoints
  );
  const mcqScore = round2(Math.max(0, Math.min(Math.max(mcqMaxScore, effectiveMcqMax), rawMcqScore)));

  const clampedDevScores = input.devScores.map((s) =>
    Math.max(0, Math.min(cfg.devPointsEach, Number.isFinite(s) ? s : 0))
  );
  const rawDevScore = round2(clampedDevScores.reduce((acc, s) => acc + s, 0));
  const devScore = round2(Math.min(effectiveDevMax, rawDevScore));

  const spellingErrorsCount = Math.max(0, Math.floor(input.spellingErrorsCount ?? 0));
  const computedPenalty =
    cfg.spellingPenaltyPerError > 0
      ? Math.min(
          cfg.spellingPenaltyMax > 0 ? cfg.spellingPenaltyMax : Number.POSITIVE_INFINITY,
          spellingErrorsCount * cfg.spellingPenaltyPerError
        )
      : 0;
  const spellingPenalty = round2(Math.max(0, computedPenalty));

  const rawTotalScore = round2(rawMcqScore + devScore - spellingPenalty);
  const totalScore = round2(Math.max(0, Math.min(cfg.maxScore, mcqScore + devScore - spellingPenalty)));

  const accuracyPct =
    totalMcqEvaluated > 0 ? Math.round((correct / totalMcqEvaluated) * 100) : 0;

  const areaResults: PecAreaBreakdown[] = (input.areaResults ?? []).map((a) => ({
    areaNumber: a.areaNumber,
    total: a.total,
    correct: a.correct,
    wrong: a.wrong,
    blank: a.blank,
    rawPoints: round2(a.correct * cfg.correctPoints - a.wrong * cfg.wrongPenalty + a.blank * cfg.blankPoints),
    accuracyPct: a.total > 0 ? Math.round((a.correct / a.total) * 100) : 0,
  }));

  return {
    mcqMaxScore: effectiveMcqMax,
    devMaxScore: effectiveDevMax,
    rawMcqScore,
    mcqScore,
    rawDevScore,
    devScore,
    spellingErrorsCount,
    spellingPenalty,
    rawTotalScore,
    totalScore,
    answeredCount,
    totalMcqEvaluated,
    accuracyPct,
    passedMinimum95: totalScore >= 9.5,
    areaResults,
  };
}
