import { useMemo, useState } from 'react';
import { Icon, BrandMark } from '../lib/Frame';
import { GlowSurface, GLOW } from './glowcard';
import { CubeField } from './cubefield';
import { SplineScene } from './spline';

interface Props {
  onAuthed: (user: { name: string; email: string }) => void;
}

function readTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.frameTheme === 'light' ? 'light' : 'dark';
}

function flipTheme() {
  const next = readTheme() === 'dark' ? 'light' : 'dark';
  if (next === 'light') document.documentElement.dataset.frameTheme = 'light';
  else delete document.documentElement.dataset.frameTheme;
  try { localStorage.setItem('vw.theme', next); } catch {}
}

type Step = 'email' | 'verify';

// Deterministic dev creds based on email so we can render them on-screen for the demo.
function makeCreds(email: string) {
  let h = 0;
  for (let i = 0; i < email.length; i++) h = (h * 31 + email.charCodeAt(i)) | 0;
  const otp = String(Math.abs(h) % 1_000_000).padStart(6, '0');
  const tail = String((Math.abs(h) >> 4) % 10_000).padStart(4, '0');
  const password = `vw-demo-${tail}`;
  return { otp, password };
}

function nameFromEmail(email: string) {
  const base = email.split('@')[0] || 'You';
  return base
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(' ');
}

export function AuthFlow({ onAuthed }: Props) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('alex@acme.com');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>(readTheme);

  const creds = useMemo(() => makeCreds(email.toLowerCase().trim()), [email]);

  function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('That doesn’t look like a valid email.');
      return;
    }
    setStep('verify');
  }

  function submitVerify(e: React.FormEvent) {
    e.preventDefault();
    if (password.trim() !== creds.password) {
      setError('Wrong password. Use the one shown in the dev panel.');
      return;
    }
    if (otp.replace(/\s/g, '') !== creds.otp) {
      setError('Wrong OTP. Use the 6-digit code in the dev panel.');
      return;
    }
    onAuthed({ name: nameFromEmail(email), email: email.trim() });
  }

  return (
    <div className="app" style={{ background: 'var(--bg)', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Spline 3D backdrop — interactive cube field. Falls back to the CSS field while loading. */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <SplineScene
          url="https://prod.spline.design/Slk6b8kz3LRlKiyk/scene.splinecode"
          fallback={(
            <CubeField
              density={180}
              accentColor="#1FD5F9"
              background={theme === 'dark' ? '#0A0B0C' : '#FAFAFA'}
              parallax
            />
          )}
        />
      </div>
      {/* Tone-matching scrim so the form still feels grounded. */}
      <div
        aria-hidden
        style={{
          position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: theme === 'dark'
            ? 'radial-gradient(ellipse at center, rgba(10,11,12,0.55) 0%, rgba(10,11,12,0.85) 75%)'
            : 'radial-gradient(ellipse at center, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.92) 75%)',
        }}
      />
      <button
        type="button"
        className="btn btn--secondary btn--icon btn--sm"
        onClick={() => { flipTheme(); setTheme(readTheme()); }}
        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        style={{ position: 'absolute', top: 18, right: 18, zIndex: 10 }}
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={14} />
      </button>
      <div style={{ position: 'relative', zIndex: 1, display: 'grid', placeItems: 'center', padding: '48px 24px', minHeight: '100vh' }}>
        <div style={{ width: 420, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <BrandMark size={36} />
            <div style={{ textAlign: 'center' }}>
              <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>
                {step === 'email' ? 'Welcome back' : 'Verify it’s you'}
              </h1>
              <p style={{ fontSize: 13.5, color: 'var(--fg-muted)', marginTop: 6 }}>
                {step === 'email'
                  ? 'Sign in to your VoiceWire workspace.'
                  : 'Enter the password and 6-digit code below.'}
              </p>
            </div>
          </div>

          {step === 'email' ? (
            <form className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={submitEmail}>
              <div>
                <label className="label">Work email</label>
                <input
                  className="input"
                  type="email"
                  autoFocus
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {error && <ErrorLine text={error} />}

              <button className="btn btn--primary" type="submit" style={{ width: '100%', justifyContent: 'center', height: 40, marginTop: 4 }}>
                Continue <Icon name="arrow-right" size={14} />
              </button>
            </form>
          ) : (
            <form className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={submitVerify}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontSize: 12.5, color: 'var(--fg-muted)' }}>Signing in as</div>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setStep('email'); setError(''); setPassword(''); setOtp(''); }}>
                  Change
                </button>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--fg)' }}>{email}</div>

              <div>
                <label className="label">Password</label>
                <input
                  className="input"
                  type="password"
                  autoFocus
                  autoComplete="off"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Paste from dev panel"
                />
              </div>

              <div>
                <label className="label">One-time code</label>
                <input
                  className="input"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="off"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="6-digit code"
                  style={{ fontFamily: 'var(--font-mono)', letterSpacing: '0.3em', textAlign: 'center', fontSize: 16 }}
                />
              </div>

              {error && <ErrorLine text={error} />}

              <button className="btn btn--primary" type="submit" style={{ width: '100%', justifyContent: 'center', height: 40, marginTop: 4 }}>
                Sign in <Icon name="arrow-right" size={14} />
              </button>
            </form>
          )}

          <DevPanel email={email} password={creds.password} otp={creds.otp} active={step === 'verify'} />
        </div>
      </div>
    </div>
  );
}

