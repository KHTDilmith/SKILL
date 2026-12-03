# Art Direction, Sinhala Typography & Remotion Engineering Guide

> **ENGINEERING GOAL:** Keep every Remotion video — whether a 45-second `9:16` Short or a 5-minute `16:9` YouTube story — visually consistent in one cohesive, hand-crafted 2D Sri Lankan vector art style with accurate Sinhala Unicode rendering and zero character visual drift. Always verify actual font rendering, frames, and exports in the host Remotion project.
>
> **Current code status:** The character rig (`characters/CharacterSvg.tsx`) reads `characters/registry.json`, and `locations/SceneBackdrop.tsx` currently registers 5 of the 40 location components (`loc_01`, `loc_02`, `loc_04`, `loc_17`, `loc_19`). The remaining 35 locations in [locations-sri-lanka.md](./locations-sri-lanka.md) are blueprints until implemented and registered.

---

## 1. Unified 2D Vector Art Style Lock
- **Visual Identity:** Warm, storybook-inspired **clean 2D vector animation** (crisp rounded outlines + soft two-tone cel shading + atmospheric painted-gradient skies).
- **Stroke & Linework:**
  - Never use pure harsh black (`#000000`) for character outlines — always use **Warm Dark Charcoal (`#231B17`)**.
  - Main foreground characters: `3.5px` outer contour, `2.0px–2.5px` inner folds & facial lines.
  - Background characters: slightly softer contrast (`85%` opacity or muted atmospheric tint) so main characters always pop visually.
- **Depth Hierarchy (3 Planes):**
  1. **Background Plane:** Soft atmospheric gradients, distant hills/trees/buildings, zero harsh outlines.
  2. **Midground Plane:** Location architecture (`loc_XX`), furniture, and characters with full crisp outlines & grounded contact shadows under feet.
  3. **Foreground Plane:** Subtle framing silhouettes (coconut leaf edge, window frame, rain streaks, warm light particles) to create cinematic depth.
- **Shadow Discipline:** Every standing character and prop MUST have a soft elliptical ground shadow (`rgba(35, 27, 23, 0.22)`) anchored directly beneath their feet so nobody ever looks like they are floating.

---

## 2. 100% Sinhala Typography & Diacritic Safety (CRITICAL!)
Sinhala script (`සිංහල`) has tall ascenders (`ඉස්පිල්ල` / `කොම්බුව`) and deep descenders (`පාපිල්ල` / `රකාරාංශය`) that easily clip in CSS/Remotion if handled like English text.

### Approved Google Fonts for Remotion (`@remotion/google-fonts`)
- **Primary Subtitles & Clean UI:** `Noto Sans Sinhala` (weights `500`, `700`, `800`) — crystal-clear mobile legibility, complete Unicode ligature support.
- **Story Titles & Emotional Quotes:** `Abhaya Libre` (weights `700`, `800`) or `Gemunu Libre` (weight `700`) — warm, literary, Sri Lankan editorial feel.

### Non-Negotiable Sinhala CSS Rules in Remotion
1. **Generous Line-Height & Padding:** Always set `lineHeight: 1.45` to `1.6` and `paddingBlock: '8px'` on Sinhala text containers — NEVER `lineHeight: 1.0` or `overflow: hidden` tight boxes (which chop off `ispilla` / `papilla`).
2. **Never Use `letter-spacing` on Sinhala:** Positive or negative `letterSpacing` breaks Sinhala conjuncts (`යංශය`, `රකාරාංශය`, `බැඳි අකුරු`) in Chromium! Always keep `letterSpacing: 0` (or `normal`).
3. **Never Split Sinhala Strings by `.split('')`:** Character-by-character typewriter effects MUST split by **grapheme clusters** (`Intl.Segmenter('si', { granularity: 'grapheme' })`) when supported by the runtime. If `Intl.Segmenter('si')` is unavailable, reveal **whole words** (`.split(' ')`) or full lines instead — splitting by UTF-16 code units breaks Sinhala vowel signs!
4. **High-Contrast Phrase-Boundary Captions (v2.0):**
   - Clean translucent dark pill/ribbon (`rgba(15, 23, 42, 0.72)`) with crisp white Sinhala text (`#FFFFFF`) and **at most 1 highlighted emotional/number keyword per caption** in warm gold (`#FDE047`).
   - Keep subtitle chunks aligned to natural Sinhala phrase boundaries: **`2–5 Sinhala words` on `9:16` Shorts** (`4–7 words` on `16:9`), max 2 lines.
   - **NEVER split numbers from units** (`රුපියල් 500`, `උදේ 4.30`, `වසර 10ක්`) or **titles from names** (`සඳමාලි ගුරුතුමිය`, `විමලසිරි තාත්තා`), and rebalance `4+1 → 3+2` so no 1-word trailing orphan strands alone.
