import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Network,
  ShieldCheck,
} from 'lucide-react';
import {
  DiagramId,
  ModuleData,
  ModuleVisualImageKey,
} from '../types/knowledge';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import imgAiForensics from '../assets/images/mod_ai_mlops_forensics_1798308064474.jpg';
import imgBackupDr from '../assets/images/mod_backup_dr_resilience_1798308063495.jpg';
import imgCyberSoc from '../assets/images/mod_cyber_soc_zerotrust_1798308063648.jpg';
import imgDataStreaming from '../assets/images/mod_data_streaming_arch_1798308060869.jpg';
import imgLinuxK8s from '../assets/images/mod_linux_k8s_infra_1798308062070.jpg';
import imgSoftwareApis from '../assets/images/mod_software_apis_arch_1798308062279.jpg';

const IMAGE_ASSETS: Record<ModuleVisualImageKey, string> = {
  'data-streaming': imgDataStreaming,
  'linux-k8s': imgLinuxK8s,
  'software-apis': imgSoftwareApis,
  'backup-dr': imgBackupDr,
  'cyber-soc': imgCyberSoc,
  'ai-forensics': imgAiForensics,
};

interface ModuleVisualIllustrationProps {
  module: ModuleData;
}

type VisualMode = 'isometric' | 'schematic';

