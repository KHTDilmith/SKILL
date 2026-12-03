# Expressions, Poses, Weather & Emotional Mood Presets

> **ACTING & ATMOSPHERE RULE:** Motivational stories succeed on **emotional readability**. Before a single Sinhala word is read, the viewer should immediately feel Nethmi's exhaustion, Wimalasiri's quiet sacrifice, Amaya's warmth, or the relief of a sunrise after monsoon rain.
>
> **Implementation note:** The 12 labels below are an acting vocabulary, not proof that every face is distinct in the current SVG renderer. `render-svg.mjs` gives explicit facial variation to `happy`, `determined`, `stressed`, `sad`, `tired`, `neutral`, and `peaceful`; other labels currently fall through to a generic face. The `CharacterSvg` motion prop supports `idle`, `walk`, `talk`, `emphasis`, and `none`. Poses such as `sitting_desk` and `holding_umbrella` are storyboard directions unless the target project implements them. Verify the rendered result before claiming a state is supported.

---

## 1. Standardized Facial Expressions (12 Core States)
Every `<CharacterRig />` (Main Cast + Locked Background Cast) MUST support these 12 standardized `expression` keys:

| Expression ID | Eyebrows | Eyes | Mouth | Extra Visual Cue |
|---|---|---|---|---|
| `neutral` | Relaxed soft arch | Natural open, calm catchlight | Gentle closed line | Subtle breathing idle |
| `happy` | Raised gently | Bright catchlight, slight lower-lid curve | Warm open or closed smile | Soft cheek blush |
| `proud` | Confident slight lift | Warm, steady gaze | Calm closed reassuring smile | Upright chin (signature Wimalasiri & Teacher look) |
| `determined` | Gently angled inward/firm | Sharp focused pupils, bright catchlight | Firm closed line or resolute half-smile | Subtle golden rim-light cue |
| `hopeful` | Slightly lifted inner brow | Wide luminous eyes looking slightly upward | Soft nascent smile | Warm light reflection in eyes |
| `sad` | Inner brows angled up | Slightly downcast, softer catchlight | Small downward curve | Dropped shoulders |
| `tearful` | Inner brows pinched upward | Glistening water-line + 1–2 animated teardrop beads | Quivering small frown | Subtle nose/cheek flush |
| `stressed` | Furrowed inward | Slightly tired half-lid or wide worried eyes | Tight wavy/flat line | Optional single sweat-drop or hand-on-forehead |
| `tired` | Heavy low relaxed brows | Half-closed heavy eyelids, faint under-eye shadow | Slight exhale sigh | Slumped posture (late-night study / Wimalasiri after work) |
| `shocked` | High raised brows | Wide open eyes, smaller pupils | Open rounded "O" mouth | Brief 4-frame recoil |
| `shy` | Soft tilted brows | Glancing slightly aside | Tiny modest smile | Warmer cheek blush |
| `peaceful` | Smooth relaxed brows | Gently closed curved eyelids | Serene soft smile | Ideal for temple/masjid/church/meditation moments |

---

## 2. Core Body Poses & 3-Stage Animation Mechanics (v2.2 Rig-Supported!)
Every character action follows **Preparation → Execution → Reaction** (never robotic instant snapping, never meaningless jitter, and **NEVER leaving a character stiffly standing beside furniture when the story describes sitting, typing at a computer, answering a phone, pointing at a file, packing up, lying down, running, or resting their head on a desk!**):

- **Native `<CharacterSvg />` Rig Props (Built into `characters/render-svg.mjs` & `CharacterSvg.tsx`):**
  - `pose`: `'standing'` | `'running'` (dynamic forward lean + animated leg stride) | `'sitting'` (bent seated legs for chairs, hospital benches, beds) | `'sitting_typing'` (seated at office/study desk with gently animated typing hands!) | `'phone_ear'` (raises hand holding smartphone right up to the ear during phone calls!) | `'pointing'` (arm & finger extended pointing toward a document/file on a desk!) | `'head_on_desk'` (seated leaning forward with head resting on folded arms on a desk) | `'lying_down'` (resting horizontally on a bed/pillow with clear face visibility for close-ups)
  - `motion`: `'idle'` | `'walk'` | `'run'` | `'talk'` | `'emphasis'` | `'none'`
  - `expression`: includes **`'tearful'`** (glistening waterline + animated falling teardrop beads)
  - `eyesClosedProgress`: `0` (open) → `1` (gently closed) for slow, emotional eye-closing beats
  - `propOverride`: dynamically place or remove a held prop mid-scene (e.g., `'smartphone'`, `'handbag'`, `'clipboard'`, `'none'`)
  - `hairStyleOverride`: switch between approved hair variants (e.g., `'high_ponytail'` for past flashback distinction while keeping face & ribbon locked!)

