import { useState } from 'react';
import { CheckSquare, ChevronDown, ChevronUp, Eye, EyeOff, FileText } from 'lucide-react';
import { PEC_DEV_QUESTIONS } from '../../data/pec';

const DRAFT_STORAGE_KEY = 'pec-dev-drafts-v1';
const RUBRIC_STORAGE_KEY = 'pec-dev-rubrics-v1';

export function PecDevTab() {
  const [expandedId, setExpandedId] = useState<string>(PEC_DEV_QUESTIONS[0].id);
  const [showModel, setShowModel] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });
  const [rubrics, setRubrics] = useState<Record<string, boolean[]>>(() => {
    try {
      const raw = localStorage.getItem(RUBRIC_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const updateDraft = (id: string, value: string) => {
    const next = { ...drafts, [id]: value };
    setDrafts(next);
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const toggleRubricItem = (id: string, total: number, idx: number) => {
    const current = rubrics[id] ? [...rubrics[id]] : Array(total).fill(false);
    current[idx] = !current[idx];
    const next = { ...rubrics, [id]: current };
    setRubrics(next);
    try {
      localStorage.setItem(RUBRIC_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Questões de Desenvolvimento ({PEC_DEV_QUESTIONS.length} cenários práticos PJ)
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Treino estruturado de resposta escrita com gravação automática local, grelha de auto-avaliação por critérios e proposta de resposta modelo comentada.
        </p>
      </section>

      <div className="space-y-4">
        {PEC_DEV_QUESTIONS.map((dev, idx) => {
          const isExpanded = expandedId === dev.id;
          const checkedArr = rubrics[dev.id] ?? Array(dev.rubricItems.length).fill(false);
          const checkedCount = checkedArr.filter(Boolean).length;
          const modelVisible = Boolean(showModel[dev.id]);

          return (
            <article
              key={dev.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? '' : dev.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                      D{String(idx + 1).padStart(2, '0')} · Área {dev.areaNumber}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">·</span>
                    <span className="text-slate-500 dark:text-slate-400">{dev.category}</span>
                    <span className="text-slate-300 dark:text-slate-700">·</span>
                    <span className="text-slate-500 dark:text-slate-400">~{dev.estimatedMinutes} min</span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {dev.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-700 sm:inline-block tabular-nums dark:bg-slate-800 dark:text-slate-300">
                    Critérios: {checkedCount}/{dev.rubricItems.length}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="space-y-5 border-t border-slate-200 p-5 dark:border-slate-800">
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Cenário Técnico
                    </div>
                    <p className="mt-1">{dev.scenario}</p>
                    <div className="mt-3 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                      Questão
                    </div>
                    <p className="mt-1 font-medium text-slate-900 dark:text-slate-100">
                      {dev.prompt}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor={`draft-${dev.id}`}
                      className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      A tua resposta (guardada automaticamente neste dispositivo)
                    </label>
                    <textarea
                      id={`draft-${dev.id}`}
                      rows={6}
                      value={drafts[dev.id] ?? ''}
                      onChange={(e) => updateDraft(dev.id, e.target.value)}
                      placeholder="Estrutura a tua resposta por tópicos técnicos (enquadramento, procedimentos, normas, limitações e cadeia de custódia)..."
                      className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>

                  {/* Rubrica */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                        <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        Grelha de Auto-Avaliação
                      </h4>
                      <span className="font-mono text-xs text-blue-700 tabular-nums dark:text-blue-400">
                        {checkedCount}/{dev.rubricItems.length} cumpridos
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {dev.rubricItems.map((item, i) => (
                        <label
                          key={i}
                          className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/40 px-3 py-2 text-xs leading-relaxed text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-300"
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(checkedArr[i])}
                            onChange={() => toggleRubricItem(dev.id, dev.rubricItems.length, i)}
                            className="mt-0.5 rounded border-slate-300 text-blue-600"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Resposta Modelo */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowModel((prev) => ({ ...prev, [dev.id]: !modelVisible }))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {modelVisible ? (
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {modelVisible ? 'Ocultar resposta modelo' : 'Revelar resposta modelo e erros comuns'}
                    </button>

                    {modelVisible && (
                      <div className="mt-3 space-y-4 rounded-lg border border-blue-200 bg-blue-50/40 p-4 text-sm leading-relaxed text-slate-800 dark:border-blue-900/60 dark:bg-blue-950/20 dark:text-slate-200">
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wide text-blue-800 dark:text-blue-300">
                            Proposta de Resposta Técnica Estruturada
                          </div>
                          <div className="mt-2 space-y-2">
                            {dev.modelAnswer.map((line, i) => (
                              <p key={i}>{line}</p>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-blue-200/70 pt-3 dark:border-blue-900/50">
                          <div className="text-xs font-semibold uppercase tracking-wide text-rose-800 dark:text-rose-300">
                            Erros Comuns a Evitar
                          </div>
                          <ul className="mt-1.5 space-y-1 text-xs text-rose-900 dark:text-rose-200">
                            {dev.commonMistakes.map((err, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span>•</span>
                                <span>{err}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
