import { useEffect, useMemo, useState } from 'react';
import {
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Link2,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_CURRICULUM_MODULES,
  CURRICULUM_AREAS,
  CURRICULUM_MODULE_MAP,
  getModuleCompletionPct,
  getModuleEffectiveStatus,
  getModuleSubtopics,
  getSubtopicStatus,
} from '../../data/curriculum';
import {
  CurriculumProgressState,
  DIFFICULTY_META,
  DifficultyLevel,
  LEARNING_STATUS_META,
  LearningStatus,
} from '../../types/curriculum';

interface CurriculumExplorerTabProps {
  progress: CurriculumProgressState;
  initialAreaFilter?: number | 'all';
  initialExpandedModuleId?: string | null;
  onSetSubtopicStatus: (subtopicId: string, status: LearningStatus, moduleId: string) => void;
  onSetModuleOverride: (moduleId: string, status: LearningStatus | null) => void;
  onBulkSetModuleSubtopics: (moduleId: string, subtopicIds: string[], status: LearningStatus) => void;
  onOpenModule26Chapter: (chapterId: string) => void;
}

const STATUS_OPTIONS: LearningStatus[] = [
  'nao_iniciado',
  'em_progresso',
  'concluido',
  'revisao',
];

const DIFFICULTY_OPTIONS: DifficultyLevel[] = ['fundamental', 'intermedio', 'avancado'];

