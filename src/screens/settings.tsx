import { Icon, Frame, VariantBlock } from '../lib/Frame';
import { BuilderSidebar, Select } from './builder';

// ============================================================================
// SETTINGS & BILLING
// ============================================================================

export function SettingsScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Settings & billing</h2>
          <p className="blurb">Two takes. A standard sectioned settings page, and a billing-focused screen showing plans + usage.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>3 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Sectioned settings — left nav inside settings" desc="Side nav inside the settings page picks the section. Profile + workspace + integrations + billing — the standard shadcn settings layout.">
          <Frame url="voicewire.ai/settings" theme="dark" tall><SettingsSectioned /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Billing — plans + usage" desc="Plans across the top, usage breakdown below. Brass for premium, mono for every number.">
          <Frame url="voicewire.ai/settings/billing" theme="dark" tall><SettingsBilling /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="API keys & developer" desc="The dev-facing settings page. Keys, webhooks, rate limits — keyboard-shortcut hints throughout.">
          <Frame url="voicewire.ai/settings/api" theme="dark" tall><SettingsAPI /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

function SettingsSectioned() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs"><Icon name="settings" size={14} /> <span className="now">Settings</span></div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 28, padding: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <SettingsNavSection title="Account">
              <SettingsNavItem icon="user" label="Profile" active />
              <SettingsNavItem icon="bell" label="Notifications" />
              <SettingsNavItem icon="key-round" label="Password" />
            </SettingsNavSection>
            <SettingsNavSection title="Workspace">
              <SettingsNavItem icon="building" label="General" />
              <SettingsNavItem icon="users" label="Team & roles" />
              <SettingsNavItem icon="phone" label="Phone numbers" />
              <SettingsNavItem icon="link" label="Integrations" />
            </SettingsNavSection>
            <SettingsNavSection title="Developer">
              <SettingsNavItem icon="code" label="API keys" />
              <SettingsNavItem icon="webhook" label="Webhooks" />
            </SettingsNavSection>
            <SettingsNavSection title="Billing">
              <SettingsNavItem icon="credit-card" label="Plan" />
              <SettingsNavItem icon="receipt" label="Invoices" />
            </SettingsNavSection>
          </div>

          <div style={{ overflow: 'hidden' }}>
            <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Profile</h2>
                <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>This is how the rest of your team will see you.</p>
              </div>

              <SettingsCard title="Photo" desc="Square images work best. Max 4MB.">
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--bg-surface-2)', border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontSize: 22, color: 'var(--fg-soft)', fontWeight: 600 }}>AC</div>
                  <button className="btn btn--secondary btn--sm">Upload</button>
                  <button className="btn btn--ghost btn--sm">Remove</button>
                </div>
              </SettingsCard>

              <SettingsCard title="Name" desc="Used on shared links and emails.">
                <input className="input" defaultValue="Alex Chen" />
              </SettingsCard>

              <SettingsCard title="Email" desc="We'll send call summaries here.">
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="input" defaultValue="alex@acme.com" style={{ flex: 1 }} />
                  <button className="btn btn--secondary">Change</button>
                </div>
              </SettingsCard>

              <SettingsCard title="Timezone" desc="So your calls are scheduled at the right time.">
                {Select({ value: 'America/Los_Angeles (PT)' })}
              </SettingsCard>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 4 }}>
                <button className="btn btn--ghost">Cancel</button>
                <button className="btn btn--primary">Save changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsNavSection({ title, children }: any) {
  return (
    <>
      <div className="eyebrow" style={{ fontSize: 10, padding: '12px 8px 6px' }}>{title}</div>
      {children}
    </>
  );
}

function SettingsNavItem({ icon, label, active }: any) {
  return (
    <div className="nav-item" aria-current={active ? 'page' : undefined}>
      <Icon name={icon} />
      {label}
    </div>
  );
}

