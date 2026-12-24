import { useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  FilePenLine,
  HelpCircle,
} from 'lucide-react';
import { PecTab } from '../types/pec';
import { CurriculumTab } from './CurriculumView';
import { PecBankTab } from './pec/PecBankTab';
import { PecDevTab } from './pec/PecDevTab';
import { PecManualTab } from './pec/PecManualTab';
import { PecSimulatorTab } from './pec/PecSimulatorTab';

interface PecPrepViewProps {
  initialTab?: PecTab;
  onTabChange: (tab: PecTab) => void;
  onBackToDashboard: () => void;
  onOpenModule26Chapter: (chapterId: string) => void;
  onOpenCurriculum?: (tab: CurriculumTab) => void;
}

const TABS: { id: PecTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'manual', label: 'A. Estratégia & Manual', icon: BookOpen },
  { id: 'bank', label: 'B. Banco de Perguntas (60)', icon: HelpCircle },
  { id: 'development', label: 'C. Desenvolvimento (10)', icon: FilePenLine },
  { id: 'simulator', label: 'D. Simulador da PEC', icon: ClipboardCheck },
];

export function PecPrepView({
  initialTab = 'manual',
  onTabChange,
  onBackToDashboard,
  onOpenModule26Chapter,
  onOpenCurriculum,
}: PecPrepViewProps) {
  const [activeTab, setActiveTab] = useState<PecTab>(initialTab);
  const [bankAreaFilter, setBankAreaFilter] = useState<number | 'all'>('all');

  const handleSelectTab = (tab: PecTab) => {
    setActiveTab(tab);
    onTabChange(tab);
  };

  const handleJumpToBank = (areaNumber: number) => {
    setBankAreaFilter(areaNumber);
    handleSelectTab('bank');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
      >
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Centro de Conhecimento
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-slate-100">
          Preparação PEC · Anexo II (Áreas 1–10)
        </span>
      </nav>

      {/* Hero Editorial */}
      <section className="mt-5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
              Programa de Preparação · 4 Componentes · Referência PJ / Anexo II
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Preparação Integral para a PEC
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Plano estruturado em três níveis de prioridade de estudo com manual completo da Área 1,
              glossários bilingues PT↔EN, banco de 60 questões de escolha múltipla, 10 cenários de
              desenvolvimento e simulador oficial de 90 minutos com penalização de −0,10.
            </p>
          </div>
          {onOpenCurriculum && (
            <button
              type="button"
              onClick={() => onOpenCurriculum('overview')}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600/50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              Ir para Currículo &amp; Percurso (Fase B)
            </button>
          )}
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Componentes de preparação PEC"
          className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-900"
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-7">
        {activeTab === 'manual' && (
          <PecManualTab
            onOpenModule26Chapter={onOpenModule26Chapter}
            onJumpToBank={handleJumpToBank}
          />
        )}
        {activeTab === 'bank' && (
          <PecBankTab key={String(bankAreaFilter)} initialAreaFilter={bankAreaFilter} />
        )}
        {activeTab === 'development' && <PecDevTab />}
        {activeTab === 'simulator' && <PecSimulatorTab />}
      </div>
    </div>
  );
}
