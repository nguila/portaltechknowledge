import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Loader2,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PEC_AREAS_META, PEC_DEV_QUESTIONS, PEC_MCQ_BANK } from '../../data/pec';
import { evaluateDevAnswer } from '../../services/aiClient';
import {
  calculatePecScore,
  DEFAULT_PEC_CONFIG,
  PecScoringConfig,
} from '../../services/pecScoring';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../../services/storageService';
import { PecAiDevEvaluation, PecExamAttempt } from '../../types/pec';

type SimPhase = 'intro' | 'running' | 'pre_submit' | 'review';
type SimMode = 'integral' | 'area' | 'dificuldade' | 'personalizada' | 'treino_livre';

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function PecSimulatorTab() {
  const [phase, setPhase] = useState<SimPhase>('intro');
  const [mode, setMode] = useState<SimMode>('integral');
  const [selectedAreas, setSelectedAreas] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Base' | 'Intermédia' | 'Avançada'>('Intermédia');
  const [customMcqCount, setCustomMcqCount] = useState<number>(20);
  const [customDevCount, setCustomDevCount] = useState<number>(1);
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [configUnlocked, setConfigUnlocked] = useState(false);
  const [config, setConfig] = useState<PecScoringConfig>(() => {
    const admin = readStorageJson<{ pecConfig?: PecScoringConfig }>(STORAGE_KEYS.admin, {});
    return admin.value.pecConfig ? { ...DEFAULT_PEC_CONFIG, ...admin.value.pecConfig } : DEFAULT_PEC_CONFIG;
  });

  // Active exam state
  const [mcqIds, setMcqIds] = useState<string[]>([]);
  const [devIds, setDevIds] = useState<string[]>([]);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [devResponses, setDevResponses] = useState<Record<string, string>>({});
  const [devRubricChecked, setDevRubricChecked] = useState<Record<string, boolean[]>>({});
  const [aiDevFeedback, setAiDevFeedback] = useState<Record<string, PecAiDevEvaluation>>({});
  const [aiEvalLoading, setAiEvalLoading] = useState<Record<string, boolean>>({});
  const [aiEvalError, setAiEvalError] = useState<Record<string, string | null>>({});
  const [spellingErrorsInput, setSpellingErrorsInput] = useState<number>(0);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [activeAttempt, setActiveAttempt] = useState<PecExamAttempt | null>(null);
  const [confirmSubmitCheck, setConfirmSubmitCheck] = useState(false);

  const [history, setHistory] = useState<PecExamAttempt[]>(() => {
    const res = readStorageJson<PecExamAttempt[]>(STORAGE_KEYS.pecSimHistory, []);
    return Array.isArray(res.value) ? res.value : [];
  });

  const mcqMap = useMemo(() => new Map(PEC_MCQ_BANK.map((q) => [q.id, q])), []);
  const devMap = useMemo(() => new Map(PEC_DEV_QUESTIONS.map((d) => [d.id, d])), []);

  const persistHistory = (nextHistory: PecExamAttempt[]) => {
    const trimmed = nextHistory.slice(0, 25);
    setHistory(trimmed);
    writeStorageJson(STORAGE_KEYS.pecSimHistory, trimmed);
  };

  const baseLimitSeconds = mode === 'treino_livre' ? null : config.durationMinutes * 60;
  const totalLimitSeconds =
    mode === 'treino_livre' ? null : (config.durationMinutes + config.toleranceMinutes) * 60;

  const computeAttempt = useCallback(
    (
      ids: string[],
      answers: Record<string, number | null>,
      dIds: string[],
      dResp: Record<string, string>,
      dRubric: Record<string, boolean[]>,
      elapsed: number,
      spellingErrors: number,
      aiFeedbackMap: Record<string, PecAiDevEvaluation>,
      existingId?: string,
      existingMode?: SimMode
    ): PecExamAttempt => {
      let correctCount = 0;
      let wrongCount = 0;
      let blankCount = 0;
      const byArea = new Map<number, { total: number; correct: number; wrong: number; blank: number }>();
      for (let a = 1; a <= 10; a++) {
        byArea.set(a, { total: 0, correct: 0, wrong: 0, blank: 0 });
      }

      for (const id of ids) {
        const q = mcqMap.get(id);
        if (!q) continue;
        const b = byArea.get(q.areaNumber)!;
        b.total += 1;
        const ans = answers[id];
        if (ans === undefined || ans === null) {
          blankCount += 1;
          b.blank += 1;
        } else if (ans === q.correctIndex) {
          correctCount += 1;
          b.correct += 1;
        } else {
          wrongCount += 1;
          b.wrong += 1;
        }
      }

      const devScores = dIds.map((dId) => {
        const d = devMap.get(dId);
        if (!d) return 0;
        const checks = dRubric[dId] ?? [];
        const checked = checks.filter(Boolean).length;
        return d.rubricItems.length > 0 ? (checked / d.rubricItems.length) * config.devPointsEach : 0;
      });

      const activeAreaRows = Array.from(byArea.entries())
        .filter(([, b]) => b.total > 0)
        .map(([areaNumber, b]) => ({ areaNumber, ...b }));

      const scoring = calculatePecScore({
        correctCount,
        wrongCount,
        blankCount,
        devScores,
        spellingErrorsCount: spellingErrors,
        areaResults: activeAreaRows,
        config,
      });

      const usedToleranceSeconds =
        baseLimitSeconds !== null && elapsed > baseLimitSeconds ? elapsed - baseLimitSeconds : 0;

      return {
        id: existingId ?? `pec-${Date.now()}`,
        completedAt: new Date().toISOString(),
        durationSeconds: Math.max(1, elapsed),
        usedToleranceSeconds,
        mode: existingMode ?? mode,
        mcqIds: ids,
        mcqAnswers: answers,
        devIds: dIds,
        devResponses: dResp,
        devRubricChecked: dRubric,
        aiDevFeedback: aiFeedbackMap,
        correctCount,
        wrongCount,
        blankCount,
        rawMcqScore: scoring.rawMcqScore,
        mcqScore: scoring.mcqScore,
        mcqMaxScore: scoring.mcqMaxScore,
        devScore: scoring.devScore,
        devMaxScore: scoring.devMaxScore,
        spellingErrorsCount: scoring.spellingErrorsCount,
        spellingPenalty: scoring.spellingPenalty,
        totalScore: scoring.totalScore,
        areaResults: scoring.areaResults,
        scoringRuleSummary: `+${config.correctPoints.toFixed(2)} certa · −${config.wrongPenalty.toFixed(2)} errada · ${config.blankPoints.toFixed(2)} branco · desenv. ${config.devPointsEach.toFixed(2)} cada`,
      };
    },
    [mcqMap, devMap, config, baseLimitSeconds, mode]
  );

  const finalizeExam = useCallback(() => {
    const initRubrics: Record<string, boolean[]> = {};
    for (const dId of devIds) {
      const d = devMap.get(dId);
      initRubrics[dId] = devRubricChecked[dId] ?? Array(d?.rubricItems.length ?? 0).fill(false);
    }
    const attempt = computeAttempt(
      mcqIds,
      mcqAnswers,
      devIds,
      devResponses,
      initRubrics,
      elapsedSeconds,
      spellingErrorsInput,
      aiDevFeedback
    );
    setDevRubricChecked(initRubrics);
    setActiveAttempt(attempt);
    persistHistory([attempt, ...history]);
    setConfirmSubmitCheck(false);
    setPhase('review');
  }, [
    devIds,
    devMap,
    devRubricChecked,
    computeAttempt,
    mcqIds,
    mcqAnswers,
    devResponses,
    elapsedSeconds,
    spellingErrorsInput,
    aiDevFeedback,
    history,
  ]);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (totalLimitSeconds !== null && next >= totalLimitSeconds) {
          window.clearInterval(timer);
          return totalLimitSeconds;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, totalLimitSeconds]);

  useEffect(() => {
    if (phase === 'running' && totalLimitSeconds !== null && elapsedSeconds >= totalLimitSeconds) {
      finalizeExam();
    }
  }, [phase, totalLimitSeconds, elapsedSeconds, finalizeExam]);

  const buildQuestionsForMode = () => {
    let chosenMcqs: string[] = [];
    let chosenDevs: string[] = [];

    if (mode === 'integral') {
      for (let area = 1; area <= 10; area++) {
        const target = config.areaDistribution[area] ?? 4;
        const pool = shuffle(PEC_MCQ_BANK.filter((q) => q.areaNumber === area));
        chosenMcqs.push(...pool.slice(0, target).map((q) => q.id));
      }
      chosenMcqs = shuffle(chosenMcqs).slice(0, config.totalMcq);
      chosenDevs = shuffle(PEC_DEV_QUESTIONS)
        .slice(0, config.totalDev)
        .map((d) => d.id);
    } else if (mode === 'area') {
      const pool = shuffle(PEC_MCQ_BANK.filter((q) => selectedAreas.includes(q.areaNumber)));
      chosenMcqs = pool.slice(0, Math.min(customMcqCount, pool.length)).map((q) => q.id);
      const devPool = shuffle(PEC_DEV_QUESTIONS.filter((d) => selectedAreas.includes(d.areaNumber)));
      chosenDevs = devPool.slice(0, Math.min(customDevCount, devPool.length)).map((d) => d.id);
    } else if (mode === 'dificuldade') {
      const pool = shuffle(PEC_MCQ_BANK.filter((q) => q.difficulty === selectedDifficulty));
      chosenMcqs = pool.slice(0, Math.min(customMcqCount, pool.length)).map((q) => q.id);
      chosenDevs = shuffle(PEC_DEV_QUESTIONS)
        .slice(0, Math.min(customDevCount, PEC_DEV_QUESTIONS.length))
        .map((d) => d.id);
    } else {
      chosenMcqs = shuffle(PEC_MCQ_BANK)
        .slice(0, Math.min(customMcqCount, PEC_MCQ_BANK.length))
        .map((q) => q.id);
      chosenDevs = shuffle(PEC_DEV_QUESTIONS)
        .slice(0, Math.min(customDevCount, PEC_DEV_QUESTIONS.length))
        .map((d) => d.id);
    }

    return { chosenMcqs, chosenDevs };
  };

  const startNewExam = () => {
    const { chosenMcqs, chosenDevs } = buildQuestionsForMode();
    setMcqIds(chosenMcqs);
    setDevIds(chosenDevs);
    setMcqAnswers({});
    setFlagged({});
    setDevResponses({});
    setDevRubricChecked({});
    setAiDevFeedback({});
    setAiEvalError({});
    setSpellingErrorsInput(0);
    setCurrentIdx(0);
    setElapsedSeconds(0);
    setConfirmSubmitCheck(false);
    setActiveAttempt(null);
    setPhase('running');
  };

  const updateReviewRubric = (devId: string, idx: number) => {
    if (!activeAttempt) return;
    const d = devMap.get(devId);
    if (!d) return;
    const current = activeAttempt.devRubricChecked[devId]
      ? [...activeAttempt.devRubricChecked[devId]]
      : Array(d.rubricItems.length).fill(false);
    current[idx] = !current[idx];
    const nextRubrics = { ...activeAttempt.devRubricChecked, [devId]: current };
    const updated = computeAttempt(
      activeAttempt.mcqIds,
      activeAttempt.mcqAnswers,
      activeAttempt.devIds,
      activeAttempt.devResponses,
      nextRubrics,
      activeAttempt.durationSeconds,
      activeAttempt.spellingErrorsCount ?? 0,
      activeAttempt.aiDevFeedback ?? {},
      activeAttempt.id,
      activeAttempt.mode
    );
    setActiveAttempt(updated);
    persistHistory(history.map((h) => (h.id === updated.id ? updated : h)));
  };

  const updateSpellingErrors = (count: number) => {
    if (!activeAttempt) return;
    const safe = Math.max(0, Math.floor(count));
    const updated = computeAttempt(
      activeAttempt.mcqIds,
      activeAttempt.mcqAnswers,
      activeAttempt.devIds,
      activeAttempt.devResponses,
      activeAttempt.devRubricChecked,
      activeAttempt.durationSeconds,
      safe,
      activeAttempt.aiDevFeedback ?? {},
      activeAttempt.id,
      activeAttempt.mode
    );
    setSpellingErrorsInput(safe);
    setActiveAttempt(updated);
    persistHistory(history.map((h) => (h.id === updated.id ? updated : h)));
  };

  const requestAiDevEvaluation = async (devId: string) => {
    if (!activeAttempt) return;
    const d = devMap.get(devId);
    const answer = (activeAttempt.devResponses[devId] ?? '').trim();
    if (!d || !answer) {
      setAiEvalError((m) => ({ ...m, [devId]: 'Escreve primeiro uma resposta para poder avaliar com IA.' }));
      return;
    }
    setAiEvalLoading((m) => ({ ...m, [devId]: true }));
    setAiEvalError((m) => ({ ...m, [devId]: null }));
    try {
      const fb = await evaluateDevAnswer({
        scenario: d.scenario,
        prompt: d.prompt,
        answer,
        rubricItems: d.rubricItems,
        maxScore: config.devPointsEach,
      });
      const nextMap = { ...(activeAttempt.aiDevFeedback ?? {}), [devId]: fb };
      setAiDevFeedback(nextMap);
      const updated = { ...activeAttempt, aiDevFeedback: nextMap };
      setActiveAttempt(updated);
      persistHistory(history.map((h) => (h.id === updated.id ? updated : h)));
    } catch (err) {
      setAiEvalError((m) => ({
        ...m,
        [devId]: err instanceof Error ? err.message : 'Erro ao avaliar resposta com IA.',
      }));
    } finally {
      setAiEvalLoading((m) => ({ ...m, [devId]: false }));
    }
  };

  const answeredMcqCount = mcqIds.filter(
    (id) => mcqAnswers[id] !== undefined && mcqAnswers[id] !== null
  ).length;
  const answeredDevCount = devIds.filter((id) => (devResponses[id] ?? '').trim().length > 0).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  // INTRO SCREEN
  if (phase === 'intro') {
    return (
      <div className="space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                FASE E · Parâmetros Oficiais do Aviso
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Simulador da Prova de Conhecimentos (PEC)
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Motor de cotação configurado exatamente com os parâmetros oficiais: {config.durationMinutes} min (+{config.toleranceMinutes} min de tolerância), {config.totalMcq} questões de escolha múltipla e {config.totalDev} de desenvolvimento (total {config.totalMcq + config.totalDev}), máximo {config.maxScore.toFixed(2)} valores.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowConfigPanel((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              Parâmetros da Prova
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs text-slate-500">Escolha Múltipla</div>
              <div className="mt-1 font-display text-xl font-bold tabular-nums">{config.totalMcq} questões</div>
              <div className="text-[11px] text-slate-500">
                +{config.correctPoints.toFixed(2)} certa · máx. {(config.totalMcq * config.correctPoints).toFixed(2)} val.
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs text-slate-500">Desenvolvimento</div>
              <div className="mt-1 font-display text-xl font-bold tabular-nums">{config.totalDev} questões</div>
              <div className="text-[11px] text-slate-500">
                {config.devPointsEach.toFixed(2)} cada · máx. {(config.totalDev * config.devPointsEach).toFixed(2)} val.
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-xs text-slate-500">Duração + Tolerância</div>
              <div className="mt-1 font-display text-xl font-bold tabular-nums">
                {config.durationMinutes}+{config.toleranceMinutes} min
              </div>
              <div className="text-[11px] text-slate-500">Total máximo {config.durationMinutes + config.toleranceMinutes} min</div>
            </div>
            <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
              <div className="text-xs text-rose-700 dark:text-rose-300">Penalização EM</div>
              <div className="mt-1 font-display text-xl font-bold tabular-nums text-rose-800 dark:text-rose-200">
                −{config.wrongPenalty.toFixed(2)} / errada
              </div>
              <div className="text-[11px] text-rose-700/80 dark:text-rose-300/80">
                Em branco: {config.blankPoints.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Nota de transparência:</strong> a distribuição de 4 questões por cada uma das 10 áreas é um <em>modelo de treino equilibrado</em> definido para estudo — o aviso não publica ponderações numéricas fixas por área.
          </div>

          {showConfigPanel && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-white">
                  Configuração de parâmetros (para eventuais retificações oficiais)
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={configUnlocked}
                    onChange={(e) => setConfigUnlocked(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  Desbloquear edição
                </label>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label>
                  <span className="text-slate-500">Duração (min)</span>
                  <input
                    type="number"
                    disabled={!configUnlocked}
                    value={config.durationMinutes}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, durationMinutes: Math.max(10, Number(e.target.value) || 90) }))
                    }
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                  />
                </label>
                <label>
                  <span className="text-slate-500">Tolerância (min)</span>
                  <input
                    type="number"
                    disabled={!configUnlocked}
                    value={config.toleranceMinutes}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, toleranceMinutes: Math.max(0, Number(e.target.value) || 0) }))
                    }
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                  />
                </label>
                <label>
                  <span className="text-slate-500">Penalização ortográfica / erro</span>
                  <input
                    type="number"
                    step="0.05"
                    disabled={!configUnlocked}
                    value={config.spellingPenaltyPerError}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, spellingPenaltyPerError: Math.max(0, Number(e.target.value) || 0) }))
                    }
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                  />
                </label>
                <label>
                  <span className="text-slate-500">Teto penalização ortográfica</span>
                  <input
                    type="number"
                    step="0.1"
                    disabled={!configUnlocked}
                    value={config.spellingPenaltyMax}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, spellingPenaltyMax: Math.max(0, Number(e.target.value) || 0) }))
                    }
                    className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
                  />
                </label>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  Por defeito, penalização ortográfica = 0,00 (a plataforma não inventa critérios não previstos no aviso).
                </span>
                <button
                  type="button"
                  onClick={() => setConfig(DEFAULT_PEC_CONFIG)}
                  className="text-[11px] font-semibold text-blue-700 hover:underline dark:text-blue-400"
                >
                  Repor padrões oficiais
                </button>
              </div>
            </div>
          )}

          {/* Mode Selector */}
          <div className="mt-6 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Modo de Simulação
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'integral', label: 'Integral (40 EM + 2 Desenv. · 90+15 min)' },
                { id: 'area', label: 'Por área' },
                { id: 'dificuldade', label: 'Por dificuldade' },
                { id: 'personalizada', label: 'Personalizada' },
                { id: 'treino_livre', label: 'Treino sem limite de tempo' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as SimMode)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    mode === m.id
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {mode === 'area' && (
              <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                {PEC_AREAS_META.map((a) => {
                  const active = selectedAreas.includes(a.areaNumber);
                  return (
                    <button
                      key={a.areaNumber}
                      type="button"
                      onClick={() =>
                        setSelectedAreas((prev) =>
                          prev.includes(a.areaNumber)
                            ? prev.length > 1
                              ? prev.filter((x) => x !== a.areaNumber)
                              : prev
                            : [...prev, a.areaNumber]
                        )
                      }
                      className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                        active
                          ? 'bg-slate-900 text-white dark:bg-blue-600'
                          : 'bg-white text-slate-600 border border-slate-200 dark:bg-slate-900 dark:border-slate-700'
                      }`}
                    >
                      A{a.areaNumber}: {a.shortTitle}
                    </button>
                  );
                })}
              </div>
            )}

            {mode === 'dificuldade' && (
              <div className="flex gap-2">
                {(['Base', 'Intermédia', 'Avançada'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setSelectedDifficulty(d)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      selectedDifficulty === d
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-200'
                        : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}

            {mode !== 'integral' && (
              <div className="flex flex-wrap gap-4 text-xs">
                <label className="flex items-center gap-2">
                  <span>N.º EM:</span>
                  <input
                    type="number"
                    min={4}
                    max={40}
                    value={customMcqCount}
                    onChange={(e) => setCustomMcqCount(Math.max(4, Math.min(40, Number(e.target.value) || 10)))}
                    className="w-16 rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
                <label className="flex items-center gap-2">
                  <span>N.º Desenv.:</span>
                  <input
                    type="number"
                    min={0}
                    max={2}
                    value={customDevCount}
                    onChange={(e) => setCustomDevCount(Math.max(0, Math.min(2, Number(e.target.value) || 0)))}
                    className="w-16 rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                  />
                </label>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Iniciar Simulação ({mode === 'integral' ? `${config.durationMinutes}+${config.toleranceMinutes} min` : mode})
            </button>
          </div>
        </section>

        {/* Saved History */}
        {history.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Comparação de Tentativas Anteriores ({history.length})
              </h3>
              <button
                type="button"
                onClick={() => persistHistory([])}
                className="text-xs font-medium text-slate-500 hover:text-rose-600"
              >
                Limpar histórico
              </button>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                    <th className="py-2 pr-3 font-semibold">Data</th>
                    <th className="py-2 pr-3 font-semibold">Modo</th>
                    <th className="py-2 pr-3 font-semibold">Tempo</th>
                    <th className="py-2 pr-3 font-semibold">C / E / B</th>
                    <th className="py-2 pr-3 font-semibold">EM</th>
                    <th className="py-2 pr-3 font-semibold">Desenv.</th>
                    <th className="py-2 pr-3 font-semibold">Total (/20)</th>
                    <th className="py-2 font-semibold">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 tabular-nums dark:divide-slate-800">
                  {history.map((att) => (
                    <tr key={att.id}>
                      <td className="py-2.5 pr-3">{new Date(att.completedAt).toLocaleString('pt-PT')}</td>
                      <td className="py-2.5 pr-3 capitalize">{att.mode ?? 'integral'}</td>
                      <td className="py-2.5 pr-3">
                        {formatTimer(att.durationSeconds)}
                        {att.usedToleranceSeconds ? (
                          <span className="ml-1 text-[10px] text-amber-700">(+{formatTimer(att.usedToleranceSeconds)} tol.)</span>
                        ) : null}
                      </td>
                      <td className="py-2.5 pr-3 font-mono">
                        <span className="text-emerald-700 dark:text-emerald-400">{att.correctCount}</span>/
                        <span className="text-rose-700 dark:text-rose-400">{att.wrongCount}</span>/
                        <span className="text-slate-500">{att.blankCount}</span>
                      </td>
                      <td className="py-2.5 pr-3 font-semibold">
                        {att.mcqScore.toFixed(2)}/{(att.mcqMaxScore ?? 16).toFixed(0)}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold">
                        {att.devScore.toFixed(2)}/{(att.devMaxScore ?? 4).toFixed(0)}
                      </td>
                      <td className="py-2.5 pr-3 font-bold text-blue-700 dark:text-blue-400">
                        {att.totalScore.toFixed(2)}
                      </td>
                      <td className="py-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveAttempt(att);
                            setSpellingErrorsInput(att.spellingErrorsCount ?? 0);
                            setPhase('review');
                          }}
                          className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          Rever relatório
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  // PRE-SUBMIT REVIEW SCREEN
  if (phase === 'pre_submit') {
    const blankMcq = mcqIds.length - answeredMcqCount;
    const blankDev = devIds.length - answeredDevCount;
    return (
      <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 space-y-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
            Confirmação antes da entrega
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Resumo de preenchimento da prova
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="text-slate-500">EM respondidas</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">{answeredMcqCount}/{mcqIds.length}</div>
          </div>
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="text-slate-500">EM em branco</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">{blankMcq}</div>
          </div>
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="text-slate-500">Desenvolvimento</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums">{answeredDevCount}/{devIds.length}</div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900">
            <div className="text-amber-700">Marcadas revisão</div>
            <div className="mt-0.5 text-lg font-bold tabular-nums text-amber-900 dark:text-amber-200">{flaggedCount}</div>
          </div>
        </div>

        {blankMcq > 0 || blankDev > 0 ? (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            Tens {blankMcq} questão(ões) de escolha múltipla e {blankDev} de desenvolvimento por preencher. Respostas em branco valem 0,00 (sem penalização).
          </div>
        ) : null}

        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={confirmSubmitCheck}
            onChange={(e) => setConfirmSubmitCheck(e.target.checked)}
            className="rounded border-slate-300"
          />
          Confirmo que pretendo concluir e submeter esta simulação para correção.
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setPhase('running')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Voltar à prova
          </button>
          <button
            type="button"
            disabled={!confirmSubmitCheck}
            onClick={finalizeExam}
            className="rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40 dark:bg-blue-600"
          >
            Confirmar Entrega e Corrigir
          </button>
        </div>
      </section>
    );
  }

  // RUNNING SCREEN
  if (phase === 'running') {
    const isDev = currentIdx >= mcqIds.length;
    const currentMcq = !isDev ? mcqMap.get(mcqIds[currentIdx]) : null;
    const currentDev = isDev ? devMap.get(devIds[currentIdx - mcqIds.length]) : null;
    const inTolerance = baseLimitSeconds !== null && elapsedSeconds > baseLimitSeconds;
    const remainingBase = baseLimitSeconds !== null ? baseLimitSeconds - elapsedSeconds : null;
    const remainingTolerance = totalLimitSeconds !== null ? totalLimitSeconds - elapsedSeconds : null;

    return (
      <div className="space-y-5">
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-bold ${
                inTolerance
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                  : remainingBase !== null && remainingBase <= 300
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                  : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              {mode === 'treino_livre'
                ? `${formatTimer(elapsedSeconds)} (livre)`
                : inTolerance
                ? `TOLERÂNCIA ${formatTimer(remainingTolerance ?? 0)}`
                : formatTimer(remainingBase ?? 0)}
            </span>
            <span className="text-slate-600 dark:text-slate-300">
              EM: <strong>{answeredMcqCount}</strong>/{mcqIds.length} · Desenv.:{' '}
              <strong>{answeredDevCount}</strong>/{devIds.length} · Revisão: <strong>{flaggedCount}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPhase('pre_submit')}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
          >
            Rever e Entregar
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            {currentMcq && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    Questão {currentIdx + 1} de {mcqIds.length} · Área {currentMcq.areaNumber} · {currentMcq.difficulty}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFlagged((prev) => ({ ...prev, [currentMcq.id]: !prev[currentMcq.id] }))
                    }
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                      flagged[currentMcq.id]
                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                        : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {flagged[currentMcq.id] ? 'Marcada' : 'Marcar revisão'}
                  </button>
                </div>

                <h3 className="mt-3 font-display text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
                  {currentMcq.question}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {currentMcq.options.map((opt, optIdx) => {
                    const selected = mcqAnswers[currentMcq.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [currentMcq.id]: optIdx }))
                        }
                        className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                          selected
                            ? 'border-blue-600 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                            : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200'
                        }`}
                      >
                        <span className="mt-0.5 font-mono text-xs font-semibold">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1 leading-snug">{opt}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setMcqAnswers((prev) => ({ ...prev, [currentMcq.id]: null }))}
                    className="mt-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400"
                  >
                    Deixar em branco (0,00 — sem penalização de −{config.wrongPenalty.toFixed(2)})
                  </button>
                </div>
              </div>
            )}

            {currentDev && (
              <div className="space-y-4">
                <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Desenvolvimento D{currentIdx - mcqIds.length + 1} de {devIds.length} · Área {currentDev.areaNumber} · Vale {config.devPointsEach.toFixed(2)} valores
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {currentDev.title}
                </h3>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                  <p>{currentDev.scenario}</p>
                  <p className="mt-2 font-semibold text-slate-900 dark:text-slate-100">
                    {currentDev.prompt}
                  </p>
                </div>
                <textarea
                  rows={10}
                  value={devResponses[currentDev.id] ?? ''}
                  onChange={(e) =>
                    setDevResponses((prev) => ({ ...prev, [currentDev.id]: e.target.value }))
                  }
                  placeholder="Redige aqui a tua resposta técnica estruturada..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                Anterior
              </button>
              <button
                type="button"
                disabled={currentIdx >= mcqIds.length + devIds.length - 1}
                onClick={() =>
                  setCurrentIdx((i) => Math.min(mcqIds.length + devIds.length - 1, i + 1))
                }
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 dark:bg-blue-600"
              >
                Seguinte
              </button>
            </div>
          </section>

          <aside className="rounded-xl border border-slate-200 bg-white p-4 h-fit dark:border-slate-800 dark:bg-slate-900">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Mapa da Prova
            </h4>
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {mcqIds.map((id, i) => {
                const isAns = mcqAnswers[id] !== undefined && mcqAnswers[id] !== null;
                const isFlag = Boolean(flagged[id]);
                const active = currentIdx === i;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCurrentIdx(i)}
                    className={`rounded py-1.5 font-mono text-xs font-semibold tabular-nums ${
                      active
                        ? 'ring-2 ring-blue-600 bg-blue-600 text-white'
                        : isFlag
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                        : isAns
                        ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/50 dark:text-blue-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            {devIds.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
                {devIds.map((id, idx) => {
                  const i = mcqIds.length + idx;
                  const isAns = (devResponses[id] ?? '').trim().length > 0;
                  const active = currentIdx === i;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCurrentIdx(i)}
                      className={`rounded py-2 font-mono text-xs font-semibold ${
                        active
                          ? 'ring-2 ring-blue-600 bg-blue-600 text-white'
                          : isAns
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      Desenv. {idx + 1}
                    </button>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </div>
    );
  }

  // REVIEW / REPORT SCREEN
  if (!activeAttempt) return null;
  const passed = activeAttempt.totalScore >= 9.5;
  const mcqMax = activeAttempt.mcqMaxScore ?? config.totalMcq * config.correctPoints;
  const devMax = activeAttempt.devMaxScore ?? config.totalDev * config.devPointsEach;
  const weakAreas = activeAttempt.areaResults.filter((a) => a.accuracyPct < 50);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Award className="h-4 w-4" aria-hidden="true" />
              Relatório de Desempenho da PEC
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Classificação Global: {activeAttempt.totalScore.toFixed(2)} / {config.maxScore.toFixed(2)} valores
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Tempo: {formatTimer(activeAttempt.durationSeconds)}
              {activeAttempt.usedToleranceSeconds
                ? ` (inclui ${formatTimer(activeAttempt.usedToleranceSeconds)} de tolerância)`
                : ''}{' '}
              · {activeAttempt.scoringRuleSummary ?? `+${config.correctPoints.toFixed(2)} certa, −${config.wrongPenalty.toFixed(2)} errada, 0,00 branco`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPhase('intro')}
              className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              Ver histórico
            </button>
            <button
              type="button"
              onClick={startNewExam}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Nova Simulação
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5 tabular-nums">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="text-[11px] text-emerald-700 dark:text-emerald-300">Certas</div>
            <div className="mt-0.5 font-display text-xl font-bold">{activeAttempt.correctCount}</div>
          </div>
          <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/50 dark:bg-rose-950/20">
            <div className="text-[11px] text-rose-700 dark:text-rose-300">Erradas (−{config.wrongPenalty.toFixed(2)})</div>
            <div className="mt-0.5 font-display text-xl font-bold">{activeAttempt.wrongCount}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">Em Branco</div>
            <div className="mt-0.5 font-display text-xl font-bold">{activeAttempt.blankCount}</div>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="text-[11px] text-blue-700 dark:text-blue-300">EM (bruto {(activeAttempt.rawMcqScore ?? activeAttempt.mcqScore).toFixed(2)})</div>
            <div className="mt-0.5 font-display text-xl font-bold">
              {activeAttempt.mcqScore.toFixed(2)}/{mcqMax.toFixed(0)}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">Desenvolvimento</div>
            <div className="mt-0.5 font-display text-xl font-bold">
              {activeAttempt.devScore.toFixed(2)}/{devMax.toFixed(0)}
            </div>
          </div>
        </div>

        {config.spellingPenaltyPerError > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950">
            <span>Erros ortográficos/gramaticais registados manualmente:</span>
            <input
              type="number"
              min={0}
              value={spellingErrorsInput}
              onChange={(e) => updateSpellingErrors(Number(e.target.value) || 0)}
              className="w-20 rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
            />
            <span className="font-mono text-rose-700">
              Penalização aplicada: −{(activeAttempt.spellingPenalty ?? 0).toFixed(2)} val.
            </span>
          </div>
        )}

        <div
          className={`mt-4 flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-medium ${
            passed
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200'
          }`}
        >
          {passed ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
          <span>
            {passed
              ? 'Acima da referência de 9,50 valores.'
              : 'Abaixo de 9,50 valores. Marca os critérios das questões de desenvolvimento e reforça as áreas com menor taxa de acerto.'}
            {weakAreas.length > 0 &&
              ` Áreas prioritárias: ${weakAreas.map((w) => `Área ${w.areaNumber}`).join(', ')}.`}
          </span>
        </div>
      </section>

      {/* Area Breakdown */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Desempenho por Área Temática
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {activeAttempt.areaResults.map((res) => {
            const meta = PEC_AREAS_META.find((a) => a.areaNumber === res.areaNumber);
            return (
              <div key={res.areaNumber} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold">
                    {res.areaNumber}. {meta?.shortTitle}
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {res.accuracyPct}% ({res.correct}/{res.total})
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      res.accuracyPct >= 75 ? 'bg-emerald-500' : res.accuracyPct >= 50 ? 'bg-blue-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${res.accuracyPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Development Self-eval + optional AI pedagogical estimate */}
      {activeAttempt.devIds.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Avaliação das Questões de Desenvolvimento (escala {config.devPointsEach.toFixed(2)} valores cada)
          </h3>
          <div className="mt-4 space-y-4">
            {activeAttempt.devIds.map((dId, idx) => {
              const d = devMap.get(dId);
              if (!d) return null;
              const checks = activeAttempt.devRubricChecked[dId] ?? Array(d.rubricItems.length).fill(false);
              const fb = activeAttempt.aiDevFeedback?.[dId];
              return (
                <div key={dId} className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
                      D{idx + 1} · Área {d.areaNumber} · {d.title}
                    </span>
                    <button
                      type="button"
                      disabled={Boolean(aiEvalLoading[dId])}
                      onClick={() => requestAiDevEvaluation(dId)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
                    >
                      {aiEvalLoading[dId] ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      Avaliar com IA (estimativa pedagógica)
                    </button>
                  </div>

                  {aiEvalError[dId] && (
                    <div className="mt-2 rounded border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                      {aiEvalError[dId]}
                    </div>
                  )}

                  {activeAttempt.devResponses[dId] && (
                    <div className="mt-2 rounded bg-slate-50 p-3 text-xs whitespace-pre-wrap text-slate-700 dark:bg-slate-950 dark:text-slate-300">
                      {activeAttempt.devResponses[dId]}
                    </div>
                  )}

                  <div className="mt-3 space-y-1.5">
                    {d.rubricItems.map((item, rIdx) => (
                      <label key={rIdx} className="flex cursor-pointer items-start gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={Boolean(checks[rIdx])}
                          onChange={() => updateReviewRubric(dId, rIdx)}
                          className="mt-0.5 rounded border-slate-300 text-blue-600"
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>

                  {fb && (
                    <div className="mt-3 space-y-1.5 rounded-lg border border-blue-200 bg-blue-50/50 p-3 text-xs dark:border-blue-900 dark:bg-blue-950/20">
                      <div className="font-semibold text-blue-900 dark:text-blue-200">
                        Estimativa pedagógica IA: {fb.estimatedScore.toFixed(2)} / {fb.maxScore.toFixed(2)} valores
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">{fb.disclaimer}</p>
                      {fb.metCriteria.length > 0 && (
                        <div>
                          <strong>Critérios cumpridos:</strong> {fb.metCriteria.join('; ')}
                        </div>
                      )}
                      {fb.missingPoints.length > 0 && (
                        <div>
                          <strong>Pontos em falta:</strong> {fb.missingPoints.join('; ')}
                        </div>
                      )}
                      <div>
                        <strong>Clareza e estrutura:</strong> {fb.clarityNotes}
                      </div>
                      <div>
                        <strong>Observações linguísticas:</strong> {fb.spellingNote}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Detailed MCQ review */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Correção Detalhada — {activeAttempt.mcqIds.length} Questões de Escolha Múltipla
        </h3>
        <div className="mt-3 space-y-3">
          {activeAttempt.mcqIds.map((qId, i) => {
            const q = mcqMap.get(qId);
            if (!q) return null;
            const picked = activeAttempt.mcqAnswers[qId];
            const isBlank = picked === undefined || picked === null;
            const isRight = !isBlank && picked === q.correctIndex;
            return (
              <div key={qId} className="rounded-lg border border-slate-200 p-3.5 text-xs dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-semibold">
                    {i + 1}. Área {q.areaNumber} · {q.topic}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isRight
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : isBlank
                        ? 'text-slate-500'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {isRight && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {!isRight && !isBlank && <XCircle className="h-3.5 w-3.5" />}
                    {isRight
                      ? `Certa (+${config.correctPoints.toFixed(2)})`
                      : isBlank
                      ? `Em branco (${config.blankPoints.toFixed(2)})`
                      : `Errada (−${config.wrongPenalty.toFixed(2)})`}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-slate-100">{q.question}</p>
                <p className="mt-1 text-emerald-800 dark:text-emerald-300">
                  <strong>Correta:</strong> {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                </p>
                {!isBlank && !isRight && (
                  <p className="mt-0.5 text-rose-700 dark:text-rose-300">
                    <strong>Selecionada:</strong> {String.fromCharCode(65 + picked)}. {q.options[picked]}
                  </p>
                )}
                <p className="mt-1 text-slate-600 dark:text-slate-400">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
