import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Bot,
  Loader2,
  Plus,
  Send,
  Trash2,
} from 'lucide-react';
import { CURRICULUM_AREAS } from '../data/curriculum';
import { TECHNICAL_MANUALS } from '../data/manuals';
import { AiTutorMode, askAiTutor, fetchAiStatus } from '../services/aiClient';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';

interface AiTutorViewProps {
  onBackToDashboard: () => void;
}

interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: AiTutorMode;
  hasContext?: boolean;
  createdAt: string;
}

interface TutorSession {
  id: string;
  title: string;
  mode: AiTutorMode;
  areaNumber: number | 'all';
  manualId: string;
  messages: TutorMessage[];
  updatedAt: string;
}

const TUTOR_MODES: { id: AiTutorMode; label: string; desc: string }[] = [
  { id: 'professor', label: 'Professor', desc: 'Explica passo a passo com exemplos e glossário' },
  { id: 'examinador', label: 'Examinador', desc: 'Desafia com perguntas e armadilhas de prova' },
  { id: 'orientador', label: 'Orientador', desc: 'Ajuda a priorizar revisões e tempo de estudo' },
  { id: 'revisor', label: 'Revisor', desc: 'Compara tecnologias e aponta erros frequentes' },
  { id: 'tecnico', label: 'Especialista Técnico', desc: 'Profundidade de protocolos, RFCs e forense' },
];

const SUGGESTED_PROMPTS = [
  'Explica a diferença entre paginação, TLB miss e page fault.',
  'Compara APFS, ext4 e NTFS numa perspetiva de análise forense.',
  'Propõe-me uma questão de desenvolvimento sobre cadeia de custódia e indica os critérios de resposta.',
  'Ajuda-me a estruturar um plano de revisão semanal focado nas áreas 1, 2 e 3.',
];

