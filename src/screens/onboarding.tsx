import { Fragment } from 'react';
import { Icon, Frame, VariantBlock, BrandLockup } from '../lib/Frame';
import { ChipChoice, SystemMsg, UserMsg } from './builder';

// ============================================================================
// ONBOARDING — conversational, multi-step
// User picked "Conversational (chat-driven onboarding, like the builder itself)"
// 3 takes on a conversational onboarding + a stepper-style for contrast.
// ============================================================================

export function OnboardingScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Onboarding</h2>
          <p className="blurb">Conversational onboarding — the same chat metaphor as the builder. Three takes on the layout + a stepper variant for comparison.</p>
        </div>
        <div className="right"><span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>4 variants</span></div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Centered chat — full-screen welcome" desc="Single column. Big headline, one-question-at-a-time chat below. No sidebar, no distractions. Feels like signing into a console.">
          <Frame url="voicewire.ai/onboarding" theme="dark"><OnboardingCentered /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Chat + workspace preview" desc="Conversation on the left, a live preview of the workspace being built on the right. Each answer fills the preview — payoff is visible.">
          <Frame url="voicewire.ai/onboarding" theme="dark"><OnboardingSplit /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Stepped wizard with chat on each step" desc="Top progress rail, content area per step, chat is the third step (building first agent). Most familiar pattern.">
          <Frame url="voicewire.ai/onboarding" theme="dark"><OnboardingStepped /></Frame>
        </VariantBlock>
        <VariantBlock num="04" name="Centered chat — light theme" desc="Variant 1 in light mode for comparison.">
          <Frame url="voicewire.ai/onboarding" theme="light"><OnboardingCentered /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

// ----------------------------------------------------------------------------
// V1 — Centered chat, full-screen
// ----------------------------------------------------------------------------
function OnboardingCentered() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <BrandLockup />
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>STEP 2 / 4</span>
          <button className="btn btn--ghost btn--sm">Skip setup</button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '20px 28px 40px', overflow: 'hidden' }}>
        <div style={{ width: 620, maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.025em', margin: 0, color: 'var(--fg)' }}>
              Let's set up your workspace.
            </h1>
            <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 8 }}>
              A few quick questions. Takes about 90 seconds.
            </p>
          </div>

          <ChatStream small />

          <div style={{ position: 'relative' }}>
            <input className="input" style={{ height: 48, paddingRight: 100, paddingLeft: 16, fontSize: 14 }} placeholder="Type your answer…" defaultValue="Cold outbound to SMB owners" />
            <button className="btn btn--teal btn--sm" style={{ position: 'absolute', top: 9, right: 9 }}>
              Send <Icon name="arrow-right" size={12} />
            </button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 11.5, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.16em' }}>
            <span className="kbd">↵</span> to send · <span className="kbd">esc</span> to skip
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatStream({ small = false }: any) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SystemMsg>Hey 👋 I'm Pipe, your setup assistant. What's the name of your workspace?</SystemMsg>
      <UserMsg>Acme Outbound</UserMsg>
      <SystemMsg>Got it — Acme Outbound. What kind of calls will your agents make?</SystemMsg>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-end' }}>
        <ChipChoice>Outbound sales</ChipChoice>
        <ChipChoice>Lead qualification</ChipChoice>
        <ChipChoice selected>Cold outreach</ChipChoice>
        <ChipChoice>Inbound support</ChipChoice>
        <ChipChoice>Surveys</ChipChoice>
      </div>
      <UserMsg>Cold outreach</UserMsg>
      <SystemMsg typing>Perfect. One more — who's your typical buyer?</SystemMsg>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V2 — Chat on left, workspace preview on right
// ----------------------------------------------------------------------------
function OnboardingSplit() {
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '420px 1fr', gridTemplateRows: '56px 1fr' }}>
      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', borderBottom: '1px solid var(--border)' }}>
        <BrandLockup />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <ProgressDots steps={4} current={2} />
          <button className="btn btn--ghost btn--sm">Skip</button>
        </div>
      </div>

      {/* chat left */}
      <div style={{ borderRight: '1px solid var(--border)', padding: 24, display: 'flex', flexDirection: 'column', gap: 18, overflow: 'hidden', background: 'var(--bg-muted)' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 6 }}>// step 2 of 4</div>
          <h3 style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.015em', margin: 0 }}>Tell me about your team</h3>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <SystemMsg>How many SDRs are on your team today?</SystemMsg>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' }}>
            <ChipChoice>Just me</ChipChoice>
            <ChipChoice selected>2-5</ChipChoice>
            <ChipChoice>6-20</ChipChoice>
            <ChipChoice>20+</ChipChoice>
          </div>
          <UserMsg>2-5</UserMsg>
          <SystemMsg>Where do your leads come from?</SystemMsg>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' }}>
            <ChipChoice>Apollo</ChipChoice>
            <ChipChoice selected>HubSpot</ChipChoice>
            <ChipChoice>CSV uploads</ChipChoice>
            <ChipChoice>ZoomInfo</ChipChoice>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <input className="input" style={{ paddingRight: 70 }} placeholder="Or type…" />
          <button className="btn btn--teal btn--sm btn--icon" style={{ position: 'absolute', top: 4, right: 4 }}>
            <Icon name="arrow-right" size={14} />
          </button>
        </div>
      </div>

      {/* preview right */}
      <div style={{ padding: 28, overflow: 'hidden', background: 'var(--bg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div className="eyebrow">// preview</div>
            <h3 style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em', margin: '4px 0 0' }}>Your workspace</h3>
          </div>
          <span className="badge badge--teal">building</span>
        </div>

        <div className="card" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-surface-2)', display: 'grid', placeItems: 'center', fontWeight: 700, color: 'var(--teal)' }}>A</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)' }}>Acme Outbound</div>
              <div style={{ fontSize: 12, color: 'var(--fg-muted)', fontFamily: 'var(--font-mono)' }}>acme-outbound.voicewire.ai</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <PreviewRow label="Team size" value="2-5 SDRs" filled />
            <PreviewRow label="CRM" value="HubSpot" filled />
            <PreviewRow label="Use case" value="Cold outreach" filled />
            <PreviewRow label="Buyer ICP" value="—" filled={false} />
            <PreviewRow label="Phone number" value="—" filled={false} />
            <PreviewRow label="First agent" value="—" filled={false} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="eyebrow" style={{ marginBottom: 4 }}>// up next</div>
          <UpNextRow num="3" label="Connect a phone number" />
          <UpNextRow num="4" label="Build your first agent" />
        </div>
      </div>
    </div>
  );
}

