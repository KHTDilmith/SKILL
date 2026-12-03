---
name: sinhala-motivation
description: >-
  Production universe and Remotion animation skill for 100% Sinhala everyday-life
  motivational animated videos (both vertical 9:16 Shorts/Reels/TikTok and horizontal
  16:9 YouTube long-form). Enforces strict character consistency for Nethmi, Amaya,
  Wimalasiri (Nethmi's father), Nethmi's School Teacher, and the multicultural Sri Lankan
  background cast (55 draft characters plus any promoted recurring ones, e.g. Sanduni)
  across 40 fixed reusable Sri Lankan locations, everyday props,
  weather/festival moods, and Sinhala typography rules. Use whenever creating, planning,
  expanding, or animating Sinhala motivational stories in Remotion.
---

# Sinhala Motivation — Remotion Animated Story Universe (v2.0)

## 1. Purpose
Provide a **character-consistent, location-reusable, high-retention Remotion animation production universe** for **100% Sinhala everyday-life motivational stories**—combining warm Sri Lankan storytelling with proven YouTube Shorts & Facebook Reels retention engineering (`tclips` v6.0 + `daily-history-shorts`).

Stories arrive as **Sinhala, English, Singlish, voice-note transcripts, or rough text ideas** and are turned into warm, emotionally resonant 2D vector animations built in **Remotion (React + SVG/Canvas)** for both:
- **Short-form vertical videos (`9:16`, `1080×1920`, `30fps`)** — YouTube Shorts, Facebook Reels, Instagram Reels, TikTok.
- **Long-form horizontal videos (`16:9`, `1920×1080`, `30fps`)** — YouTube story episodes & compilations.

> **Current Scope Note:** This skill provides reusable **React/SVG character & location components**, the **Character Consistency Bible**, **60 Registry Characters** (`4 LOCKED` main + `1 LOCKED` recurring `bg_young_12` Sanduni + `55 DRAFT` background), **40 Fixed Sri Lankan Location Blueprints** (`5` currently coded in `locations/SceneBackdrop.tsx`), **Everyday Props & Vehicles**, **Expressions/Poses/Moods**, and **Remotion + Sinhala Visual Standards** intended for use inside a **host Remotion workspace** (this skill folder is not a standalone Remotion app).
> - **Trigger Scope:** Run the full 10-stage workflow (Section 5) when the user says `"start"` or asks to create a new full video. Direct questions or single-asset edits (e.g., updating a character, reference doc, location, or script) should be answered directly without forcing the full 10-stage interview.
> - **Voiceover / TTS Configuration:** Intentionally deferred for a later phase (sound directions are planning notes unless the host workspace already provides audio assets).

---

## 2. Skill Map — Modular Universe References

Load only the reference files needed for the current story or task:

| Reference / Asset File | Contents & When to Load |
|---|---|
| [references/workflow-intake.md](./references/workflow-intake.md) | **10-Stage Interactive Production Flow:** Exact step-by-step gate rules when the user says `"start"` or asks for a new complete video — Format → Pure Story Confirmation → Honest Length → Character & Location Recognition Tables (`%` + Bios + Add Missing) → Script & Sound Plan → Consistent YT/FB Outro or Loop → Hook Styles (1/2/3) & Final Validation → Pre-Build Confirmation → Video Render & QA → Publish `.md` + Thumbnail + `🟢 it's done :D`. *Load immediately on `"start"`; direct questions or single-asset edits do not trigger the full interview.* |
| [references/outro-and-branding.md](./references/outro-and-branding.md) | **Consistent Dual-Platform Outros (YT Subscribe & FB Follow):** Preconfigured reusable outro layouts for `9:16` & `16:9` using the locked **"Think For A Second"** channel brand (`assets/brand/channel-logo.jpg` & `assets/brand/channel-banner.jpg`). |
| [characters/registry.json](./characters/registry.json) | **100% Machine-Readable Character Registry (currently 60 Characters = 4 `LOCKED` main cast + 1 promoted `LOCKED` recurring background character `bg_young_12` Sanduni + 55 `DRAFT` background characters):** Single source of truth for exact hex colors, proportions, hairstyles, headwear, outfits, facial hair, glasses, and props. **If any prose description disagrees with `registry.json`, the registry always wins.** |
| [characters/CharacterSvg.tsx](./characters/CharacterSvg.tsx) & [characters/render-svg.mjs](./characters/render-svg.mjs) | **Drop-In Remotion SVG Character Rig:** Renders any character from `registry.json` with 100% deterministic consistency across all `9:16` and `16:9` episodes. |
| [locations/SceneBackdrop.tsx](./locations/SceneBackdrop.tsx) | **Growing Remotion Location Library:** Dispatcher for reusable `loc_XX` SVG backdrops. Whenever any location is built for an episode, save it into `locations/<loc_id>.tsx` and register it here so future videos reuse it 100% identically. **Build status:** the catalog defines 40 locations, and `loc_01`, `loc_02`, `loc_04`, `loc_17`, and `loc_19` have code today; any other `loc_XX` must be built from its blueprint (and registered) before it can render, otherwise `SceneBackdrop` throws. |
| [scripts/render-character-previews.mjs](./scripts/render-character-previews.mjs) | **Preview Generator:** Renders all 60 registry character PNGs + the 6 contact sheets (`00-main-cast` + 5 age groups) into [assets/character-previews/](./assets/character-previews/) via local headless Chrome/Edge + `characters/render-svg.mjs` whenever any character in `registry.json` is edited or promoted to `LOCKED`. If headless Chrome/Edge is unavailable in the environment, `characters/render-svg.mjs` (`renderCharacterSvgInner`) is available directly so SVG output stays pixel-consistent with the Remotion rig. |
| [references/main-characters.md](./references/main-characters.md) | **Locked Main Cast:** Exact visual specs, hex palettes, proportions, outfits, accessories, personality profiles, and `<CharacterSvg />` usage for **Nethmi**, **Amaya**, **Wimalasiri**, and **Nethmi's School Teacher**. *Load on EVERY story.* |
| [references/background-characters-draft.md](./references/background-characters-draft.md) | **Background Cast (55 `DRAFT` + 1 `LOCKED` recurring character):** 11 draft characters per age bracket across 5 age brackets (Children, Teens, Young Adults, Middle-Aged, Elders), plus locked `bg_young_12` Sanduni, balanced across Male/Female and Sinhala, Muslim, Christian, and Tamil communities. |
| [references/locations-sri-lanka.md](./references/locations-sri-lanka.md) | **40 Fixed Sri Lankan Locations:** Reusable architectural blueprints, props, time-of-day palettes, ambient motion, and `9:16` vs `16:9` framing rules (`5` currently coded in `SceneBackdrop.tsx`; `35` blueprint-only until built). |
| [references/props-and-everyday-items.md](./references/props-and-everyday-items.md) | **Everyday Sri Lankan Props & Vehicles:** Design convention for school items, home items, tea/food, cultural objects, tuk-tuks, CTB buses, rain umbrellas, exam sheets, and motivational visual metaphors. |
| [references/expressions-poses-and-moods.md](./references/expressions-poses-and-moods.md) | **Acting, Weather & Lighting System:** 12 standardized facial expressions (7 explicitly differentiated in `render-svg.mjs`, 5 fallthrough), storyboard body poses, `CharacterSvg` motion presets, Sri Lankan weather/festival lighting (Monsoon Rain, Golden Hour, Vesak, Avurudu, Ramadan/Eid, Christmas), and emotional color scripts. |
| [references/art-direction-and-remotion.md](./references/art-direction-and-remotion.md) | **Art Style Lock & Remotion Engineering:** Unified 2D vector style rules, Sinhala Unicode font & diacritic safety (`Noto Sans Sinhala`, `Abhaya Libre`, `Gemunu Libre`), Remotion component architecture (`<CharacterSvg />`, `<SceneBackdrop />`), safe zones, full-bleed rules, and the `DRAFT → LOCKED` promotion workflow. |

---

## 3. Core Consistency Laws (Non-Negotiable)

1. **Registry Wins on Character Conflicts:** Treat [characters/registry.json](./characters/registry.json) as the machine-readable source of truth for character IDs, status (`LOCKED` / `DRAFT`), colors, outfits, and rendering data. If any prose description in the reference docs differs from `registry.json`, follow `registry.json` and flag the discrepancy rather than silently altering a locked character.
2. **Zero Visual Drift on Main Cast:** Never alter Nethmi's, Amaya's, Wimalasiri's, or the School Teacher's base skin tone hex, hair silhouette, eye style, proportions, or signature accessories across episodes. Only switch between their preconfigured outfits (or register a new named outfit variant in `registry.json` and [main-characters.md](./references/main-characters.md) after explicit approval).
3. **Reuse Fixed Locations First:** Before inventing a brand-new background, check the **40 Fixed Locations** in [locations-sri-lanka.md](./references/locations-sri-lanka.md) and verify whether the ID is already registered in [locations/SceneBackdrop.tsx](./locations/SceneBackdrop.tsx). Reuse the exact `loc_XX` ID and architectural layout so the audience recognizes Nethmi's world instantly.
4. **Draft Cast Is Living & Configurable:** Whenever a story needs a background person (a bus conductor, a shop auntie, a classmate, a neighbor), pick a matching character from [background-characters-draft.md](./references/background-characters-draft.md). When a `DRAFT` character becomes recurring or gets finalized by the user, upgrade their status from `DRAFT` to `LOCKED` with exact hex codes and outfit variants (as was done for `bg_young_12` Sanduni). After any promotion or new character: update `registry.json`, the matching reference doc, and regenerate the preview PNGs/sheets.
5. **100% Authentic Sinhala & Sri Lankan Everyday Reality:**
   - All on-screen text, titles, signs, notebooks, bus boards, and captions are in **natural, grammatically accurate Sinhala Unicode** (never broken/unshaped Sinhala glyphs or clipped `ispilla`/`papilla` diacritics).
   - Ground every scene in recognizable everyday Sri Lankan life — school uniforms, tuition classes, plain tea, red-cement verandas, monsoon rain, respect for parents/teachers, and multicultural community harmony.
6. **Dual-Format Ready (`9:16` & `16:9`):** Design every Remotion scene component with responsive framing rules from [art-direction-and-remotion.md](./references/art-direction-and-remotion.md) so the same character rigs and location backdrops work seamlessly in short cartoons and long videos.
7. **100% Full-Bleed Anti-Border Law (Facebook / Meta Distribution Safety):** NEVER render outer borders, rounded frames, letterboxing/pillarboxing, heavy dark edge vignettes, or flat/empty dark strips at the top or bottom safe zones (which can trigger Facebook's `"Your video has a border"` distribution penalty). Every single frame — including night scenes and outros — MUST have rich, textured, lightly animated environment artwork extending 100% edge-to-edge.

---

## 3B. High-Retention Storytelling, Pacing, Audio & QA Laws (v2.0 — From `tclips` & `daily-history-shorts`)

1. **Crystal-Clear `0–3s` Hook (Zero Spoilers):**
   - Start mid-emotion/mid-action on Frame 0 (`< 500ms` visual motion + `0.0s` SFX).
   - **Banner Text ≠ First Spoken Line:** Upper-middle `9:16` banner (`>= 115px`, `boxW <= 770px` zoom-safe) teases emotional tension/stakes; Spoken Line 1 asks a **crystal-clear, relatable Sinhala curiosity question** (or vivid life-truth hook) without spoiling the ending.
   - Plant **1 open loop in `0–5s`** answered only in the final payoff (`last 3s` on Shorts).
2. **Organic Mid-Video Re-Hook & Micro-Callback:**
   - Right before viewers drift (`10–14s` on `9:16` Shorts, or story midpoint on `16:9`), introduce a natural **emotional reversal, obstacle, or realization** paired with a `100%→115%` zoom punch + beat SFX.
   - Right before the final payoff, use a **`3–5 word` micro-callback** reminding viewers of the opening question/emotion.
3. **Visual Density (`2–3s` Events, `<= 3s` Pose Holds) & Physical Action Fidelity (v2.2):**
   - Deliver a new visual event every **`2–3 seconds`** (camera pan/zoom punch, expression shift, lighting mood shift, prop reveal, cutaway). **Never hold a static character pose longer than `3.0s`** — use `CharacterSvg`'s `frame` + `motion` props (`idle` / `talk` / `walk` / `run` / `emphasis`).
   - **Physical Action Fidelity Law (NEVER Stiffly Stand!):** Whenever a scene says a character **runs**, **sits on a bed/chair**, **works/types at an office computer**, **picks up a phone & talks**, **hands over a file & points at written sections**, **packs their bag & walks out**, **rests their head on a desk**, **lies down**, **cries**, or **slowly closes their eyes**, ALWAYS animate the real physical pose and movement using `<CharacterSvg />`'s native `pose` (`standing` | `running` | `sitting` | `sitting_typing` | `head_on_desk` | `lying_down` | `phone_ear` | `pointing`), `expression="tearful"`, `eyesClosedProgress` (`0..1`), and `propOverride` (`smartphone`, `handbag`, `clipboard`, etc.).
   - **Flashback Visual Distinction & Thought-Bubble Law:** Whenever transitioning into a past flashback (`අතීත මතකය`), switch the character to a distinct flashback outfit & alternate hairstyle (`flashback_home` / `hairStyleOverride`) while preserving locked facial identity. Whenever rendering internal character thoughts/fears, connect them to the character with visible thought-cloud bubble trails (`○ ○ ☁️`) while the character continues their physical action (e.g., walking out tiredly).
4. **Sinhala Phrase-Boundary Captions (`<= 1` Highlight Keyword):**
   - Chunk captions at natural Sinhala phrase boundaries (**`2–5` words on `9:16` Shorts**, `4–7` words on `16:9`), **never splitting numbers+units** (`රුපියල් 500`, `උදේ 4.30`) or **titles+names** (`සඳමාලි ගුරුතුමිය`), and rebalancing trailing 1-word orphans.
   - Highlight **at most 1 emotional/number keyword per caption** in warm gold (`#FDE047`), keeping all other words crisp white (`#FFFFFF`), with `lineHeight: 1.45–1.6`, `letterSpacing: 0`, and `Intl.Segmenter('si')` grapheme safety (falling back to whole words/lines if unavailable).
5. **Broadcast Audio, SFX & Pre-Payoff Emotional Pause:**
   - Place crisp, story-matched SFX at least every **`3–4s`** (`max gap <= 4.0s`) and insert a **`0.3–0.5s` emotional pause / BGM drop** immediately before the final takeaway/payoff.
   - Duck BGM `-6dB` to `-10dB` under voice, and master final exports with **2-pass `-14 LUFS` / `TP=-2.2` + `alimiter=limit=0.74` (`<= -1.5 dBTP` post-AAC) / dynamic `LRA=11` / `48kHz`**.
6. **Shorts Seamless Loop vs. Long-Form Outro:**
   - For **`9:16` Shorts**, recommend a **Seamless Emotional Loop** (pixel-identical Frame-0 seam + `300–500ms` BGM crossfade + grammatical Sinhala bridge into Line 1) for >100% AVD, while still offering the optional `YT`/`FB` outro in Stage 6.
   - For **`16:9` Long-Form**, use the consistent dual-platform `YT` (`SUBSCRIBE`) and `FB` (`+ FOLLOW`) outros.
7. **Mandatory Pre-Render Self-Check & Post-Render QA:**
   - Verify all 9 pre-render gates (Hook/no spoiler, Banner ≠ Line 1, pacing/re-hook, `2–3s` visual events, Sinhala phrase captions, SFX + `0.35s` pause, loop/outro, safe zones + full-bleed anti-border, character/location consistency) BEFORE rendering.
   - After rendering `9:16` Shorts, run `py shorts_qa.py "<output.mp4>" --min-score 80 --json qa_report.json` **if `shorts_qa.py` is present in the host workspace**; otherwise fall back to `ffprobe` (resolution, fps, duration, codecs) + `ffmpeg` `ebur128`/`loudnorm` loudness measurement (`-14 LUFS ±1`, true peak `<= -1.5 dBTP`) + visual inspection of key rendered frames and `thumbnail.png` (at full res AND `180×320` mobile scale).
8. **2025/2026 Platform Packaging (`publish-pack.md`):**
   - **YouTube:** Clean `50–60 char` keyword front-loaded title (no cluttered hashtags, no tool names), SEO description + **3–5 targeted hashtags incl. `#Shorts`** (for `9:16`, zero `#fyp`/`#viral` spam), **8–12 researched comma-separated YT Studio tags (`<= 500` chars)** in copy-paste code blocks.
   - **Facebook Reels:** Description-only box (front-load emotional hook in first 2 lines before `"See More"`, conversational Sinhala comment CTA, **3–5 targeted FB hashtags** — NO `#Shorts`, NO `#fyp`/`#viral` spam).
   - **Pinned Comment:** One warm, high-reply Sinhala reflection/debate question for both YouTube & Facebook.

---

## 3C. Reliability Rules, Guardrails & Fallbacks

1. **What counts as confirmation:** an explicit "yes / ok / confirmed / done / go ahead" (or Sinhala equivalents such as `ඔව්`, `හරි`, `ok`) for *that* stage. Silence, a question, or a change request is **not** confirmation. If a reply mixes confirmation with a change ("ok but make them older"), apply the change, re-show the affected summary, and ask again.
2. **Language:** reply in the language the user writes in (Sinhala, English, or Singlish → answer in Sinhala with English labels where helpful). All **on-screen** text stays natural Sinhala Unicode unless the user explicitly asks for English text.
3. **Story arrives early:** if the user sends a story before Stage 1 is complete, save it silently, still ask the Stage 1 format question first (unless format was also stated), and then reuse the saved story at Stage 2 without making the user repeat it.
4. **Backtracking:** the user may return to any earlier stage ("change the characters"). Go back, apply the change, and re-validate **every downstream stage that the change affects** (e.g., a new location → re-check the script, sound plan, and final validation) before building.
5. **Resuming:** if the user says "start" while a flow is in progress, ask once whether to resume at the current stage or restart; never silently discard approved stages.
6. **Sinhala text safety is a hard gate:** if any rendered Sinhala shows broken shaping, tofu boxes, or clipped `ispilla`/`papilla`, fix the font stack/line-height and re-render. Never ship English or transliterated text as a silent substitute.
7. **Missing assets:** a story needing an unbuilt `loc_XX` must have that backdrop built and registered in `SceneBackdrop.tsx` before rendering (it throws otherwise). A story needing a character not in `registry.json` must get a `registry.json` entry plus previews first (Stage 4 rule). Never invent an unregistered look inline.
8. **Voiceover/TTS is deferred:** do not invent or call any TTS provider on your own. At Stage 8 state clearly what the render will contain (visuals, Sinhala captions, planned SFX/BGM only if audio files exist) and ask whether to proceed without narration audio.
9. **Respectful content:** keep religious, ethnic, and community depictions respectful and non-stereotyped; motivation stories must not shame or mock any group, and must not give medical, legal, or financial instructions.
10. **QA failures & fallbacks:** if `shorts_qa.py` is present and scores `< 80`, or if the fallback `ffprobe`/loudness/visual checks fail, fix the lowest-scoring issue, re-render, and re-run QA (max 3 attempts), then report the final score/results and any remaining issue honestly instead of claiming success.
11. **Honest ETAs and status:** progress bars must reflect real work done; never show `100%` or print `🟢 it's done :D` before all listed files exist and QA has passed.

---

## 4. Quick Cast & World Summary

### Main Characters (Locked Core)
| ID | Name (Sinhala / English) | Role | Signature Look |
|---|---|---|---|
| `char_nethmi` | **නෙත්මි (Nethmi)** | Main Protagonist (Student, ~15–16 yrs) | Warm brown skin, twin braids / ponytail with sky-blue ribbon, expressive warm brown eyes; white pleated school uniform with navy/blue tie or soft pastel home frock. |
| `char_amaya` | **අමායා (Amaya)** | Nethmi's Best Friend (~15–16 yrs) | Slightly lighter/golden-warm skin, shoulder-length wavy hair with red/coral hairclip, lively expressive smile; school uniform or cheerful yellow/mint casual wear. |
| `char_wimalasiri` | **විමලසිරි (Wimalasiri)** | Nethmi's Father (~46–48 yrs) | Deep warm Sri Lankan tan, neatly combed graying-black hair, trim mustache, gentle tired-yet-loving eyes; checkered sarong + white banian/shirt at home, tucked light-blue/cream long-sleeve office/work shirt outside. |
| `char_teacher` | **සඳමාලි ගුරුතුමිය (Mrs. Sandamali)** *(name editable)* | Nethmi's School Teacher (~38–42 yrs) | Graceful warm complexion, neat low bun (`konde`) with hairpin, slim rectangular glasses, calm encouraging expression; traditional Kandyan/Osariya or neat pleated pastel saree with chalk/book. |

### Background Cast (55 Draft Characters + 1 Promoted Locked Character = 56 Entries)
- **Children (5–12):** 11 draft characters (`bg_child_01` – `bg_child_11`)
- **Teens & Students (13–19):** 11 draft characters (`bg_teen_01` – `bg_teen_11`)
- **Young Adults (20–34):** 11 draft characters (`bg_young_01` – `bg_young_11`) + `bg_young_12` **සඳුනි (Sanduni)**, `LOCKED` (Nethmi's office colleague)
- **Middle-Aged Adults (35–54):** 11 draft characters (`bg_mid_01` – `bg_mid_11`)
- **Elders / Seniors (55–75+):** 11 draft characters (`bg_elder_01` – `bg_elder_11`)

### Fixed Locations (40 Sri Lankan Places — blueprints for all, code built for `loc_01`, `loc_02`, `loc_04`, `loc_17`, `loc_19`)
- **Home & Family (`loc_01`–`loc_05`):** Living room, Nethmi's study bedroom, kitchen/veranda, home garden/gate, neighbor's veranda.
- **Education (`loc_06`–`loc_11`):** School gate & grounds, school classroom, school library, tuition/extra class hall, school canteen/corridor, exam hall / prize-giving stage.
- **Religious & Cultural (`loc_12`–`loc_16`):** Buddhist Temple (Pansala), Masjid (Mosque), Church, Hindu Kovil, Vesak/Festival street.
- **Work & Civic (`loc_17`–`loc_22`):** Government/private office, bank/post office, hospital/clinic waiting room, police/grama niladhari office, garment/workshop floor, construction/farm workplace.
- **Markets, Shops & Food (`loc_23`–`loc_29`):** Village grocery (`Sillara Kade`), bookshop/communication shop, tea shop/hotel (`Kade`), weekly fair (`Pola`), pharmacy, bakery/cake shop, supermarket/town street.
- **Transport & Streets (`loc_30`–`loc_35`):** Main bus stand, inside a Sri Lankan bus, roadside bus halt, three-wheeler (tuk-tuk) stand, railway station / train interior, rural village lane / gravel road.
- **Nature & Public Spaces (`loc_36`–`loc_40`):** Paddy field bund (`Niyara`), village lake/tank (`Wewa`), beach / Galle Face-style promenade, public park / playground, misty hill-country tea-estate road.

---

## 5. Mandatory 10-Stage Interactive Production Flow (When User Says `"start"`)

> **STRICT GATE & UX RULES:** Load and follow [references/workflow-intake.md](./references/workflow-intake.md) whenever the user says `"start"` or asks to create a new complete video. Direct questions or single-asset edits (e.g., updating a character, reference doc, or script) do not trigger the full 10-stage interview.
> - Execute **one stage at a time** — **NEVER** move to any next stage without explicit user confirmation (see Section 3C rule 1 for what counts as confirmation, and rules 3–5 for early stories, backtracking, and resuming).
> - Preserve answers the user already supplied instead of re-asking completed questions.
> - On **every working step**, display an **attractive progress bar**, **what is happening right now**, and an **honest estimated time left (ETA)**.

1. **Stage 1 — Format Selection:** Ask ONLY: **`16:9` or `9:16`?** (unless already specified). Wait for reply.
2. **Stage 2 — Pure Story Confirmation (No Roster Matching Yet!):**
   - Ask for the story idea (Sinhala, English, Singlish, voice notes/transcripts).
   - Return a clean **Story Summary** + plain lists of **Mentioned Characters, Mentioned Places, and Mentioned Props/Details** *strictly based on what the user said* (do NOT compare with existing rosters yet). Loop until **100% confirmed**.
3. **Stage 3 — Video Length & Honest Feasibility Check:**
   - Estimate natural video length and ask if the user wants a fixed length instead. If fixed, be **100% genuine** about whether it is possible or not. Loop until **100% confirmed**.
4. **Stage 4A & 4B — Character & Location Recognition Tables (Adding Missing Cast/Places):**
   - **Stage 4A (Characters):** Cross-check story characters against [characters/registry.json](./characters/registry.json) in a table with **Match Confidence (`%`)** and **Full Character Bios**. Add any missing characters permanently to `registry.json` + render preview PNGs via `scripts/render-character-previews.mjs`. Loop until **100% approved**.
   - **Stage 4B (Locations):** Cross-check story places against [locations-sri-lanka.md](./references/locations-sri-lanka.md) and [locations/SceneBackdrop.tsx](./locations/SceneBackdrop.tsx) in a table with **Match Confidence (`%`)** and **Code vs. Blueprint Status**. Add any missing places permanently (`loc_41_*+`). Loop until **100% approved**.
5. **Stage 5 — Full Story Script, Per-Character Lines & Sound Planning:**
   - Generate the full scene-by-scene Sinhala script broken down **per character** + **planned sounds** (ambient, SFX, BGM mood — planning only).
   - Ask if the user wants anything special included or changed. Loop until **confirmed**.
6. **Stage 6 — Consistent Dual-Platform Outro (`YT` Subscribe & `FB` Follow) or Seamless Loop:**
   - Ask if the user wants a **Seamless Emotional Loop** (recommended for `9:16`) or the consistent **"Think For A Second"** channel outro ([references/outro-and-branding.md](./references/outro-and-branding.md)), offering **two distinct platform outros**: **YouTube (`SUBSCRIBE`)** and **Facebook (`+ FOLLOW`)** using the locked brand assets (`assets/brand/channel-logo.jpg` & `assets/brand/channel-banner.jpg`). Wait for confirmation.
7. **Stage 7 — Hook Style Selection (`Style 1 / 2 / 3`) & Final Validation:**
   - Show **3 different opening hook styles** (same core story, different starting hook) so the user can pick one or all, then present the **Final Pre-Production Validation** summary and wait for confirmation.
8. **Stage 8 — Pre-Build Confirmation (Model & Power Level if Exposed):**
   - Announce you are about to start creating the video and state clearly what the render will contain (see Section 3C rule 8: voiceover/TTS is deferred).
   - Only offer **Model** and **Power Level (`Low` / `Medium` / `High` / `XHigh`)** selection if the current environment exposes those controls; otherwise note that no selector is exposed and ask for explicit permission to proceed with the current setup.
9. **Stage 9 — Remotion Video Creation, Rendering & QA:**
   - Check that a host Remotion project is available before rendering. Build and render the Remotion video(s) with live progress bar + honest ETA, using locked character rigs (`characters/CharacterSvg.tsx`), fixed locations (building and registering any unbuilt `loc_XX` first), selected hook style(s), and Seamless Loop or consistent `YT`/`FB` outro(s). Run `shorts_qa.py` if present in the workspace (otherwise fall back to `ffprobe` + loudness + visual frame inspection), apply Section 3C fallbacks (Sinhala glyph gate, QA retry cap), and report any problems honestly.
10. **Stage 10 — Publishing Pack (`.md`), Programmatic Thumbnail & Final Sign-off:**
    - Generate `out/<Video Title>/publish-pack.md` (YouTube + Facebook titles, descriptions, hashtags, tags, thumbnail info, extra notes) and programmatic `thumbnail.png`.
    - Only after every listed file exists and QA has passed, show the **exact clickable paths** to all created video/thumbnail/markdown files, and finish cheerfully in green with: **`🟢 it's done :D`**
