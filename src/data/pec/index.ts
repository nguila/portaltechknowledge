import { PecMcqQuestion } from '../../types/pec';
import { PEC_DEV_QUESTIONS } from './devQuestions';
import { PEC_MCQS_PART1 } from './questionBankPart1';
import { PEC_MCQS_PART2 } from './questionBankPart2';
import {
  PEC_AREA_1_MANUAL_SECTIONS,
  PEC_AREAS_META,
  PEC_PRIORITY_DISCLAIMER,
  PEC_STRATEGIC_NOTE,
  PEC_STUDY_LEVELS,
} from './studyPlanAndArea1';

export {
  PEC_AREA_1_MANUAL_SECTIONS,
  PEC_AREAS_META,
  PEC_DEV_QUESTIONS,
  PEC_PRIORITY_DISCLAIMER,
  PEC_STRATEGIC_NOTE,
  PEC_STUDY_LEVELS,
};

const RAW_PEC_MCQ_BANK: PecMcqQuestion[] = [...PEC_MCQS_PART1, ...PEC_MCQS_PART2];

/** Rotação determinística para distribuir equilibradamente a opção correta entre A, B, C e D (~25% cada). */
function balanceQuestionOptions(q: PecMcqQuestion, idx: number): PecMcqQuestion {
  const targetIdx = idx % 4;
  const shift = (targetIdx - q.correctIndex + 4) % 4;
  if (shift === 0) return q;
  const rotated: [string, string, string, string] = ['', '', '', ''];
  for (let i = 0; i < 4; i++) {
    rotated[(i + shift) % 4] = q.options[i];
  }
  return {
    ...q,
    options: rotated,
    correctIndex: targetIdx as 0 | 1 | 2 | 3,
  };
}

export const PEC_MCQ_BANK: PecMcqQuestion[] = RAW_PEC_MCQ_BANK.map(balanceQuestionOptions);

export const PEC_SCORING = {
  totalMcq: 40,
  totalDev: 2,
  durationMinutes: 90,
  toleranceMinutes: 15,
  mcqRightValue: 0.4, // 40 x 0.40 = 16.00 valores
  mcqWrongPenalty: 0.1, // -0.10 por resposta errada
  mcqBlankValue: 0.0,
  mcqMaxScore: 16.0,
  devPointsEach: 2.0, // 2 x 2.00 = 4.00 valores
  devMaxScore: 4.0,
  totalMaxScore: 20.0,
} as const;
