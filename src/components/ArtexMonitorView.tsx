import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Clock,
  Database,
  ExternalLink,
  Globe,
  Pause,
  Play,
  Radar,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  ARTEX_BASELINE_UPDATED,
  ARTEX_CREDIBLE_SOURCES,
  ARTEX_CVES_MATRIX,
  ARTEX_DATA_ACCESSED_BREAKDOWN,
  ARTEX_DEFENSE_CHECKLIST,
  ARTEX_FORKS_ECOSYSTEM,
  ARTEX_GLOBAL_INCIDENTS,
  ARTEX_KEY_METRICS,
} from '../data/artexIntelData';

import { ArtexManualTab } from './ArtexManualTab';

interface ArtexMonitorViewProps {
  onBackToDashboard: () => void;
}

type MonitorTab = 'live' | 'incidents' | 'data-vectors' | 'cves' | 'sources' | 'manual';

interface LiveHighlight {
  title: string;
  target: string;
  sector: string;
  howExecuted: string;
  dataAccessed: string;
  dateLabel: string;
  sourceName: string;
}

interface LiveSource {
  url: string;
  title: string;
}

interface ArtexLiveResponse {
  updatedAt: string;
  nextRefreshAt: string;
  sourceMode: 'live' | 'cached' | 'unconfigured' | 'error';
  model: string;
  summary: string;
  highlights: LiveHighlight[];
  sources: LiveSource[];
  notice?: string;
  error?: string;
}

interface LiveHistoryEntry {
  updatedAt: string;
  sourceMode: ArtexLiveResponse['sourceMode'];
  summary: string;
  highlightsCount: number;
  sourcesCount: number;
}

const REFRESH_INTERVAL_SEC = 5 * 60; // 300 seconds (5 minutes)
const CHECKLIST_KEY = 'pj-science-artex-defense-checks-v1';
const HISTORY_KEY = 'pj-science-artex-live-history-v1';

function formatCountdown(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatUtcTimestamp(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return `${d.toISOString().replace('T', ' ').slice(0, 19)} UTC`;
  } catch {
    return iso;
  }
}

