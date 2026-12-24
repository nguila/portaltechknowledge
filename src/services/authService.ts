import { AuthSessionState } from '../types/platform';

/**
 * Adaptador de autenticação preparado para integração futura (ex.: Firebase Auth ou OAuth).
 * Nesta fase, a aplicação funciona exclusivamente em modo local no navegador, sem contas
 * nem credenciais fictícias.
 */
export function getAuthSessionState(): AuthSessionState {
  return {
    status: 'unconfigured',
    provider: 'none',
    userId: null,
    displayName: null,
    email: null,
    note: 'Modo local ativo. Nenhum serviço de autenticação externo ou Firebase está configurado neste ambiente.',
  };
}

export interface AuthAdapter {
  getSession: () => Promise<AuthSessionState>;
  signIn: () => Promise<AuthSessionState>;
  signOut: () => Promise<void>;
}

export const localAuthAdapter: AuthAdapter = {
  async getSession() {
    return getAuthSessionState();
  },
  async signIn() {
    throw new Error('Autenticação externa ainda não configurada nesta fase.');
  },
  async signOut() {
    // sem sessão remota para encerrar
  },
};
