import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderGit2,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  ALERT_CASES,
  DETECTION_QUERIES,
  EMPTY_INCIDENT_REPORT,
  EXAMPLE_INCIDENT_REPORT,
  formatIncidentReportMarkdown,
  GITHUB_CHECKLIST,
  GITHUB_GITIGNORE,
  GITHUB_README_TEMPLATE,
  GITHUB_REPO_TREE,
  IncidentReportData,
  INVESTIGATION_QUESTIONS,
  LAB_COMPONENTS_LAB2,
  LAB_COMPONENTS_STEP1,
  LAB_HARDWARE_PROFILES,
  LAB_HARDWARE_PROFILES_LINUX,
  SAFE_SIMULATION_SCENARIOS,
  SECURITY_EVENTS_CATALOG,
  SETUP_COMMANDS,
  SETUP_COMMANDS_LAB2,
  SIEM_CONFIGS,
  SIEM_LAB_STEPS,
  SiemLabStepId,
  STEP1_CHECKLIST,
  STEP1_CHECKLIST_LAB2,
  USEFUL_DASHBOARD_PANELS,
  WINDOWS_AUDIT_POLICY_CMD,
} from '../data/siemLabData';
import { CodeBlock } from './CodeBlock';
import { SiemInstallTab } from './SiemInstallTab';

type MiniSocTabId = SiemLabStepId | 'install-siems';

interface SiemLabViewProps {
  onBackToDashboard: () => void;
}

const STORAGE_KEY = 'pj-science-mini-soc-lab-v1';

interface PersistedLabState {
  completedSteps: Partial<Record<SiemLabStepId, boolean>>;
  setupLabMode: 'lab1' | 'lab2';
  step1Checks: Record<number, boolean>;
  step1Lab2Checks: Record<number, boolean>;
  githubChecks: Record<number, boolean>;
  simDone: Record<string, boolean>;
  investigationAnswers: Record<string, Record<string, string>>;
  report: IncidentReportData;
}

const DEFAULT_STATE: PersistedLabState = {
  completedSteps: {},
  setupLabMode: 'lab1',
  step1Checks: {},
  step1Lab2Checks: {},
  githubChecks: {},
  simDone: {},
  investigationAnswers: {},
  report: EMPTY_INCIDENT_REPORT,
};

