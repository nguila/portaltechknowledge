import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ClipboardCheck,
  Compass,
  ListTree,
  Stethoscope,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  CURRICULUM_AREAS,
  EMPTY_CURRICULUM_PROGRESS,
  getGlobalCurriculumMetrics,
} from '../data/curriculum';
import {
  AreaDiagnosticRecord,
  CurriculumProgressState,
  LearningStatus,
} from '../types/curriculum';
import { PecTab } from '../types/pec';
import { CurriculumDiagnosticPanel } from './curriculum/CurriculumDiagnosticPanel';
import { CurriculumExplorerTab } from './curriculum/CurriculumExplorerTab';
import { CurriculumOverviewTab } from './curriculum/CurriculumOverviewTab';

export type CurriculumTab = 'overview' | 'explorer' | 'diagnostic';

const STORAGE_KEY = 'pj-science-curriculum-progress-v1';

interface CurriculumViewProps {
  initialTab?: CurriculumTab;
  onTabChange: (tab: CurriculumTab) => void;
  onBackToDashboard: () => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onOpenPec?: (tab: PecTab) => void;
}

const TABS: { id: CurriculumTab; label: string; icon: typeof Compass }[] = [
  { id: 'overview', label: 'Percurso & Progresso', icon: Compass },
  { id: 'explorer', label: 'Explorador Curricular', icon: ListTree },
  { id: 'diagnostic', label: 'Diagnóstico Inicial', icon: Stethoscope },
];

function loadProgress(): CurriculumProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CURRICULUM_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<CurriculumProgressState>;
    return {
      subtopicStatus: parsed.subtopicStatus ?? {},
      moduleStatusOverride: parsed.moduleStatusOverride ?? {},
      diagnostic: parsed.diagnostic ?? {},
      diagnosticCompletedAt: parsed.diagnosticCompletedAt ?? null,
      lastVisitedModuleId: parsed.lastVisitedModuleId ?? null,
    };
  } catch {
    return EMPTY_CURRICULUM_PROGRESS;
  }
}

