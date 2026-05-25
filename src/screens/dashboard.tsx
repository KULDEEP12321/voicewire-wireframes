import { Icon, Frame, VariantBlock, BrandLockup, Avatar, Sparkline, Waveform } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// DASHBOARD — main home / overview
// The user picked many patterns; I give one variant for each major pattern:
//  V1: Card-grid (overview KPIs + agent cards) — the standard pick
//  V2: Live operations split (live calls + queue + config)
//  V3: Command-palette driven (keyboard-first, minimal chrome)
//  V4: Canvas / node-graph dashboard
// ============================================================================

export function DashboardScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Main dashboard</h2>
          <p className="blurb">Different patterns for the home screen. Each variant uses the same app shell but reorganizes the body around a different mental model.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>4 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="KPI overview + agent grid (default)" desc="Hero metrics across the top, agent cards below, recent activity at the bottom. The conservative, production-ready pick. Looks like Vercel or Linear's home.">
          <Frame url="voicewire.ai" theme="dark" tall><DashboardOverview /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Live operations split" desc="Real-time focus. Active calls on the left, queue + leaderboard on the right. Use this if your users live in the dashboard during the sales day.">
          <Frame url="voicewire.ai/live" theme="dark" tall><DashboardLive /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Command-palette driven" desc="Minimal chrome, large search at the top doubles as a command bar. Power-user feel — keyboard-first.">
          <Frame url="voicewire.ai" theme="dark" tall><DashboardCommand /></Frame>
        </VariantBlock>
        <VariantBlock num="04" name="Canvas / node-graph" desc="The agent + its connections shown as a node graph. Each node is an integration, prompt block, or destination. For visual flow-builder fans.">
          <Frame url="voicewire.ai/canvas" theme="dark" tall><DashboardCanvas /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

// Re-use builder sidebar
const Sidebar = () => BuilderSidebar();

