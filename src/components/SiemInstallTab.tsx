import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Network,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  COMMON_LINUX_PREP_SNIPPET,
  SIEM_COMPARISON_ROWS,
  SPLUNK_CHECKLIST,
  SPLUNK_GUIDE_STEPS,
  SPLUNK_PORTS,
  SiemGuideStep,
  SiemPortRow,
  WAZUH_CHECKLIST,
  WAZUH_GUIDE_STEPS,
  WAZUH_PORTS,
} from '../data/siemInstallGuidesData';
import { CodeBlock } from './CodeBlock';

type InstallSection = 'compare' | 'wazuh' | 'splunk';

interface InstallChecksState {
  wazuh: Record<number, boolean>;
  splunk: Record<number, boolean>;
}

const INSTALL_STORAGE_KEY = 'pj-science-siem-install-checks-v1';

const DEFAULT_CHECKS: InstallChecksState = {
  wazuh: {},
  splunk: {},
};

function loadChecks(): InstallChecksState {
  try {
    const raw = localStorage.getItem(INSTALL_STORAGE_KEY);
    if (!raw) return DEFAULT_CHECKS;
    const parsed = JSON.parse(raw) as Partial<InstallChecksState>;
    return {
      wazuh: parsed.wazuh ?? {},
      splunk: parsed.splunk ?? {},
    };
  } catch {
    return DEFAULT_CHECKS;
  }
}

interface SiemInstallTabProps {
  onGoToStep: (stepId: 'setup' | 'siem') => void;
}

