import { Fragment } from 'react';
import { Icon, Frame, VariantBlock, Avatar } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// LEADS — the CRM-ish surface. Every contact the agent has touched.
// V1: Spreadsheet / table — the workhorse
// V2: Pipeline (kanban funnel by lifecycle stage)
// V3: List + profile drawer with full history
// ============================================================================

export function LeadsScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Leads</h2>
          <p className="blurb">The contact-level view across every call. Three layouts depending on whether you're scanning, moving, or studying a single record.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Spreadsheet table" desc="The default. Sortable columns, inline status, bulk select. For CSV-import users who just want a grid.">
          <Frame url="voicewire.ai/leads" theme="dark" tall><LeadsTable /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Pipeline funnel" desc="Lifecycle stages as columns — Queued → Dialing → Connected → Qualified → Closed. Drag to move stages.">
          <Frame url="voicewire.ai/leads" theme="dark" tall><LeadsPipeline /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="List + profile" desc="Slim list on the left, full lead record on the right — every interaction with the agent in one timeline.">
          <Frame url="voicewire.ai/leads/marcus-reilly" theme="dark" tall><LeadsProfile /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

const LeadsSidebar = () => BuilderSidebar();

// Shared lead data
const LEADS = [
  ['Marcus Reilly',   'Northwind Auto', 'CEO',             '+1 415 555 0142', 'hot',       '92', 'Today 2:47p', 'Lead Qualifier'],
  ['Priya Sharma',    'Lattice HR',     'VP Product',      '+1 415 555 0203', 'hot',       '87', 'Today 2:09p', 'Lead Qualifier'],
  ['Erin Kim',        'Linear',         'Head of RevOps',  '+1 415 555 0277', 'qualified', '88', 'Today 2:21p', 'Demo Booker'],
  ['Aarav Singh',     'ZipRecruiter',   'COO',             '+1 415 555 0099', 'hot',       '89', 'Today 1:54p', 'Lead Qualifier'],
  ['Sam Patel',       'Garage Inc',     'Founder',         '+1 415 555 0188', 'warm',      '64', 'Today 2:38p', 'Lead Qualifier'],
  ['Renata Volkov',   'Hex Labs',       'Director Sales',  '+1 415 555 0561', 'qualified', '76', 'Today 1:31p', 'Demo Booker'],
  ['Casey Holloway',  'Mod Op',         'CMO',             '+1 415 555 0623', 'warm',      '58', 'Today 1:14p', 'Lead Qualifier'],
  ['Tomás Iglesias',  'Cuesta Bay',     'CEO',             '+1 415 555 0817', 'hot',       '94', 'Today 12:51p', 'Demo Booker'],
  ['Jordan Park',     'Notion',         'Sales Manager',   '+1 415 555 0738', 'cold',      '22', 'Today 1:02p', 'Lead Qualifier'],
  ['Diego Vargas',    'Hex',            'Eng Lead',        '+1 415 555 0427', 'dnc',       '0',  'Today 1:42p', 'Demo Booker'],
  ['Beth O\'Connell', '—',              '—',               '+1 415 555 0341', 'cold',      '12', 'Today 2:08p', 'Lead Qualifier'],
  ['Hana Mori',       'Plaid',          'AE Manager',      '+1 415 555 0900', 'warm',      '52', 'Yesterday',   'Lead Qualifier'],
];

