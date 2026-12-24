import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CurriculumProgressState } from '../types/curriculum';
import { PecExamAttempt } from '../types/pec';
import {
  ActivityCategory,
  ActivityLogEntry,
  PlannerState,
  StudySessionItem,
  WeeklyGoalItem,
} from '../types/platform';
import {
  computeDashboardSnapshot,
  loadCurriculumProgress,
  loadPecBankAnswersCount,
  loadPecSimHistory,
  loadPlannerState,
} from '../services/platformStateService';
import { STORAGE_KEYS, writeStorageJson } from '../services/storageService';

interface PlatformContextValue {
  curriculum: CurriculumProgressState;
  planner: PlannerState;
  simHistory: PecExamAttempt[];
  bankAnsweredCount: number;
  snapshot: ReturnType<typeof computeDashboardSnapshot>;
  storageError: string | null;
  clearStorageError: () => void;
  refreshFromStorage: () => void;
  addStudySession: (input: {
    date: string;
    startTime: string;
    durationMinutes: number;
    areaNumber: number | null;
    topic: string;
    completed?: boolean;
  }) => void;
  toggleStudySessionCompleted: (sessionId: string) => void;
  deleteStudySession: (sessionId: string) => void;
  addWeeklyGoal: (input: {
    title: string;
    areaNumber: number | null;
    targetValue: number;
    unit: WeeklyGoalItem['unit'];
    weekLabel: string;
  }) => void;
  adjustWeeklyGoalProgress: (goalId: string, delta: number) => void;
  deleteWeeklyGoal: (goalId: string) => void;
  recordActivity: (category: ActivityCategory, title: string, detail: string) => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [curriculum, setCurriculum] = useState<CurriculumProgressState>(loadCurriculumProgress);
  const [planner, setPlanner] = useState<PlannerState>(loadPlannerState);
  const [simHistory, setSimHistory] = useState<PecExamAttempt[]>(loadPecSimHistory);
  const [bankAnsweredCount, setBankAnsweredCount] = useState<number>(loadPecBankAnswersCount);
  const [storageError, setStorageError] = useState<string | null>(null);

  const refreshFromStorage = useCallback(() => {
    setCurriculum(loadCurriculumProgress());
    setPlanner(loadPlannerState());
    setSimHistory(loadPecSimHistory());
    setBankAnsweredCount(loadPecBankAnswersCount());
  }, []);

  useEffect(() => {
    const onStorageUpdate = () => {
      refreshFromStorage();
    };
    window.addEventListener('pj-science-storage-updated', onStorageUpdate);
    window.addEventListener('storage', onStorageUpdate);
    return () => {
      window.removeEventListener('pj-science-storage-updated', onStorageUpdate);
      window.removeEventListener('storage', onStorageUpdate);
    };
  }, [refreshFromStorage]);

  const persistPlanner = useCallback((updater: (prev: PlannerState) => PlannerState) => {
    setPlanner((prev) => {
      const next = updater(prev);
      const res = writeStorageJson(STORAGE_KEYS.planner, next);
      if (!res.ok) {
        setStorageError(res.error ?? 'Falha ao guardar alterações localmente.');
      } else {
        setStorageError(null);
      }
      return next;
    });
  }, []);

  const appendActivity = (
    list: ActivityLogEntry[],
    category: ActivityCategory,
    title: string,
    detail: string
  ): ActivityLogEntry[] => {
    const entry: ActivityLogEntry = {
      id: makeId('act'),
      timestamp: new Date().toISOString(),
      category,
      title,
      detail,
    };
    return [entry, ...list].slice(0, 40);
  };

  const recordActivity = useCallback(
    (category: ActivityCategory, title: string, detail: string) => {
      persistPlanner((prev) => ({
        ...prev,
        activityLog: appendActivity(prev.activityLog, category, title, detail),
      }));
    },
    [persistPlanner]
  );

