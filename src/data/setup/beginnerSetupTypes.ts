import { ModuleSetupPhase, SetupCommonError } from '../../types/knowledge';

export interface BeginnerStepEnrichment {
  prerequisites: string[];
  beginnerTip: string;
  commonErrors: SetupCommonError[];
  extraHowToRun?: string[];
  extraChecks?: string[];
}

export interface ModuleBeginnerSetup {
  estimatedTime: string;
  beginnerDifficulty: 'Iniciante' | 'Intermédio' | 'Intermédio-Avançado';
  firstTimeSummary: string;
  cleanupCommand: string;
  stepsByPhase: Partial<Record<ModuleSetupPhase, BeginnerStepEnrichment>>;
}
