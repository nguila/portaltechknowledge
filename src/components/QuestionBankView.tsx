import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Filter,
  HelpCircle,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  buildUnifiedQuestionBank,
  EMPTY_QBANK_STATE,
  isDuplicateQuestion,
} from '../data/questionBank/extendedItems';
import { TECHNICAL_MANUALS } from '../data/manuals';
import { PEC_AREAS_META } from '../data/pec';
import { generateQuestionDrafts } from '../services/aiClient';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';
import {
  PendingAiDraft,
  QUESTION_ORIGIN_LABELS,
  QUESTION_TYPE_LABELS,
  QuestionBankItem,
  QuestionBankState,
  QuestionDifficulty,
  QuestionOrigin,
  QuestionType,
} from '../types/questionBank';

interface QuestionBankViewProps {
  onBackToDashboard: () => void;
  onOpenSimulator: () => void;
}

type BankSubTab = 'practice' | 'missed' | 'ai-drafts' | 'stats';

function loadQBankState(): QuestionBankState {
  const res = readStorageJson<Partial<QuestionBankState>>(STORAGE_KEYS.qbank, EMPTY_QBANK_STATE);
  return {
    records: res.value.records && typeof res.value.records === 'object' ? res.value.records : {},
    approvedCustomItems: Array.isArray(res.value.approvedCustomItems)
      ? res.value.approvedCustomItems
      : [],
    pendingDrafts: Array.isArray(res.value.pendingDrafts) ? res.value.pendingDrafts : [],
    lastUpdatedAt: res.value.lastUpdatedAt ?? null,
  };
}

