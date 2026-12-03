# Main Characters Bible (LOCKED Consistency Reference)

> **STRICT CONSISTENCY RULE:** Every appearance of these characters across all short (`9:16`) and long (`16:9`) Remotion videos MUST preserve their exact **proportions**, **skin tone**, **hair silhouette**, **facial features**, and **signature color anchors**. Never improvise new face shapes, eye styles, or random colors.

---

## Character Rig Proportions Scale (Relative Heights)
Use these consistent relative heights in Remotion (`scale` / SVG viewBox units) when characters stand together on the same ground plane:
- **Wimalasiri (`char_wimalasiri`):** `1.00x` (tallest — approx. 172 cm)
- **Mrs. Sandamali (`char_teacher`):** `0.92x` (approx. 158 cm)
- **Nethmi (`char_nethmi`):** `0.88x` (teen student — approx. 152 cm)
- **Amaya (`char_amaya`):** `0.89x` (slightly taller than Nethmi by ~1–2 cm — approx. 154 cm)

---

## 1. Nethmi — නෙත්මි (`char_nethmi`)
- **Status:** `LOCKED`
- **Role:** Main Protagonist
- **Age:** 15–16 years old (O/L or A/L Sri Lankan schoolgirl)
- **Personality & Acting Notes:** Sincere, hardworking, emotionally relatable, sometimes self-doubting or overwhelmed by exams/family struggles, but resilient and deeply respectful toward her father and teachers. Expressive eyes are her emotional anchor.

### Fixed Facial & Body Blueprint
| Attribute | Exact Specification |
|---|---|
| **Skin Tone (Base / Shadow / Blush)** | Base `#C98E67` · Shadow `#AD724D` · Warm Cheek Blush `#D98477` (25% opacity) |
| **Face Shape** | Soft oval with gentle chin, youthful proportions (head-to-body ratio `1:5.5`) |
| **Hair Style & Color** | Thick, sleek jet-black hair (`#18181D`, highlight `#2F3140`). Parted cleanly at center. Styled in **two neat low braids** (school) or a **high ponytail with side wisps** (home/casual). |
| **Signature Hair Accessory** | **Sky-Blue Ribbon (`#3B82F6`)** — white ribbon (`#F8FAFC`) when in strict school uniform, sky-blue ribbon (`#3B82F6`) in casual/tuition outfits. |
| **Eyes** | Large, warm dark-brown irises (`#3B2314`) with crisp white catchlight; medium arched eyebrows (`#18181D`). |
| **Outline Color** | Warm dark charcoal (`#231B17`), stroke weight `3.5px` (body) / `2.2px` (facial details) |

### Preconfigured Outfit Variants
| Outfit ID | When Used | Exact Colors & Details |
|---|---|---|
| `school_uniform` | School, school bus, exam hall, walking to/from school | Crisp white pleated Sri Lankan school frock (`#F8FAFC`, shadow `#DCE4EE`), waist pleat/belt, neat collar, **white ribbons** on twin braids, navy-blue/school tie (`#1E3A5F`), white socks + white canvas school shoes (`#F1F5F9` with `#CBD5E1` sole). |
| `tuition_casual` | Extra/tuition class, town, bookshop, visiting Amaya | Soft sky-blue cotton kurta/blouse (`#60A5FA` with tiny white floral hem `#EFF6FF`), navy-blue leggings/skirt (`#1E293B`), light sandals (`#78523A`), sky-blue hair ribbon. |
| `home_everyday` | Home living room, study desk, kitchen, garden | Comfortable pastel peach/apricot cotton home frock (`#FDBA74` / `#FED7AA`), hair in high ponytail with blue hairband, barefoot indoors or rubber slippers (`#38BDF8`) in garden. |
| `temple_white` | Temple (Pansala), Poya day, religious ceremonies | Modest pure white Lama Sari / white cotton blouse + long white skirt (`#FFFFFF`, soft shadow `#E2E8F0`), hair neatly braided, barefoot on temple grounds. |
| `festive_avurudu` | Sinhala New Year / special family occasions | Traditional pastel yellow & maroon printed blouse + wrap skirt (`Redda & Hatte` or festive frock: `#FACC15` + `#991B1B`). |
| `office_wear` | Office, workplace, young-adult career episodes | Crisp navy office blazer (`#1E3A8A`) over pale sky-blue inner blouse (`#EFF6FF`), dark slate-navy trousers (`#1E293B`), sky-blue hair ribbon (`#3B82F6`), formal dark flats (`#1E293B`). |
| `flashback_home` | Past flashback home scenes (`අතීත මතකය`) to distinguish time shift visually | Soft pastel mint cotton kurta (`#A7F3D0`) with deep teal leggings (`#0F766E`), hair styled in neat **high ponytail** (`hairStyle: "high_ponytail"`) with her locked sky-blue ribbon (`#3B82F6`), barefoot indoors. |

