import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { EVALUATION_PARAMETERS } from '../data/competencies';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface EvaluationParametersViewProps {
  onBackToDashboard: () => void;
  onBackToOverview: () => void;
  onSelectStarMethodology: () => void;
  onSelectDifferentiation: () => void;
}

export function EvaluationParametersView({
  onBackToDashboard,
  onBackToOverview,
  onSelectStarMethodology,
  onSelectDifferentiation,
}: EvaluationParametersViewProps) {
  const { comparisonTable, parameters, practicalExercises, ethicalNotice } = EVALUATION_PARAMETERS;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <nav
          aria-label="Localização atual"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <button
            type="button"
            onClick={onBackToDashboard}
            className="hover:text-blue-700 dark:hover:text-blue-400"
          >
            Centro de Conhecimento
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onBackToOverview}
            className="hover:text-blue-700 dark:hover:text-blue-400"
          >
            Entrevista de Avaliação de Competências
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-slate-900 dark:text-slate-100">
            Parâmetros de Avaliação (a–f)
          </span>
        </nav>

        <button
          type="button"
          onClick={onBackToOverview}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Regressar às competências
        </button>
      </div>

      <article className="mt-8 space-y-10">
        {/* Cabeçalho */}
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
            Capítulo Especializado · Avaliação Psicológica &amp; Comportamental
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {EVALUATION_PARAMETERS.title}
          </h1>
          <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {EVALUATION_PARAMETERS.subtitle}
          </p>

          {/* Navegação rápida a)–f) */}
          <div className="mt-5 flex flex-wrap gap-2">
            {parameters.map((param) => (
              <button
                key={param.id}
                type="button"
                onClick={() => scrollToSection(param.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                  {param.letter})
                </span>
                <span className="max-w-[180px] truncate">{param.domainLabel.split('·')[0].trim()}</span>
              </button>
            ))}
          </div>
        </header>

        {/* Introdução + Diagrama + Nota Ética */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Visão Integrada dos Seis Parâmetros
          </h2>
          {EVALUATION_PARAMETERS.introduction.map((p, idx) => (
            <p
              key={idx}
              className="text-[15.5px] leading-7 text-slate-700 dark:text-slate-300"
            >
              {p}
            </p>
          ))}

          <div className="pt-2">
            <ArchitectureDiagram diagramId="evaluation-parameters-map" />
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <h3 className="font-display text-sm font-bold text-amber-950 dark:text-amber-200">
                  {ethicalNotice.title}
                </h3>
                {ethicalNotice.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/90"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Detalhe de cada parâmetro a)–f) */}
        <div className="space-y-10 border-t border-slate-100 pt-8 dark:border-slate-800/80">
          {parameters.map((param) => (
            <section
              key={param.id}
              id={param.id}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                    Parâmetro {param.letter}) · {param.domainLabel}
                  </div>
                  <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {param.title}
                  </h2>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-mono text-base font-bold text-white dark:bg-blue-600">
                  {param.letter})
                </span>
              </div>

              <p className="mt-4 rounded-lg border border-slate-100 bg-slate-50/80 p-3.5 text-sm font-medium leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                {param.summary}
              </p>

              {/* O que é avaliado + Métodos */}
              <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    O que está em avaliação
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {param.whatIsEvaluated.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                          aria-hidden="true"
                        />
                        <span>{item.replace(/\*\*/g, '')}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Métodos de avaliação comuns
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {param.assessmentMethods.map((method, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{method.replace(/\*/g, '')}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Traços e Dimensões */}
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Atributos e Indicadores Observáveis ({param.traits.length})
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {param.traits.map((trait, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200/90 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                    >
                      <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {trait.name}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {trait.definition}
                      </p>
                      <p className="mt-2 border-t border-slate-200/70 pt-2 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-400">
                        <strong className="font-semibold text-blue-800 dark:text-blue-400">
                          Evidência:{' '}
                        </strong>
                        {trait.observableIndicator}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nota de cautela específica (ex.: alínea d) */}
              {param.cautionNote && (
                <div className="mt-5 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-blue-950 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-100">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{param.cautionNote}</span>
                </div>
              )}

              {/* Preparação */}
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Como preparar-se de forma autêntica
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {param.preparationStrategies.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        {/* Quadro-Síntese */}
        <section className="space-y-4 border-t border-slate-100 pt-8 dark:border-slate-800/80">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {comparisonTable.title}
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80">
                  {comparisonTable.headers.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 font-display text-xs font-bold text-slate-800 dark:text-slate-200"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {comparisonTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top text-xs leading-relaxed ${
                          cIdx === 0
                            ? 'font-mono font-bold text-blue-700 dark:text-blue-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Exercícios Práticos */}
        <section className="space-y-4 border-t border-slate-100 pt-8 dark:border-slate-800/80">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Exercícios Práticos Comentados
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {practicalExercises.map((ex, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                  Alínea {ex.parameterLetter})
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  {ex.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {ex.scenario}
                </p>
                <p className="mt-2.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {ex.question}
                </p>
                <ol className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {ex.structuredApproach.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                        {sIdx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Boas Práticas, Erros a Evitar & Síntese */}
        <section className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-8 md:grid-cols-2 dark:border-slate-800/80">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/25">
            <h2 className="font-display text-base font-bold text-emerald-950 dark:text-emerald-200">
              Boas Práticas na Avaliação
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-emerald-950/90 dark:text-emerald-100/90">
              {EVALUATION_PARAMETERS.bestPractices.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900/60 dark:bg-rose-950/25">
            <h2 className="font-display text-base font-bold text-rose-950 dark:text-rose-200">
              Erros Frequentes a Evitar
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-rose-950/90 dark:text-rose-100/90">
              {EVALUATION_PARAMETERS.pitfallsToAvoid.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono font-bold">!</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Síntese & Ligações */}
        <section className="rounded-xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Síntese Final
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {EVALUATION_PARAMETERS.synthesisPoints.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1 font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                  →
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onSelectStarMethodology}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Metodologia STAR
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onSelectDifferentiation}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Diferenciação entre Competências
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      </article>
    </div>
  );
}
