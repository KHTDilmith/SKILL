# Sri Lankan Location Blueprints (40 Places)

> **REUSE LAW:** Always pick from these **40 Fixed Locations** (`loc_01` – `loc_40`) before inventing a new scene. Keeping architectural layouts, wall colors, and landmarks consistent across episodes builds a deeply recognizable Sri Lankan world for both **9:16 Vertical Shorts** and **16:9 Landscape Long Videos**.

> **Implementation status:** This document describes reusable visual blueprints, not 40 finished components. `locations/SceneBackdrop.tsx` currently registers only `loc_01_nethmi_living_room`, `loc_02_nethmi_study_bedroom`, `loc_04_nethmi_home_garden_gate`, `loc_17_office_workplace`, and `loc_19_hospital_clinic`. Check the dispatcher before using a location in a render; for other IDs, report `Blueprint only` until a component is implemented and registered.

---

## Dual-Format Framing Standard (Applies to All 40 Locations)
- **`16:9` (1920×1080):** Show the full horizontal stage — left/right environmental context, 2–4 characters conversing comfortably, wide sky/architecture.
- **`9:16` (1080×1920):** Use the **central 60% vertical core** of the same Remotion `<SceneBackdrop />` with extended vertical sky/ceiling/foreground floor, keeping character faces in `y: 420–980` (clear of top UI and bottom captions).

---

## Category A — Home & Family (`loc_01` – `loc_05`)

### `loc_01_nethmi_living_room` — නෙත්මිගේ නිවසේ සාලය (Nethmi's Home Living Room)
- **Visual Blueprint:** Warm cream plastered walls (`#FEF3C7`), polished red-cement floor (`#991B1B` / `#B91C1C`), wooden cane-back chairs (`kane putu`), small teak coffee table with lace doily, Sinhala wall calendar, framed family photo, wooden window with white lace curtains overlooking green palms.
- **Palette:** Warm Cream `#FEF3C7` · Red Cement `#A63A32` · Teak Wood `#6B3E26` · Evening Warm Lamp `#F59E0B`.
- **Ambient Motion:** Slowly spinning ceiling fan, gentle curtain breeze, warm dust motes in afternoon sunbeam.

### `loc_02_nethmi_study_bedroom` — නෙත්මිගේ පාඩම් කාමරය (Nethmi's Study Bedroom)
- **Visual Blueprint:** Soft pastel blue-cream wall (`#E0F2FE`), simple wooden study desk by the window, stacked CR exercise books, plastic pen cup, small desk lamp, wall timetable (`කාලසටහන`) pinned above desk, single bed with floral bedspread in background, mosquito net tied up.
- **Palette:** Pastel Sky `#E0F2FE` · Warm Desk Lamp `#FDE68A` · Night Window Indigo `#1E293B`.
- **Ambient Motion:** Flickering warm study lamp glow at night, drifting moths/fireflies outside window, swaying curtain.

### `loc_03_home_kitchen_veranda` — මුළුතැන්ගෙය සහ කෑම මේසය (Home Kitchen & Dining Area)
- **Visual Blueprint:** Modest tiled/cement Sri Lankan kitchen, wooden dining table with plastic tablecloth, clay pot (`wathura muttiya`), electric kettle / gas stove, steaming ceramic tea cups, dish rack, open back doorway showing banana trees.
- **Palette:** Warm Terracotta `#C26D4A` · Cream Wall `#FDE68A` · Steam White `#F8FAFC`.
- **Ambient Motion:** Rising tea/rice steam wisps, gentle sunlight shaft through kitchen window.

### `loc_04_nethmi_home_garden_gate` — නිවසේ මිදුල සහ ගේට්ටුව (Home Front Garden, Veranda & Gate)
- **Visual Blueprint:** Half-wall veranda (`istoppuwa`) with pillar, swept sandy courtyard (`midula`), red hibiscus (`wada mal`) & jasmine bushes, coconut palm framing top corner, iron/wooden front gate opening onto the village lane, concrete letterbox.
- **Palette:** Lush Palm Green `#15803D` · Sandy Courtyard `#E7D3B0` · Hibiscus Red `#DC2626`.
- **Ambient Motion:** Swaying palm fronds, falling jasmine petals, fluttering butterfly, rain splashing off veranda roof.

