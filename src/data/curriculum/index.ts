import {
  CurriculumArea,
  CurriculumModule,
  CurriculumProgressState,
  CurriculumSubtopic,
  LearningStatus,
} from '../../types/curriculum';
import { CURRICULUM_AREAS_01_05 } from './areas01_05';
import { CURRICULUM_AREAS_06_10 } from './areas06_10';
import { DIAGNOSTIC_ITEMS } from './diagnostic';

export { DIAGNOSTIC_ITEMS };

export const CURRICULUM_AREAS: CurriculumArea[] = [
  ...CURRICULUM_AREAS_01_05,
  ...CURRICULUM_AREAS_06_10,
];

export const ALL_CURRICULUM_MODULES: CurriculumModule[] = CURRICULUM_AREAS.flatMap((a) => a.modules).sort(
  (a, b) => a.orderInPath - b.orderInPath
);

export const CURRICULUM_MODULE_MAP: Record<string, CurriculumModule> = Object.fromEntries(
  ALL_CURRICULUM_MODULES.map((m) => [m.id, m])
);

export const EMPTY_CURRICULUM_PROGRESS: CurriculumProgressState = {
  subtopicStatus: {},
  moduleStatusOverride: {},
  diagnostic: {},
  diagnosticCompletedAt: null,
  lastVisitedModuleId: null,
};

export function getModuleSubtopics(mod: CurriculumModule): CurriculumSubtopic[] {
  return mod.topics.flatMap((t) => t.subtopics);
}

export function getSubtopicStatus(
  progress: CurriculumProgressState,
  subtopicId: string
): LearningStatus {
  return progress.subtopicStatus[subtopicId] ?? 'nao_iniciado';
}

export function getModuleEffectiveStatus(
  progress: CurriculumProgressState,
  mod: CurriculumModule
): LearningStatus {
  const override = progress.moduleStatusOverride[mod.id];
  const subs = getModuleSubtopics(mod);
  if (subs.length === 0) return override ?? 'nao_iniciado';

  const statuses = subs.map((s) => getSubtopicStatus(progress, s.id));
  if (statuses.some((s) => s === 'revisao')) return 'revisao';
  if (statuses.every((s) => s === 'concluido')) return 'concluido';
  if (statuses.some((s) => s === 'em_progresso' || s === 'concluido')) return 'em_progresso';
  return override ?? 'nao_iniciado';
}

export function getModuleCompletionPct(
  progress: CurriculumProgressState,
  mod: CurriculumModule
): number {
  const subs = getModuleSubtopics(mod);
  if (subs.length === 0) return 0;
  const done = subs.filter((s) => getSubtopicStatus(progress, s.id) === 'concluido').length;
  return Math.round((done / subs.length) * 100);
}

export function getAreaMetrics(progress: CurriculumProgressState, area: CurriculumArea) {
  const allSubs = area.modules.flatMap(getModuleSubtopics);
  const doneSubs = allSubs.filter((s) => getSubtopicStatus(progress, s.id) === 'concluido').length;
  const reviewSubs = allSubs.filter((s) => getSubtopicStatus(progress, s.id) === 'revisao').length;
  const inProgressSubs = allSubs.filter(
    (s) => getSubtopicStatus(progress, s.id) === 'em_progresso'
  ).length;
  const totalHours = area.modules.reduce((acc, m) => acc + m.estimatedHours, 0);
  const remainingHours = area.modules.reduce((acc, m) => {
    const pct = getModuleCompletionPct(progress, m);
    return acc + m.estimatedHours * (1 - pct / 100);
  }, 0);

  const moduleStatuses = area.modules.map((m) => getModuleEffectiveStatus(progress, m));
  let areaStatus: LearningStatus = 'nao_iniciado';
  if (moduleStatuses.some((s) => s === 'revisao')) areaStatus = 'revisao';
  else if (moduleStatuses.every((s) => s === 'concluido')) areaStatus = 'concluido';
  else if (moduleStatuses.some((s) => s === 'em_progresso' || s === 'concluido'))
    areaStatus = 'em_progresso';

  return {
    totalModules: area.modules.length,
    completedModules: moduleStatuses.filter((s) => s === 'concluido').length,
    totalSubtopics: allSubs.length,
    completedSubtopics: doneSubs,
    inProgressSubtopics: inProgressSubs,
    reviewSubtopics: reviewSubs,
    completionPct: allSubs.length > 0 ? Math.round((doneSubs / allSubs.length) * 100) : 0,
    totalHours,
    remainingHours: Number(remainingHours.toFixed(1)),
    status: areaStatus,
  };
}

export function getGlobalCurriculumMetrics(progress: CurriculumProgressState) {
  const areaMetrics = CURRICULUM_AREAS.map((a) => getAreaMetrics(progress, a));
  const totalSubtopics = areaMetrics.reduce((acc, m) => acc + m.totalSubtopics, 0);
  const completedSubtopics = areaMetrics.reduce((acc, m) => acc + m.completedSubtopics, 0);
  const inProgressSubtopics = areaMetrics.reduce((acc, m) => acc + m.inProgressSubtopics, 0);
  const reviewSubtopics = areaMetrics.reduce((acc, m) => acc + m.reviewSubtopics, 0);
  const totalModules = ALL_CURRICULUM_MODULES.length;
  const completedModules = areaMetrics.reduce((acc, m) => acc + m.completedModules, 0);
  const totalHours = areaMetrics.reduce((acc, m) => acc + m.totalHours, 0);
  const remainingHours = areaMetrics.reduce((acc, m) => acc + m.remainingHours, 0);

  return {
    totalAreas: CURRICULUM_AREAS.length,
    completedAreas: areaMetrics.filter((m) => m.status === 'concluido').length,
    totalModules,
    completedModules,
    totalSubtopics,
    completedSubtopics,
    inProgressSubtopics,
    reviewSubtopics,
    notStartedSubtopics: totalSubtopics - completedSubtopics - inProgressSubtopics - reviewSubtopics,
    completionPct: totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0,
    totalHours,
    remainingHours: Number(remainingHours.toFixed(1)),
  };
}