### Signature Props
- Navy-blue school backpack (`#1E3A5F` with `#60A5FA` zipper trim)
- Stacked CR exercise books + blue Atlas pen
- Small clay piggy bank (`keta`) or study notebook

---

## 2. Amaya — අමායා (`char_amaya`)
- **Status:** `LOCKED`
- **Role:** Nethmi's Best Friend & Confidante
- **Age:** 15–16 years old (same grade/class as Nethmi)
- **Personality & Acting Notes:** Cheerful, supportive, witty, energetic, and loyal. Often notices when Nethmi is sad before anyone else does; brings warmth, humor, and practical encouragement. Slightly more animated hand gestures than Nethmi.

### Fixed Facial & Body Blueprint
| Attribute | Exact Specification |
|---|---|
| **Skin Tone (Base / Shadow / Blush)** | Base `#D49B74` · Shadow `#B87D57` · Cheek Blush `#E08C7E` (25% opacity) |
| **Face Shape** | Slightly rounder, cheerful heart-oval face with bright smile dimple cue |
| **Hair Style & Color** | Soft dark-brown-black wavy hair (`#1E1A18`, highlight `#3A302B`). Styled in **shoulder-length half-up waves** (casual) or **single neat braid / low ponytail** (school) with soft side bangs. |
| **Signature Hair Accessory** | **Coral-Red Hairclip (`#EF4444`)** on her right temple (white clip/ribbon in strict school uniform, coral clip everywhere else). |
| **Eyes** | Bright expressive dark-brown eyes (`#422817`), slightly upturned outer corners when smiling, lively eyebrows. |
| **Outline Color** | Warm dark charcoal (`#231B17`) |

### Preconfigured Outfit Variants
| Outfit ID | When Used | Exact Colors & Details |
|---|---|---|
| `school_uniform` | School, classroom, canteen, walking home with Nethmi | Crisp white Sri Lankan school frock (`#F8FAFC`), white ribbon, navy school tie (`#1E3A5F`), white socks & white shoes. Differentiated instantly from Nethmi by her **single ponytail/side bangs** and **mint-green backpack (`#10B981`)**. |
| `tuition_casual` | Extra class, town, cafe, park | Warm sunshine-yellow top (`#FBBF24`) with dark charcoal denim/skirt (`#334155`), coral hairclip, brown sling bag (`#92400E`). |
| `home_everyday` | Visiting Nethmi's home or at her own home | Mint-green (`#6EE7B7`) casual t-shirt + dark navy shorts/long skirt (`#1E293B`), coral hairclip. |
| `temple_white` | Visiting temple with Nethmi | Simple white cotton shalwar/frock (`#FFFFFF`, shadow `#E2E8F0`) with subtle silver border. |
| `office_wear` | Office, workplace, young-adult career episodes | Warm cream-amber blouse (`#FEF3C7`) under a sleek charcoal office blazer & trousers (`#1F2937`), gold accent (`#F59E0B`), signature coral-red hairclip (`#EF4444`), dark formal flats (`#1E293B`). |

### Signature Props
- Mint-green school backpack (`#10B981`)
- Lunch box or shared snacks (vadai / short-eats)
- Colorful highlighter pens & study notes

---

## 3. Wimalasiri — විමලසිරි (`char_wimalasiri`)
- **Status:** `LOCKED`
- **Role:** Nethmi's Father
- **Age:** 46–48 years old
- **Personality & Acting Notes:** Quietly sacrificial, dignified, hardworking, deeply loving Sri Lankan father. Doesn't always speak many emotional words, but shows love through actions — working overtime, carrying groceries in the rain, checking Nethmi's lamp at midnight, giving her his umbrella. His quiet smile and tired eyes carry huge emotional weight.

### Fixed Facial & Body Blueprint
| Attribute | Exact Specification |
|---|---|
| **Skin Tone (Base / Shadow)** | Base `#AD734E` (sun-tanned working complexion) · Shadow `#8C5838` |
| **Face Shape** | Square-oval mature jaw, subtle forehead expression lines (`2` thin lines), warm crow's-feet lines when smiling. |
| **Hair Style & Color** | Short, neatly side-parted black hair (`#1C1C21`) with **subtle silver-gray streaks at the temples (`#9CA3AF`)**. |
| **Facial Hair** | **Neat classic Sri Lankan mustache (`#1C1C21`)** — well-trimmed, friendly, never villainous. |
| **Eyes** | Warm, gentle dark-brown eyes (`#2E1C11`), slightly heavy upper eyelids showing hardworking fatigue + deep kindness. |
| **Build** | Medium-lean sturdy frame, slightly broader shoulders (`head-to-body ratio 1:6.2`). |

