import { useState } from 'react';
import { ArrowLeft, ArrowRight, BrainCircuit, ExternalLink } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { DOMAIN_FILTERS, MODULES } from '../data';
import { AI_CYBERSECURITY_MODULE } from '../data/aiCybersecurity';
import { LEARNING_STATUS_META } from '../types/curriculum';
import { ModuleDomain, ModuleTab } from '../types/knowledge';
import { ModuleIcon } from './ModuleIcon';

interface ThematicAreasViewProps {
  onBackToDashboard: () => void;
  onOpenCurriculumExplorer: () => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onSelectModule: (moduleId: string, tab?: ModuleTab) => void;
  onSelectAiCyber: (tab?: ModuleTab) => void;
}

export function ThematicAreasView({
  onBackToDashboard,
  onOpenCurriculumExplorer,
  onOpenModule26Chapter,
  onSelectModule,
  onSelectAiCyber,
}: ThematicAreasViewProps) {
  const { snapshot } = usePlatform();
  const [selectedDomain, setSelectedDomain] = useState<ModuleDomain>('all');

  const visibleModules =
    selectedDomain === 'all'
      ? MODULES
      : MODULES.filter((m) => m.domain === selectedDomain);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Dashboard
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-slate-100">Áreas Temáticas</span>
      </nav>

      <section className="mt-5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Módulo 3 · 10 Áreas Oficiais (Anexo II) + Biblioteca Técnica Complementar
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Áreas Temáticas
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Consulta integrada das 10 áreas temáticas oficiais do Anexo II com o estado real de
          progresso, seguida dos 26 módulos técnicos de aprofundamento e do módulo AI &amp;
          Cibersegurança já disponíveis na plataforma.
        </p>
      </section>

      {/* 10 Official Anexo II Areas Grid */}
      <section className="mt-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            10 Áreas Temáticas Oficiais · Anexo II
          </h2>
          <button
            type="button"
            onClick={onOpenCurriculumExplorer}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
          >
            Abrir Explorador Curricular
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {snapshot.areaSummaries.map(({ area, metrics }) => {
            const st = LEARNING_STATUS_META[metrics.status];
            return (
              <div
                key={area.code}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                      {area.code} · {metrics.totalModules} módulos · {metrics.totalSubtopics} subtemas
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${st.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${st.dotClass}`} aria-hidden="true" />
                      {st.shortLabel}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {area.officialTitle}
                  </h3>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full transition-all ${
                          metrics.status === 'concluido'
                            ? 'bg-emerald-600'
                            : metrics.status === 'revisao'
                            ? 'bg-amber-500'
                            : 'bg-blue-600'
                        }`}
                        style={{ width: `${metrics.completionPct}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                      {metrics.completionPct}%
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onOpenModule26Chapter(area.complementaryChapterId)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Capítulo Técnico (Mód. 26)
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCurriculumExplorer}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    Ver no Percurso
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Existing AI & Cybersecurity Module */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-blue-600">
              <BrainCircuit className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                Recurso Especializado Existente · {AI_CYBERSECURITY_MODULE.chapters.length} capítulos
              </div>
              <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {AI_CYBERSECURITY_MODULE.title}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                {AI_CYBERSECURITY_MODULE.description}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectAiCyber('chapters')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Abrir módulo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Existing 26 Technical Reference Modules */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Biblioteca Técnica de Referência ({MODULES.length} módulos)
          </h2>
          <div
            role="tablist"
            aria-label="Filtrar módulos por área técnica"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
          >
            {DOMAIN_FILTERS.map((filter) => {
              const active = selectedDomain === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDomain(filter.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-600/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    Módulo {mod.number} · {mod.domainLabel}
                  </span>
                  <ModuleIcon name={mod.iconName} className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-blue-600 dark:text-slate-400" />
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-300">
                  {mod.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {mod.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                <span className="text-slate-500 tabular-nums dark:text-slate-400">
                  {mod.chapters.length} capítulos
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400">
                  Consultar
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