### `loc_05_neighbor_veranda` — අසල්වැසි නිවසේ ඉස්තෝප්පුව (Neighbor's Veranda / Amaya's House)
- **Visual Blueprint:** Distinct pale mint-green exterior wall (`#D1FAE5`) so it never confuses with Nethmi's cream house, woven plastic chairs, potted bougainvillea (`#DB2777`), brass birdcage or potted ferns, low parapet wall.
- **Palette:** Pale Mint `#D1FAE5` · Bougainvillea Pink `#DB2777` · Warm Terracotta Floor `#B45309`.
- **Ambient Motion:** Swaying hanging ferns, passing shadows of clouds.

---

## Category B — Education (`loc_06` – `loc_11`)

### `loc_06_school_gate_grounds` — පාසල් ගේට්ටුව සහ පිට්ටනිය (School Gate & Grounds)
- **Visual Blueprint:** Whitewashed brick school entrance pillars with Sinhala arched nameboard (`මහා විද්‍යාලය`), open iron gate, tall Mara/rain tree providing shade, flagpole with Sri Lankan flag, grassy playground, two-story cream school building in background.
- **Palette:** Cream Concrete `#F5F5DC` · School Lawn `#22C55E` · Sky Blue `#38BDF8`.
- **Ambient Motion:** Fluttering flag, drifting clouds, swaying Mara tree leaves, students walking in background.

### `loc_07_school_classroom` — පාසල් පන්ති කාමරය (School Classroom)
- **Visual Blueprint:** Half-wall open-air Sri Lankan classroom (breezy corridor outside), large dark-green/black chalkboard (`#1E3A2F`) with Sinhala notes & chalk tray, teacher's wooden desk & chair at front, rows of twin wooden student desks & benches, framed picture & wall chart.
- **Palette:** Chalkboard Green `#1E3A2F` · Cream Wall `#FEF9C3` · Teak Desks `#854D0E`.
- **Ambient Motion:** Dust motes in open-corridor sunlight, gently swinging classroom wall charts, chalk dust puff.

### `loc_08_school_library` — පාසල් පුස්තකාලය (School / Public Library)
- **Visual Blueprint:** Tall wooden bookshelves packed with colorful spines, long wooden reading tables with chairs, `"නිශ්ශබ්දතාවය රකින්න"` (Keep Silence) wall placard, high louvered windows letting in soft diagonal sunbeams.
- **Palette:** Warm Wood `#78350F` · Soft Parchment `#FEF3C7` · Quiet Teal Accent `#0F766E`.
- **Ambient Motion:** Slow floating dust particles in light shafts, gentle page-turning motion.

### `loc_09_extra_tuition_class` — අමතර පන්තිය / ටියුෂන් ශාලාව (Extra Class / Tuition Hall)
- **Visual Blueprint:** Bustling Sri Lankan tuition hall with long rows of plastic chairs/benches, large white dry-erase board (`#F8FAFC`) with red/blue marker equations & Sinhala diagrams, small raised wooden stage with podium & mic, mounted wall fans, colorful motivational poster on wall.
- **Palette:** Bright Whiteboard `#F8FAFC` · Hall Pale Blue `#DBEAFE` · Plastic Chair Blue/Red `#2563EB` / `#DC2626`.
- **Ambient Motion:** Oscillating wall fans, subtle crowd head nods, marker writing reveal.

