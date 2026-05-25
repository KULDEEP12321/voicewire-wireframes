import { Icon, Frame, VariantBlock, BrandMark, BrandLockup, Avatar } from '../lib/Frame';

// ============================================================================
// AGENT BUILDER — chat-driven, modeled directly on the VAPI screenshots
// V1 is a close clone of the screenshot layout. V2-V4 are remixes.
// ============================================================================

export function BuilderScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Agent builder — chat-driven</h2>
          <p className="blurb">The centerpiece. Variant 1 is a close clone of the VAPI screenshots. Variants 2-4 remix the same primitives into different layouts so you can compare.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>4 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="VAPI replica — center chat + right config rail" desc="Logo top-left, chat conversation in the middle column, agent configuration sidebar on the right with step checklist and resolved field values. Closing CTAs at the bottom.">
          <Frame url="voicewire.ai/build/new" theme="dark" tall><BuilderVAPI /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="With app shell — sidebar nav + chat + config" desc="Same chat but inside the full app. Lets users navigate away mid-build and come back. The version you'd actually ship.">
          <Frame url="voicewire.ai/agents/new" theme="dark" tall><BuilderShell /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Config-first with chat sidekick" desc="Inverts the model — config form is the primary surface, chat sits in a collapsible drawer as a 'build with AI' affordance. For power users who want fields.">
          <Frame url="voicewire.ai/agents/new" theme="dark" tall><BuilderConfigFirst /></Frame>
        </VariantBlock>
        <VariantBlock num="04" name="VAPI replica — light theme" desc="Same as Variant 1 in light mode.">
          <Frame url="voicewire.ai/build/new" theme="light" tall><BuilderVAPI /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

// ----------------------------------------------------------------------------
// V1 — Close clone of the VAPI screenshots
// ----------------------------------------------------------------------------
function BuilderVAPI() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 360px', position: 'relative' }}>
      {/* logo top-left of frame */}
      <div style={{ position: 'absolute', top: 18, left: 22, zIndex: 2 }}>
        <BrandLockup />
      </div>

      {/* main chat column */}
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflow: 'hidden', padding: '60px 28px 16px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 600, maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <UserMsg2>I want to build an outbound voice agent. Ask me one question at a time to configure it.</UserMsg2>

            <QuestionCard label="What language(s) should the agent speak?" answer="English" />
            <AssistantText>Pick a language on the card to get started.</AssistantText>
            <AnswerChip>English</AnswerChip>

            <QuestionCard label="What should your agent do?" answer="Qualify leads" />
            <AssistantText>English it is!</AssistantText>
            <AnswerChip>Qualify leads</AnswerChip>

            <QuestionCard label="Who are the typical callers this agent will talk to?" answer="Cold leads" />
            <AssistantText>Lead qualification — solid use case.</AssistantText>
            <AnswerChip>Cold leads</AnswerChip>

            <QuestionCard label="What tone should the agent use?" answer="Professional" />

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <PipeAvatar />
              <div style={{ fontSize: 13.5, color: 'var(--fg-soft)' }}>Got it — tailoring for cold outbound leads.</div>
            </div>
            <AnswerChip>Professional</AnswerChip>

            <ApiCallRow />

            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <PipeAvatar />
              <div style={{ fontSize: 13.5, color: 'var(--fg)', lineHeight: 1.55 }}>
                Friendly and warm — great combo. Building your agent now.<br />
                <div style={{ marginTop: 10, padding: 12, background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.25)', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="check-circle-2" size={16} style={{ color: 'var(--teal)' }} />
                    <span style={{ fontWeight: 600 }}>Assistant created: Outbound Lead Qualifier</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)', paddingLeft: 24 }}>
                    Assistant ID: <span style={{ color: 'var(--fg-soft)' }}>dca7f177-8108-42c9-9aa4-7d81f11c577f</span>
                  </div>
                </div>
                <div style={{ marginTop: 10 }}>
                  Do you want me to <strong style={{ color: 'var(--fg)' }}>provision a phone number</strong> next (so you can start making outbound calls from VoiceWire)?
                </div>
              </div>
            </div>

            {/* typing */}
            <div style={{ display: 'flex', gap: 4, paddingLeft: 36 }}>
              <span style={{ width: 5, height: 5, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
              <span style={{ width: 5, height: 5, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
              <span style={{ width: 5, height: 5, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
            </div>
          </div>
        </div>

        {/* CTA buttons + input bar */}
        <div style={{ borderTop: '1px solid var(--border)', padding: 16, display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--bg)' }}>
          <div style={{ display: 'flex', gap: 8, maxWidth: 600, margin: '0 auto', width: '100%' }}>
            <button className="btn btn--secondary" style={{ flex: 1, justifyContent: 'center', height: 38, background: 'var(--teal-soft)', borderColor: 'rgba(31,213,249,0.25)', color: 'var(--teal)' }}>
              <Icon name="phone" size={14} /> Speak with your assistant
            </button>
            <button className="btn btn--secondary" style={{ flex: 1, justifyContent: 'center', height: 38, background: 'var(--teal-soft)', borderColor: 'rgba(31,213,249,0.25)', color: 'var(--teal)' }}>
              <Icon name="zap" size={14} /> View created assistant
            </button>
          </div>
          <div style={{ position: 'relative', maxWidth: 600, margin: '0 auto', width: '100%' }}>
            <input className="input" style={{ height: 44, paddingRight: 50 }} placeholder="Create a survey agent" />
            <button className="btn btn--icon btn--sm" style={{ position: 'absolute', right: 6, top: 8, background: 'var(--bg-surface-2)', borderColor: 'var(--border-strong)' }}>
              <Icon name="square" size={12} />
            </button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>
            <span className="kbd">↵</span> to send · <span className="kbd">⇧↵</span> for new line
          </div>
        </div>
      </div>

      {/* right config rail */}
      <ConfigRail />
    </div>
  );
}

function PipeAvatar({ size = 26 }: any) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 7,
      background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.3)',
      display: 'grid', placeItems: 'center', flexShrink: 0,
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M12 2 L4 8 L4 16 L12 22 L20 16 L20 8 Z" fill="none" stroke="var(--teal)" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.5" fill="var(--teal)" />
      </svg>
    </div>
  );
}

function UserMsg2({ children }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{
        background: 'var(--bg-surface-2)', border: '1px solid var(--border)',
        borderRadius: 10, padding: '10px 14px', fontSize: 13.5, color: 'var(--fg)',
        maxWidth: '78%', lineHeight: 1.5,
      }}>{children}</div>
    </div>
  );
}

