import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HelpCircle,
  StickyNote,
} from 'lucide-react';
import {
  MANUAL_SECTIONS,
  ManualProgressState,
  TechnicalManualModule,
} from '../../types/manual';
import { CodeBlock } from '../CodeBlock';
import { CodeLanguage } from '../../types/knowledge';
import { ManualDiagram } from './ManualDiagram';

interface ManualReaderViewProps {
  manual: TechnicalManualModule;
  initialSectionId?: string;
  progress: ManualProgressState;
  onBackToLibrary: () => void;
  onToggleStudied: (moduleId: string, sectionId: string) => void;
  onToggleBookmark: (moduleId: string, moduleCode: string, sectionId: string, sectionTitle: string) => void;
  onSaveNote: (moduleId: string, sectionId: string, text: string) => void;
  onOpenQuestionBank: (areaNumber: number) => void;
  onOpenSimulator: () => void;
}

export function ManualReaderView({
  manual,
  initialSectionId,
  progress,
  onBackToLibrary,
  onToggleStudied,
  onToggleBookmark,
  onSaveNote,
  onOpenQuestionBank,
  onOpenSimulator,
}: ManualReaderViewProps) {
  const [openNoteSection, setOpenNoteSection] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSectionId) {
      const el = document.getElementById(`manual-sec-${initialSectionId}`);
      if (el) window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }, [initialSectionId, manual.id]);

  const studied = new Set(progress.studiedSections[manual.id] ?? []);
  const studiedPct = Math.round((studied.size / MANUAL_SECTIONS.length) * 100);

  const isBookmarked = (sectionId: string) =>
    progress.bookmarks.some((b) => b.moduleId === manual.id && b.sectionId === sectionId);

  const openNote = (sectionId: string) => {
    if (openNoteSection === sectionId) {
      setOpenNoteSection(null);
      return;
    }
    const existing = progress.notes[`${manual.id}:${sectionId}`];
    setNoteDraft(existing?.text ?? '');
    setOpenNoteSection(sectionId);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(`manual-sec-${sectionId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSectionHeader = (secId: string) => {
    const sec = MANUAL_SECTIONS.find((s) => s.id === secId)!;
    const done = studied.has(secId);
    const bm = isBookmarked(secId);
    const hasNote = Boolean(progress.notes[`${manual.id}:${secId}`]?.text.trim());

    return (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          <span className="mr-2 font-mono text-sm text-blue-700 dark:text-blue-400">
            {sec.number}.
          </span>
          {sec.title}
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleStudied(manual.id, secId)}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              done
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            {done ? 'Estudado' : 'Marcar estudado'}
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(manual.id, manual.code, secId, sec.title)}
            aria-label={bm ? `Remover favorito de ${sec.title}` : `Favoritar ${sec.title}`}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              bm
                ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${bm ? 'fill-current' : ''}`} aria-hidden="true" />
            {bm ? 'Guardado' : 'Favorito'}
          </button>
          <button
            type="button"
            onClick={() => openNote(secId)}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              hasNote
                ? 'bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <StickyNote className="h-3 w-3" aria-hidden="true" />
            {hasNote ? 'Nota guardada' : 'Nota'}
          </button>
        </div>
      </div>
    );
  };

  const renderNoteEditor = (secId: string) => {
    if (openNoteSection !== secId) return null;
    return (
      <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50/50 p-3 dark:border-blue-900 dark:bg-blue-950/20">
        <textarea
          value={noteDraft}
          onChange={(e) => setNoteDraft(e.target.value)}
          rows={3}
          placeholder="Escreva notas pessoais para esta secção..."
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <div className="mt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setOpenNoteSection(null)}
            className="rounded px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 dark:text-slate-300"
          >
            Fechar
          </button>
          <button
            type="button"
            onClick={() => {
              onSaveNote(manual.id, secId, noteDraft);
              setOpenNoteSection(null);
            }}
            className="rounded bg-blue-700 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Guardar nota
          </button>
        </div>
      </div>
    );
  };

  const renderOriginBadge = (origin: 'oficial' | 'complementar') => (
    <span
      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
        origin === 'oficial'
          ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
          : 'bg-purple-50 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
      }`}
    >
      {origin === 'oficial' ? 'Programa oficial' : 'Complementar'}
    </span>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLibrary}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Voltar à biblioteca de manuais
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenQuestionBank(manual.relatedPecArea)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Exercícios desta área
          </button>
          <button
            type="button"
            onClick={onOpenSimulator}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
          >
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Simulador PEC
          </button>
        </div>
      </div>

      {/* Title Hero */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-bold text-blue-700 dark:text-blue-400">
            {manual.code}
          </span>
          <span className="text-slate-400">·</span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            ~{manual.estimatedReadingMinutes} min de leitura aprofundada
          </span>
          <span className="text-slate-400">·</span>
          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
            {studied.size}/{MANUAL_SECTIONS.length} secções estudadas ({studiedPct}%)
          </span>
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          {manual.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {manual.subtitle}
        </p>
        <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          {manual.officialScopeNote}
        </p>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-emerald-600 transition-all"
            style={{ width: `${studiedPct}%` }}
          />
        </div>
      </header>

      {/* Two-column Reader Layout: Sticky TOC + Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[240px_1fr]">
        <aside className="xl:sticky xl:top-20 xl:self-start">
          <nav
            aria-label="Índice do manual"
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Índice (16 secções)
            </div>
            <ol className="space-y-1 text-xs">
              {MANUAL_SECTIONS.map((s) => {
                const done = studied.has(s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(s.id)}
                      className="flex w-full items-center gap-2 rounded px-2 py-1 text-left text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          done ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                      <span className="truncate">
                        {s.number}. {s.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          {/* 1. Introdução */}
          <section id="manual-sec-introducao" className="scroll-mt-24">
            {renderSectionHeader('introducao')}
            {renderNoteEditor('introducao')}
            <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {manual.introduction.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          {/* 2. Objetivos */}
          <section id="manual-sec-objetivos" className="scroll-mt-24">
            {renderSectionHeader('objetivos')}
            {renderNoteEditor('objetivos')}
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {manual.learningObjectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Conceitos fundamentais */}
          <section id="manual-sec-fundamentos" className="scroll-mt-24">
            {renderSectionHeader('fundamentos')}
            {renderNoteEditor('fundamentos')}
            <div className="space-y-4">
              {manual.fundamentalConcepts.map((block, i) => (
                <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{block.heading}</h3>
                    {renderOriginBadge(block.origin)}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{block.body}</p>
                  {block.bulletPoints && (
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {block.bulletPoints.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Explicação técnica aprofundada */}
          <section id="manual-sec-aprofundamento" className="scroll-mt-24">
            {renderSectionHeader('aprofundamento')}
            {renderNoteEditor('aprofundamento')}
            <div className="space-y-5">
              {manual.deepExplanation.map((block, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{block.heading}</h3>
                    {renderOriginBadge(block.origin)}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{block.body}</p>
                  {block.bulletPoints && (
                    <ul className="mt-2 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50/50 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
                      {block.bulletPoints.map((b, bi) => (
                        <li key={bi} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 5. Arquiteturas e componentes */}
          <section id="manual-sec-arquitetura" className="scroll-mt-24">
            {renderSectionHeader('arquitetura')}
            {renderNoteEditor('arquitetura')}
            <div className="space-y-4">
              {manual.architectureComponents.map((block, i) => (
                <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{block.heading}</h3>
                    {renderOriginBadge(block.origin)}
                  </div>
                  <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{block.body}</p>
                  {block.bulletPoints && (
                    <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                      {block.bulletPoints.map((b, bi) => (
                        <li key={bi}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 6. Funcionamento dos sistemas */}
          <section id="manual-sec-funcionamento" className="scroll-mt-24">
            {renderSectionHeader('funcionamento')}
            {renderNoteEditor('funcionamento')}
            <ol className="space-y-3">
              {manual.systemOperation.map((st) => (
                <li key={st.step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-xs font-bold text-white dark:bg-blue-600">
                    {st.step}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">{st.title}</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{st.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 7. Protocolos, normas e tecnologias */}
          <section id="manual-sec-protocolos" className="scroll-mt-24">
            {renderSectionHeader('protocolos')}
            {renderNoteEditor('protocolos')}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="pb-2 pr-3 font-semibold">Norma / Tecnologia</th>
                    <th className="pb-2 pr-3 font-semibold">Âmbito</th>
                    <th className="pb-2 font-semibold">Relevância</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {manual.protocolsAndStandards.map((p, i) => (
                    <tr key={i}>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{p.name}</td>
                      <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{p.scope}</td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-300">{p.relevance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 8. Exemplos técnicos */}
          <section id="manual-sec-exemplos" className="scroll-mt-24">
            {renderSectionHeader('exemplos')}
            {renderNoteEditor('exemplos')}
            <div className="space-y-5">
              {manual.technicalExamples.map((ex, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{ex.title}</h3>
                    {renderOriginBadge(ex.origin)}
                  </div>
                  <CodeBlock
                    title={ex.title}
                    language={(ex.language as CodeLanguage) || 'text'}
                    code={ex.code}
                    explanation={ex.explanation}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 9. Casos práticos */}
          <section id="manual-sec-casos-praticos" className="scroll-mt-24">
            {renderSectionHeader('casos-praticos')}
            {renderNoteEditor('casos-praticos')}
            <div className="space-y-4">
              {manual.practicalCases.map((pc, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{pc.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{pc.context}</p>
                  <ol className="mt-2.5 list-decimal space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                    {pc.analysisSteps.map((s, si) => (
                      <li key={si}>{s}</li>
                    ))}
                  </ol>
                  <p className="mt-2.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    Conclusão: {pc.outcome}
                  </p>
                  <p className="mt-1.5 text-[11px] italic text-slate-500 dark:text-slate-400">
                    Enquadramento legal e segurança: {pc.legalSecurityNote}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 10. Diagramas */}
          <section id="manual-sec-diagramas" className="scroll-mt-24">
            {renderSectionHeader('diagramas')}
            {renderNoteEditor('diagramas')}
            <div className="space-y-4">
              {manual.diagrams.map((d) => (
                <ManualDiagram key={d.id} spec={d} />
              ))}
            </div>
          </section>

          {/* 11. Tabelas comparativas */}
          <section id="manual-sec-comparativas" className="scroll-mt-24">
            {renderSectionHeader('comparativas')}
            {renderNoteEditor('comparativas')}
            <div className="space-y-5">
              {manual.comparativeTables.map((tbl, i) => (
                <div key={i}>
                  <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-white">{tbl.title}</h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/60">
                        <tr>
                          {tbl.headers.map((h, hi) => (
                            <th key={hi} className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-200">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`px-3 py-2 ${ci === 0 ? 'font-semibold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tbl.note && <p className="mt-1.5 text-[11px] text-slate-500">{tbl.note}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* 12. Terminologia PT <-> EN */}
          <section id="manual-sec-terminologia" className="scroll-mt-24">
            {renderSectionHeader('terminologia')}
            {renderNoteEditor('terminologia')}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {manual.bilingualGlossary.map((g, i) => (
                <div key={i} className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">{g.pt}</span>
                    <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">{g.en}</span>
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{g.definition}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 13. Erros frequentes */}
          <section id="manual-sec-erros-frequentes" className="scroll-mt-24">
            {renderSectionHeader('erros-frequentes')}
            {renderNoteEditor('erros-frequentes')}
            <div className="space-y-3">
              {manual.commonErrors.map((err, i) => (
                <div key={i} className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-xs dark:border-amber-900/60 dark:bg-amber-950/20">
                  <div className="font-bold text-amber-950 dark:text-amber-200">
                    Erro comum: {err.misconception}
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{err.correction}</p>
                  <p className="mt-1 font-medium text-blue-800 dark:text-blue-300">
                    Dica de exame: {err.examTip}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 14. Resumo final */}
          <section id="manual-sec-resumo" className="scroll-mt-24">
            {renderSectionHeader('resumo')}
            {renderNoteEditor('resumo')}
            <ul className="space-y-1.5 rounded-xl bg-slate-50 p-4 text-sm text-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
              {manual.summary.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 15. Questões de consolidação */}
          <section id="manual-sec-consolidacao" className="scroll-mt-24">
            {renderSectionHeader('consolidacao')}
            {renderNoteEditor('consolidacao')}
            <div className="space-y-4">
              {manual.consolidationQuestions.map((cq) => {
                const shown = Boolean(revealedAnswers[cq.id]);
                return (
                  <div key={cq.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                      {cq.kind === 'tecnica' ? 'Questão técnica' : 'Desenvolvimento'}
                    </span>
                    <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{cq.question}</p>
                    <button
                      type="button"
                      onClick={() => setRevealedAnswers((p) => ({ ...p, [cq.id]: !p[cq.id] }))}
                      className="mt-2.5 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                    >
                      {shown ? 'Ocultar tópicos de resposta' : 'Ver tópicos de resposta esperada'}
                    </button>
                    {shown && (
                      <ul className="mt-2 space-y-1 rounded-lg bg-emerald-50/60 p-3 text-xs text-slate-800 dark:bg-emerald-950/30 dark:text-slate-200">
                        {cq.expectedPoints.map((pt, pi) => (
                          <li key={pi}>• {pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 16. Referências */}
          <section id="manual-sec-referencias" className="scroll-mt-24">
            {renderSectionHeader('referencias')}
            {renderNoteEditor('referencias')}
            <ul className="space-y-2.5 text-xs">
              {manual.references.map((r, i) => (
                <li key={i} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="font-bold text-slate-900 dark:text-white">{r.title}</div>
                  <div className="text-slate-500 dark:text-slate-400">{r.source}</div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{r.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
