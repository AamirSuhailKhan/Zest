# Zest Design System & Verified Tokens

## 1. Palette & WCAG 2.2 AA Contrast Verification

All primary pairings were mathematically verified against WCAG 2.2 luminance (`>= 4.5:1` normal text, `>= 3.0:1` large display/UI components).

### Light Mode (Default Editorial Workspace)
| Token | Hex | Contrast Proof |
|---|---|---|
| `--background` | `#FAF9F5` | Warm Alabaster Paper canvas |
| `--surface` | `#FFFFFF` | Pure crisp card/panel |
| `--surface-muted` | `#F2EFE9` | Warm stone inset / incoming bubbles |
| `--border` | `#E5E0D8` | Warm hairline dividers |
| `--text-primary` | `#141413` | `17.50:1` on `#FAF9F5` |
| `--text-secondary` | `#52504C` | `7.64:1` on `#FAF9F5` |
| `--text-tertiary` | `#736E67` | Accessible muted labels / metadata |
| `--primary` (Zest) | `#C83E0E` | `5.06:1` white ink (`#FFFFFF`), `4.80:1` on `#FAF9F5` |
| `--primary-hover` | `#B8370B` | `5.85:1` white ink |
| `--primary-soft` | `#FFF1EC` | Soft tint (`#9E2B07` ink = `6.80:1`) |
| `--status-good` | `#0F7A53` | `5.34:1` white ink — reserved strictly for WhatsApp online/delivered/won states |

### Dark Mode (Obsidian Studio)
| Token | Hex | Contrast Proof |
|---|---|---|
| `--background` | `#0D0E10` | Obsidian Charcoal |
| `--surface` | `#141619` | Matte elevated surface |
| `--surface-muted` | `#1C1F24` | Muted panels / incoming bubbles |
| `--border` | `#282C32` | Subtle hairline contrast |
| `--text-primary` | `#F5F3EE` | `17.42:1` on `#0D0E10` |
| `--text-secondary` | `#A6A198` | `7.05:1` on `#141619` |
| `--primary` (Zest) | `#FF6B3D` | `6.83:1` against `#0D0E10` dark ink |
| `--primary-soft` | `#2A150E` | `#FF9673` ink = `8.14:1` |
| `--status-good` | `#34D399` | `10.05:1` on `#0D0E10` |

## 2. Typography Architecture
- **Display & Headings (`--font-display`)**: `Bricolage Grotesque` (weights 500–700, `-0.025em` tracking on hero, `1.08–1.15` line-height).
- **Interface & Body (`--font-sans`)**: `Plus Jakarta Sans` (weights 400–600, `14px` default UI size, `1.5` body line-height).
- **Monospace & Telemetry (`--font-mono`)**: `JetBrains Mono` (`tabular-nums` for rupee pricing `₹`, phone numbers, API keys, timestamps, and metrics).

## 3. Motion Choreography (`src/lib/motion.ts`)
- GPU-only properties (`transform`, `opacity`, hover color/border) — zero animated `width`, `height`, `top`, `left`.
- Application interactions (`DURATION.instant: 0.08s`, `fast: 0.15s`, `base: 0.24s`) never block agent work.
- Marketing sequences (`DURATION.slow: 0.4s`, `page: 0.6s`, `EASING.emphasizedOut`) illuminate product flows and customer journeys.
- Global `useReducedMotion()` collapses transforms into static/opacity transitions cleanly across marketing and CRM components.
