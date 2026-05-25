import { Icon, Frame, VariantBlock, Avatar } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// INBOX — handoffs from the agent. Hot leads, callbacks, voicemails awaiting action.
// V1: List + detail (email-client)
// V2: Kanban triage (hot / callback / follow-up / archived)
// V3: Card stack — Superhuman-style one-at-a-time
// ============================================================================

export function InboxScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Inbox</h2>
          <p className="blurb">Where the agent's output lands for the human to act on — patched calls, scheduled callbacks, voicemails. Three takes on triage.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="List + detail (email-client)" desc="The default. Filterable list on the left, full record on the right with transcript snippet, extracted data, and a primary action. Familiar from Gmail / Linear.">
          <Frame url="voicewire.ai/inbox" theme="dark" tall><InboxSplit /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Kanban triage" desc="Pipeline lanes — needs reply, scheduled, waiting on lead, archived. For users who triage in batches.">
          <Frame url="voicewire.ai/inbox" theme="dark" tall><InboxKanban /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="One-at-a-time card stack" desc="Superhuman-style focus mode. One lead at a time, big keyboard shortcuts to triage. Burns through the queue fast.">
          <Frame url="voicewire.ai/inbox/focus" theme="dark" tall><InboxStack /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

const InboxSidebar = () => BuilderSidebar();