### Preconfigured Outfit Variants
| Outfit ID | When Used | Exact Colors & Details |
|---|---|---|
| `home_sarong` | Home living room, veranda, evening tea, garden | Classic **blue-and-white checkered Sri Lankan sarong** (`#1D4ED8` / `#DBEAFE` / `#1E3A8A` grid) + comfortable **white cotton short-sleeve shirt or white banian/t-shirt** (`#F8FAFC`, shadow `#E2E8F0`), barefoot indoors or black/brown Bata slippers (`#451A03`) outside. |
| `work_office` | Office, town, bus, parents' meeting, bank | Neatly tucked **pale cream or light-blue button-down shirt** (`#E0F2FE` or `#FEF3C7`), dark charcoal/brown formal trousers (`#374151`), worn brown leather belt (`#78350F`), classic analog wristwatch on left wrist, dark brown leather shoes (`#451A03`). |
| `work_field` | Hard physical work / farming / carrying heavy loads | Rolled-up sleeves earthy khaki/olive shirt (`#A3A380`) + dark work trousers or tucked sarong, cotton hand-towel (`lenso` / `#F1F5F9`) over shoulder. |
| `temple_white` | Temple / religious visits | Crisp white national shirt (`#FFFFFF`) + white sarong (`#F8FAFC`). |

### Signature Props
- Worn brown leather office bag / cloth market bag (`pansa` / shopping bag)
- Black folding umbrella (`#1F2937`)
- Classic wristwatch (`#92400E` strap, `#F8FAFC` dial)
- Old bicycle or commuter bus ticket

---

## 4. Nethmi's School Teacher — සඳමාලි ගුරුතුමිය / Mrs. Sandamali (`char_teacher`)
- **Status:** `LOCKED` *(Display name `"Mrs. Sandamali / සඳමාලි ගුරුතුමිය"` is preconfigured as a culturally authentic default and can be renamed anytime without changing her visual rig.)*
- **Role:** Nethmi's School Class Teacher & Mentor
- **Age:** 38–42 years old
- **Personality & Acting Notes:** Wise, patient, firm yet deeply compassionate. Represents the inspiring Sri Lankan teacher who notices a student's hidden potential, stays after class to encourage Nethmi, and delivers memorable life lessons.

### Fixed Facial & Body Blueprint
| Attribute | Exact Specification |
|---|---|
| **Skin Tone (Base / Shadow)** | Base `#C48A64` · Shadow `#A36C48` |
| **Face Shape** | Graceful oval face, poised posture, serene brow. |
| **Hair Style & Color** | Thick dark-black hair (`#18181D`) parted cleanly and tied in a **neat traditional low bun (`konde`)** at the nape of her neck, secured with a subtle gold/tortoiseshell hairpin (`#D97706`). |
| **Signature Accessory** | **Slim rectangular reading glasses** (thin dark-bronze/burgundy frame `#5C2D2D`, subtle lens glare) + small gold stud earrings (`#F59E0B`). |
| **Eyes** | Calm, observant warm brown eyes (`#3B2314`), gentle smile lines. |
| **Build** | Graceful upright posture (`head-to-body ratio 1:6.0`). |

### Preconfigured Outfit Variants
| Outfit ID | When Used | Exact Colors & Details |
|---|---|---|
| `saree_teal` *(Default Signature)* | School classroom, staffroom, prize-giving, parent meeting | Traditional Sri Lankan **Osariya / neat pleated saree** in **calm pastel teal (`#0D9488` / `#5EEAD4` border with subtle gold trim `#F59E0B`)**, matching short-sleeve blouse (`#0F766E`), modest sandals (`#78350F`), thin gold bangle on left wrist. |
| `saree_cream_gold` | Prize-giving, special school assembly, temple/formal events | Elegant **ivory-cream saree (`#FFFBEB`)** with maroon & gold border (`#991B1B` / `#D97706`). |
| `saree_lavender` | Alternate school day (for multi-day story continuity) | Soft **lavender/lilac cotton saree (`#A78BFA`)** with silver-white border (`#F3F4F6`). |

### Signature Props
- Attendance register / red-ink grading pen (`#DC2626`)
- White chalk piece & wooden duster
- Stack of student exam papers / textbook

---

## Existing `CharacterSvg` Integration

Use the exported component only inside a React/Remotion workspace that already exists. Its current supported props are `characterId`, `outfit`, `expression`, `facing`, `height`, `showShadow`, `frame`, `motion`, and `style`. In a Remotion host, `frame` is typically supplied by the existing `useCurrentFrame()` call:

```tsx
<CharacterSvg
  characterId="char_nethmi"
  outfit="school_uniform"
  expression="determined"
  facing="right"
  frame={frame}
  motion="walk"
/>
```

`CharacterSvg` does not accept `pose` or `prop` props. Use only its supported motion values (`idle`, `walk`, `talk`, `emphasis`, `none`). The character's base prop comes from `registry.json`; scene props need support in the existing host composition. Do not pass storyboard-only prop IDs as component props or claim a prop is drawn without checking the target renderer.
