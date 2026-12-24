import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Languages, XCircle } from 'lucide-react';
import { EnglishLevel, TECHNICAL_ENGLISH_UNITS } from '../data/englishAndNews';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';

interface TechnicalEnglishViewProps {
  onBackToDashboard: () => void;
}

interface EnglishProgressState {
  answers: Record<string, number>;
  completedUnits: string[];
  translationRevealed: string[];
}

const EMPTY_ENGLISH_STATE: EnglishProgressState = {
  answers: {},
  completedUnits: [],
  translationRevealed: [],
};

export function TechnicalEnglishView({ onBackToDashboard }: TechnicalEnglishViewProps) {
  const [levelFilter, setLevelFilter] = useState<EnglishLevel | 'all'>('all');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(TECHNICAL_ENGLISH_UNITS[0].id);
  const [translationDraft, setTranslationDraft] = useState<Record<string, string>>({});
  const [state, setState] = useState<EnglishProgressState>(() => {
    const res = readStorageJson<Partial<EnglishProgressState>>(STORAGE_KEYS.english, EMPTY_ENGLISH_STATE);
    return {
      answers: res.value.answers ?? {},
      completedUnits: Array.isArray(res.value.completedUnits) ? res.value.completedUnits : [],
      translationRevealed: Array.isArray(res.value.translationRevealed) ? res.value.translationRevealed : [],
    };
  });

  const persist = (next: EnglishProgressState) => {
    setState(next);
    writeStorageJson(STORAGE_KEYS.english, next);
  };

  const filteredUnits = useMemo(
    () =>
      levelFilter === 'all'
        ? TECHNICAL_ENGLISH_UNITS
        : TECHNICAL_ENGLISH_UNITS.filter((u) => u.level === levelFilter),
    [levelFilter]
  );

  const unit =
    filteredUnits.find((u) => u.id === selectedUnitId) ??
    filteredUnits[0] ??
    TECHNICAL_ENGLISH_UNITS[0];

  const isCompleted = state.completedUnits.includes(unit.id);
  const translationShown = state.translationRevealed.includes(unit.id);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar ao Dashboard
        </button>
        <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
          FASE G · Inglês Técnico Aplicado (11 domínios)
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Inglês Técnico Forense e de TIC
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Vocabulário bilingue, definições em inglês, leitura técnica, tradução e compreensão. Os níveis progressivos (Base, Intermédio, Avançado) são apenas pedagógicos — <strong>não equivalem a certificações oficiais</strong>.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(['all', 'Base', 'Intermédio', 'Avançado'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                levelFilter === lvl
                  ? 'bg-slate-900 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {lvl === 'all' ? 'Todos os níveis' : lvl}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-slate-500">
          Unidades concluídas: <strong>{state.completedUnits.length}</strong>/{TECHNICAL_ENGLISH_UNITS.length}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-xl border border-slate-200 bg-white p-3 h-fit space-y-1.5 dark:border-slate-800 dark:bg-slate-900">
          {filteredUnits.map((u) => {
            const done = state.completedUnits.includes(u.id);
            const active = u.id === unit.id;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedUnitId(u.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                  active
                    ? 'bg-blue-50 text-blue-900 font-semibold dark:bg-blue-950/50 dark:text-blue-200'
                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <div>
                  <div className="font-medium">{u.domain}</div>
                  <div className="text-[11px] text-slate-500">{u.level} · Área {u.areaNumber}</div>
                </div>
                {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
              </button>
            );
          })}
        </aside>

        <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                {unit.domain} · Área {unit.areaNumber} · Nível {unit.level}
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {unit.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                persist({
                  ...state,
                  completedUnits: isCompleted
                    ? state.completedUnits.filter((id) => id !== unit.id)
                    : [...state.completedUnits, unit.id],
                })
              }
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              {isCompleted ? 'Concluída ✓' : 'Marcar como concluída'}
            </button>
          </div>

          {/* Vocabulary */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Languages className="h-4 w-4 text-blue-600" />
              Vocabulário Técnico &amp; Definições (EN → PT)
            </h3>
            <div className="mt-2.5 divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {unit.vocabulary.map((v, i) => (
                <div key={i} className="p-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{v.en}</span>
                    <span className="text-slate-400">→</span>
                    <span className="font-semibold text-blue-700 dark:text-blue-400">{v.pt}</span>
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">{v.definitionEn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequent expressions */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Expressões técnicas frequentes
            </h3>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
              {unit.expressions.map((ex, i) => (
                <div key={i} className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                  <div className="font-mono font-semibold">{ex.en}</div>
                  <div className="text-slate-600 dark:text-slate-400">{ex.pt}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Reading */}
          <div>
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-blue-600" />
              Texto Técnico para Leitura
            </h3>
            <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
              {unit.technicalTextEn}
            </p>
          </div>

          {/* Comprehension Exercise */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Exercício de Compreensão
            </h3>
            {unit.comprehension.map((q) => {
              const picked = state.answers[q.id];
              const answered = picked !== undefined;
              const correct = picked === q.correctIndex;
              return (
                <div key={q.id} className="rounded-lg border border-slate-200 p-4 space-y-2.5 dark:border-slate-800">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{q.questionEn}</p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, idx) => {
                      const isSel = picked === idx;
                      const isRight = q.correctIndex === idx;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200';
                      if (answered) {
                        if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                        else if (isSel) cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => persist({ ...state, answers: { ...state.answers, [q.id]: idx } })}
                          className={`w-full rounded-lg border px-3 py-2 text-left text-xs ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`flex items-start gap-1.5 text-xs ${
                        correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {correct ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" /> : <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                      <span>{q.explanationPt}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Translation Exercise */}
          <div className="space-y-2 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Exercício de Tradução (EN → PT)
            </h3>
            <p className="text-xs font-mono text-slate-700 dark:text-slate-300">
              “{unit.translationChallenge.sourceEn}”
            </p>
            <textarea
              rows={2}
              value={translationDraft[unit.id] ?? ''}
              onChange={(e) => setTranslationDraft((m) => ({ ...m, [unit.id]: e.target.value }))}
              placeholder="Escreve aqui a tua tradução técnica..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="button"
              onClick={() =>
                persist({
                  ...state,
                  translationRevealed: translationShown
                    ? state.translationRevealed.filter((id) => id !== unit.id)
                    : [...state.translationRevealed, unit.id],
                })
              }
              className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
            >
              {translationShown ? 'Ocultar tradução de referência' : 'Comparar com tradução de referência'}
            </button>
            {translationShown && (
              <p className="rounded bg-emerald-50/70 p-2.5 text-xs text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong>Referência:</strong> {unit.translationChallenge.referencePt}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
