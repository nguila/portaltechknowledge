import { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Bot,
  BrainCircuit,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Compass,
  FolderKanban,
  HelpCircle,
  Languages,
  Layers,
  LayoutDashboard,
  Newspaper,
  Radar,
  Settings2,
  ShieldAlert,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import { MODULES } from '../data';
import { AI_CYBERSECURITY_MODULE } from '../data/aiCybersecurity';
import { COMPETENCIES } from '../data/competencies';
import { PLATFORM_MODULES } from '../data/platformModules';
import { ModuleTab } from '../types/knowledge';
import { PecTab } from '../types/pec';
import { PlatformModuleCatalogItem, PlatformModuleId } from '../types/platform';
import { CurriculumTab } from './CurriculumView';
import { ModuleIcon } from './ModuleIcon';

export type CompetencyNavSection =
  | { kind: 'overview' }
  | { kind: 'competency'; competencyId: string }
  | { kind: 'star' }
  | { kind: 'diff' }
  | { kind: 'params' }
  | null;

interface SidebarProps {
  activePlatformModule: PlatformModuleId;
  activeModuleId: string | null;
  activeModuleTab?: ModuleTab;
  activeChapterId: string | null;
  activeCompetencySection?: CompetencyNavSection;
  activeAiCyber?: boolean;
  activePec?: boolean;
  activePecTab?: PecTab;
  activeCurriculum?: boolean;
  activeCurriculumTab?: CurriculumTab;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectPlatformModule: (id: PlatformModuleId) => void;
  onSelectDashboard: () => void;
  onSelectModule: (moduleId: string, tab?: ModuleTab) => void;
  onSelectChapter: (moduleId: string, chapterId: string, subtopicId?: string) => void;
  onSelectCompetenciesOverview: () => void;
  onSelectCompetency: (competencyId: string) => void;
  onSelectStarMethodology: () => void;
  onSelectDifferentiation: () => void;
  onSelectEvaluationParameters: () => void;
  onSelectAiCyber: (tab?: ModuleTab) => void;
  onSelectAiCyberChapter: (chapterId: string, subtopicId?: string) => void;
  onSelectPec: (tab?: PecTab) => void;
  onSelectCurriculum: (tab?: CurriculumTab) => void;
}

const PLATFORM_ICON_MAP: Record<PlatformModuleCatalogItem['iconKey'], typeof LayoutDashboard> = {
  LayoutDashboard,
  BookMarked,
  Layers,
  BookOpen,
  HelpCircle,
  ClipboardCheck,
  Award,
  Languages,
  Newspaper,
  Bot,
  BarChart3,
  CalendarClock,
  ShieldAlert,
  Radar,
  Terminal,
  Settings2,
};

export function Sidebar({
  activePlatformModule,
  activeModuleId,
  activeModuleTab,
  activeChapterId,
  activeCompetencySection = null,
  activeAiCyber = false,
  mobileOpen,
  onCloseMobile,
  onSelectPlatformModule,
  onSelectModule,
  onSelectChapter,
  onSelectCompetenciesOverview,
  onSelectCompetency,
  onSelectStarMethodology,
  onSelectDifferentiation,
  onSelectEvaluationParameters,
  onSelectAiCyber,
  onSelectAiCyberChapter,
}: SidebarProps) {
  const [libraryExpanded, setLibraryExpanded] = useState<boolean>(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [competenciesExpanded, setCompetenciesExpanded] = useState<boolean>(false);
  const [aiCyberExpanded, setAiCyberExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (activeModuleId) {
      setLibraryExpanded(true);
      setExpandedModules((prev) => ({ ...prev, [activeModuleId]: true }));
    }
  }, [activeModuleId]);

  useEffect(() => {
    if (activeChapterId) {
      setExpandedChapters((prev) => ({ ...prev, [activeChapterId]: true }));
    }
  }, [activeChapterId]);

  useEffect(() => {
    if (activeCompetencySection) {
      setCompetenciesExpanded(true);
    }
  }, [activeCompetencySection]);

  useEffect(() => {
    if (activeAiCyber) {
      setAiCyberExpanded(true);
    }
  }, [activeAiCyber]);

  const toggleModuleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const toggleChapterExpand = (chId: string) => {
    setExpandedChapters((prev) => ({ ...prev, [chId]: !prev[chId] }));
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 lg:hidden dark:border-slate-800">
        <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
          PJ SCIENCE · Menu
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          aria-label="Fechar menu"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Navegação principal PJ SCIENCE"
        className="flex-1 overflow-y-auto px-3 py-4"
      >
        {/* 13 Core PJ SCIENCE Navigation Modules */}
        <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Plataforma · {PLATFORM_MODULES.length} Módulos
        </div>

        <ul className="space-y-0.5">
          {PLATFORM_MODULES.map((item) => {
            const Icon = PLATFORM_ICON_MAP[item.iconKey];
            const isActive = activePlatformModule === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPlatformModule(item.id);
                    onCloseMobile();
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 opacity-85" aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{item.shortTitle}</span>
                  {item.status === 'em_preparacao' && (
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      Breve
                    </span>
                  )}
                </button>

                {/* Quick sub-links when Competency Interview is active */}
                {item.id === 'competency-interview' && competenciesExpanded && (
                  <ul className="mt-0.5 ml-6 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-800">
                    {COMPETENCIES.map((comp) => {
                      const cActive =
                        activeCompetencySection?.kind === 'competency' &&
                        activeCompetencySection.competencyId === comp.id;
                      return (
                        <li key={comp.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectCompetency(comp.id);
                              onCloseMobile();
                            }}
                            className={`flex w-full items-start gap-1.5 rounded-md px-2 py-1 text-left text-[11px] leading-snug transition-colors ${
                              cActive
                                ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-70">{comp.number}.</span>
                            <span className="truncate">{comp.shortTitle}</span>
                          </button>
                        </li>
                      );
                    })}
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectStarMethodology();
                          onCloseMobile();
                        }}
                        className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                          activeCompetencySection?.kind === 'star'
                            ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-blue-700 hover:bg-blue-50/70 dark:text-blue-400'
                        }`}
                      >
                        <Compass className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Metodologia STAR</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectDifferentiation();
                          onCloseMobile();
                        }}
                        className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                          activeCompetencySection?.kind === 'diff'
                            ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-blue-700 hover:bg-blue-50/70 dark:text-blue-400'
                        }`}
                      >
                        <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Diferenciação</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectEvaluationParameters();
                          onCloseMobile();
                        }}
                        className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                          activeCompetencySection?.kind === 'params'
                            ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'text-blue-700 hover:bg-blue-50/70 dark:text-blue-400'
                        }`}
                      >
                        <ClipboardList className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Parâmetros (a–f)</span>
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        {/* Existing Library (Collapsible — preserves all 26 modules + AI & Cibersegurança) */}
        <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setLibraryExpanded((prev) => !prev)}
            aria-expanded={libraryExpanded}
            className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
          >
            <span>Biblioteca Técnica ({MODULES.length} módulos)</span>
            {libraryExpanded ? (
              <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>

          {libraryExpanded && (
            <ul className="mt-2 space-y-1">
              {MODULES.map((mod) => {
                const isModuleActive = activeModuleId === mod.id;
                const isExpanded = Boolean(expandedModules[mod.id]);

                return (
                  <li key={mod.id}>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleModuleExpand(mod.id)}
                        className="flex h-7 w-5 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                        aria-label={isExpanded ? `Recolher ${mod.shortTitle}` : `Expandir ${mod.shortTitle}`}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectModule(mod.id);
                          onCloseMobile();
                        }}
                        className={`flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 text-left text-xs font-medium transition-colors ${
                          isModuleActive && !activeChapterId
                            ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                            : isModuleActive
                            ? 'text-blue-700 dark:text-blue-400'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <ModuleIcon name={mod.iconName} className="h-3.5 w-3.5 shrink-0 opacity-80" />
                        <span className="truncate">
                          <span className="mr-1 font-mono text-[10px] opacity-70 tabular-nums">
                            {mod.number}.
                          </span>
                          {mod.shortTitle}
                        </span>
                      </button>
                    </div>

                    {isExpanded && (
                      <ul className="mt-1 ml-5 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-800">
                        {mod.setupGuide && (
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectModule(mod.id, 'setup');
                                onCloseMobile();
                              }}
                              className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                                isModuleActive && activeModuleTab === 'setup'
                                  ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                                  : 'text-blue-700 hover:bg-blue-50/70 dark:text-blue-400'
                              }`}
                            >
                              <Terminal className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Instalar e Testar</span>
                            </button>
                          </li>
                        )}
                        {mod.projects && mod.projects.length > 0 && (
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectModule(mod.id, 'projects');
                                onCloseMobile();
                              }}
                              className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                                isModuleActive && activeModuleTab === 'projects'
                                  ? 'bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'text-emerald-700 hover:bg-emerald-50/70 dark:text-emerald-400'
                              }`}
                            >
                              <FolderKanban className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Projetos Práticos</span>
                            </button>
                          </li>
                        )}
                        {mod.toolsGuide && (
                          <li>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectModule(mod.id, 'tools');
                                onCloseMobile();
                              }}
                              className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-[11px] font-medium ${
                                isModuleActive && activeModuleTab === 'tools'
                                  ? 'bg-amber-50 font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                                  : 'text-amber-800 hover:bg-amber-50/70 dark:text-amber-400'
                              }`}
                            >
                              <Wrench className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span className="truncate">Ferramentas</span>
                            </button>
                          </li>
                        )}
                        {mod.chapters.map((ch) => {
                          const isChapterActive = activeChapterId === ch.id;
                          const isChapterExpanded = Boolean(expandedChapters[ch.id]);
                          const hasSubtopics = ch.technicalDetails.length > 0;
                          return (
                            <li key={ch.id}>
                              <div className="flex items-start gap-1">
                                {hasSubtopics && (
                                  <button
                                    type="button"
                                    onClick={() => toggleChapterExpand(ch.id)}
                                    className="mt-0.5 flex h-4 w-3.5 shrink-0 items-center justify-center rounded text-slate-400 hover:text-slate-700"
                                    aria-label={isChapterExpanded ? 'Recolher subcapítulos' : 'Expandir subcapítulos'}
                                  >
                                    {isChapterExpanded ? (
                                      <ChevronDown className="h-2.5 w-2.5" aria-hidden="true" />
                                    ) : (
                                      <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
                                    )}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectChapter(mod.id, ch.id);
                                    onCloseMobile();
                                  }}
                                  className={`flex-1 rounded px-1.5 py-0.5 text-left text-[11px] leading-snug ${
                                    isChapterActive
                                      ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/60'
                                  }`}
                                >
                                  <span className="mr-1 font-mono text-[10px] opacity-70 tabular-nums">
                                    {ch.number}.
                                  </span>
                                  {ch.title}
                                </button>
                              </div>
                              {hasSubtopics && isChapterExpanded && (
                                <ul className="mt-0.5 ml-4 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-800">
                                  {ch.technicalDetails.map((sub) => (
                                    <li key={sub.id}>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          onSelectChapter(mod.id, ch.id, sub.id);
                                          onCloseMobile();
                                        }}
                                        className="w-full rounded px-1 py-0.5 text-left text-[10px] text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                                      >
                                        {sub.title}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {/* AI & Cibersegurança shortcut */}
          <div className="mt-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setAiCyberExpanded((prev) => !prev)}
                className="flex h-7 w-5 shrink-0 items-center justify-center rounded text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label={aiCyberExpanded ? 'Recolher AI & Cibersegurança' : 'Expandir AI & Cibersegurança'}
              >
                {aiCyberExpanded ? (
                  <ChevronDown className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectAiCyber('chapters');
                  onCloseMobile();
                }}
                className={`flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 text-left text-xs font-medium ${
                  activeAiCyber
                    ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                }`}
              >
                <BrainCircuit className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
                <span className="truncate">AI &amp; Cibersegurança</span>
              </button>
            </div>
            {aiCyberExpanded && (
              <ul className="mt-1 ml-6 space-y-0.5 border-l border-slate-200 pl-2 dark:border-slate-800">
                {AI_CYBERSECURITY_MODULE.chapters.map((ch) => (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectAiCyberChapter(ch.id);
                        onCloseMobile();
                      }}
                      className={`w-full rounded px-1.5 py-0.5 text-left text-[11px] leading-snug ${
                        activeAiCyber && activeChapterId === ch.id
                          ? 'bg-blue-50 font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400'
                      }`}
                    >
                      <span className="mr-1 font-mono text-[10px] opacity-70">{ch.number}.</span>
                      {ch.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Footer note */}
      <div className="border-t border-slate-200 px-4 py-3 text-[10px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className="font-semibold text-slate-700 dark:text-slate-300">PJ SCIENCE</div>
        <div>Armazenamento local ativo</div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-950">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{navContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-80 max-w-[85vw] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
