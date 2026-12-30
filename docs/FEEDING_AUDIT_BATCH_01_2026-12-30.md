# Aquarium Adventures — Feeding audit Batch 01 (first 30 catalogue entries)

**Date:** 30 December 2026  
**Scope:** First 30 fish, in canonical order, from the active inventory section of `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`.  
**Audit type:** Initial evidence inventory and routing review after restoring the approved nine-category template.  
**Status:** First-pass inventory recorded; no fish in this batch is declared fully Feeding-audited.

## Findings

The first 30 catalogue entries contain **19 connected species-specific diet/feeding summaries**, **one orphaned Banded Archerfish profile under a mismatched ID**, and **10 entries with no species-specific Feeding notes found under their canonical inventory IDs**. The 19 connected summaries mostly describe natural diet and broad suitable food types. They do not, by themselves, establish all nine categories. These older `dietAndHealth` summaries were previously routed as Health text rather than Feeding content; the new app fallback now separates feeding sentences from health cautions, with live verification still pending. Adult/juvenile/fry frequency, breeding/recovery feeding, measured portions, food-size/preparation, nutritional rotation, and community feeding management remain incomplete or unverified for most of this group.

### Existing feeding evidence located (19)

| # | Fish | Current source evidence | Audit result / missing detail |
|---:|---|---|---|
| 1 | Giraffe cichlid — `nimbochromis-venustus` | Piscivore; accepts dead meaty foods such as prawns and fish flesh; live feeder fish are not necessary; avoid mammalian meat. | Natural diet and suitable foods present. Adult/juvenile/fry schedules, breeding/recovery diet, portions, food size/preparation and feeding management remain open. |
| 3 | Smallscale archerfish — `toxotes-microlepis` | FishBase-derived summary lists terrestrial insects, zooplankton, crustaceans and aquatic insect larvae. | Natural diet present; captive food acceptance, frequency, portions and delivery/access remain open. |
| 4 | Spotted archerfish — `toxotes-chatareus` | Surface-feeding on insects and floating material; crustaceans and small fish also recorded. | Natural diet/feeding adaptation present; captive diet breadth, frequency, portions and management remain open. |
| 5 | African banded barb — `enteromius-fasciolatus` | Omnivorous: small worms, crustaceans, insects and plant matter; feeds from plant surfaces. | Natural diet and broad suitable food types present; schedule, portions, size/preparation and variety need evidence. |
| 6 | Assimilis barb — `dawkinsia-assimilis` | Described only as a likely omnivorous forager; complete species-specific diet remains uncertain. | Explicitly provisional. Do not convert “likely” into a confirmed feeding prescription. |
| 7 | Border barb — `amatolacypris-trevelyani` | Aquatic and terrestrial insects, especially mayfly nymphs, plus seeds and algae. | Natural diet present; captive food acceptance and full schedule remain open. |
| 8 | Cherry barb — `puntius-titteya` | Small omnivore; quality small pellets/flakes with small live/frozen foods such as Daphnia, Artemia and insect larvae. | Broad food types present; explicit frequency, portions, particle size, variety/rotation and access management remain open. |
| 9 | Eight-band barb — `desmopuntius-endecanalis` | Probable micropredator on small insects, worms, crustaceans and zooplankton; live/frozen foods and quality small prepared foods; prepared food should not be the sole diet. | Provisional natural diet and food variety present; uncertainty must remain visible. |
| 10 | Eight-banded false barb — `eirmotus-octozona` | Species-specific diet is insufficiently documented; small live foods and appropriately sized prepared foods are suggested for assessment after feeding ecology is confirmed. | Correctly unresolved; no generic schedule or portion should be invented. |
| 11 | Filament barb — `dawkinsia-filamentosa` | Foraging omnivore taking worms, insects, crustaceans, plant material and organic debris; varied live/frozen and quality prepared foods. | Natural diet and variety present; frequency, portion, food preparation and community access remain open. |
| 12 | Five-banded barb — `desmopuntius-pentazona` | Small omnivore/micropredator; small live/frozen invertebrates and suitable prepared foods. | Broad food types present; frequency, portions, food-size and feeding access remain open. |
| 13 | Melon barb — `haludaria-fasciata` | Foraging omnivore taking diatoms, algae, detritus, small insects, worms, crustaceans and zooplankton; varied live/frozen foods and prepared foods with plant/algal matter. | Natural diet and variety present; schedule, portions, preparation and access need evidence. |
| 14 | Slender barb — `enteromius-unitaeniatus` | SANBI records aquatic invertebrates and grass seeds. | Natural diet present; aquarium feeding regime remains unresolved. |
| 15 | Tiger barb — `puntigrus-tetrazona` | Likely omnivore taking aquatic invertebrates, plant matter and detritus; quality prepared foods with Daphnia, Artemia and insect larvae. | Provisional natural diet and food types present; frequency, portions, food-size/preparation and community access remain open. |
| 16 | Siamese fighting fish — `betta-splendens` | Predominantly carnivorous, taking small aquatic invertebrates; suitable betta pellets and varied small frozen/live foods. | Natural diet and broad food types present; explicit frequency, portions, food size, rotation and leftover management remain open. |
| 17 | Rainbow cichlid — `herotilapia-multispinosa` | Natural diet includes detritus, algae and plant material; aquarium diet described as quality cichlid pellets with plant/algal content and varied frozen/live foods. | Natural diet and variety present; frequency, portions, preparation and feeding access remain open. |
| 18 | African butterfly cichlid — `anomalochromis-thomasi` | Accepts quality cichlid pellets and varied live/frozen foods; natural feeding guild remains insufficiently researched. | Food types present; natural diet, frequency, portions and feeding management remain open. |
| 19 | Agassiz's dwarf cichlid — `apistogramma-agassizii` | Carnivorous, feeding mainly on benthic invertebrates; Artemia, Daphnia, chironomid larvae and suitable sinking prepared foods. | Natural diet and suitable foods present; frequency, portions, food preparation, breeding/recovery and access remain open. |
| 20 | Altum angelfish — `pterophyllum-altum` | Wild-caught fish may initially need live foods before transition to frozen/prepared foods. | Feeding-transition note present; natural diet detail, frequency, portions, food variety and management need further evidence. |