export function CurriculumExplorerTab({
  progress,
  initialAreaFilter = 'all',
  initialExpandedModuleId = null,
  onSetSubtopicStatus,
  onSetModuleOverride,
  onBulkSetModuleSubtopics,
  onOpenModule26Chapter,
}: CurriculumExplorerTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState<number | 'all'>(initialAreaFilter);
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyLevel | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<LearningStatus | 'all'>('all');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    if (initialExpandedModuleId) return { [initialExpandedModuleId]: true };
    if (initialAreaFilter !== 'all') {
      const firstMod = ALL_CURRICULUM_MODULES.find((m) => m.areaNumber === initialAreaFilter);
      return firstMod ? { [firstMod.id]: true } : {};
    }
    return { 'a1-m1': true };
  });

  useEffect(() => {
    if (initialExpandedModuleId) {
      const el = document.getElementById(`curriculum-mod-${initialExpandedModuleId}`);
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }, [initialExpandedModuleId]);

  const moduleOptions = useMemo(() => {
    return areaFilter === 'all'
      ? ALL_CURRICULUM_MODULES
      : ALL_CURRICULUM_MODULES.filter((m) => m.areaNumber === areaFilter);
  }, [areaFilter]);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_CURRICULUM_MODULES.filter((mod) => {
      if (areaFilter !== 'all' && mod.areaNumber !== areaFilter) return false;
      if (moduleFilter !== 'all' && mod.id !== moduleFilter) return false;
      if (difficultyFilter !== 'all' && mod.difficulty !== difficultyFilter) return false;

      const effectiveStatus = getModuleEffectiveStatus(progress, mod);
      if (statusFilter !== 'all' && effectiveStatus !== statusFilter) return false;

      if (!q) return true;
      const area = CURRICULUM_AREAS.find((a) => a.areaNumber === mod.areaNumber);
      const haystack = [
        area?.officialTitle ?? '',
        area?.shortTitle ?? '',
        mod.code,
        mod.title,
        mod.description,
        ...mod.objectives,
        ...mod.competencies,
        ...mod.topics.map((t) => t.title),
        ...mod.topics.flatMap((t) => t.subtopics.map((s) => s.title)),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, areaFilter, moduleFilter, difficultyFilter, statusFilter, progress]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    areaFilter !== 'all' ||
    moduleFilter !== 'all' ||
    difficultyFilter !== 'all' ||
    statusFilter !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setAreaFilter('all');
    setModuleFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
  };

  const toggleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const jumpToModule = (targetModuleId: string) => {
    const target = CURRICULUM_MODULE_MAP[targetModuleId];
    if (!target) return;
    setSearchQuery('');
    setAreaFilter('all');
    setModuleFilter('all');
    setDifficultyFilter('all');
    setStatusFilter('all');
    setExpandedModules((prev) => ({ ...prev, [targetModuleId]: true }));
    window.setTimeout(() => {
      const el = document.getElementById(`curriculum-mod-${targetModuleId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="space-y-5">
      {/* Search & Filter Bar */}
      <section
        aria-label="Pesquisar e filtrar currículo"
        className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative md:col-span-2 lg:col-span-2">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar área, módulo, tema ou subtema..."
              aria-label="Pesquisar no currículo"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            />
          </div>

          <select
            value={areaFilter === 'all' ? 'all' : String(areaFilter)}
            onChange={(e) => {
              const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
              setAreaFilter(val);
              setModuleFilter('all');
            }}
            aria-label="Filtrar por área temática"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">Todas as áreas (1–10)</option>
            {CURRICULUM_AREAS.map((a) => (
              <option key={a.code} value={String(a.areaNumber)}>
                {a.code} · {a.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as DifficultyLevel | 'all')}
            aria-label="Filtrar por dificuldade"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">Todas as dificuldades</option>
            {DIFFICULTY_OPTIONS.map((d) => (
              <option key={d} value={d}>
                {DIFFICULTY_META[d].label}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as LearningStatus | 'all')}
            aria-label="Filtrar por estado de aprendizagem"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="all">Todos os estados</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {LEARNING_STATUS_META[s].label}
              </option>
            ))}
          </select>
        </div>

        {/* Second row: Module filter + result count + reset filters */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              aria-label="Filtrar por módulo"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="all">Todos os módulos ({moduleOptions.length})</option>
              {moduleOptions.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code} — {m.title}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                Limpar filtros
              </button>
            )}
          </div>

          <div className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {filteredModules.length} de {ALL_CURRICULUM_MODULES.length} módulos apresentados
          </div>
        </div>
      </section>

      {/* Module list */}
      {filteredModules.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Nenhum módulo corresponde aos filtros selecionados.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            Mostrar todos os módulos
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredModules.map((mod) => {
            const area = CURRICULUM_AREAS.find((a) => a.areaNumber === mod.areaNumber);
            const isExpanded = Boolean(expandedModules[mod.id]);
            const effectiveStatus = getModuleEffectiveStatus(progress, mod);
            const statusMeta = LEARNING_STATUS_META[effectiveStatus];
            const diffMeta = DIFFICULTY_META[mod.difficulty];
            const pct = getModuleCompletionPct(progress, mod);
            const allSubs = getModuleSubtopics(mod);
            const doneCount = allSubs.filter(
              (s) => getSubtopicStatus(progress, s.id) === 'concluido'
            ).length;

            return (
              <article
                key={mod.id}
                id={`curriculum-mod-${mod.id}`}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Module Card Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(mod.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-4 p-4 text-left transition-colors hover:bg-slate-50/70 sm:p-5 dark:hover:bg-slate-800/40"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span className="mt-0.5 text-slate-400">
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                          {mod.code}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          Etapa {mod.orderInPath}/25 · {area?.shortTitle}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            mod.origin === 'oficial'
                              ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                              : 'bg-purple-50 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                          }`}
                        >
                          {mod.origin === 'oficial' ? 'Oficial · Anexo II' : 'Complementar'}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${diffMeta.badgeClass}`}
                        >
                          {diffMeta.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {mod.estimatedHours} h <span className="opacity-75">(est. pedagógica)</span>
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {mod.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusMeta.badgeClass}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                            aria-hidden="true"
                          />
                          {statusMeta.label}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className={`h-full transition-all ${
                                effectiveStatus === 'concluido'
                                  ? 'bg-emerald-600'
                                  : effectiveStatus === 'revisao'
                                  ? 'bg-amber-500'
                                  : 'bg-blue-600'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                            {doneCount}/{allSubs.length} ({pct}%)
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded Pedagogical Body — all 9 required fields */}
                {isExpanded && (
                  <div className="space-y-6 border-t border-slate-200 bg-slate-50/40 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/40">
                    {/* Quick controls bar: module status override + bulk complete + complementary link */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor={`status-override-${mod.id}`}
                          className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                        >
                          Estado do módulo:
                        </label>
                        <select
                          id={`status-override-${mod.id}`}
                          value={progress.moduleStatusOverride[mod.id] ?? effectiveStatus}
                          onChange={(e) =>
                            onSetModuleOverride(mod.id, e.target.value as LearningStatus)
                          }
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {LEARNING_STATUS_META[s].label}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() =>
                            onBulkSetModuleSubtopics(
                              mod.id,
                              allSubs.map((s) => s.id),
                              'concluido'
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950"
                        >
                          <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Marcar todos os subtemas como concluídos
                        </button>
                      </div>

                      {mod.complementaryChapterId && (
                        <button
                          type="button"
                          onClick={() => onOpenModule26Chapter(mod.complementaryChapterId!)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-950"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          Ver recurso complementar (Módulo 26)
                        </button>
                      )}
                    </div>

                    {/* 2x2 Pedagogical metadata grid */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Objetivos de aprendizagem
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {mod.objectives.map((obj, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Conhecimentos prévios necessários
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {mod.prerequisites.map((pre, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                              <span>{pre}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Competências a desenvolver
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {mod.competencies.map((comp, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" aria-hidden="true" />
                              <span>{comp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          Critérios de conclusão
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                          {mod.completionCriteria.map((crit, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                              <span>{crit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Related Modules (Cross-area dependencies / articulations) */}
                    {mod.relatedModules.length > 0 && (
                      <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Relações e articulações entre matérias
                        </h4>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {mod.relatedModules.map((rel, idx) => {
                            const target = CURRICULUM_MODULE_MAP[rel.targetModuleId];
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => jumpToModule(rel.targetModuleId)}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                                  rel.kind === 'pre-requisito'
                                    ? 'border-amber-200 bg-amber-50/70 text-amber-900 hover:border-amber-400 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                                }`}
                              >
                                <span className="font-mono font-semibold">
                                  {target?.code ?? rel.targetModuleId}
                                </span>
                                <span>· {rel.kind === 'pre-requisito' ? 'Pré-requisito:' : 'Articulação:'}</span>
                                <span className="opacity-90">{rel.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Complete Topics & Subtopics List with Individual Status Selector */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Lista completa de temas e subtemas ({allSubs.length})
                      </h4>

                      {mod.topics.map((topic) => (
                        <div
                          key={topic.id}
                          className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/50">
                            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {topic.title}
                            </span>
                            <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              {topic.origin === 'oficial' ? 'Oficial · Anexo II' : 'Complementar'}
                            </span>
                          </div>

                          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                            {topic.subtopics.map((sub) => {
                              const sStatus = getSubtopicStatus(progress, sub.id);
                              const sMeta = LEARNING_STATUS_META[sStatus];
                              const sDiff = DIFFICULTY_META[sub.difficulty];

                              return (
                                <li
                                  key={sub.id}
                                  className="flex flex-col justify-between gap-2 px-4 py-2.5 sm:flex-row sm:items-center"
                                >
                                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                                    <span
                                      className={`h-2 w-2 shrink-0 rounded-full ${sMeta.dotClass}`}
                                      aria-hidden="true"
                                    />
                                    <span className="text-sm text-slate-800 dark:text-slate-200">
                                      {sub.title}
                                    </span>
                                    <span
                                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${sDiff.badgeClass}`}
                                    >
                                      {sDiff.label}
                                    </span>
                                    {sub.origin === 'complementar' && (
                                      <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[10px] font-medium text-purple-800 dark:bg-purple-950/60 dark:text-purple-300">
                                        Complementar
                                      </span>
                                    )}
                                  </div>

                                  <select
                                    value={sStatus}
                                    onChange={(e) =>
                                      onSetSubtopicStatus(
                                        sub.id,
                                        e.target.value as LearningStatus,
                                        mod.id
                                      )
                                    }
                                    aria-label={`Estado de ${sub.title}`}
                                    className={`shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold focus:border-blue-600 focus:outline-none dark:border-slate-700 ${sMeta.badgeClass}`}
                                  >
                                    {STATUS_OPTIONS.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {LEARNING_STATUS_META[opt].label}
                                      </option>
                                    ))}
                                  </select>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