function createEmptySession(): TutorSession {
  return {
    id: `sess-${Date.now()}`,
    title: 'Nova sessão de estudo',
    mode: 'professor',
    areaNumber: 1,
    manualId: 'a1-m1',
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

export function AiTutorView({ onBackToDashboard }: AiTutorViewProps) {
  const [sessions, setSessions] = useState<TutorSession[]>(() => {
    const res = readStorageJson<TutorSession[]>(STORAGE_KEYS.tutor, []);
    if (Array.isArray(res.value) && res.value.length > 0) return res.value;
    return [createEmptySession()];
  });
  const [activeSessionId, setActiveSessionId] = useState<string>(() => sessions[0]?.id ?? '');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; model: string } | null>(null);

  useEffect(() => {
    fetchAiStatus()
      .then((s) => setAiStatus(s))
      .catch(() => setAiStatus({ configured: false, model: 'indisponível' }));
  }, []);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? sessions[0],
    [sessions, activeSessionId]
  );

  const persistSessions = (next: TutorSession[]) => {
    const safe = next.length > 0 ? next.slice(0, 20) : [createEmptySession()];
    setSessions(safe);
    writeStorageJson(STORAGE_KEYS.tutor, safe);
  };

  const updateActive = (updater: (s: TutorSession) => TutorSession) => {
    const next = sessions.map((s) =>
      s.id === activeSession.id ? { ...updater(s), updatedAt: new Date().toISOString() } : s
    );
    persistSessions(next);
  };

  const selectedManual = useMemo(
    () => TECHNICAL_MANUALS.find((m) => m.id === activeSession.manualId) ?? null,
    [activeSession.manualId]
  );

  const selectedArea = useMemo(
    () =>
      activeSession.areaNumber === 'all'
        ? null
        : CURRICULUM_AREAS.find((a) => a.areaNumber === activeSession.areaNumber) ?? null,
    [activeSession.areaNumber]
  );

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? draft).trim();
    if (!text || loading) return;
    setError(null);
    setDraft('');

    const userMsg: TutorMessage = {
      id: `m-u-${Date.now()}`,
      role: 'user',
      content: text,
      mode: activeSession.mode,
      createdAt: new Date().toISOString(),
    };

    const nextMessages = [...activeSession.messages, userMsg];
    const nextTitle =
      activeSession.messages.length === 0
        ? text.slice(0, 48) + (text.length > 48 ? '…' : '')
        : activeSession.title;

    updateActive((s) => ({ ...s, title: nextTitle, messages: nextMessages }));
    setLoading(true);

    try {
      const contextExcerpt = selectedManual
        ? [
            `Manual ${selectedManual.code} — ${selectedManual.title}`,
            ...selectedManual.introduction.slice(0, 2),
            ...selectedManual.fundamentalConcepts.slice(0, 3).map((c) => `${c.heading}: ${c.body}`),
            ...selectedManual.commonErrors.slice(0, 2).map((e) => `Erro frequente: ${e.misconception} — ${e.correction}`),
          ].join('\n\n')
        : selectedArea
        ? `Área ${selectedArea.areaNumber}: ${selectedArea.officialTitle}. Módulos: ${selectedArea.modules.map((m) => `${m.code} ${m.title}`).join('; ')}.`
        : '';

      const res = await askAiTutor({
        message: text,
        mode: activeSession.mode,
        areaLabel: selectedArea ? `Área ${selectedArea.areaNumber} — ${selectedArea.shortTitle}` : 'Programa geral Anexo II',
        contextTitle: selectedManual ? `${selectedManual.code} — ${selectedManual.title}` : undefined,
        contextExcerpt,
        history: activeSession.messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
      });

      const assistantMsg: TutorMessage = {
        id: `m-a-${Date.now()}`,
        role: 'assistant',
        content: res.reply,
        mode: activeSession.mode,
        hasContext: res.hasContext,
        createdAt: new Date().toISOString(),
      };

      setSessions((prev) => {
        const updated = prev.map((s) =>
          s.id === activeSession.id
            ? { ...s, title: nextTitle, messages: [...nextMessages, assistantMsg], updatedAt: new Date().toISOString() }
            : s
        );
        writeStorageJson(STORAGE_KEYS.tutor, updated);
        return updated;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao comunicar com o Tutor IA.');
    } finally {
      setLoading(false);
    }
  };

  const createSession = () => {
    const fresh = createEmptySession();
    persistSessions([fresh, ...sessions]);
    setActiveSessionId(fresh.id);
    setError(null);
  };

  const deleteSession = (id: string) => {
    const filtered = sessions.filter((s) => s.id !== id);
    persistSessions(filtered);
    if (activeSessionId === id) {
      setActiveSessionId(filtered[0]?.id ?? '');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Voltar ao Dashboard
          </button>
          <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
            FASE H · Tutor IA PJ SCIENCE
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Tutor Técnico Especializado
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Apoio pedagógico fundamentado nos manuais PJ SCIENCE e no Anexo II. As respostas distinguem programa oficial de conhecimento complementar e evitam invenção de leis, normas ou versões.
          </p>
        </div>

        {aiStatus && !aiStatus.configured && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            Serviço de IA sem chave ativa no servidor. Verifica a variável de ambiente do servidor.
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Sessions sidebar */}
        <aside className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 h-fit dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={createSession}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
          >
            <Plus className="h-4 w-4" />
            Nova conversa
          </button>

          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Sessões guardadas ({sessions.length})
            </div>
            <div className="max-h-72 space-y-1 overflow-y-auto pr-1">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className={`flex items-center justify-between gap-1 rounded-lg px-2.5 py-2 text-xs ${
                    s.id === activeSession.id
                      ? 'bg-blue-50 text-blue-900 font-semibold dark:bg-blue-950/50 dark:text-blue-200'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveSessionId(s.id)}
                    className="min-w-0 flex-1 truncate text-left"
                  >
                    {s.title}
                  </button>
                  {sessions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteSession(s.id)}
                      className="text-slate-400 hover:text-rose-600"
                      aria-label="Eliminar sessão"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Context selector */}
          <div className="space-y-2.5 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
            <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <BookOpen className="h-3.5 w-3.5 text-blue-600" />
              Contexto prioritário
            </div>
            <select
              value={activeSession.areaNumber}
              onChange={(e) =>
                updateActive((s) => ({
                  ...s,
                  areaNumber: e.target.value === 'all' ? 'all' : Number(e.target.value),
                }))
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="all">Todo o programa (Anexo II)</option>
              {CURRICULUM_AREAS.map((a) => (
                <option key={a.areaNumber} value={a.areaNumber}>
                  Área {a.areaNumber}: {a.shortTitle}
                </option>
              ))}
            </select>
            <select
              value={activeSession.manualId}
              onChange={(e) => updateActive((s) => ({ ...s, manualId: e.target.value }))}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">Sem manual específico</option>
              {TECHNICAL_MANUALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code} — {m.title}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Chat Workspace */}
        <section className="flex min-h-[540px] flex-col rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {/* Modes bar */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-200 p-3 dark:border-slate-800">
            {TUTOR_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                title={m.desc}
                onClick={() => updateActive((s) => ({ ...s, mode: m.id }))}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeSession.mode === m.id
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {activeSession.messages.length === 0 ? (
              <div className="space-y-4 py-6">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Bot className="h-5 w-5 text-blue-600" />
                  <span className="font-display text-base font-bold">
                    Em que posso apoiar a tua preparação hoje?
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {SUGGESTED_PROMPTS.map((p, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(p)}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              activeSession.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="mb-1 flex items-center gap-2 text-[10px] font-mono text-blue-700 dark:text-blue-400">
                        <span>Modo: {msg.mode}</span>
                        {msg.hasContext && <span>· com contexto dos manuais</span>}
                      </div>
                    )}
                    {msg.content}
                  </div>
                </div>
              ))
            )}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                A elaborar resposta fundamentada...
              </div>
            )}
            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                {error}
              </div>
            )}
          </div>

          {/* Input composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-end gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
          >
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Coloca uma dúvida técnica, pede um resumo ou solicita uma questão de desenvolvimento..."
              className="flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
            />
            <button
              type="submit"
              disabled={loading || !draft.trim()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Enviar
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
