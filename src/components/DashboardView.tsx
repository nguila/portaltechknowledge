import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BookMarked,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MODULES } from '../data';
import { CURRICULUM_AREAS } from '../data/curriculum';
import { LEARNING_STATUS_META } from '../types/curriculum';
import { ModuleTab } from '../types/knowledge';
import { PecTab } from '../types/pec';
import { StudyRecommendation } from '../types/platform';
import { HorizontalBarChart, RadialProgress } from './charts/ProgressCharts';
import { CurriculumTab } from './CurriculumView';

interface DashboardViewProps {
  onSelectModule: (moduleId: string) => void;
  onSelectThematicAreas?: () => void;
  onSelectCompetenciesOverview?: () => void;
  onSelectCompetency?: (competencyId: string) => void;
  onSelectStarMethodology?: () => void;
  onSelectDifferentiation?: () => void;
  onSelectEvaluationParameters?: () => void;
  onSelectAiCyber?: (tab?: ModuleTab) => void;
  onSelectAiCyberChapter?: (chapterId: string) => void;
  onSelectPec?: (tab?: PecTab) => void;
  onSelectCurriculum?: (tab?: CurriculumTab) => void;
  onSelectPlanner?: () => void;
  onSelectStatistics?: () => void;
}

function formatStudyTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins} min`;
  return mins > 0 ? `${hours} h ${mins} min` : `${hours} h`;
}

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('pt-PT', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function DashboardView({
  onSelectThematicAreas,
  onSelectCompetenciesOverview,
  onSelectEvaluationParameters,
  onSelectAiCyber,
  onSelectPec,
  onSelectCurriculum,
  onSelectPlanner,
  onSelectStatistics,
}: DashboardViewProps) {
  const { snapshot, planner, simHistory, adjustWeeklyGoalProgress, toggleStudySessionCompleted } =
    usePlatform();

  const {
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
  } = snapshot;

  const handleRecommendationClick = (rec: StudyRecommendation) => {
    if (rec.target.kind === 'curriculum') onSelectCurriculum?.(rec.target.tab);
    else if (rec.target.kind === 'pec') onSelectPec?.(rec.target.tab);
    else if (rec.target.kind === 'planner') onSelectPlanner?.();
    else if (rec.target.kind === 'competencies') onSelectCompetenciesOverview?.();
  };

  const areaBarData = areaSummaries.slice(0, 10).map(({ area, metrics }) => ({
    id: area.code,
    label: `${area.code} · ${area.shortTitle}`,
    value: metrics.completionPct,
    maxValue: 100,
    valueLabel: `${metrics.completionPct}%`,
    barClass:
      metrics.status === 'concluido'
        ? 'bg-emerald-600 dark:bg-emerald-500'
        : metrics.status === 'revisao'
        ? 'bg-amber-500'
        : 'bg-blue-600 dark:bg-blue-500',
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      {/* Institutional Hero */}
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-7 lg:flex-row lg:items-center dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
            <span>PJ SCIENCE</span>
            <span aria-hidden="true">·</span>
            <span>Especialista de Polícia Científica</span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Painel de Preparação
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Visão centralizada da sua preparação com base exclusivamente nos dados locais
            registados neste navegador — sem resultados fictícios nem ponderações não oficiais.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {onSelectCurriculum && (
              <button
                type="button"
                onClick={() => onSelectCurriculum('overview')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                Percurso de Aprendizagem
              </button>
            )}
            {onSelectPec && (
              <button
                type="button"
                onClick={() => onSelectPec('simulator')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-500 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
              >
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Simulador PEC (90 min)
              </button>
            )}
            {onSelectPlanner && (
              <button
                type="button"
                onClick={onSelectPlanner}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                Planeamento de Estudo
              </button>
            )}
          </div>
        </div>

        {/* Progresso global da preparação (Radial Gauge) */}
        <div className="flex shrink-0 items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <RadialProgress
            value={globalReadinessPct}
            label="Progresso global da preparação"
            sublabel="preparação"
            colorClass="stroke-blue-600 dark:stroke-blue-400"
          />
          <div className="space-y-2 text-xs">
            <div>
              <div className="text-slate-500 dark:text-slate-400">Conclusão do currículo</div>
              <div className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                {global.completionPct}%
              </div>
            </div>
            <div className="border-t border-slate-100 pt-2 dark:border-slate-800">
              <div className="text-slate-500 dark:text-slate-400">Tempo total de estudo</div>
              <div className="font-display text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                {formatStudyTime(totalStudyMinutes)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section aria-label="Indicadores principais" className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Conclusão curricular</span>
            <BookMarked className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {global.completionPct}%
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {global.completedSubtopics}/{global.totalSubtopics} subtemas · {global.completedModules}/{global.totalModules} módulos
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Tempo total de estudo</span>
            <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {formatStudyTime(totalStudyMinutes)}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {planner.sessions.filter((s) => s.completed).length} sessão(ões) concluída(s)
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Resultados das avaliações</span>
            <BarChart3 className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {averageSimScore !== null ? `${averageSimScore.toFixed(2)}/20` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {simHistory.length > 0
              ? `Média em ${simHistory.length} simulador(es) PEC`
              : `Diagnóstico: ${diagnosticCompletedCount}/10 áreas (${diagnosticCorrectCount} ✓)`}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>Módulos por concluir</span>
            <Layers className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {pendingModules.length}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {global.remainingHours} h estimadas restantes · {bankAnsweredCount}/60 questões banco
          </div>
        </div>
      </section>

      {/* Main 2-column Dashboard Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left 2 columns */}
        <div className="space-y-5 lg:col-span-2">
          {/* Progresso por Área (Chart) + Áreas temáticas em curso */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Progresso Curricular por Área (Anexo II)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeAreas.length > 0
                    ? `${activeAreas.length} área(s) atualmente em curso ou em revisão.`
                    : 'Nenhuma área iniciada ainda — aceda ao Percurso para registar progresso.'}
                </p>
              </div>
              {onSelectStatistics && (
                <button
                  type="button"
                  onClick={onSelectStatistics}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                >
                  Ver estatísticas
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="mt-4">
              <HorizontalBarChart data={areaBarData} />
            </div>
          </section>

          {/* Áreas em curso + Módulos por concluir */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Áreas temáticas em curso
              </h2>
              {activeAreas.length === 0 ? (
                <div className="mt-3 rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <p>Ainda não iniciou nenhuma área temática no currículo.</p>
                  {onSelectCurriculum && (
                    <button
                      type="button"
                      onClick={() => onSelectCurriculum('explorer')}
                      className="mt-2 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      Começar pela Área 1
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {activeAreas.slice(0, 5).map(({ area, metrics }) => {
                    const st = LEARNING_STATUS_META[metrics.status];
                    return (
                      <li
                        key={area.code}
                        className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {area.code} · {area.shortTitle}
                          </span>
                          <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${st.badgeClass}`}>
                            {st.shortLabel}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                            <div
                              className={`h-full ${metrics.status === 'revisao' ? 'bg-amber-500' : 'bg-blue-600'}`}
                              style={{ width: `${metrics.completionPct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                            {metrics.completionPct}%
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Módulos por concluir
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {pendingModules.length}/{global.totalModules}
                </span>
              </div>
              {pendingModules.length === 0 ? (
                <div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Todos os módulos curriculares foram concluídos.
                </div>
              ) : (
                <ul className="mt-3 space-y-2">
                  {pendingModules.slice(0, 5).map((mod) => (
                    <li key={mod.id}>
                      <button
                        type="button"
                        onClick={() => onSelectCurriculum?.('explorer')}
                        className="flex w-full items-start justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950/50"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] font-semibold text-blue-700 dark:text-blue-400">
                            {mod.code} · {mod.estimatedHours} h (est.)
                          </div>
                          <div className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                            {mod.title}
                          </div>
                        </div>
                        <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Próximas sessões de estudo + Objetivos semanais */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  <CalendarClock className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  Próximas sessões
                </h2>
                {onSelectPlanner && (
                  <button
                    type="button"
                    onClick={onSelectPlanner}
                    className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Gerir
                  </button>
                )}
              </div>
              {upcomingSessions.length === 0 ? (
                <div className="mt-3 rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Sem sessões agendadas. Utilize o Planeamento de Estudo para programar blocos.
                </div>
              ) : (
                <ul className="mt-3 space-y-2">
                  {upcomingSessions.slice(0, 4).map((s) => (
                    <li
                      key={s.id}
                      className="flex items-start justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">
                          {s.topic}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                          {s.date} às {s.startTime} · {s.durationMinutes} min
                          {s.areaNumber ? ` · A${s.areaNumber}` : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleStudySessionCompleted(s.id)}
                        className="shrink-0 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                      >
                        Concluir
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  Objetivos semanais
                </h2>
                {onSelectPlanner && (
                  <button
                    type="button"
                    onClick={onSelectPlanner}
                    className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Gerir
                  </button>
                )}
              </div>
              {planner.weeklyGoals.length === 0 ? (
                <div className="mt-3 rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Nenhum objetivo semanal definido. Crie metas reais no Planeamento de Estudo.
                </div>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {planner.weeklyGoals.slice(0, 4).map((g) => {
                    const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
                    return (
                      <li key={g.id} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                            {g.title}
                          </span>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-300">
                              {g.currentValue}/{g.targetValue} {g.unit}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustWeeklyGoalProgress(g.id, 1)}
                              aria-label={`Incrementar ${g.title}`}
                              className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                            >
                              +1
                            </button>
                          </div>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className={`h-full transition-all ${pct >= 100 ? 'bg-emerald-600' : 'bg-blue-600'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        </div>

        {/* Right Column: Recommendations + Latest Results + Recent Activity */}
        <div className="space-y-5">
          {/* Recomendações de estudo */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Recomendações de estudo
            </h2>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Geradas a partir do seu estado atual de progresso e avaliações.
            </p>
            <ul className="mt-3 space-y-2.5">
              {recommendations.map((rec) => (
                <li
                  key={rec.id}
                  className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                        rec.priority === 'alta'
                          ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                          : rec.priority === 'media'
                          ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                          : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {rec.priority === 'alta'
                        ? 'Prioridade alta'
                        : rec.priority === 'media'
                        ? 'Próximo passo'
                        : 'Sugestão'}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-slate-900 dark:text-white">
                    {rec.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {rec.reason}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRecommendationClick(rec)}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    {rec.actionLabel}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Resultados das avaliações (detail card) */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Resumo de avaliações
            </h2>
            <div className="mt-3 space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                <span className="text-slate-600 dark:text-slate-400">Diagnóstico inicial</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {diagnosticCompletedCount > 0
                    ? `${diagnosticCorrectCount}/${diagnosticCompletedCount} corretas`
                    : 'Não realizado'}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                <span className="text-slate-600 dark:text-slate-400">Banco de questões</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {bankAnsweredCount}/60 respondidas
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                <span className="text-slate-600 dark:text-slate-400">Último Simulador PEC</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                  {latestAttempt ? `${latestAttempt.totalScore.toFixed(2)}/20` : 'Sem provas'}
                </span>
              </div>
            </div>
          </section>

          {/* Últimas atividades */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
              <Activity className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Últimas atividades
            </h2>
            {planner.activityLog.length === 0 ? (
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                As suas ações no currículo, diagnóstico e planeamento serão registadas aqui
                automaticamente.
              </p>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {planner.activityLog.slice(0, 6).map((act) => (
                  <li
                    key={act.id}
                    className="border-l-2 border-blue-200 pl-3 text-xs dark:border-blue-900"
                  >
                    <div className="font-semibold text-slate-800 dark:text-slate-100">
                      {act.title}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {act.detail}
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                      {formatDateTime(act.timestamp)}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      {/* Quick Access Strip to Existing Modules (Zero lost functionality) */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {onSelectThematicAreas && (
          <button
            type="button"
            onClick={onSelectThematicAreas}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-500/60 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              Áreas Temáticas
            </div>
            <div className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
              {CURRICULUM_AREAS.length} áreas oficiais + {MODULES.length} módulos técnicos
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Inclui o Módulo 26 (Áreas 1–10) e a biblioteca técnica completa.
            </p>
          </button>
        )}

        {onSelectCompetenciesOverview && (
          <button
            type="button"
            onClick={onSelectCompetenciesOverview}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-500/60 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Award className="h-4 w-4" aria-hidden="true" />
              Entrevista de Competências
            </div>
            <div className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
              4 competências · STAR · Parâmetros (a–f)
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Preparação comportamental estruturada com referenciais observáveis.
            </p>
          </button>
        )}

        {onSelectAiCyber && (
          <button
            type="button"
            onClick={() => onSelectAiCyber('chapters')}
            className="group rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-500/60 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
              <Compass className="h-4 w-4" aria-hidden="true" />
              Especialização Complementar
            </div>
            <div className="mt-2 font-display text-base font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
              AI &amp; Cibersegurança
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Capítulos, laboratórios locais e ferramentas especializadas já disponíveis.
            </p>
          </button>
        )}
      </section>

      {onSelectEvaluationParameters && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onSelectEvaluationParameters}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            Acesso direto aos Parâmetros de Avaliação (a–f)
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