function loadState(): PersistedLabState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedLabState>;
    return {
      completedSteps: parsed.completedSteps ?? {},
      setupLabMode: parsed.setupLabMode === 'lab2' ? 'lab2' : 'lab1',
      step1Checks: parsed.step1Checks ?? {},
      step1Lab2Checks: parsed.step1Lab2Checks ?? {},
      githubChecks: parsed.githubChecks ?? {},
      simDone: parsed.simDone ?? {},
      investigationAnswers: parsed.investigationAnswers ?? {},
      report: { ...EMPTY_INCIDENT_REPORT, ...(parsed.report ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function SiemLabView({ onBackToDashboard }: SiemLabViewProps) {
  const [activeTab, setActiveTab] = useState<MiniSocTabId>('setup');
  const [state, setState] = useState<PersistedLabState>(() => loadState());

  // Local UI state
  const [siemTrack, setSiemTrack] = useState<'wazuh' | 'splunk'>('wazuh');
  const [logFilter, setLogFilter] = useState<string>('Todos');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(ALERT_CASES[0].id);
  const [selectedEventId, setSelectedEventId] = useState<string>(ALERT_CASES[0].timeline[2].id);
  const [eventQueryFilter, setEventQueryFilter] = useState('');
  const [showReference, setShowReference] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const isInstallTab = activeTab === 'install-siems';
  const activeStep: SiemLabStepId = isInstallTab ? 'setup' : activeTab;
  const currentIdx = SIEM_LAB_STEPS.findIndex((s) => s.id === activeStep);
  const currentMeta = SIEM_LAB_STEPS[currentIdx] ?? SIEM_LAB_STEPS[0];
  const completedCount = SIEM_LAB_STEPS.filter((s) => state.completedSteps[s.id]).length;
  const progressPct = Math.round((completedCount / SIEM_LAB_STEPS.length) * 100);

  const toggleStepDone = (id: SiemLabStepId) => {
    setState((prev) => ({
      ...prev,
      completedSteps: {
        ...prev.completedSteps,
        [id]: !prev.completedSteps[id],
      },
    }));
  };

  const activeCase = useMemo(
    () => ALERT_CASES.find((c) => c.id === selectedCaseId) ?? ALERT_CASES[0],
    [selectedCaseId],
  );

  const filteredTimeline = useMemo(() => {
    const q = eventQueryFilter.trim().toLowerCase();
    if (!q) return activeCase.timeline;
    return activeCase.timeline.filter(
      (ev) =>
        ev.eventId.toLowerCase().includes(q) ||
        ev.source.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q) ||
        ev.user.toLowerCase().includes(q),
    );
  }, [activeCase, eventQueryFilter]);

  const selectedEvent =
    activeCase.timeline.find((e) => e.id === selectedEventId) ?? activeCase.timeline[0];

  const filteredEventsCatalog = useMemo(() => {
    if (logFilter === 'Todos') return SECURITY_EVENTS_CATALOG;
    return SECURITY_EVENTS_CATALOG.filter((ev) => ev.category === logFilter);
  }, [logFilter]);

  const reportMarkdown = useMemo(() => formatIncidentReportMarkdown(state.report), [state.report]);

  const copyText = async (text: string, setFlag: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
      window.setTimeout(() => setFlag(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const downloadMarkdown = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleSelectCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    const found = ALERT_CASES.find((c) => c.id === caseId);
    if (found && found.timeline.length > 0) {
      setSelectedEventId(found.timeline[0].id);
    }
    setShowReference(false);
    setEventQueryFilter('');
  };

  const goStep = (id: MiniSocTabId) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb & Hero Header */}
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
            Projeto Prático · {completedCount} / {SIEM_LAB_STEPS.length} passos concluídos ({progressPct}%)
          </span>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <ShieldAlert className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Laboratório Dedicado · Fluxo Real de Analista SOC</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Build a Mini Security Operations Center (Mini SOC)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Objetivo direto: <strong className="text-slate-900 dark:text-white">recolher logs de segurança</strong>,{' '}
              <strong className="text-slate-900 dark:text-white">descobrir comportamento suspeito</strong>,{' '}
              <strong className="text-slate-900 dark:text-white">investigar alertas</strong> e{' '}
              <strong className="text-slate-900 dark:text-white">registar conclusões</strong> em relatórios
              profissionais e num repositório GitHub pronto para portfólio.
            </p>
          </div>

          {!isInstallTab ? (
            <button
              type="button"
              onClick={() => toggleStepDone(activeStep)}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                state.completedSteps[activeStep]
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-slate-900 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {state.completedSteps[activeStep]
                ? `Passo ${currentMeta.number} concluído`
                : `Marcar Passo ${currentMeta.number} como concluído`}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goStep('siem')}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Ir para Passo 03: Enviar Logs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 4-Stage SOC Analyst Workflow strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-4 dark:border-slate-800">
          {[
            { num: '1', label: 'Recolher logs', sub: 'Windows, Sysmon e Linux' },
            { num: '2', label: 'Descobrir ameaças', sub: 'SIEM, queries & regras' },
            { num: '3', label: 'Investigar alertas', sub: 'Timeline & 6 perguntas' },
            { num: '4', label: 'Registar achados', sub: 'Relatório + GitHub' },
          ].map((stage) => (
            <div
              key={stage.num}
              className="rounded-lg bg-slate-50 px-3 py-2.5 dark:bg-slate-800/60"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-blue-700 tabular-nums dark:text-blue-400">
                  0{stage.num}
                </span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  {stage.label}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">{stage.sub}</p>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Horizontal Step Navigator */}
      <nav
        aria-label="Passos do laboratório Mini SOC"
        className="flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900"
      >
        {SIEM_LAB_STEPS.map((step) => {
          const isActive = activeTab === step.id;
          const isDone = Boolean(state.completedSteps[step.id]);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => goStep(step.id)}
              aria-current={isActive ? 'step' : undefined}
              className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              <span className="font-mono text-[11px] tabular-nums opacity-80">{step.number}</span>
              <span>{step.shortTitle}</span>
              {isDone && (
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${isActive ? 'text-emerald-300' : 'text-emerald-600 dark:text-emerald-400'}`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}

        <span className="mx-1 my-1 w-px shrink-0 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

        <button
          type="button"
          onClick={() => goStep('install-siems')}
          aria-current={isInstallTab ? 'page' : undefined}
          className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            isInstallTab
              ? 'bg-blue-700 text-white dark:bg-blue-600 dark:text-white'
              : 'bg-blue-50 text-blue-800 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60'
          }`}
        >
          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Instalar Wazuh &amp; Splunk</span>
        </button>
      </nav>

      {/* Active Content */}
      {isInstallTab ? (
        <SiemInstallTab onGoToStep={(stepId) => goStep(stepId)} />
      ) : (
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="font-mono text-xs font-semibold uppercase tracking-wide text-blue-700 tabular-nums dark:text-blue-400">
            Step {currentMeta.number} de 07
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            {currentMeta.title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {currentMeta.goal}
          </p>
        </div>

        {/* ============== STEP 1: SETUP LAB ============== */}
        {activeStep === 'setup' && (() => {
          const isLab2 = state.setupLabMode === 'lab2';
          const activeHardware = isLab2 ? LAB_HARDWARE_PROFILES_LINUX : LAB_HARDWARE_PROFILES;
          const activeComponents = isLab2 ? LAB_COMPONENTS_LAB2 : LAB_COMPONENTS_STEP1;
          const activeChecklist = isLab2 ? STEP1_CHECKLIST_LAB2 : STEP1_CHECKLIST;
          const activeChecks = isLab2 ? state.step1Lab2Checks : state.step1Checks;

          return (
          <div className="space-y-6">
            {/* Clean Inline SVG Topology Diagram with Setup Lab 1 / Lab 2 Switcher */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {isLab2
                      ? 'Topologia Isolada — Setup Lab 2 (Linux + Linux SIEM)'
                      : 'Topologia Isolada — Setup Lab 1 (Windows + Linux SIEM)'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {isLab2
                      ? 'Opção 2 (alternativa leve): 1 VM Linux Endpoint dedicada + 1 VM Linux SIEM separada na rede Host-Only 192.168.56.0/24.'
                      : 'Opção 1 (padrão recomendado): VM Windows 10/11 Eval (+ Linux opcional) a enviar eventos para o SIEM em 192.168.56.0/24.'}
                  </p>
                </div>

                <div
                  className="inline-flex shrink-0 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
                  role="tablist"
                  aria-label="Escolher opção de topologia do Mini SOC"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!isLab2}
                    onClick={() => setState((prev) => ({ ...prev, setupLabMode: 'lab1' }))}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      !isLab2
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    Setup Lab 1 (Win + Linux)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isLab2}
                    onClick={() => setState((prev) => ({ ...prev, setupLabMode: 'lab2' }))}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isLab2
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    Setup Lab 2 (Linux + Linux)
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto">
                {!isLab2 ? (
                  <svg
                    viewBox="0 0 840 210"
                    role="img"
                    aria-label="Diagrama Setup Lab 1 com VM Windows, VM Linux opcional, rede isolada Host-Only e plataforma SIEM Wazuh ou Splunk"
                    className="mx-auto w-full min-w-[680px] max-w-4xl"
                  >
                    {/* Isolated network zone */}
                    <rect
                      x="10"
                      y="12"
                      width="820"
                      height="186"
                      rx="12"
                      className="fill-slate-50 stroke-slate-300 dark:fill-slate-800/40 dark:stroke-slate-700"
                      strokeDasharray="6 4"
                      strokeWidth="1.5"
                    />
                    <text
                      x="26"
                      y="34"
                      className="fill-slate-500 text-[11px] font-semibold dark:fill-slate-400"
                    >
                      SETUP LAB 1 · REDE ISOLADA HOST-ONLY · 192.168.56.0/24 (SEM BRIDGE PARA REDE PESSOAL)
                    </text>

                    {/* Windows VM */}
                    <rect
                      x="28"
                      y="54"
                      width="196"
                      height="62"
                      rx="8"
                      className="fill-white stroke-blue-500 dark:fill-slate-900 dark:stroke-blue-400"
                      strokeWidth="1.5"
                    />
                    <text x="42" y="78" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
                      VM Windows 10/11 Eval
                    </text>
                    <text x="42" y="96" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
                      192.168.56.10 · Sysmon + 4625/4688/4104
                    </text>

                    {/* Linux VM */}
                    <rect
                      x="28"
                      y="126"
                      width="196"
                      height="56"
                      rx="8"
                      className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500"
                      strokeWidth="1.5"
                    />
                    <text x="42" y="150" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
                      VM Linux (Ubuntu 24.04)
                    </text>
                    <text x="42" y="168" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
                      auth.log · sudo · auditd · opcional extra
                    </text>

                    {/* Arrows to SIEM */}
                    <line x1="224" y1="85" x2="298" y2="108" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
                    <line x1="224" y1="154" x2="298" y2="128" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
                    <polygon points="301,108 291,102 293,112" className="fill-blue-600 dark:fill-blue-400" />
                    <polygon points="301,128 293,124 291,134" className="fill-slate-500 dark:fill-slate-400" />
                    <text x="234" y="78" className="fill-blue-700 text-[9px] font-mono font-semibold dark:fill-blue-400">
                      Agente / UF
                    </text>

                    {/* SIEM Box */}
                    <rect
                      x="304"
                      y="66"
                      width="272"
                      height="104"
                      rx="10"
                      className="fill-slate-900 stroke-slate-900 dark:fill-blue-950 dark:stroke-blue-500"
                      strokeWidth="1.5"
                    />
                    <text x="322" y="95" className="fill-white text-[13px] font-bold">
                      SIEM (Wazuh ou Splunk)
                    </text>
                    <text x="322" y="115" className="fill-slate-300 text-[10px]">
                      192.168.56.20 · TLS / Porta 9997 ou 1514
                    </text>
                    <text x="322" y="136" className="fill-blue-300 text-[9.5px] font-mono">
                      Indexar → Pesquisar → Regras → Alertas
                    </text>
                    <text x="322" y="155" className="fill-slate-400 text-[9.5px]">
                      UI local: https://192.168.56.20 / :8000
                    </text>

                    {/* Arrow to Analyst */}
                    <line x1="576" y1="118" x2="622" y2="118" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
                    <polygon points="626,118 616,113 616,123" className="fill-emerald-600 dark:fill-emerald-400" />

                    {/* Analyst outputs */}
                    <rect
                      x="628"
                      y="54"
                      width="182"
                      height="128"
                      rx="8"
                      className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400"
                      strokeWidth="1.5"
                    />
                    <text x="644" y="79" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
                      Fluxo do Analista
                    </text>
                    <text x="644" y="102" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Caderno de investigação
                    </text>
                    <text x="644" y="122" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Triagem (6 perguntas)
                    </text>
                    <text x="644" y="142" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Relatório de incidente
                    </text>
                    <text x="644" y="162" className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-400">
                      • Repositório GitHub
                    </text>
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 840 210"
                    role="img"
                    aria-label="Diagrama Setup Lab 2 com 1 VM Linux Endpoint e 1 VM Linux SIEM dedicada em rede isolada Host-Only 192.168.56.0/24"
                    className="mx-auto w-full min-w-[680px] max-w-4xl"
                  >
                    {/* Isolated network zone */}
                    <rect
                      x="10"
                      y="12"
                      width="820"
                      height="186"
                      rx="12"
                      className="fill-slate-50 stroke-slate-300 dark:fill-slate-800/40 dark:stroke-slate-700"
                      strokeDasharray="6 4"
                      strokeWidth="1.5"
                    />
                    <text
                      x="26"
                      y="34"
                      className="fill-slate-500 text-[11px] font-semibold dark:fill-slate-400"
                    >
                      SETUP LAB 2 · REDE ISOLADA HOST-ONLY · 192.168.56.0/24 (SEM BRIDGE PARA REDE PESSOAL)
                    </text>

                    {/* VM Linux 1 - Endpoint */}
                    <rect
                      x="28"
                      y="66"
                      width="196"
                      height="104"
                      rx="8"
                      className="fill-white stroke-blue-500 dark:fill-slate-900 dark:stroke-blue-400"
                      strokeWidth="1.5"
                    />
                    <text x="42" y="92" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
                      VM Linux 1 (Endpoint)
                    </text>
                    <text x="42" y="111" className="fill-blue-700 text-[9.5px] font-mono font-semibold dark:fill-blue-400">
                      192.168.56.15 · Ubuntu 24.04
                    </text>
                    <text x="42" y="131" className="fill-slate-600 text-[9.5px] dark:fill-slate-300">
                      SSH · auth.log · sudo · cron
                    </text>
                    <text x="42" y="148" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
                      auditd (/etc/passwd, execve)
                    </text>

                    {/* Single clean arrow from Linux Endpoint to Linux SIEM */}
                    <line x1="224" y1="118" x2="298" y2="118" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
                    <polygon points="301,118 291,113 291,123" className="fill-blue-600 dark:fill-blue-400" />
                    <text x="261" y="106" textAnchor="middle" className="fill-blue-700 text-[9px] font-mono font-semibold dark:fill-blue-400">
                      Agente / UF
                    </text>
                    <text x="261" y="134" textAnchor="middle" className="fill-slate-500 text-[8.5px] font-mono dark:fill-slate-400">
                      1514 / 9997
                    </text>

                    {/* VM Linux 2 - Dedicated SIEM Box */}
                    <rect
                      x="304"
                      y="66"
                      width="272"
                      height="104"
                      rx="10"
                      className="fill-slate-900 stroke-slate-900 dark:fill-blue-950 dark:stroke-blue-500"
                      strokeWidth="1.5"
                    />
                    <text x="322" y="95" className="fill-white text-[13px] font-bold">
                      VM Linux 2 (SIEM Dedicado)
                    </text>
                    <text x="322" y="115" className="fill-slate-300 text-[10px]">
                      192.168.56.20 · Wazuh 4.x ou Splunk
                    </text>
                    <text x="322" y="136" className="fill-blue-300 text-[9.5px] font-mono">
                      Indexar → Pesquisar → Regras → Alertas
                    </text>
                    <text x="322" y="155" className="fill-slate-400 text-[9.5px]">
                      UFW: aceita ingestão apenas de .15
                    </text>

                    {/* Arrow to Analyst */}
                    <line x1="576" y1="118" x2="622" y2="118" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
                    <polygon points="626,118 616,113 616,123" className="fill-emerald-600 dark:fill-emerald-400" />

                    {/* Analyst outputs */}
                    <rect
                      x="628"
                      y="54"
                      width="182"
                      height="128"
                      rx="8"
                      className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400"
                      strokeWidth="1.5"
                    />
                    <text x="644" y="79" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
                      Fluxo do Analista
                    </text>
                    <text x="644" y="102" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Caderno de investigação
                    </text>
                    <text x="644" y="122" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Triagem (6 perguntas)
                    </text>
                    <text x="644" y="142" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                      • Relatório de incidente
                    </text>
                    <text x="644" y="162" className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-400">
                      • Repositório GitHub
                    </text>
                  </svg>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Precisa de ajuda passo a passo para instalar e ligar o Wazuh ou o Splunk nas suas VMs?
                </p>
                <button
                  type="button"
                  onClick={() => goStep('install-siems')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
                >
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir guia de instalação Wazuh &amp; Splunk
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Hardware profiles */}
            <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {activeHardware.map((prof) => (
                <div
                  key={prof.name}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center gap-2">
                    <Server className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {prof.name}
                    </h3>
                  </div>
                  <dl className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">RAM: </dt>
                      <dd className="inline tabular-nums">{prof.ram}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">CPU: </dt>
                      <dd className="inline">{prof.cpu}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-900 dark:text-white">Disco: </dt>
                      <dd className="inline tabular-nums">{prof.disk}</dd>
                    </div>
                    <div className="pt-1 text-slate-600 dark:text-slate-400">{prof.stack}</div>
                  </dl>
                  <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    {prof.note}
                  </p>
                </div>
              ))}
            </section>

            {/* Component Table */}
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {isLab2
                    ? 'Inventário Mínimo — Setup Lab 2 (Linux + Linux SIEM)'
                    : 'Inventário Mínimo — Setup Lab 1 (Windows + Linux SIEM)'}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-2.5 font-semibold">Componente</th>
                      <th className="px-4 py-2.5 font-semibold">Ferramenta sugerida</th>
                      <th className="px-4 py-2.5 font-semibold">Rede</th>
                      <th className="px-4 py-2.5 font-semibold">Papel no Mini SOC</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {activeComponents.map((row) => (
                      <tr key={row.component} className="align-top">
                        <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                          {row.component}
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.tool}</td>
                        <td className="px-4 py-3 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                          {row.network}
                        </td>
                        <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Commands */}
            {!isLab2 ? (
              <div className="space-y-4">
                <CodeBlock
                  title="1. Rede Isolada Host-Only (VirtualBox)"
                  language="bash"
                  code={SETUP_COMMANDS.virtualboxNet}
                  explanation="Garante que o tráfego de simulação nunca sai para a tua rede doméstica ou corporativa."
                />
                <CodeBlock
                  title="2. Instalar Sysmon na VM Windows (PowerShell Admin)"
                  language="powershell"
                  code={SETUP_COMMANDS.sysmonInstall}
                  explanation="Adiciona visibilidade de hashes SHA256, árvore de processos (ParentImage) e ligações de rede."
                />
                <CodeBlock
                  title="3. Ativar auditd na VM Linux (Ubuntu Server)"
                  language="bash"
                  code={SETUP_COMMANDS.linuxAuditSetup}
                  explanation="Regista alterações em /etc/passwd, /etc/shadow, sudoers e execuções de utilizadores."
                />
                <CodeBlock
                  title="4. Template do Caderno de Investigação (caderno-lab.md)"
                  language="text"
                  code={SETUP_COMMANDS.notebookTemplate}
                  explanation="Cria o hábito profissional de documentar snapshots, timestamps UTC e hipóteses."
                />
              </div>
            ) : (
              <div className="space-y-4">
                <CodeBlock
                  title="1. Rede Isolada Host-Only (VirtualBox)"
                  language="bash"
                  code={SETUP_COMMANDS.virtualboxNet}
                  explanation="Mesma rede Host-Only 192.168.56.0/24: atribua .15 à VM Linux Endpoint e .20 à VM Linux SIEM."
                />
                <CodeBlock
                  title="2. VM Linux 1 (Endpoint 192.168.56.15) — SSH, rsyslog e auditd"
                  language="bash"
                  code={SETUP_COMMANDS_LAB2.linuxEndpointNetAndAudit}
                  explanation="Monitoriza alterações de contas, sudoers, persistência cron e execução de comandos de utilizadores."
                />
                <CodeBlock
                  title="3. VM Linux 2 (SIEM 192.168.56.20) — Firewall UFW estrita"
                  language="bash"
                  code={SETUP_COMMANDS_LAB2.linuxSiemFirewall}
                  explanation="Permite ingestão (1514/1515 Wazuh ou 9997 Splunk) exclusivamente a partir da VM Endpoint .15."
                />
                <CodeBlock
                  title="4. Testar conectividade Endpoint → SIEM e evento auth.log"
                  language="bash"
                  code={SETUP_COMMANDS_LAB2.linuxConnectivityTest}
                  explanation="Confirma alcance de rede, porta aberta e gera um log identificável antes de ligar o agente."
                />
                <CodeBlock
                  title="5. Template do Caderno de Investigação (caderno-lab2.md)"
                  language="text"
                  code={SETUP_COMMANDS_LAB2.notebookTemplateLab2}
                  explanation="Regista snapshots limpos de ambas as VMs Linux, timestamps UTC e conclusões."
                />
              </div>
            )}

            {/* Interactive Setup Checklist */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {isLab2
                    ? 'Checklist de Prontidão — Setup Lab 2 (Linux + Linux)'
                    : 'Checklist de Prontidão — Setup Lab 1 (Win + Linux)'}
                </h3>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Object.values(activeChecks).filter(Boolean).length} / {activeChecklist.length}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {activeChecklist.map((item, idx) => (
                  <li key={idx}>
                    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60">
                      <input
                        type="checkbox"
                        checked={Boolean(activeChecks[idx])}
                        onChange={() =>
                          setState((prev) =>
                            isLab2
                              ? {
                                  ...prev,
                                  step1Lab2Checks: {
                                    ...prev.step1Lab2Checks,
                                    [idx]: !prev.step1Lab2Checks[idx],
                                  },
                                }
                              : {
                                  ...prev,
                                  step1Checks: {
                                    ...prev.step1Checks,
                                    [idx]: !prev.step1Checks[idx],
                                  },
                                },
                          )
                        }
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className={activeChecks[idx] ? 'line-through opacity-70' : ''}>
                        {item}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          );
        })()}

        {/* ============== STEP 2: GATHER SECURITY LOGS ============== */}
        {activeStep === 'logs' && (
          <div className="space-y-6">
            <CodeBlock
              title="Ativar Auditoria Essencial no Windows (Event IDs 4624, 4625, 4688+CmdLine, 4720/4732, 4104)"
              language="powershell"
              code={WINDOWS_AUDIT_POLICY_CMD}
              explanation="Por omissão o Windows não regista CommandLine no 4688 nem Script Block Logging (4104). Execute este script numa VM isolada antes de recolher logs."
            />

            {/* Category filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar categoria de eventos">
              {['Todos', 'Autenticação', 'Falha Login', 'Processos', 'Contas', 'Rede / Script'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setLogFilter(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    logFilter === cat
                      ? 'bg-slate-900 text-white dark:bg-blue-600'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredEventsCatalog.map((ev) => (
                <article
                  key={ev.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                          {ev.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.category}</span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                        {ev.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {ev.whyItMatters}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Campos essenciais a ler
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-800 dark:text-slate-200">
                        {ev.keyFields.map((f) => (
                          <code
                            key={f}
                            className="rounded bg-white px-1.5 py-0.5 border border-slate-200 dark:border-slate-700 dark:bg-slate-900"
                          >
                            {f}
                          </code>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg bg-amber-50/70 p-3 dark:bg-amber-950/25">
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                        Normal vs. Suspeito
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {ev.normalVsSuspicious}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <CodeBlock
                      title={`Amostra de log — ${ev.code}`}
                      language={ev.platform === 'Linux' ? 'text' : 'json'}
                      code={ev.sampleLog}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ============== STEP 3: SEND LOGS TO SIEM ============== */}
        {activeStep === 'siem' && (
          <div className="space-y-6">
            {/* Wazuh vs Splunk toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Escolha a sua plataforma SIEM de ingestão
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Alterne entre Wazuh (open-source, gratuito sem limite de volume) e Splunk Universal Forwarder.{' '}
                  <button
                    type="button"
                    onClick={() => goStep('install-siems')}
                    className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Ver guia completo de instalação →
                  </button>
                </p>
              </div>
              <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => setSiemTrack('wazuh')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    siemTrack === 'wazuh'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Wazuh 4.x (Docker)
                </button>
                <button
                  type="button"
                  onClick={() => setSiemTrack('splunk')}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    siemTrack === 'splunk'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Splunk Enterprise
                </button>
              </div>
            </div>

            {siemTrack === 'wazuh' ? (
              <div className="space-y-4">
                <CodeBlock
                  title="Subir Wazuh Single-Node (Docker Compose na VM Ubuntu 192.168.56.20)"
                  language="bash"
                  code={SIEM_CONFIGS.wazuhDocker}
                />
                <CodeBlock
                  title="Agente Windows — ossec.conf (Security + Sysmon + PowerShell 4104)"
                  language="text"
                  code={SIEM_CONFIGS.wazuhAgentWindows}
                />
                <CodeBlock
                  title="Regras de Deteção Customizadas — local_rules.xml"
                  language="text"
                  code={SIEM_CONFIGS.wazuhLocalRule}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <CodeBlock
                  title="Splunk Universal Forwarder — inputs.conf & outputs.conf (Windows VM)"
                  language="ini"
                  code={SIEM_CONFIGS.splunkInputs}
                  explanation="Permite recolher apenas Event IDs relevantes para poupar a quota diária de 500 MB da licença Free/Trial."
                />
              </div>
            )}

            {/* Side-by-side Detection Rules */}
            <section className="space-y-4">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Pesquisas & Regras de Deteção (SPL · Wazuh · Sigma)
              </h3>
              {DETECTION_QUERIES.map((rule) => (
                <article
                  key={rule.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {rule.title}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {rule.mitre} · Severidade {rule.severity}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {rule.whyUseful}
                  </p>
                  <div className="mt-3 space-y-3">
                    <CodeBlock
                      title="Query Splunk (SPL)"
                      language="text"
                      code={rule.splunkSpl}
                    />
                    <CodeBlock
                      title="Filtro Wazuh Dashboards (DQL / OpenSearch)"
                      language="text"
                      code={rule.wazuhQuery}
                    />
                    <CodeBlock
                      title="Regra Sigma (YAML agnóstico de SIEM)"
                      language="yaml"
                      code={rule.sigmaYaml}
                    />
                  </div>
                </article>
              ))}
            </section>

            {/* Useful vs Vanity Dashboards */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                4 Painéis de Dashboard Úteis (Evitar Dashboards Decorativos)
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                {USEFUL_DASHBOARD_PANELS.map((p) => (
                  <div key={p.title} className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-800/50">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{p.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {p.purpose}
                    </p>
                    <p className="mt-1.5 text-[11px] text-amber-800 dark:text-amber-300">
                      Evitar: {p.avoid}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ============== STEP 4: SAFELY GENERATE SUSPICIOUS ACTIVITY ============== */}
        {activeStep === 'simulate' && (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <div>
                <strong className="font-semibold">Regra absoluta de segurança:</strong> execute estas simulações{' '}
                <strong>exclusivamente</strong> nas VMs isoladas do laboratório (rede Host-Only, com snapshot limpo).
                Nunca execute comandos de teste de segurança no teu computador pessoal ou em sistemas de produção.
                Todos os exemplos abaixo são 100% não destrutivos e incluem limpeza imediata.
              </div>
            </div>

            {SAFE_SIMULATION_SCENARIOS.map((sc) => {
              const done = Boolean(state.simDone[sc.id]);
              return (
                <article
                  key={sc.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
                          {sc.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{sc.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{sc.mitre}</span>
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                        {sc.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setState((prev) => ({
                          ...prev,
                          simDone: { ...prev.simDone, [sc.id]: !prev.simDone[sc.id] },
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        done
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                          : 'border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {done ? 'Testado no Lab' : 'Marcar como testado'}
                    </button>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {sc.whatItSimulates}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Eventos esperados:</strong>{' '}
                    <span className="font-mono">{sc.expectedEvents.join(' · ')}</span>
                  </p>

                  <div className="mt-3 space-y-3">
                    <CodeBlock
                      title={`Execução segura — ${sc.code}`}
                      language={sc.platform.startsWith('Linux') ? 'bash' : 'powershell'}
                      code={sc.command}
                    />
                    <CodeBlock
                      title="Limpeza obrigatória após validar no SIEM"
                      language={sc.platform.startsWith('Linux') ? 'bash' : 'powershell'}
                      code={sc.cleanupCommand}
                    />
                  </div>

                  <div className="mt-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      O que verificar no SIEM
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {sc.whatToVerifyInSiem.map((line, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ============== STEP 5: EXAMINE THE ALERT (INTERACTIVE) ============== */}
        {activeStep === 'investigate' && (
          <div className="space-y-6">
            {/* Case Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {ALERT_CASES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectCase(c.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeCase.id === c.id
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {c.alertName.split(' ').slice(0, 5).join(' ')}…
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowReference((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 transition-colors hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
              >
                {showReference ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showReference ? 'Ocultar Análise de Referência' : 'Ver Análise de Referência'}
              </button>
            </div>

            {/* Alert Briefing */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-bold text-red-700 dark:text-red-400">
                  Severidade {activeCase.severity}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeCase.ruleId}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeCase.detectedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{activeCase.mitre}</span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {activeCase.alertName}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{activeCase.briefing}</p>
            </div>

            {/* Two-column Workbench: Timeline + Inspector */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={eventQueryFilter}
                    onChange={(e) => setEventQueryFilter(e.target.value)}
                    placeholder="Filtrar timeline por Event ID, utilizador, texto..."
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>

                <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                  {filteredTimeline.map((ev) => {
                    const isSel = selectedEvent.id === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelectedEventId(ev.id)}
                        className={`flex w-full items-start gap-3 p-3.5 text-left transition-colors ${
                          isSel
                            ? 'bg-blue-50/80 dark:bg-blue-950/35'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="shrink-0 font-mono text-[11px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                          {ev.time}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span
                              className={`font-mono font-bold ${
                                ev.severity === 'high'
                                  ? 'text-red-700 dark:text-red-400'
                                  : ev.severity === 'medium'
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {ev.eventId}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="text-slate-500 dark:text-slate-400">{ev.source}</span>
                          </div>
                          <p className="mt-0.5 text-xs leading-snug text-slate-800 dark:text-slate-200">
                            {ev.summary}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                  {filteredTimeline.length === 0 && (
                    <div className="p-4 text-center text-xs text-slate-500">
                      Nenhum evento corresponde ao filtro.
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Detalhe do Evento Selecionado
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                    {selectedEvent.eventId} · {selectedEvent.time}
                  </div>
                  <dl className="mt-3 space-y-1.5 text-xs">
                    <div>
                      <dt className="inline font-semibold text-slate-600 dark:text-slate-400">Host: </dt>
                      <dd className="inline font-mono text-slate-900 dark:text-slate-100">{selectedEvent.host}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-600 dark:text-slate-400">Utilizador: </dt>
                      <dd className="inline font-mono text-slate-900 dark:text-slate-100">{selectedEvent.user}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-slate-600 dark:text-slate-400">Processo: </dt>
                      <dd className="inline break-all font-mono text-slate-900 dark:text-slate-100">
                        {selectedEvent.process}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-3">
                    <CodeBlock
                      title="Campos brutos (JSON)"
                      language="json"
                      code={JSON.stringify(selectedEvent.raw, null, 2)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Investigation Questions */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                As 6 Perguntas Essenciais de Investigação (guardadas automaticamente)
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {INVESTIGATION_QUESTIONS.map((q) => {
                  const val = state.investigationAnswers[activeCase.id]?.[q.key] ?? '';
                  return (
                    <div key={q.key} className="space-y-1.5">
                      <label
                        htmlFor={`inv-${activeCase.id}-${q.key}`}
                        className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        <span className="mr-1.5 font-mono text-blue-700 tabular-nums dark:text-blue-400">
                          {q.num}.
                        </span>
                        {q.label}
                      </label>
                      <textarea
                        id={`inv-${activeCase.id}-${q.key}`}
                        rows={2}
                        value={val}
                        onChange={(e) =>
                          setState((prev) => ({
                            ...prev,
                            investigationAnswers: {
                              ...prev.investigationAnswers,
                              [activeCase.id]: {
                                ...(prev.investigationAnswers[activeCase.id] ?? {}),
                                [q.key]: e.target.value,
                              },
                            },
                          }))
                        }
                        placeholder="Regista a tua observação com base nos logs..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900"
                      />
                      {showReference && (
                        <div className="rounded-md bg-emerald-50 p-2.5 text-[11px] leading-relaxed text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
                          <strong className="font-semibold">Referência:</strong>{' '}
                          {activeCase.referenceAnswers[q.key]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ============== STEP 6: INCIDENT REPORT ============== */}
        {activeStep === 'report' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <FileText className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <span>Guardado localmente automaticamente. Exporta em Markdown para o teu GitHub.</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, report: EXAMPLE_INCIDENT_REPORT }))}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  Carregar Exemplo Completo
                </button>
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, report: EMPTY_INCIDENT_REPORT }))}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Limpar
                </button>
                <button
                  type="button"
                  onClick={() => copyText(reportMarkdown, setCopiedReport)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copiedReport ? 'Copiado!' : 'Copiar .md'}
                </button>
                <button
                  type="button"
                  onClick={() => downloadMarkdown('INC-001-mini-soc-report.md', reportMarkdown)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Descarregar .md
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Nome do alerta
                    </label>
                    <input
                      type="text"
                      value={state.report.alertName}
                      onChange={(e) =>
                        setState((p) => ({ ...p, report: { ...p.report, alertName: e.target.value } }))
                      }
                      placeholder="Ex.: PowerShell EncodedCommand"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Hora de deteção (UTC)
                    </label>
                    <input
                      type="text"
                      value={state.report.detectionTime}
                      onChange={(e) =>
                        setState((p) => ({ ...p, report: { ...p.report, detectionTime: e.target.value } }))
                      }
                      placeholder="2026-12-28T10:25:14Z"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Anfitrião afetado (Host)
                    </label>
                    <input
                      type="text"
                      value={state.report.affectedHost}
                      onChange={(e) =>
                        setState((p) => ({ ...p, report: { ...p.report, affectedHost: e.target.value } }))
                      }
                      placeholder="WIN11-LAB01 (192.168.56.10)"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Utilizador envolvido
                    </label>
                    <input
                      type="text"
                      value={state.report.userInvolved}
                      onChange={(e) =>
                        setState((p) => ({ ...p, report: { ...p.report, userInvolved: e.target.value } }))
                      }
                      placeholder="Ex.: analista"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Classificação / Veredito
                  </label>
                  <select
                    value={state.report.verdict}
                    onChange={(e) =>
                      setState((p) => ({
                        ...p,
                        report: { ...p.report, verdict: e.target.value as IncidentReportData['verdict'] },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Verdadeiro Positivo (Simulação Lab)">Verdadeiro Positivo (Simulação Lab)</option>
                    <option value="Verdadeiro Positivo (Incidente Real)">Verdadeiro Positivo (Incidente Real)</option>
                    <option value="Falso Positivo">Falso Positivo</option>
                    <option value="Benigno / Autorizado">Benigno / Autorizado</option>
                  </select>
                </div>

                {(
                  [
                    ['correlatedEvidence', 'Evidências de logs correlacionados', 4],
                    ['investigationSteps', 'Passos da investigação', 4],
                    ['results', 'Resultados', 2],
                    ['conclusion', 'Conclusão', 2],
                    ['nextRecommendedStep', 'Próximo passo recomendado', 3],
                  ] as const
                ).map(([field, label, rows]) => (
                  <div key={field}>
                    <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {label}
                    </label>
                    <textarea
                      rows={rows}
                      value={state.report[field]}
                      onChange={(e) =>
                        setState((p) => ({ ...p, report: { ...p.report, [field]: e.target.value } }))
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                ))}
              </div>

              {/* Live Markdown preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Pré-visualização Markdown (pronta para `reports/INC-001.md`)
                  </h3>
                </div>
                <CodeBlock
                  title="INC-001-mini-soc-report.md"
                  language="text"
                  code={reportMarkdown}
                />
              </div>
            </div>
          </div>
        )}

        {/* ============== STEP 7: GITHUB PORTFOLIO ============== */}
        {activeStep === 'github' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <FolderGit2 className="h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    Estrutura Recomendada do Repositório GitHub
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(GITHUB_README_TEMPLATE, setCopiedReadme)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copiedReadme ? 'README copiado!' : 'Copiar README.md'}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadMarkdown('README.md', GITHUB_README_TEMPLATE)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Descarregar README.md
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <CodeBlock
                  title="Árvore de ficheiros — soc-siem-lab-portfolio/"
                  language="text"
                  code={GITHUB_REPO_TREE}
                />
              </div>
            </div>

            <CodeBlock
              title="Template profissional — README.md"
              language="text"
              code={GITHUB_README_TEMPLATE}
              explanation="Mostra rapidamente a recrutadores e avaliadores o que construíste, a arquitetura, a lógica de deteção e as provas reais de investigação."
            />

            <CodeBlock
              title=".gitignore obrigatório (protege dados pessoais, .evtx e credenciais)"
              language="text"
              code={GITHUB_GITIGNORE}
            />

            {/* Publication checklist */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Checklist Antes de Publicar no GitHub
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Object.values(state.githubChecks).filter(Boolean).length} / {GITHUB_CHECKLIST.length}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {GITHUB_CHECKLIST.map((item, idx) => (
                  <li key={idx}>
                    <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60">
                      <input
                        type="checkbox"
                        checked={Boolean(state.githubChecks[idx])}
                        onChange={() =>
                          setState((prev) => ({
                            ...prev,
                            githubChecks: { ...prev.githubChecks, [idx]: !prev.githubChecks[idx] },
                          }))
                        }
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className={state.githubChecks[idx] ? 'line-through opacity-70' : ''}>
                        {item}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Bottom Prev / Next Step Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => goStep(SIEM_LAB_STEPS[currentIdx - 1].id)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {currentIdx > 0 ? `Passo ${SIEM_LAB_STEPS[currentIdx - 1].number}: ${SIEM_LAB_STEPS[currentIdx - 1].shortTitle}` : 'Início'}
          </button>

          <button
            type="button"
            onClick={() => toggleStepDone(activeStep)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            {state.completedSteps[activeStep] ? 'Desmarcar conclusão' : 'Marcar passo concluído'}
          </button>

          <button
            type="button"
            disabled={currentIdx === SIEM_LAB_STEPS.length - 1}
            onClick={() => goStep(SIEM_LAB_STEPS[currentIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {currentIdx < SIEM_LAB_STEPS.length - 1
              ? `Passo ${SIEM_LAB_STEPS[currentIdx + 1].number}: ${SIEM_LAB_STEPS[currentIdx + 1].shortTitle}`
              : 'Fim do Laboratório'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
      )}
    </div>
  );
}