// ----------------------------------------------------------------------------
// V1 — KPI overview + agent grid
// ----------------------------------------------------------------------------
function DashboardOverview() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <Sidebar />
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="layout-dashboard" size={14} />
            <span className="now">Dashboard</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Icon name="search" size={14} style={{ position: 'absolute', left: 10, top: 11, color: 'var(--fg-muted)' }} />
              <input className="input" style={{ height: 32, paddingLeft: 32, paddingRight: 36, fontSize: 13, width: 240 }} placeholder="Search agents, calls, leads…" />
              <span className="kbd" style={{ position: 'absolute', right: 8, top: 8, fontSize: 10 }}>⌘K</span>
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="plus" size={12} /> New agent</button>
            <Avatar initials="AC" />
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Good morning, Alex.</h2>
              <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>4 agents on the line · 12 hot leads from yesterday</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn--secondary btn--sm">Last 7 days</button>
              <button className="btn btn--icon btn--sm btn--secondary"><Icon name="download" size={13} /></button>
            </div>
          </div>

          {/* KPI row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
            <KpiCard label="Calls dialed" value="2,847" delta="+12%" tone="green" series={1} />
            <KpiCard label="Connect rate" value="34%" delta="+4%" tone="green" series={2} />
            <KpiCard label="Hot leads" value="89" delta="+23%" tone="green" series={3} />
            <KpiCard label="Avg call length" value="2:47" delta="-12s" tone="red" series={4} />
          </div>

          {/* Two-column: agents + activity */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
            <div className="card" style={{ padding: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Your agents</h3>
                  <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>4 active · 1 paused</p>
                </div>
                <button className="btn btn--ghost btn--sm">View all <Icon name="arrow-right" size={11} /></button>
              </div>
              <div>
                <AgentRow name="Outbound Lead Qualifier" tone="Professional · English (US)" status="live" calls="847" hot="34" />
                <AgentRow name="SaaS Demo Booker" tone="Friendly · English (US)" status="live" calls="1.2k" hot="41" />
                <AgentRow name="Renewal Reminder" tone="Direct · Spanish (MX)" status="live" calls="324" hot="8" />
                <AgentRow name="NPS Survey Bot" tone="Casual · English (US)" status="paused" calls="0" hot="0" />
              </div>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Recent activity</h3>
                <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>Updated 2 minutes ago</p>
              </div>
              <div style={{ padding: '6px 0' }}>
                <ActivityRow tone="hot" who="Outbound Lead Qualifier" what="patched a hot lead — Marcus from Northwind" when="2 min ago" />
                <ActivityRow tone="qual" who="SaaS Demo Booker" what="booked a demo for Friday 2pm" when="14 min ago" />
                <ActivityRow tone="hot" who="Outbound Lead Qualifier" what="patched a hot lead — Priya at Lattice" when="38 min ago" />
                <ActivityRow tone="cold" who="Renewal Reminder" what="left voicemail · 14 leads remaining" when="1h ago" />
                <ActivityRow tone="qual" who="SaaS Demo Booker" what="qualified Erin from Linear" when="2h ago" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, delta, tone, series }: any) {
  const tones = { green: 'var(--status-qualified)', red: 'var(--status-hot)' };
  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="eyebrow" style={{ fontSize: 10, marginBottom: 10 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--fg)', fontFeatureSettings: '"tnum"' }}>{value}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: tones[tone], marginTop: 2 }}>{delta} vs last week</div>
        </div>
        <Sparkline width={70} height={28} seed={series} color={tones[tone]} />
      </div>
    </div>
  );
}

function AgentRow({ name, tone, status, calls, hot }: any) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1fr auto auto auto 24px',
      gap: 14, padding: '14px 18px', alignItems: 'center',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Icon name="bot" size={16} style={{ color: 'var(--fg-muted)' }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</div>
          <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 1, fontFamily: 'var(--font-mono)' }}>{tone}</div>
        </div>
      </div>
      <span className={`badge ${status === 'live' ? 'badge--green' : ''}`}>
        {status === 'live' && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
        {status}
      </span>
      <div style={{ textAlign: 'right', width: 60 }}>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontFamily: 'var(--font-mono)' }}>{calls}</div>
        <div style={{ fontSize: 10, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>calls</div>
      </div>
      <div style={{ textAlign: 'right', width: 60 }}>
        <div style={{ fontSize: 13, color: 'var(--status-hot)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{hot}</div>
        <div style={{ fontSize: 10, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>hot</div>
      </div>
      <Icon name="chevron-right" size={14} style={{ color: 'var(--fg-faint)' }} />
    </div>
  );
}

function ActivityRow({ tone, who, what, when }: any) {
  const tones = { hot: 'var(--status-hot)', qual: 'var(--status-qualified)', cold: 'var(--fg-muted)' };
  return (
    <div style={{ display: 'flex', gap: 12, padding: '10px 18px', alignItems: 'flex-start' }}>
      <div style={{ width: 6, height: 6, borderRadius: 999, background: tones[tone], marginTop: 7, flexShrink: 0 }}></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: 'var(--fg)', lineHeight: 1.5 }}>
          <strong style={{ fontWeight: 500 }}>{who}</strong> <span style={{ color: 'var(--fg-muted)' }}>{what}</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{when}</div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Live operations
// ----------------------------------------------------------------------------
function DashboardLive() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr 320px' }}>
      <Sidebar />
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="radio" size={14} />
            <span className="now">Live</span>
            <span className="badge badge--red" style={{ marginLeft: 10 }}>
              <span className="live-dot" style={{ width: 5, height: 5 }}></span> 7 in flight
            </span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="pause" size={12} /> Pause all</button>
            <button className="btn btn--danger btn--sm"><Icon name="square" size={12} /> Stop campaign</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            <MiniStat label="On the line" value="7" tone="red" live />
            <MiniStat label="In queue" value="412" tone="muted" />
            <MiniStat label="Connected today" value="64" tone="green" />
            <MiniStat label="Patched to you" value="3" tone="brass" />
          </div>

          <div className="card" style={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Active calls</h3>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn btn--ghost btn--sm">All</button>
                <button className="btn btn--ghost btn--sm" style={{ background: 'var(--bg-surface-2)', color: 'var(--fg)' }}>Lead Qualifier</button>
                <button className="btn btn--ghost btn--sm">Demo Booker</button>
              </div>
            </div>
            <div style={{ overflow: 'hidden' }}>
              <LiveCallRow name="Marcus Reilly" company="Northwind Auto" duration="0:47" status="hot" wave={0.7} />
              <LiveCallRow name="Priya Sharma" company="Lattice HR" duration="2:14" status="warm" wave={0.5} />
              <LiveCallRow name="Sam Patel" company="Garage Inc" duration="0:18" status="warm" wave={0.3} />
              <LiveCallRow name="Erin Kim" company="Linear" duration="1:32" status="qualified" wave={0.6} />
              <LiveCallRow name="Diego Vargas" company="Hex" duration="3:02" status="hot" wave={0.8} />
              <LiveCallRow name="Beth O'Connell" company="—" duration="0:09" status="warm" wave={0.2} />
              <LiveCallRow name="Aarav Singh" company="ZipRecruiter" duration="1:54" status="qualified" wave={0.4} />
            </div>
          </div>
        </div>
      </div>

      {/* right rail */}
      <div style={{ borderLeft: '1px solid var(--border)', background: 'var(--bg-muted)', padding: 22, display: 'flex', flexDirection: 'column', gap: 22, overflow: 'hidden' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// today's pace</div>
          <Sparkline width={260} height={70} color="var(--teal)" seed={5} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>
            <span>9am</span><span>now · 2:47pm</span><span>6pm</span>
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: 12 }}>// up next in queue</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <QueueRow name="Casey Holloway" company="Mod Op" />
            <QueueRow name="Tomás Iglesias" company="Cuesta Bay" />
            <QueueRow name="Renata Volkov" company="Hex Labs" />
            <QueueRow name="Jordan Park" company="Notion" />
            <QueueRow name="+ 408 more" company="" muted />
          </div>
        </div>

        <button className="btn btn--secondary" style={{ width: '100%', justifyContent: 'center' }}>
          <Icon name="plus" size={13} /> Add list to queue
        </button>
      </div>
    </div>
  );
}

function MiniStat({ label, value, tone, live }: any) {
  const tones = {
    red: 'var(--status-hot)', green: 'var(--status-qualified)', brass: 'var(--brass)', muted: 'var(--fg-muted)',
  };
  return (
    <div className="card" style={{ padding: 12 }}>
      <div className="eyebrow" style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        {live && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, color: tones[tone], fontFamily: 'var(--font-sans)' }}>{value}</div>
    </div>
  );
}

function LiveCallRow({ name, company, duration, status, wave }: any) {
  const tones = { hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)' };
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '20px 1fr auto auto auto', gap: 16,
      padding: '12px 18px', alignItems: 'center', borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ width: 8, height: 8, borderRadius: 999, background: tones[status] }}></div>
      <div>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{company}</div>
      </div>
      <Waveform width={120} height={26} bars={20} active={wave} color={tones[status]} />
      <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--fg-muted)', minWidth: 36, textAlign: 'right' }}>{duration}</div>
      <div style={{ display: 'flex', gap: 4 }}>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="headphones" size={12} /></button>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="phone-incoming" size={12} /></button>
      </div>
    </div>
  );
}