### `loc_10_school_canteen_corridor` — පාසල් ආපනශාලාව සහ කොරිඩෝව (School Canteen & Corridor)
- **Visual Blueprint:** Open pillared school corridor overlooking a green courtyard, canteen counter with glass showcase of short-eats (rolls, vadai, buns), chalkboard menu with Rs. prices, wooden benches where Nethmi and Amaya share lunch.
- **Palette:** Warm Corridor Ochre `#D97706` · Courtyard Green `#16A34A` · Glass Reflection `#E0F2FE`.
- **Ambient Motion:** Passing students in background, subtle steam from tea urn.

### `loc_11_exam_hall_stage` — විභාග ශාලාව / ත්‍යාග ප්‍රදානෝත්සවය (Exam Hall / Prize-Giving Stage)
- **Visual Blueprint:** Dual-mode main school hall: (1) *Exam Mode:* evenly spaced single wooden desks, wall clock ticking, invigilator aisle; (2) *Prize-Giving Mode:* maroon velvet stage curtains (`#881337`), brass oil lamp (`pahana`), microphone stand, banner & bright stage spotlights.
- **Palette:** Maroon Curtain `#881337` · Spotlight Gold `#FDE047` · Polished Wood `#713F12`.
- **Ambient Motion:** Ticking wall clock hand (Exam) or shimmering spotlight beams & confetti/applause motion (Prize-Giving).

---

## Category C — Religious & Cultural (`loc_12` – `loc_16`)

### `loc_12_temple_pansala` — පන්සල (Buddhist Temple / Pansala)
- **Visual Blueprint:** Pure whitewashed Dagoba (Stupa) rising against sky, sacred Bo tree (`Bo Maluwa`) with fluttering colorful prayer flags (`#2563EB`, `#FACC15`, `#DC2626`, `#FFFFFF`, `#F97316`), white sand courtyard, lotus flower offering altar (`mal asana`), flickering clay oil lamps (`pahan`) and incense smoke.
- **Palette:** Stupa Pure White `#FFFFFF` · Bo Leaf Green `#15803D` · Sunset Gold `#F59E0B` · Lamp Glow `#FDE047`.
- **Ambient Motion:** Gently curling incense smoke, flickering clay lamp flames, fluttering Buddhist flags, rustling Bo leaves.

### `loc_13_masjid` — මුස්ලිම් පල්ලිය (Masjid / Mosque)
- **Visual Blueprint:** Graceful Sri Lankan masjid facade with emerald-green & white dome (`#047857` / `#FFFFFF`), slender minaret with crescent finial, arched geometric entranceway, clean tiled courtyard & ablution (`wudu`) area with palm trees flanking the sides.
- **Palette:** Crisp White `#F8FAFC` · Emerald Green `#047857` · Warm Sandstone `#D6B88C` · Twilight Sky `#1E3A8A`.
- **Ambient Motion:** Soft twilight clouds, warm glowing arch lanterns at dusk, gentle palm sway.

### `loc_14_church` — ක්‍රිස්තියානි පල්ලිය (Christian / Catholic Church)
- **Visual Blueprint:** Classic white-and-cream colonial/Sri Lankan parish church with central steeple & cross, arched wooden doors, stained-glass window accents, peaceful front lawn with frangipani (`araliya`) trees and stone benches.
- **Palette:** Ivory White `#FFFBEB` · Terracotta Roof `#B45309` · Stained-Glass Blue/Amber `#2563EB` / `#F59E0B`.
- **Ambient Motion:** Soft sunbeams, gentle bell-tower birds flying past, drifting petals.

### `loc_15_hindu_kovil` — හින්දු කෝවිල (Hindu Kovil)
- **Visual Blueprint:** Vibrant tiered Gopuram tower in warm ochre, crimson, teal, and gold accents, red-and-white striped temple boundary wall, hanging mango-leaf/marigold garlands at entrance, brass bell.
- **Palette:** Gopuram Gold `#D97706` · Vermilion Red `#DC2626` · White Stripe `#F8FAFC` · Teal `#0D9488`.
- **Ambient Motion:** Swaying marigold garlands, faint incense smoke, warm sunlit shimmer.

