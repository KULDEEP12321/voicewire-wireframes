import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface ToonhubItem {
  src: string;
  bg: string;
  panel: string;
  caption?: string;
}

// Default 4 figurines per the brief — used when callers don't pass items.
export const TOONHUB_IMAGES: ToonhubItem[] = [
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png', bg: '#F4845F', panel: '#F79B7F' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png', bg: '#6BBF7A', panel: '#85CC92' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png', bg: '#E882B4', panel: '#ED9DC4' },
  { src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png', bg: '#6EB5FF', panel: '#8DC4FF' },
];

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")";

interface HeroProps {
  items?: ToonhubItem[];
  activeIndex: number;
  onNavigate: (dir: 'next' | 'prev') => void;
  brandLabel?: string;
  ghostText?: string;
  titleText?: string;
  descText?: string;
  ctaText?: string;
  onCta?: () => void;
  /** Slot above the bottom-left text & nav. Use to add status badges or chips. */
  overlay?: ReactNode;
  /** Fixed-position content slot rendered above everything except the grain. */
  topRight?: ReactNode;
  /** CSS height for the hero stage (default '100vh'). Use 'calc(100vh - 56px)'
   *  when rendering below a sticky topbar so they fit on one screen. */
  height?: string;
}

export function ToonhubHero({
  items = TOONHUB_IMAGES,
  activeIndex,
  onNavigate,
  brandLabel = 'TOONHUB',
  ghostText = '3D SHAPE',
  titleText = 'TOONHUB FIGURINES',
  descText = 'The artwork is stunning, shipped fully prepared. The finish is a vision, the 3D craft is flawless. Many thanks! Wishing you the win. Order now.',
  ctaText = 'DISCOVER IT',
  onCta,
  overlay,
  topRight,
  height = '100vh',
}: HeroProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === 'undefined' ? false : window.innerWidth < 640
  );

  // Preload images on mount so the carousel transitions are smooth.
  const preloaded = useRef(false);
  useEffect(() => {
    if (preloaded.current) return;
    preloaded.current = true;
    items.forEach((it) => {
      const img = new Image();
      img.src = it.src;
    });
  }, [items]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const count = items.length || 1;
  const wrap = (i: number) => ((i % count) + count) % count;
  const roleFor = (i: number): 'center' | 'left' | 'right' | 'back' => {
    if (i === activeIndex) return 'center';
    if (i === wrap(activeIndex + count - 1)) return 'left';
    if (i === wrap(activeIndex + 1)) return 'right';
    return 'back';
  };

  const active = items[wrap(activeIndex)];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
        backgroundColor: active.bg,
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden' }}>
        {/* Grain */}
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 50,
            backgroundImage: GRAIN_SVG,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
            opacity: 0.4,
            mixBlendMode: 'overlay',
          }}
        />

        {/* Giant ghost text */}
        <div
          aria-hidden
          style={{
            position: 'absolute', left: 0, right: 0, top: '18%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none', userSelect: 'none', zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(90px, 28vw, 380px)',
              fontWeight: 900,
              color: '#fff',
              opacity: 1,
              lineHeight: 1,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            {ghostText}
          </span>
        </div>

        {/* Brand label top-left */}
        <div
          style={{
            position: 'absolute', top: 24, left: isMobile ? 16 : 32,
            zIndex: 60,
            fontSize: 12, fontWeight: 600, color: '#fff', opacity: 0.9,
            letterSpacing: '0.18em', textTransform: 'uppercase',
          }}
        >
          {brandLabel}
        </div>

        {/* Top-right slot (e.g. KPI chips) */}
        {topRight && (
          <div style={{ position: 'absolute', top: 18, right: isMobile ? 16 : 32, zIndex: 60 }}>
            {topRight}
          </div>
        )}

        {/* Carousel */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
          {items.map((it, i) => {
            const role = roleFor(i);
            const style = roleStyle(role, isMobile);
            return (
              <div
                key={it.src + i}
                style={{
                  position: 'absolute',
                  aspectRatio: '0.6 / 1',
                  transition:
                    'transform 650ms cubic-bezier(0.4, 0, 0.2, 1), filter 650ms cubic-bezier(0.4, 0, 0.2, 1), opacity 650ms cubic-bezier(0.4, 0, 0.2, 1), left 650ms cubic-bezier(0.4, 0, 0.2, 1)',
                  willChange: 'transform, filter, opacity',
                  ...style,
                }}
              >
                <img
                  src={it.src}
                  alt=""
                  draggable={false}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Optional center overlay (e.g. agent name + chips above the figurine) */}
        {overlay && (
          <div
            style={{
              position: 'absolute', inset: 0, zIndex: 30,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <div style={{ pointerEvents: 'auto', width: '100%' }}>{overlay}</div>
          </div>
        )}

        {/* Bottom-left text + nav */}
        <div
          style={{
            position: 'absolute',
            bottom: isMobile ? 24 : 80,
            left: isMobile ? 16 : 96,
            zIndex: 60,
            maxWidth: 320,
          }}
        >
          <p
            style={{
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              marginBottom: isMobile ? 8 : 12,
              fontSize: isMobile ? 16 : 22,
              color: '#fff', opacity: 0.95,
              margin: 0,
            }}
          >
            {titleText}
          </p>
          {!isMobile && (
            <p
              style={{
                fontSize: 14,
                color: '#fff', opacity: 0.85,
                lineHeight: 1.6,
                marginBottom: 20,
                marginTop: 12,
              }}
            >
              {descText}
            </p>
          )}
          <div style={{ display: 'flex', gap: 12, marginTop: isMobile ? 16 : 0 }}>
            <NavButton onClick={() => onNavigate('prev')} aria-label="Previous">
              <ArrowLeft size={26} strokeWidth={2.25} />
            </NavButton>
            <NavButton onClick={() => onNavigate('next')} aria-label="Next">
              <ArrowRight size={26} strokeWidth={2.25} />
            </NavButton>
          </div>
        </div>

        {/* Bottom-right CTA */}
        <a
          onClick={onCta}
          style={{
            position: 'absolute',
            bottom: isMobile ? 24 : 80,
            right: isMobile ? 16 : 40,
            zIndex: 60,
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(20px, 4vw, 56px)',
            fontWeight: 400,
            color: '#fff', opacity: 0.95,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            textTransform: 'uppercase',
            textDecoration: 'none',
            cursor: onCta ? 'pointer' : 'default',
            transition: 'opacity 200ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.95')}
        >
          {ctaText}
          <ArrowRight strokeWidth={2.25} style={{ width: isMobile ? 20 : 32, height: isMobile ? 20 : 32 }} />
        </a>
      </div>
    </div>
  );
}

function NavButton({
  onClick,
  children,
  ...rest
}: {
  onClick: () => void;
  children: ReactNode;
  ['aria-label']?: string;
}) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === 'undefined' ? false : window.innerWidth < 640
  );
  useEffect(() => {
    const onR = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onR);
    return () => window.removeEventListener('resize', onR);
  }, []);
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: isMobile ? 48 : 64,
        height: isMobile ? 48 : 64,
        borderRadius: 999,
        background: hover ? 'rgba(255,255,255,0.12)' : 'transparent',
        border: '2px solid #fff',
        color: '#fff',
        cursor: 'pointer',
        display: 'grid', placeItems: 'center',
        transition: 'transform 150ms ease, background-color 150ms ease',
        transform: hover ? 'scale(1.08)' : 'scale(1)',
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

function roleStyle(role: 'center' | 'left' | 'right' | 'back', isMobile: boolean): CSSProperties {
  switch (role) {
    case 'center':
      return {
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : 0,
      };
    case 'left':
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '20%' : '30%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
      };
    case 'right':
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '80%' : '70%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
      };
    case 'back':
    default:
      return {
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(4px)',
        opacity: 1,
        zIndex: 5,
        left: '50%',
        height: isMobile ? '13%' : '22%',
        bottom: isMobile ? '32%' : '12%',
      };
  }
}

// Convenience hook for any caller that wants the carousel-style state with
// a lock so animations don't pile up.
export function useToonhubCarousel(count: number, initial = 0) {
  const [activeIndex, setActiveIndex] = useState(initial);
  const lock = useRef(false);
  function navigate(dir: 'next' | 'prev') {
    if (lock.current) return;
    lock.current = true;
    setActiveIndex((prev) => (dir === 'next' ? (prev + 1) % count : (prev + count - 1) % count));
    setTimeout(() => { lock.current = false; }, 650);
  }
  return { activeIndex, setActiveIndex, navigate };
}