export function ModuleVisualIllustration({ module }: ModuleVisualIllustrationProps) {
  const showcase = module.visualShowcase;
  const [mode, setMode] = useState<VisualMode>('isometric');
  const [selectedPin, setSelectedPin] = useState<number>(1);
  const [imgFailed, setImgFailed] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [activeDiagramIdx, setActiveDiagramIdx] = useState(0);

  const uniqueDiagrams = useMemo(() => {
    const seen = new Set<DiagramId>();
    const list: { id: DiagramId; chapterTitle: string; chapterNum: string }[] = [];
    for (const ch of module.chapters) {
      const dId = ch.architecture?.diagramId;
      if (dId && !seen.has(dId)) {
        seen.add(dId);
        list.push({ id: dId, chapterTitle: ch.title, chapterNum: ch.number });
      }
    }
    return list;
  }, [module.chapters]);

  useEffect(() => {
    setMode('isometric');
    setSelectedPin(1);
    setImgFailed(false);
    setCheckedItems({});
    setActiveDiagramIdx(0);
  }, [module.id]);

  if (!showcase) return null;

  const activeHotspot =
    showcase.hotspots.find((h) => h.number === selectedPin) ?? showcase.hotspots[0];
  const imgSrc = IMAGE_ASSETS[showcase.imageKey];
  const verifiedCount = Object.values(checkedItems).filter(Boolean).length;
  const activeDiagram = uniqueDiagrams[activeDiagramIdx] ?? uniqueDiagrams[0];

  const toggleCheck = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      aria-label={`Ilustração técnica e aprofundamento do módulo ${module.number}`}
      className="mt-6 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Header & view switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-start dark:border-slate-800">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              {showcase.figureCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {showcase.isPrimaryForImage
                ? 'Ilustração principal do domínio'
                : 'Enquadramento arquitetural interativo'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{showcase.hotspots.length} pontos explicados</span>
          </div>
          <h2 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
            {showcase.title}
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {showcase.subtitle}
          </p>
        </div>

        {/* Interactive mode toggle */}
        <div
          role="group"
          aria-label="Modo de visualização"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
        >
          <button
            type="button"
            onClick={() => setMode('isometric')}
            aria-pressed={mode === 'isometric'}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'isometric'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ilustração</span>
          </button>
          {uniqueDiagrams.length > 0 && (
            <button
              type="button"
              onClick={() => setMode('schematic')}
              aria-pressed={mode === 'schematic'}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'schematic'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Network className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Diagrama ({uniqueDiagrams.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main visual stage + interactive annotation deck */}
      <div className="p-5 sm:p-6">
        {mode === 'isometric' ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left stage: high-res isometric illustration with numbered interactive pins */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
                {!imgFailed ? (
                  <>
                    <img
                      src={imgSrc}
                      alt={showcase.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="block aspect-video w-full object-cover"
                    />
                    {/* Interactive numbered hotspots */}
                    {showcase.hotspots.map((spot) => {
                      const isActive = spot.number === activeHotspot?.number;
                      return (
                        <button
                          key={spot.number}
                          type="button"
                          onClick={() => setSelectedPin(spot.number)}
                          aria-pressed={isActive}
                          aria-label={`Ponto ${spot.number}: ${spot.title}`}
                          style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold tabular-nums shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                            isActive
                              ? 'scale-115 border-white bg-blue-700 text-white ring-4 ring-blue-600/25'
                              : 'border-white bg-slate-900/90 text-white hover:scale-110 hover:bg-blue-700'
                          }`}
                        >
                          {spot.number}
                        </button>
                      );
                    })}
                  </>
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
                    <Layers className="h-10 w-10 text-slate-400" aria-hidden="true" />
                    <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {showcase.title}
                    </div>
                    <p className="max-w-sm text-xs text-slate-500 dark:text-slate-400">
                      Consulte o modo Diagrama para visualizar a arquitetura vetorial completa deste módulo.
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-200">
                  {showcase.figureCode}.
                </span>{' '}
                {showcase.imageCaption} Clique nos marcadores numerados para explorar cada componente.
              </p>

              {/* Quick numbered selector row for accessibility & mobile */}
              <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Pontos da ilustração">
                {showcase.hotspots.map((spot) => {
                  const isActive = spot.number === activeHotspot?.number;
                  return (
                    <button
                      key={spot.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedPin(spot.number)}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <span className="font-mono font-bold tabular-nums">{spot.number}.</span>
                      <span className="max-w-[160px] truncate">{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right deck: active hotspot explanation */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
              {activeHotspot && (
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                      Componente 0{activeHotspot.number} / 0{showcase.hotspots.length}
                    </span>
                    <span className="truncate font-medium">{activeHotspot.role}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {activeHotspot.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeHotspot.explanation}
                  </p>
                  <div className="mt-4 rounded-lg border border-blue-200/80 bg-white p-3.5 dark:border-blue-900/60 dark:bg-slate-900">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-300">
                      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Dica prática de produção</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeHotspot.realWorldTip}
                    </p>
                  </div>
                </div>
              )}

              {/* End-to-end flow summary */}
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <Compass className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>Fluxo ponta-a-ponta</span>
                </div>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {showcase.dataFlowSummary}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {uniqueDiagrams.length > 1 && (
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Diagramas do módulo">
                {uniqueDiagrams.map((d, idx) => (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeDiagramIdx}
                    onClick={() => setActiveDiagramIdx(idx)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                      idx === activeDiagramIdx
                        ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-mono font-semibold tabular-nums">Cap. {d.chapterNum}</span>
                    <span aria-hidden="true">·</span>
                    <span className="max-w-[210px] truncate">{d.chapterTitle}</span>
                  </button>
                ))}
              </div>
            )}
            {activeDiagram && <ArchitectureDiagram diagramId={activeDiagram.id} />}
          </div>
        )}

        {/* Detailed narrative explanation */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 lg:grid-cols-12 dark:border-slate-800">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Explicação Técnica da Arquitetura Ilustrada
            </h3>
            {showcase.detailedExplanation.map((para, idx) => (
              <p
                key={idx}
                className="max-w-[70ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {para}
              </p>
            ))}
          </div>

          {/* Key metrics / SLIs */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Indicadores e Referências Técnicas (SLIs / KPIs)
            </h3>
            <dl className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50/50 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-800/30">
              {showcase.keyMetrics.map((m, idx) => (
                <div key={idx} className="px-3.5 py-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {m.label}
                    </dt>
                    <dd className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                      {m.target}
                    </dd>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {m.meaning}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Deepening notes & interactive audit checklist */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 lg:grid-cols-12 dark:border-slate-800">
          <div className="lg:col-span-6">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Notas de Aprofundamento e Decisões Reais
            </h3>
            <div className="mt-3 space-y-3">
              {showcase.deepeningNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/35"
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    {note.heading}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <span>Checklist Prática de Verificação</span>
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {verifiedCount} / {showcase.auditChecklist.length} verificados
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {showcase.auditChecklist.map((item, idx) => {
                const isDone = Boolean(checkedItems[idx]);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      aria-pressed={isDone}
                      className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                        isDone
                          ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isDone
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
