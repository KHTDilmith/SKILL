# Interactive Production Workflow — Mandatory 10-Stage Gate Guide

> **STRICT EXECUTION RULE:** When the user says **"start"** or asks to create a new complete video, you MUST follow these **10 stages strictly in order**.
> - **Trigger scope:** Direct questions or single-asset edits (e.g., updating a character, reference doc, location, or script) do **not** trigger the full 10-stage interview — answer or apply the requested change directly.
> - **Preserve already-supplied answers:** If the user already answered a stage in their request (e.g., format or story idea), preserve it cleanly instead of asking them to repeat it, and gate only the remaining unconfirmed stages.
> - **NEVER skip an unconfirmed stage.**
> - **NEVER combine two stages into one message.**
> - **NEVER move to the next stage without explicit user confirmation** on the current stage.
> - **ALWAYS show the Attractive Progress Bar + Current Activity + Honest Estimated Time Left (ETA)** on every working step!
> - **Confirmation means an explicit yes for that stage** (`yes / ok / confirmed / go ahead / ඔව් / හරි`). A question, silence, or a change request is not confirmation; apply the change and ask again. Full reliability rules: `SKILL.md` Section 3C.
> - **Paths in this guide are relative to the skill root** (`sinhala-motivation/` in this repo, `.agents/skills/sinhala-motivation/` when installed).
> - **Early story / backtracking:** If the story arrives before Stage 1 is done, save it silently, confirm Stage 1 first (if format wasn't stated), and reuse the saved story in Stage 2. The user may jump back to any earlier stage; re-validate every downstream stage the change affects.

---

## Global Progress Bar & ETA Format (MANDATORY on Every Step)
At the top (or status block) of EVERY stage/working update, display a clean, attractive progress bar with current stage, what is happening right now, and an honest ETA for the current step:

```text
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎬 SINHALA MOTIVATION STUDIO · STAGE [X]/10
[██████░░░░] 60%  |  ⏳ Est. time left (this step): ~1 min
▶ Current Step: [Clear description of what is happening right now]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Stage 1 — Format Selection (`16:9` or `9:16`)
**Trigger:** User says `"start"` (or asks to start creating a new video).

### What to Do
- Show Progress Bar (`Stage 1/10 · 10%`).
- If the user already stated the format in the same message as `"start"`, preserve it and move on after one short confirmation line. Otherwise ask **ONLY ONE question** first:
  - **"Which format do you want for this video: `16:9` (Horizontal / YouTube Long-Form) or `9:16` (Vertical / Shorts, Reels, TikTok)?"**
- Stop and wait for the user's reply. Do NOT ask for the story yet.

### Gate to Stage 2
- Proceed ONLY after the user confirms `16:9` or `9:16`.

---

## Stage 2 — Story Intake & Pure Story Confirmation (NO Roster Checking Yet!)
**Trigger:** User has selected `16:9` or `9:16`.

### What to Do
- Show Progress Bar (`Stage 2/10 · 20%`).
1. Ask the user to share the **story idea** in mind (unless they already shared it earlier — if so, reuse it directly). Accept **Sinhala**, **English**, **Singlish**, **voice notes/transcripts**, or rough bullet points — whatever way the user explains it.
2. Once the user shares the story, process it carefully and reply with:
   - **Clean Story Summary:** A clear, emotionally faithful summary of the full story from beginning to end (preserving every beat, twist, and motivational takeaway the user described).
   - **Extracted Story Elements (Strictly Based ONLY on What the User Said):**
     - **Mentioned Characters:** Plain list of every person/role the user mentioned in the story.
     - **Mentioned Places:** Plain list of every place/location the user mentioned.
     - **Mentioned Props / Other Details:** Any key objects, weather, time of day, or special items the user mentioned.
3. **CRITICAL ISOLATION RULES FOR STAGE 2:**
   - **DO NOT** check against `characters/registry.json` or `references/locations-sri-lanka.md` in your reply.
   - **DO NOT** say *"this character is missing"* or *"this location doesn't exist yet"* or suggest existing IDs (`char_*`, `bg_*`, `loc_*`).
   - Silently store everything internally for later stages, and keep Stage 2 **100% focused on confirming the story itself**.
4. Ask: **"Is this story summary 100% accurate and complete, or would you like to change or add anything?"**

### Gate to Stage 3
- Loop and refine until the user explicitly confirms the story is **100% good and correct**.

---

## Stage 3 — Video Length Estimation & Honest Feasibility Check
**Trigger:** User has 100% confirmed the story in Stage 2.

### What to Do
- Show Progress Bar (`Stage 3/10 · 30%`).
1. Analyze the confirmed story's number of scenes, dialogue/narration density, emotional pauses, and chosen format (`9:16` vs `16:9`).
2. Recommend a **natural, realistic estimated video length** and briefly explain why.
3. Ask: **"Based on your story, the natural length is around `[X]`. Do you want to go with this length, or do you want a fixed target length?"**
4. **If the user gives a fixed target length:**
   - **Be 100% genuine and honest** — evaluate whether the confirmed story truly fits that duration without rushing Sinhala narration, hurting emotional pauses, or stretching with empty filler.
   - Clearly tell the user if it is **Possible** OR **Not realistic** (with honest reasoning and practical options, e.g., cut a scene, merge two scenes, or extend the pauses).
   - If the user gives no preference after one ask, proceed with the natural length you recommended and state it in one line.

### Gate to Stage 4
- Loop until the user is **100% sure and confirms the final target length**.

---

## Stage 4 — Detailed Character Recognition, Confidence Table & Adding Missing Characters
**Trigger:** User has 100% confirmed the video length in Stage 3.

### What to Do
- Show Progress Bar (`Stage 4/10 · 40%`).
1. Load `characters/registry.json` (source of truth for IDs, status, and visual data), `references/main-characters.md`, and `references/background-characters-draft.md`.
2. Cross-check **every single character mentioned in the confirmed story** against the current roster.
3. Present a **Detailed Character Recognition Table**:

| # | Mentioned in Story | Suggested Match (Current Roster) | Match Confidence | Character Bio & Visual Summary | Status / Action Needed |
|---|---|---|---|---|---|
| 1 | *(exact name/role from Stage 2)* | `char_nethmi` — **නෙත්මි (Nethmi)** | **100%** | 16 · Female · Sinhala · Main Protagonist. Warm brown skin, twin braids w/ sky-blue ribbon, white school uniform / pastel home frock. (`LOCKED`) | Confirm? |
| 2 | *(e.g. "bus conductor")* | `bg_young_09` — **චමින්ද (Chaminda)** | **78%** | 31 · Male · Sinhala · Kind-hearted bus conductor, striped/blue shirt, leather ticket bag. (`DRAFT`) | Use draft or customize? |
| 3 | *(e.g. "Nethmi's little brother")* | **⚠️ NOT IN ROSTER (New Character)** | **0%** | *No matching character exists yet in `registry.json`.* | Needs to be created & added |

### Confidence Percentage Guidelines (Be Honest!)
- **`95%–100%`:** Exact name or unmistakable main cast match.
- **`60%–90%`:** Strong role/age/community match to an existing `DRAFT` background character.
- **`20%–55%`:** Partial/loose match to a `DRAFT` character (needs confirmation).
- **`0%`:** Completely missing from the roster — must be created as a new character.

4. Ask the user to check every character one by one.
5. **If any character is missing (or the user wants to add/customize a character):**
   - Gather all required details (Sinhala & English name, role, age, gender, community, skin/hair/headwear/outfit/accessories/prop, personality).
   - Permanently add them to `characters/registry.json` (and reference docs), validate that `registry.json` still parses cleanly as JSON, and regenerate the preview PNGs + contact sheets using the included `scripts/render-character-previews.mjs` (requires local headless Chrome/Edge). If Chrome/Edge is unavailable in the current environment, fall back to `characters/render-svg.mjs` (`renderCharacterSvgInner`) directly so SVG output stays 100% pixel-consistent with the Remotion rig, and note that PNG contact sheets were not regenerated.
   - Use the next free ID (`bg_<age>_NN`) for new background characters and mark them `DRAFT`; use `LOCKED` only when the user confirms the character is final.

### Gate to Stage 4B
- Loop until **100% of characters are clearly recognized and explicitly approved** ("Characters Done").

---

## Stage 4B — Location Recognition Table & Adding Missing Places
**Trigger:** User has explicitly approved all characters in Stage 4.

### What to Do
- Show Progress Bar (`Stage 4B/10 · 45%`).
1. Load `references/locations-sri-lanka.md` and check `locations/SceneBackdrop.tsx` (`LOCATION_COMPONENTS` lists what is actually built; today `loc_01`, `loc_02`, `loc_04`, `loc_17`, `loc_19`).
2. Cross-check **every place mentioned in Stage 2** against our **40 fixed Sri Lankan locations (`loc_01` – `loc_40`)**.
3. Present a **Location Recognition Table**:

| # | Mentioned in Story | Suggested Fixed Location | Match Confidence | Blueprint & Code Status | Action Needed |
|---|---|---|---|---|---|
| 1 | *(e.g. "school classroom")* | `loc_07_school_classroom` — පාසල් පන්ති කාමරය | **100%** | Open-corridor classroom, green chalkboard, twin teak desks · `Blueprint Ready` / `Code Built` *(mark `Code Built` only if the id is in `LOCATION_COMPONENTS`; otherwise `Blueprint Only — will be built in Stage 9`)* | Confirm? |
| 2 | *(e.g. "university hostel")* | **⚠️ NOT IN 40 LOCATIONS (New Place)** | **0%** | *Not yet in `locations-sri-lanka.md`.* | Needs details to add as `loc_41_*` |

4. Ask the user to review and confirm each place.
5. **If any place is missing** (use the next free `loc_41_*`, `loc_42_*`, … id): Gather its key visual details (Sinhala & English name, indoor/outdoor layout, Sri Lankan props, default colors) and permanently add it (`loc_41_*`, etc.) to `references/locations-sri-lanka.md` so it stays reusable for all future stories!

### Gate to Stage 5
- Loop until **100% of places are clearly recognized and explicitly approved** before moving to Stage 5.

---

## Stage 5 — Full Story Script, Per-Character Lines & Sound Planning
**Trigger:** User has explicitly approved all characters in Stage 4 AND all locations in Stage 4B.

### What to Do
- Show Progress Bar (`Stage 5/10 · 50%`).
1. Generate the **complete Sinhala story script** organized scene-by-scene, matching the confirmed length and mapped to fixed `loc_XX` locations (`references/locations-sri-lanka.md`) and moods (`references/expressions-poses-and-moods.md`):
   - **Open Loop (`0–5s`):** Plant 1 clear emotional/curiosity question early that is answered ONLY in the final payoff.
   - **Organic Mid-Video Re-Hook (`10–14s` on `9:16` Shorts / Midpoint on `16:9`):** Include a natural emotional reversal, obstacle, or realization + `100%→115%` zoom punch + beat SFX, followed by a `3–5 word` micro-callback to the opening question right before the payoff.
   - **Visual Rhythm:** Plan a new visual event every `2–3s` and zero static poses longer than `3.0s`.
2. Clearly break out **each character's dialogue / lines** (labeled by character ID + Sinhala/English name, expression, motion preset `idle`/`walk`/`talk`/`emphasis`, and storyboard pose) plus any narrator lines.
3. Include a **Sound & Atmosphere Plan (Planning Only)** for every scene:
   - **Ambient Sound:** (e.g., monsoon rain on roof, distant school bell, temple wind chimes, bus engine hum)
   - **SFX Beats (At least 1 every `3–4s`):** (e.g., `0.0s` Frame-0 beat, chalk writing, chair scrape, teacup clink, heartbeat/pause)
   - **Pre-Payoff Emotional Pause (`0.3–0.5s`):** Mark the exact `350ms` silence / BGM drop right before the final motivational takeaway!
   - **Music / Emotional Mood Cue:** (e.g., soft melancholic piano → warm hopeful acoustic rise, ducked `-6dB..-10dB` under voice)
   *(Note: Voiceover synthesis remains deferred until configured. Do not pick or call a TTS provider; plan only.)*
4. Show the complete script & sound plan to the user and ask:
   - **"Would you like to include anything special in the story, or change any character's lines, scenes, or planned sounds?"**

### Gate to Stage 6
- Loop and edit until the user gives **explicit confirmation** of the script and sound plan. Never move on without confirmation!

---

## Stage 6 — Ending & Consistent Outro Confirmation (Loop vs. Dual-Platform YT & FB Outro)
**Trigger:** User has confirmed the script & sound plan in Stage 5.

### What to Do
- Show Progress Bar (`Stage 6/10 · 60%`).
1. Load [references/outro-and-branding.md](./outro-and-branding.md).
2. Ask the user how they want to end the video:
   - **For `9:16` Shorts / Reels:** Recommend a **Seamless Emotional Loop** (pixel-identical Frame-0 seam + `300–500ms` BGM crossfade + grammatical Sinhala bridge back into Line 1 for >100% AVD), OR the consistent **"Think For A Second"** channel outro if they prefer an explicit CTA ending.
   - **For `16:9` Long-Form (or if they choose an outro):** Remind the user clearly that we render **two platform-native consistent outros** using the locked **"Think For A Second"** brand assets (`assets/brand/channel-logo.jpg` & `assets/brand/channel-banner.jpg`) defined in `references/outro-and-branding.md`:
     - **YouTube (`YT`) Outro:** **`SUBSCRIBE`** (`SUBSCRIBE කරන්න`) + Bell + Like & Share
     - **Facebook (`FB`) Outro:** **`+ FOLLOW`** (`FOLLOW කරන්න`) + Like & Share
   - Ask if the user wants **Seamless Loop (Recommended for `9:16`)**, **Both Outros (`YT + FB`)**, **YouTube only**, **Facebook only**, or **No outro**.

### Gate to Stage 7
- Wait for explicit confirmation before moving to Stage 7.

---

## Stage 7 — Hook Style Selection (Style 1 / Style 2 / Style 3) & Final Validation
**Trigger:** User has confirmed the outro preference in Stage 6.

### What to Do
- Show Progress Bar (`Stage 7/10 · 70%`).
1. Present **3 different Hook Styles** to keep viewers hooked from Frame 1 — **the core story remains 100% the same; only the starting hook changes!** Enforce the **Crystal-Clear Curiosity Hook** laws on all 3:
   - **Banner Text ≠ First Spoken Line:** Upper-middle hook banner (`>= 115px`, `boxW <= 770px` zoom-safe on `9:16`) teases tension; Spoken Line 1 delivers a **crystal-clear, conversational Sinhala question or tension hook** (NEVER spoil the ending in `0–3s`!).
   - **Style 1 — Emotional Climax / Peak-Moment Cold Open:** Starts right at the most emotional turning-point visual & line from the story (without giving away the resolution), then cuts back to how it began.
   - **Style 2 — Crystal-Clear Sinhala Curiosity Question / Life-Truth Hook (Recommended):** Opens with an ultra-clear, relatable Sinhala question that instantly tells viewers what the video is about and makes them stay for the answer, flowing straight into Scene 1.
   - **Style 3 — Visual Mystery / Action Detail Hook:** Opens on a striking everyday visual detail/action (e.g., ticking 2 AM clock, rain dripping off a black umbrella, red-marked exam paper) creating instant curiosity before revealing the full scene.
   *(Tailor the exact `Banner Text` + `First Spoken Line` + Frame 1 visual preview for each of the 3 styles to THIS specific story!)*
2. Ask the user to choose **Style 1**, **Style 2**, **Style 3**, or **All 3 Styles** (if the user has no preference, recommend **Style 2** and ask them to confirm it).
3. Once the user picks, run and display the **9-Point Pre-Render Self-Check + Final Pre-Production Validation Checklist** (Format · Target Length · Characters · Locations · Script/Re-hook/Sounds · Loop or YT/FB Outro · Chosen Hook Style(s) · Zero-Spoiler Hook · Banner ≠ Line 1 · Sinhala Diacritic & Anti-Border Safety) and get their **Final Validation**.

### Gate to Stage 8
- Proceed ONLY after explicit Final Validation.

---

## Stage 8 — Pre-Build Gate & Model / Power Level Confirmation
**Trigger:** User has given Final Validation in Stage 7.

### What to Do
- Show Progress Bar (`Stage 8/10 · 80%`).
1. Inform the user clearly: **"Everything is validated — I am about to start creating the video!"** State clearly what the render will contain (visuals, Sinhala captions, and planned SFX/BGM only if audio files exist; voiceover/TTS remains deferred per `SKILL.md` Section 3C rule 8).
2. **If the runtime environment exposes Model / Power Level controls:** ask the user to confirm/select their preferred **Model** and **Power / Effort Level** (`Low` · `Medium` · `High` · `XHigh`) and share your honest recommendation for this specific video's complexity (e.g., `Medium` for a tight 45s Short, `High` for a multi-scene emotional 16:9 story).
   - **Fallback when no selector is exposed:** If the current runtime environment does not expose a Model or Power Level selector, state that clearly and ask only for explicit go-ahead to build with the current environment.
3. Wait for the user's **explicit confirmation/validation** to begin!

### Gate to Stage 9
- Proceed ONLY after the user validates and says go.

---

## Stage 9 — Remotion Video Creation & Rendering
**Trigger:** User has confirmed Stage 8 and given the green light.

### What to Do
- Show Progress Bar (`Stage 9/10 · 90%`) with live status & honest ETA as you:
  1. **Check for Host Remotion Project:** Before attempting a render, verify that the workspace contains a working host Remotion project (entry point, config, dependencies). If no host Remotion project exists yet, report that clearly to the user (and either help scaffold/connect one if requested, or deliver the approved script/storyboard and reusable component files without claiming a video was rendered).
  2. **Reuse & Save-Back Locations:** Check `locations/SceneBackdrop.tsx` first — reuse any already-built `loc_XX` Remotion SVG component identically. For any `loc_XX` built for the first time, **save it permanently into `locations/<loc_id>.tsx`** (skill root) and register it in `locations/SceneBackdrop.tsx` (import + `LOCATION_COMPONENTS` entry) so all future videos share 100% identical backgrounds! An unregistered id makes `SceneBackdrop` throw, so verify the registration before rendering.
  3. Assemble the Remotion episode timeline using `characters/CharacterSvg.tsx` (with `frame` + `motion` presets so no character freezes >3s) + `characters/registry.json` (100% consistency), fixed `loc_XX` backdrops, Sinhala Unicode-safe phrase-boundary captions (`Noto Sans Sinhala` / `Abhaya Libre`, max 1 highlight keyword), planned sound cues, selected hook style(s), and Seamless Loop or consistent `YT` / `FB` outro(s).
  4. Render clean `H.264 / yuv420p` master video file(s) with **2-pass `-14 LUFS` / `TP=-2.2` + `alimiter=limit=0.74` (`<= -1.5 dBTP` post-AAC) / `LRA=11` / `48kHz`** broadcast audio into `out/<Video Title>/` (e.g., `yt/<Video Title> - YT.mp4` and `fb/<Video Title> - FB.mp4`, grouped cleanly by hook style if multiple styles were selected).
  5. **Failure handling:** If a render, font, or asset step fails, report the exact error in the status block, fix the cause, and retry (max 3 attempts per step). Never mark a stage complete, show `100%`, or print the sign-off while a file is missing or QA is failing.
  6. **Mandatory Automated & Visual QA:**
     - On `9:16` Shorts, run `py shorts_qa.py "<output.mp4>" --min-score 80 --json qa_report.json` **if `shorts_qa.py` is present in the workspace** (fixing any score `< 80` before delivery).
     - **Graceful fallback when `shorts_qa.py` is absent (and for `16:9` long-form):** Run `ffprobe` checks (resolution, fps, duration, codecs) + `ffmpeg` loudness measurement (`-14 LUFS ±1`, true peak `<= -1.5 dBTP` when audio is present) + full visual frame inspection.
     - Visually inspect key rendered frames (Frame 0 hook + zoom-safe banner, night scenes, main characters, Sinhala diacritics/captions, and loop seam or outro) to confirm **zero visual/text glitches** AND **zero Facebook border triggers** (100% full-bleed textured artwork + subtle motion reaching all 4 edges — no dark/flat top or bottom strips, no outer frames, no letterboxing).

---

## Stage 10 — Publishing Pack (`.md`), Programmatic Thumbnail & Final Delivery
**Trigger:** Video rendering & QA in Stage 9 are complete.

### What to Do
- Show Progress Bar (`Stage 10/10 · 100%`) while generating the publishing assets:
  1. **Programmatic Thumbnail (`out/<Video Title>/thumbnails/thumbnail.png`):**
     - Render a crisp, high-impact code-only thumbnail (`1280×720` for `16:9` or `1080×1920` cover for `9:16`) using the exact locked Remotion character rigs (`CharacterSvg`), dramatic lighting, and bold Sinhala hook typography (`>= 115px` on `9:16`, inside safe zones, zero spoilers, zero clipped `ispilla`/`papilla`, zero AI drift!).
     - **Visually inspect** both full resolution AND `180×320` mobile preview scale to verify instant `< 0.5s` readability and zero SVG/path glitches before delivery.
  2. **Researched Unified Publishing Pack (`out/<Video Title>/publish-pack.md`) — Copy-Paste Code Blocks:**
     - **YouTube Section:** Clean `50–60 char` keyword front-loaded Sinhala/English title (no cluttered hashtags, zero tool names), SEO description (first 100 chars front-loaded + **3–5 targeted hashtags incl. `#Shorts`** for `9:16`, zero `#fyp`/`#viral` spam), **8–12 researched comma-separated YouTube Studio tags (`<= 500` chars)**.
     - **Facebook Reels / Video Section:** *(Facebook Reels has Description ONLY — no separate title/tags box.)* Front-load emotional Sinhala hook in the first 2 lines (before `"See More"`), warm comment/share CTA, and **3–5 targeted FB hashtags** (NO `#Shorts`, NO `#fyp`/`#viral` spam).
     - **Pinned Comment (YouTube & Facebook):** One warm, high-reply Sinhala reflection/debate question.
     - **Thumbnail Info & Extra Episode Info:** Headline text, color/emotion rationale, format, final duration, QA score/checks, hook style(s), cast & location IDs used.
  3. **Final Completion Message (MANDATORY FORMAT):**
     - Show `100%` complete progress bar (`[██████████] 100%`).
     - List the exact **clickable file paths** to the created video(s), thumbnail, and `publish-pack.md`.
     - Only after every listed file exists and QA has passed, end cheerfully in green with the exact sign-off:
       **`🟢 it's done :D`**
