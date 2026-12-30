import { useEffect, useRef, useState } from 'react';
import { AdminView } from './components/AdminView';
import { AiTutorView } from './components/AiTutorView';
import { ArtexMonitorView } from './components/ArtexMonitorView';
import { ChapterReaderView } from './components/ChapterReaderView';
import { CompetenciesDiffView } from './components/CompetenciesDiffView';
import { CompetenciesOverviewView } from './components/CompetenciesOverviewView';
import { CompetencyReaderView } from './components/CompetencyReaderView';
import { CurriculumTab, CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { EvaluationParametersView } from './components/EvaluationParametersView';
import { Header } from './components/Header';
import { InterviewSimulatorView } from './components/InterviewSimulatorView';
import { KaliToolsView } from './components/KaliToolsView';
import { ManualsView } from './components/ManualsView';
import { ModuleOverviewView } from './components/ModuleOverviewView';
import { PecPrepView } from './components/PecPrepView';
import { QuestionBankView } from './components/QuestionBankView';
import { ScientificNewsView } from './components/ScientificNewsView';
import { SearchView } from './components/SearchView';
import { CompetencyNavSection, Sidebar } from './components/Sidebar';
import { SiemLabView } from './components/SiemLabView';
import { StarMethodologyView } from './components/StarMethodologyView';
import { StatsView } from './components/StatsView';
import { StudyPlannerView } from './components/StudyPlannerView';
import { TechnicalEnglishView } from './components/TechnicalEnglishView';
import { ThematicAreasView } from './components/ThematicAreasView';
import { usePlatform } from './context/PlatformContext';
import { MODULE_MAP } from './data';
import { AI_CYBERSECURITY_MODULE } from './data/aiCybersecurity';
import { COMPETENCY_MAP } from './data/competencies';
import { ModuleTab, SearchResult } from './types/knowledge';
import { PecTab } from './types/pec';
import { PlatformModuleId } from './types/platform';

type ViewMode =
  | { type: 'dashboard' }
  | { type: 'thematic-areas' }
  | { type: 'module'; moduleId: string; tab?: ModuleTab }
  | { type: 'chapter'; moduleId: string; chapterId: string; subtopicId?: string }
  | { type: 'competencies-overview' }
  | { type: 'competency'; competencyId: string; sectionId?: string }
  | { type: 'competency-star' }
  | { type: 'competency-diff' }
  | { type: 'competency-params'; sectionId?: string }
  | { type: 'interview-simulator' }
  | { type: 'ai-cyber'; tab?: ModuleTab }
  | { type: 'ai-cyber-chapter'; chapterId: string; subtopicId?: string }
  | { type: 'pec'; tab: PecTab }
  | { type: 'manuals' }
  | { type: 'qbank' }
  | { type: 'curriculum'; tab: CurriculumTab }
  | { type: 'technical-english' }
  | { type: 'scientific-news' }
  | { type: 'ai-tutor' }
  | { type: 'statistics' }
  | { type: 'planner' }
  | { type: 'siem-lab' }
  | { type: 'artex-monitor' }
  | { type: 'kali-linux' }
  | { type: 'admin' }
  | { type: 'search'; query: string };

function parseHash(): ViewMode {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (!hash) return { type: 'dashboard' };
  const [modId, subId] = hash.split('/');

  if (modId === 'areas-tematicas') return { type: 'thematic-areas' };
  if (modId === 'manuais') return { type: 'manuals' };
  if (modId === 'banco-perguntas') return { type: 'qbank' };
  if (modId === 'ingles-tecnico') return { type: 'technical-english' };
  if (modId === 'atualidade') return { type: 'scientific-news' };
  if (modId === 'tutor-ia') return { type: 'ai-tutor' };
  if (modId === 'estatisticas') return { type: 'statistics' };
  if (modId === 'planeamento') return { type: 'planner' };
  if (modId === 'lab-siem') return { type: 'siem-lab' };
  if (modId === 'artex-live') return { type: 'artex-monitor' };
  if (modId === 'kali-linux') return { type: 'kali-linux' };
  if (modId === 'administracao') return { type: 'admin' };

  if (modId === 'competencias') {
    if (!subId) return { type: 'competencies-overview' };
    if (subId === 'simulador') return { type: 'interview-simulator' };
    if (subId === 'metodologia-star') return { type: 'competency-star' };
    if (subId === 'diferenciacao') return { type: 'competency-diff' };
    if (subId === 'parametros-avaliacao') return { type: 'competency-params' };
    if (COMPETENCY_MAP[subId]) {
      return { type: 'competency', competencyId: subId };
    }
    return { type: 'competencies-overview' };
  }

  if (modId === 'ai-ciberseguranca') {
    if (subId === 'setup') return { type: 'ai-cyber', tab: 'setup' };
    if (subId === 'projects') return { type: 'ai-cyber', tab: 'projects' };
    if (subId === 'tools') return { type: 'ai-cyber', tab: 'tools' };
    if (subId && AI_CYBERSECURITY_MODULE.chapters.some((c) => c.id === subId)) {
      return { type: 'ai-cyber-chapter', chapterId: subId };
    }
    return { type: 'ai-cyber', tab: 'chapters' };
  }

  if (modId === 'preparacao-pec') {
    if (subId === 'banco') return { type: 'pec', tab: 'bank' };
    if (subId === 'desenvolvimento') return { type: 'pec', tab: 'development' };
    if (subId === 'simulador') return { type: 'pec', tab: 'simulator' };
    return { type: 'pec', tab: 'manual' };
  }

  if (modId === 'curriculo') {
    if (subId === 'explorador') return { type: 'curriculum', tab: 'explorer' };
    if (subId === 'diagnostico') return { type: 'curriculum', tab: 'diagnostic' };
    return { type: 'curriculum', tab: 'overview' };
  }

  const mod = MODULE_MAP[modId];
  if (!mod) return { type: 'dashboard' };
  if (subId === 'setup') return { type: 'module', moduleId: mod.id, tab: 'setup' };
  if (subId === 'projects') return { type: 'module', moduleId: mod.id, tab: 'projects' };
  if (subId === 'tools') return { type: 'module', moduleId: mod.id, tab: 'tools' };
  if (subId && mod.chapters.some((c) => c.id === subId)) {
    return { type: 'chapter', moduleId: mod.id, chapterId: subId };
  }
  return { type: 'module', moduleId: mod.id, tab: 'chapters' };
}

export default function App() {
  const { storageError, clearStorageError } = usePlatform();
  const [view, setView] = useState<ViewMode>(() => parseHash());
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('tech-knowledge-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('tech-knowledge-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setView(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const prevRouteRef = useRef<string>('');

  useEffect(() => {
    const routeKey =
      view.type === 'module'
        ? `module:${view.moduleId}`
        : view.type === 'chapter'
        ? `chapter:${view.moduleId}:${view.chapterId}:${view.subtopicId ?? ''}`
        : view.type === 'competency'
        ? `competency:${view.competencyId}:${view.sectionId ?? ''}`
        : view.type === 'competency-params'
        ? `competency-params:${view.sectionId ?? ''}`
        : view.type === 'ai-cyber-chapter'
        ? `ai-cyber-chapter:${view.chapterId}:${view.subtopicId ?? ''}`
        : view.type === 'pec'
        ? `pec:${view.tab}`
        : view.type === 'curriculum'
        ? `curriculum:${view.tab}`
        : view.type === 'search'
        ? `search:${view.query}`
        : view.type;

    const scrollTargetId =
      view.type === 'chapter' || view.type === 'ai-cyber-chapter'
        ? view.subtopicId
        : view.type === 'competency' || view.type === 'competency-params'
        ? view.sectionId
        : undefined;

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (routeKey !== prevRouteRef.current) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    prevRouteRef.current = routeKey;
  }, [view]);

  const navigateDashboard = () => {
    window.location.hash = '';
    setView({ type: 'dashboard' });
  };

  const navigateThematicAreas = () => {
    window.location.hash = '#/areas-tematicas';
    setView({ type: 'thematic-areas' });
  };

  const navigateModule = (moduleId: string, tab: ModuleTab = 'chapters') => {
    window.location.hash =
      tab === 'setup'
        ? `#/${moduleId}/setup`
        : tab === 'projects'
        ? `#/${moduleId}/projects`
        : tab === 'tools'
        ? `#/${moduleId}/tools`
        : `#/${moduleId}`;
    setView({ type: 'module', moduleId, tab });
  };

  const navigateChapter = (moduleId: string, chapterId: string, subtopicId?: string) => {
    window.location.hash = `#/${moduleId}/${chapterId}`;
    setView({ type: 'chapter', moduleId, chapterId, subtopicId });
  };

  const navigateCompetenciesOverview = () => {
    window.location.hash = '#/competencias';
    setView({ type: 'competencies-overview' });
  };

  const navigateCompetency = (competencyId: string, sectionId?: string) => {
    window.location.hash = `#/competencias/${competencyId}`;
    setView({ type: 'competency', competencyId, sectionId });
  };

  const navigateStarMethodology = () => {
    window.location.hash = '#/competencias/metodologia-star';
    setView({ type: 'competency-star' });
  };

  const navigateDifferentiation = () => {
    window.location.hash = '#/competencias/diferenciacao';
    setView({ type: 'competency-diff' });
  };

  const navigateEvaluationParameters = (sectionId?: string) => {
    window.location.hash = '#/competencias/parametros-avaliacao';
    setView({ type: 'competency-params', sectionId });
  };

  const navigateAiCyber = (tab: ModuleTab = 'chapters') => {
    window.location.hash =
      tab === 'setup'
        ? '#/ai-ciberseguranca/setup'
        : tab === 'projects'
        ? '#/ai-ciberseguranca/projects'
        : tab === 'tools'
        ? '#/ai-ciberseguranca/tools'
        : '#/ai-ciberseguranca';
    setView({ type: 'ai-cyber', tab });
  };

  const navigateAiCyberChapter = (chapterId: string, subtopicId?: string) => {
    window.location.hash = `#/ai-ciberseguranca/${chapterId}`;
    setView({ type: 'ai-cyber-chapter', chapterId, subtopicId });
  };

  const navigatePec = (tab: PecTab = 'manual') => {
    window.location.hash =
      tab === 'bank'
        ? '#/preparacao-pec/banco'
        : tab === 'development'
        ? '#/preparacao-pec/desenvolvimento'
        : tab === 'simulator'
        ? '#/preparacao-pec/simulador'
        : '#/preparacao-pec';
    setView({ type: 'pec', tab });
  };

  const navigateCurriculum = (tab: CurriculumTab = 'overview') => {
    window.location.hash =
      tab === 'explorer'
        ? '#/curriculo/explorador'
        : tab === 'diagnostic'
        ? '#/curriculo/diagnostico'
        : '#/curriculo';
    setView({ type: 'curriculum', tab });
  };

  const navigateStatistics = () => {
    window.location.hash = '#/estatisticas';
    setView({ type: 'statistics' });
  };

  const navigatePlanner = () => {
    window.location.hash = '#/planeamento';
    setView({ type: 'planner' });
  };

  const navigateAdmin = () => {
    window.location.hash = '#/administracao';
    setView({ type: 'admin' });
  };

  const navigateManuals = () => {
    window.location.hash = '#/manuais';
    setView({ type: 'manuals' });
  };

  const navigateQuestionBank = () => {
    window.location.hash = '#/banco-perguntas';
    setView({ type: 'qbank' });
  };

  const navigateInterviewSimulator = () => {
    window.location.hash = '#/competencias/simulador';
    setView({ type: 'interview-simulator' });
  };

  const handleSelectPlatformModule = (id: PlatformModuleId) => {
    switch (id) {
      case 'dashboard':
        navigateDashboard();
        break;
      case 'learning-path':
        navigateCurriculum('overview');
        break;
      case 'thematic-areas':
        navigateThematicAreas();
        break;
      case 'technical-manuals':
        navigateManuals();
        break;
      case 'question-bank':
        navigateQuestionBank();
        break;
      case 'pec-simulator':
        navigatePec('simulator');
        break;
      case 'competency-interview':
        navigateCompetenciesOverview();
        break;
      case 'technical-english':
        window.location.hash = '#/ingles-tecnico';
        setView({ type: 'technical-english' });
        break;
      case 'scientific-news':
        window.location.hash = '#/atualidade';
        setView({ type: 'scientific-news' });
        break;
      case 'ai-tutor':
        window.location.hash = '#/tutor-ia';
        setView({ type: 'ai-tutor' });
        break;
      case 'statistics':
        navigateStatistics();
        break;
      case 'study-planner':
        navigatePlanner();
        break;
      case 'siem-lab':
        window.location.hash = '#/lab-siem';
        setView({ type: 'siem-lab' });
        break;
      case 'artex-monitor':
        window.location.hash = '#/artex-live';
        setView({ type: 'artex-monitor' });
        break;
      case 'kali-linux':
        window.location.hash = '#/kali-linux';
        setView({ type: 'kali-linux' });
        break;
      case 'administration':
        navigateAdmin();
        break;
    }
  };

  const handleSelectSearchResult = (res: SearchResult) => {
    if (res.area === 'competencies') {
      if (res.targetType === 'competency-star') navigateStarMethodology();
      else if (res.targetType === 'competency-diff') navigateDifferentiation();
      else if (res.targetType === 'competency-params') navigateEvaluationParameters(res.subtopicId);
      else navigateCompetency(res.chapterId, res.subtopicId);
      return;
    }
    if (res.targetType === 'module-projects') {
      if (res.area === 'ai-cyber') navigateAiCyber('projects');
      else navigateModule(res.moduleId, 'projects');
      return;
    }
    if (res.targetType === 'module-tools') {
      if (res.area === 'ai-cyber') navigateAiCyber('tools');
      else navigateModule(res.moduleId, 'tools');
      return;
    }
    if (res.area === 'ai-cyber') {
      navigateAiCyberChapter(res.chapterId, res.subtopicId);
      return;
    }
    navigateChapter(res.moduleId, res.chapterId, res.subtopicId);
  };

  const handleShowAllSearchResults = () => {
    if (searchQuery.trim().length >= 2) {
      setView({ type: 'search', query: searchQuery.trim() });
    }
  };

  const activeModule =
    view.type === 'module' || view.type === 'chapter' ? MODULE_MAP[view.moduleId] ?? null : null;
  const activeChapter =
    view.type === 'chapter' && activeModule
      ? activeModule.chapters.find((c) => c.id === view.chapterId) ?? null
      : null;
  const activeCompetency =
    view.type === 'competency' ? COMPETENCY_MAP[view.competencyId] ?? null : null;
  const activeAiCyberChapter =
    view.type === 'ai-cyber-chapter'
      ? AI_CYBERSECURITY_MODULE.chapters.find((c) => c.id === view.chapterId) ?? null
      : null;

  const activeCompetencySection: CompetencyNavSection =
    view.type === 'competencies-overview'
      ? { kind: 'overview' }
      : view.type === 'competency'
      ? { kind: 'competency', competencyId: view.competencyId }
      : view.type === 'competency-star'
      ? { kind: 'star' }
      : view.type === 'competency-diff'
      ? { kind: 'diff' }
      : view.type === 'competency-params'
      ? { kind: 'params' }
      : null;

  const activePlatformModule: PlatformModuleId =
    view.type === 'curriculum'
      ? 'learning-path'
      : view.type === 'thematic-areas' || view.type === 'module' || view.type === 'chapter' || view.type === 'ai-cyber' || view.type === 'ai-cyber-chapter'
      ? 'thematic-areas'
      : view.type === 'manuals'
      ? 'technical-manuals'
      : view.type === 'qbank'
      ? 'question-bank'
      : view.type === 'pec'
      ? view.tab === 'bank'
        ? 'question-bank'
        : view.tab === 'simulator'
        ? 'pec-simulator'
        : 'technical-manuals'
      : view.type === 'competencies-overview' ||
        view.type === 'competency' ||
        view.type === 'competency-star' ||
        view.type === 'competency-diff' ||
        view.type === 'competency-params' ||
        view.type === 'interview-simulator'
      ? 'competency-interview'
      : view.type === 'technical-english'
      ? 'technical-english'
      : view.type === 'scientific-news'
      ? 'scientific-news'
      : view.type === 'ai-tutor'
      ? 'ai-tutor'
      : view.type === 'statistics'
      ? 'statistics'
      : view.type === 'planner'
      ? 'study-planner'
      : view.type === 'siem-lab'
      ? 'siem-lab'
      : view.type === 'artex-monitor'
      ? 'artex-monitor'
      : view.type === 'kali-linux'
      ? 'kali-linux'
      : view.type === 'admin'
      ? 'administration'
      : 'dashboard';

  const isAiCyberActive = view.type === 'ai-cyber' || view.type === 'ai-cyber-chapter';

  const headerBreadcrumbLabel =
    view.type === 'thematic-areas'
      ? 'Áreas Temáticas'
      : view.type === 'manuals'
      ? 'Manuais Técnicos'
      : view.type === 'qbank'
      ? 'Banco de Perguntas'
      : view.type === 'interview-simulator'
      ? 'Simulador de Entrevista'
      : view.type === 'competencies-overview'
      ? 'Entrevista de Competências'
      : view.type === 'competency' && activeCompetency
      ? `Comp. ${activeCompetency.number} · ${activeCompetency.shortTitle}`
      : view.type === 'competency-star'
      ? 'Metodologia STAR'
      : view.type === 'competency-diff'
      ? 'Diferenciação'
      : view.type === 'competency-params'
      ? 'Parâmetros (a–f)'
      : view.type === 'ai-cyber'
      ? 'AI & Cibersegurança'
      : view.type === 'ai-cyber-chapter' && activeAiCyberChapter
      ? `AI & Cibersegurança · Cap. ${activeAiCyberChapter.number}`
      : view.type === 'pec'
      ? view.tab === 'bank'
        ? 'Banco de Perguntas'
        : view.tab === 'simulator'
        ? 'Simulador PEC'
        : 'Guia PEC'
      : view.type === 'curriculum'
      ? 'Percurso de Aprendizagem'
      : view.type === 'statistics'
      ? 'Estatísticas e Desempenho'
      : view.type === 'planner'
      ? 'Planeamento de Estudo'
      : view.type === 'siem-lab'
      ? 'Mini SOC Lab'
      : view.type === 'artex-monitor'
      ? 'Monitor ARTEX'
      : view.type === 'kali-linux'
      ? 'Kali Linux'
      : view.type === 'admin'
      ? 'Administração'
      : view.type === 'technical-english'
      ? 'Inglês Técnico'
      : view.type === 'scientific-news'
      ? 'Atualidade Científica'
      : view.type === 'ai-tutor'
      ? 'Tutor IA'
      : undefined;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        activeModule={activeModule}
        breadcrumbLabel={headerBreadcrumbLabel}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onGoHome={navigateDashboard}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onSelectSearchResult={handleSelectSearchResult}
        onShowAllSearchResults={handleShowAllSearchResults}
      />

      {storageError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-6 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-200"
        >
          <span>{storageError}</span>
          <button
            type="button"
            onClick={clearStorageError}
            className="font-semibold underline"
          >
            Fechar
          </button>
        </div>
      )}

      <div className="flex min-h-[calc(100vh-4rem)]">
        <Sidebar
          activePlatformModule={activePlatformModule}
          activeModuleId={activeModule?.id ?? null}
          activeModuleTab={
            view.type === 'module' || view.type === 'ai-cyber'
              ? view.tab ?? 'chapters'
              : undefined
          }
          activeChapterId={activeChapter?.id ?? activeAiCyberChapter?.id ?? null}
          activeCompetencySection={activeCompetencySection}
          activeAiCyber={isAiCyberActive}
          activePec={view.type === 'pec'}
          activePecTab={view.type === 'pec' ? view.tab : undefined}
          activeCurriculum={view.type === 'curriculum'}
          activeCurriculumTab={view.type === 'curriculum' ? view.tab : undefined}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onSelectPlatformModule={handleSelectPlatformModule}
          onSelectDashboard={navigateDashboard}
          onSelectModule={navigateModule}
          onSelectChapter={navigateChapter}
          onSelectCompetenciesOverview={navigateCompetenciesOverview}
          onSelectCompetency={(compId) => navigateCompetency(compId)}
          onSelectStarMethodology={navigateStarMethodology}
          onSelectDifferentiation={navigateDifferentiation}
          onSelectEvaluationParameters={() => navigateEvaluationParameters()}
          onSelectAiCyber={navigateAiCyber}
          onSelectAiCyberChapter={navigateAiCyberChapter}
          onSelectPec={navigatePec}
          onSelectCurriculum={navigateCurriculum}
        />

        <main className="min-w-0 flex-1">
          {view.type === 'dashboard' && (
            <DashboardView
              onSelectModule={navigateModule}
              onSelectThematicAreas={navigateThematicAreas}
              onSelectCompetenciesOverview={navigateCompetenciesOverview}
              onSelectCompetency={(compId) => navigateCompetency(compId)}
              onSelectStarMethodology={navigateStarMethodology}
              onSelectDifferentiation={navigateDifferentiation}
              onSelectEvaluationParameters={() => navigateEvaluationParameters()}
              onSelectAiCyber={navigateAiCyber}
              onSelectAiCyberChapter={(chId) => navigateAiCyberChapter(chId)}
              onSelectPec={navigatePec}
              onSelectCurriculum={navigateCurriculum}
              onSelectPlanner={navigatePlanner}
              onSelectStatistics={navigateStatistics}
            />
          )}

          {view.type === 'thematic-areas' && (
            <ThematicAreasView
              onBackToDashboard={navigateDashboard}
              onOpenCurriculumExplorer={() => navigateCurriculum('explorer')}
              onOpenModule26Chapter={(chapterId) =>
                navigateChapter('areas-tematicas-tecnicas-integradas', chapterId)
              }
              onSelectModule={navigateModule}
              onSelectAiCyber={navigateAiCyber}
            />
          )}

          {view.type === 'manuals' && (
            <ManualsView
              onBackToDashboard={navigateDashboard}
              onOpenModule26Chapter={(chapterId) =>
                navigateChapter('areas-tematicas-tecnicas-integradas', chapterId)
              }
              onOpenPecManual={() => navigatePec('manual')}
              onOpenQuestionBank={() => navigateQuestionBank()}
              onOpenSimulator={() => navigatePec('simulator')}
            />
          )}

          {view.type === 'qbank' && (
            <QuestionBankView
              onBackToDashboard={navigateDashboard}
              onOpenSimulator={() => navigatePec('simulator')}
            />
          )}

          {view.type === 'interview-simulator' && (
            <InterviewSimulatorView onBackToCompetencies={navigateCompetenciesOverview} />
          )}

          {view.type === 'technical-english' && (
            <TechnicalEnglishView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'scientific-news' && (
            <ScientificNewsView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'ai-tutor' && (
            <AiTutorView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'statistics' && (
            <StatsView
              onBackToDashboard={navigateDashboard}
              onOpenSimulator={() => navigatePec('simulator')}
              onOpenDiagnostic={() => navigateCurriculum('diagnostic')}
            />
          )}

          {view.type === 'planner' && (
            <StudyPlannerView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'siem-lab' && (
            <SiemLabView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'artex-monitor' && (
            <ArtexMonitorView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'kali-linux' && (
            <KaliToolsView onBackToDashboard={navigateDashboard} />
          )}

          {view.type === 'admin' && <AdminView onBackToDashboard={navigateDashboard} />}

          {view.type === 'search' && (
            <SearchView
              query={view.query}
              onSelectResult={handleSelectSearchResult}
              onBackToDashboard={navigateDashboard}
            />
          )}

          {view.type === 'module' && activeModule && (
            <ModuleOverviewView
              key={activeModule.id}
              module={activeModule}
              initialTab={view.tab ?? 'chapters'}
              onTabChange={(tab) => navigateModule(activeModule.id, tab)}
              onBackToDashboard={navigateDashboard}
              onSelectChapter={(chapterId, subtopicId) =>
                navigateChapter(activeModule.id, chapterId, subtopicId)
              }
            />
          )}

          {view.type === 'chapter' && activeModule && activeChapter && (
            <ChapterReaderView
              module={activeModule}
              chapter={activeChapter}
              onBackToDashboard={navigateDashboard}
              onBackToModule={() => navigateModule(activeModule.id)}
              onSelectChapter={(chapterId) => navigateChapter(activeModule.id, chapterId)}
              onOpenModuleTab={(tab) => navigateModule(activeModule.id, tab)}
            />
          )}

          {view.type === 'ai-cyber' && (
            <ModuleOverviewView
              key={AI_CYBERSECURITY_MODULE.id}
              module={AI_CYBERSECURITY_MODULE}
              initialTab={view.tab ?? 'chapters'}
              onTabChange={(tab) => navigateAiCyber(tab)}
              onBackToDashboard={navigateDashboard}
              onSelectChapter={(chapterId, subtopicId) =>
                navigateAiCyberChapter(chapterId, subtopicId)
              }
            />
          )}

          {view.type === 'ai-cyber-chapter' && activeAiCyberChapter && (
            <ChapterReaderView
              module={AI_CYBERSECURITY_MODULE}
              chapter={activeAiCyberChapter}
              onBackToDashboard={navigateDashboard}
              onBackToModule={() => navigateAiCyber('chapters')}
              onSelectChapter={(chapterId) => navigateAiCyberChapter(chapterId)}
              onOpenModuleTab={(tab) => navigateAiCyber(tab)}
            />
          )}

          {view.type === 'competencies-overview' && (
            <CompetenciesOverviewView
              onBackToDashboard={navigateDashboard}
              onSelectCompetency={(compId, sectionId) => navigateCompetency(compId, sectionId)}
              onSelectStarMethodology={navigateStarMethodology}
              onSelectDifferentiation={navigateDifferentiation}
              onSelectEvaluationParameters={() => navigateEvaluationParameters()}
              onOpenSimulator={navigateInterviewSimulator}
            />
          )}

          {view.type === 'competency' && activeCompetency && (
            <CompetencyReaderView
              competency={activeCompetency}
              onBackToDashboard={navigateDashboard}
              onBackToOverview={navigateCompetenciesOverview}
              onSelectCompetency={(compId) => navigateCompetency(compId)}
              onSelectStarMethodology={navigateStarMethodology}
              onSelectDifferentiation={navigateDifferentiation}
            />
          )}

          {view.type === 'competency-star' && (
            <StarMethodologyView
              onBackToDashboard={navigateDashboard}
              onBackToOverview={navigateCompetenciesOverview}
              onSelectCompetency={(compId) => navigateCompetency(compId)}
              onSelectDifferentiation={navigateDifferentiation}
            />
          )}

          {view.type === 'competency-diff' && (
            <CompetenciesDiffView
              onBackToDashboard={navigateDashboard}
              onBackToOverview={navigateCompetenciesOverview}
              onSelectCompetency={(compId) => navigateCompetency(compId)}
              onSelectStarMethodology={navigateStarMethodology}
            />
          )}

          {view.type === 'competency-params' && (
            <EvaluationParametersView
              onBackToDashboard={navigateDashboard}
              onBackToOverview={navigateCompetenciesOverview}
              onSelectStarMethodology={navigateStarMethodology}
              onSelectDifferentiation={navigateDifferentiation}
            />
          )}

          {view.type === 'pec' && (
            <PecPrepView
              key={view.tab}
              initialTab={view.tab}
              onTabChange={(tab) => navigatePec(tab)}
              onBackToDashboard={navigateDashboard}
              onOpenModule26Chapter={(chapterId) =>
                navigateChapter('areas-tematicas-tecnicas-integradas', chapterId)
              }
              onOpenCurriculum={(tab) => navigateCurriculum(tab)}
            />
          )}

          {view.type === 'curriculum' && (
            <CurriculumView
              key={view.tab}
              initialTab={view.tab}
              onTabChange={(tab) => navigateCurriculum(tab)}
              onBackToDashboard={navigateDashboard}
              onOpenModule26Chapter={(chapterId) =>
                navigateChapter('areas-tematicas-tecnicas-integradas', chapterId)
              }
              onOpenPec={(tab) => navigatePec(tab)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