### `loc_16_festival_street` — වෙසක් / අවුරුදු උත්සව වීදිය (Vesak / Avurudu / Festival Street)
- **Visual Blueprint:** Festive Sri Lankan street adaptable by season: glowing handmade octagonal Vesak lanterns (`Wesak Koodu`) & illuminated Thorana pandol at night; OR festive Avurudu bunting flags, banana-trunk archway, and outdoor games ground by day.
- **Palette:** Deep Festival Night `#0F172A` · Lantern Gold/Pink/Teal `#FACC15` / `#EC4899` / `#14B8A6`.
- **Ambient Motion:** Gently spinning/swaying paper lanterns, twinkling fairy lights, warm glowing fireflies.

---

## Category D — Work & Civic (`loc_17` – `loc_22`)

### `loc_17_office_workplace` — කාර්යාලය (Government / Private Office)
- **Visual Blueprint:** Standard Sri Lankan office interior with cream/light-gray walls, rows of wooden/metal desks stacked with manila file folders, desktop computer, ceiling fan, frosted glass boss cabin in back, wall clock, calendar.
- **Palette:** Office Gray-Cream `#F1F5F9` · Manila Folder Tan `#D97706` · Desk Charcoal `#334155`.
- **Ambient Motion:** Spinning ceiling fan, blinking computer screen light, ticking wall clock.

### `loc_18_bank_post_office` — බැංකුව / තැපැල් කාර්යාලය (Bank / Post Office)
- **Visual Blueprint:** Tiled public counter hall with numbered teller windows (`1`, `2`, `3`), queue stanchions, wooden waiting bench, red Sri Lankan postbox outside (Post Office variant) or glass entrance & ATM kiosk (Bank variant).
- **Palette:** Clean Tile `#E2E8F0` · Counter Navy/Red `#1E3A8A` / `#B91C1C` · Warm Wood `#78350F`.
- **Ambient Motion:** Digital queue number changing, sliding glass door, subtle fluorescent glow.

### `loc_19_hospital_clinic` — රෝහල / බෙහෙත් ශාලාව (Hospital / Clinic Waiting Room)
- **Visual Blueprint:** Clean pale-mint/white corridor (`#ECFDF5`), rows of metal/blue waiting chairs, doctor's closed door with Sinhala plaque (`වෛද්‍යවරයා`), wall health poster, ceiling tube light, quiet emotional atmosphere.
- **Palette:** Clinical Mint `#ECFDF5` · Chair Blue `#3B82F6` · Soft Fluorescent White `#F8FAFC`.
- **Ambient Motion:** Slow blinking door status light, quiet shadows of passing nurse.

### `loc_20_grama_niladhari_civic` — ග්‍රාම නිලධාරී / ප්‍රාදේශීය ලේකම් කාර්යාලය (Grama Niladhari / Civic Office)
- **Visual Blueprint:** Simple community office room with wooden counter, heavy bound register books, wooden noticeboard pinned with Sinhala announcements, plastic waiting chairs, open louvered window with green trees outside.
- **Palette:** Cream Plaster `#FEF3C7` · Ledger Maroon `#7F1D1D` · Wood `#78350F`.
- **Ambient Motion:** Rustling papers on noticeboard from ceiling fan breeze.

### `loc_21_garment_workshop` — ඇඟලුම් කම්හල / වැඩපොළ (Garment Factory / Tailor Workshop)
- **Visual Blueprint:** Long workbenches with sewing machines, spools of colorful thread, neatly folded fabric stacks, overhead tube lights, large wall clock showing late evening overtime hours.
- **Palette:** Industrial Light Gray `#E5E7EB` · Fabric Accents `#2563EB` / `#EC4899` · Warm Task Lamp `#FDE047`.
- **Ambient Motion:** Subtle rhythmic sewing needle motion, overhead fan rotation.

