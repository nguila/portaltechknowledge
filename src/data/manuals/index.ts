import { CURRICULUM_AREAS } from '../curriculum';
import { ManualProgressState, ManualStatus, TechnicalManualModule } from '../../types/manual';
import { MANUAL_A1_M1 } from './area01_m1';
import { MANUAL_A1_M2 } from './area01_m2';
import { MANUAL_A1_M3 } from './area01_m3';
import { MANUAL_A1_M4 } from './area01_m4';
import { MANUAL_A2_M1 } from './area02_m1';
import { MANUAL_A2_M2 } from './area02_m2';
import { MANUAL_A2_M3 } from './area02_m3';
import { MANUAL_A3_M1 } from './area03_m1';
import { MANUAL_A3_M2 } from './area03_m2';
import { MANUAL_A3_M3 } from './area03_m3';
import { MANUAL_A4_M1 } from './area04_m1';
import { MANUAL_A4_M2 } from './area04_m2';
import { MANUAL_A4_M3 } from './area04_m3';
import { MANUAL_A5_M1 } from './area05_m1';
import { MANUAL_A5_M2 } from './area05_m2';
import { MANUAL_A5_M3 } from './area05_m3';
import { MANUAL_A6_M1 } from './area06_m1';
import { MANUAL_A6_M2 } from './area06_m2';
import { MANUAL_A7_M1 } from './area07_m1';
import { MANUAL_A7_M2 } from './area07_m2';
import { MANUAL_A8_M1 } from './area08_m1';
import { MANUAL_A8_M2 } from './area08_m2';
import { MANUAL_A9_M1 } from './area09_m1';
import { MANUAL_A9_M2 } from './area09_m2';
import { MANUAL_A10_M1 } from './area10_m1';

/**
 * Registo completo de manuais técnicos aprofundados (FASE C) — Áreas 1 a 10 (25 módulos).
 */
const COMPLETED_MANUALS_BY_ID: Record<string, TechnicalManualModule> = {
  'a1-m1': MANUAL_A1_M1,
  'a1-m2': MANUAL_A1_M2,
  'a1-m3': MANUAL_A1_M3,
  'a1-m4': MANUAL_A1_M4,
  'a2-m1': MANUAL_A2_M1,
  'a2-m2': MANUAL_A2_M2,
  'a2-m3': MANUAL_A2_M3,
  'a3-m1': MANUAL_A3_M1,
  'a3-m2': MANUAL_A3_M2,
  'a3-m3': MANUAL_A3_M3,
  'a4-m1': MANUAL_A4_M1,
  'a4-m2': MANUAL_A4_M2,
  'a4-m3': MANUAL_A4_M3,
  'a5-m1': MANUAL_A5_M1,
  'a5-m2': MANUAL_A5_M2,
  'a5-m3': MANUAL_A5_M3,
  'a6-m1': MANUAL_A6_M1,
  'a6-m2': MANUAL_A6_M2,
  'a7-m1': MANUAL_A7_M1,
  'a7-m2': MANUAL_A7_M2,
  'a8-m1': MANUAL_A8_M1,
  'a8-m2': MANUAL_A8_M2,
  'a9-m1': MANUAL_A9_M1,
  'a9-m2': MANUAL_A9_M2,
  'a10-m1': MANUAL_A10_M1,
};

export interface ManualCatalogEntry {
  id: string;
  code: string;
  areaNumber: number;
  areaShortTitle: string;
  areaOfficialTitle: string;
  title: string;
  description: string;
  status: ManualStatus;
  estimatedReadingMinutes: number | null;
  complementaryChapterId: string;
  manual: TechnicalManualModule | null;
}

export const TECHNICAL_MANUALS: TechnicalManualModule[] = Object.values(COMPLETED_MANUALS_BY_ID);

export const TECHNICAL_MANUAL_MAP: Record<string, TechnicalManualModule> = COMPLETED_MANUALS_BY_ID;

export const MANUAL_CATALOG: ManualCatalogEntry[] = CURRICULUM_AREAS.flatMap((area) =>
  area.modules.map((mod) => {
    const manual = COMPLETED_MANUALS_BY_ID[mod.id] ?? null;
    return {
      id: mod.id,
      code: mod.code,
      areaNumber: area.areaNumber,
      areaShortTitle: area.shortTitle,
      areaOfficialTitle: area.officialTitle,
      title: mod.title,
      description: mod.description,
      status: manual ? manual.status : 'planeado',
      estimatedReadingMinutes: manual ? manual.estimatedReadingMinutes : null,
      complementaryChapterId: mod.complementaryChapterId ?? area.complementaryChapterId,
      manual,
    };
  })
);

export const EMPTY_MANUAL_PROGRESS: ManualProgressState = {
  studiedSections: {},
  bookmarks: [],
  notes: {},
  readingHistory: [],
  lastOpenedModuleId: null,
};

export function searchManuals(query: string): {
  moduleId: string;
  moduleCode: string;
  moduleTitle: string;
  sectionId: string;
  sectionTitle: string;
  snippet: string;
}[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const results: {
    moduleId: string;
    moduleCode: string;
    moduleTitle: string;
    sectionId: string;
    sectionTitle: string;
    snippet: string;
  }[] = [];

  for (const mod of TECHNICAL_MANUALS) {
    const check = (sectionId: string, sectionTitle: string, text: string) => {
      const idx = text.toLowerCase().indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 50);
        const end = Math.min(text.length, idx + 110);
        results.push({
          moduleId: mod.id,
          moduleCode: mod.code,
          moduleTitle: mod.title,
          sectionId,
          sectionTitle,
          snippet: (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : ''),
        });
      }
    };

    check('introducao', 'Introdução', `${mod.title} ${mod.subtitle} ${mod.introduction.join(' ')}`);
    for (const c of mod.fundamentalConcepts) {
      check('fundamentos', 'Conceitos fundamentais', `${c.heading}: ${c.body} ${(c.bulletPoints ?? []).join(' ')}`);
    }
    for (const d of mod.deepExplanation) {
      check('aprofundamento', 'Explicação aprofundada', `${d.heading}: ${d.body} ${(d.bulletPoints ?? []).join(' ')}`);
    }
    for (const ex of mod.technicalExamples) {
      check('exemplos', 'Exemplos técnicos', `${ex.title} ${ex.explanation} ${ex.code}`);
    }
    for (const g of mod.bilingualGlossary) {
      check('terminologia', 'Terminologia PT ↔ EN', `${g.pt} / ${g.en}: ${g.definition}`);
    }
    for (const ref of mod.references) {
      check('referencias', 'Referências', `${ref.title} — ${ref.source}`);
    }
  }

  return results.slice(0, 30);
}
