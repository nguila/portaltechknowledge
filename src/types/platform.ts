export type PlatformModuleId =
  | 'dashboard'
  | 'learning-path'
  | 'thematic-areas'
  | 'technical-manuals'
  | 'question-bank'
  | 'pec-simulator'
  | 'competency-interview'
  | 'technical-english'
  | 'scientific-news'
  | 'ai-tutor'
  | 'statistics'
  | 'study-planner'
  | 'siem-lab'
  | 'artex-monitor'
  | 'kali-linux'
  | 'administration';

export type ModuleReadinessStatus = 'ativo' | 'parcial' | 'em_preparacao';

export interface PlatformModuleCatalogItem {
  id: PlatformModuleId;
  order: number;
  title: string;
  shortTitle: string;
  description: string;
  routeHash: string;
  status: ModuleReadinessStatus;
  phaseNote: string;
  iconKey:
    | 'LayoutDashboard'
    | 'BookMarked'
    | 'Layers'
    | 'BookOpen'
    | 'HelpCircle'
    | 'ClipboardCheck'
    | 'Award'
    | 'Languages'
    | 'Newspaper'
    | 'Bot'
    | 'BarChart3'
    | 'CalendarClock'
    | 'ShieldAlert'
    | 'Radar'
    | 'Terminal'
    | 'Settings2';
}

export interface StudySessionItem {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  durationMinutes: number;
  areaNumber: number | null; // 1..10 or null (geral)
  topic: string;
  completed: boolean;
  completedAt: string | null;
  createdAt: string;
}

export interface WeeklyGoalItem {
  id: string;
  title: string;
  areaNumber: number | null;
  targetValue: number;
  currentValue: number;
  unit: 'horas' | 'subtemas' | 'questões' | 'sessões';
  weekLabel: string;
  createdAt: string;
}

export type ActivityCategory =
  | 'curriculo'
  | 'diagnostico'
  | 'planeamento'
  | 'simulador'
  | 'sistema';

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  category: ActivityCategory;
  title: string;
  detail: string;
}

export interface PlannerState {
  sessions: StudySessionItem[];
  weeklyGoals: WeeklyGoalItem[];
  activityLog: ActivityLogEntry[];
}

export interface AuthSessionState {
  status: 'unconfigured' | 'anonymous' | 'authenticated';
  provider: 'none' | 'firebase' | 'oauth';
  userId: string | null;
  displayName: string | null;
  email: string | null;
  note: string;
}

export interface StudyRecommendation {
  id: string;
  priority: 'alta' | 'media' | 'info';
  title: string;
  reason: string;
  actionLabel: string;
  target:
    | { kind: 'curriculum'; tab: 'overview' | 'explorer' | 'diagnostic' }
    | { kind: 'pec'; tab: 'manual' | 'bank' | 'development' | 'simulator' }
    | { kind: 'planner' }
    | { kind: 'competencies' };
}

export interface PlatformExportBundle {
  schemaVersion: string;
  exportedAt: string;
  keys: Record<string, unknown>;
}