function SettingsCard({ title, desc, children }: any) {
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

// ----------------------------------------------------------------------------
// V2 — Billing
// ----------------------------------------------------------------------------
function SettingsBilling() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="settings" size={14} /> Settings <Icon name="chevron-right" size={12} />
            <span className="now">Billing</span>
          </div>
          <button className="btn btn--secondary btn--sm"><Icon name="download" size={12} /> Invoices</button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Plan & usage</h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>You're on <strong style={{ color: 'var(--brass)' }}>Studio</strong> · renews Jun 14.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            <PlanCard name="Solo" price="49" features={['1 agent', '500 mins / mo', 'CSV upload', 'Email support']} />
            <PlanCard name="Studio" price="299" features={['10 agents', '5,000 mins / mo', 'CRM integrations', 'Live patch', 'Priority support']} current />
            <PlanCard name="Floor" price="Custom" features={['Unlimited agents', 'Volume minutes', 'SSO + audit log', 'Dedicated AM', 'On-prem option']} />
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Usage this period</h3>
                <div style={{ fontSize: 11.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>May 14 – Jun 14 · 19 days remaining</div>
              </div>
              <button className="btn btn--secondary btn--sm">Buy more minutes</button>
            </div>
            <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
              <UsageBar label="Voice minutes" used={3742} cap={5000} unit="min" />
              <UsageBar label="Active agents" used={4} cap={10} unit="" />
              <UsageBar label="Phone numbers" used={3} cap={5} unit="" />
            </div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <h3 style={{ fontSize: 14.5, fontWeight: 600, margin: 0 }}>Recent invoices</h3>
            </div>
            <div>
              <InvoiceRow date="May 14, 2026" amount="$299.00" status="paid" />
              <InvoiceRow date="Apr 14, 2026" amount="$299.00" status="paid" />
              <InvoiceRow date="Mar 14, 2026" amount="$299.00" status="paid" />
              <InvoiceRow date="Feb 14, 2026" amount="$49.00" status="paid" note="Upgraded mid-period" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlanCard({ name, price, features, current }: any) {
  return (
    <div className="card" style={{
      padding: 20, display: 'flex', flexDirection: 'column', gap: 14,
      borderColor: current ? 'rgba(217,176,104,0.4)' : undefined,
      background: current ? 'var(--brass-soft)' : undefined,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: current ? 'var(--brass)' : 'var(--fg)' }}>{name}</h3>
        {current && <span className="badge badge--brass">CURRENT</span>}
      </div>
      <div>
        {price === 'Custom' ? (
          <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--fg)' }}>Custom</div>
        ) : (
          <div style={{ alignItems: 'baseline', display: 'flex', gap: 4 }}>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>$</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--fg)' }}>{price}</span>
            <span style={{ fontSize: 12, color: 'var(--fg-muted)', alignSelf: 'flex-end', marginBottom: 6 }}>/mo</span>
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {features.map(f => (
          <div key={f} style={{ display: 'flex', gap: 8, fontSize: 12.5, color: 'var(--fg-soft)' }}>
            <Icon name="check" size={13} style={{ color: 'var(--status-qualified)', marginTop: 2 }} />
            {f}
          </div>
        ))}
      </div>
      <button className={current ? 'btn btn--secondary' : 'btn btn--primary'} style={{ width: '100%', justifyContent: 'center' }}>
        {current ? 'Manage plan' : (price === 'Custom' ? 'Contact sales' : 'Upgrade')}
      </button>
    </div>
  );
}

function UsageBar({ label, used, cap, unit }: any) {
  const pct = Math.min((used / cap) * 100, 100);
  const warning = pct > 80;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <span style={{ fontSize: 12.5, color: 'var(--fg-soft)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>
          <span style={{ color: 'var(--fg)', fontWeight: 600 }}>{used.toLocaleString()}</span> / {cap.toLocaleString()} {unit}
        </span>
      </div>
      <div style={{ height: 6, background: 'var(--bg-muted)', borderRadius: 999, overflow: 'hidden', border: '1px solid var(--border)' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: warning ? 'var(--status-warm)' : 'var(--teal)', borderRadius: 999 }}></div>
      </div>
    </div>
  );
}

function InvoiceRow({ date, amount, status, note }: any) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px 30px', gap: 16, padding: '12px 20px', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{date}</div>
        {note && <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{note}</div>}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg)' }}>{amount}</div>
      <span className="badge badge--green">PAID</span>
      <button className="btn btn--icon btn--sm btn--ghost"><Icon name="download" size={14} /></button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — API / developer
// ----------------------------------------------------------------------------
function SettingsAPI() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr' }}>
      {BuilderSidebar()}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="settings" size={14} /> Settings <Icon name="chevron-right" size={12} />
            <span className="now">API keys</span>
          </div>
          <button className="btn btn--primary btn--sm"><Icon name="plus" size={12} /> Create key</button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 28, maxWidth: 880, width: '100%' }}>
          <div style={{ marginBottom: 22 }}>
            <h2 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>API keys</h2>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', margin: '4px 0 0' }}>
              Authenticate requests from your backend. <a href="#" style={{ color: 'var(--teal)' }}>Read the docs →</a>
            </p>
          </div>

          <div className="card" style={{ padding: 0, marginBottom: 22 }}>
            <ApiKeyRow name="Production" key_="vw_live_•••••••••••••••e7f3" created="Mar 14, 2026" lastUsed="2 min ago" />
            <ApiKeyRow name="Staging" key_="vw_test_•••••••••••••••0021" created="Mar 14, 2026" lastUsed="3h ago" />
            <ApiKeyRow name="Local dev" key_="vw_test_•••••••••••••••aa42" created="Apr 02, 2026" lastUsed="2d ago" />
          </div>

          <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', margin: '0 0 4px' }}>Webhooks</h3>
          <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: '0 0 14px' }}>POST events to your endpoint as calls happen.</p>

          <div className="card" style={{ padding: 0 }}>
            <WebhookRow url="https://api.acme.com/voicewire/events" events={['call.started', 'call.ended', 'lead.hot']} />
            <WebhookRow url="https://hooks.zapier.com/hooks/catch/12881/x9hk32" events={['lead.qualified']} />
          </div>

          <div style={{ marginTop: 22, padding: 16, border: '1px solid var(--border)', borderRadius: 10, background: 'var(--bg-muted)', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Icon name="terminal" size={18} style={{ color: 'var(--fg-muted)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>Try it from your terminal</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-muted)', marginTop: 4 }}>
                curl -X POST https://api.voicewire.ai/v1/calls -H "Authorization: Bearer vw_live_•••"
              </div>
            </div>
            <button className="btn btn--secondary btn--sm"><Icon name="copy" size={12} /> Copy</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiKeyRow({ name, key_, created, lastUsed }: any) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 130px 110px 60px', gap: 18, padding: '14px 18px', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>{name}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-soft)' }}>{key_}</div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{created}</div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>{lastUsed}</div>
      <div style={{ display: 'flex', gap: 4 }}>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="copy" size={13} /></button>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="trash-2" size={13} /></button>
      </div>
    </div>
  );
}

function WebhookRow({ url, events }: any) {
  return (
    <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg)', marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{url}</div>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {events.map(e => <span key={e} className="badge">{e}</span>)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="btn btn--icon btn--sm btn--ghost"><Icon name="edit-3" size={13} /></button>
          <button className="btn btn--icon btn--sm btn--ghost"><Icon name="trash-2" size={13} /></button>
        </div>
      </div>
    </div>
  );
}