### `loc_22_farm_construction_site` — කෘෂි / ඉදිකිරීම් වැඩබිම (Outdoor Labor / Farm Workplace)
- **Visual Blueprint:** Sunlit outdoor workplace showing hardworking dignity — either a terraced vegetable plot/paddy work area OR a modest house-building site with red bricks, cement bags, wooden scaffolding, and a shade tree with a water jug.
- **Palette:** Earthy Clay `#B45309` · Brick Red `#991B1B` · Harsh Midday Sky `#7DD3FC` / Golden Dusk `#FB923C`.
- **Ambient Motion:** Shimmering midday heat waves or drifting golden evening dust.

---

## Category E — Markets, Shops & Food (`loc_23` – `loc_29`)

### `loc_23_village_grocery_kade` — ගමේ සිල්ලර කඩේ (Village Grocery / Sillara Kade)
- **Visual Blueprint:** Cozy Sri Lankan corner shop with wooden counter, hanging sachets (shampoo/biscuit strips) along the top beam, glass jars of toffees/murukku, sacks of rice & dhal on floor, brass/digital scale, hand-painted Sinhala signboard.
- **Palette:** Warm Ochre `#D97706` · Wooden Counter `#78350F` · Colorful Sachet Accents.
- **Ambient Motion:** Gently swaying hanging sachets in breeze, warm bulb glow at dusk.

### `loc_24_bookshop_communication` — පොත් හල සහ කොමියුනිකේෂන් එක (Bookshop & Communication Shop)
- **Visual Blueprint:** Glass storefront with Sinhala sign (`පොත් හල`), shelves lined with CR books, colorful Atlas pens, geometry boxes, photocopy machine behind counter, schoolbags hanging near the doorway.
- **Palette:** Crisp Blue Sign `#1D4ED8` · Warm Paper White `#FFFBEB` · Stationery Multicolor.
- **Ambient Motion:** Photocopy scanner green light sweep, swinging shop-door bell.

### `loc_25_tea_shop_hotel` — තේ කඩේ / හෝටලය (Sri Lankan Tea Shop / Small Hotel)
- **Visual Blueprint:** Classic wooden-and-glass short-eats showcase at the entrance (samosas, parata, hoppers, buns), tea boiler steaming behind counter, formica-topped tables with plastic stools, radio playing softly, warm inviting yellow light.
- **Palette:** Warm Tea Amber `#B45309` · Showcase Glass `#FEF3C7` · Wall Cream `#FDE68A`.
- **Ambient Motion:** Rising kettle/tea steam, swinging ceiling fan.

### `loc_26_weekly_fair_pola` — සතිපොළ (Weekly Village Fair / Pola)
- **Visual Blueprint:** Bustling open-air market under colorful tarpaulin awnings (blue, orange, green), woven reed baskets overflowing with red onions, carrots, leafy greens, bananas, and coconuts, wooden stalls, lively community crowd.
- **Palette:** Tarpaulin Blue `#2563EB` · Produce Green/Orange `#16A34A` / `#EA580C` · Sunlit Dirt `#D6B88C`.
- **Ambient Motion:** Gently flapping tarpaulin edges, drifting clouds, bustling background silhouettes.

### `loc_27_pharmacy` — ෆාමසිය (Pharmacy / Osu Sala)
- **Visual Blueprint:** Bright clean storefront with green cross symbol, glass counter, neat shelves of medicine boxes, wooden waiting chair, clear Sinhala/English `"ෆාමසිය"` signboard.
- **Palette:** Clean White `#F8FAFC` · Medical Green `#16A34A` · Cool Glass `#E0F2FE`.
- **Ambient Motion:** Soft neon/LED pharmacy cross glow at evening.

### `loc_28_bakery_cake_shop` — බේකරිය (Neighborhood Bakery)
- **Visual Blueprint:** Warm golden interior, tiered glass pastry display with birthday cakes, fish buns, and roast paan loaves, warm wood shelves, striped red-and-cream awning outside.
- **Palette:** Golden Crust `#D97706` · Cream `#FFFBEB` · Awning Red `#DC2626`.
- **Ambient Motion:** Subtle warm aroma/steam wisps, glowing display lights.

