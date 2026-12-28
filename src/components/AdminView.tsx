import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  Lock,
  Printer,
  ShieldAlert,
  Trash2,
  Unlock,
  Upload,
  Users,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MANUAL_CATALOG } from '../data/manuals';
import { PLATFORM_MODULES } from '../data/platformModules';
import { buildUnifiedQuestionBank, EMPTY_QBANK_STATE, normalizeQuestionText } from '../data/questionBank/extendedItems';
import { fetchAiStatus } from '../services/aiClient';
import { DEFAULT_PEC_CONFIG, PecScoringConfig } from '../services/pecScoring';
import {
  buildExportBundle,
  clearAllPlatformData,
  getStorageDiagnostics,
  importExportBundle,
  readStorageJson,
  STORAGE_KEYS,
  writeStorageJson,
} from '../services/storageService';
import { QuestionBankState } from '../types/questionBank';

interface AdminViewProps {
  onBackToDashboard: () => void;
}

type AdminTab = 'utilizadores' | 'conteudos' | 'avaliacoes' | 'sistema';
type RoleType = 'Administrador' | 'Gestor de conteúdos' | 'Formador' | 'Utilizador';

interface LocalUserProfile {
  id: string;
  name: string;
  role: RoleType;
  active: boolean;
  createdAt: string;
}

interface AdminAuditEntry {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
}

interface AdminState {
  users: LocalUserProfile[];
  auditLog: AdminAuditEntry[];
  pecConfig: PecScoringConfig;
}

const ROLE_PERMISSIONS: Record<RoleType, string[]> = {
  Administrador: ['Gerir utilizadores', 'Editar currículo/manuais', 'Aprovar questões', 'Desbloquear parâmetros PEC', 'Exportar/limpar backups'],
  'Gestor de conteúdos': ['Editar currículo/manuais', 'Aprovar questões', 'Exportar conteúdos'],
  Formador: ['Rever rascunhos de questões', 'Consultar relatórios de progresso'],
  Utilizador: ['Estudar manuais', 'Responder ao banco e simuladores', 'Usar Tutor IA'],
};

