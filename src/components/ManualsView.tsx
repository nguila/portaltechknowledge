import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { EMPTY_MANUAL_PROGRESS, TECHNICAL_MANUAL_MAP } from '../data/manuals';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';
import { ManualProgressState } from '../types/manual';
import { ManualLibraryView } from './manuals/ManualLibraryView';
import { ManualReaderView } from './manuals/ManualReaderView';

interface ManualsViewProps {
  onBackToDashboard: () => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onOpenPecManual: () => void;
  onOpenQuestionBank: (areaNumber?: number) => void;
  onOpenSimulator: () => void;
}

function loadManualProgress(): ManualProgressState {
  const res = readStorageJson<Partial<ManualProgressState>>(
    STORAGE_KEYS.manuals,
    EMPTY_MANUAL_PROGRESS
  );
  return {
    studiedSections: res.value.studiedSections ?? {},
    bookmarks: Array.isArray(res.value.bookmarks) ? res.value.bookmarks : [],
    notes: res.value.notes ?? {},
    readingHistory: Array.isArray(res.value.readingHistory) ? res.value.readingHistory : [],
    lastOpenedModuleId: res.value.lastOpenedModuleId ?? null,
  };
}

export function ManualsView({
  onBackToDashboard,
  onOpenModule26Chapter,
  onOpenPecManual,
  onOpenQuestionBank,
  onOpenSimulator,
}: ManualsViewProps) {
  const { recordActivity } = usePlatform();
  const [progress, setProgress] = useState<ManualProgressState>(loadManualProgress);
  const [openModuleId, setOpenModuleId] = useState<string | null>(null);
  const [openSectionId, setOpenSectionId] = useState<string | undefined>(undefined);

  const persist = (updater: (prev: ManualProgressState) => ManualProgressState) => {
    setProgress((prev) => {
      const next = updater(prev);
      writeStorageJson(STORAGE_KEYS.manuals, next);
      return next;
    });
  };

  const handleOpenManual = (moduleId: string, sectionId?: string) => {
    const mod = TECHNICAL_MANUAL_MAP[moduleId];
    if (!mod) return;
    setOpenModuleId(moduleId);
    setOpenSectionId(sectionId);
    persist((prev) => {
      const entry = {
        moduleId: mod.id,
        moduleCode: mod.code,
        moduleTitle: mod.title,
        sectionId: sectionId ?? 'introducao',
        sectionTitle: sectionId ? `Secção ${sectionId}` : 'Início',
        visitedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        lastOpenedModuleId: mod.id,
        readingHistory: [entry, ...prev.readingHistory.filter((h) => !(h.moduleId === mod.id && h.sectionId === entry.sectionId))].slice(0, 25),
      };
    });
  };

  const handleToggleStudied = (moduleId: string, sectionId: string) => {
    persist((prev) => {
      const current = new Set(prev.studiedSections[moduleId] ?? []);
      const added = !current.has(sectionId);
      if (added) current.add(sectionId);
      else current.delete(sectionId);
      return {
        ...prev,
        studiedSections: { ...prev.studiedSections, [moduleId]: Array.from(current) },
      };
    });
    const mod = TECHNICAL_MANUAL_MAP[moduleId];
    if (mod) {
      recordActivity('curriculo', 'Secção de manual atualizada', `${mod.code} · ${sectionId}`);
    }
  };

  const handleToggleBookmark = (
    moduleId: string,
    moduleCode: string,
    sectionId: string,
    sectionTitle: string
  ) => {
    const id = `${moduleId}:${sectionId}`;
    persist((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== id)
          : [
              { id, moduleId, moduleCode, sectionId, sectionTitle, createdAt: new Date().toISOString() },
              ...prev.bookmarks,
            ],
      };
    });
  };

  const handleSaveNote = (moduleId: string, sectionId: string, text: string) => {
    const key = `${moduleId}:${sectionId}`;
    persist((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [key]: { moduleId, sectionId, text, updatedAt: new Date().toISOString() },
      },
    }));
  };

  const activeManual = openModuleId ? TECHNICAL_MANUAL_MAP[openModuleId] ?? null : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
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
          {activeManual ? `${activeManual.code} · ${activeManual.title}` : 'Manuais Técnicos'}
        </span>
      </nav>

      {activeManual ? (
        <ManualReaderView
          manual={activeManual}
          initialSectionId={openSectionId}
          progress={progress}
          onBackToLibrary={() => setOpenModuleId(null)}
          onToggleStudied={handleToggleStudied}
          onToggleBookmark={handleToggleBookmark}
          onSaveNote={handleSaveNote}
          onOpenQuestionBank={(area) => onOpenQuestionBank(area)}
          onOpenSimulator={onOpenSimulator}
        />
      ) : (
        <ManualLibraryView
          progress={progress}
          onOpenManual={handleOpenManual}
          onOpenModule26Chapter={onOpenModule26Chapter}
          onOpenPecManual={onOpenPecManual}
        />
      )}
    </div>
  );
}
