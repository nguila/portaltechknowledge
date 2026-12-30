import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Copy,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lightbulb,
  Network,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Users,
  Wifi,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  KALI_CATEGORIES,
  KALI_METAPACKAGES,
  KaliCategory,
  KaliCategoryId,
  KaliDifficulty,
  KaliToolItem,
} from '../data/kaliCategoriesData';
import { KALI_TOOLS_CATALOG_A } from '../data/kaliToolsCatalogA';
import { KALI_TOOLS_CATALOG_B } from '../data/kaliToolsCatalogB';
import {
  KALI_GLOSSARY,
  KALI_LAB_CHECKLIST,
  KALI_LAB_PHASES,
  KALI_PLATFORM_OPTIONS,
  KALI_TROUBLESHOOTING,
  KALI_WORKFLOW_PLAYBOOKS,
} from '../data/kaliLabGuideData';
import { CodeBlock } from './CodeBlock';

interface KaliToolsViewProps {
  onBackToDashboard: () => void;
}

type KaliTab = 'catalog' | 'categories' | 'lab-setup' | 'workflows' | 'reference';

const ALL_KALI_TOOLS: KaliToolItem[] = [...KALI_TOOLS_CATALOG_A, ...KALI_TOOLS_CATALOG_B];

const STORAGE_KEY = 'pj-science-kali-tools-state-v1';

interface PersistedKaliState {
  practicedTools: Record<string, boolean>;
  labChecks: Record<number, boolean>;
}

const DEFAULT_STATE: PersistedKaliState = {
  practicedTools: {},
  labChecks: {},
};