### `loc_29_town_street_supermarket` — නගරයේ ප්‍රධාන වීදිය (Busy Sri Lankan Town Street / Supermarket Front)
- **Visual Blueprint:** Two-story commercial buildings with colorful Sinhala/Tamil/English shop signs, zebra crossing on asphalt road, overhead power lines, modern glass supermarket facade alongside traditional shops, passing tuk-tuks & buses.
- **Palette:** Asphalt Gray `#475569` · Vibrant Shop Signage · Sky `#60A5FA` / Evening Streetlamp `#FBBF24`.
- **Ambient Motion:** Passing traffic parallax, blinking traffic light, glowing shop windows at dusk.

---

## Category F — Transport & Streets (`loc_30` – `loc_35`)

### `loc_30_main_bus_stand` — ප්‍රධාන බස් නැවතුම්පොළ (Main Bus Stand)
- **Visual Blueprint:** Covered corrugated-roof concrete bays with route number signs (`138`, `120`, etc.), red CTB buses and colorful private buses parked in bays, small snack/newspaper kiosk, commuters waiting with bags & umbrellas.
- **Palette:** Concrete Gray `#94A3B8` · CTB Bus Red `#DC2626` · Private Bus Blue/White `#2563EB`.
- **Ambient Motion:** Subtle bus engine exhaust puff, drifting clouds, walking commuter silhouettes.

### `loc_31_inside_bus` — බස් රථය ඇතුළත (Inside a Sri Lankan Bus)
- **Visual Blueprint:** Iconic side-window view with sliding aluminum window frames, blue/maroon vinyl seats, overhead metal grab rails & hanging straps, small Buddha/floral garland or sticker near front windshield, passing greenery/townscape outside windows.
- **Palette:** Vinyl Seat Blue `#1D4ED8` · Metal Rail `#CBD5E1` · Passing Landscape Parallax.
- **Ambient Motion:** Smooth continuous outside scenery scroll, gentle vertical bus suspension bob, swaying grab straps, rain streaks on glass (rain variant).

### `loc_32_roadside_bus_halt` — පාර අයිනේ බස් හෝල්ට් එක (Roadside Bus Halt)
- **Visual Blueprint:** Small covered concrete/metal bus shelter with wooden bench, blue `"බස් නැවතුම"` sign pole, tall tropical tree behind shelter, asphalt road with yellow edge line, distant shops or paddy fields.
- **Palette:** Shelter Concrete `#CBD5E1` · Sign Blue `#1D4ED8` · Asphalt `#475569`.
- **Ambient Motion:** Passing vehicles, swaying leaves, heavy monsoon rain curtain dripping off shelter roof (iconic emotional scene!).

### `loc_33_tuktuk_stand` — ත්‍රීවීල් පාර්ක් එක (Three-Wheeler / Tuk-Tuk Stand)
- **Visual Blueprint:** Shady street corner under a large banyan/bo/rain tree with 2–3 colorful Sri Lankan three-wheelers (red, green, blue) parked neatly, small wooden bench for drivers, nearby tea shop.
- **Palette:** Tuk-Tuk Red/Green/Blue `#DC2626` / `#15803D` / `#2563EB` · Tree Shade `#14532D`.
- **Ambient Motion:** Dappled leaf shadows shifting, gentle vehicle idle bounce.

### `loc_34_railway_station_train` — දුම්රිය ස්ථානය / දුම්රිය ඇතුළත (Railway Station & Train)
- **Visual Blueprint:** Heritage Sri Lankan railway platform with white-and-black Sinhala/Tamil/English station nameboard, red-roofed shelter, hanging brass bell, railway tracks curving into palm trees — plus matching red/blue train carriage interior view.
- **Palette:** Heritage Cream `#FEF3C7` · Station Roof Red `#B91C1C` · Train Red/Blue `#DC2626` / `#1E40AF`.
- **Ambient Motion:** Approaching train headlight glow, passing palm-tree parallax, gentle carriage sway.

