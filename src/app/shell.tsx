import { type ReactNode } from 'react';
import { Icon, BrandMark, Avatar } from '../lib/Frame';
import { useRouter, type Screen } from './router';
import { INBOX, AGENTS, CALLS } from './data';

interface NavDef {
  id: Screen;
  label: string;
  icon: string;
  count?: number;
}

export function Sidebar({ isOpen = false }: { isOpen?: boolean }) {
  const { route, go, user, signOut, theme, toggleTheme } = useRouter();
  const unread = INBOX.filter((i) => i.unread).length;

  const NAV: NavDef[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
    { id: 'agents',    label: 'Agents',    icon: 'bot',         count: AGENTS.length },
    { id: 'calls',     label: 'Calls',     icon: 'phone',       count: CALLS.length },
    { id: 'inbox',     label: 'Inbox',     icon: 'inbox',       count: unread },
    { id: 'leads',     label: 'Leads',     icon: 'users' },
    { id: 'analytics', label: 'Analytics', icon: 'bar-chart-3' },
  ];

  const active = activeFor(route.screen);

  return (
    <div className={`sidebar${isOpen ? ' is-open' : ''}`}>
      <div className="side-brand" style={{ cursor: 'pointer' }} onClick={() => go({ screen: 'dashboard' })}>
        <BrandMark size={26} dot={false} />
        <span className="label">voicewire</span>
      </div>

      {NAV.map((item) => (
        <div
          key={item.id}
          className="nav-item"
          aria-current={item.id === active ? 'page' : undefined}
          onClick={() => go({ screen: item.id })}
        >
          <Icon name={item.icon} />
          {item.label}
          {item.count != null && item.count > 0 && <span className="count">{item.count}</span>}
        </div>
      ))}

      <div className="nav-section-label">Workspace</div>
      <div
        className="nav-item"
        aria-current={active === 'settings' ? 'page' : undefined}
        onClick={() => go({ screen: 'settings' })}
      >
        <Icon name="settings" /> Settings
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          className="btn btn--secondary btn--sm"
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={13} />
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <div style={{ padding: 10, border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-surface)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Avatar initials={initialsFor(user.name)} size={26} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 12.5, color: 'var(--fg)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
              <div style={{ fontSize: 10.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.email}</div>
            </div>
            <button className="btn btn--icon btn--sm btn--ghost" title="Sign out" onClick={signOut}>
              <Icon name="arrow-right" size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function activeFor(screen: Screen): Screen {
  if (screen === 'agent' || screen === 'builder') return 'agents';
  if (screen === 'lead') return 'leads';
  return screen;
}

function initialsFor(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0]!.toUpperCase())
    .slice(0, 2)
    .join('') || 'U';
}

interface CrumbsProps {
  children: ReactNode;
  right?: ReactNode;
}

export function TopBar({ children, right }: CrumbsProps) {
  const { openNav } = useRouter();
  return (
    <div className="topbar">
      <div className="crumbs" style={{ minWidth: 0, flex: 1 }}>
        <button
          type="button"
          className="app-hamburger"
          aria-label="Open navigation"
          onClick={openNav}
        >
          <Icon name="menu" size={16} />
        </button>
        {children}
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>{right}</div>
    </div>
  );
}