function PreviewRow({ label, value, filled }: any) {
  return (
    <div>
      <div style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--fg-faint)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13, color: filled ? 'var(--fg)' : 'var(--fg-faint)', fontWeight: filled ? 500 : 400 }}>{value}</div>
    </div>
  );
}

function UpNextRow({ num, label }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', border: '1px solid var(--border)', borderRadius: 'var(--r-shad)', background: 'var(--bg-surface)' }}>
      <div style={{ width: 22, height: 22, borderRadius: 999, border: '1px dashed var(--border-strong)', display: 'grid', placeItems: 'center', fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)' }}>{num}</div>
      <span style={{ fontSize: 13, color: 'var(--fg-muted)' }}>{label}</span>
    </div>
  );
}

function ProgressDots({ steps = 4, current = 1 }: any) {
  return (
    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      {Array.from({ length: steps }, (_, i) => (
        <div key={i} style={{
          width: i < current ? 22 : 6, height: 6, borderRadius: 999,
          background: i <= current ? 'var(--teal)' : 'var(--border-strong)',
          transition: 'all 200ms',
        }}></div>
      ))}
      <span style={{ marginLeft: 6, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-muted)' }}>{current}/{steps}</span>
    </div>
  );
}

// ----------------------------------------------------------------------------
// V3 — Stepped wizard
// ----------------------------------------------------------------------------
function OnboardingStepped() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 32px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <BrandLockup />
          <button className="btn btn--ghost btn--sm">Skip setup</button>
        </div>
        <StepRail current={2} steps={['Workspace', 'Connect data', 'Build agent', 'Test call']} />
      </div>

      <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: 32, overflow: 'hidden' }}>
        <div style={{ width: 760, maxWidth: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ textAlign: 'center' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>// step 3 of 4</div>
            <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.025em', margin: 0 }}>Build your first agent</h1>
            <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 10 }}>
              Answer a few questions. I'll spin up an agent you can test in the next step.
            </p>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 18px', borderBottom: '1px solid var(--border)', background: 'var(--bg-muted)' }}>
              <div className="live-dot"></div>
              <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--fg-soft)', fontWeight: 600 }}>Pipe is configuring</span>
              <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-faint)' }}>3 of 5 questions</span>
            </div>
            <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12, height: 320, overflow: 'hidden' }}>
              <SystemMsg>What should your agent do?</SystemMsg>
              <UserMsg>Qualify leads</UserMsg>
              <SystemMsg>Who's your typical caller?</SystemMsg>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-end' }}>
                <ChipChoice selected>Cold leads</ChipChoice>
                <ChipChoice>Existing customers</ChipChoice>
                <ChipChoice>Warm inbound</ChipChoice>
              </div>
              <UserMsg>Cold leads</UserMsg>
              <SystemMsg typing>Lead qualification — solid use case. What tone should your agent use?</SystemMsg>
            </div>
            <div style={{ padding: 14, borderTop: '1px solid var(--border)', background: 'var(--bg-muted)', display: 'flex', gap: 8 }}>
              <input className="input" style={{ flex: 1 }} placeholder="Type your answer…" />
              <button className="btn btn--primary">Continue</button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn--ghost"><Icon name="arrow-left" size={14} /> Back</button>
            <button className="btn btn--secondary">Skip this step</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export shared chat primitives to other screen files
Object.assign(window, { SystemMsg, UserMsg, ChipChoice, ProgressDots });

function StepRail({ steps = [], current = 0 }: any) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, maxWidth: 700, margin: '0 auto' }}>
      {steps.map((s, i) => (
        <Fragment key={i}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 999,
              background: i < current ? 'var(--teal)' : i === current ? 'var(--teal-soft)' : 'var(--bg-surface)',
              border: `1px solid ${i <= current ? 'rgba(31,213,249,0.4)' : 'var(--border-strong)'}`,
              color: i < current ? 'var(--bg)' : i === current ? 'var(--teal)' : 'var(--fg-faint)',
              display: 'grid', placeItems: 'center',
              fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-mono)',
            }}>{i < current ? '✓' : i + 1}</div>
            <span style={{ fontSize: 12.5, color: i <= current ? 'var(--fg)' : 'var(--fg-muted)', fontWeight: i === current ? 600 : 500 }}>{s}</span>
          </div>
          {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: i < current ? 'var(--teal)' : 'var(--border-strong)', margin: '0 16px' }}></div>}
        </Fragment>
      ))}
    </div>
  );
}