const DEFAULT_ADMIN_STATE: AdminState = {
  users: [
    {
      id: 'local-owner',
      name: 'Perfil Local Principal',
      role: 'Administrador',
      active: true,
      createdAt: new Date().toISOString(),
    },
  ],
  auditLog: [],
  pecConfig: DEFAULT_PEC_CONFIG,
};

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminView({ onBackToDashboard }: AdminViewProps) {
  const { simHistory, refreshFromStorage } = usePlatform();
  const [tab, setTab] = useState<AdminTab>('utilizadores');
  const [adminState, setAdminState] = useState<AdminState>(() => {
    const res = readStorageJson<Partial<AdminState>>(STORAGE_KEYS.admin, DEFAULT_ADMIN_STATE);
    return {
      users: Array.isArray(res.value.users) && res.value.users.length > 0 ? res.value.users : DEFAULT_ADMIN_STATE.users,
      auditLog: Array.isArray(res.value.auditLog) ? res.value.auditLog : [],
      pecConfig: res.value.pecConfig ? { ...DEFAULT_PEC_CONFIG, ...res.value.pecConfig } : DEFAULT_PEC_CONFIG,
    };
  });

  // Users form
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState<RoleType>('Utilizador');

  // PEC Config protection
  const [pecUnlocked, setPecUnlocked] = useState(false);

  // System diagnostics & notices
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; model: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    fetchAiStatus()
      .then((s) => setAiStatus(s))
      .catch(() => setAiStatus({ configured: false, model: 'indisponível' }));
  }, []);

  const diagnostics = useMemo(() => getStorageDiagnostics(), [adminState, simHistory]);

  const qbankState = useMemo(() => {
    const res = readStorageJson<Partial<QuestionBankState>>(STORAGE_KEYS.qbank, EMPTY_QBANK_STATE);
    return {
      records: res.value.records ?? {},
      approvedCustomItems: res.value.approvedCustomItems ?? [],
      pendingDrafts: res.value.pendingDrafts ?? [],
      lastUpdatedAt: res.value.lastUpdatedAt ?? null,
    };
  }, [tab]);

  const allQuestions = useMemo(
    () => buildUnifiedQuestionBank(qbankState.approvedCustomItems),
    [qbankState.approvedCustomItems]
  );

  const duplicateCount = useMemo(() => {
    const seen = new Set<string>();
    let dups = 0;
    for (const q of allQuestions) {
      const k = normalizeQuestionText(q.statement);
      if (seen.has(k)) dups += 1;
      else seen.add(k);
    }
    return dups;
  }, [allQuestions]);

  const persistAdmin = (next: AdminState, auditAction?: string) => {
    const nextAudit = auditAction
      ? [
          {
            id: `aud-${Date.now()}`,
            action: auditAction,
            actor: 'Perfil Local Principal',
            timestamp: new Date().toISOString(),
          },
          ...next.auditLog,
        ].slice(0, 60)
      : next.auditLog;
    const finalState = { ...next, auditLog: nextAudit };
    setAdminState(finalState);
    writeStorageJson(STORAGE_KEYS.admin, finalState);
  };

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) return;
    const u: LocalUserProfile = {
      id: `usr-${Date.now()}`,
      name: newUserName.trim(),
      role: newUserRole,
      active: true,
      createdAt: new Date().toISOString(),
    };
    persistAdmin({ ...adminState, users: [...adminState.users, u] }, `Criado perfil local "${u.name}" (${u.role})`);
    setNewUserName('');
    setNotice(`Perfil "${u.name}" registado localmente.`);
  };

  const toggleUserActive = (id: string) => {
    const nextUsers = adminState.users.map((u) => (u.id === id ? { ...u, active: !u.active } : u));
    persistAdmin({ ...adminState, users: nextUsers }, `Estado de perfil local alterado (${id})`);
  };

  const exportJsonBackup = () => {
    const bundle = buildExportBundle();
    downloadFile(
      `pj-science-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(bundle, null, 2),
      'application/json'
    );
    persistAdmin(adminState, 'Exportada cópia de segurança JSON');
    setNotice('Backup JSON exportado.');
  };

  const exportSimCsv = () => {
    const header = 'id,data,modo,duracao_s,certas,erradas,branco,em_score,desenv_score,penalizacao_ortografica,total_20\n';
    const rows = simHistory
      .map(
        (h) =>
          `${h.id},${h.completedAt},${h.mode ?? 'integral'},${h.durationSeconds},${h.correctCount},${h.wrongCount},${h.blankCount},${h.mcqScore.toFixed(2)},${h.devScore.toFixed(2)},${(h.spellingPenalty ?? 0).toFixed(2)},${h.totalScore.toFixed(2)}`
      )
      .join('\n');
    downloadFile(
      `pj-science-simulacoes-${new Date().toISOString().slice(0, 10)}.csv`,
      header + rows,
      'text/csv;charset=utf-8'
    );
    persistAdmin(adminState, 'Exportado CSV de simulações PEC');
    setNotice('Relatório CSV de simulações exportado.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const res = importExportBundle(parsed);
        if (res.ok) {
          refreshFromStorage();
          setNotice(`Backup restaurado (${res.restoredCount} chave(s)).`);
          setErrorMsg(null);
        } else {
          setErrorMsg(res.error ?? 'Falha ao restaurar backup.');
        }
      } catch {
        setErrorMsg('Ficheiro JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    const res = clearAllPlatformData();
    if (res.ok) {
      setConfirmClear(false);
      setAdminState(DEFAULT_ADMIN_STATE);
      refreshFromStorage();
      setNotice('Dados locais removidos (tema visual preservado).');
    } else {
      setErrorMsg(res.error ?? 'Erro ao limpar dados locais.');
    }
  };

  const completedManuals = MANUAL_CATALOG.filter((m) => m.status === 'completo').length;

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
          FASE J · Administração e Gestão da Plataforma
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Consola de Governança PJ SCIENCE
        </h1>
      </div>

      {/* Honest Local-vs-Backend Banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <strong>Âmbito técnico real (transparência):</strong> esta instância não possui base de dados remota nem autenticação de servidor provisionada. Os perfis RBAC, histórico de auditoria e configurações são geridos localmente no navegador (<code>localStorage</code>), enquanto as chamadas ao modelo de IA correm com segurança no servidor Express.
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-semibold underline">
            Fechar
          </button>
        </div>
      )}
      {errorMsg && (
        <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg(null)} className="font-semibold underline">
            Fechar
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {[
          { id: 'utilizadores', label: 'Utilizadores & Perfis RBAC' },
          { id: 'conteudos', label: 'Currículo, Manuais & Perguntas' },
          { id: 'avaliacoes', label: 'Avaliações & Parâmetros PEC' },
          { id: 'sistema', label: 'Sistema, Backups & Auditoria' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as AdminTab)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
              tab === t.id
                ? 'bg-slate-900 text-white dark:bg-blue-600'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Users & RBAC */}
      {tab === 'utilizadores' && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <Users className="h-4 w-4 text-blue-600" />
              Perfis Locais Configurados ({adminState.users.length})
            </h2>
            <form onSubmit={addUser} className="mt-3 flex flex-wrap gap-2.5 text-xs">
              <input
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Nome do perfil..."
                className="flex-1 min-w-[200px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <select
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value as RoleType)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="Administrador">Administrador</option>
                <option value="Gestor de conteúdos">Gestor de conteúdos</option>
                <option value="Formador">Formador</option>
                <option value="Utilizador">Utilizador</option>
              </select>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
              >
                Criar perfil
              </button>
            </form>

            <div className="mt-4 divide-y divide-slate-200 text-xs dark:divide-slate-800">
              {adminState.users.map((u) => (
                <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-white">{u.name}</span>
                    <span className="ml-2 rounded bg-slate-100 px-2 py-0.5 text-[11px] dark:bg-slate-800">
                      {u.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={u.active ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}>
                      {u.active ? 'Ativo' : 'Desativado'}
                    </span>
                    {u.id !== 'local-owner' && (
                      <button
                        type="button"
                        onClick={() => toggleUserActive(u.id)}
                        className="rounded border border-slate-200 px-2.5 py-1 text-[11px] font-medium hover:bg-slate-50 dark:border-slate-700"
                      >
                        {u.active ? 'Desativar' : 'Ativar'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold">Matriz de Permissões RBAC</h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              {(Object.keys(ROLE_PERMISSIONS) as RoleType[]).map((role) => (
                <div key={role} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white">{role}</div>
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-slate-600 dark:text-slate-400">
                    {ROLE_PERMISSIONS[role].map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Content Governance */}
      {tab === 'conteudos' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-slate-500">Manuais Técnicos Profundos (Fase C)</div>
              <div className="mt-1 font-display text-xl font-bold">
                {completedManuals} / {MANUAL_CATALOG.length} completos
              </div>
              <div
                className={`mt-0.5 text-[11px] ${
                  completedManuals === MANUAL_CATALOG.length
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {completedManuals === MANUAL_CATALOG.length
                  ? `Áreas 1–10 completas (${completedManuals} manuais com 16 secções)`
                  : `${completedManuals} completo(s) · ${MANUAL_CATALOG.length - completedManuals} planeado(s)`}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-slate-500">Banco de Perguntas (Fase D)</div>
              <div className="mt-1 font-display text-xl font-bold">{allQuestions.length} questões</div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                {qbankState.pendingDrafts.length} rascunho(s) IA pendente(s) · {duplicateCount} duplicado(s)
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-slate-500">Módulos da Plataforma</div>
              <div className="mt-1 font-display text-xl font-bold">
                {PLATFORM_MODULES.filter((m) => m.status === 'ativo').length} ativos / {PLATFORM_MODULES.length}
              </div>
            </div>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold">
              Estado dos {PLATFORM_MODULES.length} Módulos PJ SCIENCE
            </h2>
            <div className="mt-3 divide-y divide-slate-200 text-xs dark:divide-slate-800">
              {PLATFORM_MODULES.map((m) => (
                <div key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <div>
                    <span className="font-semibold">{m.order}. {m.title}</span>
                    <span className="ml-2 text-slate-500">{m.phaseNote}</span>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                      m.status === 'ativo'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {m.status === 'ativo' ? 'Ativo' : m.status === 'parcial' ? 'Parcial' : 'Em preparação'}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Evaluations & Protected PEC Parameters */}
      {tab === 'avaliacoes' && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold">
                  Parâmetros Protegidos da Prova de Conhecimentos (PEC)
                </h2>
                <p className="text-xs text-slate-500">
                  Alterações guardadas aqui passam a ser o padrão do Simulador PEC.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPecUnlocked((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  pecUnlocked
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                    : 'border border-slate-200 text-slate-700 dark:border-slate-700'
                }`}
              >
                {pecUnlocked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                {pecUnlocked ? 'Edição desbloqueada' : 'Desbloquear edição'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
              <label>
                <span className="text-slate-500">Duração (min)</span>
                <input
                  type="number"
                  disabled={!pecUnlocked}
                  value={adminState.pecConfig.durationMinutes}
                  onChange={(e) =>
                    persistAdmin({
                      ...adminState,
                      pecConfig: { ...adminState.pecConfig, durationMinutes: Number(e.target.value) || 90 },
                    })
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label>
                <span className="text-slate-500">Tolerância (min)</span>
                <input
                  type="number"
                  disabled={!pecUnlocked}
                  value={adminState.pecConfig.toleranceMinutes}
                  onChange={(e) =>
                    persistAdmin({
                      ...adminState,
                      pecConfig: { ...adminState.pecConfig, toleranceMinutes: Number(e.target.value) || 0 },
                    })
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label>
                <span className="text-slate-500">EM certa (+)</span>
                <input
                  type="number"
                  step="0.05"
                  disabled={!pecUnlocked}
                  value={adminState.pecConfig.correctPoints}
                  onChange={(e) =>
                    persistAdmin({
                      ...adminState,
                      pecConfig: { ...adminState.pecConfig, correctPoints: Number(e.target.value) || 0.4 },
                    })
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label>
                <span className="text-slate-500">Desenvolvimento (cada)</span>
                <input
                  type="number"
                  step="0.25"
                  disabled={!pecUnlocked}
                  value={adminState.pecConfig.devPointsEach}
                  onChange={(e) =>
                    persistAdmin({
                      ...adminState,
                      pecConfig: { ...adminState.pecConfig, devPointsEach: Number(e.target.value) || 2 },
                    })
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-slate-50 px-2.5 py-1.5 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  persistAdmin({ ...adminState, pecConfig: DEFAULT_PEC_CONFIG }, 'Repostos parâmetros oficiais PEC');
                  setNotice('Parâmetros oficiais repostos (90+15 min, +0,40 / −0,10 / 2,00 cada).');
                }}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold"
              >
                Repor padrões oficiais
              </button>
              <button
                type="button"
                onClick={exportSimCsv}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                Exportar resultados (CSV)
              </button>
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: System, Backups & Audit Log */}
      {tab === 'sistema' && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <Database className="h-4 w-4 text-blue-600" />
              Diagnóstico Local &amp; Estado do Serviço de IA
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-slate-500">Armazenamento local (<code>localStorage</code>)</div>
                <div className="mt-1 font-bold">
                  {diagnostics.available ? 'Disponível' : 'Indisponível'} · {(diagnostics.totalBytes / 1024).toFixed(1)} KB ocupados
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-slate-500">Serviço IA no Servidor (só leitura)</div>
                <div className="mt-1 flex items-center gap-1.5 font-bold">
                  <CheckCircle2
                    className={`h-4 w-4 ${aiStatus?.configured ? 'text-emerald-600' : 'text-amber-500'}`}
                  />
                  {aiStatus === null
                    ? 'A verificar...'
                    : aiStatus.configured
                    ? `Ativo (${aiStatus.model})`
                    : 'Chave GEMINI_API_KEY não configurada'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={exportJsonBackup}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 font-semibold text-white hover:bg-blue-700 dark:bg-blue-600"
              >
                <Download className="h-3.5 w-3.5" />
                Exportar backup JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 font-semibold hover:bg-slate-50 dark:border-slate-700">
                <Upload className="h-3.5 w-3.5" />
                Importar JSON
                <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 font-semibold hover:bg-slate-50 dark:border-slate-700"
              >
                <Printer className="h-3.5 w-3.5" />
                Imprimir / Guardar PDF
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-rose-200 px-3.5 py-2 font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Limpar dados locais
                </button>
              ) : (
                <div className="ml-auto flex items-center gap-2">
                  <span className="text-rose-700 font-semibold">Confirmar limpeza total?</span>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white"
                  >
                    Sim, limpar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              Nota de exportação: esta plataforma suporta exportação nativa em JSON e CSV, e impressão/PDF via diálogo do navegador. Exportação DOCX nativa não está implementada nesta versão.
            </p>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold">
              Registo de Auditoria Local ({adminState.auditLog.length})
            </h2>
            {adminState.auditLog.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">Ainda não existem ações administrativas registadas.</p>
            ) : (
              <div className="mt-2 divide-y divide-slate-200 text-xs dark:divide-slate-800">
                {adminState.auditLog.slice(0, 20).map((entry) => (
                  <div key={entry.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span>{entry.action}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {entry.actor} · {new Date(entry.timestamp).toLocaleString('pt-PT')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
