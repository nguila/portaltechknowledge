import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  History,
  Search,
} from 'lucide-react';
import { CURRICULUM_AREAS } from '../../data/curriculum';
import { MANUAL_CATALOG, searchManuals, TECHNICAL_MANUALS } from '../../data/manuals';
import { MANUAL_SECTIONS, ManualProgressState } from '../../types/manual';

interface ManualLibraryViewProps {
  progress: ManualProgressState;
  onOpenManual: (moduleId: string, sectionId?: string) => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onOpenPecManual: () => void;
}

type LibraryTab = 'catalogo' | 'favoritos' | 'historico';

export function ManualLibraryView({
  progress,
  onOpenManual,
  onOpenModule26Chapter,
  onOpenPecManual,
}: ManualLibraryViewProps) {
  const [tab, setTab] = useState<LibraryTab>('catalogo');
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState<number | 'all'>('all');

  const searchHits = useMemo(() => searchManuals(searchQuery), [searchQuery]);

  const completedCount = MANUAL_CATALOG.filter((m) => m.status === 'completo').length;
  const groupedAreas = useMemo(() => {
    return CURRICULUM_AREAS.filter((a) => areaFilter === 'all' || a.areaNumber === areaFilter).map(
      (area) => ({
        area,
        entries: MANUAL_CATALOG.filter((e) => e.areaNumber === area.areaNumber),
      })
    );
  }, [areaFilter]);

  return (
    <div className="space-y-6">
      {/* Header strip */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end dark:border-slate-800">
        <div>
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            FASE C · Manuais Técnicos Aprofundados · 16 Secções por Módulo
          </div>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Manuais Técnicos
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Biblioteca modular completa para estudo autónomo: as <strong>10 áreas oficiais</strong> do Anexo II
            encontram-se integralmente desenvolvidas (<strong>{completedCount} de {MANUAL_CATALOG.length} manuais</strong>{' '}
            com 16 secções técnicas cada, distinguindo conteúdo oficial e complementar).
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenPecManual}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          Estratégia &amp; Glossário PEC (Fase A)
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">Manuais concluídos</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {completedCount}/{MANUAL_CATALOG.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Área 1 completa (4/4)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">Secções estudadas</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {Object.values(progress.studiedSections).reduce((acc, arr) => acc + arr.length, 0)}/
            {TECHNICAL_MANUALS.length * MANUAL_SECTIONS.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Nos manuais disponíveis</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">Favoritos marcados</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {progress.bookmarks.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Guardados localmente</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">Notas pessoais</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {Object.values(progress.notes).filter((n) => n.text.trim().length > 0).length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Por secção de estudo</div>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div
          role="tablist"
          aria-label="Separadores da biblioteca de manuais"
          className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
        >
          {(
            [
              { id: 'catalogo', label: 'Catálogo', icon: BookOpen },
              { id: 'favoritos', label: `Favoritos (${progress.bookmarks.length})`, icon: Bookmark },
              { id: 'historico', label: `Histórico (${progress.readingHistory.length})`, icon: History },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        {tab === 'catalogo' && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar nos manuais..."
                className="w-60 rounded-lg border border-slate-200 bg-white py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <select
              value={areaFilter === 'all' ? 'all' : String(areaFilter)}
              onChange={(e) => setAreaFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
              aria-label="Filtrar manuais por área"
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="all">Todas as áreas (1–10)</option>
              {CURRICULUM_AREAS.map((a) => (
                <option key={a.code} value={String(a.areaNumber)}>
                  {a.code} · {a.shortTitle}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Search Results */}
      {tab === 'catalogo' && searchQuery.trim().length >= 2 && (
        <section className="rounded-xl border border-blue-200 bg-white p-4 dark:border-blue-900 dark:bg-slate-900">
          <div className="mb-3 text-xs font-semibold text-blue-700 dark:text-blue-400">
            {searchHits.length} correspondência(s) encontrada(s) nos manuais desenvolvidos para «{searchQuery}»
          </div>
          {searchHits.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sem resultados no texto dos manuais completos (Área 1).
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {searchHits.map((hit, idx) => (
                <li key={`${hit.moduleId}-${hit.sectionId}-${idx}`} className="py-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenManual(hit.moduleId, hit.sectionId)}
                    className="w-full text-left hover:text-blue-700 dark:hover:text-blue-400"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                      <span className="font-mono text-blue-700 dark:text-blue-400">
                        {hit.moduleCode}
                      </span>
                      <span>{hit.moduleTitle}</span>
                      <span className="text-[11px] font-normal text-slate-500">
                        · {hit.sectionTitle}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {hit.snippet}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Catalog Tab */}
      {tab === 'catalogo' && (
        <div className="space-y-6">
          {groupedAreas.map(({ area, entries }) => (
            <section key={area.code} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {area.officialTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenModule26Chapter(area.complementaryChapterId)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
                >
                  Capítulo complementar (Mód. 26)
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {entries.map((entry) => {
                  const studiedCount = (progress.studiedSections[entry.id] ?? []).length;
                  const pct =
                    entry.status === 'completo'
                      ? Math.round((studiedCount / MANUAL_SECTIONS.length) * 100)
                      : 0;

                  return (
                    <div
                      key={entry.id}
                      className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 ${
                        entry.status === 'completo'
                          ? 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                          : 'border-dashed border-slate-300 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-900/40'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-400">
                            {entry.code}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              entry.status === 'completo'
                                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {entry.status === 'completo' ? (
                              <>
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Completo (16 secções)
                              </>
                            ) : (
                              'Planeado (não desenvolvido)'
                            )}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                          {entry.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {entry.description}
                        </p>
                      </div>

                      {entry.status === 'completo' ? (
                        <div className="mt-4 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                          <div className="flex items-center justify-between gap-3 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              ~{entry.estimatedReadingMinutes} min leitura
                            </span>
                            <span>
                              {studiedCount}/{MANUAL_SECTIONS.length} secções ({pct}%)
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                            <div
                              className="h-full bg-emerald-600 transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenManual(entry.id)}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                          >
                            Abrir manual completo
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ) : (
                        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                          <span className="text-slate-500 dark:text-slate-400">
                            Aguarda desenvolvimento editorial
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenModule26Chapter(entry.complementaryChapterId)}
                            className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
                          >
                            Ver resumo Mód. 26
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Bookmarks Tab */}
      {tab === 'favoritos' && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Secções marcadas como favoritas
          </h2>
          {progress.bookmarks.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Ainda não marcou nenhuma secção como favorita durante a leitura.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {progress.bookmarks.map((bm) => (
                <li key={bm.id} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      <span className="mr-1.5 font-mono text-blue-700 dark:text-blue-400">
                        {bm.moduleCode}
                      </span>
                      {bm.sectionTitle}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {new Date(bm.createdAt).toLocaleString('pt-PT')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenManual(bm.moduleId, bm.sectionId)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    Abrir
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* History Tab */}
      {tab === 'historico' && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Histórico de leitura
          </h2>
          {progress.readingHistory.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              O histórico será registado automaticamente à medida que abre os manuais.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
              {progress.readingHistory.map((h, i) => (
                <li key={`${h.moduleId}-${h.sectionId}-${i}`} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      <span className="mr-1.5 font-mono text-blue-700 dark:text-blue-400">
                        {h.moduleCode}
                      </span>
                      {h.moduleTitle} · {h.sectionTitle}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {new Date(h.visitedAt).toLocaleString('pt-PT')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenManual(h.moduleId, h.sectionId)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500 dark:border-slate-700 dark:text-slate-200"
                  >
                    Retomar
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