function AssistantText({ children }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <PipeAvatar />
      <div style={{ fontSize: 13.5, color: 'var(--fg-soft)' }}>{children}</div>
    </div>
  );
}

function AnswerChip({ children }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <span style={{
        fontSize: 12.5,
        padding: '6px 14px',
        borderRadius: 999,
        background: 'var(--teal-soft)',
        color: 'var(--teal)',
        border: '1px solid rgba(31,213,249,0.25)',
        fontWeight: 500,
      }}>{children}</span>
    </div>
  );
}

function QuestionCard({ label, answer }: any) {
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '14px 16px',
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ fontSize: 11.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <CheckDot />
        <span style={{ fontSize: 14, color: 'var(--fg)', fontWeight: 500 }}>{answer}</span>
      </div>
    </div>
  );
}

function CheckDot() {
  return (
    <div style={{
      width: 18, height: 18, borderRadius: 999,
      background: 'var(--teal)', display: 'grid', placeItems: 'center',
      flexShrink: 0,
    }}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
        <path d="M5 12 L10 17 L19 7" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function ApiCallRow() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 14px',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
    }}>
      <CheckDot />
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg)' }}>POST /assistant</span>
      <span className="badge badge--teal" style={{ background: 'var(--teal-soft)' }}>● Success</span>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 14, fontSize: 12, color: 'var(--fg-muted)' }}>
        <span style={{ cursor: 'pointer' }}>Request <Icon name="chevron-down" size={10} /></span>
        <span style={{ cursor: 'pointer' }}>Response <Icon name="chevron-down" size={10} /></span>
      </div>
    </div>
  );
}

