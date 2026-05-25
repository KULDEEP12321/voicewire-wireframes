// Glow card primitive — dark surface, gradient-bordered, with a blurred
// gradient "glow" sitting behind it. Same recipe as the brief, factored so
// other parts of the app (KPIs, feature rows, dev panels) can reuse it.
//
// Three usage modes are exposed:
//   <FeatureCard ... />    — the canonical title/desc/icon card.
//   <GlowKpi ... />        — compact KPI tile that still glows.
//   <GlowSurface ... />    — bare glow+border wrapper for anything custom.
//
// Each accepts a `gradient` (CSS gradient string) and optional `delay`
// (seconds) for stagger-on-mount via motion/react.

import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  gradient: string;
  delay?: number;
  height?: number; // override card height (default 300, 260 on mobile)
}

export function FeatureCard({
  title, description, icon, gradient, delay = 0, height,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
      style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}
    >
      <GlowSurface gradient={gradient} height={height}>
        <div
          style={{
            width: '100%', height: '100%', padding: 28,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}
        >
          <div style={{ color: 'var(--fg)', opacity: 0.92 }}>{icon}</div>
          <div>
            <h3 style={{
              color: 'var(--fg)', fontWeight: 500, fontSize: 20, lineHeight: 1.2,
              letterSpacing: '-0.015em', margin: 0, marginBottom: 12,
            }}>
              {title}
            </h3>
            <p style={{
              color: 'var(--fg-muted)', fontSize: 14, lineHeight: 1.6, fontWeight: 400,
              margin: 0,
            }}>
              {description}
            </p>
          </div>
        </div>
      </GlowSurface>
    </motion.div>
  );
}

interface GlowSurfaceProps {
  gradient: string;
  children: ReactNode;
  /** Pixel height for the foreground card. The glow matches. */
  height?: number;
  borderWidth?: number;
  borderRadius?: number;
  /** Inner background — defaults to #1A1A1C to match the brief. */
  innerBg?: string;
  className?: string;
  style?: CSSProperties;
  /** Glow intensity 0..1. Default 0.6. */
  glowOpacity?: number;
  /** Glow blur radius in px. Default 45. */
  glowBlur?: number;
  maxWidth?: number;
}

export function GlowSurface({
  gradient, children,
  height,
  borderWidth = 8,
  borderRadius = 40,
  // Default tracks the theme: dark surface in dark mode, light surface in light mode.
  innerBg = 'var(--bg-surface)',
  glowOpacity = 0.6,
  glowBlur = 45,
  maxWidth,
  style,
}: GlowSurfaceProps) {
  // Height handling: default to spec (260 mobile / 300 desktop) via min-height
  // when unspecified. When set, it's exact.
  const explicit = height != null;
  return (
    <div
      style={{
        position: 'relative', width: '100%',
        maxWidth: maxWidth ?? '100%',
        ...style,
      }}
    >
      {/* Blurred glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          height: explicit ? height : undefined,
          minHeight: explicit ? undefined : 260,
          background: gradient,
          filter: `blur(${glowBlur}px)`,
          opacity: glowOpacity,
          borderRadius,
          pointerEvents: 'none',
        }}
      />
      {/* Foreground card with gradient border via background-clip */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: explicit ? height : undefined,
          minHeight: explicit ? undefined : 260,
          borderRadius,
          overflow: 'hidden',
          zIndex: 10,
          border: `${borderWidth}px solid transparent`,
          background: `linear-gradient(${innerBg}, ${innerBg}) padding-box, ${gradient} border-box`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Compact KPI tile — same glow recipe, smaller footprint, value-forward.
// ---------------------------------------------------------------------------

interface GlowKpiProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: 'positive' | 'negative' | 'muted';
  icon?: ReactNode;
  gradient: string;
  delay?: number;
  /** Optional secondary line under value (e.g. "this week"). */
  hint?: string;
}

export function GlowKpi({
  label, value, delta, deltaTone = 'positive', icon, gradient, delay = 0, hint,
}: GlowKpiProps) {
  const deltaColors = {
    positive: '#26E0C2',
    negative: '#FF5C5C',
    muted: '#9CA3AF',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
      style={{ position: 'relative' }}
    >
      <GlowSurface
        gradient={gradient}
        height={144}
        borderWidth={6}
        borderRadius={26}
        glowOpacity={0.5}
        glowBlur={36}
      >
        <div style={{
          width: '100%', height: '100%', padding: '18px 20px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--fg-muted)', fontWeight: 600,
            }}>{label}</span>
            {icon && <div style={{ color: 'var(--fg-soft)' }}>{icon}</div>}
          </div>
          <div>
            <div style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 38, lineHeight: 1,
              color: 'var(--fg)', letterSpacing: '-0.01em',
            }}>{value}</div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6, marginTop: 6,
              fontSize: 11.5, color: deltaColors[deltaTone],
              fontFamily: 'var(--font-mono)',
            }}>
              {delta && <span>{delta}</span>}
              {hint && <span style={{ color: 'var(--fg-faint)' }}>· {hint}</span>}
            </div>
          </div>
        </div>
      </GlowSurface>
    </motion.div>
  );
}

// Curated gradients — name them so the app's various sections share a vocabulary.
export const GLOW = {
  hardware: 'linear-gradient(137deg, #FF3D77 0%, #FFB1CE 45%, #FF9D3C 100%)',
  studio:   'linear-gradient(137deg, #FFFFFF 0%, #7DD3FC 45%, #06B6D4 100%)',
  motion:   'linear-gradient(137deg, #4361EE 0%, #E0AEFF 45%, #F72585 100%)',
  // Extra metric-coded gradients we pick up across KPI usages
  hot:      'linear-gradient(137deg, #FF3D77 0%, #FF7A5C 50%, #FF9D3C 100%)',
  cool:     'linear-gradient(137deg, #06B6D4 0%, #7DD3FC 50%, #4361EE 100%)',
  growth:   'linear-gradient(137deg, #26E0C2 0%, #7DD3FC 50%, #4361EE 100%)',
  warn:     'linear-gradient(137deg, #F5B544 0%, #FFB1CE 50%, #FF3D77 100%)',
  brass:    'linear-gradient(137deg, #B08332 0%, #D9B068 50%, #FFE2A8 100%)',
  iris:     'linear-gradient(137deg, #4361EE 0%, #E0AEFF 50%, #F72585 100%)',
} as const;