### `loc_35_village_lane` — ගමේ පාර (Rural Village Lane / Gravel & Tar Road)
- **Visual Blueprint:** Winding narrow Sri Lankan village road bordered by live green fences (`wetahira` / hibiscus hedges), coconut & jak trees, wooden electric poles with wires, distant tiled roofs peeking through foliage.
- **Palette:** Tar/Gravel Warm Gray `#78716C` · Lush Tropical Green `#16A34A` · Golden Sky `#FDBA74`.
- **Ambient Motion:** Drifting clouds, swaying palms, flying birds/mynahs, falling dry leaves.

---

## Category G — Nature & Public Spaces (`loc_36` – `loc_40`)

### `loc_36_paddy_field_bund` — වෙල් යාය සහ නියර (Paddy Field & Bund / Niyara)
- **Visual Blueprint:** Expansive emerald-green (or golden harvest) rice paddies stretching to misty hills, narrow earthen footpath (`niyara`) leading forward, lonely watch-hut (`pela`) in distance, white egrets (`koka`) perched in field.
- **Palette:** Emerald Paddy `#22C55E` (or Harvest Gold `#EAB308`) · Misty Hills `#64748B` · Sunrise Pink/Gold `#FB923C`.
- **Ambient Motion:** Rippling waves across rice stalks, gliding white egrets, slow sunrise rays.

### `loc_37_village_lake_wewa` — ගමේ වැව් තාවුල්ල (Village Lake / Wewa Tank Bund)
- **Visual Blueprint:** Calm reflective village tank (`wewa`) dotted with pink lotus flowers, grassy bund embankment with a grand Kumbuk tree, wooden bench or stone steps (`mankada`), white stupa silhouette across the water.
- **Palette:** Reflective Water Blue `#38BDF8` (Sunset `#F97316`) · Lotus Pink `#EC4899` · Kumbuk Green `#166534`.
- **Ambient Motion:** Gentle water ripples, swaying lotus pads, golden sunset shimmer on water.

### `loc_38_beach_promenade` — මුහුදු වෙරළ / ගාලු මුවදොර (Beach / Galle Face-Style Promenade)
- **Visual Blueprint:** Open coastal promenade with low stone wall, golden sandy beach, rolling turquoise ocean waves, leaning coconut palms, colorful kites in the evening sky, distant fishing boats or city skyline.
- **Palette:** Ocean Teal `#0284C7` · Golden Sand `#FDE68A` · Sunset Coral `#F97316`.
- **Ambient Motion:** Rolling shoreline foam, flying kites bobbing in sea breeze, drifting clouds.

### `loc_39_public_park_playground` — මහජන උද්‍යානය / ක්‍රීඩා පිටිය (Public Park & Playground)
- **Visual Blueprint:** Tree-lined gravel walking path, wooden park benches, simple playground swing/slide in background, blooming Tabebuia/Flamboyant trees (`May Mara` red/pink blossoms), open lawn for reflection or friendly talks.
- **Palette:** Park Lawn `#22C55E` · May Mara Blossom `#EF4444` · Path Warm Beige `#D6D3D1`.
- **Ambient Motion:** Gently falling red blossoms, empty swing swaying softly, warm sunbeams.

### `loc_40_hill_country_tea_road` — කඳුකර තේ වතු පාර (Misty Hill-Country Tea Estate Road)
- **Visual Blueprint:** Rolling velvet-green terraced tea hills, winding misty mountain road with stone retaining wall, tall shade trees, distant waterfall ribbon, cool morning mist drifting through the valley — ideal for inspiring "keep climbing" motivational metaphors!
- **Palette:** Tea-Leaf Emerald `#15803D` · Cool Mountain Mist `#E2E8F0` · Sunrise Gold `#FCD34D`.
- **Ambient Motion:** Drifting mist layers across hills, swaying tea bushes, sun breaking through mountain clouds.
