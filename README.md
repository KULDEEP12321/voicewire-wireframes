# VoiceWire — Wireframe Explorer

Production React + Vite + TypeScript port of the voice agent dashboard wireframes.
**11 screens × ~33 variant layouts** for design review.

> ⚠️ This is a **visual mockup**, not a working app. All data is hardcoded, buttons
> don't do anything, no backend. The purpose is to compare design directions side
> by side before committing engineering time.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | `tsc --noEmit` + production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run TypeScript compiler in check-only mode |
| `npm run lint` | Run ESLint on `src/**/*.{ts,tsx}` |

## Production deploy

```bash
# Build the docker image
docker compose up --build

# Open http://localhost:8080
```

The image is multi-stage (~25 MB final): Node 20 builds, nginx serves the
static `dist/` with gzip, long-term cache on hashed assets, and a strict CSP.

---

## Project structure

```
voicewire-wireframes/
├── src/
│   ├── main.tsx             # Vite entry, mounts <App />
│   ├── App.tsx              # Tab shell host, hash routing
│   ├── styles/
│   │   ├── tokens.css       # Design system tokens (Relay palette, typography)
│   │   └── app.css          # Host shell, Frame chrome, variant block styles
│   ├── lib/
│   │   └── Frame.tsx        # Icon, Frame, VariantBlock, BrandMark,
│   │                        # Avatar, Sparkline, MiniBars, Waveform, Stat
│   └── screens/             # 11 screen modules, each containing 3-4 variants
│       ├── auth.tsx
│       ├── onboarding.tsx
│       ├── dashboard.tsx
│       ├── builder.tsx      # Also exports shared chat primitives
│       │                    # (ChipChoice, SystemMsg, UserMsg)
│       ├── agents.tsx
│       ├── calls.tsx
│       ├── inbox.tsx
│       ├── leads.tsx
│       ├── analytics.tsx
│       ├── settings.tsx
│       └── empty.tsx
├── public/
│   └── favicon.svg
├── index.html · vite.config.ts · tsconfig.json
├── Dockerfile · nginx.conf · docker-compose.yml
└── .github/workflows/ci.yml
```

---

## Design system

**Aesthetic:** dark, technical, product-forward. VAPI-style — near-black surfaces,
teal accent (`#1FD5F9`) for success and primary actions, JetBrains Mono for data.

**Type:** Geist (sans) + JetBrains Mono. Falls back to system if Google Fonts
is unreachable; design still reads cleanly.

**Tokens:** all colors, spacing, radii, shadows live in `src/styles/tokens.css`.
The Frame primitive cascades `data-frame-theme="dark|light"` so individual
variants can opt into light mode without touching app state.

---

## Adding a new screen

1. Add `src/screens/myscreen.tsx`, default-export a `MyScreen()` function.
2. Register it in `src/App.tsx` in the `TABS` array.
3. Use `<VariantBlock>` and `<Frame>` from `lib/Frame.tsx` to wrap each variant.

```tsx
import { Frame, VariantBlock } from '../lib/Frame';

export function MyScreen() {
  return (
    <>
      <div className="stage-header">
        <div>
          <h2 className="title">My screen</h2>
          <p className="blurb">Short description of the variants below.</p>
        </div>
      </div>
      <div className="variant-row">
        <VariantBlock num="01" name="Variant name" desc="What this variant explores.">
          <Frame url="voicewire.ai/myscreen" theme="dark">
            {/* your variant markup */}
          </Frame>
        </VariantBlock>
      </div>
    </>
  );
}
```

---

## What's next (after wireframe review)

1. **Pick one variant per screen** that survives review.
2. Replace hardcoded data with real fetches against a mocked API (MSW).
3. Build the NestJS backend (agents, calls, leads schema in Postgres).
4. Wire Vapi/Twilio integration (you already have this for CAGOS).
5. Add Socket.io for live call state and transcript streaming.

---

## License

Internal — not for distribution.
