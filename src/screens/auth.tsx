import { Icon, Frame, VariantBlock, BrandMark, BrandLockup, Avatar } from '../lib/Frame';

export function AuthScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">Sign in & sign up</h2>
          <p className="blurb">Centered card, minimal — four directions on the same primitive. Light variants included on the last two so you can compare both themes.</p>
        </div>
        <div className="right">
          <span className="eyebrow" style={{ color: 'var(--fg-faint)' }}>4 variants</span>
        </div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Classic centered" desc="Quiet card on the page surface. Social logins above, email/password below. The conservative pick — looks like Linear, Vercel, shadcn examples.">
          <Frame url="voicewire.ai/signin" theme="dark"><AuthClassic mode="signin" /></Frame>
        </VariantBlock>
        <VariantBlock num="02" name="Split with brand panel" desc="Card on the right, brand/marquee panel on the left. Same centered form but with breathing room and a quote pulled from the manifesto voice.">
          <Frame url="voicewire.ai/signup" theme="dark"><AuthSplit mode="signup" /></Frame>
        </VariantBlock>
        <VariantBlock num="03" name="Magic link first" desc="Inverts the hierarchy — single email field as the primary path, password tucked behind a disclosure. Modern, very few inputs.">
          <Frame url="voicewire.ai/signin" theme="dark"><AuthMagic /></Frame>
        </VariantBlock>
        <VariantBlock num="04" name="Light theme — classic" desc="Same as Variant 1, light mode. Use this to gut-check both themes before committing.">
          <Frame url="voicewire.ai/signin" theme="light"><AuthClassic mode="signin" /></Frame>
        </VariantBlock>
      </div>
    </>
  );
}

// ============================================================================
// VARIANT 1 — Classic centered card
// ============================================================================
function AuthClassic({ mode = 'signin' }: any) {
  const isSignup = mode === 'signup';
  return (
    <div style={{ height: '100%', display: 'grid', placeItems: 'center', padding: 32 }}>
      <div style={{ width: 380, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <BrandMark size={36} />
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: 'var(--fg)' }}>
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 6 }}>
              {isSignup ? 'Start building voice agents in minutes.' : 'Sign in to your VoiceWire workspace.'}
            </p>
          </div>
        </div>

        <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <button className="btn btn--secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <Icon name="github" size={15} /> Continue with GitHub
          </button>
          <button className="btn btn--secondary" style={{ width: '100%', justifyContent: 'center' }}>
            <svg width="15" height="15" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" opacity=".7"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.42 3.44 1.18 4.93l3.66-2.84z" opacity=".5"/></svg>
            Continue with Google
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg-faint)' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }}></div>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>or</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }}></div>
          </div>

          {isSignup && (
            <div>
              <label className="label">Full name</label>
              <input className="input" placeholder="Alex Chen" defaultValue="" />
            </div>
          )}
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@company.com" defaultValue="alex@acme.com" />
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <label className="label">Password</label>
              {!isSignup && <a href="#" style={{ fontSize: 12, color: 'var(--fg-muted)' }}>Forgot?</a>}
            </div>
            <input className="input" type="password" placeholder="••••••••••" defaultValue="••••••••" />
          </div>

          <button className="btn btn--primary" style={{ width: '100%', justifyContent: 'center', height: 40, marginTop: 4 }}>
            {isSignup ? 'Create account' : 'Sign in'}
          </button>
        </div>

        <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--fg-muted)' }}>
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <a href="#" style={{ color: 'var(--fg)', textDecoration: 'underline', textUnderlineOffset: 3 }}>
            {isSignup ? 'Sign in' : 'Sign up'}
          </a>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VARIANT 2 — Split with brand panel