export function SiemInstallTab({ onGoToStep }: SiemInstallTabProps) {
  const [section, setSection] = useState<InstallSection>('compare');
  const [checks, setChecks] = useState<InstallChecksState>(() => loadChecks());

  useEffect(() => {
    try {
      localStorage.setItem(INSTALL_STORAGE_KEY, JSON.stringify(checks));
    } catch {
      // ignore storage errors
    }
  }, [checks]);

  const wazuhDone = Object.values(checks.wazuh).filter(Boolean).length;
  const splunkDone = Object.values(checks.splunk).filter(Boolean).length;

  const toggleCheck = (tool: 'wazuh' | 'splunk', idx: number) => {
    setChecks((prev) => ({
      ...prev,
      [tool]: {
        ...prev[tool],
        [idx]: !prev[tool][idx],
      },
    }));
  };

  const resetToolChecks = (tool: 'wazuh' | 'splunk') => {
    setChecks((prev) => ({
      ...prev,
      [tool]: {},
    }));
  };

  const renderToolGuide = (
    tool: 'wazuh' | 'splunk',
    title: string,
    subtitle: string,
    accessUrl: string,
    ports: SiemPortRow[],
    steps: SiemGuideStep[],
    checklist: string[],
  ) => {
    const doneCount = tool === 'wazuh' ? wazuhDone : splunkDone;
    const accentClasses =
      tool === 'wazuh'
        ? 'text-blue-700 dark:text-blue-400'
        : 'text-emerald-700 dark:text-emerald-400';

    return (
      <div className="space-y-6">
        {/* Tool Header */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className={`font-mono text-xs font-semibold uppercase tracking-wide ${accentClasses}`}>
                Guia Completo · Instalação → Configuração → Agentes → Execução
              </div>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                {title}
              </h3>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {subtitle}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 px-3.5 py-2 text-right dark:bg-slate-800/70">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Acesso Web no Lab
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-white">
                {accessUrl}
              </div>
            </div>
          </div>

          {/* 4-phase jump strip */}
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 sm:grid-cols-4 dark:border-slate-800">
            {steps.map((s, idx) => (
              <a
                key={s.phase}
                href={`#${tool}-phase-${idx + 1}`}
                className="rounded-lg bg-slate-50 px-3 py-2 text-left transition-colors hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800"
              >
                <div className="font-mono text-[10px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  Fase 0{idx + 1}
                </div>
                <div className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                  {s.phase}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Required Ports Table */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
            <Network className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Mapa de Portas de Rede ({tool === 'wazuh' ? 'Wazuh 4.x' : 'Splunk Enterprise'})
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-2 font-semibold">Porta</th>
                  <th className="px-4 py-2 font-semibold">Protocolo</th>
                  <th className="px-4 py-2 font-semibold">Direção</th>
                  <th className="px-4 py-2 font-semibold">Finalidade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ports.map((row) => (
                  <tr key={row.port}>
                    <td className="px-4 py-2.5 font-mono font-bold text-slate-900 tabular-nums dark:text-white">
                      {row.port}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                      {row.protocol}
                    </td>
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      {row.direction}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                      {row.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Phases */}
        <div className="space-y-5">
          {steps.map((step, idx) => (
            <article
              key={step.phase}
              id={`${tool}-phase-${idx + 1}`}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`font-mono text-xs font-bold uppercase tracking-wide ${accentClasses}`}>
                  Fase 0{idx + 1} · {step.phase}
                </span>
              </div>
              <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                {step.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {step.summary}
              </p>

              <div className="mt-4 space-y-3.5">
                {step.snippets.map((snip) => (
                  <CodeBlock
                    key={snip.title}
                    title={snip.title}
                    language={snip.language}
                    code={snip.code}
                    explanation={snip.explanation}
                  />
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-emerald-50/80 p-3 text-xs leading-relaxed text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                <Play className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <div>
                  <strong className="font-semibold">Resultado esperado:</strong> {step.expectedOutcome}
                </div>
              </div>

              {step.troubleshooting && step.troubleshooting.length > 0 && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/70 dark:bg-amber-950/20">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-900 dark:text-amber-300">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    Resolução de Problemas Comuns
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {step.troubleshooting.map((t) => (
                      <div
                        key={t.issue}
                        className="rounded-lg border border-amber-200/80 bg-white p-3 dark:border-amber-900/50 dark:bg-slate-900"
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {t.issue}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {t.fix}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Interactive Checklist */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Checklist de Validação — {tool === 'wazuh' ? 'Wazuh 4.x' : 'Splunk Enterprise'}
              </h4>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {doneCount} / {checklist.length} concluídos
              </span>
              {doneCount > 0 && (
                <button
                  type="button"
                  onClick={() => resetToolChecks(tool)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Limpar
                </button>
              )}
            </div>
          </div>
          <ul className="mt-3 space-y-2">
            {checklist.map((item, idx) => {
              const checked = Boolean(checks[tool][idx]);
              return (
                <li key={idx}>
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCheck(tool, idx)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={checked ? 'line-through opacity-70' : ''}>{item}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="font-mono text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
          Guia de Implantação Prática · Do Zero à Primeira Deteção
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          Instalar, Configurar e Executar: Wazuh &amp; Splunk
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Siga este guia passo a passo para preparar a sua VM Linux, instalar qualquer uma das duas plataformas
          SIEM, ligar os agentes Windows/Linux, validar a ingestão de logs e resolver erros comuns.
        </p>
      </div>

      {/* Section Switcher */}
      <div
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900"
        role="tablist"
        aria-label="Escolher guia de instalação SIEM"
      >
        <button
          type="button"
          role="tab"
          aria-selected={section === 'compare'}
          onClick={() => setSection('compare')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            section === 'compare'
              ? 'bg-slate-900 text-white dark:bg-blue-600'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
          }`}
        >
          <Server className="h-3.5 w-3.5" aria-hidden="true" />
          Comparação &amp; Prep Linux
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={section === 'wazuh'}
          onClick={() => setSection('wazuh')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            section === 'wazuh'
              ? 'bg-blue-700 text-white dark:bg-blue-600'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
          }`}
        >
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          Wazuh 4.x (Open-Source)
          <span className="font-mono text-[10px] tabular-nums opacity-80">
            {wazuhDone}/{WAZUH_CHECKLIST.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={section === 'splunk'}
          onClick={() => setSection('splunk')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            section === 'splunk'
              ? 'bg-emerald-700 text-white dark:bg-emerald-600'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
          }`}
        >
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          Splunk Enterprise (Trial/Free)
          <span className="font-mono text-[10px] tabular-nums opacity-80">
            {splunkDone}/{SPLUNK_CHECKLIST.length}
          </span>
        </button>
      </div>

      {/* Section Body */}
      {section === 'compare' && (
        <div className="space-y-6">
          {/* Quick Pick Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  Opção 1 · Gratuito sem limite diário
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  Wazuh 4.x (Docker ou All-in-One)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Melhor escolha para ter um SIEM completo permanente no seu laboratório, com alertas nativos,
                  integridade de ficheiros (FIM), regras XML e integração direta com Sysmon.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  Progresso: {wazuhDone}/{WAZUH_CHECKLIST.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSection('wazuh')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  Abrir guia Wazuh
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Opção 2 · Padrão de mercado para SPL
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                  Splunk Enterprise + Universal Forwarder
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Ideal para máquinas com 3–4 GB de RAM na VM Linux e para dominar SPL (Search Processing
                  Language), uma das competências mais avaliadas em entrevistas de analista SOC.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  Progresso: {splunkDone}/{SPLUNK_CHECKLIST.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSection('splunk')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  Abrir guia Splunk
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Qual escolher? Comparação Direta para o Mini SOC
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Critério</th>
                    <th className="px-4 py-2.5 font-semibold text-blue-700 dark:text-blue-400">
                      Wazuh 4.x
                    </th>
                    <th className="px-4 py-2.5 font-semibold text-emerald-700 dark:text-emerald-400">
                      Splunk Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {SIEM_COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="align-top">
                      <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                        {row.feature}
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.wazuh}</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.splunk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Common VM Linux Prep */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Passo 0 (Comum aos dois): Preparar a VM Linux e Firewall UFW
              </h3>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Antes de instalar o Wazuh ou o Splunk, execute este bloco na sua VM Ubuntu Server 24.04 LTS
              (endereço sugerido 192.168.56.20 na rede Host-Only) para atualizar pacotes, confirmar memória e
              liberar apenas as portas necessárias ao laboratório.
            </p>
            <CodeBlock
              title="Preparação inicial Ubuntu Server 24.04 + UFW (rede Host-Only 192.168.56.0/24)"
              language="bash"
              code={COMMON_LINUX_PREP_SNIPPET}
              explanation="Pode instalar apenas um dos SIEMs ou deixar as regras prontas para experimentar ambos em snapshots diferentes."
            />
          </section>
        </div>
      )}

      {section === 'wazuh' &&
        renderToolGuide(
          'wazuh',
          'Wazuh 4.x — Instalação, Regras e Agentes',
          'Stack open-source completa composta por Wazuh Indexer (OpenSearch), Wazuh Manager e Wazuh Dashboard, com regras customizadas para Windows Security, Sysmon e PowerShell.',
          'https://192.168.56.20',
          WAZUH_PORTS,
          WAZUH_GUIDE_STEPS,
          WAZUH_CHECKLIST,
        )}

      {section === 'splunk' &&
        renderToolGuide(
          'splunk',
          'Splunk Enterprise — Instalação, Índices e Universal Forwarder',
          'Plataforma líder em pesquisa SPL. Use os 60 dias de Trial Enterprise ou a licença Free (500 MB/dia) filtrando apenas os Event IDs críticos para nunca esgotar a quota.',
          'http://192.168.56.20:8000',
          SPLUNK_PORTS,
          SPLUNK_GUIDE_STEPS,
          SPLUNK_CHECKLIST,
        )}

      {/* Footer Quick Navigation back to the 7 Lab Steps */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onGoToStep('setup')}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Ver Passo 01: Arquitetura &amp; VMs
        </button>

        <button
          type="button"
          onClick={() => onGoToStep('siem')}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          Continuar para Passo 03: Queries &amp; Dashboards
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