export function QuestionBankView({ onBackToDashboard, onOpenSimulator }: QuestionBankViewProps) {
  const [state, setState] = useState<QuestionBankState>(() => loadQBankState());
  const [subTab, setSubTab] = useState<BankSubTab>('practice');

  // Filters
  const [areaFilter, setAreaFilter] = useState<number | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<QuestionType | 'all'>('all');
  const [diffFilter, setDiffFilter] = useState<QuestionDifficulty | 'all'>('all');
  const [originFilter, setOriginFilter] = useState<QuestionOrigin | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [feedbackMode, setFeedbackMode] = useState<'imediato' | 'diferido'>('imediato');
  const [deferredRevealed, setDeferredRevealed] = useState(false);

  // Per-question draft inputs
  const [choiceInputs, setChoiceInputs] = useState<Record<string, number>>({});
  const [boolInputs, setBoolInputs] = useState<Record<string, boolean>>({});
  const [matchInputs, setMatchInputs] = useState<Record<string, Record<number, number>>>({});
  const [textInputs, setTextInputs] = useState<Record<string, string>>({});
  const [checkedThisSession, setCheckedThisSession] = useState<Record<string, boolean>>({});
  const [sessionResult, setSessionResult] = useState<Record<string, boolean>>({});

  // AI Draft Generator state
  const [genArea, setGenArea] = useState<number>(1);
  const [genManualId, setGenManualId] = useState<string>('a1-m1');
  const [genTopic, setGenTopic] = useState('');
  const [genDiff, setGenDiff] = useState<QuestionDifficulty>('Intermédia');
  const [genCount, setGenCount] = useState<number>(3);
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [genNotice, setGenNotice] = useState<string | null>(null);

  const persist = (next: QuestionBankState) => {
    const stamped = { ...next, lastUpdatedAt: new Date().toISOString() };
    setState(stamped);
    writeStorageJson(STORAGE_KEYS.qbank, stamped);
  };

  const allItems = useMemo(
    () => buildUnifiedQuestionBank(state.approvedCustomItems),
    [state.approvedCustomItems]
  );

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allItems.filter((item) => {
      if (areaFilter !== 'all' && item.areaNumber !== areaFilter) return false;
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (diffFilter !== 'all' && item.difficulty !== diffFilter) return false;
      if (originFilter !== 'all' && item.origin !== originFilter) return false;
      if (subTab === 'missed') {
        const rec = state.records[item.id];
        if (!rec || rec.wrongCount === 0) return false;
      }
      if (q) {
        const haystack = `${item.statement} ${item.topic} ${item.reference}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allItems, areaFilter, typeFilter, diffFilter, originFilter, searchTerm, subTab, state.records]);

  const recordAnswer = (item: QuestionBankItem, isCorrect: boolean, userAnswerLabel?: string) => {
    const prev = state.records[item.id];
    const nextRec = {
      questionId: item.id,
      areaNumber: item.areaNumber,
      type: item.type,
      attempts: (prev?.attempts ?? 0) + 1,
      correctCount: (prev?.correctCount ?? 0) + (isCorrect ? 1 : 0),
      wrongCount: (prev?.wrongCount ?? 0) + (isCorrect ? 0 : 1),
      lastCorrect: isCorrect,
      lastAnsweredAt: new Date().toISOString(),
      lastUserAnswer: userAnswerLabel,
    };
    setCheckedThisSession((m) => ({ ...m, [item.id]: true }));
    setSessionResult((m) => ({ ...m, [item.id]: isCorrect }));
    persist({
      ...state,
      records: { ...state.records, [item.id]: nextRec },
    });
  };

  const evaluateChoice = (item: QuestionBankItem, picked: number) => {
    setChoiceInputs((m) => ({ ...m, [item.id]: picked }));
    if (feedbackMode === 'imediato' && item.correctIndex !== undefined) {
      recordAnswer(item, picked === item.correctIndex, String.fromCharCode(65 + picked));
    }
  };

  const evaluateBool = (item: QuestionBankItem, picked: boolean) => {
    setBoolInputs((m) => ({ ...m, [item.id]: picked }));
    if (feedbackMode === 'imediato' && item.correctBoolean !== undefined) {
      recordAnswer(item, picked === item.correctBoolean, picked ? 'Verdadeiro' : 'Falso');
    }
  };

  const evaluateMatching = (item: QuestionBankItem) => {
    const pairs = item.pairs ?? [];
    const current = matchInputs[item.id] ?? {};
    if (Object.keys(current).length < pairs.length) return;
    const allCorrect = pairs.every((_, idx) => current[idx] === idx);
    recordAnswer(item, allCorrect, `${pairs.filter((_, idx) => current[idx] === idx).length}/${pairs.length} pares`);
  };

  const evaluateShortAnswer = (item: QuestionBankItem) => {
    const ans = (textInputs[item.id] ?? '').trim();
    if (!ans) return;
    const norm = ans.toLowerCase();
    const keywords = item.expectedKeywords ?? [];
    const hits = keywords.filter((k) => norm.includes(k.toLowerCase())).length;
    const isCorrect = keywords.length > 0 ? hits >= Math.min(2, keywords.length) : false;
    recordAnswer(item, isCorrect, ans.slice(0, 120));
  };

  const revealDeferredSession = () => {
    const nextRecords = { ...state.records };
    const nextChecked = { ...checkedThisSession };
    const nextResults = { ...sessionResult };

    for (const item of filteredItems) {
      if (item.type === 'escolha_multipla' || item.type === 'cenario' || item.type === 'identificacao') {
        const picked = choiceInputs[item.id];
        if (picked !== undefined && item.correctIndex !== undefined) {
          const ok = picked === item.correctIndex;
          const prev = nextRecords[item.id];
          nextRecords[item.id] = {
            questionId: item.id,
            areaNumber: item.areaNumber,
            type: item.type,
            attempts: (prev?.attempts ?? 0) + 1,
            correctCount: (prev?.correctCount ?? 0) + (ok ? 1 : 0),
            wrongCount: (prev?.wrongCount ?? 0) + (ok ? 0 : 1),
            lastCorrect: ok,
            lastAnsweredAt: new Date().toISOString(),
            lastUserAnswer: String.fromCharCode(65 + picked),
          };
          nextChecked[item.id] = true;
          nextResults[item.id] = ok;
        }
      } else if (item.type === 'verdadeiro_falso') {
        const picked = boolInputs[item.id];
        if (picked !== undefined && item.correctBoolean !== undefined) {
          const ok = picked === item.correctBoolean;
          const prev = nextRecords[item.id];
          nextRecords[item.id] = {
            questionId: item.id,
            areaNumber: item.areaNumber,
            type: item.type,
            attempts: (prev?.attempts ?? 0) + 1,
            correctCount: (prev?.correctCount ?? 0) + (ok ? 1 : 0),
            wrongCount: (prev?.wrongCount ?? 0) + (ok ? 0 : 1),
            lastCorrect: ok,
            lastAnsweredAt: new Date().toISOString(),
            lastUserAnswer: picked ? 'Verdadeiro' : 'Falso',
          };
          nextChecked[item.id] = true;
          nextResults[item.id] = ok;
        }
      }
    }
    setCheckedThisSession(nextChecked);
    setSessionResult(nextResults);
    setDeferredRevealed(true);
    persist({ ...state, records: nextRecords });
  };

  const resetSessionMarks = () => {
    setChoiceInputs({});
    setBoolInputs({});
    setMatchInputs({});
    setTextInputs({});
    setCheckedThisSession({});
    setSessionResult({});
    setDeferredRevealed(false);
  };

  const handleGenerateDrafts = async () => {
    setGenLoading(true);
    setGenError(null);
    setGenNotice(null);
    try {
      const selectedManual = TECHNICAL_MANUALS.find((m) => m.id === genManualId && m.areaNumber === genArea);
      const excerpt = selectedManual
        ? [
            selectedManual.title,
            ...selectedManual.introduction.slice(0, 2),
            ...selectedManual.fundamentalConcepts.slice(0, 2).map((c) => `${c.heading}: ${c.body}`),
          ].join('\n\n')
        : '';

      const res = await generateQuestionDrafts({
        areaNumber: genArea,
        topic: genTopic.trim() || selectedManual?.title || `Área ${genArea}`,
        difficulty: genDiff,
        excerpt,
        count: genCount,
      });

      const newDrafts: PendingAiDraft[] = res.drafts.map((d, idx) => ({
        ...d,
        draftId: `draft-${Date.now()}-${idx}`,
        createdAt: new Date().toISOString(),
      }));

      persist({
        ...state,
        pendingDrafts: [...newDrafts, ...state.pendingDrafts],
      });
      setGenNotice(
        `${newDrafts.length} rascunho(s) gerado(s) com ${res.model}. Revê cada item manualmente antes de aprovar para o banco definitivo.`
      );
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Erro ao gerar rascunhos com IA.');
    } finally {
      setGenLoading(false);
    }
  };

  const approveDraft = (draft: PendingAiDraft) => {
    if (isDuplicateQuestion(draft.question, allItems)) {
      setGenError('Duplicado detetado: já existe uma questão idêntica no banco.');
      return;
    }
    const approved: QuestionBankItem = {
      id: `ai-${Date.now()}`,
      type: 'escolha_multipla',
      areaNumber: draft.areaNumber,
      topic: draft.topic,
      difficulty: draft.difficulty,
      origin: 'original',
      reference: `${draft.reference} [validado manualmente]`,
      statement: draft.question,
      options: [...draft.options],
      correctIndex: draft.correctIndex,
      wrongRationales: draft.wrongRationales,
      explanation: draft.explanation,
      isAiDraftApproved: true,
    };
    persist({
      ...state,
      approvedCustomItems: [approved, ...state.approvedCustomItems],
      pendingDrafts: state.pendingDrafts.filter((d) => d.draftId !== draft.draftId),
    });
    setGenNotice('Questão validada manualmente e adicionada ao banco definitivo.');
  };

  const rejectDraft = (draftId: string) => {
    persist({
      ...state,
      pendingDrafts: state.pendingDrafts.filter((d) => d.draftId !== draftId),
    });
  };

  const stats = useMemo(() => {
    const records = Object.values(state.records);
    const totalAttempts = records.reduce((s, r) => s + r.attempts, 0);
    const totalCorrect = records.reduce((s, r) => s + r.correctCount, 0);
    const totalWrong = records.reduce((s, r) => s + r.wrongCount, 0);
    const missedQuestions = records.filter((r) => r.wrongCount > 0).sort((a, b) => b.wrongCount - a.wrongCount);
    const repeatedErrors = records.filter((r) => r.wrongCount >= 2);
    const byType = new Map<QuestionType, number>();
    for (const item of allItems) {
      byType.set(item.type, (byType.get(item.type) ?? 0) + 1);
    }
    return {
      totalItems: allItems.length,
      answeredUnique: records.length,
      totalAttempts,
      totalCorrect,
      totalWrong,
      accuracyPct: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0,
      missedQuestions,
      repeatedErrors,
      byType,
    };
  }, [allItems, state.records]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Voltar ao Dashboard
          </button>
          <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
            FASE D · Banco de Perguntas e Exercícios
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Banco Técnico Multiformato ({stats.totalItems} questões)
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Sete tipos de exercícios pedagógicos com origem identificada, explicação técnica e registo persistente de erros repetidos. Nenhuma questão pedagógica ou gerada por IA é apresentada como prova oficial anterior.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSimulator}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Abrir Simulador PEC
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'practice', label: `Praticar (${allItems.length})` },
          { id: 'missed', label: `Rever Erradas (${stats.missedQuestions.length})` },
          { id: 'ai-drafts', label: `Rascunhos IA (${state.pendingDrafts.length})` },
          { id: 'stats', label: 'Estatísticas & Erros' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id as BankSubTab)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === tab.id
                ? 'bg-slate-900 text-white dark:bg-blue-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Practice & Missed tabs */}
      {(subTab === 'practice' || subTab === 'missed') && (
        <div className="space-y-5">
          {/* Filter bar */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <Filter className="h-4 w-4 text-blue-600" aria-hidden="true" />
              Filtros pedagógicos
              <span className="ml-auto font-mono text-slate-500">
                {filteredItems.length} resultado(s)
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              <select
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">Todas as áreas (1–10)</option>
                {PEC_AREAS_META.map((a) => (
                  <option key={a.areaNumber} value={a.areaNumber}>
                    Área {a.areaNumber}: {a.shortTitle}
                  </option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as QuestionType | 'all')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">Todos os 7 tipos</option>
                {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => (
                  <option key={t} value={t}>
                    {QUESTION_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>

              <select
                value={diffFilter}
                onChange={(e) => setDiffFilter(e.target.value as QuestionDifficulty | 'all')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">Qualquer dificuldade</option>
                <option value="Base">Base</option>
                <option value="Intermédia">Intermédia</option>
                <option value="Avançada">Avançada</option>
              </select>

              <select
                value={originFilter}
                onChange={(e) => setOriginFilter(e.target.value as QuestionOrigin | 'all')}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="all">Todas as origens</option>
                <option value="original">Original</option>
                <option value="adaptada">Adaptada</option>
                <option value="fonte_autorizada">Fonte autorizada</option>
              </select>

              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar enunciado ou tema..."
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-500">Correção:</span>
                <button
                  type="button"
                  onClick={() => {
                    setFeedbackMode('imediato');
                    setDeferredRevealed(false);
                  }}
                  className={`rounded px-2.5 py-1 font-semibold ${
                    feedbackMode === 'imediato'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400'
                  }`}
                >
                  Imediata
                </button>
                <button
                  type="button"
                  onClick={() => setFeedbackMode('diferido')}
                  className={`rounded px-2.5 py-1 font-semibold ${
                    feedbackMode === 'diferido'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400'
                  }`}
                >
                  No final
                </button>
              </div>

              <div className="flex items-center gap-2">
                {feedbackMode === 'diferido' && !deferredRevealed && (
                  <button
                    type="button"
                    onClick={revealDeferredSession}
                    className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-500"
                  >
                    Corrigir respostas da lista
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetSessionMarks}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpar seleção
                </button>
              </div>
            </div>
          </section>

          {/* Items list */}
          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              {subTab === 'missed'
                ? 'Ainda não existem questões erradas registadas para rever com os filtros atuais.'
                : 'Nenhuma questão corresponde aos filtros selecionados.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item, idx) => {
                const rec = state.records[item.id];
                const isRevealed = Boolean(checkedThisSession[item.id]);
                const lastOk = sessionResult[item.id];
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                        #{idx + 1} · Área {item.areaNumber}
                        {item.moduleCode ? ` (${item.moduleCode})` : ''}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {QUESTION_TYPE_LABELS[item.type]}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        {item.difficulty}
                      </span>
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                        {QUESTION_ORIGIN_LABELS[item.origin]}
                        {item.isAiDraftApproved ? ' · IA validada' : ''}
                      </span>
                      {rec && rec.wrongCount >= 2 && (
                        <span className="ml-auto inline-flex items-center gap-1 rounded bg-rose-100 px-2 py-0.5 font-semibold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Erro repetido ({rec.wrongCount}×)
                        </span>
                      )}
                    </div>

                    <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.topic}
                      {item.subtopic ? ` · ${item.subtopic}` : ''}
                    </div>

                    {item.scenarioContext && (
                      <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                        <strong>Cenário:</strong> {item.scenarioContext}
                      </div>
                    )}

                    <h3 className="mt-2.5 text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-white">
                      {item.statement}
                    </h3>

                    {/* Choice-based */}
                    {(item.type === 'escolha_multipla' ||
                      item.type === 'cenario' ||
                      item.type === 'identificacao') &&
                      item.options && (
                        <div className="mt-3 space-y-2">
                          {item.options.map((opt, optIdx) => {
                            const selected = choiceInputs[item.id] === optIdx;
                            const isCorrectOpt = item.correctIndex === optIdx;
                            let cls =
                              'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200';
                            if (isRevealed) {
                              if (isCorrectOpt) {
                                cls =
                                  'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200';
                              } else if (selected && !isCorrectOpt) {
                                cls =
                                  'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-200';
                              }
                            } else if (selected) {
                              cls =
                                'border-blue-600 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => evaluateChoice(item, optIdx)}
                                className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${cls}`}
                              >
                                <span className="font-mono font-semibold">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className="flex-1">{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}

                    {/* True / False */}
                    {item.type === 'verdadeiro_falso' && (
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {[true, false].map((val) => {
                          const selected = boolInputs[item.id] === val;
                          const isCorrectVal = item.correctBoolean === val;
                          let cls =
                            'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200';
                          if (isRevealed) {
                            if (isCorrectVal) {
                              cls =
                                'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200';
                            } else if (selected && !isCorrectVal) {
                              cls =
                                'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200';
                            }
                          } else if (selected) {
                            cls = 'border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200';
                          }
                          return (
                            <button
                              key={String(val)}
                              type="button"
                              onClick={() => evaluateBool(item, val)}
                              className={`rounded-lg border px-5 py-2 text-xs font-semibold ${cls}`}
                            >
                              {val ? 'Verdadeiro' : 'Falso'}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Matching */}
                    {item.type === 'associacao' && item.pairs && (
                      <div className="mt-3 space-y-2.5">
                        {item.pairs.map((pair, pIdx) => {
                          const current = matchInputs[item.id]?.[pIdx];
                          return (
                            <div
                              key={pIdx}
                              className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 p-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center dark:border-slate-800"
                            >
                              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                {pair.left}
                              </div>
                              <select
                                value={current ?? ''}
                                onChange={(e) => {
                                  const val = Number(e.target.value);
                                  setMatchInputs((prev) => ({
                                    ...prev,
                                    [item.id]: { ...(prev[item.id] ?? {}), [pIdx]: val },
                                  }));
                                }}
                                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                              >
                                <option value="">Seleciona a correspondência...</option>
                                {item.pairs!.map((optPair, oIdx) => (
                                  <option key={oIdx} value={oIdx}>
                                    {optPair.right}
                                  </option>
                                ))}
                              </select>
                            </div>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => evaluateMatching(item)}
                          className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
                        >
                          Verificar associação
                        </button>
                      </div>
                    )}

                    {/* Short answer / Development */}
                    {(item.type === 'resposta_curta' || item.type === 'desenvolvimento') && (
                      <div className="mt-3 space-y-2.5">
                        <textarea
                          rows={item.type === 'desenvolvimento' ? 5 : 2}
                          value={textInputs[item.id] ?? ''}
                          onChange={(e) => setTextInputs((m) => ({ ...m, [item.id]: e.target.value }))}
                          placeholder={
                            item.type === 'desenvolvimento'
                              ? 'Redige a tua resposta estruturada...'
                              : 'Escreve a resposta curta...'
                          }
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          {item.type === 'resposta_curta' ? (
                            <button
                              type="button"
                              onClick={() => evaluateShortAnswer(item)}
                              className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
                            >
                              Validar termos-chave
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setCheckedThisSession((m) => ({ ...m, [item.id]: !m[item.id] }))
                              }
                              className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300"
                            >
                              {isRevealed ? 'Ocultar rubrica e resposta modelo' : 'Mostrar rubrica e resposta modelo'}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Feedback panel */}
                    {isRevealed && (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/90 p-3.5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-950/70">
                        {item.type !== 'desenvolvimento' && lastOk !== undefined && (
                          <div
                            className={`mb-1.5 inline-flex items-center gap-1.5 font-semibold ${
                              lastOk
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {lastOk ? (
                              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-4 w-4" aria-hidden="true" />
                            )}
                            {lastOk ? 'Resposta correta' : 'Necessita de revisão'}
                          </div>
                        )}
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong>Explicação técnica:</strong> {item.explanation}
                        </p>
                        {item.modelAnswer && (
                          <div className="mt-2 text-slate-700 dark:text-slate-300">
                            <strong>Resposta modelo:</strong>{' '}
                            {Array.isArray(item.modelAnswer) ? (
                              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                                {item.modelAnswer.map((l, i) => (
                                  <li key={i}>{l}</li>
                                ))}
                              </ul>
                            ) : (
                              <span>{item.modelAnswer}</span>
                            )}
                          </div>
                        )}
                        {item.wrongRationales && item.wrongRationales.length > 0 && (
                          <ul className="mt-2 space-y-1 border-t border-slate-200 pt-2 text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
                            {item.wrongRationales.map((r, i) => (
                              <li key={i}>
                                <strong className="font-mono">{String.fromCharCode(65 + i)}:</strong> {r}
                              </li>
                            ))}
                          </ul>
                        )}
                        <p className="mt-2 text-[11px] text-slate-500">
                          Fonte / referência: {item.reference}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* AI Draft Generator Tab */}
      {subTab === 'ai-drafts' && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
              <div className="flex-1">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Gerador de Rascunhos com IA (validação humana obrigatória)
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Os itens gerados entram numa fila de rascunhos. Só passam ao banco definitivo após aprovação manual e verificação automática de duplicados.
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Área temática</span>
                <select
                  value={genArea}
                  onChange={(e) => setGenArea(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  {PEC_AREAS_META.map((a) => (
                    <option key={a.areaNumber} value={a.areaNumber}>
                      Área {a.areaNumber}: {a.shortTitle}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Manual de apoio (opcional)</span>
                <select
                  value={genManualId}
                  onChange={(e) => setGenManualId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="">Sem excerto específico</option>
                  {TECHNICAL_MANUALS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.code} — {m.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Dificuldade</span>
                <select
                  value={genDiff}
                  onChange={(e) => setGenDiff(e.target.value as QuestionDifficulty)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="Base">Base</option>
                  <option value="Intermédia">Intermédia</option>
                  <option value="Avançada">Avançada</option>
                </select>
              </label>

              <label className="text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Quantidade (1–5)</span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={genCount}
                  onChange={(e) => setGenCount(Math.max(1, Math.min(5, Number(e.target.value) || 1)))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
            </div>

            <div className="mt-3 flex flex-wrap items-end gap-3">
              <label className="flex-1 min-w-[220px] text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-400">Tema ou foco específico</span>
                <input
                  type="text"
                  value={genTopic}
                  onChange={(e) => setGenTopic(e.target.value)}
                  placeholder="Ex.: MFT e timestamps NTFS, TLS 1.3, Kerberos..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <button
                type="button"
                disabled={genLoading}
                onClick={handleGenerateDrafts}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
              >
                {genLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Gerar rascunhos
              </button>
            </div>

            {genError && (
              <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                {genError}
              </div>
            )}
            {genNotice && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                {genNotice}
              </div>
            )}
          </section>

          {state.pendingDrafts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              Não existem rascunhos pendentes de revisão.
            </div>
          ) : (
            <div className="space-y-3">
              {state.pendingDrafts.map((draft) => {
                const dup = isDuplicateQuestion(draft.question, allItems);
                return (
                  <div
                    key={draft.draftId}
                    className="rounded-xl border border-amber-200 bg-white p-5 dark:border-amber-900/60 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-amber-800 dark:text-amber-300">
                        Rascunho IA · Área {draft.areaNumber} · {draft.difficulty} · não validado
                      </span>
                      {dup && (
                        <span className="rounded bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800">
                          Possível duplicado
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                      {draft.question}
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {draft.options.map((o, i) => (
                        <li
                          key={i}
                          className={
                            i === draft.correctIndex
                              ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                              : ''
                          }
                        >
                          {String.fromCharCode(65 + i)}. {o}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                      <strong>Explicação:</strong> {draft.explanation}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={dup}
                        onClick={() => approveDraft(draft)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 disabled:opacity-40"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Aprovar e adicionar ao banco
                      </button>
                      <button
                        type="button"
                        onClick={() => rejectDraft(draft.draftId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-slate-700 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Descartar rascunho
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Statistics Tab */}
      {subTab === 'stats' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Total no banco</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums">{stats.totalItems}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Questões praticadas</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums">{stats.answeredUnique}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500">Taxa de acerto</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-blue-700 dark:text-blue-400">
                {stats.accuracyPct}%
              </div>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 dark:border-rose-900/50 dark:bg-rose-950/20">
              <div className="text-xs text-rose-700 dark:text-rose-300">Erros repetidos (≥2×)</div>
              <div className="mt-1 font-display text-2xl font-bold tabular-nums text-rose-800 dark:text-rose-200">
                {stats.repeatedErrors.length}
              </div>
            </div>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Distribuição pelos 7 tipos de pergunta
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((t) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
                >
                  <span className="text-slate-700 dark:text-slate-300">{QUESTION_TYPE_LABELS[t]}</span>
                  <span className="font-mono font-bold tabular-nums">{stats.byType.get(t) ?? 0}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
              Questões com maior número de erros
            </h2>
            {stats.missedQuestions.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">Ainda não existem erros registados.</p>
            ) : (
              <div className="mt-3 space-y-2">
                {stats.missedQuestions.slice(0, 10).map((rec) => {
                  const item = allItems.find((i) => i.id === rec.questionId);
                  return (
                    <div
                      key={rec.questionId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs dark:border-slate-800"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
                          Área {rec.areaNumber}
                        </span>{' '}
                        <span className="text-slate-800 dark:text-slate-200">
                          {item?.statement.slice(0, 110) ?? rec.questionId}
                        </span>
                      </div>
                      <span className="font-mono font-semibold text-rose-700 dark:text-rose-400">
                        {rec.wrongCount} erro(s) / {rec.attempts} tent.
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
