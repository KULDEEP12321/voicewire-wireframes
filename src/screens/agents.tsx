import { Icon, Frame, VariantBlock, Sparkline } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// AGENTS LIBRARY — list of all agents in the workspace
// ============================================================================

export function AgentsScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Agents library</h2>
          <p className="blurb">Where users manage their agent roster. Three takes — table, card grid, and a focused "one agent at a time" detail view.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Data table (default)" desc="Dense, sortable, filterable. The right answer once a user has 10+ agents. shadcn data-table pattern.">
          <Frame url="voicewire.ai/agents" theme="dark" tall><AgentsTable /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Card grid" desc="Each agent as a card with a sparkline + stats. Friendlier on the eyes, scales worse — best for 3-12 agents.">
          <Frame url="voicewire.ai/agents" theme="dark" tall><AgentsCards /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Detail view (drill-in)" desc="What you see when a user clicks an agent — config, recent transcripts, performance, tools, all on one screen.">
          <Frame url="voicewire.ai/agents/lead-qualifier" theme="dark" tall><AgentDetail /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

function AgentsTable() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="bot" size={14} /> <span className="now">Agents</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="upload" size={12} /> Import</button>
            <button className="btn btn--primary btn--sm"><Icon name="plus" size={12} /> New agent</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Agents</h2>
              <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>4 active · 1 paused · 0 draft</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 14, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
              <Icon name="search" size={14} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--fg-muted)' }} />
              <input className="input" style={{ paddingLeft: 32 }} placeholder="Search agents…" />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Status: All</button>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Language</button>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
              <button className="btn btn--icon btn--sm" style={{ background: 'var(--bg-surface-2)' }}><Icon name="list" size={14} /></button>
              <button className="btn btn--icon btn--sm btn--ghost"><Icon name="layout-grid" size={14} /></button>
            </div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '24px 1.6fr 1fr 0.8fr 0.8fr 0.8fr 100px 30px',
              gap: 12, padding: '10px 18px',
              borderBottom: '1px solid var(--border)',
              background: 'var(--bg-muted)',
              fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)',
              textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 600,
            }}>
              <span><input type="checkbox" /></span>
              <span>Agent</span>
              <span>Phone</span>
              <span>Status</span>
              <span>Calls (7d)</span>
              <span>Hot rate</span>
              <span>Last edit</span>
              <span></span>
            </div>
            <AgentTableRow name="Outbound Lead Qualifier" tags="Sales · English" phone="+1 (415) 555-0142" status="live" calls="847" hot="4.0%" hotTone="green" last="2h ago" />
            <AgentTableRow name="SaaS Demo Booker" tags="Sales · English" phone="+1 (415) 555-0188" status="live" calls="1,247" hot="3.3%" hotTone="green" last="yesterday" />
            <AgentTableRow name="Renewal Reminder" tags="Retention · Spanish" phone="+52 55 1234 9999" status="live" calls="324" hot="2.5%" hotTone="muted" last="3d ago" />
            <AgentTableRow name="NPS Survey Bot" tags="Research · English" phone="—" status="paused" calls="0" hot="—" hotTone="muted" last="2w ago" />
            <AgentTableRow name="Win-Back Closer" tags="Retention · English" phone="—" status="draft" calls="0" hot="—" hotTone="muted" last="just now" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>
            <span>5 of 5 agents</span>
            <span><span className="kbd">⌘N</span> new agent · <span className="kbd">/</span> search</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentTableRow({ name, tags, phone, status, calls, hot, hotTone, last }: any) {
  const statusTones = { live: 'green', paused: 'warm', draft: '' };
  const hotColors = { green: 'var(--status-qualified)', muted: 'var(--fg-muted)' };
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '24px 1.6fr 1fr 0.8fr 0.8fr 0.8fr 100px 30px',
      gap: 12, padding: '14px 18px', alignItems: 'center',
      borderBottom: '1px solid var(--border)',
    }}>
      <input type="checkbox" />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Icon name="bot" size={14} style={{ color: 'var(--fg-muted)' }} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{tags}</div>
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: phone === '—' ? 'var(--fg-faint)' : 'var(--fg-soft)' }}>{phone}</div>
      <span className={`badge ${statusTones[status] ? `badge--${statusTones[status]}` : ''}`}>
        {status === 'live' && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
        {status}
      </span>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--fg)' }}>{calls}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: hotColors[hotTone], fontWeight: hotTone === 'green' ? 600 : 400 }}>{hot}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{last}</div>
      <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={14} /></button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Card grid