function loadKaliState(): PersistedKaliState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedKaliState>;
    return {
      practicedTools: parsed.practicedTools ?? {},
      labChecks: parsed.labChecks ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const CATEGORY_ICON_MAP: Record<KaliCategory['iconKey'], typeof Search> = {
  Search,
  ShieldAlert,
  Globe,
  Database,
  KeyRound,
  Wifi,
  Cpu,
  Zap,
  Activity,
  GitBranch,
  HardDrive,
  FileText,
  Users,
  Terminal,
};

const DIFFICULTY_STYLES: Record<KaliDifficulty, string> = {
  Iniciante:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300',
  Intermédio:
    'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-300',
  Avançado:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-300',
};

const PHASE_BADGE_STYLES: Record<'Instalar' | 'Configurar' | 'Testar', string> = {
  Instalar:
    'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
  Configurar:
    'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900/70 dark:bg-blue-950/60 dark:text-blue-300',
  Testar:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
};

export function KaliToolsView({ onBackToDashboard }: KaliToolsViewProps) {
  const [activeTab, setActiveTab] = useState<KaliTab>('catalog');
  const [state, setState] = useState<PersistedKaliState>(() => loadKaliState());

  // Catalog filters
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | KaliCategoryId>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | KaliDifficulty>('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'top10' | 'cli' | 'gui' | 'practiced'>('all');
  const [expandedToolIds, setExpandedToolIds] = useState<Record<string, boolean>>({
    nmap: true,
  });

  // Lab setup phase selector
  const [activePhaseId, setActivePhaseId] = useState<string>(KALI_LAB_PHASES[0].id);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const togglePracticedTool = (toolId: string) => {
    setState((prev) => ({
      ...prev,
      practicedTools: {
        ...prev.practicedTools,
        [toolId]: !prev.practicedTools[toolId],
      },
    }));
  };

  const toggleLabCheck = (idx: number) => {
    setState((prev) => ({
      ...prev,
      labChecks: {
        ...prev.labChecks,
        [idx]: !prev.labChecks[idx],
      },
    }));
  };

  const toggleExpandTool = (toolId: string) => {
    setExpandedToolIds((prev) => ({ ...prev, [toolId]: !prev[toolId] }));
  };

  const resetProgress = () => {
    setState(DEFAULT_STATE);
  };

  const categoryMap = useMemo(
    () => Object.fromEntries(KALI_CATEGORIES.map((c) => [c.id, c])) as Record<KaliCategoryId, KaliCategory>,
    [],
  );

  const toolsCountByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tool of ALL_KALI_TOOLS) {
      counts[tool.categoryId] = (counts[tool.categoryId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredTools = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ALL_KALI_TOOLS.filter((tool) => {
      if (categoryFilter !== 'all' && tool.categoryId !== categoryFilter) return false;
      if (difficultyFilter !== 'all' && tool.difficulty !== difficultyFilter) return false;
      if (modeFilter === 'top10' && !tool.tags.includes('top10')) return false;
      if (modeFilter === 'cli' && tool.gui) return false;
      if (modeFilter === 'gui' && !tool.gui) return false;
      if (modeFilter === 'practiced' && !state.practicedTools[tool.id]) return false;
      if (!q) return true;
      const cat = categoryMap[tool.categoryId];
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.command.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.safeExample.toLowerCase().includes(q) ||
        tool.tags.some((t) => t.toLowerCase().includes(q)) ||
        (cat?.title.toLowerCase().includes(q) ?? false) ||
        (cat?.officialName.toLowerCase().includes(q) ?? false)
      );
    });
  }, [categoryFilter, difficultyFilter, modeFilter, searchTerm, state.practicedTools, categoryMap]);

  const practicedCount = Object.values(state.practicedTools).filter(Boolean).length;
  const labChecksCount = Object.values(state.labChecks).filter(Boolean).length;
  const activePhase = KALI_LAB_PHASES.find((p) => p.id === activePhaseId) ?? KALI_LAB_PHASES[0];

  const jumpToCategoryInCatalog = (catId: KaliCategoryId) => {
    setCategoryFilter(catId);
    setDifficultyFilter('all');
    setModeFilter('all');
    setSearchTerm('');
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar ao Dashboard
          </button>
          <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
            {practicedCount}/{ALL_KALI_TOOLS.length} ferramentas praticadas · {labChecksCount}/{KALI_LAB_CHECKLIST.length} checks lab
          </span>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <Terminal className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Guia Completo · 14 Categorias Oficiais do Kali Linux</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Kali Linux · Catálogo de Ferramentas &amp; Laboratório Prático
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Consulta organizada de <strong className="text-slate-900 dark:text-white">todas as categorias oficiais do Kali Linux</strong>{' '}
              ({ALL_KALI_TOOLS.length} ferramentas essenciais), com comandos seguros prontos a copiar, explicação de flags,
              interpretação de resultados para iniciantes, correlação defensiva (<strong className="text-slate-900 dark:text-white">Blue Team / SIEM</strong>)
              e manual completo de laboratório isolado.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                {KALI_CATEGORIES.length}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Categorias</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                {ALL_KALI_TOOLS.length}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Ferramentas</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/60">
              <div className="font-mono text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                {KALI_WORKFLOW_PLAYBOOKS.length}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Playbooks</div>
            </div>
          </div>
        </div>

        {/* Legal & Ethics Notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/35 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <span>
            <strong className="font-semibold">Uso exclusivamente ético e autorizado:</strong> todos os exemplos usam endereços de laboratório isolado
            (<span className="font-mono">127.0.0.1</span> ou <span className="font-mono">192.168.56.0/24</span>). Nunca execute varreduras, fuzzing ou testes
            de credenciais contra sistemas de terceiros sem autorização escrita explícita.
          </span>
        </div>

        {/* Sub-tab Navigation */}
        <div role="tablist" aria-label="Secções Kali Linux" className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          {[
            { id: 'catalog' as const, label: `Catálogo Completo (${ALL_KALI_TOOLS.length})`, icon: Search },
            { id: 'categories' as const, label: '14 Categorias & Metapacotes', icon: Layers },
            { id: 'lab-setup' as const, label: 'Instalar & Configurar Lab', icon: Wrench },
            { id: 'workflows' as const, label: 'Workflows & Playbooks', icon: Play },
            { id: 'reference' as const, label: 'Glossário & Erros Comuns', icon: BookOpen },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600 dark:text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CATÁLOGO COMPLETO */}
      {activeTab === 'catalog' && (
        <section role="tabpanel" className="space-y-5">
          {/* Search & Filter Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Pesquisar ferramenta, comando (ex.: nmap, sqlmap, pcap, dns)..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div className="md:col-span-4">
                <select
                  aria-label="Filtrar por categoria Kali Linux"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'all' | KaliCategoryId)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="all">Todas as 14 categorias ({ALL_KALI_TOOLS.length})</option>
                  {KALI_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.number} · {cat.title} ({toolsCountByCategory[cat.id] ?? 0})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <select
                  aria-label="Filtrar por nível"
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value as 'all' | KaliDifficulty)}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="all">Todos os níveis</option>
                  <option value="Iniciante">Iniciante</option>
                  <option value="Intermédio">Intermédio</option>
                  <option value="Avançado">Avançado</option>
                </select>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all' as const, label: 'Todas' },
                  { id: 'top10' as const, label: 'Top 10 Kali' },
                  { id: 'cli' as const, label: 'Terminal (CLI)' },
                  { id: 'gui' as const, label: 'Interface Gráfica (GUI)' },
                  { id: 'practiced' as const, label: `Praticadas (${practicedCount})` },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setModeFilter(chip.id)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      modeFilter === chip.id
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                  {filteredTools.length} resultado(s)
                </span>
                {(searchTerm || categoryFilter !== 'all' || difficultyFilter !== 'all' || modeFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setCategoryFilter('all');
                      setDifficultyFilter('all');
                      setModeFilter('all');
                    }}
                    className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Tool Cards List */}
          {filteredTools.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Nenhuma ferramenta corresponde aos filtros atuais.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Experimente limpar a pesquisa ou selecionar &ldquo;Todas as 14 categorias&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTools.map((tool) => {
                const cat = categoryMap[tool.categoryId];
                const CatIcon = CATEGORY_ICON_MAP[cat.iconKey];
                const isExpanded = Boolean(expandedToolIds[tool.id]);
                const isPracticed = Boolean(state.practicedTools[tool.id]);
                const cmdCopyKey = `tool-cmd-${tool.id}`;
                const installCopyKey = `tool-install-${tool.id}`;

                return (
                  <article
                    key={tool.id}
                    className={`rounded-xl border bg-white transition-colors dark:bg-slate-900 ${
                      isPracticed
                        ? 'border-emerald-300/90 dark:border-emerald-800/70'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                      <button
                        type="button"
                        onClick={() => toggleExpandTool(tool.id)}
                        className="flex min-w-0 flex-1 items-start gap-3 text-left"
                        aria-expanded={isExpanded}
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400">
                          <CatIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                              {tool.name}
                            </h3>
                            <code className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                              {tool.command}
                            </code>
                            <span
                              className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[tool.difficulty]}`}
                            >
                              {tool.difficulty}
                            </span>
                            {tool.gui && (
                              <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                GUI
                              </span>
                            )}
                            {tool.requiresSudo && (
                              <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
                                sudo
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {tool.summary}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-mono font-medium">
                              {cat.number} · {cat.title}
                            </span>
                            <span>·</span>
                            <span className="font-mono">{tool.metapackage}</span>
                          </div>
                        </div>
                      </button>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => togglePracticedTool(tool.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                            isPracticed
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-400 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {isPracticed ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              <span>Praticada</span>
                            </>
                          ) : (
                            <>
                              <Circle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                              <span>Marcar</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleExpandTool(tool.id)}
                          aria-label={isExpanded ? 'Recolher detalhes' : 'Expandir detalhes'}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:text-slate-400"
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="space-y-4 border-t border-slate-100 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/40">
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                          <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
                            <div className="text-xs font-semibold text-slate-900 dark:text-white">
                              Quando usar em laboratório autorizado
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                              {tool.whenToUse}
                            </p>
                          </div>
                          <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/25">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Deteção Blue Team / SIEM</span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                              {tool.blueTeamNote}
                            </p>
                          </div>
                        </div>

                        {/* Safe Example Command */}
                        <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
                          <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-3.5 py-2">
                            <span className="font-mono text-[11px] font-semibold text-slate-400">
                              Exemplo seguro de laboratório
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(cmdCopyKey, tool.safeExample)}
                              className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700"
                            >
                              {copiedKey === cmdCopyKey ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                  <span>Copiado</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copiar comando</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto px-4 py-3 font-mono text-xs text-sky-300">
                            <code>$ {tool.safeExample}</code>
                          </pre>
                        </div>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                          <div className="rounded-lg border border-sky-200/80 bg-sky-50/50 p-3.5 dark:border-sky-900/50 dark:bg-sky-950/25">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-900 dark:text-sky-300">
                              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Explicação das flags</span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                              {tool.flagExplanation}
                            </p>
                          </div>

                          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                            <div className="border-b border-slate-200 bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                              Resultado esperado (exemplo)
                            </div>
                            <pre className="overflow-x-auto bg-slate-950 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-emerald-300">
                              <code>{tool.expectedOutput}</code>
                            </pre>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-semibold text-slate-600 dark:text-slate-400">Instalar:</span>
                            <code className="rounded bg-slate-200/80 px-2 py-1 font-mono text-[11px] text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                              {tool.installCmd}
                            </code>
                            <button
                              type="button"
                              onClick={() => handleCopy(installCopyKey, tool.installCmd)}
                              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            >
                              {copiedKey === installCopyKey ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                  <span>OK</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copiar</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                            <span className="font-semibold">Alternativas:</span>
                            {tool.alternatives.map((alt) => (
                              <span
                                key={alt}
                                className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                              >
                                {alt}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: 14 CATEGORIAS & METAPACOTES */}
      {activeTab === 'categories' && (
        <section role="tabpanel" className="space-y-6">
          {/* SVG Diagram: Pentest Methodology -> Kali Categories */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Mapa da Metodologia de Auditoria → Categorias Oficiais do Kali Linux
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Entenda em que fase de um teste autorizado ou investigação defensiva se encaixa cada família de ferramentas.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <svg
                viewBox="0 0 880 185"
                className="mx-auto w-full min-w-[720px] max-w-[880px]"
                role="img"
                aria-label="Fluxo de metodologia de segurança mapeado às 14 categorias do Kali Linux"
              >
                {/* Connectors */}
                {[164, 344, 524, 704].map((x) => (
                  <g key={x}>
                    <line
                      x1={x}
                      y1="72"
                      x2={x + 26}
                      y2="72"
                      className="stroke-blue-600 dark:stroke-blue-400"
                      strokeWidth="2.5"
                    />
                    <polygon
                      points={`${x + 26},67 ${x + 36},72 ${x + 26},77`}
                      className="fill-blue-600 dark:fill-blue-400"
                    />
                  </g>
                ))}

                {/* Phase 1 */}
                <rect x="8" y="20" width="156" height="104" rx="10" className="fill-white stroke-blue-300 dark:fill-slate-900 dark:stroke-blue-700" strokeWidth="1.5" />
                <text x="86" y="42" textAnchor="middle" className="fill-blue-700 font-mono text-[10px] font-bold dark:fill-blue-400">FASE 1 · RECON</text>
                <text x="86" y="64" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">Descoberta</text>
                <text x="86" y="84" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">01 Info Gathering</text>
                <text x="86" y="100" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">06 Wireless &amp; RF</text>
                <text x="86" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">nmap · amass · kismet</text>

                {/* Phase 2 */}
                <rect x="200" y="20" width="144" height="104" rx="10" className="fill-white stroke-amber-300 dark:fill-slate-900 dark:stroke-amber-700" strokeWidth="1.5" />
                <text x="272" y="42" textAnchor="middle" className="fill-amber-700 font-mono text-[10px] font-bold dark:fill-amber-400">FASE 2 · ANÁLISE</text>
                <text x="272" y="64" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">Avaliação</text>
                <text x="272" y="84" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">02 Vulnerabilidades</text>
                <text x="272" y="100" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">03 Web · 04 BD</text>
                <text x="272" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">nuclei · burp · sqlmap</text>

                {/* Phase 3 */}
                <rect x="380" y="20" width="144" height="104" rx="10" className="fill-white stroke-rose-300 dark:fill-slate-900 dark:stroke-rose-700" strokeWidth="1.5" />
                <text x="452" y="42" textAnchor="middle" className="fill-rose-700 font-mono text-[10px] font-bold dark:fill-rose-400">FASE 3 · VALIDAÇÃO</text>
                <text x="452" y="64" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">Exploração Lab</text>
                <text x="452" y="84" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">05 Passwords · 08 Exploit</text>
                <text x="452" y="100" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">07 Rev. Eng · 13 Social</text>
                <text x="452" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">msf · hashcat · ghidra</text>

                {/* Phase 4 */}
                <rect x="560" y="20" width="144" height="104" rx="10" className="fill-white stroke-emerald-300 dark:fill-slate-900 dark:stroke-emerald-700" strokeWidth="1.5" />
                <text x="632" y="42" textAnchor="middle" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-400">FASE 4 · IMPACTO</text>
                <text x="632" y="64" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-white">Rede &amp; Pós-Exp.</text>
                <text x="632" y="84" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">09 Sniffing &amp; Spoofing</text>
                <text x="632" y="100" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">10 Post Exploitation</text>
                <text x="632" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">wireshark · linpeas · ssh</text>

                {/* Phase 5 */}
                <rect x="740" y="20" width="132" height="104" rx="10" className="fill-slate-900 stroke-slate-800 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
                <text x="806" y="42" textAnchor="middle" className="fill-sky-300 font-mono text-[10px] font-bold">FASE 5 · DFIR</text>
                <text x="806" y="64" textAnchor="middle" className="fill-white text-[12px] font-bold">Provar &amp; Corrigir</text>
                <text x="806" y="84" textAnchor="middle" className="fill-slate-200 font-mono text-[9.5px]">11 Forense Digital</text>
                <text x="806" y="100" textAnchor="middle" className="fill-slate-200 font-mono text-[9.5px]">12 Relatórios</text>
                <text x="806" y="114" textAnchor="middle" className="fill-sky-200 font-mono text-[9px]">autopsy · yara · pandoc</text>

                {/* Base support bar */}
                <rect x="8" y="140" width="864" height="32" rx="8" className="fill-blue-50 stroke-blue-200 dark:fill-blue-950/40 dark:stroke-blue-800" strokeWidth="1" />
                <text x="440" y="160" textAnchor="middle" className="fill-blue-900 font-mono text-[10.5px] font-semibold dark:fill-blue-300">
                  14 · Serviços &amp; Utilitários Base (nc · socat · tmux · jq · ufw · python3 -m http.server · kali-tweaks) — suporte transversal a todas as fases
                </text>
              </svg>
            </div>
          </div>

          {/* 14 Categories Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {KALI_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICON_MAP[cat.iconKey];
              const copyKey = `cat-install-${cat.id}`;
              return (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                            Categoria {cat.number} · {cat.pentestPhase}
                          </div>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                            {cat.title}
                          </h3>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {toolsCountByCategory[cat.id] ?? 0} tools
                      </span>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {cat.shortDesc}
                    </p>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <strong className="font-semibold text-slate-700 dark:text-slate-200">Quando usar: </strong>
                      {cat.whenToUse}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-950 px-3 py-2">
                      <code className="overflow-x-auto whitespace-nowrap font-mono text-[11px] text-sky-300">
                        $ {cat.installCmd}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(copyKey, cat.installCmd)}
                        className="shrink-0 rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-200 hover:bg-slate-700"
                      >
                        {copiedKey === copyKey ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToCategoryInCatalog(cat.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      Ver as {toolsCountByCategory[cat.id] ?? 0} ferramentas de {cat.officialName} →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Official Metapackages Table */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Metapacotes Oficiais do Kali Linux (Qual Instalar?)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Para iniciantes, comece sempre por <code className="font-mono font-semibold">kali-tools-top10</code> ou a VM <code className="font-mono font-semibold">kali-linux-default</code> em vez de instalar 20 GB de ferramentas que não vai usar.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3">Metapacote</th>
                    <th className="px-4 py-3">Espaço</th>
                    <th className="px-4 py-3">Recomendado para</th>
                    <th className="px-4 py-3">Comando</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {KALI_METAPACKAGES.map((mp) => {
                    const mpKey = `mp-${mp.name}`;
                    return (
                      <tr key={mp.name} className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                        <td className="px-4 py-3">
                          <code className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                            {mp.name}
                          </code>
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                            {mp.purpose}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-700 tabular-nums dark:text-slate-300">
                          {mp.sizeApprox}
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                          {mp.recommendedFor}
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleCopy(mpKey, mp.installCmd)}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {copiedKey === mpKey ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                <span>Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>Copiar apt</span>
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: INSTALAR & CONFIGURAR LAB */}
      {activeTab === 'lab-setup' && (
        <section role="tabpanel" className="space-y-6">
          {/* SVG Topology */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
              <Network className="h-4 w-4" aria-hidden="true" />
              <span>Topologia Isolada Recomendada (Segura)</span>
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
              Laboratório Kali Linux Ligado a Alvos Locais &amp; Mini SOC SIEM
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <svg
                viewBox="0 0 820 210"
                className="mx-auto w-full min-w-[660px] max-w-[820px]"
                role="img"
                aria-label="Topologia isolada com Kali Linux, alvos locais e SIEM na rede Host-Only 192.168.56.0/24"
              >
                {/* Host-Only container */}
                <rect x="20" y="16" width="780" height="148" rx="14" className="fill-white stroke-blue-300 dark:fill-slate-900/80 dark:stroke-blue-800" strokeWidth="1.5" strokeDasharray="6 4" />
                <text x="410" y="38" textAnchor="middle" className="fill-blue-700 font-mono text-[11px] font-bold dark:fill-blue-400">
                  REDE PRIVADA ISOLADA (HOST-ONLY) · 192.168.56.0/24 · SEM EXPOSIÇÃO EXTERNA
                </text>

                {/* Arrow Kali -> Target */}
                <line x1="252" y1="98" x2="310" y2="98" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2.5" />
                <polygon points="310,93 320,98 310,103" className="fill-blue-600 dark:fill-blue-400" />
                <text x="281" y="90" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">testes</text>

                {/* Arrow Target -> SIEM */}
                <line x1="506" y1="98" x2="564" y2="98" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2.5" />
                <polygon points="564,93 574,98 564,103" className="fill-emerald-600 dark:fill-emerald-400" />
                <text x="535" y="90" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">logs</text>

                {/* Node 1: Kali */}
                <rect x="46" y="54" width="206" height="90" rx="10" className="fill-slate-900 stroke-slate-700 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
                <text x="149" y="76" textAnchor="middle" className="fill-sky-300 font-mono text-[10px] font-bold">ESTAÇÃO DE TESTE</text>
                <text x="149" y="97" textAnchor="middle" className="fill-white text-[13px] font-bold">Kali Linux VM</text>
                <text x="149" y="116" textAnchor="middle" className="fill-slate-300 font-mono text-[10px]">192.168.56.10</text>
                <text x="149" y="132" textAnchor="middle" className="fill-slate-400 font-mono text-[9px]">nmap · burp · tshark · hydra</text>

                {/* Node 2: Legal Targets */}
                <rect x="320" y="54" width="186" height="90" rx="10" className="fill-amber-50 stroke-amber-300 dark:fill-amber-950/40 dark:stroke-amber-700" strokeWidth="1.5" />
                <text x="413" y="76" textAnchor="middle" className="fill-amber-800 font-mono text-[10px] font-bold dark:fill-amber-300">ALVOS LEGAIS LOCAIS</text>
                <text x="413" y="97" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold dark:fill-white">Juice Shop / DVWA</text>
                <text x="413" y="116" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] dark:fill-slate-300">192.168.56.101</text>
                <text x="413" y="132" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">Docker / Metasploitable</text>

                {/* Node 3: SIEM */}
                <rect x="574" y="54" width="202" height="90" rx="10" className="fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/40 dark:stroke-emerald-700" strokeWidth="1.5" />
                <text x="675" y="76" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] font-bold dark:fill-emerald-300">BLUE TEAM / DETEÇÃO</text>
                <text x="675" y="97" textAnchor="middle" className="fill-slate-900 text-[13px] font-bold dark:fill-white">Wazuh ou Splunk</text>
                <text x="675" y="116" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] dark:fill-slate-300">192.168.56.20</text>
                <text x="675" y="132" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-400">Alertas · Regras · PCAP</text>

                {/* Footer tip */}
                <rect x="180" y="174" width="460" height="26" rx="6" className="fill-slate-200/80 dark:fill-slate-800" />
                <text x="410" y="191" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-medium dark:fill-slate-300">
                  Dica: use NAT temporariamente só para &ldquo;apt update&rdquo; — depois isole as VMs!
                </text>
              </svg>
            </div>
          </div>

          {/* Platform comparison */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Qual Forma de Instalar Escolher?
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {KALI_PLATFORM_OPTIONS.map((opt) => (
                <div
                  key={opt.method}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {opt.method}
                    </h3>
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${DIFFICULTY_STYLES[opt.difficulty]}`}>
                      {opt.difficulty}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    <span>RAM: {opt.ramRecommended}</span>
                    <span>·</span>
                    <span>Disco: {opt.diskRecommended}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-emerald-700 dark:text-emerald-400">Vantagem: </strong>{opt.pros}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <strong className="text-amber-700 dark:text-amber-400">Limite: </strong>{opt.cons}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-blue-700 dark:text-blue-400">
                    Ideal para: {opt.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Phase Interactive Install Guide */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Instalar, Configurar e Testar em 5 Fases (Iniciantes)
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {KALI_LAB_PHASES.map((phase) => {
                const isSelected = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePhaseId(phase.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-mono">{phase.number}</span>
                    <span>· {phase.phase}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded border px-2 py-0.5 font-mono text-xs font-semibold ${PHASE_BADGE_STYLES[activePhase.phase]}`}>
                    Fase {activePhase.number} · {activePhase.phase}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {activePhase.estimatedTime}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {activePhase.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activePhase.summary}
              </p>

              <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Antes de começar (Pré-requisitos)
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {activePhase.prerequisites.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg border border-sky-200 bg-sky-50/60 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-sky-900/50 dark:bg-sky-950/25 dark:text-slate-200">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-sky-900 dark:text-sky-300">Dica para Iniciantes: </strong>
                  {activePhase.beginnerTip}
                </span>
              </div>

              <CodeBlock
                title={activePhase.codeTitle}
                language="bash"
                code={activePhase.code}
                explanation={`Resultado esperado: ${activePhase.expectedOutput}`}
              />

              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Se algo correr mal (Erros Comuns)</span>
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {activePhase.commonErrors.map((err, eIdx) => (
                    <div key={eIdx} className="rounded-lg border border-amber-200/70 bg-white/85 p-3 text-xs dark:border-amber-900/40 dark:bg-slate-900/80">
                      <div className="font-semibold text-amber-950 dark:text-amber-200">Erro: {err.error}</div>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                        <strong className="text-emerald-800 dark:text-emerald-400">Solução: </strong>{err.fix}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Persistent Checklist */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Checklist do Laboratório Kali Linux
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Progresso guardado automaticamente neste navegador ({labChecksCount}/{KALI_LAB_CHECKLIST.length} concluídos).
                </p>
              </div>
              {(labChecksCount > 0 || practicedCount > 0) && (
                <button
                  type="button"
                  onClick={resetProgress}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reiniciar progresso</span>
                </button>
              )}
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
              {KALI_LAB_CHECKLIST.map((item, idx) => {
                const done = Boolean(state.labChecks[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleLabCheck(idx)}
                      className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                        done
                          ? 'border-emerald-300 bg-emerald-50/70 text-slate-600 line-through dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-slate-400'
                          : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      )}
                      <span>{item}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* TAB 4: WORKFLOWS & PLAYBOOKS */}
      {activeTab === 'workflows' && (
        <section role="tabpanel" className="space-y-5">
          {KALI_WORKFLOW_PLAYBOOKS.map((wf) => (
            <article
              key={wf.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${DIFFICULTY_STYLES[wf.level]}`}>
                    {wf.level}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {wf.duration}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {wf.toolsUsed.map((t) => (
                    <code
                      key={t}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {t}
                    </code>
                  ))}
                </div>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {wf.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {wf.goal}
              </p>

              <div className="mt-4 space-y-3">
                {wf.steps.map((st, sIdx) => {
                  const wfKey = `wf-${wf.id}-${sIdx}`;
                  return (
                    <div
                      key={sIdx}
                      className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between gap-2 bg-slate-100 px-3.5 py-2 dark:bg-slate-800/70">
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                          {st.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(wfKey, st.command)}
                          className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:border-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                        >
                          {copiedKey === wfKey ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto bg-slate-950 px-4 py-2.5 font-mono text-xs text-sky-300">
                        <code>$ {st.command}</code>
                      </pre>
                      <div className="bg-white px-3.5 py-2 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                        {st.note}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-200/80 bg-emerald-50/50 px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-emerald-900/50 dark:bg-emerald-950/25 dark:text-slate-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-emerald-900 dark:text-emerald-300">
                    Correlação Blue Team / SIEM:{' '}
                  </strong>
                  {wf.blueTeamTakeaway}
                </span>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 5: GLOSSÁRIO & ERROS COMUNS */}
      {activeTab === 'reference' && (
        <section role="tabpanel" className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Glossário Essencial para Iniciantes em Kali Linux
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {KALI_GLOSSARY.map((item) => (
                <div
                  key={item.term}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/35"
                >
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.term}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.shortDef}
                  </p>
                  <code className="mt-2 block rounded bg-slate-950 px-2.5 py-1.5 font-mono text-[11px] text-sky-300">
                    $ {item.example}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Resolução de Problemas Comuns no Kali Linux
            </h2>
            <div className="mt-4 space-y-3">
              {KALI_TROUBLESHOOTING.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-amber-200/90 bg-amber-50/45 p-4 text-xs dark:border-amber-900/50 dark:bg-amber-950/20"
                >
                  <div className="font-mono text-xs font-bold text-amber-950 dark:text-amber-200">
                    {row.symptom}
                  </div>
                  <p className="mt-1.5 text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-slate-900 dark:text-white">Causa provável: </strong>
                    {row.cause}
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    <strong className="font-semibold text-emerald-800 dark:text-emerald-400">Como resolver: </strong>
                    {row.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
