import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  Network,
  Play,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  ARTEX_ARCHITECTURE_PARTS,
  ARTEX_ENV_REFERENCE,
  ARTEX_EXAMPLE_CAMPAIGN,
  ARTEX_INSTALL_PHASES,
  ARTEX_LAB_CHECKLIST,
  ARTEX_MANUAL_HARDWARE,
  ARTEX_MANUAL_PORTS,
  ARTEX_TROUBLESHOOTING,
} from '../data/artexManualData';
import { CodeBlock } from './CodeBlock';

const MANUAL_CHECKS_KEY = 'pj-science-artex-manual-checks-v1';

function loadChecks(): Record<number, boolean> {
  try {
    const raw = localStorage.getItem(MANUAL_CHECKS_KEY);
    return raw ? (JSON.parse(raw) as Record<number, boolean>) : {};
  } catch {
    return {};
  }
}

export function ArtexManualTab() {
  const [checks, setChecks] = useState<Record<number, boolean>>(() => loadChecks());
  const [activePhaseId, setActivePhaseId] = useState<string>(ARTEX_INSTALL_PHASES[0].id);

  useEffect(() => {
    try {
      localStorage.setItem(MANUAL_CHECKS_KEY, JSON.stringify(checks));
    } catch {
      // ignore storage errors
    }
  }, [checks]);

  const doneCount = Object.values(checks).filter(Boolean).length;
  const activePhase =
    ARTEX_INSTALL_PHASES.find((p) => p.id === activePhaseId) ?? ARTEX_INSTALL_PHASES[0];

  const toggleCheck = (idx: number) => {
    setChecks((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="space-y-6">
      {/* Intro & Safety Rule */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Manual de Instruções · Laboratório Local Isolado</span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Como Instalar, Configurar e Testar o ARTEX Localmente
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Guia prático e ilustrado para compreender a arquitetura interna do ARTEX ({'>='} v0.7.2),
              preparar o modelo de IA local (Ollama), configurar os travões de segurança e executar o primeiro
              teste contra um alvo isolado (<span className="font-mono">OWASP Juice Shop</span>) em rede interna Docker.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 text-right dark:bg-slate-800/70">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Consola Local Segura
            </div>
            <div className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-white">
              http://127.0.0.1:8787
            </div>
          </div>
        </div>

        {/* Safety warning */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <div>
            <strong className="font-semibold">Regra obrigatória de segurança:</strong> este manual destina-se
            exclusivamente a estudo e validação em <strong>ambiente local isolado</strong> (VM própria ou rede
            Docker interna). Publique a consola apenas em <span className="font-mono">127.0.0.1:8787</span>,
            utilize apenas a linha auditada (<span className="font-mono">BaaRai/ARTEX &gt;= v0.7.2</span>) e
            nunca aponte o framework para sistemas sem autorização escrita explícita.
          </div>
        </div>

        {/* Quick jump anchors */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          {[
            ['#artex-arch', '1. Arquitetura'],
            ['#artex-cycle', '2. Como Funciona'],
            ['#artex-prereqs', '3. Pré-requisitos'],
            ['#artex-install', '4. Instalar (6 Fases)'],
            ['#artex-example', '5. Exemplo na Consola'],
            ['#artex-env-ports', '6. Variáveis & Portas'],
            ['#artex-trouble', '7. Problemas Comuns'],
            ['#artex-checklist', '8. Checklist'],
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
      </section>

      {/* ============== 1. ARCHITECTURE ILLUSTRATION ============== */}
      <section
        id="artex-arch"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Ilustração 1 — Arquitetura Local &amp; Isolamento de Redes Docker
            </h3>
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Zero exposição pública · Egress fail-closed
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 920 315"
            role="img"
            aria-label="Diagrama da arquitetura local isolada do ARTEX com browser em loopback, plano de controlo artex, PostgreSQL 16, Ollama local, artex-runner, worker efémero, egress proxy e alvo interno Juice Shop"
            className="mx-auto w-full min-w-[740px] max-w-5xl"
          >
            {/* Outer host boundary */}
            <rect
              x="8"
              y="10"
              width="904"
              height="295"
              rx="14"
              className="fill-slate-50 stroke-slate-300 dark:fill-slate-800/35 dark:stroke-slate-700"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x="26" y="32" className="fill-slate-500 text-[10.5px] font-bold dark:fill-slate-400">
              VM LOCAL ISOLADA (UBUNTU / WSL2) — REDE DOCKER INTERNA (SEM ACESSO EXTERNO À CONSOLA)
            </text>

            {/* Browser / Operator */}
            <rect
              x="26"
              y="98"
              width="148"
              height="86"
              rx="9"
              className="fill-white stroke-blue-500 dark:fill-slate-900 dark:stroke-blue-400"
              strokeWidth="1.5"
            />
            <text x="42" y="124" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              Operador (Browser)
            </text>
            <text x="42" y="144" className="fill-blue-700 text-[9.5px] font-mono dark:fill-blue-400">
              127.0.0.1:8787
            </text>
            <text x="42" y="162" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              Apenas localhost
            </text>
            <text x="42" y="175" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              (Pausar / Chat HITL)
            </text>

            {/* Arrow Browser -> ARTEX */}
            <line x1="174" y1="141" x2="218" y2="141" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
            <polygon points="222,141 212,136 212,146" className="fill-blue-600 dark:fill-blue-400" />
            <text x="180" y="132" className="fill-blue-700 text-[8.5px] font-mono dark:fill-blue-400">
              HTTP
            </text>

            {/* Core ARTEX Control Plane */}
            <rect
              x="224"
              y="84"
              width="212"
              height="114"
              rx="10"
              className="fill-slate-900 stroke-slate-900 dark:fill-blue-950 dark:stroke-blue-500"
              strokeWidth="1.5"
            />
            <text x="242" y="110" className="fill-white text-[13px] font-bold">
              artex (Control Plane)
            </text>
            <text x="242" y="129" className="fill-slate-300 text-[9.5px]">
              Go + Next.js embutido · Goals Agent
            </text>
            <text x="242" y="147" className="fill-blue-300 text-[9.5px] font-mono">
              Planner (contexto limpo)
            </text>
            <text x="242" y="165" className="fill-slate-300 text-[9.5px]">
              Proxy MITM (:8788) · API REST
            </text>
            <text x="242" y="183" className="fill-emerald-300 text-[9px] font-mono">
              v0.7.2+ · no-new-privileges
            </text>

            {/* Ollama (Top) */}
            <rect
              x="224"
              y="222"
              width="212"
              height="66"
              rx="8"
              className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text x="242" y="247" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              Ollama (LLM Local)
            </text>
            <text x="242" y="264" className="fill-emerald-700 text-[9.5px] font-mono dark:fill-emerald-400">
              :11434/v1 · qwen2.5:3b / 14b
            </text>
            <text x="242" y="279" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              Contexto 16k · 100% offline
            </text>

            {/* Arrow ARTEX <-> Ollama */}
            <line x1="286" y1="198" x2="286" y2="218" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" />
            <polygon points="286,222 281,213 291,213" className="fill-emerald-600 dark:fill-emerald-400" />
            <text x="294" y="213" className="fill-emerald-700 text-[8.5px] font-mono dark:fill-emerald-400">
              /v1/chat
            </text>

            {/* PostgreSQL (Top) */}
            <rect
              x="472"
              y="46"
              width="190"
              height="66"
              rx="8"
              className="fill-white stroke-indigo-500 dark:fill-slate-900 dark:stroke-indigo-400"
              strokeWidth="1.5"
            />
            <text x="488" y="70" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              PostgreSQL 16 (Interno)
            </text>
            <text x="488" y="88" className="fill-indigo-700 text-[9.5px] font-mono dark:fill-indigo-400">
              Asset &amp; Exploration Graph
            </text>
            <text x="488" y="103" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              Sem porta -p no host
            </text>

            {/* Arrow ARTEX -> Postgres */}
            <line x1="436" y1="108" x2="468" y2="85" className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="1.8" />
            <polygon points="472,82 462,84 467,91" className="fill-indigo-600 dark:fill-indigo-400" />

            {/* artex-runner + worker */}
            <rect
              x="472"
              y="134"
              width="190"
              height="74"
              rx="8"
              className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-500"
              strokeWidth="1.5"
            />
            <text x="488" y="158" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              artex-runner → Worker
            </text>
            <text x="488" y="176" className="fill-slate-600 text-[9.5px] dark:fill-slate-300">
              Contentor efémero não-root
            </text>
            <text x="488" y="193" className="fill-slate-500 text-[9px] font-mono dark:fill-slate-400">
              PID isolado · timeout 120s
            </text>

            {/* Arrow ARTEX -> runner */}
            <line x1="436" y1="162" x2="468" y2="168" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.8" />
            <polygon points="472,169 463,163 462,172" className="fill-slate-500 dark:fill-slate-400" />

            {/* Egress Proxy */}
            <rect
              x="472"
              y="226"
              width="190"
              height="62"
              rx="8"
              className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/40 dark:stroke-amber-500"
              strokeWidth="1.5"
            />
            <text x="488" y="250" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">
              artex-egress-proxy
            </text>
            <text x="488" y="266" className="fill-amber-800 text-[9px] font-mono dark:fill-amber-300">
              Bloqueia 169.254.169.254
            </text>
            <text x="488" y="280" className="fill-amber-800 text-[9px] dark:fill-amber-300">
              Never-list &amp; DNS fail-closed
            </text>

            {/* Arrow Worker -> Egress Proxy */}
            <line x1="567" y1="208" x2="567" y2="222" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" />
            <polygon points="567,226 562,218 572,218" className="fill-amber-600 dark:fill-amber-400" />

            {/* Target Box */}
            <rect
              x="708"
              y="134"
              width="184"
              height="94"
              rx="9"
              className="fill-white stroke-emerald-600 dark:fill-slate-900 dark:stroke-emerald-400"
              strokeWidth="1.5"
            />
            <text x="724" y="160" className="fill-slate-900 text-[12px] font-bold dark:fill-white">
              Alvo Isolado de Treino
            </text>
            <text x="724" y="179" className="fill-emerald-700 text-[9.5px] font-mono dark:fill-emerald-400">
              lab-juice-shop:3000
            </text>
            <text x="724" y="198" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              Rede Docker interna
            </text>
            <text x="724" y="213" className="fill-slate-500 text-[9px] dark:fill-slate-400">
              Sem porta -p no host
            </text>

            {/* Arrow Egress Proxy -> Target */}
            <line x1="662" y1="248" x2="704" y2="198" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
            <polygon points="707,194 697,198 704,205" className="fill-emerald-600 dark:fill-emerald-400" />
            <text x="665" y="232" className="fill-emerald-700 text-[8.5px] font-mono dark:fill-emerald-400">
              OK
            </text>

            {/* Blocked Internet icon/label */}
            <rect
              x="708"
              y="246"
              width="184"
              height="42"
              rx="8"
              className="fill-red-50 stroke-red-400 dark:fill-red-950/35 dark:stroke-red-700"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text x="724" y="264" className="fill-red-800 text-[10px] font-bold dark:fill-red-300">
              Internet / LAN / IMDS
            </text>
            <text x="724" y="279" className="fill-red-700 text-[9px] font-mono dark:fill-red-400">
              BLOQUEADO pelo Proxy
            </text>
            <line x1="662" y1="266" x2="704" y2="266" className="stroke-red-500" strokeWidth="1.6" strokeDasharray="4 3" />
          </svg>
        </div>

        {/* 6 Component Breakdown Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ARTEX_ARCHITECTURE_PARTS.map((part) => (
            <div key={part.num} className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-800/60">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-blue-700 tabular-nums dark:text-blue-400">
                  {part.num}
                </span>
                <h4 className="font-display text-xs font-bold text-slate-900 dark:text-white">
                  {part.name}
                </h4>
              </div>
              <p className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {part.role}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {part.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============== 2. WORKFLOW CYCLE ILLUSTRATION ============== */}
      <section
        id="artex-cycle"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <Play className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Ilustração 2 — Como o ARTEX Funciona por Dentro (Ciclo Sem Context Drift)
          </h3>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Em vez de uma única conversa gigante com o LLM (que perde rigor com o tempo), o ARTEX trabalha em
          ciclos curtos guardados em grafo: cada conclusão gera um novo ciclo limpo do Planner.
        </p>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 900 185"
            role="img"
            aria-label="Fluxo operacional em 5 passos: Goals e Escopo, Planner com contexto limpo, fila de intents, worker efémero com proxy MITM, gravação no Dual-Graph com loop controlado por travões de autonomia"
            className="mx-auto w-full min-w-[700px] max-w-5xl"
          >
            {[
              { x: 14, num: '01', title: 'Goals & Escopo', line1: 'Objetivo humano', line2: 'Deny-gates rígidos' },
              { x: 192, num: '02', title: 'Planner Limpo', line1: 'Sessão LLM nova', line2: 'Lê grafos do DB' },
              { x: 370, num: '03', title: 'Fila de Intents', line1: 'Tarefas pequenas', line2: 'Prioridade dinâmica' },
              { x: 548, num: '04', title: 'Worker + MITM', line1: 'Contentor efémero', line2: 'Grava prova :8788' },
              { x: 726, num: '05', title: 'Dual-Graph', line1: 'Facto / Finding', line2: 'Âncora no ativo' },
            ].map((node, i) => (
              <g key={node.num}>
                <rect
                  x={node.x}
                  y="24"
                  width="156"
                  height="88"
                  rx="9"
                  className={
                    i === 1
                      ? 'fill-slate-900 stroke-slate-900 dark:fill-blue-950 dark:stroke-blue-500'
                      : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'
                  }
                  strokeWidth="1.5"
                />
                <text
                  x={node.x + 14}
                  y="47"
                  className={i === 1 ? 'fill-blue-300 text-[10px] font-mono font-bold' : 'fill-blue-700 text-[10px] font-mono font-bold dark:fill-blue-400'}
                >
                  PASSO {node.num}
                </text>
                <text
                  x={node.x + 14}
                  y="68"
                  className={i === 1 ? 'fill-white text-[12px] font-bold' : 'fill-slate-900 text-[12px] font-bold dark:fill-white'}
                >
                  {node.title}
                </text>
                <text
                  x={node.x + 14}
                  y="86"
                  className={i === 1 ? 'fill-slate-300 text-[9.5px]' : 'fill-slate-600 text-[9.5px] dark:fill-slate-400'}
                >
                  {node.line1}
                </text>
                <text
                  x={node.x + 14}
                  y="101"
                  className={i === 1 ? 'fill-slate-300 text-[9.5px]' : 'fill-slate-500 text-[9.5px] dark:fill-slate-400'}
                >
                  {node.line2}
                </text>

                {i < 4 && (
                  <>
                    <line
                      x1={node.x + 156}
                      y1="68"
                      x2={node.x + 174}
                      y2="68"
                      className="stroke-blue-600 dark:stroke-blue-400"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${node.x + 178},68 ${node.x + 170},63 ${node.x + 170},73`}
                      className="fill-blue-600 dark:fill-blue-400"
                    />
                  </>
                )}
              </g>
            ))}

            {/* Feedback loop from step 05 back to step 02 */}
            <path
              d="M 804 112 L 804 142 L 270 142 L 270 118"
              fill="none"
              className="stroke-emerald-600 dark:stroke-emerald-400"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <polygon points="270,113 265,121 275,121" className="fill-emerald-600 dark:fill-emerald-400" />
            <rect
              x="300"
              y="130"
              width="472"
              height="26"
              rx="6"
              className="fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/60 dark:stroke-emerald-700"
              strokeWidth="1"
            />
            <text x="536" y="147" textAnchor="middle" className="fill-emerald-900 text-[9.5px] font-semibold dark:fill-emerald-200">
              Autonomy Brakes (máx. ciclos / timeout) + HITL Chat Agent (Pausar / Reorientar)
            </text>
          </svg>
        </div>
      </section>

      {/* ============== 3. PREREQUISITES ============== */}
      <section id="artex-prereqs" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ARTEX_MANUAL_HARDWARE.map((prof) => (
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
                <dt className="inline font-semibold text-slate-900 dark:text-white">LLM: </dt>
                <dd className="inline font-mono text-[11px]">{prof.model}</dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
              {prof.note}
            </p>
          </div>
        ))}
      </section>

      {/* ============== 4. 6-PHASE INSTALL GUIDE ============== */}
      <section
        id="artex-install"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Instalação e Configuração Passo a Passo (6 Fases)
            </h3>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            Fase {activePhase.number} / 06
          </span>
        </div>

        {/* Phase Tabs */}
        <div
          className="mt-4 flex gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Fases de instalação local do ARTEX"
        >
          {ARTEX_INSTALL_PHASES.map((phase) => {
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

        {/* Active Phase Detail */}
        <div className="mt-4 space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Fase {activePhase.number}: {activePhase.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {activePhase.summary}
            </p>
          </div>

          <div className="space-y-3.5">
            {activePhase.snippets.map((snip) => (
              <CodeBlock
                key={snip.title}
                title={snip.title}
                language={snip.language}
                code={snip.code}
                explanation={snip.explanation}
              />
            ))}
          </div>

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
              Critérios de verificação desta fase
            </div>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
              {activePhase.verificationPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============== 5. ILLUSTRATED CONSOLE EXAMPLE ============== */}
      <section
        id="artex-example"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Ilustração 3 — {ARTEX_EXAMPLE_CAMPAIGN.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Esquema visual dos campos a preencher na interface <span className="font-mono">http://127.0.0.1:8787</span>{' '}
          e dos painéis que deve observar durante o seu primeiro teste local.
        </p>

        {/* Styled Wireframe Console Mockup */}
        <div className="mt-4 overflow-hidden rounded-xl border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950">
          {/* Mockup top bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-900 px-4 py-2 text-[11px] text-white dark:border-slate-800">
            <span className="font-mono font-bold">ARTEX Local Console · http://127.0.0.1:8787</span>
            <span className="font-mono text-emerald-300">
              {ARTEX_EXAMPLE_CAMPAIGN.brakes}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-12">
            {/* Left form */}
            <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Target URL (apenas interno)
                </div>
                <div className="mt-1 rounded border border-blue-300 bg-blue-50/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
                  {ARTEX_EXAMPLE_CAMPAIGN.target}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Escopo Permitido (Allowlist)
                </div>
                <div className="mt-1 text-slate-700 dark:text-slate-300">
                  {ARTEX_EXAMPLE_CAMPAIGN.scopeAllowed}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-red-700 dark:text-red-400">
                  Bloqueado (Deny-gates / Never-list)
                </div>
                <div className="mt-1 text-slate-700 dark:text-slate-300">
                  {ARTEX_EXAMPLE_CAMPAIGN.scopeDenied}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Objetivo (Goals Agent)
                </div>
                <div className="mt-1 rounded border border-slate-200 bg-slate-50 p-2 text-[11px] leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  {ARTEX_EXAMPLE_CAMPAIGN.objective}
                </div>
              </div>
            </div>

            {/* Right panels */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {ARTEX_EXAMPLE_CAMPAIGN.whatToInspect.map((item) => (
                <div
                  key={item.panel}
                  className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="font-mono text-[11px] font-bold text-blue-700 dark:text-blue-400">
                    {item.panel}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-[11px] leading-relaxed text-emerald-950 sm:col-span-2 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                <strong className="font-semibold">Intervenção HITL recomendada:</strong>{' '}
                {ARTEX_EXAMPLE_CAMPAIGN.hitlNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 6. PORTS & ENV REFERENCE ============== */}
      <div id="artex-env-ports" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
            <Network className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Portas de Rede (Localhost Only)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">Porta</th>
                  <th className="px-3.5 py-2 font-semibold">Bind</th>
                  <th className="px-3.5 py-2 font-semibold">Função</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ARTEX_MANUAL_PORTS.map((row) => (
                  <tr key={row.port} className="align-top">
                    <td className="px-3.5 py-2.5 font-mono font-bold text-slate-900 tabular-nums dark:text-white">
                      {row.port}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                      {row.bind}
                    </td>
                    <td className="px-3.5 py-2.5 text-[11px] text-slate-700 dark:text-slate-300">
                      {row.purpose}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
            <Settings2 className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Referência Rápida do Ficheiro .env
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">Variável</th>
                  <th className="px-3.5 py-2 font-semibold">Valor de exemplo</th>
                  <th className="px-3.5 py-2 font-semibold">Descrição</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ARTEX_ENV_REFERENCE.map((v) => (
                  <tr key={v.name} className="align-top">
                    <td className="px-3.5 py-2.5 font-mono text-[11px] font-bold text-blue-700 dark:text-blue-400">
                      {v.name}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                      {v.example}
                    </td>
                    <td className="px-3.5 py-2.5 text-[11px] text-slate-700 dark:text-slate-300">
                      {v.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* ============== 7. TROUBLESHOOTING ============== */}
      <section
        id="artex-trouble"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center gap-2">
          <Wrench className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Resolução de Problemas Comuns no Teste Local
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {ARTEX_TROUBLESHOOTING.map((item) => (
            <div
              key={item.issue}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white">{item.issue}</div>
              <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                <strong className="text-slate-700 dark:text-slate-300">Causa:</strong> {item.cause}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-emerald-700 dark:text-emerald-400">Solução:</strong> {item.fix}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============== 8. PERSISTENT CHECKLIST ============== */}
      <section
        id="artex-checklist"
        className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Checklist de Prontidão do Laboratório ARTEX Local
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {doneCount} / {ARTEX_LAB_CHECKLIST.length}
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
          {ARTEX_LAB_CHECKLIST.map((item, idx) => (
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
    </div>
  );
}
