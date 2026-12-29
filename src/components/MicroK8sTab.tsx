import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Puzzle,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  MICROK8S_ADDONS,
  MICROK8S_CHECKLIST,
  MICROK8S_PHASES,
  MICROK8S_PORTS,
  MICROK8S_PROFILES,
  MICROK8S_TROUBLESHOOTING,
} from '../data/microk8sGuideData';
import { CodeBlock } from './CodeBlock';

const STORAGE_KEY = 'pj-science-microk8s-checks-v1';

function loadChecks(): Record<number, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
  } catch {
    return {};
  }
}

export function MicroK8sTab() {
  const [activePhaseId, setActivePhaseId] = useState<string>(MICROK8S_PHASES[0].id);
  const [checks, setChecks] = useState<Record<number, boolean>>(() => loadChecks());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checks));
    } catch {
      // ignore storage errors
    }
  }, [checks]);

  const activePhase =
    MICROK8S_PHASES.find((p) => p.id === activePhaseId) ?? MICROK8S_PHASES[0];
  const doneCount = Object.values(checks).filter(Boolean).length;

  const toggleCheck = (idx: number) => {
    setChecks((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section role="tabpanel" className="mt-7 space-y-6">
      {/* Header Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Guia Prático Linux · Kubernetes Leve (Canonical Snap)</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Instalar e Configurar o MicroK8s no Linux (Do Zero ao Cluster Pronto)
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Passos iniciais completos para instalar o <strong className="text-slate-900 dark:text-white">MicroK8s</strong> em
              Ubuntu/Debian Linux, liberar permissões e firewall UFW (<span className="font-mono">cni0</span>), ativar add-ons
              essenciais (<span className="font-mono">dns</span>, <span className="font-mono">hostpath-storage</span>,{' '}
              <span className="font-mono">ingress</span>, <span className="font-mono">metrics-server</span>,{' '}
              <span className="font-mono">helm3</span>) e validar com um deploy real.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 text-right dark:bg-slate-800/70">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              API Server Local
            </div>
            <div className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-white">
              https://127.0.0.1:16443
            </div>
          </div>
        </div>

        {/* Jump anchors */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          {[
            ['#mk8s-arch', 'Arquitetura'],
            ['#mk8s-reqs', 'Requisitos'],
            ['#mk8s-phases', 'Passo a Passo (7 Fases)'],
            ['#mk8s-addons', 'Add-ons'],
            ['#mk8s-ports', 'Portas'],
            ['#mk8s-trouble', 'Problemas Comuns'],
            ['#mk8s-checklist', 'Checklist'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-blue-400"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Inline SVG Architecture Illustration */}
      <section
        id="mk8s-arch"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Visão Geral — Arquitetura MicroK8s numa Máquina Linux
          </h3>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Single-Node ou HA (3 nós via dqlite)
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 880 225"
            role="img"
            aria-label="Arquitetura MicroK8s em Linux: utilizador com kubectl/kubeconfig liga ao API Server 16443 dentro do snap MicroK8s com containerd, dqlite, Calico cni0 e add-ons essenciais"
            className="mx-auto w-full min-w-[700px] max-w-5xl"
          >
            {/* Linux Host Boundary */}
            <rect
              x="10"
              y="10"
              width="860"
              height="204"
              rx="12"
              className="fill-slate-50 stroke-slate-300 dark:fill-slate-800/40 dark:stroke-slate-700"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x="26" y="32" className="fill-slate-500 text-[10.5px] font-bold dark:fill-slate-400">
              HOST LINUX (UBUNTU 22.04 / 24.04 LTS) · UFW: PERMITIR cni0
            </text>

            {/* CLI / User */}
            <rect
              x="28"
              y="68"
              width="174"
              height="94"
              rx="9"
              className="fill-white stroke-blue-500 dark:fill-slate-900 dark:stroke-blue-400"
              strokeWidth="1.5"
            />
            <text x="44" y="95" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              Operador / CLI
            </text>
            <text x="44" y="114" className="fill-blue-700 text-[9.5px] font-mono dark:fill-blue-400">
              microk8s kubectl
            </text>
            <text x="44" y="131" className="fill-slate-600 text-[9.5px] dark:fill-slate-300">
              ~/.kube/config (600)
            </text>
            <text x="44" y="147" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              Grupo: microk8s (sem sudo)
            </text>

            {/* Arrow CLI -> Control Plane */}
            <line x1="202" y1="115" x2="252" y2="115" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
            <polygon points="256,115 247,110 247,120" className="fill-blue-600 dark:fill-blue-400" />
            <text x="229" y="106" textAnchor="middle" className="fill-blue-700 text-[9px] font-mono font-semibold dark:fill-blue-400">
              :16443
            </text>

            {/* MicroK8s Core Box */}
            <rect
              x="258"
              y="52"
              width="290"
              height="136"
              rx="10"
              className="fill-slate-900 stroke-slate-900 dark:fill-blue-950 dark:stroke-blue-500"
              strokeWidth="1.5"
            />
            <text x="278" y="79" className="fill-white text-[13px] font-bold">
              Snap MicroK8s (--classic)
            </text>
            <text x="278" y="99" className="fill-slate-300 text-[10px]">
              kube-apiserver · scheduler · controller-manager
            </text>
            <text x="278" y="120" className="fill-blue-300 text-[9.5px] font-mono">
              dqlite (datastore HA) · kubelet
            </text>
            <text x="278" y="140" className="fill-emerald-300 text-[9.5px] font-mono">
              containerd · Calico CNI (cni0)
            </text>
            <text x="278" y="162" className="fill-slate-400 text-[9.5px]">
              Join multi-node: TCP :25000 (3 nós = HA)
            </text>

            {/* Arrow Core -> Addons */}
            <line x1="548" y1="115" x2="594" y2="115" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
            <polygon points="598,115 589,110 589,120" className="fill-emerald-600 dark:fill-emerald-400" />

            {/* Add-ons Box */}
            <rect
              x="600"
              y="52"
              width="250"
              height="136"
              rx="9"
              className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text x="618" y="78" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              Add-ons Prontos a Usar
            </text>
            <text x="618" y="100" className="fill-slate-700 text-[10px] dark:fill-slate-300">
              • dns (CoreDNS interno)
            </text>
            <text x="618" y="119" className="fill-slate-700 text-[10px] dark:fill-slate-300">
              • hostpath-storage (PVC padrão)
            </text>
            <text x="618" y="138" className="fill-slate-700 text-[10px] dark:fill-slate-300">
              • ingress (NGINX :80 / :443)
            </text>
            <text x="618" y="157" className="fill-slate-700 text-[10px] dark:fill-slate-300">
              • metrics-server (kubectl top)
            </text>
            <text x="618" y="176" className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-400">
              • helm3 (gestor de charts)
            </text>
          </svg>
        </div>
      </section>

      {/* Hardware Profiles */}
      <section id="mk8s-reqs" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {MICROK8S_PROFILES.map((prof) => (
          <div
            key={prof.name}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                {prof.name}
              </h3>
            </div>
            <dl className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <div>
                <dt className="inline font-semibold text-slate-900 dark:text-white">RAM: </dt>
                <dd className="inline tabular-nums">{prof.ram}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900 dark:text-white">CPU: </dt>
                <dd className="inline">{prof.cpu}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900 dark:text-white">Disco: </dt>
                <dd className="inline tabular-nums">{prof.disk}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-slate-900 dark:text-white">SO: </dt>
                <dd className="inline">{prof.os}</dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {prof.note}
            </p>
          </div>
        ))}
      </section>

      {/* 7-Phase Stepper */}
      <section
        id="mk8s-phases"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Instalação e Configuração Passo a Passo (7 Fases)
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            Passo {activePhase.number} / 07
          </span>
        </div>

        <div
          className="mt-4 flex gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Fases de instalação do MicroK8s"
        >
          {MICROK8S_PHASES.map((phase) => {
            const active = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePhaseId(phase.id)}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <span className="font-mono text-[10px] tabular-nums opacity-80">{phase.number}</span>
                <span>{phase.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Passo {activePhase.number}: {activePhase.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activePhase.summary}
            </p>
          </div>

          {activePhase.snippets.map((snip) => (
            <CodeBlock
              key={snip.title}
              title={snip.title}
              language={snip.language}
              code={snip.code}
              explanation={snip.explanation}
            />
          ))}

          {activePhase.expectedOutput && (
            <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="bg-slate-100 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                Saída esperada no terminal
              </div>
              <pre className="overflow-x-auto bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
                {activePhase.expectedOutput}
              </pre>
            </div>
          )}

          <div className="rounded-lg bg-emerald-50/70 p-3.5 dark:bg-emerald-950/25">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
              Verificação deste passo
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {activePhase.checks.map((c, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Add-ons & Ports Tables */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section
          id="mk8s-addons"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
            <Puzzle className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Add-ons Principais do MicroK8s
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">Add-on</th>
                  <th className="px-3.5 py-2 font-semibold">Prioridade</th>
                  <th className="px-3.5 py-2 font-semibold">Função</th>
                  <th className="px-3.5 py-2 font-semibold">Comando</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {MICROK8S_ADDONS.map((a) => (
                  <tr key={a.name} className="align-top">
                    <td className="px-3.5 py-2.5 font-mono font-bold text-blue-700 dark:text-blue-400">
                      {a.name}
                    </td>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-700 dark:text-slate-300">
                      {a.priority}
                    </td>
                    <td className="px-3.5 py-2.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {a.purpose}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[10.5px] text-slate-600 dark:text-slate-400">
                      {a.command}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="mk8s-ports"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
            <Network className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Mapa de Portas do MicroK8s
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">Porta</th>
                  <th className="px-3.5 py-2 font-semibold">Finalidade</th>
                  <th className="px-3.5 py-2 font-semibold">Âmbito</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {MICROK8S_PORTS.map((p) => (
                  <tr key={p.port} className="align-top">
                    <td className="px-3.5 py-2.5 font-mono font-bold text-slate-900 tabular-nums dark:text-white">
                      {p.port}
                    </td>
                    <td className="px-3.5 py-2.5 text-[11px] text-slate-700 dark:text-slate-300">
                      {p.purpose}
                    </td>
                    <td className="px-3.5 py-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {p.scope}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Troubleshooting */}
      <section
        id="mk8s-trouble"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Resolução de Problemas Comuns no Linux
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {MICROK8S_TROUBLESHOOTING.map((t) => (
            <div
              key={t.issue}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white">{t.issue}</div>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                <strong className="text-slate-700 dark:text-slate-300">Causa:</strong> {t.cause}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-emerald-700 dark:text-emerald-400">Solução:</strong> {t.fix}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Persistent Checklist */}
      <section
        id="mk8s-checklist"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Checklist de Prontidão — MicroK8s no Linux
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {doneCount} / {MICROK8S_CHECKLIST.length}
            </span>
            {doneCount > 0 && (
              <button
                type="button"
                onClick={() => setChecks({})}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Limpar
              </button>
            )}
          </div>
        </div>
        <ul className="mt-3 space-y-2">
          {MICROK8S_CHECKLIST.map((item, idx) => (
            <li key={idx}>
              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-2 text-xs leading-relaxed text-slate-700 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60">
                <input
                  type="checkbox"
                  checked={Boolean(checks[idx])}
                  onChange={() => toggleCheck(idx)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className={checks[idx] ? 'line-through opacity-70' : ''}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