// ----------------------------------------------------------------------------
// V1 — List + detail
// ----------------------------------------------------------------------------
function InboxSplit() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 360px 1fr' }}>
      <InboxSidebar />

      {/* list */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-muted)' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Inbox <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', marginLeft: 8 }}>12</span></h3>
            <button className="btn btn--icon btn--sm btn--ghost"><Icon name="check-check" size={13} /></button>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            <button className="btn btn--ghost btn--sm" style={{ background: 'var(--bg-surface-2)', color: 'var(--fg)' }}>All</button>
            <button className="btn btn--ghost btn--sm">Hot <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--status-hot)', marginLeft: 4 }}>5</span></button>
            <button className="btn btn--ghost btn--sm">Callbacks <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--fg-muted)', marginLeft: 4 }}>4</span></button>
            <button className="btn btn--ghost btn--sm">VM</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <InboxRow name="Marcus Reilly" co="Northwind Auto" type="Hot lead · patch" when="2 min" preview="Asked for Tuesday demo. Budget confirmed at ~$4k/mo." kind="hot" unread selected />
          <InboxRow name="Priya Sharma" co="Lattice HR" type="Hot lead · patch" when="38 min" preview="Wants to talk to whoever owns onboarding flows." kind="hot" unread />
          <InboxRow name="Erin Kim" co="Linear" type="Demo booked" when="1h" preview="Friday 2pm · Calendar invite sent." kind="qualified" />
          <InboxRow name="Aarav Singh" co="ZipRecruiter" type="Hot lead · patch" when="1h" preview="SDR cost is killing them. Decision-maker." kind="hot" unread />
          <InboxRow name="Renata Volkov" co="Hex Labs" type="Follow-up · email" when="2h" preview="Asked to be emailed pricing. Send within 24h." kind="qualified" />
          <InboxRow name="Casey Holloway" co="Mod Op" type="Callback · Thu 10am" when="3h" preview="Was in a meeting. Reschedule confirmed." kind="warm" />
          <InboxRow name="Tomás Iglesias" co="Cuesta Bay" type="Hot lead · patch" when="4h" preview="5 locations. Asked about volume pricing." kind="hot" />
          <InboxRow name="Beth O'Connell" co="—" type="Voicemail · 18s" when="5h" preview="Couldn't catch the company. Left callback number." kind="cold" />
        </div>
      </div>

      {/* detail */}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>Marcus Reilly</h2>
              <span className="badge badge--red">HOT</span>
              <span className="badge badge--ghost">Patched 2:47p</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>Northwind Auto · CEO · +1 415 555 0142 · qualified by Lead Qualifier</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn--icon btn--sm btn--ghost"><Icon name="archive" size={13} /></button>
            <button className="btn btn--icon btn--sm btn--ghost"><Icon name="bookmark" size={13} /></button>
            <button className="btn btn--secondary btn--sm"><Icon name="calendar" size={12} /> Book demo</button>
            <button className="btn btn--primary btn--sm"><Icon name="phone-call" size={12} /> Call back</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Why it's in the inbox */}
          <div style={{ padding: 16, background: 'var(--status-hot-soft)', border: '1px solid rgba(255,92,92,0.25)', borderRadius: 10, display: 'flex', gap: 12 }}>
            <Icon name="flame" size={16} style={{ color: 'var(--status-hot)', marginTop: 2, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500, marginBottom: 2 }}>Why this is hot</div>
              <div style={{ fontSize: 12.5, color: 'var(--fg-soft)', lineHeight: 1.55 }}>
                Marcus is the CEO. Confirmed budget (~$4k/mo on SDRs today). Said yes to a 15-min look. Asked for <strong style={{ color: 'var(--fg)' }}>Tuesday after lunch</strong>.
              </div>
            </div>
          </div>

          {/* Extracted */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>// extracted from the call</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <DetailRow label="Company" value="Northwind Auto" />
              <DetailRow label="Locations" value="4" />
              <DetailRow label="Title" value="CEO" />
              <DetailRow label="Current spend" value="$4,000 / mo" />
              <DetailRow label="Pain" value="SDR turnover" />
              <DetailRow label="Next step" value="Demo · Tue 1pm" tone="green" />
            </div>
          </div>

          {/* Transcript snippet */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between' }}>
              <span>// transcript snippet</span>
              <a style={{ color: 'var(--fg-muted)', textDecoration: 'none' }}>Open full transcript →</a>
            </div>
            <div style={{ padding: 14, background: 'var(--bg-muted)', borderRadius: 8, border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <SnippetLine speaker="Pipe" line="What are you using today for follow-up calls?" />
              <SnippetLine speaker="Marcus" line="Yeah, we're spending about $4k a month on cold calling, two SDRs. They're decent but the turnover is brutal." highlight />
              <SnippetLine speaker="Pipe" line="That tracks. Worth a 15-minute look on Friday?" />
              <SnippetLine speaker="Marcus" line="Friday's tight. How about Tuesday after lunch?" />
            </div>
          </div>

          {/* Reply composer */}
          <div style={{ marginTop: 'auto' }}>
            <div style={{ position: 'relative' }}>
              <input className="input" style={{ height: 44, paddingRight: 96 }} placeholder="Quick note before you call back — saved to the lead record…" />
              <button className="btn btn--primary btn--sm" style={{ position: 'absolute', right: 6, top: 7 }}>Save</button>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
              <button className="btn btn--ghost btn--sm">↩ Reply with email template</button>
              <button className="btn btn--ghost btn--sm">↻ Have agent try again at 2:47pm</button>
              <button className="btn btn--ghost btn--sm">⌫ Mark not interested</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InboxRow({ name, co, type, when, preview, kind, unread, selected }: any) {
  const dots = { hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)' };
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '14px 18px',
      borderBottom: '1px solid var(--border)',
      borderLeft: `3px solid ${selected ? 'var(--teal)' : 'transparent'}`,
      background: selected ? 'var(--bg-surface)' : 'transparent',
      cursor: 'pointer',
    }}>
      <div style={{ width: 8, height: 8, borderRadius: 999, background: unread ? dots[kind] : 'transparent', border: `1.5px solid ${dots[kind]}`, marginTop: 5, flexShrink: 0 }}></div>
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

function DetailRow({ label, value, tone }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--bg-muted)', borderRadius: 6 }}>
      <span style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</span>
      <span style={{ fontSize: 12.5, color: tone === 'green' ? 'var(--status-qualified)' : 'var(--fg)', fontWeight: 500 }}>{value}</span>
    </div>
  );
}

function SnippetLine({ speaker, line, highlight }: any) {
  const isAgent = speaker === 'Pipe';
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div style={{
        width: 56, fontSize: 10.5, fontFamily: 'var(--font-mono)',
        color: isAgent ? 'var(--teal)' : 'var(--brass)',
        textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600,
        paddingTop: 2,
      }}>{speaker}</div>
      <div style={{ flex: 1, fontSize: 12.5, color: 'var(--fg)', lineHeight: 1.5, background: highlight ? 'var(--status-hot-soft)' : 'transparent', borderRadius: 4, padding: highlight ? '3px 7px' : 0, margin: highlight ? '-3px -7px' : 0 }}>
        {line}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Kanban
// ----------------------------------------------------------------------------
function InboxKanban() {
  const lanes = [
    { id: 'hot', title: 'Patch now', count: 5, tone: 'var(--status-hot)', subtitle: 'Hot leads waiting on you', cards: [
      { name: 'Marcus Reilly', co: 'Northwind Auto', note: '$4k/mo SDR spend · CEO · Tue 1pm demo', kind: 'hot', when: '2m' },
      { name: 'Priya Sharma', co: 'Lattice HR', note: 'Owns onboarding flows', kind: 'hot', when: '38m' },
      { name: 'Aarav Singh', co: 'ZipRecruiter', note: 'Decision-maker · budget confirmed', kind: 'hot', when: '1h' },
      { name: 'Tomás Iglesias', co: 'Cuesta Bay', note: '5 locations · volume pricing', kind: 'hot', when: '4h' },
    ]},
    { id: 'qualified', title: 'Booked / qualified', count: 3, tone: 'var(--status-qualified)', subtitle: 'Demos confirmed, send materials', cards: [
      { name: 'Erin Kim', co: 'Linear', note: 'Friday 2pm · invite sent', kind: 'qualified', when: '1h' },
      { name: 'Renata Volkov', co: 'Hex Labs', note: 'Wants pricing PDF in email', kind: 'qualified', when: '2h' },
    ]},
    { id: 'callback', title: 'Callbacks', count: 2, tone: 'var(--status-warm)', subtitle: 'Scheduled by the agent', cards: [
      { name: 'Casey Holloway', co: 'Mod Op', note: 'Thursday 10am · was in a meeting', kind: 'warm', when: '3h' },
      { name: 'Jordan Park', co: 'Notion', note: 'Wed 2pm · asked you specifically', kind: 'warm', when: '5h' },
    ]},
    { id: 'archived', title: 'Archived', count: 18, tone: 'var(--fg-muted)', subtitle: 'Handled, DNC, dead', cards: [
      { name: 'Beth O\'Connell', co: '—', note: 'Voicemail · couldn\'t catch company', kind: 'cold', when: '5h' },
      { name: 'Diego Vargas', co: 'Hex', note: 'DNC — added to blocklist', kind: 'cold', when: '1d' },
    ]},
  ];
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <InboxSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="inbox" size={14} />
            <span className="now">Inbox</span>
            <span className="muted" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>· board view</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--ghost btn--sm" style={{ background: 'var(--bg-surface-2)' }}><Icon name="layout-grid" size={12} /> Board</button>
            <button className="btn btn--ghost btn--sm"><Icon name="list" size={12} /> List</button>
            <button className="btn btn--secondary btn--sm"><Icon name="filter" size={12} /> Filter</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 20, background: 'var(--bg-muted)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, height: '100%' }}>
            {lanes.map(l => (
              <div key={l.id} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span style={{ width: 7, height: 7, borderRadius: 999, background: l.tone }}></span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)', flex: 1 }}>{l.title}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{l.count}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{l.subtitle}</div>
                </div>
                <div style={{ flex: 1, overflow: 'hidden', padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {l.cards.map((c, i) => <KanbanCard key={i} {...c} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanCard({ name, co, note, kind, when }: any) {
  const tones = { hot: 'var(--status-hot)', warm: 'var(--status-warm)', qualified: 'var(--status-qualified)', cold: 'var(--fg-muted)' };
  return (
    <div className="card" style={{ padding: 12, cursor: 'pointer' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)' }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-faint)' }}>{when}</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>{co}</div>
      <div style={{ fontSize: 12, color: 'var(--fg-soft)', lineHeight: 1.45 }}>{note}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: tones[kind], textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          <span style={{ width: 6, height: 6, borderRadius: 999, background: tones[kind] }}></span>
          {kind}
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="btn btn--icon btn--sm btn--ghost"><Icon name="phone-call" size={11} /></button>
          <button className="btn btn--icon btn--sm btn--ghost"><Icon name="calendar" size={11} /></button>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — One-at-a-time card stack
// ----------------------------------------------------------------------------
function InboxStack() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      <InboxSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="inbox" size={14} />
            <span className="now">Focus mode</span>
            <span className="muted" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>· 1 of 12 left</span>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>auto-advance · on</span>
            <button className="btn btn--ghost btn--sm">Exit focus <Icon name="x" size={12} /></button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'grid', placeItems: 'center', padding: 32, background: 'var(--bg-muted)' }}>
          <div style={{ width: 620, position: 'relative' }}>
            {/* stack hint behind */}
            <div style={{ position: 'absolute', inset: 0, transform: 'translate(8px, 8px) scale(0.98)', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 14, opacity: 0.5 }}></div>
            <div style={{ position: 'absolute', inset: 0, transform: 'translate(4px, 4px) scale(0.99)', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 14, opacity: 0.7 }}></div>

            {/* front card */}
            <div className="card" style={{ position: 'relative', padding: 0, overflow: 'hidden', boxShadow: 'var(--shadow-2)' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span className="badge badge--red">HOT</span>
                    <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--fg-muted)' }}>Patched 2 min ago · Lead Qualifier</span>
                  </div>
                  <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Marcus Reilly</h2>
                  <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: '4px 0 0', fontFamily: 'var(--font-mono)' }}>Northwind Auto · CEO · +1 415 555 0142</p>
                </div>
                <Avatar initials="MR" size={42} color="var(--brass)" />
              </div>

              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <p style={{ fontSize: 15, color: 'var(--fg)', lineHeight: 1.55, margin: 0 }}>
                  CEO of <strong style={{ fontWeight: 600 }}>Northwind Auto</strong> (4 locations). Spending <strong style={{ color: 'var(--status-qualified)', fontFamily: 'var(--font-mono)' }}>$4k/mo</strong> on cold-calling SDRs with brutal turnover. Open to a 15-min look — proposed <strong style={{ fontWeight: 600 }}>Tuesday after lunch</strong>.
                </p>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge badge--green">budget confirmed</span>
                  <span className="badge badge--green">decision-maker</span>
                  <span className="badge badge--warm">timeline · soft</span>
                  <span className="badge badge--ghost">4 locations</span>
                </div>

                <div style={{ background: 'var(--bg-muted)', borderRadius: 8, border: '1px solid var(--border)', padding: 14 }}>
                  <div className="eyebrow" style={{ marginBottom: 8 }}>// the moment</div>
                  <div style={{ fontSize: 13.5, color: 'var(--fg)', lineHeight: 1.5, fontStyle: 'italic' }}>
                    "Yeah, we're spending about $4k a month on cold calling, two SDRs. They're decent but the turnover is brutal."
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 8 }}>at 0:18 of 3:21</div>
                </div>
              </div>

              {/* shortcut bar */}
              <div style={{ borderTop: '1px solid var(--border)', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-muted)' }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <ShortcutAction kbd="C" label="Call back" tone="primary" />
                  <ShortcutAction kbd="B" label="Book demo" />
                  <ShortcutAction kbd="E" label="Email template" />
                  <ShortcutAction kbd="S" label="Snooze" />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn--icon btn--sm btn--ghost"><Icon name="arrow-left" size={13} /></button>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)', padding: '6px 4px' }}>1 / 12</span>
                  <button className="btn btn--icon btn--sm btn--secondary"><Icon name="arrow-right" size={13} /></button>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>
              <span className="kbd">J/K</span> next/prev · <span className="kbd">Esc</span> exit · <span className="kbd">A</span> archive
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShortcutAction({ kbd, label, tone }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span className="kbd" style={tone === 'primary' ? { background: 'var(--fg)', color: 'var(--bg)', borderColor: 'var(--fg)' } : {}}>{kbd}</span>
      <span style={{ fontSize: 12.5, color: 'var(--fg-soft)' }}>{label}</span>
    </div>
  );
}
