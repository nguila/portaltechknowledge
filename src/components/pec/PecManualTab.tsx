import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Languages,
  Target,
} from 'lucide-react';
import {
  PEC_AREA_1_MANUAL_SECTIONS,
  PEC_AREAS_META,
  PEC_PRIORITY_DISCLAIMER,
  PEC_STRATEGIC_NOTE,
  PEC_STUDY_LEVELS,
} from '../../data/pec';

interface PecManualTabProps {
  onOpenModule26Chapter: (chapterId: string) => void;
  onJumpToBank: (areaNumber: number) => void;
}

export function PecManualTab({ onOpenModule26Chapter, onJumpToBank }: PecManualTabProps) {
  const [selectedArea, setSelectedArea] = useState<number>(1);
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const activeArea = PEC_AREAS_META.find((a) => a.areaNumber === selectedArea) ?? PEC_AREAS_META[0];

  const toggleAnswer = (key: string) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      {/* Estratégia em 3 níveis + Disclaimer */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Estratégia de Preparação em Três Níveis
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Estruturação progressiva para cobertura integral das 10 áreas temáticas do Anexo II.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <Target className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            10 Áreas · 4 Componentes
          </span>
        </div>

        <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                <th className="px-4 py-3 w-28">Prioridade</th>
                <th className="px-4 py-3">Áreas</th>
                <th className="px-4 py-3">Objetivo</th>
                <th className="px-4 py-3">Justificação de Estudo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {PEC_STUDY_LEVELS.map((lvl) => (
                <tr key={lvl.id} className="align-top">
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
                        lvl.priority === 'Alta'
                          ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {lvl.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-slate-100">
                    {lvl.areasLabel}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    {lvl.objective}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {lvl.rationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{PEC_PRIORITY_DISCLAIMER}</span>
        </div>
      </section>

      {/* Nota estratégica */}
      <section className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6 dark:border-blue-900/60 dark:bg-blue-950/20">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          {PEC_STRATEGIC_NOTE.title}
        </h3>
        <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {PEC_STRATEGIC_NOTE.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      {/* Seletor das 10 áreas */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Manual de Estudo por Área Temática
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Manual integral da Área 1 + guias estruturados das Áreas 2–10 ligados ao Módulo 26
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PEC_AREAS_META.map((area) => {
            const active = area.areaNumber === selectedArea;
            return (
              <button
                key={area.areaNumber}
                type="button"
                onClick={() => setSelectedArea(area.areaNumber)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-blue-600 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                }`}
              >
                <span className="mr-1 font-mono tabular-nums opacity-75">{area.areaNumber}.</span>
                {area.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Cartão da área selecionada */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                  Prioridade {activeArea.priorityLabel} (estudo)
                </span>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <span className="text-slate-500 dark:text-slate-400">{activeArea.objective}</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {activeArea.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onJumpToBank(activeArea.areaNumber)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Treinar Perguntas (Área {activeArea.areaNumber})
              </button>
              <button
                type="button"
                onClick={() => onOpenModule26Chapter(activeArea.chapterId)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Ler Capítulo Completo (Mód. 26)
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Tópicos cobertos */}
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Subtópicos Programáticos (Anexo II)
            </h4>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeArea.keyTopics.map((topic, i) => (
                <li
                  key={i}
                  className="rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          {/* Secções aprofundadas exclusivas do Manual Completo da Área 1 */}
          {activeArea.areaNumber === 1 && (
            <div className="mt-8 space-y-6">
              <div className="border-b border-slate-200 pb-2 dark:border-slate-800">
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Manual Completo · Área 1 (Edição Aprofundada de Exame)
                </span>
                <h4 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                  Conceitos, Normas, Comparações e Armadilhas Frequentes
                </h4>
              </div>

              {PEC_AREA_1_MANUAL_SECTIONS.map((sec) => (
                <div
                  key={sec.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/40 p-5 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <h5 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {sec.title}
                  </h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {sec.summary}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {sec.keyConcepts.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {sec.protocolsAndStandards.map((std) => (
                      <span
                        key={std}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {std}
                      </span>
                    ))}
                  </div>

                  {sec.comparisonRows && (
                    <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                      <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                            <th className="px-3 py-2 font-semibold">Tema</th>
                            <th className="px-3 py-2 font-semibold">Conceito A</th>
                            <th className="px-3 py-2 font-semibold">Conceito B</th>
                            <th className="px-3 py-2 font-semibold">Armadilha de Exame</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {sec.comparisonRows.map((row, rIdx) => (
                            <tr key={rIdx} className="align-top">
                              <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                                {row.item}
                              </td>
                              <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                                {row.featureA}
                              </td>
                              <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                                {row.featureB}
                              </td>
                              <td className="px-3 py-2 text-amber-800 dark:text-amber-300">
                                {row.examTrap}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-slate-300">
                    <strong className="font-semibold text-blue-800 dark:text-blue-300">
                      Exemplo prático:{' '}
                    </strong>
                    {sec.practicalExample}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Glossário bilingue PT ↔ EN */}
          <div className="mt-8">
            <h4 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <Languages className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              Terminologia Técnica Bilingue (PT ↔ EN)
            </h4>
            <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <th className="px-3.5 py-2.5 font-semibold">Português</th>
                    <th className="px-3.5 py-2.5 font-semibold">Inglês</th>
                    <th className="px-3.5 py-2.5 font-semibold">Nota de Referência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeArea.bilingualTerms.map((term, idx) => (
                    <tr key={idx}>
                      <td className="px-3.5 py-2 font-medium text-slate-900 dark:text-slate-100">
                        {term.pt}
                      </td>
                      <td className="px-3.5 py-2 font-mono text-blue-700 dark:text-blue-400">
                        {term.en}
                      </td>
                      <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400">
                        {term.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Perguntas de revisão */}
          <div className="mt-8">
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Perguntas de Revisão (Auto-verificação)
            </h4>
            <div className="mt-3 space-y-2.5">
              {activeArea.reviewQuestions.map((rq, idx) => {
                const key = `${activeArea.areaNumber}-${idx}`;
                const isOpen = Boolean(openAnswers[key]);
                return (
                  <div
                    key={key}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAnswer(key)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-slate-900 dark:text-slate-100"
                    >
                      <span>{rq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                        {rq.expectedAnswer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