5. **Zoom-Safe `9:16` Hook Banners:**
   - Upper-middle `9:16` hook banners must use bold display size (`>= 115px` / `>= 6%` of `1920px`), `boxW <= 770px`, and safe-zone clamping (`x: 80..920`, `y: 175..600`) so `1.15x` camera zoom punches never clip banner borders or Sinhala diacritics.

---

## 3. Dual-Format Remotion Architecture (`9:16` & `16:9`)

### Standard Composition Settings
| Format | Composition ID Pattern | Resolution | FPS | Safe Zone Rules |
|---|---|---|---|---|
| **Short-Form Vertical** | `Short-<EpisodeSlug>` | `1080 × 1920` (`9:16`) | `30` | Keep faces in `y: 420–980`; captions in `y: 1120–1360`; avoid putting UI/text in top `0–150px`, bottom `1420–1920px`, or right rail `x: 940–1080`. **Artwork MUST still fill 100% full-bleed edge-to-edge!** |
| **Long-Form Horizontal** | `Long-<EpisodeSlug>` | `1920 × 1080` (`16:9`) | `30` | Keep text/action inside 90% title-safe margin (`x: 96–1824`, `y: 54–1026`); subtitles centered at `y: 890–990`. **Artwork MUST still fill 100% full-bleed edge-to-edge!** |

### 3B. Facebook / Meta Anti-Border & Full-Bleed Law (CRITICAL — Helps Avoid Distribution Limits)
Facebook's automated Reels quality scanner can flag videos with **`"Your video has a border"`** (limiting reach/distribution) whenever it detects uniform strips, letterboxing, dark edge vignettes, or boxed frames around the edges. While no style guide can guarantee platform reach, enforce ALL 5 visual rules on **EVERY frame** (scenes, night shots, title cards, AND outros):
1. **100% Full-Bleed Edge-to-Edge Canvas:** Zero outer margins, zero padding, zero decorative outer borders, zero rounded-corner frames, and zero letterboxing/pillarboxing. Every scene's sky, walls, foliage, road, or floor MUST extend all the way from `(0, 0)` to `(width, height)`.
2. **Safe Zones Are for Text/Faces — NEVER Empty Bars:** Even though captions and faces stay inside safe zones, the **bottom `y: 1420–1920` and top `y: 0–150` MUST contain real, visible, textured environment artwork** (paved road, grass, red-cement floor perspective lines, sky gradient, clouds, swaying palm fronds, rain ripples) — NEVER a flat dark gradient or empty solid band!
3. **No Heavy Dark Vignettes / Crushed Black Edges:** Especially in night or indoor scenes (`quiet_night`, `twilight_dusk`), NEVER crush the top/bottom edges to near-black (`#000000`–`#0D1117`). Keep night skies visibly textured (moonlight halo, stars, drifting clouds, distant silhouettes) and floors gently lit with warm lamp bounce or moonlight all the way to the bottom edge.
4. **Live Motion Reaching the Edges:** Ensure subtle ambient motion (drifting clouds, swaying palm tips, rain streaks, moving parallax road/floor markings, floating light particles) passes through the outer 15% of the frame so Facebook's computer-vision detector never sees static border strips.
5. **Full-Bleed Outros Only:** Never wrap the YouTube/Facebook outro in a bordered rectangle or dark letterbox — use a full-bleed animated warm gradient/sky backdrop with floating light particles from edge to edge.