// ============================================================================
function AuthSplit({ mode = 'signup' }: any) {
  const isSignup = mode === 'signup';
  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left brand panel */}
      <div style={{
        background: 'var(--bg-muted)',
        borderRight: '1px solid var(--border)',
        padding: 48,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
      }}>
        <BrandLockup />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 380 }}>
          <div className="eyebrow">// the pitch</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--fg)' }}>
            Two hundred calls.<br />
            Four warm leads.<br />
            <span style={{ color: 'var(--fg-muted)' }}>Done by 11&nbsp;a.m.</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', maxWidth: 340 }}>
            VoiceWire dials your cold list, qualifies who picks up, and patches the hot ones to you. You stay in your inbox.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <Avatar initials="MR" />
          <div>
            <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 500 }}>"Cut our SDR cost by 80%."</div>
            <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
              Mira R · VP Sales, Northwind
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div style={{ display: 'grid', placeItems: 'center', padding: 32 }}>
        <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0, color: 'var(--fg)' }}>
              {isSignup ? 'Create your account' : 'Sign in'}
            </h1>
            <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 6 }}>
              Free for 7 days. No card needed.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn--secondary" style={{ width: '100%', justifyContent: 'center' }}>
              Continue with Google
            </button>
            <button className="btn btn--secondary" style={{ width: '100%', justifyContent: 'center' }}>
              Continue with GitHub
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--fg-faint)' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }}></div>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>or with email</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }}></div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {isSignup && (
              <div>
                <label className="label">Work email</label>
                <input className="input" placeholder="alex@acme.com" />
              </div>
            )}
            {!isSignup && (
              <>
                <div>
                  <label className="label">Email</label>
                  <input className="input" defaultValue="alex@acme.com" />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input className="input" type="password" defaultValue="••••••••" />
                </div>
              </>
            )}
            <button className="btn btn--primary" style={{ width: '100%', justifyContent: 'center', height: 40 }}>
              {isSignup ? 'Continue →' : 'Sign in'}
            </button>
          </div>

          <div style={{ fontSize: 12, color: 'var(--fg-faint)', textAlign: 'center' }}>
            By continuing you agree to our <a href="#" style={{ color: 'var(--fg-muted)', textDecoration: 'underline', textUnderlineOffset: 2 }}>Terms</a> and <a href="#" style={{ color: 'var(--fg-muted)', textDecoration: 'underline', textUnderlineOffset: 2 }}>Privacy</a>.
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VARIANT 3 — Magic link first
// ============================================================================
function AuthMagic() {
  return (
    <div style={{ height: '100%', display: 'grid', placeItems: 'center', padding: 32, background: 'var(--bg)' }}>
      <div style={{ width: 420, display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BrandMark size={32} />
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em' }}>voicewire</span>
        </div>

        <div>
          <h1 style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.025em', margin: 0, lineHeight: 1.1, color: 'var(--fg)' }}>
            Sign in to <span style={{ color: 'var(--fg-muted)' }}>VoiceWire</span>
          </h1>
          <p style={{ fontSize: 14, color: 'var(--fg-muted)', marginTop: 10 }}>
            Enter your email — we'll send a one-time link. No passwords to forget.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <input className="input" placeholder="you@company.com" defaultValue="alex@acme.com" style={{ flex: 1, height: 44 }} />
            <button className="btn btn--primary" style={{ height: 44, padding: '0 20px' }}>
              Continue
              <Icon name="arrow-right" size={14} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn--secondary" style={{ flex: 1, justifyContent: 'center' }}>Google</button>
            <button className="btn btn--secondary" style={{ flex: 1, justifyContent: 'center' }}>GitHub</button>
            <button className="btn btn--secondary" style={{ flex: 1, justifyContent: 'center' }}>SSO</button>
          </div>
        </div>

        <div className="card" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <Icon name="info" size={16} style={{ color: 'var(--fg-muted)', marginTop: 2 }} />
          <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', lineHeight: 1.5 }}>
            Prefer passwords? <a href="#" style={{ color: 'var(--fg)', textDecoration: 'underline', textUnderlineOffset: 2 }}>Switch to email + password</a>.
            On a team plan? <a href="#" style={{ color: 'var(--fg)', textDecoration: 'underline', textUnderlineOffset: 2 }}>SAML SSO</a>.
          </div>
        </div>

        <div style={{ fontSize: 13, color: 'var(--fg-muted)' }}>
          New here? <a href="#" style={{ color: 'var(--fg)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Create an account</a>
        </div>
      </div>
    </div>
  );
}