- **Storyboard Pose Vocabulary:**
  - `idle` — subtle chest breathing + natural blink every 2.8–4.5s
  - `walking` — grounded foot-plant cycle (no sliding feet!), gentle arm swing
  - `sitting_desk` — leaning slightly over book with writing-hand animation
  - `sitting_bench` — relaxed seated posture (bus, bus halt, veranda, park)
  - `standing_talking` — natural hand gesture beats synced to Sinhala dialogue pauses
  - `holding_umbrella` — one arm raised securely gripping umbrella handle
  - `carrying_heavy` — slight forward lean (Wimalasiri carrying groceries / Nethmi with heavy books)
  - `worship_respect` — palms pressed together (`ආයුබෝවන්` / `වැඳීම` — respectful greeting to parents, teachers, elders, temple)
  - `comforting_hand` — hand gently placed on shoulder (Wimalasiri/Amaya/Teacher comforting Nethmi)
  - `celebrating` — joyful raised arms or clasped hands on chest

---

## 3. Sri Lankan Time-of-Day & Weather Lighting Presets
Pass `timeOfDay` and `weather` into `<SceneBackdrop />` so any of the **40 Fixed Locations** transforms instantly without redrawing the scene:

### Time-of-Day Presets (`timeOfDay`)
| Preset ID | Sky / Ambient Gradient | Character Rim Light | Best Emotional Use |
|---|---|---|---|
| `misty_dawn` | `#1E293B` → `#64748B` → `#FDE68A` | Soft pale gold `#FEF08A` | Early morning study, fresh start, waking up for school |
| `bright_morning` | `#38BDF8` → `#BAE6FD` → `#FEF9C3` | Crisp warm white `#FFFFFF` | Energetic school arrival, everyday routine, cheerful friendship |
| `hot_midday` | `#0EA5E9` → `#7DD3FC` → `#FFFBEB` | High contrast warm `#FEF3C7` | Hard physical work, tiring walk home from school/tuition |
| `golden_afternoon` | `#F97316` → `#FDBA74` → `#FEF3C7` | Rich amber `#FBBF24` | Heartfelt talks on veranda/wewa, walking home with Amaya, reflection |
| `twilight_dusk` | `#312E81` → `#7C3AED` → `#FB923C` | Deep orange-violet `#FDBA74` | Returning home tired, evening lamps turning on, temple/masjid dusk |
| `quiet_night` | `#0F172A` → `#1E293B` → `#334155` | Warm indoor lamp `#FDE68A` or cool moonlight `#93C5FD` | Midnight study desk, quiet worry, father checking on Nethmi |

### Weather Presets (`weather`)
| Preset ID | Visual Elements | Emotional Storytelling Role |
|---|---|---|
| `clear` | Gentle drifting clouds, warm sunbeams | Normal life, clarity, hope |
| `breezy` | Faster swaying coconut palms, drifting leaves/petals | Change, movement, refreshing realization |
| `overcast` | Muted desaturated sky `#94A3B8`, flat soft shadows | Self-doubt, exam anxiety, bad news |
| `monsoon_rain` | Diagonal animated rain streaks, roof splash drops, wet ground reflections, dark blue-gray tint `#334155` | Struggle, sacrifice, waiting at bus halt, Wimalasiri sharing umbrella |
| `after_rain_sunbreak` | Clearing clouds + diagonal golden sunbeam + wet sparkle | Turning point, relief, motivational breakthrough |

---

## 4. Sri Lankan Festival & Seasonal Overlays (Optional Mood Layers)
- **`festival_vesak`:** Glowing octagonal lanterns, warm floating lights, deep indigo night sky (`#0F172A`), calm spiritual warmth.
- **`festival_avurudu`:** Bright sunny golden sky, red Erabadu blossoms, festive bunting flags, joyful community warmth.
- **`festival_ramadan_eid`:** Serene crescent moon & stars in emerald-indigo twilight (`#064E3B` → `#0F172A`), warm glowing archway lanterns.
- **`festival_christmas`:** Twinkling warm fairy lights, star ornament glow, cozy December cool-evening blue (`#1E3A8A`).

---

## 5. Motivational Story Color Script (4-Beat Arc)
When animating a Sinhala motivational story, avoid repeating the exact same lighting across consecutive scenes. Shift the emotional color script across the story arc:
1. **Beat 1 — Everyday Hook / Struggle:** `bright_morning` or `overcast` / `monsoon_rain` (cool slate/blue-gray tones)
2. **Beat 2 — Emotional Low / Quiet Reflection:** `quiet_night` (deep indigo + single warm desk lamp) or `twilight_dusk`
3. **Beat 3 — Turning Point / Wisdom (Father, Teacher, Amaya, or Elder):** `golden_afternoon` or `after_rain_sunbreak` (warm amber light breaking in)
4. **Beat 4 — Triumph / Takeaway Message:** `misty_dawn` sunrise or luminous `golden_afternoon` (warm gold & hopeful sky)
