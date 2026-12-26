import { ModuleVisualShowcase } from '../../types/knowledge';
import { MODULE_VISUALS_01_07 } from './moduleVisuals01_07';
import { MODULE_VISUALS_08_15 } from './moduleVisuals08_15';
import { MODULE_VISUALS_16_20 } from './moduleVisuals16_20';
import { MODULE_VISUALS_21_26 } from './moduleVisuals21_26';

/**
 * Mapa completo das 26 ilustrações técnicas detalhadas com pontos interativos,
 * explicações PT-PT, métricas-chave, notas de aprofundamento e checklists de auditoria.
 */
export const MODULE_VISUALS_BY_ID: Record<string, ModuleVisualShowcase> = {
  ...MODULE_VISUALS_01_07,
  ...MODULE_VISUALS_08_15,
  ...MODULE_VISUALS_16_20,
  ...MODULE_VISUALS_21_26,
};