// ----------------------------------------------------------------------------
// V1 — Spreadsheet
// ----------------------------------------------------------------------------
function LeadsTable() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <LeadsSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="users" size={14} />
            <span className="now">Leads</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginLeft: 6 }}>· 1,247</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="upload" size={12} /> Import CSV</button>
            <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Export</button>
            <button className="btn btn--primary btn--sm"><Icon name="phone-outgoing" size={12} /> Queue call</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '20px 28px' }}>
          {/* Filter bar */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 14 }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: 340 }}>
              <Icon name="search" size={13} style={{ position: 'absolute', left: 10, top: 12, color: 'var(--fg-muted)' }} />
              <input className="input" style={{ paddingLeft: 30, height: 34 }} placeholder="Search name, company, number, transcript…" />
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Status <span style={{ marginLeft: 4, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)' }}>· 2</span></button>
            <button className="btn btn--secondary btn--sm"><Icon name="bot" size={12} /> Agent</button>
            <button className="btn btn--secondary btn--sm"><Icon name="list" size={12} /> List</button>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Last touched</button>
            <div style={{ flex: 1 }}></div>
            <button className="btn btn--ghost btn--sm"><Icon name="sliders-horizontal" size={12} /> Columns</button>
          </div>

          {/* Selected bulk bar */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 14px', background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.25)', borderRadius: 8, marginBottom: 10 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>3 selected</span>
            <button className="btn btn--ghost btn--sm">Queue with…</button>
            <button className="btn btn--ghost btn--sm">Add to list…</button>
            <button className="btn btn--ghost btn--sm">Mark DNC</button>
            <div style={{ flex: 1 }}></div>
            <button className="btn btn--ghost btn--sm"><Icon name="x" size={12} /></button>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {/* Header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '34px 1.6fr 1fr 0.9fr 1fr 90px 70px 90px 110px 30px',
              gap: 10, padding: '10px 16px',
              borderBottom: '1px solid var(--border)',
              background: 'var(--bg-muted)',
              fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-muted)',
              textTransform: 'uppercase', letterSpacing: '0.16em', fontWeight: 600, alignItems: 'center',
            }}>
              <span><CheckBox /></span>
              <span>Lead</span><span>Company</span><span>Title</span><span>Number</span>
              <span>Status</span><span>Score</span><span>Last touch</span><span>Agent</span><span></span>
            </div>
            {LEADS.map((row, i) => <LeadRow key={i} row={row} selected={i < 3} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckBox({ checked }: any) {
  return (
    <span style={{
      display: 'inline-block', width: 14, height: 14, borderRadius: 3,
      border: '1.5px solid var(--border-strong)',
      background: checked ? 'var(--teal)' : 'transparent',
      verticalAlign: 'middle',
    }}></span>
  );
}

function LeadRow({ row, selected }: any) {
  const [name, co, title, num, status, score, when, agent] = row;
  const tones = { hot: 'badge--red', warm: 'badge--warm', qualified: 'badge--green', cold: 'badge--ghost', dnc: 'badge--ghost' };
  const scoreNum = parseInt(score, 10);
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '34px 1.6fr 1fr 0.9fr 1fr 90px 70px 90px 110px 30px',
      gap: 10, padding: '11px 16px', alignItems: 'center',
      borderBottom: '1px solid var(--border)',
      background: selected ? 'var(--teal-soft)' : 'transparent',
    }}>
      <span><CheckBox checked={selected} /></span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar initials={name.split(' ').map(n => n[0]).join('').slice(0,2)} size={26} color="var(--brass)" />
        <span style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{name}</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--fg)' }}>{co}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{title}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-soft)' }}>{num}</div>
      <span className={`badge ${tones[status]}`}>{status}</span>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 600,
        color: scoreNum >= 80 ? 'var(--status-qualified)' : scoreNum >= 50 ? 'var(--status-warm)' : 'var(--fg-muted)',
      }}>{score}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{when}</div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-soft)' }}>{agent}</div>
      <button className="btn btn--icon btn--sm btn--ghost"><Icon name="more-horizontal" size={13} /></button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Pipeline
// ----------------------------------------------------------------------------
function LeadsPipeline() {
  const stages = [
    { id: 'queue', title: 'Queued', count: 412, tone: 'var(--fg-muted)', cards: [
      { name: 'Sarah Lee', co: 'Volley', meta: 'Imported Mon · marketing list' },
      { name: 'Owen Bishop', co: 'Glide', meta: 'Imported Mon · marketing list' },
      { name: '+ 410 more', co: '', meta: '', muted: true },
    ]},
    { id: 'dialing', title: 'Dialing', count: 7, tone: 'var(--status-warm)', live: true, cards: [
      { name: 'Marcus Reilly', co: 'Northwind Auto', meta: '0:47 · ringing', live: true },
      { name: 'Priya Sharma', co: 'Lattice HR', meta: '2:14 · connected', live: true },
      { name: 'Sam Patel', co: 'Garage Inc', meta: '0:18 · greeting', live: true },
    ]},
    { id: 'connected', title: 'Connected · 24h', count: 64, tone: 'var(--teal)', cards: [
      { name: 'Casey Holloway', co: 'Mod Op', meta: '1:51 · interested' },
      { name: 'Jordan Park', co: 'Notion', meta: '0:42 · no budget' },
      { name: 'Hana Mori', co: 'Plaid', meta: '2:08 · neutral' },
    ]},
    { id: 'qualified', title: 'Qualified', count: 18, tone: 'var(--status-qualified)', cards: [
      { name: 'Erin Kim', co: 'Linear', meta: 'Demo · Fri 2pm', badge: 'demo' },
      { name: 'Renata Volkov', co: 'Hex Labs', meta: 'Pricing PDF sent', badge: 'email' },
      { name: 'Aarav Singh', co: 'ZipRecruiter', meta: 'Patched to Alex', badge: 'patched' },
    ]},
    { id: 'closed', title: 'Closed · won', count: 4, tone: 'var(--brass)', cards: [
      { name: 'Lina Chu', co: 'Recess', meta: 'Signed · $2.4k/mo' },
      { name: 'Eli Park', co: 'Maven', meta: 'Signed · $1.8k/mo' },
    ]},
  ];
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <LeadsSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="users" size={14} /><span className="now">Leads</span><span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>· pipeline</span></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--ghost btn--sm"><Icon name="list" size={12} /> Table</button>
            <button className="btn btn--ghost btn--sm" style={{ background: 'var(--bg-surface-2)' }}><Icon name="kanban" size={12} /> Pipeline</button>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Q4 Outbound</button>
          </div>
        </div>

        {/* Funnel summary strip */}
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 24, alignItems: 'center', background: 'var(--bg-muted)' }}>
          {stages.map((s, i) => (
            <Fragment key={s.id}>
              <div>
                <div className="eyebrow" style={{ fontSize: 10, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {s.live && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
                  {s.title}
                </div>
                <div style={{ fontSize: 18, fontWeight: 600, color: s.tone, fontFamily: 'var(--font-sans)' }}>{s.count.toLocaleString()}</div>
              </div>
              {i < stages.length - 1 && (
                <Icon name="chevron-right" size={16} style={{ color: 'var(--fg-faint)' }} />
              )}
            </Fragment>
          ))}
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 18, background: 'var(--bg-muted)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, height: '100%' }}>
            {stages.map(s => (
              <div key={s.id} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: s.tone }}></span>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fg)', flex: 1 }}>{s.title}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{s.count}</span>
                </div>
                <div style={{ flex: 1, padding: 10, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
                  {s.cards.map((c, i) => <PipelineCard key={i} {...c} stage={s.id} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineCard({ name, co, meta, live, muted, badge }: any) {
  if (muted) {
    return (
      <div style={{ padding: 10, fontSize: 11.5, fontFamily: 'var(--font-mono)', color: 'var(--fg-faint)', textAlign: 'center', border: '1px dashed var(--border)', borderRadius: 6 }}>
        {name}
      </div>
    );
  }
  return (
    <div className="card" style={{ padding: 11 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        {live && <span className="live-dot" style={{ width: 5, height: 5 }}></span>}
        <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--fg)' }}>{name}</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>{co}</div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{meta}</span>
        {badge && <span className="badge badge--green" style={{ fontSize: 9 }}>{badge}</span>}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — List + profile
// ----------------------------------------------------------------------------
function LeadsProfile() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 280px 1fr' }}>
      <LeadsSidebar />

      {/* slim list */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-muted)' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Leads</h3>
          <div style={{ position: 'relative', marginTop: 10 }}>
            <Icon name="search" size={12} style={{ position: 'absolute', left: 9, top: 10, color: 'var(--fg-muted)' }} />
            <input className="input" style={{ height: 30, paddingLeft: 28, fontSize: 12.5 }} placeholder="Search…" />
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {LEADS.slice(0, 10).map((l, i) => (
            <SlimLead key={i} name={l[0]} co={l[1]} status={l[4]} score={l[5]} selected={i === 0} />
          ))}
        </div>
      </div>

      {/* profile */}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '18px 28px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Avatar initials="MR" size={48} color="var(--brass)" />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h2 style={{ fontSize: 20, fontWeight: 600, margin: 0, letterSpacing: '-0.01em' }}>Marcus Reilly</h2>
                  <span className="badge badge--red">HOT</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 2 }}>
                  CEO at Northwind Auto · <span style={{ fontFamily: 'var(--font-mono)' }}>+1 415 555 0142</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn--secondary btn--sm"><Icon name="mail" size={12} /> Email</button>
              <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book</button>
              <button className="btn btn--primary btn--sm"><Icon name="phone-call" size={12} /> Call</button>
            </div>
          </div>

          {/* mini stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 16 }}>
            <ProfileStat label="Score" value="92" tone="green" />
            <ProfileStat label="Calls" value="3" />
            <ProfileStat label="Last touch" value="2:47p" />
            <ProfileStat label="Source" value="Imported" />
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1fr 280px' }}>
          {/* Timeline */}
          <div style={{ padding: '20px 28px', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="eyebrow">// activity</div>
            <Timeline events={[
              { tone: 'hot', icon: 'phone-incoming', title: 'Patched to Alex — HOT lead', meta: '3:21 · Lead Qualifier', when: '2:47p · today',
                detail: 'Budget confirmed ($4k/mo on SDRs). Open to demo Tuesday after lunch.' },
              { tone: 'qual', icon: 'phone-call', title: 'Connected — qualification call', meta: '2:08 · Lead Qualifier', when: '11:14a · Mon',
                detail: 'Discovery call. Confirmed 4 locations, current SDR pain.' },
              { tone: 'cold', icon: 'voicemail', title: 'Voicemail left', meta: '0:22 · Lead Qualifier', when: '9:02a · Mon' },
              { tone: 'muted', icon: 'upload', title: 'Imported from list', meta: 'q4-outbound-saas.csv', when: 'Sep 14' },
            ]} />
          </div>

          {/* Right rail */}
          <div style={{ borderLeft: '1px solid var(--border)', padding: 20, background: 'var(--bg-muted)', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>// signals</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                <span className="badge badge--green">budget</span>
                <span className="badge badge--green">decision-maker</span>
                <span className="badge badge--warm">timing · soft</span>
              </div>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>// extracted</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <KV label="Locations" value="4" />
                <KV label="SDR spend" value="$4,000 / mo" />
                <KV label="Pain" value="SDR turnover" />
                <KV label="Next step" value="Tue 1pm demo" tone="green" />
              </div>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>// in lists</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <ListPill name="Q4 Outbound · SaaS" count={412} />
                <ListPill name="Hot leads · Sep" count={34} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlimLead({ name, co, status, score, selected }: any) {
  const dots = { hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)', dnc: 'var(--fg-faint)' };
  return (
    <div style={{
      display: 'flex', gap: 10, padding: '10px 16px',
      borderBottom: '1px solid var(--border)',
      borderLeft: `3px solid ${selected ? 'var(--teal)' : 'transparent'}`,
      background: selected ? 'var(--bg-surface)' : 'transparent',
      cursor: 'pointer', alignItems: 'center',
    }}>
      <div style={{ width: 6, height: 6, borderRadius: 999, background: dots[status], flexShrink: 0 }}></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: 'var(--fg)', fontWeight: selected ? 600 : 500 }}>{name}</div>
        <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{co}</div>
      </div>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: parseInt(score) >= 80 ? 'var(--status-qualified)' : 'var(--fg-faint)', fontWeight: 600 }}>{score}</span>
    </div>
  );
}

function ProfileStat({ label, value, tone }: any) {
  return (
    <div className="card" style={{ padding: 10 }}>
      <div className="eyebrow" style={{ fontSize: 9.5, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontFamily: 'var(--font-sans)' }}>{value}</div>
    </div>
  );
}

function Timeline({ events }: any) {
  const tones = { hot: 'var(--status-hot)', qual: 'var(--status-qualified)', warm: 'var(--status-warm)', cold: 'var(--fg-muted)', muted: 'var(--fg-faint)' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {events.map((e, i) => (
        <div key={i} style={{ display: 'flex', gap: 14, paddingBottom: 18, position: 'relative' }}>
          {i < events.length - 1 && (
            <div style={{ position: 'absolute', left: 11, top: 26, bottom: 0, width: 1, background: 'var(--border)' }}></div>
          )}
          <div style={{
            width: 24, height: 24, borderRadius: 999, background: 'var(--bg-surface)',
            border: `1.5px solid ${tones[e.tone]}`,
            display: 'grid', placeItems: 'center', color: tones[e.tone], flexShrink: 0, zIndex: 1,
          }}>
            <Icon name={e.icon} size={11} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{e.title}</span>
              <span style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{e.when}</span>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 1 }}>{e.meta}</div>
            {e.detail && (
              <div style={{ marginTop: 8, padding: 12, background: 'var(--bg-muted)', borderRadius: 6, border: '1px solid var(--border)', fontSize: 12.5, color: 'var(--fg-soft)', lineHeight: 1.5 }}>
                {e.detail}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function KV({ label, value, tone }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 6 }}>
      <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{label}</span>
      <span style={{ fontSize: 12, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function ListPill({ name, count }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 10px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 6, alignItems: 'center' }}>
      <span style={{ fontSize: 12, color: 'var(--fg)' }}>{name}</span>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{count}</span>
    </div>
  );
}
