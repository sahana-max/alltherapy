/**
 * Auth is stubbed behind this interface. To go live, implement AuthProvider with
 * Clerk / Auth.js / Supabase / Lucia etc. and export it as `auth` below.
 */
export interface Session { userId: string; email: string; membership: 'none' | 'monthly' | 'annual' }
export interface DownloadItem { slug: string; title: string; purchasedAt: string; url: string }

export interface AuthProvider {
  getSession(): Promise<Session | null>;
  signIn(email: string): Promise<{ ok: boolean; message: string }>;
  signOut(): Promise<void>;
  listDownloads(session: Session): Promise<DownloadItem[]>;
}

export const stubAuth: AuthProvider = {
  async getSession() { return null; },
  async signIn() { return { ok: false, message: 'Sign-in is not connected yet. TODO: plug in an AuthProvider in src/lib/auth.ts.' }; },
  async signOut() {},
  async listDownloads() { return []; },
};
export const auth: AuthProvider = stubAuth;
