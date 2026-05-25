import { useEffect, useState } from 'react';

import { AuthFlow } from './app/auth';
import { Sidebar } from './app/shell';
import { RouterContext, type Route, type Theme } from './app/router';
import {
  DashboardPage, AgentsPage, AgentDetailPage, BuilderPage,
  CallsPage, InboxPage, LeadsPage, LeadDetailPage,
  AnalyticsPage, SettingsPage,
} from './app/screens';

interface User { name: string; email: string }

const USER_KEY = 'vw.user';
const THEME_KEY = 'vw.theme';

function loadUser(): User | null {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadTheme(): Theme {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, '');
  const [screen, ...rest] = h.split('/');
  const id = rest.join('/');
  switch (screen) {
    case 'agents':    return { screen: 'agents' };
    case 'agent':     return { screen: 'agent', agentId: id };
    case 'builder':   return { screen: 'builder' };
    case 'calls':     return { screen: 'calls', callId: id || undefined };
    case 'inbox':     return { screen: 'inbox', inboxId: id || undefined };
    case 'leads':     return { screen: 'leads' };
    case 'lead':      return { screen: 'lead', leadId: id };
    case 'analytics': return { screen: 'analytics' };
    case 'settings':  return { screen: 'settings' };
    case 'dashboard':
    case '':
    default:          return { screen: 'dashboard' };
  }
}

function routeToHash(r: Route): string {
  switch (r.screen) {
    case 'dashboard': return 'dashboard';
    case 'agents':    return 'agents';
    case 'agent':     return `agent/${r.agentId ?? ''}`;
    case 'builder':   return 'builder';
    case 'calls':     return r.callId ? `calls/${r.callId}` : 'calls';
    case 'inbox':     return r.inboxId ? `inbox/${r.inboxId}` : 'inbox';
    case 'leads':     return 'leads';
    case 'lead':      return `lead/${r.leadId ?? ''}`;
    case 'analytics': return 'analytics';
    case 'settings':  return 'settings';
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(loadUser);
  const [route, setRoute] = useState<Route>(parseHash);
  const [navOpen, setNavOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(loadTheme);

  // Persist user across reloads (so you stay signed in during dev poking).
  useEffect(() => {
    if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(USER_KEY);
  }, [user]);

  // Apply theme on <html> so both auth + app inherit. Persist in localStorage.
  useEffect(() => {
    if (theme === 'light') document.documentElement.dataset.frameTheme = 'light';
    else delete document.documentElement.dataset.frameTheme;
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }, [theme]);

  // Sync URL hash on every route change. Close the mobile drawer on navigation.
  useEffect(() => {
    const target = '#' + routeToHash(route);
    if (window.location.hash !== target) window.location.hash = target;
    setNavOpen(false);
  }, [route]);

  // Listen to back/forward.
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (!user) {
    return <AuthFlow onAuthed={(u) => { setUser(u); setRoute({ screen: 'dashboard' }); }} />;
  }

  return (
    <RouterContext.Provider
      value={{
        route,
        go: setRoute,
        user,
        openNav: () => setNavOpen(true),
        theme,
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
        signOut: () => { setUser(null); setRoute({ screen: 'dashboard' }); window.location.hash = ''; },
      }}
    >
      <div className="app">
        <div className="app-stage">
          <Sidebar isOpen={navOpen} />
          <div
            className={`app-scrim${navOpen ? ' is-open' : ''}`}
            onClick={() => setNavOpen(false)}
            aria-hidden="true"
          />
          <div className="app-main">
            <Screen route={route} />
          </div>
        </div>
      </div>
    </RouterContext.Provider>
  );
}

function Screen({ route }: { route: Route }) {
  switch (route.screen) {
    case 'dashboard': return <DashboardPage />;
    case 'agents':    return <AgentsPage />;
    case 'agent':     return <AgentDetailPage agentId={route.agentId ?? ''} />;
    case 'builder':   return <BuilderPage />;
    case 'calls':     return <CallsPage callId={route.callId} />;
    case 'inbox':     return <InboxPage inboxId={route.inboxId} />;
    case 'leads':     return <LeadsPage />;
    case 'lead':      return <LeadDetailPage leadId={route.leadId ?? ''} />;
    case 'analytics': return <AnalyticsPage />;
    case 'settings':  return <SettingsPage />;
  }
}