  const addStudySession = useCallback(
    (input: {
      date: string;
      startTime: string;
      durationMinutes: number;
      areaNumber: number | null;
      topic: string;
      completed?: boolean;
    }) => {
      const completed = Boolean(input.completed);
      const newSession: StudySessionItem = {
        id: makeId('sess'),
        date: input.date,
        startTime: input.startTime,
        durationMinutes: Math.max(5, Math.min(600, Math.round(input.durationMinutes))),
        areaNumber: input.areaNumber,
        topic: input.topic.trim(),
        completed,
        completedAt: completed ? new Date().toISOString() : null,
        createdAt: new Date().toISOString(),
      };
      persistPlanner((prev) => ({
        ...prev,
        sessions: [newSession, ...prev.sessions],
        activityLog: appendActivity(
          prev.activityLog,
          'planeamento',
          completed ? 'Sessão de estudo registada' : 'Sessão de estudo agendada',
          `${newSession.topic} · ${newSession.durationMinutes} min`
        ),
      }));
    },
    [persistPlanner]
  );

  const toggleStudySessionCompleted = useCallback(
    (sessionId: string) => {
      persistPlanner((prev) => {
        const target = prev.sessions.find((s) => s.id === sessionId);
        if (!target) return prev;
        const nextCompleted = !target.completed;
        return {
          ...prev,
          sessions: prev.sessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  completed: nextCompleted,
                  completedAt: nextCompleted ? new Date().toISOString() : null,
                }
              : s
          ),
          activityLog: appendActivity(
            prev.activityLog,
            'planeamento',
            nextCompleted ? 'Sessão concluída' : 'Sessão reaberta',
            `${target.topic} · ${target.durationMinutes} min`
          ),
        };
      });
    },
    [persistPlanner]
  );

  const deleteStudySession = useCallback(
    (sessionId: string) => {
      persistPlanner((prev) => ({
        ...prev,
        sessions: prev.sessions.filter((s) => s.id !== sessionId),
      }));
    },
    [persistPlanner]
  );

  const addWeeklyGoal = useCallback(
    (input: {
      title: string;
      areaNumber: number | null;
      targetValue: number;
      unit: WeeklyGoalItem['unit'];
      weekLabel: string;
    }) => {
      const goal: WeeklyGoalItem = {
        id: makeId('goal'),
        title: input.title.trim(),
        areaNumber: input.areaNumber,
        targetValue: Math.max(1, Math.round(input.targetValue)),
        currentValue: 0,
        unit: input.unit,
        weekLabel: input.weekLabel.trim() || 'Semana atual',
        createdAt: new Date().toISOString(),
      };
      persistPlanner((prev) => ({
        ...prev,
        weeklyGoals: [goal, ...prev.weeklyGoals],
        activityLog: appendActivity(
          prev.activityLog,
          'planeamento',
          'Objetivo semanal criado',
          `${goal.title} (meta: ${goal.targetValue} ${goal.unit})`
        ),
      }));
    },
    [persistPlanner]
  );

  const adjustWeeklyGoalProgress = useCallback(
    (goalId: string, delta: number) => {
      persistPlanner((prev) => {
        const target = prev.weeklyGoals.find((g) => g.id === goalId);
        if (!target) return prev;
        const nextVal = Math.max(0, Math.min(target.targetValue, target.currentValue + delta));
        const reached = nextVal === target.targetValue && target.currentValue < target.targetValue;
        return {
          ...prev,
          weeklyGoals: prev.weeklyGoals.map((g) =>
            g.id === goalId ? { ...g, currentValue: nextVal } : g
          ),
          activityLog: reached
            ? appendActivity(
                prev.activityLog,
                'planeamento',
                'Objetivo semanal atingido',
                `${target.title} (${target.targetValue} ${target.unit})`
              )
            : prev.activityLog,
        };
      });
    },
    [persistPlanner]
  );

  const deleteWeeklyGoal = useCallback(
    (goalId: string) => {
      persistPlanner((prev) => ({
        ...prev,
        weeklyGoals: prev.weeklyGoals.filter((g) => g.id !== goalId),
      }));
    },
    [persistPlanner]
  );

  const snapshot = useMemo(
    () => computeDashboardSnapshot(curriculum, planner, simHistory, bankAnsweredCount),
    [curriculum, planner, simHistory, bankAnsweredCount]
  );

  const value: PlatformContextValue = {
    curriculum,
    planner,
    simHistory,
    bankAnsweredCount,
    snapshot,
    storageError,
    clearStorageError: () => setStorageError(null),
    refreshFromStorage,
    addStudySession,
    toggleStudySessionCompleted,
    deleteStudySession,
    addWeeklyGoal,
    adjustWeeklyGoalProgress,
    deleteWeeklyGoal,
    recordActivity,
  };

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform tem de ser utilizado dentro de PlatformProvider.');
  }
  return ctx;
}
