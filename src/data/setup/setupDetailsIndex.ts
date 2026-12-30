import { ModuleSetupGuide } from '../../types/knowledge';
import { BEGINNER_SETUP_01_13 } from './beginnerSetup01_13';
import { BEGINNER_SETUP_14_25 } from './beginnerSetup14_25';
import { ModuleBeginnerSetup } from './beginnerSetupTypes';
import { SETUP_DETAILS_01_08 } from './setupDetails01_08';
import { SETUP_DETAILS_09_16 } from './setupDetails09_16';
import { SETUP_DETAILS_17_AI } from './setupDetails17_ai';
import { ModuleSetupEnrichment } from './setupDetailsTypes';

export const ALL_SETUP_DETAILS: Record<string, ModuleSetupEnrichment> = {
  ...SETUP_DETAILS_01_08,
  ...SETUP_DETAILS_09_16,
  ...SETUP_DETAILS_17_AI,
};

export const ALL_BEGINNER_SETUPS: Record<string, ModuleBeginnerSetup> = {
  ...BEGINNER_SETUP_01_13,
  ...BEGINNER_SETUP_14_25,
};

function mergeUniqueStrings(base: string[], extra?: string[]): string[] {
  if (!extra || extra.length === 0) return base;
  const seen = new Set(
    base.map((item) => item.trim().toLowerCase().replace(/[.\s]+$/g, ''))
  );
  const merged = [...base];
  for (const candidate of extra) {
    const normalized = candidate.trim().toLowerCase().replace(/[.\s]+$/g, '');
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    merged.push(candidate);
  }
  return merged;
}

export function applySetupDetails(
  moduleId: string,
  guide: ModuleSetupGuide | undefined
): ModuleSetupGuide | undefined {
  if (!guide) return undefined;
  const details = ALL_SETUP_DETAILS[moduleId];
  const beginner = ALL_BEGINNER_SETUPS[moduleId];
  if (!details && !beginner) return guide;

  return {
    ...guide,
    downloadableAssets: details?.downloadableAssets ?? guide.downloadableAssets,
    estimatedTime: guide.estimatedTime ?? beginner?.estimatedTime,
    beginnerDifficulty: guide.beginnerDifficulty ?? beginner?.beginnerDifficulty,
    firstTimeSummary: guide.firstTimeSummary ?? beginner?.firstTimeSummary,
    cleanupCommand: guide.cleanupCommand ?? beginner?.cleanupCommand,
    steps: guide.steps.map((step) => {
      const stepExtra = details?.stepsByPhase?.[step.phase];
      const beginnerStep = beginner?.stepsByPhase?.[step.phase];

      const baseHowToRun =
        stepExtra && step.howToRun.length <= 1
          ? (stepExtra.howToRun ?? step.howToRun)
          : step.howToRun;

      const baseExpectedOutput =
        stepExtra && !step.commandDetails
          ? (stepExtra.expectedOutput ?? step.expectedOutput)
          : step.expectedOutput;

      return {
        ...step,
        commandDetails: step.commandDetails ?? stepExtra?.commandDetails,
        howToRun: mergeUniqueStrings(baseHowToRun, beginnerStep?.extraHowToRun),
        expectedOutput: baseExpectedOutput,
        prerequisites: mergeUniqueStrings(
          step.prerequisites ?? [],
          beginnerStep?.prerequisites
        ),
        verificationCriteria: mergeUniqueStrings(
          step.verificationCriteria,
          beginnerStep?.extraChecks
        ),
        beginnerTip: step.beginnerTip ?? beginnerStep?.beginnerTip,
        commonErrors: step.commonErrors ?? beginnerStep?.commonErrors,
      };
    }),
  };
}

