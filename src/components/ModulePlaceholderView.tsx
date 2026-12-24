import { ArrowLeft, ArrowRight, Bot, Clock, Languages, Newspaper } from 'lucide-react';
import { PlatformModuleId } from '../types/platform';

interface ModulePlaceholderViewProps {
  moduleId: Extract<PlatformModuleId, 'technical-english' | 'scientific-news' | 'ai-tutor'>;
  onBackToDashboard: () => void;
  onOpenPecManual?: () => void;
  onOpenCurriculum?: () => void;
}

const CONFIG: Record<
  ModulePlaceholderViewProps['moduleId'],
  {
    badge: string;
    title: string;
    subtitle: string;
    icon: typeof Languages;
    plannedCapabilities: string[];
    scopeNote: string;
  }
> = {
  'technical-english': {
    badge: 'Módulo 8 · Em preparação',
    title: 'Inglês Técnico',
    subtitle:
      'Espaço estruturado para consolidar terminologia científica e forense PT↔EN, siglas normalizadas e interpretação de documentação técnica internacional.',
    icon: Languages,
    plannedCapabilities: [
      'Glossário pesquisável PT↔EN organizado pelas 10 áreas do Anexo II.',
      'Fichas de leitura técnica com vocabulário de protocolos, normas e forense digital.',
      'Exercícios de correspondência terminológica e compreensão de excertos técnicos.',
    ],
    scopeNote:
      'Os termos bilingues PT↔EN já existentes na Preparação PEC encontram-se disponíveis para consulta imediata.',
  },
  'scientific-news': {
    badge: 'Módulo 9 · Em preparação',
    title: 'Atualidade Científica e Tecnológica',
    subtitle:
      'Módulo preparado para agregar referências verificadas de evolução científica, normas técnicas (ISO, ETSI, 3GPP, NIST) e tendências de investigação forense.',
    icon: Newspaper,
    plannedCapabilities: [
      'Registo cronológico de publicações e atualizações normativas relevantes.',
      'Ligação direta de cada referência às áreas temáticas do Anexo II.',
      'Etiquetagem por área técnica e notas pessoais de estudo.',
    ],
    scopeNote:
      'Nenhum artigo fictício é apresentado nesta fase; a estrutura está pronta para receber fontes verificadas.',
  },
  'ai-tutor': {
    badge: 'Módulo 10 · Em preparação',
    title: 'Tutor IA',
    subtitle:
      'Arquitetura reservada para futura assistência pedagógica baseada em IA, a integrar através de rota segura no servidor quando ativada pelo utilizador.',
    icon: Bot,
    plannedCapabilities: [
      'Explicação orientada ao percurso curricular oficial do Anexo II.',
      'Revisão guiada de erros cometidos nos simuladores e banco de questões.',
      'Separação estrita entre orientação de estudo e fontes oficiais do concurso.',
    ],
    scopeNote:
      'Nesta fase não está ligada nenhuma API de linguagem nem existe assistente automático ativo.',
  },
};

export function ModulePlaceholderView({
  moduleId,
  onBackToDashboard,
  onOpenPecManual,
  onOpenCurriculum,
}: ModulePlaceholderViewProps) {
  const cfg = CONFIG[moduleId];
  const Icon = cfg.icon;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Dashboard
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-slate-900 dark:text-slate-100">{cfg.title}</span>
      </nav>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {cfg.badge}
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {cfg.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {cfg.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Arquitetura prevista para fases seguintes
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {cfg.plannedCapabilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
            {cfg.scopeNote}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          {moduleId === 'technical-english' && onOpenPecManual && (
            <button
              type="button"
              onClick={onOpenPecManual}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              Consultar Glossários PT↔EN existentes
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {onOpenCurriculum && (
            <button
              type="button"
              onClick={onOpenCurriculum}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Explorar Percurso (Anexo II)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}
