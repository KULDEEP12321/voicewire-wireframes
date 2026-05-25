import { Icon, Frame, VariantBlock } from '../lib/Frame';
import { BuilderSidebar } from './builder';

// ============================================================================
// EMPTY STATES — first-time + filtered + no-data variations
// ============================================================================

export function EmptyScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Empty states</h2>
          <p className="blurb">First-time experiences and "no data" moments. Each tries to nudge the user toward the next action without being condescending.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>4 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="First run — no agents" desc="What the user sees the very first time they open the dashboard. Big CTA, getting-started checklist, and an invite-the-team affordance.">
          <Frame url="voicewire.ai" theme="dark" tall><EmptyFirstRun /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="No calls yet (under an agent)" desc="Agent exists but hasn't made calls. Three paths forward: test call, upload list, or generate sample calls.">
          <Frame url="voicewire.ai/calls" theme="dark"><EmptyNoCalls /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Filtered list — nothing matches" desc="When filters are too narrow. Acknowledges the filters, suggests clearing them.">
          <Frame url="voicewire.ai/calls" theme="dark"><EmptyFiltered /></Frame>
        </VariantBlock>
        <VariantBlock num="04" name="Error — call failed" desc="Plainspoken, with a plan. No 'oops' or sad cloud.">
          <Frame url="voicewire.ai/calls/c_3f88" theme="dark"><EmptyError /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

function EmptyFirstRun() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="layout-dashboard" size={14} /> <span className="now">Dashboard</span></div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '40px 32px', display: 'grid', placeItems: 'center' }}>
          <div style={{ width: 760, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.025em', margin: 0, lineHeight: 1.1 }}>
                Welcome to VoiceWire, Alex.<br />
                <span style={{ color: 'var(--fg-muted)' }}>Let's get the lines warm.</span>
              </h1>
              <p style={{ fontSize: 14, color: 'var(--fg-muted)', margin: '10px 0 0' }}>
                You're 4 steps from your first patched lead. Most teams finish in under 10 minutes.
              </p>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <ChecklistItem num="1" status="done" title="Workspace created" desc="Acme Outbound · acme-outbound.voicewire.ai" />
              <ChecklistItem num="2" status="active" title="Build your first agent" desc="Use the chat builder. ~3 minutes." cta="Start →" />
              <ChecklistItem num="3" status="pending" title="Connect a phone number" desc="We'll provision one or you can bring your own." />
              <ChecklistItem num="4" status="pending" title="Upload your first lead list" desc="CSV or sync from HubSpot, Salesforce, Apollo." />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', border: '1px dashed var(--border-strong)', borderRadius: 10 }}>
              <div>
                <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>Bring your team in.</div>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>Invite teammates so they can review transcripts and take patches.</div>
              </div>
              <button className="btn btn--secondary btn--sm"><Icon name="user-plus" size={13} /> Invite</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChecklistItem({ num, status, title, desc, cta }: any) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: 16, alignItems: 'center',
      padding: '16px 20px', borderBottom: '1px solid var(--border)',
    }}>
      {status === 'done' && (
        <div style={{ width: 22, height: 22, borderRadius: 999, background: 'var(--status-qualified)', display: 'grid', placeItems: 'center' }}>
          <Icon name="check" size={13} style={{ color: 'var(--bg)' }} />
        </div>
      )}
      {status === 'active' && (
        <div style={{ width: 22, height: 22, borderRadius: 999, background: 'var(--teal-soft)', border: '1px solid var(--teal)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--teal)', fontWeight: 700 }}>{num}</div>
      )}
      {status === 'pending' && (
        <div style={{ width: 22, height: 22, borderRadius: 999, border: '1px dashed var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>{num}</div>
      )}
      <div>
        <div style={{ fontSize: 14, color: status === 'pending' ? 'var(--fg-muted)' : 'var(--fg)', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 2 }}>{desc}</div>
      </div>
      {cta && status === 'active' && <button className="btn btn--primary btn--sm">{cta}</button>}
      {status === 'done' && <span className="badge badge--green">DONE</span>}
    </div>
  );
}

