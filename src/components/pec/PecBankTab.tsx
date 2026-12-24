import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PEC_AREAS_META, PEC_MCQ_BANK, PEC_SCORING } from '../../data/pec';

const STORAGE_KEY = 'pec-bank-answers-v1';

interface PecBankTabProps {
  initialAreaFilter?: number | 'all';
}

export function PecBankTab({ initialAreaFilter = 'all' }: PecBankTabProps) {
  const [areaFilter, setAreaFilter] = useState<number | 'all'>(initialAreaFilter);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'Base' | 'Intermédia' | 'Avançada'>('all');
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const filteredQuestions = useMemo(() => {
    return PEC_MCQ_BANK.filter((q) => {
      if (areaFilter !== 'all' && q.areaNumber !== areaFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [areaFilter, difficultyFilter]);

  const handleAnswer = (qId: string, optionIdx: number) => {
    const next = { ...answers, [qId]: optionIdx };
    setAnswers(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(
        new CustomEvent('pj-science-storage-updated', { detail: { key: STORAGE_KEY } })
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleReset = () => {
    setAnswers({});
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(
        new CustomEvent('pj-science-storage-updated', { detail: { key: STORAGE_KEY } })
      );
    } catch {
      // ignore storage errors
    }
  };

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of filteredQuestions) {
      if (answers[q.id] === undefined) continue;
      if (answers[q.id] === q.correctIndex) correct += 1;
      else wrong += 1;
    }
    const rawScore = Math.max(0, correct * PEC_SCORING.mcqRightValue - wrong * PEC_SCORING.mcqWrongPenalty);
    return { answered: correct + wrong, correct, wrong, rawScore };
  }, [filteredQuestions, answers]);

  return (
    <div className="space-y-6">
      {/* Barra de filtros e métricas */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Banco de Perguntas de Escolha Múltipla ({PEC_MCQ_BANK.length} questões)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              4 opções, resposta única e explicação técnica. Prática com regra de penalização (−0,10 por errada / +0,30 por certa).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
            <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Respondidas: <strong>{stats.answered}</strong>/{filteredQuestions.length}
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1.5 font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
              Certas: <strong>{stats.correct}</strong>
            </span>
            <span className="rounded-lg bg-rose-50 px-2.5 py-1.5 font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
              Erradas: <strong>{stats.wrong}</strong>
            </span>
            <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 font-semibold text-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
              Pontuação: {stats.rawScore.toFixed(2)} pts
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Limpar
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            Área:
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">Todas as áreas (1–10)</option>
              {PEC_AREAS_META.map((a) => (
                <option key={a.areaNumber} value={a.areaNumber}>
                  {a.areaNumber}. {a.shortTitle}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            Dificuldade:
            <select
              value={difficultyFilter}
              onChange={(e) =>
                setDifficultyFilter(e.target.value as 'all' | 'Base' | 'Intermédia' | 'Avançada')
              }
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">Todas</option>
              <option value="Base">Base</option>
              <option value="Intermédia">Intermédia</option>
              <option value="Avançada">Avançada</option>
            </select>
          </label>
        </div>
      </section>

      {/* Lista de questões */}
      <div className="space-y-4">
        {filteredQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = answered && picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    Q{String(idx + 1).padStart(2, '0')} · Área {q.areaNumber}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">·</span>
                  <span className="text-slate-600 dark:text-slate-400">{q.topic}</span>
                </div>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {q.difficulty}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-white">
                {q.question}
              </h3>

              <div className="mt-3.5 grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const correctOpt = q.correctIndex === optIdx;
                  let style =
                    'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-blue-500';

                  if (answered) {
                    if (correctOpt) {
                      style =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
                    } else if (selected && !correctOpt) {
                      style =
                        'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-200';
                    } else {
                      style =
                        'border-slate-200 bg-white text-slate-500 opacity-75 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleAnswer(q.id, optIdx)}
                      className={`flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold uppercase opacity-75">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                      {answered && correctOpt && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      )}
                      {answered && selected && !correctOpt && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-4 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-200'
                      : 'border-rose-200 bg-rose-50/60 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/20 dark:text-rose-200'
                  }`}
                >
                  <div className="font-semibold">
                    {isCorrect ? 'Resposta correta (+0,30)' : 'Resposta incorreta (−0,10)'} ·{' '}
                    <span className="font-normal opacity-80">{q.reference}</span>
                  </div>
                  <p className="mt-1">{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
