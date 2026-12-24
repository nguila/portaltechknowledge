import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { INTERVIEW_DOMAINS, INTERVIEW_QUESTIONS } from '../data/interview/questions';
import { AiInterviewFeedback, evaluateInterviewAnswer } from '../services/aiClient';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';
import {
  INTERVIEW_CATEGORY_LABELS,
  InterviewPracticeEntry,
} from '../types/interview';

interface InterviewSimulatorViewProps {
  onBackToCompetencies: () => void;
}

type SimMode = 'individual' | 'aleatoria' | 'estruturada';

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionInstance) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function InterviewSimulatorView({ onBackToCompetencies }: InterviewSimulatorViewProps) {
  const [mode, setMode] = useState<SimMode>('individual');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(INTERVIEW_QUESTIONS[0].id);
  const [structuredIndex, setStructuredIndex] = useState<number>(0);

  const [answer, setAnswer] = useState('');
  const [inputMode, setInputMode] = useState<'texto' | 'voz'>('texto');
  const [showExamples, setShowExamples] = useState(false);

  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [isRecording, setIsRecording] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const speechSupported = useMemo(() => Boolean(getSpeechRecognitionCtor()), []);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [currentFeedback, setCurrentFeedback] = useState<AiInterviewFeedback | null>(null);

  const [history, setHistory] = useState<InterviewPracticeEntry[]>(() => {
    const res = readStorageJson<InterviewPracticeEntry[]>(STORAGE_KEYS.interviews, []);
    return Array.isArray(res.value) ? res.value : [];
  });

  const filteredQuestions = useMemo(() => {
    if (domainFilter === 'all') return INTERVIEW_QUESTIONS;
    return INTERVIEW_QUESTIONS.filter((q) => q.domainId === domainFilter);
  }, [domainFilter]);

  const activeQuestion = useMemo(() => {
    if (mode === 'estruturada') {
      return filteredQuestions[structuredIndex % Math.max(1, filteredQuestions.length)] ?? INTERVIEW_QUESTIONS[0];
    }
    return (
      filteredQuestions.find((q) => q.id === selectedQuestionId) ??
      filteredQuestions[0] ??
      INTERVIEW_QUESTIONS[0]
    );
  }, [mode, filteredQuestions, structuredIndex, selectedQuestionId]);

  const activeDomain = useMemo(
    () => INTERVIEW_DOMAINS.find((d) => d.id === activeQuestion.domainId),
    [activeQuestion]
  );

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const persistHistory = (next: InterviewPracticeEntry[]) => {
    const trimmed = next.slice(0, 40);
    setHistory(trimmed);
    writeStorageJson(STORAGE_KEYS.interviews, trimmed);
  };

  const resetAttempt = () => {
    setAnswer('');
    setElapsedSeconds(0);
    setTimerRunning(false);
    setCurrentFeedback(null);
    setAiError(null);
    setShowExamples(false);
  };

  const pickRandom = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : INTERVIEW_QUESTIONS;
    const others = pool.filter((q) => q.id !== activeQuestion.id);
    const chosen = (others.length > 0 ? others : pool)[Math.floor(Math.random() * Math.max(1, others.length || pool.length))];
    setSelectedQuestionId(chosen.id);
    resetAttempt();
  };

  const toggleVoice = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceError(
        'O reconhecimento de voz do navegador (Web Speech API) não está disponível neste ambiente. Utiliza a resposta escrita.'
      );
      return;
    }
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }
    setVoiceError(null);
    try {
      const rec = new Ctor();
      rec.lang = 'pt-PT';
      rec.continuous = true;
      rec.interimResults = false;
      rec.onresult = (event) => {
        let appended = '';
        for (let i = 0; i < event.results.length; i++) {
          appended += `${event.results[i][0].transcript} `;
        }
        setAnswer((prev) => `${prev ? `${prev.trim()} ` : ''}${appended.trim()}`);
      };
      rec.onerror = (ev) => {
        setVoiceError(`Erro no reconhecimento de voz: ${ev.error ?? 'desconhecido'}.`);
        setIsRecording(false);
      };
      rec.onend = () => setIsRecording(false);
      recognitionRef.current = rec;
      rec.start();
      setInputMode('voz');
      setTimerRunning(true);
      setIsRecording(true);
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : 'Não foi possível iniciar o microfone.');
      setIsRecording(false);
    }
  };

  const saveEntry = (feedback?: AiInterviewFeedback) => {
    if (!answer.trim()) return;
    const entry: InterviewPracticeEntry = {
      id: `int-${Date.now()}`,
      questionId: activeQuestion.id,
      questionText: activeQuestion.question,
      domainTitle: activeDomain?.title ?? activeQuestion.domainId,
      answer: answer.trim(),
      inputMode,
      durationSeconds: elapsedSeconds,
      createdAt: new Date().toISOString(),
      aiFeedback: feedback ?? currentFeedback ?? undefined,
    };
    persistHistory([entry, ...history]);
  };

  const requestAiFeedback = async () => {
    if (!answer.trim()) {
      setAiError('Escreve ou dita uma resposta antes de pedir feedback.');
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const fb = await evaluateInterviewAnswer({
        domain: activeDomain?.title ?? activeQuestion.domainId,
        question: activeQuestion.question,
        answer: answer.trim(),
      });
      setCurrentFeedback(fb);
      setTimerRunning(false);
      saveEntry(fb);
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Erro ao solicitar feedback à IA.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <button
          type="button"
          onClick={onBackToCompetencies}
          className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Voltar ao Guia de Competências &amp; STAR
        </button>
        <div className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
          FASE F · Simulador de Entrevista de Competências
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Treino Comportamental e Situacional
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Os 12 eixos abaixo são <strong>áreas pedagógicas de preparação</strong> orientadas para o contexto profissional da PJ — não são apresentados como critérios oficiais de avaliação, salvo confirmação documental oficial.
        </p>
      </div>

      {/* Mode & Domain controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'individual', label: 'Seleção individual' },
              { id: 'aleatoria', label: 'Aleatória' },
              { id: 'estruturada', label: 'Sessão estruturada' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as SimMode)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  mode === m.id
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <select
            value={domainFilter}
            onChange={(e) => {
              setDomainFilter(e.target.value);
              setStructuredIndex(0);
            }}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="all">Todos os 12 eixos de preparação</option>
            {INTERVIEW_DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Active Question Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400">
              {activeDomain?.title} · {INTERVIEW_CATEGORY_LABELS[activeQuestion.category]} · {activeQuestion.kind}
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2.5 py-1 font-mono font-semibold tabular-nums dark:bg-slate-800">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {Math.floor(elapsedSeconds / 60)}:{String(elapsedSeconds % 60).padStart(2, '0')} / alvo{' '}
              {Math.round(activeQuestion.suggestedSeconds / 60)} min
            </span>
          </div>

          <h2 className="font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
            {activeQuestion.question}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <strong>Orientação:</strong> {activeQuestion.guidance}
          </p>

          <textarea
            rows={7}
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              if (!timerRunning && e.target.value.length === 1) setTimerRunning(true);
            }}
            placeholder="Redige ou dita a tua resposta (estrutura recomendada: Situação, Tarefa, Ação, Resultado)..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {timerRunning ? 'Pausar cronómetro' : 'Iniciar cronómetro'}
            </button>

            <button
              type="button"
              onClick={toggleVoice}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                isRecording
                  ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                  : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              {isRecording ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
              {isRecording ? 'Parar gravação' : 'Responder por voz'}
            </button>

            <button
              type="button"
              disabled={!answer.trim()}
              onClick={() => saveEntry()}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              Guardar no histórico
            </button>

            <button
              type="button"
              disabled={aiLoading || !answer.trim()}
              onClick={requestAiFeedback}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
            >
              {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              Feedback qualitativo IA
            </button>

            {mode === 'aleatoria' && (
              <button
                type="button"
                onClick={pickRandom}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Outra aleatória
              </button>
            )}

            {mode === 'estruturada' && (
              <button
                type="button"
                onClick={() => {
                  setStructuredIndex((i) => i + 1);
                  resetAttempt();
                }}
                className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white dark:bg-slate-700"
              >
                Próxima pergunta →
              </button>
            )}

            <button
              type="button"
              onClick={resetAttempt}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 ml-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpar
            </button>
          </div>

          {!speechSupported && (
            <p className="text-[11px] text-slate-500">
              Nota: este navegador não suporta ditado nativo (Web Speech API). A resposta escrita funciona integralmente.
            </p>
          )}
          {voiceError && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              {voiceError}
            </div>
          )}
          {aiError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
              {aiError}
            </div>
          )}

          {/* Strong vs weak examples toggle */}
          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowExamples((v) => !v)}
              className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
            >
              {showExamples ? 'Ocultar exemplos de resposta forte vs. fraca' : 'Ver exemplos de resposta forte vs. fraca'}
            </button>
            {showExamples && (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                  <div className="font-semibold text-emerald-800 dark:text-emerald-300">Resposta forte (referência)</div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{activeQuestion.strongExample}</p>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3 dark:border-rose-900/50 dark:bg-rose-950/20">
                  <div className="font-semibold text-rose-800 dark:text-rose-300">Resposta fraca (a evitar)</div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">{activeQuestion.weakExample}</p>
                </div>
              </div>
            )}
          </div>

          {/* Qualitative AI Feedback */}
          {currentFeedback && (
            <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/40 p-4 text-xs dark:border-blue-900 dark:bg-blue-950/20">
              <div className="font-display text-sm font-bold text-blue-900 dark:text-blue-200">
                Feedback Qualitativo da Resposta (sem nota oficial)
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400">{currentFeedback.disclaimer}</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div><strong>Clareza:</strong> {currentFeedback.clarity}</div>
                <div><strong>Coerência:</strong> {currentFeedback.coherence}</div>
                <div><strong>Objetividade:</strong> {currentFeedback.objectivity}</div>
                <div><strong>Estruturação:</strong> {currentFeedback.structure}</div>
                <div><strong>Argumentação:</strong> {currentFeedback.argumentation}</div>
                <div><strong>Adequação ao cenário:</strong> {currentFeedback.scenarioFit}</div>
                <div className="sm:col-span-2"><strong>Consistência:</strong> {currentFeedback.consistency}</div>
              </div>
              {currentFeedback.strengths.length > 0 && (
                <div>
                  <strong>Pontos fortes:</strong> {currentFeedback.strengths.join('; ')}
                </div>
              )}
              {currentFeedback.improvements.length > 0 && (
                <div>
                  <strong>Melhorias concretas:</strong> {currentFeedback.improvements.join('; ')}
                </div>
              )}
              <div className="rounded bg-white/80 p-3 dark:bg-slate-900/70">
                <strong>Proposta de reformulação concisa:</strong>
                <p className="mt-1 leading-relaxed">{currentFeedback.suggestedRewrite}</p>
              </div>
            </div>
          )}
        </section>

        {/* Sidebar list of questions */}
        <aside className="rounded-xl border border-slate-200 bg-white p-4 h-fit space-y-2 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Banco de perguntas ({filteredQuestions.length})
          </h3>
          <div className="max-h-[460px] space-y-1.5 overflow-y-auto pr-1">
            {filteredQuestions.map((q) => {
              const dom = INTERVIEW_DOMAINS.find((d) => d.id === q.domainId);
              const active = q.id === activeQuestion.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setSelectedQuestionId(q.id);
                    setMode('individual');
                    resetAttempt();
                  }}
                  className={`w-full rounded-lg border p-2.5 text-left text-xs transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-100'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300'
                  }`}
                >
                  <div className="font-semibold text-[11px] text-blue-700 dark:text-blue-400">
                    {dom?.title}
                  </div>
                  <div className="mt-0.5 line-clamp-2">{q.question}</div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Saved history */}
      {history.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Histórico de Treinos ({history.length})
            </h3>
            <button
              type="button"
              onClick={() => persistHistory([])}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Limpar
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {history.slice(0, 8).map((entry) => (
              <div key={entry.id} className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    <strong className="text-slate-800 dark:text-slate-200">{entry.domainTitle}</strong> · {entry.inputMode} · {entry.durationSeconds}s
                  </span>
                  <span>{new Date(entry.createdAt).toLocaleString('pt-PT')}</span>
                </div>
                <p className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{entry.questionText}</p>
                <p className="mt-1 line-clamp-3 text-slate-600 dark:text-slate-400">{entry.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
