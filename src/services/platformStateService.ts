import {
  ALL_CURRICULUM_MODULES,
  CURRICULUM_AREAS,
  EMPTY_CURRICULUM_PROGRESS,
  getAreaMetrics,
  getGlobalCurriculumMetrics,
  getModuleEffectiveStatus,
} from '../data/curriculum';
import { CurriculumProgressState } from '../types/curriculum';
import { PecExamAttempt } from '../types/pec';
import { PlannerState, StudyRecommendation } from '../types/platform';
import { readStorageJson, STORAGE_KEYS } from './storageService';

export const EMPTY_PLANNER_STATE: PlannerState = {
  sessions: [],
  weeklyGoals: [],
  activityLog: [],
};

export function loadCurriculumProgress(): CurriculumProgressState {
  const res = readStorageJson<Partial<CurriculumProgressState>>(
    STORAGE_KEYS.curriculum,
    EMPTY_CURRICULUM_PROGRESS
  );
  return {
    subtopicStatus: res.value.subtopicStatus ?? {},
    moduleStatusOverride: res.value.moduleStatusOverride ?? {},
    diagnostic: res.value.diagnostic ?? {},
    diagnosticCompletedAt: res.value.diagnosticCompletedAt ?? null,
    lastVisitedModuleId: res.value.lastVisitedModuleId ?? null,
  };
}

export function loadPlannerState(): PlannerState {
  const res = readStorageJson<Partial<PlannerState>>(
    STORAGE_KEYS.planner,
    EMPTY_PLANNER_STATE
  );
  return {
    sessions: Array.isArray(res.value.sessions) ? res.value.sessions : [],
    weeklyGoals: Array.isArray(res.value.weeklyGoals) ? res.value.weeklyGoals : [],
    activityLog: Array.isArray(res.value.activityLog) ? res.value.activityLog : [],
  };
}

export function loadPecSimHistory(): PecExamAttempt[] {
  const res = readStorageJson<PecExamAttempt[]>(STORAGE_KEYS.pecSimHistory, []);
  return Array.isArray(res.value) ? res.value : [];
}

export function loadPecBankAnswersCount(): number {
  const res = readStorageJson<Record<string, number>>(STORAGE_KEYS.pecBank, {});
  if (!res.value || typeof res.value !== 'object') return 0;
  return Object.keys(res.value).length;
}

