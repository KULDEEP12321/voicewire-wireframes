// CubeField — a floating grid of dark, subtly-lit rectangular tiles in a
// pseudo-3D field. Pure CSS animation: each tile gets a deterministic
// jitter (position, size, opacity, animation delay, animation duration) so
// the field looks alive without re-render churn.
//
// Optional mouse parallax: the whole field tilts slightly toward the cursor
// so it feels interactive.
//
// Usage:
//   <CubeField accentColor="#26E0C2" density={140} parallax />
//
// Pair with a content overlay on z-index 1+; the cubes sit on z-index 0.

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

interface CubeFieldProps {
  /** Approximate number of cubes. Actual count depends on viewport. */
  density?: number;
  /** Color used for the rare "accent" tile glow. */
  accentColor?: string;
  /** Fraction of tiles that are accent-glowing (0..1). Default 0.012. */
  accentRate?: number;
  /** Enable cursor parallax tilt. */
  parallax?: boolean;
  /** Base tile size in px (will jitter ±25%). */
  tileSize?: number;
  /** Background fill behind the cubes (uses var(--bg) by default). */
  background?: string;
  style?: CSSProperties;
  className?: string;
  /** Optional seed so the random jitter is stable per instance. */
  seed?: number;
}

interface Tile {
  x: number;
  y: number;
  w: number;
  h: number;
  opacity: number;
  delay: number;
  duration: number;
  zTilt: number;
  isAccent: boolean;
  edge: 'top' | 'left' | 'br' | 'tr';
  hueShift: number;
}

// Deterministic pseudo-random so the field doesn't reshuffle on re-render.
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function CubeField({
  density = 120,
  accentColor = '#26E0C2',
  accentRate = 0.012,
  parallax = true,
  tileSize = 64,
  background = 'var(--bg)',
  style,
  className,
  seed = 7,
}: CubeFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Measure container to lay out the grid responsively.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setSize({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Mouse parallax.
  useEffect(() => {
    if (!parallax) return;
    const el = containerRef.current;
    if (!el) return;
    function onMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      setTilt({ x: dx, y: dy });
    }
    function onLeave() { setTilt({ x: 0, y: 0 }); }
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [parallax]);

  const tiles = useMemo<Tile[]>(() => {
    const rand = mulberry32(seed);
    const w = size.w || 800;
    const h = size.h || 400;
    // Snap density to grid resolution so cubes don't pile on top of each other.
    const cols = Math.max(8, Math.round(w / tileSize));
    const rows = Math.max(4, Math.round(h / tileSize));
    const max = Math.min(density, cols * rows);
    const cellW = w / cols;
    const cellH = h / rows;
    const positions = new Set<number>();
    while (positions.size < max) {
      positions.add(Math.floor(rand() * cols * rows));
    }
    const out: Tile[] = [];
    positions.forEach((idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const jitterX = (rand() - 0.5) * cellW * 0.4;
      const jitterY = (rand() - 0.5) * cellH * 0.4;
      const sizeJitter = 0.6 + rand() * 0.6;
      const tileW = cellW * sizeJitter * (0.7 + rand() * 0.6);
      const tileH = cellH * sizeJitter * (0.7 + rand() * 0.6);
      const edges: Tile['edge'][] = ['top', 'left', 'br', 'tr'];
      out.push({
        x: c * cellW + jitterX,
        y: r * cellH + jitterY,
        w: tileW,
        h: tileH,
        opacity: 0.45 + rand() * 0.45,
        delay: -rand() * 14,
        duration: 7 + rand() * 9,
        zTilt: rand() * 80 - 20,
        isAccent: rand() < accentRate,
        edge: edges[Math.floor(rand() * edges.length)],
        hueShift: (rand() - 0.5) * 8,
      });
    });
    return out;
  }, [size.w, size.h, density, tileSize, accentRate, seed]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background,
        perspective: 1400,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.y * -4}deg) rotateY(${tilt.x * 6}deg)`,
          transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {tiles.map((t, i) => (
          <CubeTile key={i} tile={t} accentColor={accentColor} />
        ))}
      </div>
      {/* Subtle vignette so edges fade out cleanly. */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.45) 100%)',
        }}
      />
    </div>
  );
}

function CubeTile({ tile, accentColor }: { tile: Tile; accentColor: string }) {
  // Subtle edge-highlight on one side of the tile gives a faux-3D facet.
  const edgeMap: Record<Tile['edge'], string> = {
    top:  `inset 0 1px 0 rgba(255,255,255,${tile.isAccent ? 0.32 : 0.06})`,
    left: `inset 1px 0 0 rgba(255,255,255,${tile.isAccent ? 0.32 : 0.06})`,
    br:   `inset -1px -1px 0 rgba(0,0,0,0.35)`,
    tr:   `inset 1px -1px 0 rgba(255,255,255,0.05), inset -1px 1px 0 rgba(0,0,0,0.3)`,
  };

  const baseShade = `hsl(220 6% ${10 + tile.hueShift}%)`;
  const baseShadeLight = `hsl(220 6% ${16 + tile.hueShift}%)`;

  return (
    <div
      className="vw-cube"
      style={{
        position: 'absolute',
        left: tile.x,
        top: tile.y,
        width: tile.w,
        height: tile.h,
        background: `linear-gradient(135deg, ${baseShade} 0%, ${baseShadeLight} 100%)`,
        opacity: tile.opacity,
        boxShadow: tile.isAccent
          ? `${edgeMap[tile.edge]}, 0 0 18px ${accentColor}, 0 0 4px ${accentColor}, 0 6px 18px rgba(0,0,0,0.4)`
          : `${edgeMap[tile.edge]}, 0 6px 18px rgba(0,0,0,0.45), 0 1px 3px rgba(0,0,0,0.4)`,
        outline: tile.isAccent ? `1px solid ${accentColor}` : '1px solid rgba(255,255,255,0.04)',
        outlineOffset: -1,
        borderRadius: 2,
        animation: `vw-cube-float ${tile.duration}s ease-in-out infinite`,
        animationDelay: `${tile.delay}s`,
        ['--z' as any]: `${tile.zTilt}px`,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    />
  );
}