export function CurriculumView({
  initialTab = 'overview',
  onTabChange,
  onBackToDashboard,
  onOpenModule26Chapter,
  onOpenPec,
}: CurriculumViewProps) {
  const { recordActivity } = usePlatform();
  const [activeTab, setActiveTab] = useState<CurriculumTab>(initialTab);
  const [progress, setProgress] = useState<CurriculumProgressState>(loadProgress);
  const [explorerAreaFilter, setExplorerAreaFilter] = useState<number | 'all'>('all');
  const [explorerExpandedModuleId, setExplorerExpandedModuleId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      window.dispatchEvent(
        new CustomEvent('pj-science-storage-updated', { detail: { key: STORAGE_KEY } })
      );
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const global = getGlobalCurriculumMetrics(progress);

  const handleSelectTab = (tab: CurriculumTab) => {
    setActiveTab(tab);
    onTabChange(tab);
  };

  const handleOpenAreaInExplorer = (areaNumber: number) => {
    setExplorerAreaFilter(areaNumber);
    setExplorerExpandedModuleId(null);
    handleSelectTab('explorer');
  };

  const handleOpenModuleInExplorer = (areaNumber: number, moduleId: string) => {
    setExplorerAreaFilter(areaNumber);
    setExplorerExpandedModuleId(moduleId);
    handleSelectTab('explorer');
  };

  const handleSetSubtopicStatus = (
    subtopicId: string,
    status: LearningStatus,
    moduleId: string
  ) => {
    setProgress((prev) => ({
      ...prev,
      subtopicStatus: { ...prev.subtopicStatus, [subtopicId]: status },
      lastVisitedModuleId: moduleId,
    }));
  };

  const handleSetModuleOverride = (moduleId: string, status: LearningStatus | null) => {
    setProgress((prev) => {
      const nextOverrides = { ...prev.moduleStatusOverride };
      if (status === null) delete nextOverrides[moduleId];
      else nextOverrides[moduleId] = status;
      return {
        ...prev,
        moduleStatusOverride: nextOverrides,
        lastVisitedModuleId: moduleId,
      };
    });
  };

  const handleBulkSetModuleSubtopics = (
    moduleId: string,
    subtopicIds: string[],
    status: LearningStatus
  ) => {
    setProgress((prev) => {
      const nextSubs = { ...prev.subtopicStatus };
      for (const id of subtopicIds) nextSubs[id] = status;
      const nextOverrides = { ...prev.moduleStatusOverride };
      nextOverrides[moduleId] = status;
      return {
        ...prev,
        subtopicStatus: nextSubs,
        moduleStatusOverride: nextOverrides,
        lastVisitedModuleId: moduleId,
      };
    });
  };

  const handleSaveDiagnostic = (records: Record<number, AreaDiagnosticRecord>) => {
    setProgress((prev) => ({
      ...prev,
      diagnostic: records,
      diagnosticCompletedAt: new Date().toISOString(),
    }));
    const correct = Object.values(records).filter((r) => r.isCorrect === true).length;
    recordActivity('diagnostico', 'Diagnóstico inicial atualizado', `${correct}/10 verificações corretas`);
  };

  const handleMarkPriorityAreasForReview = (areaNumbers: number[]) => {
    setProgress((prev) => {
      const nextOverrides = { ...prev.moduleStatusOverride };
      for (const num of areaNumbers) {
        const area = CURRICULUM_AREAS.find((a) => a.areaNumber === num);
        if (!area) continue;
        for (const mod of area.modules) {
          nextOverrides[mod.id] = 'revisao';
        }
      }
      return {
        ...prev,
        moduleStatusOverride: nextOverrides,
      };
    });
    recordActivity(
      'curriculo',
      'Áreas prioritárias marcadas para revisão',
      `Áreas: ${areaNumbers.map((n) => `A${n}`).join(', ')}`
    );
  };

  const handleResetProgress = () => {
    setProgress(EMPTY_CURRICULUM_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(
        new CustomEvent('pj-science-storage-updated', { detail: { key: STORAGE_KEY } })
      );
    } catch {
      // ignore
    }
    recordActivity('sistema', 'Progresso curricular reposto', 'Estados locais reiniciados.');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Centro de Conhecimento
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-slate-100">
          Currículo &amp; Percurso de Aprendizagem · Anexo II
        </span>
      </nav>

      {/* Editorial Header */}
      <section className="mt-5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
              FASE B · Currículo Oficial Anexo II · 10 Áreas · {global.totalModules} Módulos ·{' '}
              {global.totalSubtopics} Subtemas
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Currículo e Percurso de Aprendizagem
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Estrutura curricular completa baseada nas 10 áreas temáticas oficiais do Anexo II
              (Especialista de Polícia Científica — PJ), com percurso sequencial, acesso direto,
              diagnóstico inicial, estados individuais de progresso e relações entre matérias.
            </p>
          </div>

          {onOpenPec && (
            <button
              type="button"
              onClick={() => onOpenPec('manual')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Ir para Preparação PEC (Fase A)
            </button>
          )}
        </div>

        {/* Compact global progress strip */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 tabular-nums dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-emerald-600 transition-all dark:bg-emerald-500"
                style={{ width: `${global.completionPct}%` }}
              />
            </div>
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {global.completionPct}% concluído
            </span>
          </div>
          <span aria-hidden="true">·</span>
          <span>
            {global.completedAreas}/{global.totalAreas} áreas
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {global.completedModules}/{global.totalModules} módulos
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {global.remainingHours} h restantes (estimativa pedagógica)
          </span>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Separadores do currículo e percurso de aprendizagem"
          className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-900"
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-7">
        {activeTab === 'overview' && (
          <CurriculumOverviewTab
            progress={progress}
            onOpenAreaInExplorer={handleOpenAreaInExplorer}
            onOpenModuleInExplorer={handleOpenModuleInExplorer}
            onOpenDiagnostic={() => handleSelectTab('diagnostic')}
            onOpenModule26Chapter={onOpenModule26Chapter}
            onResetProgress={handleResetProgress}
          />
        )}
        {activeTab === 'explorer' && (
          <CurriculumExplorerTab
            key={`${String(explorerAreaFilter)}-${explorerExpandedModuleId ?? 'none'}`}
            progress={progress}
            initialAreaFilter={explorerAreaFilter}
            initialExpandedModuleId={explorerExpandedModuleId}
            onSetSubtopicStatus={handleSetSubtopicStatus}
            onSetModuleOverride={handleSetModuleOverride}
            onBulkSetModuleSubtopics={handleBulkSetModuleSubtopics}
            onOpenModule26Chapter={onOpenModule26Chapter}
          />
        )}
        {activeTab === 'diagnostic' && (
          <CurriculumDiagnosticPanel
            progress={progress}
            onSaveDiagnostic={handleSaveDiagnostic}
            onMarkPriorityAreasForReview={handleMarkPriorityAreasForReview}
            onOpenAreaInExplorer={handleOpenAreaInExplorer}
          />
        )}
      </div>
    </div>
  );
}
