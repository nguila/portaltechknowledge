import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import {
  CURRICULUM_AREAS,
  CURRICULUM_MODULE_MAP,
  getAreaMetrics,
  getGlobalCurriculumMetrics,
} from '../../data/curriculum';
import {
  CurriculumProgressState,
  LEARNING_STATUS_META,
} from '../../types/curriculum';

interface CurriculumOverviewTabProps {
  progress: CurriculumProgressState;
  onOpenAreaInExplorer: (areaNumber: number) => void;
  onOpenModuleInExplorer: (areaNumber: number, moduleId: string) => void;
  onOpenDiagnostic: () => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onResetProgress: () => void;
}

const CONFIDENCE_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Iniciante',
  2: 'Básico',
  3: 'Intermédio',
  4: 'Sólido',
};

export function CurriculumOverviewTab({
  progress,
  onOpenAreaInExplorer,
  onOpenModuleInExplorer,
  onOpenDiagnostic,
  onOpenModule26Chapter,
  onResetProgress,
}: CurriculumOverviewTabProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const global = getGlobalCurriculumMetrics(progress);
  const lastModule = progress.lastVisitedModuleId
    ? CURRICULUM_MODULE_MAP[progress.lastVisitedModuleId]
    : undefined;

  const pctDone = global.totalSubtopics
    ? (global.completedSubtopics / global.totalSubtopics) * 100
    : 0;
  const pctInProgress = global.totalSubtopics
    ? (global.inProgressSubtopics / global.totalSubtopics) * 100
    : 0;
  const pctReview = global.totalSubtopics
    ? (global.reviewSubtopics / global.totalSubtopics) * 100
    : 0;

  return (
    <div className="space-y-6">
      {/* Notice distinguishing official Anexo II content from pedagogical metadata */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            Rigor de fonte (Anexo II):
          </strong>{' '}
          As 10 áreas temáticas e respetivos tópicos oficiais seguem a estrutura do Anexo II do
          concurso de Especialista de Polícia Científica (PJ). Os níveis de dificuldade, objetivos
          de aprendizagem, pré-requisitos, critérios de conclusão, ordem sequencial e{' '}
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            tempos de estudo constituem estimativas pedagógicas
          </strong>{' '}
          — o aviso não define ponderações oficiais por área nem tempos mínimos de estudo. Os
          manuais técnicos completos serão expandidos numa fase posterior (existem ligações a
          recursos complementares no Módulo 26).
        </p>
      </div>

      {/* Global KPIs */}
      <section aria-label="Indicadores globais de progresso" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Progresso global
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {global.completionPct}%
            </span>
            <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {global.completedSubtopics}/{global.totalSubtopics} subtemas
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full bg-emerald-600 transition-all dark:bg-emerald-500"
              style={{ width: `${global.completionPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Áreas e módulos concluídos
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {global.completedAreas}/{global.totalAreas}
            </span>
            <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
              áreas · {global.completedModules}/{global.totalModules} módulos
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {global.inProgressSubtopics} em progresso · {global.reviewSubtopics} em revisão
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Carga estimada (pedagógica)
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {global.remainingHours} h
            </span>
            <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
              restantes de {global.totalHours} h
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            Estimativa pedagógica ajustada ao progresso
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
            Diagnóstico inicial
          </div>
          <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {progress.diagnosticCompletedAt
              ? `${Object.keys(progress.diagnostic).length}/10 áreas avaliadas`
              : 'Ainda não realizado'}
          </div>
          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            {progress.diagnosticCompletedAt ? 'Rever diagnóstico' : 'Iniciar diagnóstico'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Distribution bar across the 4 learning states */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Distribuição de subtemas por estado de aprendizagem
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
              Concluído: {global.completedSubtopics}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" aria-hidden="true" />
              Em progresso: {global.inProgressSubtopics}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" aria-hidden="true" />
              Revisão: {global.reviewSubtopics}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
              Não iniciado: {global.notStartedSubtopics}
            </span>
          </div>
        </div>
        <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-600 transition-all dark:bg-emerald-500"
            style={{ width: `${pctDone}%` }}
            title={`Concluído: ${global.completedSubtopics}`}
          />
          <div
            className="h-full bg-blue-600 transition-all dark:bg-blue-500"
            style={{ width: `${pctInProgress}%` }}
            title={`Em progresso: ${global.inProgressSubtopics}`}
          />
          <div
            className="h-full bg-amber-500 transition-all"
            style={{ width: `${pctReview}%` }}
            title={`Necessita de revisão: ${global.reviewSubtopics}`}
          />
        </div>

        {/* Resume & Reset row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {lastModule ? (
              <button
                type="button"
                onClick={() => onOpenModuleInExplorer(lastModule.areaNumber, lastModule.id)}
                className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline dark:text-blue-400"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Retomar último módulo visitado: {lastModule.code} — {lastModule.title}
              </button>
            ) : (
              <span>
                Percurso sequencial recomendado de 1 a 10, com acesso direto permitido a qualquer
                área ou módulo.
              </span>
            )}
          </div>

          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:border-red-300 hover:text-red-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-800 dark:hover:text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar progresso
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-medium text-red-700 dark:text-red-400">
                Repor todos os estados e diagnóstico?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-md bg-red-600 px-2.5 py-1 font-semibold text-white hover:bg-red-700"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-md border border-slate-200 px-2.5 py-1 font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Sequential Learning Path (Areas 1..10) */}
      <section aria-label="Percurso sequencial de aprendizagem das 10 áreas oficiais">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Percurso Recomendado · 10 Áreas Temáticas Oficiais (Anexo II)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Acesso direto disponível para qualquer área
          </span>
        </div>

        <ol className="space-y-3">
          {CURRICULUM_AREAS.map((area) => {
            const m = getAreaMetrics(progress, area);
            const statusMeta = LEARNING_STATUS_META[m.status];
            const diag = progress.diagnostic[area.areaNumber];

            return (
              <li
                key={area.code}
                className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-500/40 sm:p-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="flex min-w-0 flex-1 items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white tabular-nums dark:bg-blue-600">
                      {area.areaNumber}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                          {area.code} · Etapa {area.recommendedOrder}/10
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} aria-hidden="true" />
                          {statusMeta.label}
                        </span>
                        {diag && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                              diag.isCorrect === true
                                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : diag.isCorrect === false
                                ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {diag.isCorrect === true ? (
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            ) : diag.isCorrect === false ? (
                              <AlertCircle className="h-3 w-3" aria-hidden="true" />
                            ) : null}
                            Base: {CONFIDENCE_LABELS[diag.confidence]}
                            {diag.isCorrect === true
                              ? ' · Verificação ✓'
                              : diag.isCorrect === false
                              ? ' · Reforçar'
                              : ''}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                        {area.officialTitle}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums dark:text-slate-400">
                        <span>
                          {m.completedModules}/{m.totalModules} módulos concluídos
                        </span>
                        <span>
                          {m.completedSubtopics}/{m.totalSubtopics} subtemas
                        </span>
                        <span>
                          {m.remainingHours} h restantes de {m.totalHours} h{' '}
                          <span className="opacity-75">(estimativa pedagógica)</span>
                        </span>
                      </div>

                      {/* Area progress bar */}
                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className={`h-full transition-all ${
                              m.status === 'concluido'
                                ? 'bg-emerald-600 dark:bg-emerald-500'
                                : m.status === 'revisao'
                                ? 'bg-amber-500'
                                : 'bg-blue-600 dark:bg-blue-500'
                            }`}
                            style={{ width: `${m.completionPct}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                          {m.completionPct}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onOpenModule26Chapter(area.complementaryChapterId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                      title="Recurso complementar existente no Módulo 26"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Módulo 26
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenAreaInExplorer(area.areaNumber)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      Explorar módulos
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
