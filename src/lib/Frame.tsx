/**
 * Shared design primitives for the wireframe explorer.
 *
 * Ports the original `lib/frame.jsx` (which used a global `window.lucide`
 * vanilla build) to a typed, ES-module form using `lucide-react`.
 *
 * Public surface — kept identical to the prototype so screen modules port
 * over without per-call rewrites:
 *   <Icon name="check" />
 *   <Frame url="..." theme="dark">{children}</Frame>
 *   <VariantBlock num="01" name="..." desc="...">{children}</VariantBlock>
 *   <BrandMark /> · <BrandLockup /> · <Avatar />
 *   <Sparkline /> · <MiniBars /> · <Waveform /> · <Stat />
 */

import {
  Archive, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight,
  BarChart3, Bookmark, Bot, Calendar, Check, CheckCheck, CheckCircle2,
  ChevronDown, ChevronRight, ChevronsUpDown, Circle, Command, Copy,
  CreditCard, Download, Edit3, Filter, FilterX, Flame, GitBranch,
  GitCompare, GitFork, Github, Headphones, Inbox, Info, Kanban,
  KeyRound, LayoutDashboard, LayoutGrid, List, Mail, Menu, Minimize2,
  Moon, MoreHorizontal, Pause, Phone, PhoneCall, PhoneIncoming, PhoneOff,
  PhoneOutgoing, Play, Plus, Radio, Redo2, Search, Settings, Share2,
  SlidersHorizontal, Square, Sun, Terminal, Trash2, TrendingUp, Undo2,
  Upload, UserCheck, UserPlus, Users, Volume2, X, Zap,
  type LucideIcon,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

// ---------------------------------------------------------------------------
// Icon — thin lucide-react wrapper with a kebab-case `name` API so the
// prototype's <Icon name="arrow-up-right" /> usage ports without edits.
//
// We register only the icons the screens actually use (tree-shake friendly).
// Unknown names fall back to a circle to avoid blank spots in the UI.
// ---------------------------------------------------------------------------

const ICONS: Record<string, LucideIcon> = {
  'archive': Archive,
  'arrow-down': ArrowDown,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  'bar-chart-3': BarChart3,
  'bookmark': Bookmark,
  'bot': Bot,
  'calendar': Calendar,
  'check': Check,
  'check-check': CheckCheck,
  'check-circle-2': CheckCircle2,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  'chevrons-up-down': ChevronsUpDown,
  'command': Command,
  'copy': Copy,
  'credit-card': CreditCard,
  'download': Download,
  'edit-3': Edit3,
  'filter': Filter,
  'filter-x': FilterX,
  'flame': Flame,
  'git-branch': GitBranch,
  'git-compare': GitCompare,
  'git-fork': GitFork,
  'github': Github,
  'headphones': Headphones,
  'inbox': Inbox,
  'info': Info,
  'kanban': Kanban,
  'key-round': KeyRound,
  'layout-dashboard': LayoutDashboard,
  'layout-grid': LayoutGrid,
  'list': List,
  'mail': Mail,
  'menu': Menu,
  'minimize-2': Minimize2,
  'moon': Moon,
  'sun': Sun,
  'more-horizontal': MoreHorizontal,
  'pause': Pause,
  'phone': Phone,
  'phone-call': PhoneCall,
  'phone-incoming': PhoneIncoming,
  'phone-off': PhoneOff,
  'phone-outgoing': PhoneOutgoing,
  'play': Play,
  'plus': Plus,
  'radio': Radio,
  'redo-2': Redo2,
  'search': Search,
  'settings': Settings,
  'share-2': Share2,
  'sliders-horizontal': SlidersHorizontal,
  'square': Square,
  'terminal': Terminal,
  'trash-2': Trash2,
  'trending-up': TrendingUp,
  'undo-2': Undo2,
  'upload': Upload,
  'user-check': UserCheck,
  'user-plus': UserPlus,
  'users': Users,
  'volume-2': Volume2,
  'x': X,
  'zap': Zap,
};

interface IconProps {
  name: string;
  size?: number;
  strokeWidth?: number;
  style?: CSSProperties;
  className?: string;
}

export function Icon({ name, size = 16, strokeWidth = 1.6, style, className }: IconProps) {
  const Component = ICONS[name] ?? Circle;
  return (
    <span
      className={`ico ${className ?? ''}`}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...style }}
    >
      <Component size={size} strokeWidth={strokeWidth} />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Frame — wireframe browser-chrome card. `theme` cascades via the
// `[data-frame-theme="light"]` selector defined in app.css.
// ---------------------------------------------------------------------------

export type FrameTheme = 'dark' | 'light';

interface FrameProps {
  url?: string;
  theme?: FrameTheme;
  tall?: boolean;
  short?: boolean;
  children?: ReactNode;
}

export function Frame({ url = 'voice.app', theme = 'dark', tall = false, short = false, children }: FrameProps) {
  return (
    <div className="frame" data-frame-theme={theme}>
      <div className="frame-chrome">
        <div className="frame-dots">
          <span /><span /><span />
        </div>
        <div className="frame-url">{url}</div>
        <div className="frame-theme-tag">{theme}</div>
      </div>
      <div
        className={[
          'frame-body',
          tall ? 'frame-body--tall' : '',
          short ? 'frame-body--short' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// VariantBlock — label header + Frame, used to lay out variant grids.
// ---------------------------------------------------------------------------

interface VariantBlockProps {
  num: string;
  name: string;
  desc: string;
  children?: ReactNode;
}

export function VariantBlock({ num, name, desc, children }: VariantBlockProps) {
  return (
    <div className="variant-block">
      <div className="variant-label">
        <div className="left">
          <div className="num">Variant {num}</div>
          <div className="name">{name}</div>
        </div>
        <div className="desc">{desc}</div>
      </div>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Brand marks — V monogram + lockup with text.
// ---------------------------------------------------------------------------

interface BrandMarkProps {
  size?: number;
  dot?: boolean;
}

export function BrandMark({ size = 28, dot = true }: BrandMarkProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div
        style={{
          width: size,
          height: size,
          background: 'var(--fg)',
          color: 'var(--bg)',
          borderRadius: 7,
          display: 'grid',
          placeItems: 'center',
          fontWeight: 700,
          fontSize: size * 0.45,
          letterSpacing: '-0.02em',
          position: 'relative',
        }}
      >
        V
        {dot && (
          <span
            style={{
              position: 'absolute',
              top: -2,
              right: -2,
              width: 7,
              height: 7,
              borderRadius: 999,
              background: 'var(--status-hot)',
              boxShadow: '0 0 6px var(--status-hot)',
            }}
          />
        )}
      </div>
    </div>
  );
}

interface BrandLockupProps {
  name?: string;
}

export function BrandLockup({ name = 'voicewire' }: BrandLockupProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <BrandMark />
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'var(--fg)',
        }}
      >
        {name}
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Avatar — round monogram badge.
// ---------------------------------------------------------------------------

interface AvatarProps {
  initials?: string;
  size?: number;
  color?: string;
}

export function Avatar({ initials = 'AC', size = 28, color = 'var(--teal)' }: AvatarProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: 'var(--bg-surface-2)',
        border: '1px solid var(--border-strong)',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: size * 0.36,
        color,
        fontWeight: 600,
      }}
    >
      {initials}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Charts — tiny deterministic SVGs for wireframe purposes. NOT analytical;
// they exist to give the design realistic mass without real data.
// ---------------------------------------------------------------------------

interface SparklineProps {
  width?: number;
  height?: number;
  color?: string;
  seed?: number;
}

export function Sparkline({ width = 120, height = 36, color = 'var(--teal)', seed = 1 }: SparklineProps) {
  const n = 24;
  const points: string[] = [];
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * width;
    const v =
      (Math.sin(i * 0.7 + seed) * 0.5 + 0.5) * 0.6 +
      (Math.cos(i * 0.3 + seed * 2) * 0.5 + 0.5) * 0.4;
    const y = height - (v * height * 0.85 + height * 0.075);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const d = `M ${points.join(' L ')}`;
  return (
    <svg width={width} height={height}>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface MiniBarsProps {
  width?: number;
  height?: number;
  color?: string;
  seed?: number;
  count?: number;
}

export function MiniBars({ width = 180, height = 50, color = 'var(--teal)', seed = 1, count = 14 }: MiniBarsProps) {
  const gap = 3;
  const bw = (width - gap * (count - 1)) / count;
  const bars: JSX.Element[] = [];
  for (let i = 0; i < count; i++) {
    const v =
      Math.abs(Math.sin(i * 0.9 + seed) * 0.5 + Math.cos(i * 0.4 + seed) * 0.5) * 0.85 + 0.1;
    const h = v * height;
    bars.push(<rect key={i} x={i * (bw + gap)} y={height - h} width={bw} height={h} fill={color} opacity={0.85} rx={1.5} />);
  }
  return <svg width={width} height={height}>{bars}</svg>;
}

interface WaveformProps {
  width?: number;
  height?: number;
  color?: string;
  bars?: number;
  active?: number;
}

export function Waveform({ width = 240, height = 40, color = 'var(--teal)', bars = 40, active = 0.6 }: WaveformProps) {
  const gap = 2;
  const bw = (width - gap * (bars - 1)) / bars;
  const items: JSX.Element[] = [];
  for (let i = 0; i < bars; i++) {
    const v = Math.abs(Math.sin(i * 0.45) * Math.cos(i * 0.18)) * 0.8 + 0.15;
    const h = v * height;
    const isActive = i / bars < active;
    items.push(
      <rect
        key={i}
        x={i * (bw + gap)}
        y={(height - h) / 2}
        width={bw}
        height={h}
        fill={isActive ? color : 'var(--border-strong)'}
        rx={1}
      />
    );
  }
  return <svg width={width} height={height}>{items}</svg>;
}

// ---------------------------------------------------------------------------
// Stat — single KPI block.
// ---------------------------------------------------------------------------

interface StatProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: 'green' | 'red' | 'muted';
}

export function Stat({ label, value, delta, deltaTone = 'green' }: StatProps) {
  const tones: Record<string, string> = {
    green: 'var(--status-qualified)',
    red: 'var(--status-hot)',
    muted: 'var(--fg-muted)',
  };
  return (
    <div
      style={{
        padding: '14px 16px',
        border: '1px solid var(--border)',
        borderRadius: 'var(--r-shad-lg)',
        background: 'var(--bg-surface)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10.5,
          color: 'var(--fg-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.16em',
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: 'var(--fg)',
          }}
        >
          {value}
        </div>
        {delta && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: tones[deltaTone] }}>
            {delta}
          </div>
        )}
      </div>
    </div>
  );
}
