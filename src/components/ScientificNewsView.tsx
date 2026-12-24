import { useState } from 'react';
import { ArrowLeft, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { INSTITUTIONAL_NEWS_SOURCES, isValidHttpUrl } from '../data/englishAndNews';
import { readStorageJson, STORAGE_KEYS, writeStorageJson } from '../services/storageService';

interface ScientificNewsViewProps {
  onBackToDashboard: () => void;
}

interface VerifiedNewsEntry {
  id: string;
  title: string;
  source: string;
  author: string;
  url: string;
  publishedDate: string;
  consultedDate: string;
  areaNumber: number;
  summary: string;
  pjRelevance: string;
}

export function ScientificNewsView({ onBackToDashboard }: ScientificNewsViewProps) {
  const [entries, setEntries] = useState<VerifiedNewsEntry[]>(() => {
    const res = readStorageJson<VerifiedNewsEntry[]>(STORAGE_KEYS.news, []);
    return Array.isArray(res.value) ? res.value : [];
  });

  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [areaNumber, setAreaNumber] = useState<number>(3);
  const [summary, setSummary] = useState('');
  const [pjRelevance, setPjRelevance] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const persist = (next: VerifiedNewsEntry[]) => {
    setEntries(next);
    writeStorageJson(STORAGE_KEYS.news, next);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!title.trim() || !source.trim() || !summary.trim()) {
      setFormError('Preenche pelo menos título, fonte e resumo técnico.');
      return;
    }
    if (url.trim() && !isValidHttpUrl(url)) {
      setFormError('O URL da fonte deve começar por https:// ou http:// válido.');
      return;
    }
    const newEntry: VerifiedNewsEntry = {
      id: `news-${Date.now()}`,
      title: title.trim(),
      source: source.trim(),
      author: author.trim() || 'Não indicado',
      url: url.trim(),
      publishedDate: publishedDate || 'Data não indicada',
      consultedDate: new Date().toISOString().slice(0, 10),
      areaNumber,
      summary: summary.trim(),
      pjRelevance: pjRelevance.trim(),
    };
    persist([newEntry, ...entries]);
    setTitle('');
    setSource('');
    setAuthor('');
    setUrl('');
    setPublishedDate('');
    setSummary('');
    setPjRelevance('');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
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
          FASE G · Atualidade Científica, Cultural, Social e Económica
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Observatório e Caderno de Fontes Verificadas
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Por rigor editorial, esta plataforma <strong>não inventa notícias atuais nem artigos fictícios</strong>. Consulta diretamente as fontes institucionais abaixo e regista aqui apenas leituras verificadas com referência e datas.
        </p>
      </div>

      {/* Institutional Source Directory */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Diretório de Fontes Técnicas e Institucionais Recomendadas
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_NEWS_SOURCES.map((src) => (
            <div
              key={src.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 p-3.5 text-xs dark:border-slate-800"
            >
              <div>
                <div className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                  {src.category}
                </div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-white">{src.name}</div>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{src.description}</p>
              </div>
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-mono text-[10px] text-slate-500">
                  Áreas: {src.relatedAreas.join(', ')}
                </span>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                >
                  Abrir <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Register verified reading */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Registar Notícia / Relatório Verificado
        </h2>
        <form onSubmit={handleAdd} className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título do artigo ou relatório *"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Entidade / Fonte (ex.: ENISA, CNCS, NIST) *"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Autor (opcional)"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://... (opcional)"
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            type="date"
            value={publishedDate}
            onChange={(e) => setPublishedDate(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <select
            value={areaNumber}
            onChange={(e) => setAreaNumber(Number(e.target.value))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          >
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                Relacionado com Área {n}
              </option>
            ))}
          </select>
          <textarea
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Resumo técnico objetivo *"
            className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            type="text"
            value={pjRelevance}
            onChange={(e) => setPjRelevance(e.target.value)}
            placeholder="Relação com as funções da Polícia Judiciária / impacto investigativo"
            className="sm:col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Guardar registo verificado
            </button>
            {formError && <span className="text-rose-600 font-medium">{formError}</span>}
          </div>
        </form>
      </section>

      {/* Registered Entries */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
          As Minhas Leituras Registadas ({entries.length})
        </h2>
        {entries.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">
            Ainda não registaste nenhuma notícia ou relatório verificado.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {entries.map((entry) => (
              <article
                key={entry.id}
                className="rounded-lg border border-slate-200 p-4 text-xs dark:border-slate-800"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
                      Área {entry.areaNumber} · {entry.source} · Pub.: {entry.publishedDate} · Cons.: {entry.consultedDate}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {entry.title}
                    </h3>
                    <div className="text-[11px] text-slate-500">Autor: {entry.author}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => persist(entries.filter((e) => e.id !== entry.id))}
                    className="text-slate-400 hover:text-rose-600"
                    aria-label="Remover registo"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-slate-700 dark:text-slate-300">{entry.summary}</p>
                {entry.pjRelevance && (
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    <strong>Relevância PJ:</strong> {entry.pjRelevance}
                  </p>
                )}
                {entry.url && isValidHttpUrl(entry.url) && (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Consultar fonte original <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
