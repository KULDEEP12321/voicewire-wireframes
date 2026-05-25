import { createContext, useContext } from 'react';

export type Screen =
  | 'dashboard'
  | 'agents'
  | 'agent'
  | 'builder'
  | 'calls'
  | 'inbox'
  | 'leads'
  | 'lead'
  | 'analytics'
  | 'settings';

export interface Route {
  screen: Screen;
  agentId?: string;
  leadId?: string;
  callId?: string;
  inboxId?: string;
}

export type Theme = 'dark' | 'light';

export interface RouterCtx {
  route: Route;
  go: (next: Route) => void;
  signOut: () => void;
  user: { name: string; email: string };
  openNav: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

export const RouterContext = createContext<RouterCtx | null>(null);

export function useRouter(): RouterCtx {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter outside RouterProvider');
  return ctx;
}
