import { PlatformExportBundle } from '../types/platform';

export const STORAGE_KEYS = {
  theme: 'tech-knowledge-theme',
  curriculum: 'pj-science-curriculum-progress-v1',
  planner: 'pj-science-planner-v1',
  manuals: 'pj-science-manuals-v1',
  pecBank: 'pec-bank-answers-v1',
  pecDevDrafts: 'pec-dev-drafts-v1',
  pecDevRubrics: 'pec-dev-rubrics-v1',
  pecSimHistory: 'pec-sim-history-v1',
  qbank: 'pj-science-qbank-v1',
  interviews: 'pj-science-interviews-v1',
  english: 'pj-science-english-v1',
  news: 'pj-science-news-v1',
  tutor: 'pj-science-tutor-v1',
  spacedRepetition: 'pj-science-sr-v1',
  admin: 'pj-science-admin-v1',
} as const;

export type StorageKeyName = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export interface StorageReadResult<T> {
  value: T;
  ok: boolean;
  error?: string;
}

export function isLocalStorageAvailable(): boolean {
  try {
    const testKey = '__pj_science_probe__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function readStorageJson<T>(key: string, fallback: T): StorageReadResult<T> {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return { value: fallback, ok: true };
    const parsed = JSON.parse(raw) as T;
    return { value: parsed, ok: true };
  } catch (err) {
    return {
      value: fallback,
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao ler dados locais.',
    };
  }
}

export function writeStorageJson<T>(
  key: string,
  value: T
): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('pj-science-storage-updated', { detail: { key } }));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao gravar dados locais.',
    };
  }
}

export function removeStorageKey(key: string): { ok: boolean; error?: string } {
  try {
    window.localStorage.removeItem(key);
    window.dispatchEvent(new CustomEvent('pj-science-storage-updated', { detail: { key } }));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao remover chave local.',
    };
  }
}

export function getStorageDiagnostics(): {
  available: boolean;
  entries: { key: string; exists: boolean; bytes: number }[];
  totalBytes: number;
} {
  const available = isLocalStorageAvailable();
  if (!available) {
    return { available: false, entries: [], totalBytes: 0 };
  }
  const entries = Object.values(STORAGE_KEYS).map((key) => {
    const raw = window.localStorage.getItem(key);
    const bytes = raw ? new Blob([raw]).size : 0;
    return { key, exists: raw !== null, bytes };
  });
  return {
    available: true,
    entries,
    totalBytes: entries.reduce((sum, e) => sum + e.bytes, 0),
  };
}

export function buildExportBundle(): PlatformExportBundle {
  const keys: Record<string, unknown> = {};
  for (const key of Object.values(STORAGE_KEYS)) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        keys[key] = JSON.parse(raw);
      }
    } catch {
      // skip corrupted key
    }
  }
  return {
    schemaVersion: '1.0',
    exportedAt: new Date().toISOString(),
    keys,
  };
}

export function importExportBundle(bundle: PlatformExportBundle): {
  ok: boolean;
  restoredCount: number;
  error?: string;
} {
  if (!bundle || typeof bundle !== 'object' || !bundle.keys || typeof bundle.keys !== 'object') {
    return { ok: false, restoredCount: 0, error: 'Formato de ficheiro de backup inválido.' };
  }
  const allowed = new Set<string>(Object.values(STORAGE_KEYS));
  let restoredCount = 0;
  try {
    for (const [k, v] of Object.entries(bundle.keys)) {
      if (!allowed.has(k)) continue;
      window.localStorage.setItem(k, JSON.stringify(v));
      restoredCount += 1;
    }
    window.dispatchEvent(new CustomEvent('pj-science-storage-updated', { detail: { key: '*' } }));
    return { ok: true, restoredCount };
  } catch (err) {
    return {
      ok: false,
      restoredCount,
      error: err instanceof Error ? err.message : 'Falha ao importar backup.',
    };
  }
}

export function clearAllPlatformData(): { ok: boolean; error?: string } {
  try {
    for (const key of Object.values(STORAGE_KEYS)) {
      if (key === STORAGE_KEYS.theme) continue;
      window.localStorage.removeItem(key);
    }
    window.dispatchEvent(new CustomEvent('pj-science-storage-updated', { detail: { key: '*' } }));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao limpar dados locais.',
    };
  }
}