function EmptyNoCalls() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="phone" size={14} /> Calls
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'grid', placeItems: 'center', padding: 40 }}>
          <div style={{ textAlign: 'center', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center' }}>
              <Icon name="phone-off" size={22} style={{ color: 'var(--fg-muted)' }} />
            </div>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>No calls yet.</h2>
              <p style={{ fontSize: 14, color: 'var(--fg-muted)', margin: '6px 0 0' }}>
                Your <strong style={{ color: 'var(--fg)' }}>Outbound Lead Qualifier</strong> is built and waiting. Pick a way to get it on the line.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
              <ActionRow icon="phone" title="Test the agent — call yourself" desc="See how it sounds before going live. ~30 seconds." />
              <ActionRow icon="upload" title="Upload a lead list (CSV)" desc="Drop a file or paste a list of numbers." primary />
              <ActionRow icon="link" title="Sync from HubSpot or Apollo" desc="Pull a saved view. We'll respect your filters." />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionRow({ icon, title, desc, primary }: any) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: 14,
      border: `1px solid ${primary ? 'rgba(31,213,249,0.3)' : 'var(--border-strong)'}`,
      borderRadius: 10,
      background: primary ? 'var(--teal-soft)' : 'var(--bg-surface)',
      cursor: 'pointer', textAlign: 'left',
    }}>
      <div style={{ width: 34, height: 34, borderRadius: 8, background: primary ? 'var(--teal)' : 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <Icon name={icon} size={16} style={{ color: primary ? 'var(--bg)' : 'var(--fg-muted)' }} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{desc}</div>
      </div>
      <Icon name="arrow-right" size={14} style={{ color: primary ? 'var(--teal)' : 'var(--fg-muted)' }} />
    </div>
  );
}

function EmptyFiltered() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="phone" size={14} /> Calls</div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14, alignItems: 'center' }}>
            <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Outcome: hot <Icon name="x" size={11} />
            </span>
            <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Agent: Renewal Reminder <Icon name="x" size={11} />
            </span>
            <span className="badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Date: Today <Icon name="x" size={11} />
            </span>
            <button className="btn btn--ghost btn--sm" style={{ marginLeft: 'auto' }}>Clear all</button>
          </div>

          <div style={{ height: 380, display: 'grid', placeItems: 'center', border: '1px dashed var(--border-strong)', borderRadius: 12, background: 'var(--bg-muted)' }}>
            <div style={{ textAlign: 'center', maxWidth: 380 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', display: 'inline-grid', placeItems: 'center', marginBottom: 14 }}>
                <Icon name="filter-x" size={18} style={{ color: 'var(--fg-muted)' }} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>No calls match these filters.</h3>
              <p style={{ fontSize: 13, color: 'var(--fg-muted)', marginTop: 6 }}>
                Renewal Reminder hasn't had a hot lead today. Try widening the date range, or clear filters to see all 847 calls.
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 16 }}>
                <button className="btn btn--secondary btn--sm">Show last 7 days</button>
                <button className="btn btn--primary btn--sm">Clear all filters</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyError() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="phone" size={14} /> Calls <Icon name="chevron-right" size={12} />
            <span className="now">c_3f88a221</span>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'grid', placeItems: 'center', padding: 40 }}>
          <div style={{ width: 480, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--status-hot-soft)', border: '1px solid rgba(255,92,92,0.3)', display: 'grid', placeItems: 'center' }}>
                <Icon name="phone-off" size={16} style={{ color: 'var(--status-hot)' }} />
              </div>
              <div>
                <h2 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>That number didn't connect.</h2>
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>+1 (415) 555-0142 · attempted 2:47pm</div>
              </div>
            </div>

            <div className="card" style={{ padding: 16, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-soft)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: 'var(--fg-muted)' }}>// reason</span>
                <span className="badge badge--red">SIP 486 · busy</span>
              </div>
              The line was busy. We'll try again at <strong style={{ color: 'var(--fg)' }}>2:57 PM</strong> and once more in the morning.
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn--secondary btn--sm" style={{ flex: 1, justifyContent: 'center' }}>Retry now</button>
              <button className="btn btn--secondary btn--sm" style={{ flex: 1, justifyContent: 'center' }}>Skip this lead</button>
              <button className="btn btn--ghost btn--sm">View logs</button>
            </div>

            <div style={{ fontSize: 11.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
              Auto-retry is on · next attempt in 9m 14s
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
