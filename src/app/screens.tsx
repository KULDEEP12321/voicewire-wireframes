import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Icon, Avatar, MiniBars, Waveform } from '../lib/Frame';
import { TopBar } from './shell';
import { useRouter } from './router';
import {
  AGENTS, LEADS, CALLS, INBOX, ACTIVITY,
  getAgent, getLead, getCall, getInboxItem, callsForLead, callsForAgent,
  type Outcome, type Agent,
} from './data';
import { ToonhubHero, TOONHUB_IMAGES, type ToonhubItem } from './toonhub';
import { FeatureCard, GlowKpi, GlowSurface, GLOW } from './glowcard';
import { CubeField } from './cubefield';
import { SplineScene } from './spline';
import { motion } from 'motion/react';
import { PhoneCall, Wand2, GitFork, Phone, Flame, TrendingUp, Calendar, DollarSign, ArrowRight } from 'lucide-react';

// ---------------------------------------------------------------------------
// DASHBOARD
// ---------------------------------------------------------------------------

export function DashboardPage() {
  const { go, user } = useRouter();
  const totalHot = AGENTS.reduce((s, a) => s + a.hot7d, 0);
  const totalCalls = AGENTS.reduce((s, a) => s + a.calls7d, 0);

  // 4-slot carousel of agents. We always have 4 slots (one per figurine).
  // Pick the strongest agent assigned to each slot — by calls7d, ties broken by status=live.
  const carouselAgents = useMemo<Array<Agent | undefined>>(() => {
    const slots: Array<Agent | undefined> = [undefined, undefined, undefined, undefined];
    for (const a of AGENTS) {
      const cur = slots[a.figurine];
      if (!cur) slots[a.figurine] = a;
      else if (a.calls7d > cur.calls7d) slots[a.figurine] = a;
    }
    return slots;
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavLock((dir) =>
    setActiveIndex((p) => (dir === 'next' ? (p + 1) % 4 : (p + 3) % 4))
  );

  const items: ToonhubItem[] = TOONHUB_IMAGES.map((img, i) => ({
    ...img,
    caption: carouselAgents[i]?.name,
  }));
  const activeAgent = carouselAgents[activeIndex];

  return (
    <>
      <TopBar
        right={(
          <>
            <button className="btn btn--secondary btn--sm" onClick={() => go({ screen: 'builder' })}>
              <Icon name="plus" size={12} /> New agent
            </button>
            <Avatar initials={initialsOf(user.name)} />
          </>
        )}
      >
        <Icon name="layout-dashboard" size={14} />
        <span className="now">Dashboard</span>
      </TopBar>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <ToonhubHero
          items={items}
          activeIndex={activeIndex}
          onNavigate={navigate}
          height="calc(100vh - 54px)"
          brandLabel={`HELLO, ${firstName(user.name).toUpperCase()}`}
          ghostText={(activeAgent?.name.split(' ')[0] ?? 'AGENT').toUpperCase()}
          titleText={activeAgent?.name ?? 'TOONHUB FIGURINES'}
          descText={activeAgent
            ? `${activeAgent.tone} · ${activeAgent.calls7d.toLocaleString()} calls this week · ${activeAgent.hot7d} hot leads. ${activeAgent.status === 'live' ? 'On the line right now.' : activeAgent.status === 'paused' ? 'Paused — resume when you’re ready.' : 'Draft — finish the build to deploy.'}`
            : 'Pick an agent to feature on the floor.'}
          ctaText="OPEN AGENT"
          onCta={() => activeAgent && go({ screen: 'agent', agentId: activeAgent.id })}
          topRight={(
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <KpiChip label="CALLS DIALED" value={totalCalls.toLocaleString()} delta="+12%" />
              <KpiChip label="HOT LEADS" value={String(totalHot)} delta="+23%" />
              <KpiChip label="CONNECT" value="34%" delta="+4pp" />
              <KpiChip label="INBOX" value={String(INBOX.filter((i) => i.unread).length)} delta="unread" muted />
            </div>
          )}
          overlay={
            activeAgent && (
              <div style={{ display: 'flex', justifyContent: 'center', paddingBottom: 'min(8vh, 60px)' }}>
                <div
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 14px',
                    borderRadius: 999,
                    background: 'rgba(0,0,0,0.18)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    fontSize: 12,
                    color: '#fff',
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  <StatusDot status={activeAgent.status} />
                  <span>{activeAgent.status}</span>
                  <span style={{ opacity: 0.6 }}>·</span>
                  <span>{activeAgent.phone === '—' ? 'No number' : activeAgent.phone}</span>
                </div>
              </div>
            )
          }
        />

        {/* Below the hero: secondary content (still scrollable) */}
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
          <div className="dash-pad r-grid r-grid-split-7-5" style={{ padding: 28 }}>
            <div className="card" style={{ padding: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>The Floor</h3>
                  <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>All agents in the workspace</p>
                </div>
                <button className="btn btn--ghost btn--sm" onClick={() => go({ screen: 'agents' })}>
                  View all <Icon name="arrow-right" size={11} />
                </button>
              </div>
              <div>
                {AGENTS.slice(0, 4).map((a) => (
                  <AgentRow key={a.id} agent={a} onClick={() => go({ screen: 'agent', agentId: a.id })} />
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 24, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>Recent activity</h3>
                <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>Updated just now</p>
              </div>
              <div style={{ padding: '6px 0' }}>
                {ACTIVITY.map((e, i) => <ActivityRow key={i} ev={e} />)}
              </div>
            </div>
          </div>

          {/* Brand statement — floating cube field backdrop */}
          <div style={{ padding: '40px 28px 0', background: 'var(--bg)' }}>
            <div style={{ maxWidth: 1080, margin: '0 auto' }}>
              <div style={{
                position: 'relative',
                borderRadius: 28,
                overflow: 'hidden',
                minHeight: 420,
                boxShadow: '0 18px 50px rgba(0, 0, 0, 0.4)',
                background: '#141414',
              }}>
                {/* Spline 3D scene — Sentinel-style floating cubes */}
                <SplineScene
                  url="https://prod.spline.design/Slk6b8kz3LRlKiyk/scene.splinecode"
                  fallback={<CubeField density={140} accentColor="#26E0C2" background="#141414" />}
                />
                {/* Subtle scrim so text reads cleanly */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute', inset: 0, zIndex: 1,
                    background: 'linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 50%, transparent 75%)',
                    pointerEvents: 'none',
                  }}
                />
                {/* Content overlay */}
                <div style={{
                  position: 'relative', zIndex: 2,
                  padding: 40,
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 420,
                  color: '#fff',
                  fontFamily: "'Inter', sans-serif",
                  pointerEvents: 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, pointerEvents: 'auto' }}>
                    <span style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: 'rgba(255,255,255,0.06)',
                      border: '1.5px solid rgba(255,255,255,0.6)',
                      display: 'grid', placeItems: 'center',
                      fontWeight: 700, fontSize: 16, color: '#fff', letterSpacing: '-0.02em',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}>V</span>
                    <span style={{
                      fontSize: 13, fontWeight: 600, color: '#fff', opacity: 0.95,
                      letterSpacing: '0.18em', textTransform: 'uppercase',
                    }}>VoiceWire</span>
                  </div>

                  <div style={{ maxWidth: 560, pointerEvents: 'auto' }}>
                    <h2 style={{
                      fontFamily: "'Anton', sans-serif",
                      fontSize: 'clamp(36px, 5vw, 56px)',
                      letterSpacing: '0.01em', lineHeight: 1.05,
                      margin: 0,
                      color: '#fff',
                      textTransform: 'uppercase',
                    }}>
                      Built for <span style={{ color: '#26E0C2' }}>the floor</span>.
                    </h2>
                    <p style={{
                      margin: '14px 0 0',
                      fontSize: 16,
                      lineHeight: 1.55,
                      color: 'rgba(255,255,255,0.85)',
                      maxWidth: 520,
                    }}>
                      Voice agents that <strong style={{ color: '#fff' }}>close</strong>,
                      not just call. Listen, qualify, patch — without burning your reps out.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                      <button
                        type="button"
                        style={{
                          padding: '12px 20px',
                          borderRadius: 12,
                          background: '#26E0C2',
                          color: '#0A0B0C',
                          fontSize: 14, fontWeight: 700,
                          border: 'none', cursor: 'pointer',
                          display: 'inline-flex', alignItems: 'center', gap: 8,
                          boxShadow: '0 8px 24px rgba(38,224,194,0.35), 0 0 24px rgba(38,224,194,0.25)',
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        See it on a call <ArrowRight size={15} strokeWidth={2.4} />
                      </button>
                      <button
                        type="button"
                        style={{
                          padding: '12px 20px',
                          borderRadius: 12,
                          background: 'rgba(255,255,255,0.08)',
                          color: '#fff',
                          fontSize: 14, fontWeight: 600,
                          border: '1px solid rgba(255,255,255,0.22)',
                          cursor: 'pointer',
                          backdropFilter: 'blur(8px)',
                          WebkitBackdropFilter: 'blur(8px)',
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        Read the changelog
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Capabilities row — three feature cards with the gradient-border + glow recipe. */}
          <div style={{ padding: '40px 28px 56px', background: 'var(--bg)' }}>
            <div style={{ maxWidth: 936, margin: '0 auto' }}>
              <div style={{ marginBottom: 24, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--fg-muted)', textTransform: 'uppercase', marginBottom: 8 }}>// What powers the floor</div>
                <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 38, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase', color: 'var(--fg)' }}>
                  Three engines, one platform.
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                <FeatureCard
                  delay={0.1}
                  gradient={GLOW.hardware}
                  icon={<PhoneCall size={32} strokeWidth={2.5} />}
                  title="Live patch"
                  description="Hot leads route to you mid-call. Two-second handoff, full transcript and context already in your screen."
                />
                <FeatureCard
                  delay={0.2}
                  gradient={GLOW.studio}
                  icon={<Wand2 size={32} strokeWidth={2.5} />}
                  title="Voice studio"
                  description="Pick a voice, dial in the tone, paste your script. The studio writes the prompt and ships an agent in minutes."
                />
                <FeatureCard
                  delay={0.3}
                  gradient={GLOW.motion}
                  icon={<GitFork size={32} strokeWidth={2.5} />}
                  title="Flow builder"
                  description="Branching dialogs, conditional handoffs, lifecycle triggers — drop nodes on a canvas, simulate, deploy."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function KpiChip({ label, value, delta, muted }: { label: string; value: string; delta: string; muted?: boolean }) {
  return (
    <div
      style={{
        padding: '8px 12px',
        background: 'rgba(0,0,0,0.18)',
        border: '1px solid rgba(255,255,255,0.25)',
        borderRadius: 10,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        color: '#fff',
        minWidth: 92,
      }}
    >
      <div style={{ fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.75, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, lineHeight: 1.1, marginTop: 4 }}>{value}</div>
      <div style={{ fontSize: 10, opacity: muted ? 0.7 : 0.9, marginTop: 2, fontFamily: "'Inter', sans-serif" }}>{delta}</div>
    </div>
  );
}

function StatusDot({ status }: { status: Agent['status'] }) {
  const colors = { live: '#26E0C2', paused: '#F5B544', draft: '#A1A1AA' };
  return (
    <span style={{ width: 7, height: 7, borderRadius: 999, background: colors[status], boxShadow: status === 'live' ? '0 0 8px currentColor' : undefined }} />
  );
}

// Lock-protected navigation hook used by hero pages. The lock prevents
// stacking transitions while the 650ms animation is in flight.
function useNavLock(apply: (dir: 'next' | 'prev') => void) {
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    if (!locked) return;
    const t = setTimeout(() => setLocked(false), 650);
    return () => clearTimeout(t);
  }, [locked]);
  return (dir: 'next' | 'prev') => {
    if (locked) return;
    setLocked(true);
    apply(dir);
  };
}

function AgentRow({ agent, onClick }: { agent: typeof AGENTS[number]; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'grid', gridTemplateColumns: '1fr auto auto auto 24px',
        gap: 14, padding: '14px 18px', alignItems: 'center',
        borderBottom: '1px solid var(--border)', cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Icon name="bot" size={16} style={{ color: 'var(--fg-muted)' }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{agent.name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 1, fontFamily: 'var(--font-mono)' }}>{agent.tone}</div>
        </div>
      </div>
      <span className={`badge ${agent.status === 'live' ? 'badge--green' : ''}`}>
        {agent.status === 'live' && <span className="live-dot" style={{ width: 5, height: 5 }} />}
        {agent.status}
      </span>
      <div style={{ textAlign: 'right', width: 60 }}>
        <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)' }}>{agent.calls7d}</div>
        <div style={{ fontSize: 10, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>calls</div>
      </div>
      <div style={{ textAlign: 'right', width: 60 }}>
        <div style={{ fontSize: 13, color: 'var(--status-hot)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{agent.hot7d}</div>
        <div style={{ fontSize: 10, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>hot</div>
      </div>
      <Icon name="chevron-right" size={14} style={{ color: 'var(--fg-faint)' }} />
    </div>
  );
}

function ActivityRow({ ev }: { ev: typeof ACTIVITY[number] }) {
  const { go } = useRouter();
  const tones = { hot: 'var(--status-hot)', qual: 'var(--status-qualified)', cold: 'var(--fg-muted)' };
  const clickable = !!(ev.leadId || ev.inboxId || ev.agentId);
  function handle() {
    if (ev.inboxId) go({ screen: 'inbox', inboxId: ev.inboxId });
    else if (ev.leadId) go({ screen: 'lead', leadId: ev.leadId });
    else if (ev.agentId) go({ screen: 'agent', agentId: ev.agentId });
  }
  return (
    <div
      onClick={clickable ? handle : undefined}
      style={{ display: 'flex', gap: 12, padding: '10px 18px', alignItems: 'flex-start', cursor: clickable ? 'pointer' : 'default' }}
    >
      <div style={{ width: 6, height: 6, borderRadius: 999, background: tones[ev.tone], marginTop: 7, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: 'var(--fg)', lineHeight: 1.5 }}>
          <strong style={{ fontWeight: 500 }}>{ev.who}</strong>{' '}
          <span style={{ color: 'var(--fg-muted)' }}>{ev.what}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{ev.when}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// AGENTS LIST
// ---------------------------------------------------------------------------

export function AgentsPage() {
  const { go } = useRouter();
  const [q, setQ] = useState('');
  const filtered = AGENTS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm"><Icon name="upload" size={12} /> Import</button>
            <button className="btn btn--primary btn--sm" onClick={() => go({ screen: 'builder' })}>
              <Icon name="plus" size={12} /> New agent
            </button>
          </>
        }
      >
        <Icon name="bot" size={14} /> <span className="now">Agents</span>
      </TopBar>

      <div className="dash-pad" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 38, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>The Roster</h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>
              {AGENTS.filter((a) => a.status === 'live').length} active ·{' '}
              {AGENTS.filter((a) => a.status === 'paused').length} paused ·{' '}
              {AGENTS.filter((a) => a.status === 'draft').length} draft
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 18, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
            <Icon name="search" size={14} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--fg-muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="Search agents…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Status: All</button>
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Language</button>
        </div>

        <div className="r-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {filtered.map((a) => <AgentCard key={a.id} agent={a} onClick={() => go({ screen: 'agent', agentId: a.id })} />)}
          {filtered.length === 0 && (
            <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--fg-muted)', fontSize: 13 }}>
              No agents match “{q}”.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function AgentCard({ agent, onClick }: { agent: Agent; onClick: () => void }) {
  const fig = TOONHUB_IMAGES[agent.figurine];
  return (
    <div
      onClick={onClick}
      style={{
        position: 'relative',
        background: fig.bg,
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        height: 320,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 24px -10px rgba(0,0,0,0.45)',
        transition: 'transform 200ms ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
    >
      {/* Ghost text */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          paddingTop: 14,
          pointerEvents: 'none',
        }}
      >
        <span style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: 'clamp(60px, 18vw, 120px)',
          fontWeight: 900,
          color: '#fff',
          opacity: 0.95,
          lineHeight: 1,
          textTransform: 'uppercase',
          letterSpacing: '-0.03em',
          whiteSpace: 'nowrap',
        }}>
          {(agent.name.split(' ')[0] ?? 'AGENT').toUpperCase()}
        </span>
      </div>

      {/* Figurine */}
      <img
        src={fig.src}
        alt=""
        draggable={false}
        style={{
          position: 'absolute',
          bottom: 0, left: '50%',
          transform: 'translateX(-50%) scale(1.2)',
          width: 'auto',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'bottom center',
          pointerEvents: 'none',
        }}
      />

      {/* Status pill */}
      <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 5 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '4px 10px',
          background: 'rgba(0,0,0,0.22)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          borderRadius: 999,
          fontSize: 10, fontWeight: 600,
          color: '#fff', letterSpacing: '0.14em', textTransform: 'uppercase',
        }}>
          <StatusDot status={agent.status} /> {agent.status}
        </span>
      </div>

      {/* Bottom info */}
      <div
        style={{
          marginTop: 'auto', zIndex: 5,
          padding: 14,
          background: 'linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0))',
          color: '#fff',
        }}
      >
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 700, letterSpacing: '-0.005em' }}>
          {agent.name}
        </div>
        <div style={{ fontSize: 11.5, opacity: 0.85, marginTop: 2, fontFamily: 'var(--font-mono)' }}>
          {agent.tone}
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 8 }}>
          <Stat2 label="Calls" value={agent.calls7d.toLocaleString()} />
          <Stat2 label="Hot" value={agent.hot7d > 0 ? String(agent.hot7d) : '—'} />
          <Stat2 label="Edited" value={agent.lastEdit} />
        </div>
      </div>
    </div>
  );
}

function Stat2({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.75, fontWeight: 600 }}>{label}</div>
      <div style={{ fontFamily: "'Anton', sans-serif", fontSize: 18, lineHeight: 1.1, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: 'live' | 'paused' | 'draft' }) {
  const map: Record<string, string> = { live: 'badge--green', paused: 'badge--warm', draft: '' };
  return (
    <span className={`badge ${map[status]}`}>
      {status === 'live' && <span className="live-dot" style={{ width: 5, height: 5 }} />}
      {status}
    </span>
  );
}

// ---------------------------------------------------------------------------
// AGENT DETAIL
// ---------------------------------------------------------------------------

export function AgentDetailPage({ agentId }: { agentId: string }) {
  const { go } = useRouter();
  const agent = getAgent(agentId);
  // Hooks must run unconditionally — derive defaults that work even when
  // the agent is missing, then bail out below.
  const slots = useMemo(() => slotAgents(), []);
  const [activeIndex, setActiveIndex] = useState<number>(agent?.figurine ?? 0);
  // Sync the carousel to the current agent's figurine on route changes.
  useEffect(() => {
    if (agent) setActiveIndex(agent.figurine);
  }, [agent?.id, agent?.figurine]);

  if (!agent) return <NotFound back="Back to agents" onBack={() => go({ screen: 'agents' })} />;

  const calls = callsForAgent(agent.id);
  const hotCount = calls.filter((c) => c.outcome === 'hot').length;
  const connectRate = calls.length ? Math.round((calls.filter((c) => c.outcome !== 'cold').length / calls.length) * 100) : 0;
  const currentAgentId = agent.id;

  function navigate(dir: 'next' | 'prev') {
    const next = dir === 'next' ? (activeIndex + 1) % 4 : (activeIndex + 3) % 4;
    setActiveIndex(next);
    const target = slots[next];
    if (target && target.id !== currentAgentId) {
      setTimeout(() => go({ screen: 'agent', agentId: target.id }), 320);
    }
  }

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm"><Icon name="phone" size={12} /> Test call</button>
            <button className="btn btn--secondary btn--sm">
              <Icon name={agent.status === 'paused' ? 'play' : 'pause'} size={12} /> {agent.status === 'paused' ? 'Resume' : 'Pause'}
            </button>
            <button className="btn btn--secondary btn--sm btn--icon"><Icon name="more-horizontal" size={14} /></button>
          </>
        }
      >
        <Icon name="bot" size={14} />
        <a onClick={() => go({ screen: 'agents' })} style={{ cursor: 'pointer', color: 'var(--fg-muted)' }}>Agents</a>
        <Icon name="chevron-right" size={12} />
        <span className="now">{agent.name}</span>
        <StatusBadge status={agent.status} />
      </TopBar>

      <div style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
        <ToonhubHero
          activeIndex={activeIndex}
          onNavigate={navigate}
          height="calc(100vh - 54px)"
          brandLabel={`AGENT · #${agent.figurine + 1}`}
          ghostText={(agent.name.split(' ')[0] ?? 'AGENT').toUpperCase()}
          titleText={agent.name}
          descText={`${agent.tone} · ${agent.phone === '—' ? 'No number' : agent.phone}. Tap the arrows to switch agents.`}
          ctaText="TEST CALL"
          onCta={() => { /* hookup placeholder */ }}
          topRight={(
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <KpiChip label="CALLS (7D)" value={agent.calls7d.toLocaleString()} delta={agent.lastEdit} />
              <KpiChip label="CONNECT" value={`${connectRate}%`} delta="this window" />
              <KpiChip label="HOT" value={String(hotCount)} delta="recent" />
            </div>
          )}
        />

        {/* Below: prompt + recent calls */}
        <div style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
          <div className="dash-pad r-grid r-grid-split-1-1" style={{ padding: 28 }}>
            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>System prompt</h3>
                <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>Last edited {agent.lastEdit} · v8</div>
              </div>
              <pre style={{ padding: 18, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.6, color: 'var(--fg-soft)', margin: 0, whiteSpace: 'pre-wrap' }}>
                {agent.systemPrompt}
              </pre>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>Recent calls</h3>
                <button className="btn btn--ghost btn--sm" onClick={() => go({ screen: 'calls' })}>
                  All <Icon name="arrow-right" size={11} />
                </button>
              </div>
              <div>
                {calls.length === 0 && (
                  <div style={{ padding: 24, color: 'var(--fg-muted)', fontSize: 13 }}>No calls yet for this agent.</div>
                )}
                {calls.map((c) => {
                  const lead = getLead(c.leadId);
                  return (
                    <div
                      key={c.id}
                      onClick={() => go({ screen: 'calls', callId: c.id })}
                      style={{ display: 'grid', gridTemplateColumns: '60px 1fr auto auto', gap: 12, padding: '11px 18px', borderBottom: '1px solid var(--border)', alignItems: 'center', cursor: 'pointer' }}
                    >
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{c.time}</div>
                      <div>
                        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{lead?.name ?? 'Unknown'}</div>
                        <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{lead?.company ?? ''}</div>
                      </div>
                      <OutcomeBadge outcome={c.outcome} />
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{c.duration}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Pick one agent per figurine slot (strongest by calls7d) — used to fill the
// 4-position carousel on the agent detail / dashboard.
function slotAgents(): Array<Agent | undefined> {
  const slots: Array<Agent | undefined> = [undefined, undefined, undefined, undefined];
  for (const a of AGENTS) {
    const cur = slots[a.figurine];
    if (!cur || a.calls7d > cur.calls7d) slots[a.figurine] = a;
  }
  return slots;
}

function KpiLite({ label, value, tone }: { label: string; value: string; tone?: 'green' | 'hot' }) {
  const tones: Record<string, string> = { green: 'var(--status-qualified)', hot: 'var(--status-hot)' };
  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="eyebrow" style={{ fontSize: 10, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: tone ? tones[tone] : 'var(--fg)' }}>{value}</div>
    </div>
  );
}

function OutcomeBadge({ outcome }: { outcome: Outcome }) {
  const map: Record<Outcome, string> = {
    hot: 'badge--red', warm: 'badge--warm', qualified: 'badge--green', cold: 'badge--ghost', dnc: 'badge--ghost',
  };
  return <span className={`badge ${map[outcome]}`}>{outcome}</span>;
}

// ---------------------------------------------------------------------------
// CALLS (split list + transcript) — also handles ?callId
// ---------------------------------------------------------------------------

export function CallsPage({ callId }: { callId?: string }) {
  const { go } = useRouter();
  const [filter, setFilter] = useState<'all' | Outcome>('all');
  const [selectedId, setSelectedId] = useState<string>(callId ?? CALLS[0]?.id ?? '');
  const [mobileView, setMobileView] = useState<'list' | 'detail'>(callId ? 'detail' : 'list');
  if (callId && callId !== selectedId) setSelectedId(callId);

  const filtered = filter === 'all' ? CALLS : CALLS.filter((c) => c.outcome === filter);
  const selected = getCall(selectedId) ?? CALLS[0];
  const lead = selected ? getLead(selected.leadId) : undefined;
  const agent = selected ? getAgent(selected.agentId) : undefined;

  return (
    <>
      <TopBar><Icon name="phone" size={14} /> <span className="now">Calls</span></TopBar>
    <div className="r-split-pane" data-state={mobileView}>
      <div className="r-split-list" style={{ borderRight: '1px solid var(--border)', background: 'var(--bg-muted)' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Calls</h3>
          <div style={{ display: 'flex', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
            <FilterPill label="All" count={CALLS.length} active={filter === 'all'} onClick={() => setFilter('all')} />
            <FilterPill label="Hot" count={CALLS.filter((c) => c.outcome === 'hot').length} tone="var(--status-hot)" active={filter === 'hot'} onClick={() => setFilter('hot')} />
            <FilterPill label="Qualified" count={CALLS.filter((c) => c.outcome === 'qualified').length} active={filter === 'qualified'} onClick={() => setFilter('qualified')} />
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {filtered.map((c) => {
            const l = getLead(c.leadId);
            return (
              <CallListItem
                key={c.id}
                time={c.time}
                name={l?.name ?? 'Unknown'}
                co={l?.company ?? ''}
                preview={c.preview}
                outcome={c.outcome}
                selected={c.id === selectedId}
                onClick={() => { setSelectedId(c.id); setMobileView('detail'); go({ screen: 'calls', callId: c.id }); }}
              />
            );
          })}
        </div>
      </div>

      <div className="r-split-detail">
        {selected && lead ? (
          <>
            <div className="r-detail-header" style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div className="r-detail-title" style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                <button
                  className="btn btn--icon btn--sm btn--ghost r-split-back"
                  onClick={() => setMobileView('list')}
                  aria-label="Back to list"
                  type="button"
                >
                  <Icon name="arrow-left" size={14} />
                </button>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                    <h2
                      style={{ fontSize: 17, fontWeight: 600, margin: 0, cursor: 'pointer' }}
                      onClick={() => go({ screen: 'lead', leadId: lead.id })}
                    >
                      {lead.name}
                    </h2>
                    <OutcomeBadge outcome={selected.outcome} />
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>
                    {lead.company} · {lead.title} · {selected.time} · {selected.duration} · by{' '}
                    <a onClick={() => agent && go({ screen: 'agent', agentId: agent.id })} style={{ cursor: 'pointer', color: 'var(--fg-muted)' }}>
                      {agent?.name}
                    </a>
                  </div>
                </div>
              </div>
              <div className="r-detail-actions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className="btn btn--secondary btn--sm" onClick={() => go({ screen: 'lead', leadId: lead.id })}>
                  <Icon name="user-check" size={12} /> Open lead
                </button>
                <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book demo</button>
                <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={14} /></button>
              </div>
            </div>

            <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', gap: 14 }}>
              <button className="btn btn--icon btn--sm btn--secondary"><Icon name="play" size={12} /></button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>0:00</span>
              <div style={{ flex: 1 }}>
                <Waveform width={400} height={28} bars={50} active={0.4} color="var(--teal)" />
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{selected.duration}</span>
              <button className="btn btn--ghost btn--sm" style={{ fontFamily: 'var(--font-mono)' }}>1x</button>
            </div>

            <div style={{ flex: 1, overflow: 'auto', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {selected.transcript.map((t, i) => (
                <TranscriptLine key={i} {...t} />
              ))}
            </div>
          </>
        ) : (
          <div style={{ display: 'grid', placeItems: 'center', flex: 1, color: 'var(--fg-muted)' }}>
            Pick a call from the list.
          </div>
        )}
      </div>
    </div>
    </>
  );
}

function FilterPill({ label, count, tone, active, onClick }: { label: string; count: number; tone?: string; active?: boolean; onClick: () => void }) {
  return (
    <button
      className="btn btn--ghost btn--sm"
      onClick={onClick}
      style={active ? { background: 'var(--bg-surface-2)', color: 'var(--fg)' } : {}}
    >
      {label}{' '}
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: tone ?? 'var(--fg-muted)', marginLeft: 4 }}>{count}</span>
    </button>
  );
}

function CallListItem({ time, name, co, preview, outcome, selected, onClick }: {
  time: string; name: string; co: string; preview: string; outcome: Outcome; selected?: boolean; onClick: () => void;
}) {
  const dots: Record<Outcome, string> = {
    hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)', dnc: 'var(--fg-faint)',
  };
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', gap: 12, padding: '12px 18px',
        borderBottom: '1px solid var(--border)',
        borderLeft: `3px solid ${selected ? 'var(--teal)' : 'transparent'}`,
        background: selected ? 'var(--bg-surface)' : 'transparent',
        cursor: 'pointer',
      }}
    >
      <div style={{ width: 7, height: 7, borderRadius: 999, background: dots[outcome], marginTop: 6, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 13, fontWeight: selected ? 600 : 500, color: 'var(--fg)' }}>{name}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)' }}>{time}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{co}</div>
        <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{preview}</div>
      </div>
    </div>
  );
}

function TranscriptLine({ time, speaker, line, highlight }: { time: string; speaker: string; line: string; highlight?: boolean }) {
  const isAgent = speaker === 'Pipe';
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div style={{ width: 38, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)', textAlign: 'right', paddingTop: 2 }}>{time}</div>
      <div style={{
        width: 60, fontSize: 11, fontFamily: 'var(--font-mono)',
        color: isAgent ? 'var(--teal)' : 'var(--brass)',
        textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, paddingTop: 2,
      }}>{speaker}</div>
      <div style={{ flex: 1, fontSize: 13.5, color: 'var(--fg)', lineHeight: 1.6, background: highlight ? 'var(--status-hot-soft)' : 'transparent', borderRadius: 4, padding: highlight ? '4px 8px' : 0, margin: highlight ? '-4px -8px' : 0 }}>
        {line}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// INBOX (split list + detail)
// ---------------------------------------------------------------------------

export function InboxPage({ inboxId }: { inboxId?: string }) {
  const { go } = useRouter();
  const [selectedId, setSelectedId] = useState<string>(inboxId ?? INBOX[0]?.id ?? '');
  const [mobileView, setMobileView] = useState<'list' | 'detail'>(inboxId ? 'detail' : 'list');
  if (inboxId && inboxId !== selectedId) setSelectedId(inboxId);

  const selected = getInboxItem(selectedId) ?? INBOX[0];
  const lead = selected ? getLead(selected.leadId) : undefined;
  const call = selected?.callId ? getCall(selected.callId) : undefined;

  return (
    <>
      <TopBar><Icon name="inbox" size={14} /> <span className="now">Inbox</span></TopBar>
    <div className="r-split-pane r-split-pane--narrow" data-state={mobileView}>
      <div className="r-split-list" style={{ borderRight: '1px solid var(--border)', background: 'var(--bg-muted)' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Inbox{' '}
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginLeft: 8 }}>
                {INBOX.length}
              </span>
            </h3>
            <button className="btn btn--icon btn--sm btn--ghost"><Icon name="check-check" size={13} /></button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {INBOX.map((i) => {
            const l = getLead(i.leadId);
            return (
              <InboxRowView
                key={i.id}
                name={l?.name ?? 'Unknown'}
                co={l?.company ?? ''}
                type={i.type}
                when={i.when}
                preview={i.preview}
                kind={i.kind}
                unread={i.unread}
                selected={i.id === selectedId}
                onClick={() => { setSelectedId(i.id); setMobileView('detail'); go({ screen: 'inbox', inboxId: i.id }); }}
              />
            );
          })}
        </div>
      </div>

      <div className="r-split-detail">
        {selected && lead ? (
          <>
            <div className="r-detail-header" style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div className="r-detail-title" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, minWidth: 0, flex: 1 }}>
                <button
                  className="btn btn--icon btn--sm btn--ghost r-split-back"
                  onClick={() => setMobileView('list')}
                  aria-label="Back to list"
                  type="button"
                  style={{ marginTop: 2 }}
                >
                  <Icon name="arrow-left" size={14} />
                </button>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                    <h2
                      style={{ fontSize: 17, fontWeight: 600, margin: 0, cursor: 'pointer' }}
                      onClick={() => go({ screen: 'lead', leadId: lead.id })}
                    >
                      {lead.name}
                    </h2>
                    <OutcomeBadge outcome={selected.kind} />
                    <span className="badge badge--ghost">{selected.type}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>
                    {lead.company} · {lead.title} · {lead.phone}
                  </div>
                </div>
              </div>
              <div className="r-detail-actions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <button className="btn btn--icon btn--sm btn--ghost"><Icon name="archive" size={13} /></button>
                <button className="btn btn--icon btn--sm btn--ghost"><Icon name="bookmark" size={13} /></button>
                <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book demo</button>
                <button className="btn btn--primary btn--sm"><Icon name="phone-call" size={12} /> Call back</button>
              </div>
            </div>

            <div style={{ flex: 1, overflow: 'auto', padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
              {selected.kind === 'hot' && (
                <div style={{ padding: 16, background: 'var(--status-hot-soft)', border: '1px solid rgba(255,92,92,0.25)', borderRadius: 10, display: 'flex', gap: 12 }}>
                  <Icon name="flame" size={16} style={{ color: 'var(--status-hot)', marginTop: 2, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500, marginBottom: 2 }}>Why this is hot</div>
                    <div style={{ fontSize: 12.5, color: 'var(--fg-soft)', lineHeight: 1.55 }}>{selected.reason ?? selected.preview}</div>
                  </div>
                </div>
              )}

              <div>
                <div className="eyebrow" style={{ marginBottom: 10 }}>// extracted from the call</div>
                <div className="r-grid r-grid-split-1-1" style={{ gap: 8 }}>
                  <DetailRow label="Company" value={lead.company} />
                  {lead.locations && <DetailRow label="Locations" value={lead.locations} />}
                  <DetailRow label="Title" value={lead.title} />
                  {lead.spend && <DetailRow label="Current spend" value={lead.spend} />}
                  {lead.pain && <DetailRow label="Pain" value={lead.pain} />}
                  {lead.nextStep && <DetailRow label="Next step" value={lead.nextStep} tone="green" />}
                </div>
              </div>

              {call && (
                <div>
                  <div className="eyebrow" style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between' }}>
                    <span>// transcript snippet</span>
                    <a
                      onClick={() => go({ screen: 'calls', callId: call.id })}
                      style={{ color: 'var(--fg-muted)', cursor: 'pointer' }}
                    >
                      Open full transcript →
                    </a>
                  </div>
                  <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 8, border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {call.transcript.slice(0, 4).map((t, i) => (
                      <SnippetLine key={i} speaker={t.speaker} line={t.line} highlight={t.highlight} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={{ display: 'grid', placeItems: 'center', flex: 1, color: 'var(--fg-muted)' }}>
            No item selected.
          </div>
        )}
      </div>
    </div>
    </>
  );
}

function InboxRowView({ name, co, type, when, preview, kind, unread, selected, onClick }: {
  name: string; co: string; type: string; when: string; preview: string; kind: Outcome; unread: boolean; selected?: boolean; onClick: () => void;
}) {
  const dots: Record<Outcome, string> = {
    hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)', dnc: 'var(--fg-faint)',
  };
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', gap: 12, padding: '14px 18px',
        borderBottom: '1px solid var(--border)',
        borderLeft: `3px solid ${selected ? 'var(--teal)' : 'transparent'}`,
        background: selected ? 'var(--bg-surface)' : 'transparent',
        cursor: 'pointer',
      }}
    >
      <div style={{ width: 8, height: 8, borderRadius: 999, background: unread ? dots[kind] : 'transparent', border: `1.5px solid ${dots[kind]}`, marginTop: 5, flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 13, fontWeight: unread ? 600 : 500, color: 'var(--fg)' }}>{name}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)' }}>{when}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1, display: 'flex', justifyContent: 'space-between' }}>
          <span>{co}</span>
          <span style={{ color: dots[kind] }}>{type}</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{preview}</div>
      </div>
    </div>
  );
}

function DetailRow({ label, value, tone }: { label: string; value: string; tone?: 'green' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--bg-muted)', borderRadius: 6 }}>
      <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</span>
      <span style={{ fontSize: 12.5, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function SnippetLine({ speaker, line, highlight }: { speaker: string; line: string; highlight?: boolean }) {
  const isAgent = speaker === 'Pipe';
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div style={{
        width: 56, fontSize: 10.5, fontFamily: 'var(--font-mono)',
        color: isAgent ? 'var(--teal)' : 'var(--brass)',
        textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, paddingTop: 2,
      }}>{speaker}</div>
      <div style={{ flex: 1, fontSize: 12.5, color: 'var(--fg)', lineHeight: 1.5, background: highlight ? 'var(--status-hot-soft)' : 'transparent', borderRadius: 4, padding: highlight ? '3px 7px' : 0, margin: highlight ? '-3px -7px' : 0 }}>
        {line}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// LEADS — spreadsheet
// ---------------------------------------------------------------------------

export function LeadsPage() {
  const { go } = useRouter();
  const [q, setQ] = useState('');
  const filtered = LEADS.filter((l) =>
    [l.name, l.company, l.title, l.phone].some((s) => s.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm"><Icon name="upload" size={12} /> Import CSV</button>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export</button>
            <button className="btn btn--primary btn--sm"><Icon name="phone-outgoing" size={12} /> Queue call</button>
          </>
        }
      >
        <Icon name="users" size={14} />
        <span className="now">Leads</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginLeft: 6 }}>
          · {LEADS.length}
        </span>
      </TopBar>

      <div className="dash-pad" style={{ padding: '20px 28px' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 340 }}>
            <Icon name="search" size={13} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--fg-muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 30, height: 34 }}
              placeholder="Search name, company, number…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Status</button>
          <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> Agent</button>
        </div>

        <div className="card r-table-scroll" style={{ padding: 0 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 0.9fr 1fr 90px 70px 90px 110px 30px',
            gap: 10, padding: '10px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-muted)',
            fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)',
            textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 600, alignItems: 'center',
          }}>
            <span>Lead</span><span>Company</span><span>Title</span><span>Number</span>
            <span>Status</span><span>Score</span><span>Last touch</span><span>Agent</span><span />
          </div>
          {filtered.map((l) => {
            const a = getAgent(l.agentId);
            return (
              <div
                key={l.id}
                onClick={() => go({ screen: 'lead', leadId: l.id })}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.6fr 1fr 0.9fr 1fr 90px 70px 90px 110px 30px',
                  gap: 10, padding: '11px 16px', alignItems: 'center',
                  borderBottom: '1px solid var(--border)', cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar initials={l.initials} size={26} color="var(--brass)" />
                  <span style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{l.name}</span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--fg)' }}>{l.company}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{l.title}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-soft)' }}>{l.phone}</div>
                <OutcomeBadge outcome={l.status} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 600,
                  color: l.score >= 80 ? 'var(--status-qualified)' : l.score >= 50 ? 'var(--status-warm)' : 'var(--fg-muted)',
                }}>{l.score || '—'}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{l.lastTouch}</div>
                <div style={{ fontSize: 11.5, color: 'var(--fg-soft)' }}>{a?.name ?? '—'}</div>
                <Icon name="chevron-right" size={13} style={{ color: 'var(--fg-faint)' }} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// LEAD DETAIL (profile + timeline)
// ---------------------------------------------------------------------------

export function LeadDetailPage({ leadId }: { leadId: string }) {
  const { go } = useRouter();
  const lead = getLead(leadId);
  if (!lead) return <NotFound back="Back to leads" onBack={() => go({ screen: 'leads' })} />;
  const calls = callsForLead(lead.id);
  const agent = getAgent(lead.agentId);

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm"><Icon name="mail" size={12} /> Email</button>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book</button>
            <button className="btn btn--primary btn--sm"><Icon name="phone-call" size={12} /> Call</button>
          </>
        }
      >
        <Icon name="users" size={14} />
        <a onClick={() => go({ screen: 'leads' })} style={{ cursor: 'pointer', color: 'var(--fg-muted)' }}>Leads</a>
        <Icon name="chevron-right" size={12} />
        <span className="now">{lead.name}</span>
      </TopBar>

      <div className="dash-pad" style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1080 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Avatar initials={lead.initials} size={48} color="var(--brass)" />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h2 style={{ fontSize: 20, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>{lead.name}</h2>
              <OutcomeBadge outcome={lead.status} />
            </div>
            <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }}>
              {lead.title} at {lead.company} · <span style={{ fontFamily: 'var(--font-mono)' }}>{lead.phone}</span>
            </div>
          </div>
        </div>

        <div className="r-grid r-grid-kpi-4">
          <KpiLite label="Score" value={String(lead.score || '—')} tone={lead.score >= 80 ? 'green' : undefined} />
          <KpiLite label="Calls" value={String(calls.length)} />
          <KpiLite label="Last touch" value={lead.lastTouch.replace('Today ', '')} />
          <KpiLite label="Agent" value={agent?.name.split(' ')[0] ?? '—'} />
        </div>

        <div className="r-grid r-grid-split-rail">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="eyebrow">// call history</div>
            {calls.length === 0 && (
              <div className="card" style={{ padding: 22, color: 'var(--fg-muted)', fontSize: 13, textAlign: 'center' }}>
                No calls recorded for this lead.
              </div>
            )}
            {calls.map((c) => (
              <div
                key={c.id}
                className="card"
                onClick={() => go({ screen: 'calls', callId: c.id })}
                style={{ padding: 16, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 8 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <OutcomeBadge outcome={c.outcome} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>
                    {c.time} · {c.duration} · score {c.score}
                  </span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--fg-muted)' }}>
                    {getAgent(c.agentId)?.name ?? ''}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-soft)', lineHeight: 1.5 }}>{c.preview}</div>
                {c.summary && (
                  <div style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.5, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
                    {c.summary}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>// extracted</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {lead.locations && <KVRow label="Locations" value={lead.locations} />}
                {lead.spend && <KVRow label="Spend" value={lead.spend} />}
                {lead.pain && <KVRow label="Pain" value={lead.pain} />}
                {lead.nextStep && <KVRow label="Next step" value={lead.nextStep} tone="green" />}
                <KVRow label="Source" value={lead.source ?? 'Manual'} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function KVRow({ label, value, tone }: { label: string; value: string; tone?: 'green' }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 6 }}>
      <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{label}</span>
      <span style={{ fontSize: 12, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ANALYTICS (KPI dashboard)
// ---------------------------------------------------------------------------

export function AnalyticsPage() {
  const totalCalls = AGENTS.reduce((s, a) => s + a.calls7d, 0);
  const totalHot = AGENTS.reduce((s, a) => s + a.hot7d, 0);

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last 30 days</button>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export</button>
          </>
        }
      >
        <Icon name="bar-chart-3" size={14} /> <span className="now">Analytics</span>
      </TopBar>

      <div className="dash-pad" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 28, background: 'var(--bg)', minHeight: '100%' }}>
        {/* Glow KPI strip — each metric gets a hand-picked gradient. */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          <GlowKpi
            label="Calls dialed"
            value={(totalCalls * 12).toLocaleString()}
            delta="+12% vs prev"
            deltaTone="positive"
            gradient={GLOW.cool}
            icon={<Phone size={14} strokeWidth={2.5} />}
            delay={0.05}
          />
          <GlowKpi
            label="Connect rate"
            value="34.2%"
            delta="+4.1pp"
            deltaTone="positive"
            gradient={GLOW.growth}
            icon={<TrendingUp size={14} strokeWidth={2.5} />}
            delay={0.1}
          />
          <GlowKpi
            label="Hot leads"
            value={(totalHot * 25).toLocaleString()}
            delta="+23%"
            deltaTone="positive"
            gradient={GLOW.hot}
            icon={<Flame size={14} strokeWidth={2.5} />}
            delay={0.15}
          />
          <GlowKpi
            label="Demos booked"
            value="142"
            delta="+18%"
            deltaTone="positive"
            gradient={GLOW.iris}
            icon={<Calendar size={14} strokeWidth={2.5} />}
            delay={0.2}
          />
          <GlowKpi
            label="Cost / hot"
            value="$3.41"
            delta="−$0.84"
            deltaTone="positive"
            gradient={GLOW.brass}
            icon={<DollarSign size={14} strokeWidth={2.5} />}
            delay={0.25}
          />
        </div>

        <div className="card" style={{ padding: 0 }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Agent performance</h3>
            <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>Last 30 days</p>
          </div>
          {AGENTS.map((a) => (
            <div key={a.id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 80px 80px 70px 80px', gap: 14, padding: '12px 18px', borderBottom: '1px solid var(--border)', alignItems: 'center', opacity: a.status === 'live' ? 1 : 0.6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center' }}>
                  <Icon name="bot" size={14} style={{ color: 'var(--fg-muted)' }} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{a.name}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{a.calls7d.toLocaleString()}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{a.hotRate}</div>
                <MiniBars width={70} height={12} count={10} color={a.color} seed={a.seed} />
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--status-hot)', fontWeight: 600 }}>{a.hot7d}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-muted)' }}>$3.20</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
// SETTINGS (profile)
// ---------------------------------------------------------------------------

export function SettingsPage() {
  const { user, signOut } = useRouter();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  return (
    <>
      <TopBar><Icon name="settings" size={14} /> <span className="now">Settings</span></TopBar>

      <div className="dash-pad" style={{ padding: 28 }}>
        <div style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Profile</h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>
              This is how the rest of your team will see you.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <SettingsCard title="Photo" desc="Square images work best. Max 4MB.">
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--bg-surface-2)', border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontSize: 22, color: 'var(--fg-soft)', fontWeight: 600 }}>
                  {initialsOf(name)}
                </div>
                <button className="btn btn--secondary btn--sm">Upload</button>
                <button className="btn btn--ghost btn--sm">Remove</button>
              </div>
            </SettingsCard>

            <SettingsCard title="Name" desc="Used on shared links and emails.">
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </SettingsCard>

            <SettingsCard title="Email" desc="We'll send call summaries here.">
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </SettingsCard>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 4 }}>
              <button className="btn btn--ghost" onClick={signOut}>Sign out</button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn--ghost">Cancel</button>
                <button className="btn btn--primary">Save changes</button>
              </div>
            </div>
          </div>
        </div>

        {/* Plan tiers — glow cards with current plan highlighted */}
        <div style={{ marginTop: 56, paddingTop: 40, borderTop: '1px solid var(--border)' }}>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--fg-muted)', textTransform: 'uppercase', marginBottom: 8 }}>// power-ups</div>
            <h2 style={{ fontFamily: "'Anton', sans-serif", fontSize: 36, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>
              Plans & power
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '8px 0 0', maxWidth: 540 }}>
              You're on Studio. Upgrade for more minutes, more agents, and the floor manager dashboard.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            <PlanGlowCard
              tier="Solo"
              price="$49"
              cadence="/mo"
              gradient={GLOW.cool}
              features={['1 agent', '500 mins/mo', 'CSV upload', 'Email support']}
              ctaText="Downgrade"
              delay={0.1}
            />
            <PlanGlowCard
              tier="Studio"
              price="$299"
              cadence="/mo"
              gradient={GLOW.iris}
              features={['10 agents', '5,000 mins/mo', 'CRM integrations', 'Live patch', 'Priority support']}
              ctaText="Manage plan"
              current
              delay={0.2}
            />
            <PlanGlowCard
              tier="Floor"
              price="Custom"
              cadence=""
              gradient={GLOW.brass}
              features={['Unlimited agents', 'Volume minutes', 'SSO + audit log', 'Dedicated AM', 'On-prem option']}
              ctaText="Contact sales"
              delay={0.3}
            />
          </div>
        </div>
      </div>
    </>
  );
}

interface PlanGlowCardProps {
  tier: string;
  price: string;
  cadence: string;
  gradient: string;
  features: string[];
  ctaText: string;
  current?: boolean;
  delay?: number;
}

function PlanGlowCard({ tier, price, cadence, gradient, features, ctaText, current, delay }: PlanGlowCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
    >
      <GlowSurface
        gradient={gradient}
        glowOpacity={current ? 0.7 : 0.45}
        glowBlur={current ? 50 : 36}
        borderRadius={28}
        borderWidth={current ? 8 : 6}
      >
        <div style={{
          width: '100%', padding: 24,
          display: 'flex', flexDirection: 'column', gap: 18,
          minHeight: 340,
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 28, margin: 0, color: 'var(--fg)', letterSpacing: '0.02em' }}>{tier.toUpperCase()}</h3>
            {current && (
              <span style={{
                fontSize: 9.5, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 700,
                padding: '4px 10px', borderRadius: 999,
                background: 'var(--bg-surface-2)', color: 'var(--fg)', border: '1px solid var(--border-strong)',
              }}>Current</span>
            )}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span style={{ fontFamily: "'Anton', sans-serif", fontSize: 40, color: 'var(--fg)', lineHeight: 1 }}>{price}</span>
              {cadence && <span style={{ color: 'var(--fg-muted)', fontSize: 14 }}>{cadence}</span>}
            </div>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
            {features.map((f) => (
              <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--fg-soft)', fontSize: 13.5 }}>
                <Icon name="check" size={14} style={{ color: 'var(--status-qualified)' }} />
                {f}
              </li>
            ))}
          </ul>
          <button
            style={{
              width: '100%', padding: '11px 16px',
              borderRadius: 12,
              border: '1px solid var(--border-strong)',
              background: current ? 'var(--bg-surface-2)' : 'transparent',
              color: 'var(--fg)', fontSize: 13.5, fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              cursor: 'pointer',
            }}
          >
            {ctaText}
          </button>
        </div>
      </GlowSurface>
    </motion.div>
  );
}

function SettingsCard({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div>
        <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>{title}</h3>
        <p style={{ fontSize: 12.5, color: 'var(--fg-muted)', margin: '2px 0 0' }}>{desc}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// BUILDER (chat-driven) — wired so messages append
// ---------------------------------------------------------------------------

interface ChatTurn {
  who: 'pipe' | 'you';
  text: string;
}

const SCRIPT: { ask: string; chips?: string[] }[] = [
  { ask: "Hi 👋 I'm Pipe. What should we name your new agent?" },
  { ask: 'What language should it speak?', chips: ['English', 'Spanish', 'French', 'Bilingual EN/ES'] },
  { ask: 'What should the agent do?', chips: ['Qualify leads', 'Book demos', 'Run NPS surveys', 'Renewals'] },
  { ask: 'Who is the typical caller?', chips: ['Cold leads', 'Existing customers', 'Warm inbound', 'Trial users'] },
  { ask: 'What tone should it use?', chips: ['Professional', 'Friendly', 'Direct', 'Consultative'] },
];

export function BuilderPage() {
  const { go } = useRouter();
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<ChatTurn[]>([{ who: 'pipe', text: SCRIPT[0].ask }]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [deployed, setDeployed] = useState(false);
  const [figurine, setFigurine] = useState(0);

  const step = answers.length;
  const current = SCRIPT[step];
  const done = step >= SCRIPT.length;

  const navigate = useNavLock((dir) =>
    setFigurine((p) => (dir === 'next' ? (p + 1) % 4 : (p + 3) % 4))
  );

  function answer(text: string) {
    const t = text.trim();
    if (!t || deployed) return;
    const newAnswers = [...answers, t];
    const next: ChatTurn[] = [...turns, { who: 'you', text: t }];
    if (newAnswers.length < SCRIPT.length) {
      next.push({ who: 'pipe', text: SCRIPT[newAnswers.length].ask });
    } else {
      next.push({ who: 'pipe', text: `Agent “${newAnswers[0]}” created — deploying now.` });
    }
    setTurns(next);
    setAnswers(newAnswers);
    setDraft('');
  }

  function deploy() {
    setDeployed(true);
    setTimeout(() => go({ screen: 'agents' }), 800);
  }

  const agentName = answers[0] ?? '';
  const tone = answers[4] ?? '';

  return (
    <>
      <TopBar
        right={
          <>
            <button className="btn btn--secondary btn--sm" onClick={() => go({ screen: 'agents' })}>Cancel</button>
            <button className="btn btn--primary btn--sm" disabled={!done || deployed} onClick={deploy}>
              {deployed ? 'Deploying…' : 'Deploy agent'}
            </button>
          </>
        }
      >
        <Icon name="bot" size={14} />
        <a onClick={() => go({ screen: 'agents' })} style={{ cursor: 'pointer', color: 'var(--fg-muted)' }}>Agents</a>
        <Icon name="chevron-right" size={12} />
        <span className="now">New agent</span>
      </TopBar>

      <div className="builder-shell" style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)', overflow: 'hidden' }}>
        {/* Hero — figurine picker */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <ToonhubHero
            activeIndex={figurine}
            onNavigate={navigate}
            height="calc(100vh - 54px)"
            brandLabel="DESIGN YOUR AGENT"
            ghostText="CHOOSE"
            titleText={agentName ? agentName.toUpperCase() : 'PICK A FIGURINE'}
            descText={
              answers.length === 0
                ? 'Tap the arrows to cycle through figurines. Whichever one is up front when you finish the chat becomes your agent.'
                : `${tone || 'Tone TBD'} · Step ${Math.min(step + 1, SCRIPT.length)} of ${SCRIPT.length}`
            }
            ctaText={done ? 'DEPLOY' : 'KEEP GOING'}
            onCta={done ? deploy : undefined}
          />
        </div>

        {/* Chat */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderLeft: '1px solid var(--border)', background: 'var(--bg)' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <h3 style={{ fontFamily: "'Anton', sans-serif", fontSize: 22, letterSpacing: '0.02em', margin: 0, textTransform: 'uppercase' }}>Build with Pipe</h3>
            <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>
              {Math.min(step, SCRIPT.length)} / {SCRIPT.length}
            </span>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {turns.map((t, i) =>
              t.who === 'pipe' ? <PipeMsg key={i} text={t.text} /> : <YouMsg key={i} text={t.text} />
            )}
            {!done && current?.chips && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' }}>
                {current.chips.map((c) => (
                  <button key={c} onClick={() => answer(c)} style={chipChoiceStyle}>{c}</button>
                ))}
              </div>
            )}
            {done && (
              <div className="card" style={{ padding: 14, background: 'var(--teal-soft)', borderColor: 'rgba(31,213,249,0.25)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <Icon name="check-circle-2" size={15} style={{ color: 'var(--teal)' }} />
                  Ready to deploy <strong style={{ color: 'var(--fg)' }}>{agentName}</strong>.
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginTop: 6 }}>
                  Figurine #{figurine + 1} selected. Tap <strong style={{ color: 'var(--fg)' }}>Deploy</strong> in the top bar or the hero CTA.
                </div>
              </div>
            )}
          </div>

          {/* Config strip */}
          <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 14, background: 'var(--bg-muted)' }}>
            {SCRIPT.map((_, i) => (
              <MiniCheckRow key={i} label={LABELS[i]} value={answers[i]} status={i < step ? 'done' : i === step ? 'active' : 'pending'} />
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: 16, borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                style={{ height: 44, paddingRight: 50 }}
                placeholder={done ? 'All set — deploy when ready.' : 'Type your answer…'}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') answer(draft); }}
                disabled={done || deployed}
              />
              <button
                className="btn btn--teal btn--icon btn--sm"
                style={{ position: 'absolute', right: 6, top: 8 }}
                onClick={() => answer(draft)}
                disabled={done || deployed || !draft.trim()}
              >
                <Icon name="arrow-up" size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MiniCheckRow({ label, value, status }: { label: string; value?: string; status: 'done' | 'active' | 'pending' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
      {status === 'done' && (
        <span style={{ width: 14, height: 14, borderRadius: 999, background: 'var(--teal)', display: 'grid', placeItems: 'center' }}>
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none">
            <path d="M5 12 L10 17 L19 7" stroke="var(--bg)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
      {status === 'active' && (
        <span style={{ width: 14, height: 14, borderRadius: 999, background: 'var(--teal-soft)', border: '1px solid var(--teal)' }} />
      )}
      {status === 'pending' && (
        <span style={{ width: 14, height: 14, borderRadius: 999, border: '1px dashed var(--border-strong)' }} />
      )}
      <span style={{ color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.14em' }}>
        {label}
      </span>
      {value && <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{value}</span>}
    </div>
  );
}

const LABELS = ['Name', 'Language', 'Task', 'Callers', 'Tone'];

const chipChoiceStyle: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontSize: 12.5,
  padding: '6px 12px',
  borderRadius: 999,
  background: 'transparent',
  color: 'var(--fg-soft)',
  border: '1px solid var(--border-strong)',
  cursor: 'pointer',
};

function PipeMsg({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ width: 26, height: 26, borderRadius: 7, background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.3)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <div style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--teal)' }} />
      </div>
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '12px 12px 12px 4px', padding: '10px 14px', fontSize: 13.5, color: 'var(--fg)', maxWidth: '78%', lineHeight: 1.5 }}>
        {text}
      </div>
    </div>
  );
}

function YouMsg({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.25)', borderRadius: '12px 12px 4px 12px', padding: '10px 14px', fontSize: 13.5, color: 'var(--fg)', maxWidth: '78%' }}>
        {text}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

function NotFound({ back, onBack }: { back: string; onBack: () => void }) {
  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 40 }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--fg-muted)', marginBottom: 16 }}>Couldn’t find that record.</p>
        <button className="btn btn--secondary" onClick={onBack}>{back}</button>
      </div>
    </div>
  );
}

function initialsOf(name: string): string {
  return name.split(/\s+/).filter(Boolean).map((p) => p[0]!.toUpperCase()).slice(0, 2).join('') || 'U';
}
function firstName(name: string) {
  return name.split(/\s+/)[0] ?? name;
}