### Example Host-Project Structure (Not Included in This Repository)
Use this layout as a reference when wiring the skill's reusable components (`characters/CharacterSvg.tsx`, `locations/SceneBackdrop.tsx`, etc.) into a host Remotion workspace:

```text
src/
├── Root.tsx                        # Registers Short (9:16) & Long (16:9) compositions
├── characters/
│   ├── CharacterSvg.tsx            # Master SVG rig driven by characters/registry.json
│   └── ...                         # Optional episode-specific rig extensions
├── locations/
│   ├── SceneBackdrop.tsx           # Master dispatcher by locationId + timeOfDay + weather
│   └── ...                         # Modular reusable SVG/Canvas location components
├── props/
│   └── PropAsset.tsx               # Optional reusable prop_* and veh_* components
├── ui/
│   ├── SinhalaCaption.tsx          # Grapheme-safe Noto Sans Sinhala caption renderer
│   └── TitleCard.tsx               # Sinhala motivational title & takeaway quote card
└── episodes/
    └── <ep-slug>/
        ├── story.ts                # Typed scene list, Sinhala beats, cast, locations, moods
        └── Episode.tsx             # Remotion <Sequence> timeline
```

### Remotion Animation & Broadcast Audio Best Practices (v2.2)
- Drive ALL motion from `useCurrentFrame()` and `useVideoConfig()` (`spring()`, `interpolate()`) — never CSS transitions or `setInterval`.
- **Visual Rhythm & Physical Action Fidelity Law:** Deliver a new visual event every `2–3s` (`100%→115%` zoom punch, camera pan, expression shift, lighting tint, prop reveal) and **never hold a static character pose longer than `3.0s`**. Always match physical actions with `<CharacterSvg />`'s native `pose` (`standing` | `running` | `sitting` | `sitting_typing` | `phone_ear` | `pointing` | `head_on_desk` | `lying_down`), `motion` (`idle` | `walk` | `run` | `talk` | `emphasis`), `expression="tearful"`, `eyesClosedProgress` (`0..1`), `propOverride` (`smartphone` | `handbag` | `clipboard` | `none`), and `hairStyleOverride` (for flashback visual distinction). Connect inner character thoughts to the character with visible thought-bubble trails (`● ○ ☁️`).
- Use smooth easing (`Easing.inOut(Easing.ease)` for camera pans/zooms, `spring({ damping: 14, stiffness: 120 })` for character entrances and expression beats).
- **2-Pass Broadcast Audio Mastering:** Export clean H.264 `yuv420p` (`--pixel-format=yuv420p`) with 48kHz AAC audio mastered via 2-pass `loudnorm=I=-14.0:TP=-2.2:LRA=11,aresample=48000,alimiter=limit=0.74:level=disabled` (prevents AAC true-peak overshoot so final `TP <= -1.5 dBTP` with dynamic range intact).

---

## 4. Character & Location Extension Workflow (`DRAFT → LOCKED`)

As the channel grows and new stories require more recurring characters or custom places:

### Promoting a `DRAFT` Background Character to `LOCKED`
1. Pick the character from [background-characters-draft.md](./background-characters-draft.md) (e.g., `bg_young_03` — Imran the tuk-tuk driver).
2. Finalize their **exact skin tone hex**, **hair/beard/hijab hex**, **2–3 named outfit variants**, and **signature prop**.
3. Update `characters/registry.json`, change their status badge from `DRAFT` to `LOCKED` (and if they become a frequent recurring co-star, optionally move their full visual bible into [main-characters.md](./main-characters.md)), and regenerate preview PNGs via `scripts/render-character-previews.mjs`.

### Adding a Brand-New Character or Location
- **New Character:** Assign the next sequential ID in the matching age group (e.g., `bg_teen_12`), specify Sinhala + English name, community, role, and visual draft, and add to `characters/registry.json` and [background-characters-draft.md](./background-characters-draft.md).
- **New Location:** Only add `loc_41_*` if none of the 40 fixed locations in [locations-sri-lanka.md](./locations-sri-lanka.md) fits — always include Foreground/Midground/Background blueprint, palette hex codes, and ambient motion.