function ConfigRail() {
  return (
    <div style={{
      borderLeft: '1px solid var(--border)',
      background: 'var(--bg-muted)',
      padding: '22px 22px',
      display: 'flex', flexDirection: 'column', gap: 20,
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', margin: 0 }}>Agent configuration</h3>
        <button className="btn btn--icon btn--sm btn--ghost"><Icon name="x" size={14} /></button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <ChecklistRow label="Language" status="done" />
        <ChecklistRow label="Task" status="done" />
        <ChecklistRow label="Callers" status="done" />
        <ChecklistRow label="Tone" status="done" />
        <ChecklistRow label="Building…" status="active" />
      </div>

      <div className="divider"></div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <ResolvedField label="Language" value="English" />
        <ResolvedField label="Task" value="Qualify leads" />
        <ResolvedField label="Role" value="Sales Development Representative" />
        <ResolvedField label="Callers" value="Cold leads" />
        <ResolvedField label="Tone" value="Professional" />
      </div>
    </div>
  );
}

function ChecklistRow({ label, status }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {status === 'done' && <CheckDot />}
      {status === 'active' && (
        <div style={{ width: 18, height: 18, borderRadius: 999, background: 'var(--teal-soft)', border: '1px solid var(--teal)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <div style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--teal)' }}></div>
        </div>
      )}
      {status === 'pending' && (
        <div style={{ width: 18, height: 18, borderRadius: 999, border: '1px dashed var(--border-strong)', flexShrink: 0 }}></div>
      )}
      <span style={{ fontSize: 13.5, color: status === 'pending' ? 'var(--fg-muted)' : 'var(--fg)', fontWeight: status === 'active' ? 600 : 500 }}>{label}</span>
    </div>
  );
}

function ResolvedField({ label, value }: any) {
  return (
    <div>
      <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13.5, color: 'var(--fg)', fontWeight: 500 }}>{value}</div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Full app shell (sidebar nav) + chat + config
// ----------------------------------------------------------------------------
function BuilderShell() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr 320px' }}>
      <BuilderSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="bot" size={14} /> Agents
            <Icon name="chevron-right" size={12} />
            <span className="now">New agent</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm">Save draft</button>
            <button className="btn btn--primary btn--sm">Deploy</button>
          </div>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 540, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <UserMsg2>Build an outbound voice agent for SaaS demos.</UserMsg2>
            <AssistantText>Got it. Quick questions to set it up:</AssistantText>
            <QuestionCard label="What's your product?" answer="VoiceWire — AI voice operator" />
            <AnswerChip>VoiceWire</AnswerChip>
            <QuestionCard label="Who's the buyer?" answer="VP of Sales at SMB" />
            <AnswerChip>VP Sales · SMB</AnswerChip>
            <QuestionCard label="Demo length?" answer="20 minutes" />
            <AssistantText typing>Good pace. One last thing — what tone fits your brand?</AssistantText>
          </div>
        </div>
        <div style={{ padding: 16, borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
          <div style={{ position: 'relative', maxWidth: 540, margin: '0 auto' }}>
            <input className="input" style={{ height: 42, paddingRight: 50 }} placeholder="Reply…" />
            <button className="btn btn--teal btn--icon btn--sm" style={{ position: 'absolute', right: 5, top: 6 }}>
              <Icon name="arrow-up" size={14} />
            </button>
          </div>
        </div>
      </div>
      <ConfigRail />
    </div>
  );
}

function BuilderSidebar() {
  return (
    <div className="sidebar">
      <div className="side-brand">
        <BrandMark size={26} dot={false} />
        <span className="label">voicewire</span>
      </div>
      <div className="nav-item"><Icon name="layout-dashboard" /> Dashboard</div>
      <div className="nav-item" aria-current="page"><Icon name="bot" /> Agents <span className="count">4</span></div>
      <div className="nav-item"><Icon name="phone" /> Calls <span className="count">128</span></div>
      <div className="nav-item"><Icon name="inbox" /> Inbox <span className="count">12</span></div>
      <div className="nav-item"><Icon name="users" /> Leads</div>
      <div className="nav-item"><Icon name="bar-chart-3" /> Analytics</div>
      <div className="nav-section-label">Workspace</div>
      <div className="nav-item"><Icon name="key-round" /> API keys</div>
      <div className="nav-item"><Icon name="credit-card" /> Billing</div>
      <div className="nav-item"><Icon name="settings" /> Settings</div>
      <div style={{ marginTop: 'auto', padding: 10, border: '1px solid var(--border)', borderRadius: 8, background: 'var(--bg-surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar initials="AC" size={26} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 12.5, color: 'var(--fg)', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Alex Chen</div>
            <div style={{ fontSize: 10.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>Acme Outbound</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Config-first, chat sidekick
// ----------------------------------------------------------------------------
function BuilderConfigFirst() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr 360px' }}>
      <BuilderSidebar />
      <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div className="topbar">
          <div className="crumbs">
            <Icon name="bot" size={14} /> Agents <Icon name="chevron-right" size={12} /> <span className="now">Outbound Lead Qualifier</span>
            <span className="badge badge--green" style={{ marginLeft: 8 }}>● live</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary btn--sm"><Icon name="play" size={12} /> Test call</button>
            <button className="btn btn--primary btn--sm">Save</button>
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 20 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Configuration</h2>
              <p style={{ fontSize: 13, color: 'var(--fg-muted)', margin: '4px 0 0' }}>Fine-tune every field. Or use the AI builder on the right.</p>
            </div>
            <div className="badge badge--ghost">5 sections · 14 fields</div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <ConfigSection title="Identity" desc="Who is this agent?">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <ConfigField label="Agent name"><input className="input" defaultValue="Outbound Lead Qualifier" /></ConfigField>
                <ConfigField label="Role"><input className="input" defaultValue="Sales Development Representative" /></ConfigField>
              </div>
            </ConfigSection>
            <ConfigSection title="Voice" desc="Pick how it sounds.">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
                <ConfigField label="Language"><Select value="English (US)" /></ConfigField>
                <ConfigField label="Voice"><Select value="Aria — warm, alto" /></ConfigField>
                <ConfigField label="Speaking rate"><input className="input" defaultValue="1.0x" /></ConfigField>
              </div>
            </ConfigSection>
            <ConfigSection title="Behavior" desc="Tone, persistence, fallbacks.">
              <ConfigField label="Tone">
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['Professional', 'Friendly', 'Direct', 'Consultative', 'Energetic'].map(t => <ChipChoice key={t} selected={t === 'Professional'}>{t}</ChipChoice>)}
                </div>
              </ConfigField>
            </ConfigSection>
          </div>
        </div>
      </div>

      {/* AI sidekick on the right */}
      <div style={{ borderLeft: '1px solid var(--border)', background: 'var(--bg-muted)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <PipeAvatar />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>Build with Pipe</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>AI configures the form</div>
          </div>
          <button className="btn btn--icon btn--sm btn--ghost" style={{ marginLeft: 'auto' }}><Icon name="minimize-2" size={14} /></button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SystemMsg>Want to set tone & prompt for SMB SaaS demos?</SystemMsg>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <ChipChoice>Yes, draft it</ChipChoice>
            <ChipChoice>Show prompt only</ChipChoice>
          </div>
          <SystemMsg>Or describe the agent in your own words.</SystemMsg>
        </div>
        <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
          <div style={{ position: 'relative' }}>
            <input className="input" placeholder="Ask Pipe…" style={{ paddingRight: 40 }} />
            <button className="btn btn--icon btn--sm" style={{ position: 'absolute', right: 4, top: 4, background: 'var(--teal)', color: 'var(--bg)', borderColor: 'transparent' }}>
              <Icon name="arrow-up" size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfigSection({ title, desc, children }: any) {
  return (
    <div style={{ padding: '20px 22px', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 600, letterSpacing: '-0.005em', margin: 0 }}>{title}</h3>
          <p style={{ fontSize: 12, color: 'var(--fg-muted)', margin: '2px 0 0' }}>{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function ConfigField({ label, children }: any) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

function Select({ value }: any) {
  return (
    <div style={{
      height: 38, padding: '0 12px',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--r-shad)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontSize: 13.5, color: 'var(--fg)',
    }}>
      {value}
      <Icon name="chevrons-up-down" size={13} style={{ color: 'var(--fg-muted)' }} />
    </div>
  );
}

// ----------------------------------------------------------------------------
// Shared chat primitives — used by builder.tsx AND onboarding.tsx.
// Originally these lived implicitly on the global scope in the Babel-in-browser
// prototype; ES modules require them to live somewhere and be explicitly
// imported. Builder is the natural home since it's the screen that drives
// the chat-style configuration experience.
// ----------------------------------------------------------------------------

function SystemMsg({ children, typing }: any) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ width: 24, height: 24, borderRadius: 6, background: 'var(--teal-soft)', border: '1px solid rgba(31,213,249,0.3)', display: 'grid', placeItems: 'center', flexShrink: 0, marginTop: 2 }}>
        <div style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--teal)' }}></div>
      </div>
      <div style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px 12px 12px 4px',
        padding: '10px 14px',
        fontSize: 13.5,
        color: 'var(--fg)',
        maxWidth: '78%',
        lineHeight: 1.5,
      }}>
        {children}
        {typing && <span style={{ display: 'inline-flex', gap: 3, marginLeft: 8, verticalAlign: 'middle' }}>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'var(--fg-muted)' }}></span>
        </span>}
      </div>
    </div>
  );
}

function UserMsg({ children }: any) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{
        background: 'var(--teal-soft)',
        border: '1px solid rgba(31,213,249,0.25)',
        borderRadius: '12px 12px 4px 12px',
        padding: '10px 14px',
        fontSize: 13.5,
        color: 'var(--fg)',
        maxWidth: '78%',
      }}>{children}</div>
    </div>
  );
}

function ChipChoice({ children, selected }: any) {
  return (
    <button style={{
      fontFamily: 'var(--font-sans)',
      fontSize: 12.5,
      padding: '6px 12px',
      borderRadius: 999,
      background: selected ? 'var(--teal-soft)' : 'transparent',
      color: selected ? 'var(--teal)' : 'var(--fg-soft)',
      border: `1px solid ${selected ? 'rgba(31,213,249,0.3)' : 'var(--border-strong)'}`,
      cursor: 'pointer',
    }}>{children}</button>
  );
}

// expose for cross-screen use
export { BuilderSidebar, PipeAvatar, ChipChoice, SystemMsg, UserMsg, Select, ConfigField, ConfigSection };