function QueueRow({ name, company, muted }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 6, background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
      <div style={{ width: 5, height: 5, borderRadius: 999, background: muted ? 'var(--fg-faint)' : 'var(--fg-muted)' }}></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: muted ? 'var(--fg-muted)' : 'var(--fg)', fontWeight: 500 }}>{name}</div>
        {company && <div style={{ fontSize: 10.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{company}</div>}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Command-palette driven
// ----------------------------------------------------------------------------
function DashboardCommand() {
  return (
    <div style={{ height: '100%', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <BrandLockup />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>acme-outbound</span>
          <Avatar initials="AC" />
        </div>
      </div>
      <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 32, position: 'relative' }}>
        <div style={{ width: 640, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 6 }}>// 2:47 pm — wednesday</div>
            <h1 style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.025em', margin: 0, lineHeight: 1.1 }}>
              <span style={{ color: 'var(--fg-muted)' }}>Hey Alex.</span><br />
              7 calls on the line. 3 hot leads waiting.
            </h1>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden', boxShadow: 'var(--shadow-2)' }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Icon name="command" size={16} style={{ color: 'var(--fg-muted)' }} />
              <input style={{ background: 'none', border: 0, outline: 0, color: 'var(--fg)', fontFamily: 'var(--font-sans)', fontSize: 15, flex: 1 }} placeholder="Type a command or search…" defaultValue="patch " />
              <span className="kbd">⌘K</span>
            </div>
            <div style={{ padding: '4px 0' }}>
              <CmdItem icon="phone-call" label="Patch the next hot lead to me" hint="patch" highlighted />
              <CmdItem icon="bot" label="Pause all agents" hint="pause" />
              <CmdItem icon="upload" label="Upload a new lead list" hint="upload" />
              <CmdItem icon="users" label="Show today's qualified leads" hint="leads" />
              <CmdItem icon="bar-chart-3" label="Compare last week vs this week" hint="compare" />
            </div>
            <div style={{ padding: '8px 18px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>
              <span><span className="kbd">↑↓</span> navigate · <span className="kbd">↵</span> select</span>
              <span>⌘K open · esc dismiss</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            <QuickCard icon="bot" title="Agents" value="4" />
            <QuickCard icon="phone" title="Calls today" value="847" />
            <QuickCard icon="flame" title="Hot leads" value="34" tone="hot" />
            <QuickCard icon="inbox" title="Inbox" value="12" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CmdItem({ icon, label, hint, highlighted }: any) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px',
      background: highlighted ? 'var(--bg-surface-2)' : 'transparent',
      cursor: 'pointer',
    }}>
      <Icon name={icon} size={15} style={{ color: 'var(--fg-muted)' }} />
      <span style={{ fontSize: 13.5, color: 'var(--fg)', flex: 1 }}>{label}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>{hint}</span>
    </div>
  );
}

function QuickCard({ icon, title, value, tone }: any) {
  return (
    <div className="card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <Icon name={icon} size={14} style={{ color: tone === 'hot' ? 'var(--status-hot)' : 'var(--fg-muted)' }} />
      <div className="eyebrow" style={{ fontSize: 10 }}>{title}</div>
      <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--fg)' }}>{value}</div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V4 — Canvas / node-graph
// ----------------------------------------------------------------------------
function DashboardCanvas() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <Sidebar />
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="git-branch" size={14} />
            <span className="now">Outbound Lead Qualifier</span>
            <span className="muted" style={{ fontSize: 12 }}>· flow</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--ghost btn--sm"><Icon name="undo-2" size={12} /></button>
            <button className="btn btn--ghost btn--sm"><Icon name="redo-2" size={12} /></button>
            <button className="btn btn--secondary btn--sm"><Icon name="play" size={12} /> Simulate</button>
            <button className="btn btn--primary btn--sm">Publish</button>
          </div>
        </div>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background:
          `radial-gradient(circle at 1px 1px, var(--border-strong) 1px, transparent 0) 0 0/24px 24px,
          var(--bg-muted)`,
        }}>
          {/* Floating tools */}
          <div style={{ position: 'absolute', left: 16, top: 16, padding: 6, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
            {['mouse-pointer', 'hand', 'square', 'circle', 'arrow-up-right', 'type'].map(i => (
              <button key={i} className="btn btn--icon btn--sm btn--ghost"><Icon name={i} size={14} /></button>
            ))}
          </div>

          {/* Nodes */}
          <Node x={120} y={80} type="trigger" title="On call connect" subtitle="Outbound" icon="phone-call" />
          <Node x={420} y={80} type="action" title="Greet & verify name" subtitle="Voice · GPT-4o" icon="message-circle" />
          <Node x={720} y={80} type="branch" title="Interested?" subtitle="Branch" icon="git-fork" />
          <Node x={520} y={280} type="action" title="Qualify budget" subtitle="3 questions" icon="clipboard-list" />
          <Node x={820} y={280} type="action" title="Polite exit" subtitle="Wrap call" icon="phone-off" />
          <Node x={680} y={460} type="end" title="Patch to Alex" subtitle="Hot lead" icon="user-check" tone="hot" />
          <Node x={380} y={460} type="end" title="Schedule callback" subtitle="Tomorrow 10am" icon="calendar" />

          {/* Edges (svg) */}
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--fg-muted)" />
              </marker>
            </defs>
            <path d="M 290 110 L 410 110" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
            <path d="M 590 110 L 710 110" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
            <path d="M 760 150 C 760 220, 600 220, 600 290" stroke="var(--status-qualified)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
            <path d="M 820 150 C 850 200, 860 230, 860 290" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
            <path d="M 600 350 C 600 410, 690 410, 690 460" stroke="var(--status-hot)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
            <path d="M 540 350 C 540 410, 460 410, 440 460" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Node({ x, y, type, title, subtitle, icon, tone }: any) {
  const colors = {
    trigger: { bg: 'var(--bg-surface)', accent: 'var(--teal)' },
    action: { bg: 'var(--bg-surface)', accent: 'var(--fg-muted)' },
    branch: { bg: 'var(--bg-surface)', accent: 'var(--brass)' },
    end: { bg: 'var(--bg-surface)', accent: tone === 'hot' ? 'var(--status-hot)' : 'var(--status-qualified)' },
  };
  const c = colors[type];
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: 170,
      background: c.bg, border: `1px solid var(--border-strong)`,
      borderRadius: 10, padding: 12,
      boxShadow: 'var(--shadow-2)',
      borderLeft: `3px solid ${c.accent}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <Icon name={icon} size={13} style={{ color: c.accent }} />
        <span className="eyebrow" style={{ fontSize: 10 }}>{type}</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--fg)', fontWeight: 600, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{subtitle}</div>
    </div>
  );
}
