import { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Circle,
  Minus,
  Plus,
  Target,
  Trash2,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { CURRICULUM_AREAS } from '../data/curriculum';
import { WeeklyGoalItem } from '../types/platform';

interface StudyPlannerViewProps {
  onBackToDashboard: () => void;
}

function getTodayDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function StudyPlannerView({ onBackToDashboard }: StudyPlannerViewProps) {
  const {
    planner,
    snapshot,
    addStudySession,
    toggleStudySessionCompleted,
    deleteStudySession,
    addWeeklyGoal,
    adjustWeeklyGoalProgress,
    deleteWeeklyGoal,
  } = usePlatform();

  // Session form state
  const [date, setDate] = useState(getTodayDate());
  const [startTime, setStartTime] = useState('19:00');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [sessionArea, setSessionArea] = useState<string>('all');
  const [topic, setTopic] = useState('');
  const [markCompleted, setMarkCompleted] = useState(false);

  // Goal form state
  const [goalTitle, setGoalTitle] = useState('');
  const [goalArea, setGoalArea] = useState<string>('all');
  const [goalTarget, setGoalTarget] = useState(4);
  const [goalUnit, setGoalUnit] = useState<WeeklyGoalItem['unit']>('horas');
  const [weekLabel, setWeekLabel] = useState('Semana atual');

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    addStudySession({
      date,
      startTime,
      durationMinutes,
      areaNumber: sessionArea === 'all' ? null : Number(sessionArea),
      topic,
      completed: markCompleted,
    });
    setTopic('');
    setMarkCompleted(false);
  };

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    addWeeklyGoal({
      title: goalTitle,
      areaNumber: goalArea === 'all' ? null : Number(goalArea),
      targetValue: goalTarget,
      unit: goalUnit,
      weekLabel,
    });
    setGoalTitle('');
  };

  const upcomingSessions = planner.sessions
    .filter((s) => !s.completed)
    .sort((a, b) => `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));
  const completedSessions = planner.sessions
    .filter((s) => s.completed)
    .sort((a, b) => `${b.date} ${b.startTime}`.localeCompare(`${a.date} ${a.startTime}`));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Dashboard
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-slate-100">
          Planeamento de Estudo
        </span>
      </nav>

      <section className="mt-5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Módulo 12 · Sessões, Tempo Efetivo e Objetivos Semanais (Persistência Local)
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Planeamento de Estudo
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Agende blocos de estudo, registe sessões já realizadas e defina objetivos semanais. Todos
          os dados ficam guardados neste navegador e alimentam automaticamente o Dashboard e as
          Estatísticas.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-600 tabular-nums dark:text-slate-400">
          <span>
            <strong className="text-slate-900 dark:text-white">{upcomingSessions.length}</strong>{' '}
            sessão(ões) agendada(s)
          </span>
          <span>·</span>
          <span>
            <strong className="text-slate-900 dark:text-white">{completedSessions.length}</strong>{' '}
            concluída(s)
          </span>
          <span>·</span>
          <span>
            <strong className="text-slate-900 dark:text-white">
              {Math.floor(snapshot.totalStudyMinutes / 60)} h {snapshot.totalStudyMinutes % 60} min
            </strong>{' '}
            acumulados
          </span>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Sessions */}
        <div className="space-y-5">
          <form
            onSubmit={handleAddSession}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <CalendarClock className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              Agendar ou registar sessão
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="session-topic" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Tema ou módulo a estudar
                </label>
                <input
                  id="session-topic"
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ex.: A2 — Protocolos TCP/UDP/QUIC"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="session-date" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Data
                </label>
                <input
                  id="session-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="session-time" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Hora
                  </label>
                  <input
                    id="session-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label htmlFor="session-duration" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Duração (min)
                  </label>
                  <input
                    id="session-duration"
                    type="number"
                    min={5}
                    max={600}
                    step={5}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="session-area" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Área temática (opcional)
                </label>
                <select
                  id="session-area"
                  value={sessionArea}
                  onChange={(e) => setSessionArea(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">Geral / transversal</option>
                  {CURRICULUM_AREAS.map((a) => (
                    <option key={a.code} value={String(a.areaNumber)}>
                      {a.code} · {a.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={markCompleted}
                  onChange={(e) => setMarkCompleted(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Registar já como concluída
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Guardar sessão
              </button>
            </div>
          </form>

          {/* Upcoming Sessions List */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Próximas sessões ({upcomingSessions.length})
            </h3>
            {upcomingSessions.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Sem sessões pendentes.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {upcomingSessions.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <button
                      type="button"
                      onClick={() => toggleStudySessionCompleted(s.id)}
                      className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                    >
                      <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {s.topic}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                          {s.date} · {s.startTime} · {s.durationMinutes} min
                          {s.areaNumber ? ` · Área ${s.areaNumber}` : ''}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteStudySession(s.id)}
                      aria-label={`Remover ${s.topic}`}
                      className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {completedSessions.length > 0 && (
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Concluídas ({completedSessions.length})
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {completedSessions.slice(0, 8).map((s) => (
                    <li
                      key={s.id}
                      className="flex items-start justify-between gap-3 rounded-lg bg-emerald-50/60 p-2.5 text-xs dark:bg-emerald-950/20"
                    >
                      <button
                        type="button"
                        onClick={() => toggleStudySessionCompleted(s.id)}
                        className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        <div className="min-w-0">
                          <div className="font-medium text-slate-800 line-through decoration-slate-400 dark:text-slate-200">
                            {s.topic}
                          </div>
                          <div className="text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                            {s.date} · {s.durationMinutes} min
                            {s.areaNumber ? ` · Área ${s.areaNumber}` : ''}
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteStudySession(s.id)}
                        aria-label={`Remover ${s.topic}`}
                        className="rounded p-1 text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>

        {/* Right: Weekly Goals */}
        <div className="space-y-5">
          <form
            onSubmit={handleAddGoal}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Novo objetivo semanal
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="goal-title" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Descrição da meta
                </label>
                <input
                  id="goal-title"
                  type="text"
                  required
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="Ex.: Concluir subtemas de sistemas de ficheiros"
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="goal-target" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Meta numérica
                </label>
                <input
                  id="goal-target"
                  type="number"
                  min={1}
                  max={500}
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label htmlFor="goal-unit" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Unidade
                </label>
                <select
                  id="goal-unit"
                  value={goalUnit}
                  onChange={(e) => setGoalUnit(e.target.value as WeeklyGoalItem['unit'])}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="horas">horas</option>
                  <option value="subtemas">subtemas</option>
                  <option value="questões">questões</option>
                  <option value="sessões">sessões</option>
                </select>
              </div>

              <div>
                <label htmlFor="goal-area" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Área (opcional)
                </label>
                <select
                  id="goal-area"
                  value={goalArea}
                  onChange={(e) => setGoalArea(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="all">Geral</option>
                  {CURRICULUM_AREAS.map((a) => (
                    <option key={a.code} value={String(a.areaNumber)}>
                      {a.code} · {a.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="goal-week" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Referência semanal
                </label>
                <input
                  id="goal-week"
                  type="text"
                  value={weekLabel}
                  onChange={(e) => setWeekLabel(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Adicionar objetivo
              </button>
            </div>
          </form>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Objetivos ativos ({planner.weeklyGoals.length})
            </h3>
            {planner.weeklyGoals.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Nenhum objetivo semanal registado.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {planner.weeklyGoals.map((g) => {
                  const pct = Math.min(100, Math.round((g.currentValue / g.targetValue) * 100));
                  return (
                    <li
                      key={g.id}
                      className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {g.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {g.weekLabel}
                            {g.areaNumber ? ` · Área ${g.areaNumber}` : ''}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteWeeklyGoal(g.id)}
                          aria-label={`Remover ${g.title}`}
                          className="rounded p-1 text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className={`h-full transition-all ${pct >= 100 ? 'bg-emerald-600' : 'bg-blue-600'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                          {g.currentValue}/{g.targetValue} {g.unit}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => adjustWeeklyGoalProgress(g.id, -1)}
                          aria-label={`Diminuir ${g.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adjustWeeklyGoalProgress(g.id, 1)}
                          aria-label={`Aumentar ${g.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