function ErrorLine({ text }: { text: string }) {
  return (
    <div style={{
      fontSize: 12, color: 'var(--status-hot)',
      background: 'var(--status-hot-soft)',
      border: '1px solid rgba(255,92,92,0.25)',
      borderRadius: 6, padding: '8px 10px',
      display: 'flex', alignItems: 'center', gap: 8,
    }}>
      <Icon name="info" size={13} /> {text}
    </div>
  );
}

function DevPanel({ email, password, otp, active }: { email: string; password: string; otp: string; active: boolean }) {
  function copy(v: string) {
    if (navigator.clipboard) navigator.clipboard.writeText(v).catch(() => {});
  }
  return (
    <GlowSurface
      gradient={GLOW.studio}
      glowOpacity={active ? 0.55 : 0.3}
      glowBlur={active ? 40 : 28}
      borderRadius={20}
      borderWidth={5}
    >
      <div style={{
        padding: 16,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="terminal" size={13} style={{ color: 'var(--teal)' }} />
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.18em',
            textTransform: 'uppercase', fontWeight: 600, color: 'var(--teal)',
          }}>// dev panel · demo creds</span>
          <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--fg-muted)' }}>
            {active ? 'paste below to sign in' : 'continue to see creds'}
          </span>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', lineHeight: 1.5 }}>
          These are generated from <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>{email || '—'}</span> so anyone can sign in. In a real app you'd email the OTP.
        </div>
        <CredRow label="Password" value={password} onCopy={() => copy(password)} />
        <CredRow label="OTP" value={otp} mono onCopy={() => copy(otp)} />
      </div>
    </GlowSurface>
  );
}

function CredRow({ label, value, mono, onCopy }: { label: string; value: string; mono?: boolean; onCopy: () => void }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 10px', background: 'var(--bg-surface)',
      border: '1px solid var(--border)', borderRadius: 6,
    }}>
      <span className="eyebrow" style={{ fontSize: 10, width: 70 }}>{label}</span>
      <span style={{
        flex: 1, fontFamily: 'var(--font-mono)',
        fontSize: mono ? 15 : 13,
        color: 'var(--fg)',
        letterSpacing: mono ? '0.2em' : 0,
      }}>{value}</span>
      <button type="button" className="btn btn--ghost btn--sm btn--icon" onClick={onCopy} title="Copy">
        <Icon name="copy" size={12} />
      </button>
    </div>
  );
}