// ----------------------------------------------------------------------------
function AgentsCards() {
  const agents = [
    { name: 'Outbound Lead Qualifier', tone: 'Professional · EN', status: 'live', calls: 847, hot: 34, color: 'var(--teal)', seed: 1 },
    { name: 'SaaS Demo Booker', tone: 'Friendly · EN', status: 'live', calls: 1247, hot: 41, color: 'var(--brass)', seed: 2 },
    { name: 'Renewal Reminder', tone: 'Direct · ES-MX', status: 'live', calls: 324, hot: 8, color: 'var(--status-qualified)', seed: 3 },
    { name: 'NPS Survey Bot', tone: 'Casual · EN', status: 'paused', calls: 0, hot: 0, color: 'var(--fg-muted)', seed: 4 },
    { name: 'Win-Back Closer', tone: 'Consultative · EN', status: 'draft', calls: 0, hot: 0, color: 'var(--fg-muted)', seed: 5 },
  ];
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="bot" size={14} /> <span className="now">Agents</span></div>
          <button className="btn btn--primary btn--sm"><Icon name="plus" size={12} /> New agent</button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ marginBottom: 20 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Your agents</h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>Tap an agent to view, edit, or pull transcripts.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {agents.map(a => <AgentCard key={a.name} {...a} />)}
            <button className="card" style={{
              padding: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 8, border: '1px dashed var(--border-strong)', background: 'transparent', cursor: 'pointer',
              minHeight: 200,
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center' }}>
                <Icon name="plus" size={18} style={{ color: 'var(--fg-muted)' }} />
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500 }}>New agent</div>
              <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>Start from scratch or template</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentCard({ name, tone, status, calls, hot, color, seed }: any) {
  const statusTones = { live: 'green', paused: 'warm', draft: '' };
  return (
    <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 16, position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 9, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', borderLeft: `3px solid ${color}` }}>
            <Icon name="bot" size={16} style={{ color }} />
          </div>
          <div>
            <div style={{ fontSize: 14, color: 'var(--fg)', fontWeight: 600, letterSpacing: '-0.005em' }}>{name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{tone}</div>
          </div>
        </div>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={14} /></button>
      </div>
      <Sparkline width={260} height={48} color={color} seed={seed} />
      <div style={{ display: 'flex', gap: 24 }}>
        <div>
          <div className="eyebrow" style={{ fontSize: 10, marginBottom: 2 }}>Calls 7d</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: 'var(--fg)' }}>{calls.toLocaleString()}</div>
        </div>
        <div>
          <div className="eyebrow" style={{ fontSize: 10, marginBottom: 2 }}>Hot leads</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 18, fontWeight: 600, color: hot > 0 ? 'var(--status-hot)' : 'var(--fg-muted)' }}>{hot}</div>
        </div>
        <span className={`badge ${statusTones[status] ? `badge--${statusTones[status]}` : ''}`} style={{ marginLeft: 'auto', alignSelf: 'flex-start' }}>
          {status === 'live' && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
          {status}
        </span>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Detail view
// ----------------------------------------------------------------------------
function AgentDetail() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="bot" size={14} /> Agents <Icon name="chevron-right" size={12} />
            <span className="now">Outbound Lead Qualifier</span>
            <span className="badge badge--green"><span className="live-dot" style={{ width: 5, height: 5 }}></span> live</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="phone" size={12} /> Test call</button>
            <button className="btn btn--secondary btn--sm"><Icon name="pause" size={12} /> Pause</button>
            <button className="btn btn--secondary btn--sm btn--icon"><Icon name="more-horizontal" size={14} /></button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Outbound Lead Qualifier</h2>
              <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: '4px 0 0', fontFamily: 'var(--font-mono)' }}>
                +1 (415) 555-0142 · Professional · English (US) · Aria voice
              </p>
            </div>
            <div style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-pill)' }}>
              {['Overview', 'Prompt', 'Tools', 'Transcripts', 'Analytics'].map((t, i) => (
                <button key={t} className="host-tab" aria-selected={i === 0}>{t}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            <KpiCardLite label="Calls today" value="124" />
            <KpiCardLite label="Connect rate" value="38%" tone="green" />
            <KpiCardLite label="Hot leads" value="11" tone="hot" />
            <KpiCardLite label="Avg duration" value="2:14" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, flex: 1, minHeight: 0 }}>
            <div className="card" style={{ padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>System prompt</h3>
                <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>Last edited 2h ago · v8</div>
              </div>
              <div style={{ padding: 18, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.6, color: 'var(--fg-soft)', overflow: 'hidden' }}>
                <span style={{ color: 'var(--teal)' }}>{`# Role`}</span>{'\n'}
                You are Pipe, an SDR for VoiceWire. You're calling cold leads from a B2B SaaS list to <span style={{ color: 'var(--status-qualified)' }}>qualify</span> them and book a demo if they fit.{'\n\n'}
                <span style={{ color: 'var(--teal)' }}>{`# Tone`}</span>{'\n'}
                Professional. Confident but not pushy. Match their pace. Use their name once, sparingly.{'\n\n'}
                <span style={{ color: 'var(--teal)' }}>{`# Qualification (BANT)`}</span>{'\n'}
                - Budget: do they have $500+/mo for outbound tools{'\n'}
                - Authority: are they VP+ or director with sign-off{'\n'}
                - Need: 2+ SDRs OR cold calling pain
              </div>
            </div>

            <div className="card" style={{ padding: 0, display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Recent calls</h3>
                <button className="btn btn--ghost btn--sm">All transcripts <Icon name="arrow-right" size={11} /></button>
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <CallRow time="2:47p" name="Marcus Reilly" co="Northwind" outcome="hot" duration="3:21" />
                <CallRow time="2:38p" name="Sam Patel" co="Garage Inc" outcome="warm" duration="2:04" />
                <CallRow time="2:21p" name="Erin Kim" co="Linear" outcome="qualified" duration="4:32" />
                <CallRow time="2:08p" name="Beth O'Connell" co="—" outcome="cold" duration="0:18" />
                <CallRow time="1:54p" name="Aarav Singh" co="ZipRecruiter" outcome="hot" duration="3:47" />
                <CallRow time="1:42p" name="Diego Vargas" co="Hex" outcome="dnc" duration="0:09" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCardLite({ label, value, tone }: any) {
  const tones = { green: 'var(--status-qualified)', hot: 'var(--status-hot)' };
  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="eyebrow" style={{ fontSize: 10, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: tones[tone] || 'var(--fg)' }}>{value}</div>
    </div>
  );
}

function CallRow({ time, name, co, outcome, duration }: any) {
  const tones = { hot: 'badge--red', warm: 'badge--warm', qualified: 'badge--green', cold: 'badge--ghost', dnc: 'badge--ghost' };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr auto auto', gap: 12, padding: '11px 18px', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{time}</div>
      <div>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{co}</div>
      </div>
      <span className={`badge ${tones[outcome]}`}>{outcome}</span>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>{duration}</div>
    </div>
  );
}

