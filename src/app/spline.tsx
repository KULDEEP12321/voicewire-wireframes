// SplineScene — embeds a Spline 3D scene via the web-component viewer.
// We lazy-load the viewer script from unpkg on first mount so the bundle
// doesn't bloat. After the script registers `<spline-viewer>`, we render
// the custom element with the scene URL.
//
// Includes a fade-in once the viewer is ready and a static fallback while
// it loads so the layout doesn't pop.
//
// Usage:
//   <SplineScene url="https://prod.spline.design/.../scene.splinecode" />
//
// The user can interact with the scene (orbit, cursor lights) only on
// pointer-events: auto. Wrap the surrounding content in pointer-events: none
// + buttons with pointer-events: auto if you want clicks to pass through.

import { useEffect, useState, type CSSProperties } from 'react';

const VIEWER_SRC = 'https://unpkg.com/@splinetool/viewer@1.12.95/build/spline-viewer.js';

let scriptPromise: Promise<void> | null = null;
function loadSplineViewer(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (customElements.get('spline-viewer')) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector(`script[src="${VIEWER_SRC}"]`) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', reject);
      return;
    }
    const s = document.createElement('script');
    s.type = 'module';
    s.src = VIEWER_SRC;
    s.onload = () => resolve();
    s.onerror = (e) => reject(e);
    document.head.appendChild(s);
  });
  return scriptPromise;
}

interface SplineSceneProps {
  url: string;
  /** Optional fallback element rendered until the viewer loads. */
  fallback?: React.ReactNode;
  /** Style applied to the wrapper. */
  style?: CSSProperties;
  className?: string;
  /** Hide Spline's watermark badge with a small CSS hack. */
  hideLogo?: boolean;
}

export function SplineScene({
  url,
  fallback,
  style,
  className,
  hideLogo = true,
}: SplineSceneProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadSplineViewer()
      .then(() => { if (!cancelled) setReady(true); })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {/* Fallback layer — visible until the scene mounts. */}
      <div
        style={{
          position: 'absolute', inset: 0,
          opacity: ready ? 0 : 1,
          transition: 'opacity 500ms ease',
          pointerEvents: ready ? 'none' : 'auto',
        }}
      >
        {fallback ?? <div style={{ width: '100%', height: '100%', background: 'var(--bg)' }} />}
      </div>

      {ready && !failed && (
        <SplineElement url={url} hideLogo={hideLogo} />
      )}
    </div>
  );
}

// Wrap the custom element in a typed React component.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { url?: string; ['loading-anim-type']?: string },
        HTMLElement
      >;
    }
  }
}

function SplineElement({ url, hideLogo }: { url: string; hideLogo: boolean }) {
  return (
    <div
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        opacity: 0,
        animation: 'vw-spline-fade-in 600ms ease forwards',
        animationDelay: '100ms',
      }}
    >
      <spline-viewer
        url={url}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          background: 'transparent',
        }}
      />
      {hideLogo && (
        <style>{`
          /* Spline logo badge sits inside the custom element's shadow DOM,
             but its host can be reached via this attribute. */
          spline-viewer { --logo-display: none; }
          spline-viewer::part(logo) { display: none !important; }
        `}</style>
      )}
    </div>
  );
}
