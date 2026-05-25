// Video-background card — a brand-statement surface with an autoplaying,
// muted, looping video filling the card. Content stacks above on z-index 1.
//
// Pattern lifted from the Kresna footer-left card spec. Reusable across the
// app for any place that wants atmospheric background.
//
// Uses a couple of safe defaults:
//   - The video is fully self-rendering (autoplay, muted, loop, playsinline).
//   - An optional dim layer between the video and content keeps text legible
//     regardless of which frame the video is on.

import type { CSSProperties, ReactNode } from 'react';

interface VideoCardProps {
  src: string;
  /** Optional poster while the video loads. */
  poster?: string;
  /** Dim overlay opacity (0..1) sandwiched between video and content. */
  dim?: number;
  /** Optional solid tint overlay (e.g. brand color at low alpha). */
  tint?: string;
  borderRadius?: number;
  /** Pixel height — falls back to its content. */
  minHeight?: number;
  /** Inset padding around content. */
  padding?: number;
  /** Box shadow override. */
  shadow?: string;
  /** Wrapper style overrides. */
  style?: CSSProperties;
  className?: string;
  children?: ReactNode;
}

export function VideoCard({
  src,
  poster,
  dim = 0,
  tint,
  borderRadius = 28,
  minHeight,
  padding = 32,
  shadow = '0 12px 40px rgba(21, 76, 189, 0.25)',
  style,
  className,
  children,
}: VideoCardProps) {
  return (
    <div
      className={className}
      style={{
        position: 'relative',
        borderRadius,
        overflow: 'hidden',
        boxShadow: shadow,
        background: '#1e4fc0',
        minHeight,
        padding,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
      {dim > 0 && (
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: `rgba(0, 0, 0, ${dim})`,
            zIndex: 0, pointerEvents: 'none',
          }}
        />
      )}
      {tint && (
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: tint,
            zIndex: 0, pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}

export const KRESNA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4';