export function ArtexMonitorView({ onBackToDashboard }: ArtexMonitorViewProps) {
  const [activeTab, setActiveTab] = useState<MonitorTab>('live');
  const [liveData, setLiveData] = useState<ArtexLiveResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(REFRESH_INTERVAL_SEC);

  // Filters for global incident table
  const [sectorFilter, setSectorFilter] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Persisted defense checklist & session history
  const [defenseChecks, setDefenseChecks] = useState<Record<number, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_KEY);
      return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [history, setHistory] = useState<LiveHistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? (JSON.parse(raw) as LiveHistoryEntry[]) : [];
    } catch {
      return [];
    }
  });

  const loadingRef = useRef(false);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(defenseChecks));
    } catch {
      // ignore storage errors
    }
  }, [defenseChecks]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 12)));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  const fetchIntel = useCallback(async (forceRefresh: boolean) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setFetchErr(null);
    try {
      const res = await fetch(forceRefresh ? '/api/artex/intel/refresh' : '/api/artex/intel', {
        method: forceRefresh ? 'POST' : 'GET',
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as ArtexLiveResponse;
      setLiveData(data);
      setSecondsLeft(REFRESH_INTERVAL_SEC);

      if (data.sourceMode === 'live' && data.summary) {
        setHistory((prev) => {
          if (prev[0]?.updatedAt === data.updatedAt) return prev;
          const entry: LiveHistoryEntry = {
            updatedAt: data.updatedAt,
            sourceMode: data.sourceMode,
            summary: data.summary,
            highlightsCount: data.highlights.length,
            sourcesCount: data.sources.length,
          };
          return [entry, ...prev].slice(0, 12);
        });
      }
    } catch (err) {
      setFetchErr(
        err instanceof Error
          ? `Falha ao contactar o servidor de inteligência (${err.message}). A mostrar a base verificada.`
          : 'Falha ao contactar o servidor de inteligência.',
      );
      setSecondsLeft(REFRESH_INTERVAL_SEC);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []);

  // Initial load on mount
  useEffect(() => {
    void fetchIntel(false);
  }, [fetchIntel]);

  // 1-second countdown + automatic fetch every 5 minutes (300s)
  useEffect(() => {
    if (!autoRefresh) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void fetchIntel(false);
          return REFRESH_INTERVAL_SEC;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [autoRefresh, fetchIntel]);

  const sectors = useMemo(
    () => ['Todos', ...Array.from(new Set(ARTEX_GLOBAL_INCIDENTS.map((i) => i.sector)))],
    [],
  );

  const filteredIncidents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ARTEX_GLOBAL_INCIDENTS.filter((inc) => {
      if (sectorFilter !== 'Todos' && inc.sector !== sectorFilter) return false;
      if (!q) return true;
      return (
        inc.target.toLowerCase().includes(q) ||
        inc.region.toLowerCase().includes(q) ||
        inc.actor.toLowerCase().includes(q) ||
        inc.howExecuted.toLowerCase().includes(q) ||
        inc.dataAccessed.toLowerCase().includes(q) ||
        inc.mitre.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [sectorFilter, searchTerm]);

  const sourceStatusMeta = useMemo(() => {
    if (fetchErr || liveData?.sourceMode === 'error') {
      return {
        label: 'Base Verificada (sem ligação live)',
        cls: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
      };
    }
    if (liveData?.sourceMode === 'live') {
      return {
        label: 'LIVE · Pesquisa Web Ativa',
        cls: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
      };
    }
    if (liveData?.sourceMode === 'cached') {
      return {
        label: 'Cache Servidor (< 5 min)',
        cls: 'border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-300',
      };
    }
    if (liveData?.sourceMode === 'unconfigured') {
      return {
        label: 'Base Verificada (Live requer chave no servidor)',
        cls: 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
      };
    }
    return {
      label: 'A consultar fontes...',
      cls: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    };
  }, [fetchErr, liveData?.sourceMode]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Header & Live 5-Min Refresh Bar */}
      <header className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar ao Dashboard
          </button>

          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold ${sourceStatusMeta.cls}`}
          >
            <Radar className="h-3.5 w-3.5" aria-hidden="true" />
            {sourceStatusMeta.label}
          </span>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Monitor Global ARTEX (Atualização 5 em 5 min)
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Dossiê dedicado ao framework ofensivo agêntico <strong className="text-slate-900 dark:text-white">ARTEX</strong>:
              ataques documentados no mundo inteiro, alvos atingidos, vetores e técnicas utilizadas, dados acedidos/exfiltrados,
              CVEs e fontes institucionais credíveis com atualização automática a cada 5 minutos.
            </p>
          </div>

          {/* 5-min control cluster */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>Próxima: {autoRefresh ? formatCountdown(secondsLeft) : 'Pausado'}</span>
            </div>
            <button
              type="button"
              onClick={() => setAutoRefresh((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              aria-label={autoRefresh ? 'Pausar atualização automática' : 'Retomar atualização automática'}
            >
              {autoRefresh ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {autoRefresh ? 'Pausar' : 'Retomar'}
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void fetchIntel(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
              {loading ? 'A pesquisar...' : 'Atualizar Agora'}
            </button>
          </div>
        </div>

        {/* Timestamps */}
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-500 tabular-nums dark:border-slate-800 dark:text-slate-400">
          <span>Base verificada: {ARTEX_BASELINE_UPDATED}</span>
          {liveData?.updatedAt && <span>Última verificação live: {formatUtcTimestamp(liveData.updatedAt)}</span>}
          <span>Intervalo: 5 min (cache partilhado no servidor)</span>
        </div>

        {/* Key documented metrics */}
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {ARTEX_KEY_METRICS.map((m) => (
            <div key={m.label} className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-800/60">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{m.label}</div>
              <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {m.value}
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-300">{m.detail}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Sub-navigation */}
      <nav
        aria-label="Secções do Monitor ARTEX"
        className="flex gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900"
      >
        {(
          [
            ['live', 'Feed Live (5 min)', Radar],
            ['incidents', `Ataques & Alvos (${ARTEX_GLOBAL_INCIDENTS.length})`, Globe],
            ['data-vectors', 'Dados Acedidos & Vetores', Database],
            ['cves', `CVEs & Variantes (${ARTEX_CVES_MATRIX.length})`, ShieldAlert],
            ['sources', `Fontes & Defesa (${ARTEX_CREDIBLE_SOURCES.length})`, ShieldCheck],
          ] as const
        ).map(([id, label, Icon]) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}

        <span className="mx-1 my-1 w-px shrink-0 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setActiveTab('manual')}
          aria-current={activeTab === 'manual' ? 'page' : undefined}
          className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
            activeTab === 'manual'
              ? 'bg-blue-700 text-white dark:bg-blue-600 dark:text-white'
              : 'bg-blue-50 text-blue-800 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Manual Local (Instalar &amp; Usar)</span>
        </button>
      </nav>

      {/* Notice banner if live search unconfigured or errored */}
      {(fetchErr || liveData?.notice || liveData?.error) && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div>
            {fetchErr || liveData?.error || liveData?.notice}{' '}
            <strong>Nota de rigor:</strong> a plataforma nunca simula alertas nem inventa ataques.
            Os separadores abaixo exibem os incidentes, CVEs e fontes reais verificadas até{' '}
            <span className="font-mono">{ARTEX_BASELINE_UPDATED}</span>.
          </div>
        </div>
      )}

      {/* ============== TAB 1: LIVE FEED ============== */}
      {activeTab === 'live' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Síntese Web em Tempo Real (Google Search Grounding)
              </h2>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {liveData?.sources.length ?? 0} citações verificadas
              </span>
            </div>

            {liveData?.summary ? (
              <div className="mt-3 space-y-4">
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {liveData.summary}
                </p>

                {liveData.highlights.length > 0 && (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {liveData.highlights.map((item, idx) => (
                      <article
                        key={`${item.title}-${idx}`}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-blue-700 dark:text-blue-400">
                            {item.sector}
                          </span>
                          <span>·</span>
                          <span className="font-mono">{item.dateLabel}</span>
                          <span>·</span>
                          <span>{item.sourceName}</span>
                        </div>
                        <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                        <dl className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          <div>
                            <dt className="inline font-semibold text-slate-900 dark:text-white">Alvo: </dt>
                            <dd className="inline">{item.target}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-slate-900 dark:text-white">Como foi feito: </dt>
                            <dd className="inline">{item.howExecuted}</dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-slate-900 dark:text-white">Dados acedidos: </dt>
                            <dd className="inline">{item.dataAccessed}</dd>
                          </div>
                        </dl>
                      </article>
                    ))}
                  </div>
                )}

                {liveData.sources.length > 0 && (
                  <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Fontes web citadas nesta atualização
                    </div>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {liveData.sources.map((src) => (
                        <li key={src.url}>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-blue-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400"
                          >
                            <span className="max-w-[220px] truncate">{src.title}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Panorama consolidado da base verificada ({ARTEX_BASELINE_UPDATED}): o ARTEX está a ser
                  usado globalmente para acelerar intrusões completas para menos de 3 horas, com foco recente em
                  <strong> saúde</strong> (Orlando Health, NHG Health), <strong>cadeia de fornecimento cloud</strong>{' '}
                  (ConnectWise → 2.250+ tenants M365), <strong>setor financeiro</strong> (Coreia do Sul e Sudeste Asiático),
                  <strong> governo/defesa</strong> (VAPOR PANDA, US State Dept., UK DWP) e <strong>ambientes staging/UAT</strong>{' '}
                  (tendência Cloudflare REACT dez/2026).
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('incidents')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  Explorar os {ARTEX_GLOBAL_INCIDENTS.length} incidentes e campanhas documentadas
                </button>
              </div>
            )}
          </section>

          {/* Session live history */}
          {history.length > 0 && (
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Histórico de Verificações Live desta Sessão ({history.length})
              </h3>
              <ul className="mt-3 divide-y divide-slate-200 text-xs dark:divide-slate-800">
                {history.map((h) => (
                  <li key={h.updatedAt} className="py-2.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                      <span>{formatUtcTimestamp(h.updatedAt)}</span>
                      <span>·</span>
                      <span>{h.highlightsCount} destaques</span>
                      <span>·</span>
                      <span>{h.sourcesCount} fontes</span>
                    </div>
                    <p className="mt-1 text-slate-700 dark:text-slate-300">{h.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* ============== TAB 2: GLOBAL INCIDENTS ============== */}
      {activeTab === 'incidents' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar alvo, país, grupo (VAPOR PANDA, Storm-0940), dados acedidos ou MITRE..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sectors.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSectorFilter(sec)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    sectorFilter === sec
                      ? 'bg-slate-900 text-white dark:bg-blue-600'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredIncidents.map((inc) => (
              <article
                key={inc.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        {inc.sector}
                      </span>
                      <span>·</span>
                      <span>{inc.region}</span>
                      <span>·</span>
                      <span className="font-mono">{inc.date}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {inc.target}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-bold text-slate-900 tabular-nums dark:text-white">
                      {inc.scaleMetric}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{inc.status}</div>
                  </div>
                </div>

                <dl className="mt-3 grid grid-cols-1 gap-3 text-xs leading-relaxed md:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50">
                    <dt className="font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Como foi feito (Vetor & Técnica)
                    </dt>
                    <dd className="mt-1 text-slate-700 dark:text-slate-300">{inc.howExecuted}</dd>
                  </div>
                  <div className="rounded-lg bg-amber-50/60 p-3 dark:bg-amber-950/25">
                    <dt className="font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                      Que dados foram acedidos / Impacto
                    </dt>
                    <dd className="mt-1 text-slate-700 dark:text-slate-300">{inc.dataAccessed}</dd>
                  </div>
                </dl>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
                    <span>
                      <strong className="text-slate-800 dark:text-slate-200">Ator:</strong> {inc.actor}
                    </span>
                    <span>·</span>
                    <span className="font-mono text-[11px]">{inc.mitre.join(' · ')}</span>
                  </div>
                  <a
                    href={inc.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Fonte: {inc.sourceName}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}

            {filteredIncidents.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                Nenhum incidente encontrado com os filtros aplicados.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============== TAB 3: DATA ACCESSED & VECTORS ============== */}
      {activeTab === 'data-vectors' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ARTEX_DATA_ACCESSED_BREAKDOWN.map((item) => (
              <article
                key={item.category}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.category}
                </h3>
                <dl className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <div>
                    <dt className="font-semibold text-slate-900 dark:text-white">Exemplos de dados:</dt>
                    <dd>{item.examples}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900 dark:text-white">Vetor principal:</dt>
                    <dd>{item.primaryVector}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-amber-800 dark:text-amber-300">Impacto observado:</dt>
                    <dd>{item.riskImpact}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Anatomia Técnica da Kill Chain Agêntica ARTEX (4 Fases)
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
              {[
                {
                  phase: '01 · Recon & Cadeia',
                  desc: 'Planner + Workers varrem subdomínios, APIs, staging/UAT, integrações multi-tenant (ConnectWise) e CVEs frescas (ex.: NemesIIS).',
                },
                {
                  phase: '02 · Identidade',
                  desc: 'Password spraying (~2.900/min), teste automático de chaves/segredos roubados e reutilização de tokens OAuth.',
                },
                {
                  phase: '03 · Graph & Evasão',
                  desc: 'Enumeração via Microsoft Graph API, adaptação dinâmica a bloqueios e deteção de máquinas sem sensor EDR.',
                },
                {
                  phase: '04 · Persistência & Dump',
                  desc: 'Autoatribuição de Global Admin, RATs/backdoors (BLOODALCHEMY, WISP, AdaptixC2, v8agent) e exfiltração em < 3h.',
                },
              ].map((step) => (
                <div key={step.phase} className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-800/60">
                  <div className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                    {step.phase}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ============== TAB 4: CVES & FORKS ============== */}
      {activeTab === 'cves' && (
        <div className="space-y-6">
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Matriz de Vulnerabilidades (ARTEX, Forks & Alvos Associados)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">CVE</th>
                    <th className="px-4 py-2.5 font-semibold">Afetado</th>
                    <th className="px-4 py-2.5 font-semibold">Severidade</th>
                    <th className="px-4 py-2.5 font-semibold">Impacto</th>
                    <th className="px-4 py-2.5 font-semibold">Mitigação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {ARTEX_CVES_MATRIX.map((c) => (
                    <tr key={c.id} className="align-top">
                      <td className="px-4 py-3 font-mono font-bold text-blue-700 dark:text-blue-400">
                        {c.id}
                      </td>
                      <td className="px-4 py-3 text-slate-800 dark:text-slate-200">{c.affected}</td>
                      <td className="px-4 py-3 font-semibold text-red-700 dark:text-red-400">
                        {c.severity}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        <strong className="text-slate-900 dark:text-white">{c.type}:</strong> {c.impact}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARTEX_FORKS_ECOSYSTEM.map((f) => (
              <div
                key={f.name}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {f.type}
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {f.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {f.notes}
                </p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* ============== TAB 5: SOURCES & DEFENSE ============== */}
      {activeTab === 'sources' && (
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {ARTEX_CREDIBLE_SOURCES.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {src.type}
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                  {src.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {src.focus}
                </p>
              </a>
            ))}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Checklist Defensiva Prioritária Anti-ARTEX
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {Object.values(defenseChecks).filter(Boolean).length} / {ARTEX_DEFENSE_CHECKLIST.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {ARTEX_DEFENSE_CHECKLIST.map((item, idx) => (
                <li key={idx}>
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60">
                    <input
                      type="checkbox"
                      checked={Boolean(defenseChecks[idx])}
                      onChange={() =>
                        setDefenseChecks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={defenseChecks[idx] ? 'line-through opacity-70' : ''}>
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {/* ============== TAB 6: LOCAL INSTRUCTION MANUAL ============== */}
      {activeTab === 'manual' && <ArtexManualTab />}
    </div>
  );
}