### Orphaned Feeding profile — identity mapping issue (1)

- Banded archerfish — catalogue inventory ID `toxotes-jaculator`; researched profile key `toxotes-jaculatrix`. The profile contains species-specific feeding evidence but is not connected to the canonical inventory row. Resolve the key mismatch before marking this fish audited.

### No species-specific Feeding notes located (10)

These records retain the nine-heading template, but the initial research-profile source scan found no species-specific Feeding note under their canonical inventory IDs. They remain unresolved; this is not evidence that the fish do not eat or that a generic diet is appropriate.

2. Banded archerfish — inventory ID `toxotes-jaculator`; a researched profile exists as `toxotes-jaculatrix` but is not connected under the inventory ID. Resolve the identity-key mismatch before marking its Feeding audit passed.  
21. Banded tilapia — `tilapia-sparrmanii`  
22. Blue acara — `andinoacara-pulcher`  
23. Blue neon cichlid — `paracyprichromis-nigripinnis`  
24. Caaguazú eartheater — `gymnogeophagus-caaguazuensis`  
25. Cape kurper — `sandelia-capensis`  
26. Chisel-tooth cichlid — `cincelichthys-bocourti`  
27. Dacrya acara — `guianacara-dacrya`  
28. Dewindti cichlid — `aulonocranus-dewindti`  
29. Dwarf angelfish (Leopold's angelfish) — `pterophyllum-leopoldi`  
30. Eastern Cape kurper — `sandelia-bainsii`

## Routing and preservation decisions

- Existing legacy notes such as `Suitable food types`, `Feeding behaviour and method`, `Portion sizes`, `Feeding access in community aquariums`, `Leftover food and removal`, `Signs of underfeeding` and `Signs of overfeeding` are preserved as evidence statements and routed into the nine approved categories.
- A natural-diet statement is not automatically a complete aquarium diet.
- A food list is not a feeding schedule. Do not infer frequency, portions or meal duration from a list of foods.
- “Likely”, “may”, “reported” and “not verified” qualifiers must be preserved.
- Breeding first-food notes remain distinct from adult maintenance feeding.
- No species in this batch is marked fully passed in this initial scan.

## Next action

Continue with catalogue entries 31–60 using the same nine-category evidence audit, then reconcile all findings into the active fish profile sources and record per-ID outcomes. Full catalogue audit remains open.
