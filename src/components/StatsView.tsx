import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  RefreshCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { HorizontalBarChart, RadialProgress } from './charts/ProgressCharts';
import { usePlatform } from '../context/PlatformContext';
import { CURRICULUM_AREAS } from '../data/curriculum';
import { EMPTY_QBANK_STATE } from '../data/questionBank/extendedItems';
import {
  computeAreaMasteryFromRealData,
  EMPTY_SR_STATE,
  MASTERY_LABELS,
  MasteryLevel,
  scheduleNextReview,
  SpacedRating,
  SpacedRepetitionState,
} from '../services/spacedRepetitionService';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';
import { QuestionBankState } from '../types/questionBank';

interface StatsViewProps {
  onBackToDashboard: () => void;
  onOpenSimulator: () => void;
  onOpenDiagnostic: () => void;
}

type ReportScope = 'diario' | 'semanal' | 'mensal' | 'por_area' | 'por_avaliacao' | 'historico';

const MASTERY_STYLES: Record<MasteryLevel, string> = {
  elevado: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200',
  satisfatorio: 'border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200',
  consolidacao: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200',
  insuficiente: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200',
  nao_avaliado: 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400',
};

export function StatsView({ onBackToDashboard, onOpenSimulator, onOpenDiagnostic }: StatsViewProps) {
  const { snapshot, simHistory, planner } = usePlatform();
  const [reportScope, setReportScope] = useState<ReportScope>('semanal');
  const [srState, setSrState] = useState<SpacedRepetitionState>(() => {
    const res = readStorageJson<Partial<SpacedRepetitionState>>(STORAGE_KEYS.spacedRepetition, EMPTY_SR_STATE);
    return {
      config: { ...EMPTY_SR_STATE.config, ...(res.value.config ?? {}) },
      cards: res.value.cards ?? {},
    };
  });

  const qbankState = useMemo(() => {
    const res = readStorageJson<Partial<QuestionBankState>>(STORAGE_KEYS.qbank, EMPTY_QBANK_STATE);
    return {
      records: res.value.records ?? {},
      approvedCustomItems: res.value.approvedCustomItems ?? [],
      pendingDrafts: res.value.pendingDrafts ?? [],
      lastUpdatedAt: res.value.lastUpdatedAt ?? null,
    };
  }, []);

  const persistSr = (next: SpacedRepetitionState) => {
    setSrState(next);
    writeStorageJson(STORAGE_KEYS.spacedRepetition, next);
  };

  const areaMastery = useMemo(
    () => computeAreaMasteryFromRealData(simHistory, qbankState),
    [simHistory, qbankState]
  );

  const totals = useMemo(() => {
    const answered = areaMastery.reduce((s, a) => s + a.answered, 0);
    const correct = areaMastery.reduce((s, a) => s + a.correct, 0);
    const wrong = areaMastery.reduce((s, a) => s + a.wrong, 0);
    const hitRate = answered > 0 ? Math.round((correct / answered) * 100) : null;
    const errRate = answered > 0 ? Math.round((wrong / answered) * 100) : null;
    return { answered, correct, wrong, hitRate, errRate };
  }, [areaMastery]);

  const progressBars = snapshot.areaSummaries.map((s) => ({
    id: `area-${s.area.areaNumber}`,
    label: `${s.area.code} ${s.area.shortTitle}`,
    value: s.metrics.completionPct,
    maxValue: 100,
    valueLabel: `${s.metrics.completionPct}% (${s.metrics.completedModules}/${s.metrics.totalModules})`,
    barClass:
      s.metrics.status === 'concluido'
        ? 'bg-emerald-500'
        : s.metrics.status === 'revisao'
        ? 'bg-amber-500'
        : 'bg-blue-600',
  }));

  const repeatedErrors = useMemo(
    () =>
      Object.values(qbankState.records)
        .filter((r) => r.wrongCount >= 2)
        .sort((a, b) => b.wrongCount - a.wrongCount),
    [qbankState.records]
  );

  const reviewQueue = useMemo(() => {
    const now = Date.now();
    return CURRICULUM_AREAS.map((area) => {
      const m = areaMastery[area.areaNumber - 1];
      const cardId = `area-${area.areaNumber}`;
      const card = srState.cards[cardId];
      const isDue = !card || new Date(card.nextReviewAt).getTime() <= now;
      return { area, m, card, cardId, isDue };
    }).sort((a, b) => {
      if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
      return (a.m.accuracyPct ?? 50) - (b.m.accuracyPct ?? 50);
    });
  }, [areaMastery, srState.cards]);

  const rateCard = (cardId: string, label: string, areaNumber: number, rating: SpacedRating) => {
    const nextCard = scheduleNextReview(
      srState.cards[cardId],
      cardId,
      label,
      areaNumber,
      rating,
      srState.config
    );
    persistSr({ ...srState, cards: { ...srState.cards, [cardId]: nextCard } });
  };

  const daysUntilExam = useMemo(() => {
    if (!srState.config.examDate) return null;
    const target = new Date(`${srState.config.examDate}T00:00:00`);
    const diff = Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    return diff >= 0 ? diff : 0;
  }, [srState.config.examDate]);

  const completedSessionsByPeriod = useMemo(() => {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const sessions = planner.sessions.filter((s) => s.completed);
    const filterSince = (days: number) =>
      sessions.filter((s) => now - new Date(`${s.date}T00:00:00`).getTime() <= days * dayMs);
    return {
      diario: filterSince(1),
      semanal: filterSince(7),
      mensal: filterSince(30),
    };
  }, [planner.sessions]);

  const hasAnyEvaluation = simHistory.length > 0 || totals.answered > 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Voltar ao Dashboard
        </button>
        <div className="mt-3 font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
          FASE I · Estatísticas, Mapa de Conhecimentos e Revisão Inteligente
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Análise Real de Desempenho e Repetição Espaçada
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Todos os indicadores e níveis de domínio derivam exclusivamente de dados reais registados localmente (simulador PEC, banco de perguntas, diagnóstico e sessões de estudo).
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <RadialProgress
            value={snapshot.global.completionPct}
            label="Progresso Global"
            sublabel={`${snapshot.global.completedModules}/${snapshot.global.totalModules} módulos`}
          />
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Média nas Simulações PEC</div>
          <div className="font-display text-2xl font-bold tabular-nums">
            {snapshot.averageSimScore !== null ? `${snapshot.averageSimScore.toFixed(2)} / 20` : 'Sem dados'}
          </div>
          <div className="text-xs text-slate-500">{simHistory.length} simulação(ões)</div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Taxa de Acerto / Erro Real</div>
          <div className="font-display text-2xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
            {totals.hitRate !== null ? `${totals.hitRate}%` : '—'}
          </div>
          <div className="text-xs text-slate-500">
            {totals.answered > 0
              ? `${totals.correct} certas · ${totals.wrong} erradas (${totals.errRate}%)`
              : 'Sem respostas avaliadas ainda'}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs text-slate-500">Horas de Estudo Concluídas</div>
          <div className="font-display text-2xl font-bold tabular-nums">
            {(snapshot.totalStudyMinutes / 60).toFixed(1)} h
          </div>
          <div className="text-xs text-slate-500">
            {daysUntilExam !== null ? `Faltam ${daysUntilExam} dia(s) para a data definida` : 'Data da prova não definida'}
          </div>
        </div>
      </div>

      {/* Knowledge Map Matrix (STRICTLY real evaluation data) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Mapa de Conhecimentos por Área (dados reais)
            </h2>
            <p className="text-xs text-slate-500">
              Áreas sem respostas registadas no simulador ou banco aparecem explicitamente como “Não avaliado”.
            </p>
          </div>
          {!hasAnyEvaluation && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
              >
                Abrir Diagnóstico
              </button>
              <button
                type="button"
                onClick={onOpenSimulator}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-blue-600"
              >
                Iniciar Simulador
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {areaMastery.map((m) => {
            const area = CURRICULUM_AREAS[m.areaNumber - 1];
            return (
              <div
                key={m.areaNumber}
                className={`rounded-lg border p-3 text-xs ${MASTERY_STYLES[m.mastery]}`}
              >
                <div className="font-mono text-[10px] font-bold">{area.code}</div>
                <div className="mt-0.5 font-semibold leading-snug">{area.shortTitle}</div>
                <div className="mt-2 font-bold">{MASTERY_LABELS[m.mastery]}</div>
                <div className="mt-0.5 text-[11px] opacity-80 tabular-nums">
                  {m.answered > 0 ? `${m.accuracyPct}% (${m.correct}/${m.answered})` : '0 tentativas'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Spaced Repetition Config + Intelligent Review Queue */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <RefreshCcw className="h-4 w-4 text-blue-600" />
            Fila de Revisão Inteligente (Repetição Espaçada)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Classifica cada área após reveres os conteúdos — o algoritmo agenda a próxima revisão ajustando o intervalo e a data da prova.
          </p>

          <div className="mt-3 space-y-2.5">
            {reviewQueue.map(({ area, m, card, cardId, isDue }) => (
              <div
                key={cardId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-blue-700 dark:text-blue-400">{area.code}</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{area.shortTitle}</span>
                    {isDue ? (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        Para rever
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        Próx.: {new Date(card!.nextReviewAt).toLocaleDateString('pt-PT')}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {m.answered > 0 ? `Taxa real: ${m.accuracyPct}%` : 'Não avaliado ainda'}
                    {card ? ` · intervalo atual: ${card.intervalDays}d` : ''}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      ['errei', 'Errei', 'hover:bg-rose-100 text-rose-700 border-rose-200'],
                      ['dificil', 'Difícil', 'hover:bg-amber-100 text-amber-800 border-amber-200'],
                      ['bom', 'Bom', 'hover:bg-blue-100 text-blue-800 border-blue-200'],
                      ['facil', 'Fácil', 'hover:bg-emerald-100 text-emerald-800 border-emerald-200'],
                    ] as const
                  ).map(([val, lbl, cls]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => rateCard(cardId, area.shortTitle, area.areaNumber, val)}
                      className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${cls} dark:bg-slate-950 dark:border-slate-700`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Config Panel */}
        <aside className="rounded-xl border border-slate-200 bg-white p-5 h-fit space-y-3 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
            <SlidersHorizontal className="h-4 w-4 text-blue-600" />
            Configuração de Revisão
          </div>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Data alvo da prova (opcional)</span>
            <input
              type="date"
              value={srState.config.examDate ?? ''}
              onChange={(e) =>
                persistSr({
                  ...srState,
                  config: { ...srState.config, examDate: e.target.value || null },
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Intervalo base (dias)</span>
            <input
              type="number"
              min={1}
              max={7}
              value={srState.config.baseIntervalDays}
              onChange={(e) =>
                persistSr({
                  ...srState,
                  config: { ...srState.config, baseIntervalDays: Math.max(1, Number(e.target.value) || 1) },
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Multiplicador “Bom”</span>
            <input
              type="number"
              step="0.1"
              min={1.2}
              max={4}
              value={srState.config.goodMultiplier}
              onChange={(e) =>
                persistSr({
                  ...srState,
                  config: { ...srState.config, goodMultiplier: Math.max(1.2, Number(e.target.value) || 2) },
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-950"
            />
          </label>

          {repeatedErrors.length > 0 && (
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900 dark:bg-rose-950/30">
              <div className="font-semibold text-rose-800 dark:text-rose-300">
                Alertas de erros repetidos ({repeatedErrors.length})
              </div>
              <p className="mt-1 text-[11px] text-rose-700 dark:text-rose-300/80">
                Prioriza o separador “Rever Erradas” no Banco de Perguntas.
              </p>
            </div>
          )}
        </aside>
      </section>

      {/* Curriculum progress chart & Reports selector */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <CalendarClock className="h-4 w-4 text-blue-600" />
            Relatórios de Progresso e Evolução
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['diario', 'Diário'],
                ['semanal', 'Semanal'],
                ['mensal', 'Mensal'],
                ['por_area', 'Por Área'],
                ['por_avaliacao', 'Por Avaliação'],
                ['historico', 'Histórico'],
              ] as const
            ).map(([id, lbl]) => (
              <button
                key={id}
                type="button"
                onClick={() => setReportScope(id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  reportScope === id
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {(reportScope === 'diario' || reportScope === 'semanal' || reportScope === 'mensal') && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
            <div className="font-semibold">
              Sessões concluídas no período ({reportScope}): {completedSessionsByPeriod[reportScope].length}
            </div>
            <div className="mt-1 text-slate-600 dark:text-slate-400">
              Tempo total:{' '}
              {(
                completedSessionsByPeriod[reportScope].reduce((acc, s) => acc + s.durationMinutes, 0) /
                60
              ).toFixed(1)}{' '}
              h
            </div>
          </div>
        )}

        {reportScope === 'por_area' && <HorizontalBarChart data={progressBars} />}

        {(reportScope === 'por_avaliacao' || reportScope === 'historico') && (
          <div>
            {simHistory.length === 0 ? (
              <p className="text-xs text-slate-500">Ainda não existem avaliações simuladas registadas.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800">
                      <th className="py-2 pr-3">Data</th>
                      <th className="py-2 pr-3">Modo</th>
                      <th className="py-2 pr-3">EM</th>
                      <th className="py-2 pr-3">Desenv.</th>
                      <th className="py-2 pr-3">Total (/20)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 tabular-nums dark:divide-slate-800">
                    {simHistory.map((h) => (
                      <tr key={h.id}>
                        <td className="py-2 pr-3">{new Date(h.completedAt).toLocaleString('pt-PT')}</td>
                        <td className="py-2 pr-3 capitalize">{h.mode ?? 'integral'}</td>
                        <td className="py-2 pr-3">{h.mcqScore.toFixed(2)}</td>
                        <td className="py-2 pr-3">{h.devScore.toFixed(2)}</td>
                        <td className="py-2 pr-3 font-bold text-blue-700 dark:text-blue-400">
                          {h.totalScore.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