export function computeDashboardSnapshot(
  curriculum: CurriculumProgressState,
  planner: PlannerState,
  simHistory: PecExamAttempt[],
  bankAnsweredCount: number
) {
  const global = getGlobalCurriculumMetrics(curriculum);

  const areaSummaries = CURRICULUM_AREAS.map((area) => {
    const metrics = getAreaMetrics(curriculum, area);
    const areaMinutes = planner.sessions
      .filter((s) => s.completed && s.areaNumber === area.areaNumber)
      .reduce((acc, s) => acc + s.durationMinutes, 0);
    return {
      area,
      metrics,
      diagnostic: curriculum.diagnostic[area.areaNumber] ?? null,
      studyMinutes: areaMinutes,
    };
  });

  const activeAreas = areaSummaries.filter(
    (a) => a.metrics.status === 'em_progresso' || a.metrics.status === 'revisao'
  );

  const pendingModules = ALL_CURRICULUM_MODULES.filter(
    (mod) => getModuleEffectiveStatus(curriculum, mod) !== 'concluido'
  );

  const totalStudyMinutes = planner.sessions
    .filter((s) => s.completed)
    .reduce((acc, s) => acc + s.durationMinutes, 0);

  const upcomingSessions = planner.sessions
    .filter((s) => !s.completed)
    .sort((a, b) => `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));

  const diagnosticCompletedCount = Object.keys(curriculum.diagnostic).length;
  const diagnosticCorrectCount = Object.values(curriculum.diagnostic).filter(
    (r) => r.isCorrect === true
  ).length;

  const latestAttempt = simHistory.length > 0 ? simHistory[0] : null;
  const averageSimScore =
    simHistory.length > 0
      ? Number(
          (
            simHistory.reduce((acc, a) => acc + (a.totalScore ?? 0), 0) /
            simHistory.length
          ).toFixed(2)
        )
      : null;

  // Global readiness score combining real curriculum progress + diagnostic + simulator activity
  const simContribution = simHistory.length > 0 ? Math.min(20, simHistory.length * 10) : 0;
  const diagContribution = curriculum.diagnosticCompletedAt ? 10 : 0;
  const globalReadinessPct = Math.min(
    100,
    Math.round(global.completionPct * 0.7 + diagContribution + simContribution)
  );

  const recommendations = buildRecommendations({
    curriculum,
    planner,
    simHistory,
    areaSummaries,
    pendingModules,
    bankAnsweredCount,
  });

  return {
    global,
    globalReadinessPct,
    areaSummaries,
    activeAreas,
    pendingModules,
    totalStudyMinutes,
    upcomingSessions,
    diagnosticCompletedCount,
    diagnosticCorrectCount,
    latestAttempt,
    averageSimScore,
    bankAnsweredCount,
    recommendations,
  };
}

function buildRecommendations(ctx: {
  curriculum: CurriculumProgressState;
  planner: PlannerState;
  simHistory: PecExamAttempt[];
  areaSummaries: ReturnType<typeof CURRICULUM_AREAS.map<{
    area: (typeof CURRICULUM_AREAS)[number];
    metrics: ReturnType<typeof getAreaMetrics>;
    diagnostic: CurriculumProgressState['diagnostic'][number] | null;
    studyMinutes: number;
  }>>;
  pendingModules: typeof ALL_CURRICULUM_MODULES;
  bankAnsweredCount: number;
}): StudyRecommendation[] {
  const recs: StudyRecommendation[] = [];

  if (!ctx.curriculum.diagnosticCompletedAt) {
    recs.push({
      id: 'rec-diag',
      priority: 'alta',
      title: 'Realizar o diagnóstico inicial das 10 áreas',
      reason:
        'Ainda não existe uma linha de base registada. O diagnóstico identifica rapidamente as áreas prioritárias do Anexo II.',
      actionLabel: 'Abrir Diagnóstico',
      target: { kind: 'curriculum', tab: 'diagnostic' },
    });
  }

  const reviewAreas = ctx.areaSummaries.filter((a) => a.metrics.status === 'revisao');
  if (reviewAreas.length > 0) {
    recs.push({
      id: 'rec-review',
      priority: 'alta',
      title: `Reforçar ${reviewAreas.length} área(s) marcada(s) para revisão`,
      reason: `Áreas em revisão: ${reviewAreas.map((r) => r.area.code).join(', ')}.`,
      actionLabel: 'Rever no Percurso',
      target: { kind: 'curriculum', tab: 'explorer' },
    });
  }

  if (ctx.planner.sessions.length === 0) {
    recs.push({
      id: 'rec-plan',
      priority: 'media',
      title: 'Agendar primeira sessão de estudo',
      reason:
        'Ainda não existem sessões registadas no planeamento local. Definir blocos semanais ajuda a acompanhar o tempo efetivo.',
      actionLabel: 'Ir para Planeamento',
      target: { kind: 'planner' },
    });
  }

  if (ctx.pendingModules.length > 0 && recs.length < 4) {
    const nextMod = ctx.pendingModules[0];
    recs.push({
      id: `rec-next-${nextMod.id}`,
      priority: 'media',
      title: `Avançar para ${nextMod.code} — ${nextMod.title}`,
      reason: `Próximo módulo pendente na ordem pedagógica recomendada (estimativa: ${nextMod.estimatedHours} h).`,
      actionLabel: 'Abrir Módulo',
      target: { kind: 'curriculum', tab: 'explorer' },
    });
  }

  if (ctx.simHistory.length === 0 && recs.length < 4) {
    recs.push({
      id: 'rec-sim',
      priority: 'info',
      title: 'Experimentar o Simulador PEC (90 min)',
      reason:
        'Ainda não há provas simuladas concluídas. O simulador ajuda a calibrar tempo e gestão da penalização (−0,10).',
      actionLabel: 'Abrir Simulador',
      target: { kind: 'pec', tab: 'simulator' },
    });
  }

  if (ctx.bankAnsweredCount < 10 && recs.length < 4) {
    recs.push({
      id: 'rec-bank',
      priority: 'info',
      title: 'Praticar questões de escolha múltipla',
      reason: `${ctx.bankAnsweredCount} de 60 questões do banco respondidas até ao momento.`,
      actionLabel: 'Abrir Banco',
      target: { kind: 'pec', tab: 'bank' },
    });
  }

  return recs.slice(0, 4);
}
