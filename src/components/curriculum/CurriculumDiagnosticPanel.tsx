import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Info,
  XCircle,
} from 'lucide-react';
import { CURRICULUM_AREAS, DIAGNOSTIC_ITEMS } from '../../data/curriculum';
import {
  AreaDiagnosticRecord,
  CurriculumProgressState,
} from '../../types/curriculum';

interface CurriculumDiagnosticPanelProps {
  progress: CurriculumProgressState;
  onSaveDiagnostic: (records: Record<number, AreaDiagnosticRecord>) => void;
  onMarkPriorityAreasForReview: (areaNumbers: number[]) => void;
  onOpenAreaInExplorer: (areaNumber: number) => void;
}

const CONFIDENCE_OPTIONS: { value: 1 | 2 | 3 | 4; label: string; hint: string }[] = [
  { value: 1, label: '1 · Iniciante', hint: 'Pouco ou nenhum contacto prévio' },
  { value: 2, label: '2 · Básico', hint: 'Reconheço conceitos essenciais' },
  { value: 3, label: '3 · Intermédio', hint: 'Aplico na prática com apoio' },
  { value: 4, label: '4 · Sólido', hint: 'Domínio técnico confortável' },
];

export function CurriculumDiagnosticPanel({
  progress,
  onSaveDiagnostic,
  onMarkPriorityAreasForReview,
  onOpenAreaInExplorer,
}: CurriculumDiagnosticPanelProps) {
  const [draft, setDraft] = useState<Record<number, AreaDiagnosticRecord>>(() => {
    const initial: Record<number, AreaDiagnosticRecord> = {};
    for (const area of CURRICULUM_AREAS) {
      initial[area.areaNumber] = progress.diagnostic[area.areaNumber] ?? {
        confidence: 2,
        selectedOption: null,
        isCorrect: null,
      };
    }
    return initial;
  });
  const [appliedReviewNotice, setAppliedReviewNotice] = useState<number | null>(null);

  const isCompleted = Boolean(progress.diagnosticCompletedAt);
  const answeredCount = useMemo(
    () => CURRICULUM_AREAS.filter((a) => draft[a.areaNumber]?.selectedOption !== null).length,
    [draft]
  );

  const updateConfidence = (areaNumber: number, confidence: 1 | 2 | 3 | 4) => {
    setDraft((prev) => ({
      ...prev,
      [areaNumber]: { ...prev[areaNumber], confidence },
    }));
  };

  const updateOption = (areaNumber: number, selectedOption: number, correctIndex: number) => {
    setDraft((prev) => ({
      ...prev,
      [areaNumber]: {
        ...prev[areaNumber],
        selectedOption,
        isCorrect: selectedOption === correctIndex,
      },
    }));
  };

  const handleSubmit = () => {
    onSaveDiagnostic(draft);
    setAppliedReviewNotice(null);
  };

  const summary = useMemo(() => {
    const source = isCompleted ? progress.diagnostic : draft;
    const rows = CURRICULUM_AREAS.map((area) => {
      const rec = source[area.areaNumber];
      const priority =
        !rec || rec.isCorrect === false || rec.confidence <= 2 ? 'alta' : 'consolidar';
      return {
        area,
        rec,
        priority,
        score: (rec?.confidence ?? 0) + (rec?.isCorrect === true ? 2 : 0),
      };
    });
    const correctTotal = rows.filter((r) => r.rec?.isCorrect === true).length;
    const priorityAreas = rows
      .filter((r) => r.priority === 'alta')
      .sort((a, b) => a.score - b.score);
    return { rows, correctTotal, priorityAreas };
  }, [isCompleted, progress.diagnostic, draft]);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
        <p>
          Este diagnóstico inicial combina autoavaliação de confiança (1–4) com uma pergunta de
          verificação rápida por cada área oficial do Anexo II. Serve apenas como{' '}
          <strong className="font-semibold text-slate-900 dark:text-slate-100">
            linha de base pedagógica
          </strong>{' '}
          para orientar por onde começar o estudo — os resultados ficam guardados localmente neste
          navegador e não correspondem a uma avaliação oficial.
        </p>
      </div>

      {/* Results summary shown once diagnostic is saved */}
      {isCompleted && (
        <section className="rounded-xl border border-blue-200 bg-white p-5 dark:border-blue-900/70 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                Perfil de base registado
              </div>
              <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                {summary.correctTotal}/10 verificações rápidas corretas
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {summary.priorityAreas.length > 0
                  ? `${summary.priorityAreas.length} área(s) sinalizada(s) como prioritárias para início ou reforço (confiança ≤ 2 ou resposta incorreta).`
                  : 'Excelente base inicial em todas as 10 áreas. Pode avançar em revisão direcionada.'}
              </p>
            </div>

            {summary.priorityAreas.length > 0 && (
              <div className="flex flex-col items-start gap-2 lg:items-end">
                <button
                  type="button"
                  onClick={() => {
                    const nums = summary.priorityAreas.map((p) => p.area.areaNumber);
                    onMarkPriorityAreasForReview(nums);
                    setAppliedReviewNotice(nums.length);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
                >
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Marcar áreas prioritárias como Necessita de revisão
                </button>
                {appliedReviewNotice !== null && (
                  <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {appliedReviewNotice} área(s) marcada(s) como Necessita de revisão no percurso.
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Recommended starting areas */}
          {summary.priorityAreas.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Ordem sugerida de arranque (menor base primeiro)
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {summary.priorityAreas.map(({ area, rec }) => (
                  <button
                    key={area.code}
                    type="button"
                    onClick={() => onOpenAreaInExplorer(area.areaNumber)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:border-amber-400 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300"
                  >
                    <span className="font-mono">{area.code}</span>
                    <span>{area.shortTitle}</span>
                    <span className="font-normal opacity-80">
                      (nível {rec?.confidence ?? '-'}/4{rec?.isCorrect === false ? ' · erro' : ''})
                    </span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 10 Area Diagnostic Cards */}
      <div className="space-y-4">
        {CURRICULUM_AREAS.map((area) => {
          const item = DIAGNOSTIC_ITEMS.find((d) => d.areaNumber === area.areaNumber);
          const rec = draft[area.areaNumber];
          const savedRec = progress.diagnostic[area.areaNumber];
          const showResult = isCompleted && savedRec?.selectedOption !== null;

          return (
            <article
              key={area.code}
              className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                    {area.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {area.officialTitle}
                  </h3>
                </div>

                {showResult && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${
                      savedRec.isCorrect
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {savedRec.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Correta
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Rever tema
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* Confidence scale 1..4 */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Autoavaliação de confiança nesta área
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {CONFIDENCE_OPTIONS.map((opt) => {
                    const selected = rec?.confidence === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateConfidence(area.areaNumber, opt.value)}
                        className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                          selected
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                        }`}
                      >
                        <div className="text-xs font-semibold">{opt.label}</div>
                        <div className="mt-0.5 text-[11px] opacity-80">{opt.hint}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Objective quick check */}
              {item && (
                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Verificação rápida · {item.topicRef}
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.question}
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.options.map((optText, idx) => {
                      const isPicked = rec?.selectedOption === idx;
                      const isCorrectOpt = idx === item.correctIndex;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200';
                      if (showResult && isCorrectOpt) {
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (showResult && isPicked && !isCorrectOpt) {
                        cls =
                          'border-red-400 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200';
                      } else if (isPicked) {
                        cls =
                          'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => updateOption(area.areaNumber, idx, item.correctIndex)}
                          className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                        >
                          <span className="mr-1.5 font-mono font-bold">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {optText}
                        </button>
                      );
                    })}
                  </div>

                  {showResult && (
                    <p className="mt-2.5 rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                      <strong className="font-semibold text-slate-900 dark:text-slate-100">
                        Explicação técnica:
                      </strong>{' '}
                      {item.rationale}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Save Diagnostic Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="text-xs text-slate-600 tabular-nums dark:text-slate-400">
          {answeredCount}/10 verificações rápidas respondidas
        </div>
        <button
          type="button"
          onClick={handleSubmit}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          {isCompleted ? 'Atualizar diagnóstico e explicações' : 'Concluir diagnóstico e ver perfil'}
        </button>
      </div>
    </div>
  );
}
