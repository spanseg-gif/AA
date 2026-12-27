# Aquarium Adventures — Brackish Fish Batch 10 Research Audit

Date: 2026-12-28  
Canonical source: GitHub repository `spanseg-gif/AA` only  
Status: Profiles implemented; build/deployment/live verification pending.

## Scope and selection

Batch 10 adds ten new canonical identities screened against the GitHub-only fish register. All ten have documented natural estuarine occurrence. Water-type tags represent recorded habitats and life stages, not a captive salinity prescription. The batch deliberately excludes mudskippers because their exposed-land and humid-air requirements fall outside the aquarium-only fish scope.

## Identity and habitat audit

| Common name | Scientific identity | Canonical ID | Water tags | Evidence and important limits |
|---|---|---|---|---|
| Kappie Blenny | *Omobranchus woodi* | `omobranchus-woodi` | Brackish, Marine | Southern African estuary endemic; rocky lower estuary habitat; summer nest-spawning with male guarding; larvae exported to sea and postlarvae return. Shy burrower with strong canines; captive diet and tank design unknown. |
| Super Klipfish | *Clinus superciliosus* | `clinus-superciliosus` | Brackish, Marine | Occurs in lower Cape estuaries and open-coast tide pools. Viviparous; field salinity 8–42. Large adults prey on gobies and hermit crabs; not community stock. |
| River Goby | *Glossogobius callidus* | `glossogobius-callidus` | Freshwater, Brackish | Southern African endemic recorded in coastal rivers and estuaries. Benthic invertebrate feeder; guarded egg nests under rocks/hard structures. Size-at-maturity differs between studies using SL and TL; those measurements are not interchangeable. |
| Naked Goby | *Croilia mossambica* | `croilia-mossambica` | Freshwater, Brackish | Rare, small goby of coastal lakes and estuaries; burrows in fine sand and feeds on slow benthic invertebrates. Male guards adhesive eggs. Older regional material warns local collection requires permits and reports poor captive breeding potential. |
| Knysna Sandgoby | *Psammogobius knysnaensis* | `psammogobius-knysnaensis` | Brackish, Marine | Southern African endemic in sandy estuary-mouth/channel habitats; maximum recorded size about 60 mm SL. Spawns in estuaries and marine waters; larvae are exported to sea on nocturnal ebb tides and later return. No reliable aquarium husbandry schedule found. |
| Cape Halfbeak | *Hyporhamphus capensis* | `hyporhamphus-capensis` | Freshwater, Brackish, Marine | Southern African endemic in coastal and estuarine waters; often associated with submerged macrophytes and occasionally enters freshwater. Eggs have adhesive filaments; juvenile and adult diets differ. |
| Prison Goby | *Caffrogobius gilchristi* | `caffrogobius-gilchristi` | Brackish, Marine | Southern African endemic found in estuaries and marine tidal pools. Egg clusters attach to submerged objects; larvae leave on ebb tide and return after marine development. Diet includes small crustaceans, worms, insect larvae and small fish. |
| Short-tailed Pipefish | *Microphis brachyurus* | `microphis-brachyurus` | Freshwater, Brackish, Marine | East African coast to KwaZulu-Natal. Juveniles/subadults are usually estuarine, adults occur upstream in freshwater and a marine larval phase is reported. Male broods eggs in a tail pouch. |
| Longsnout Pipefish | *Syngnathus temminckii* | `syngnathus-temminckii` | Brackish, Marine | Common in southern African estuaries and submerged eelgrass; also offshore. Male broods embryos; breeding occurs in estuaries and sea. Feeds on copepods and amphipods. A field mass-mortality observation near 32°C is not a captive target. |
| Speartail Goby | *Oxyurichthys keiensis* | `oxyurichthys-keiensis` | Brackish | Small western Indian Ocean goby recorded in upper southern African estuaries. Local estuary monograph reports no marine or freshwater records in southern Africa; diet includes small crustaceans and polychaetes. Life history is poorly known. |

## Research decisions and safeguards

- Common names are primary catalogue labels; scientific names remain in profile details and are used for canonical identity checks.
- All ten profiles are connected through the shared fish research profile map.
- Each profile contains the twelve standard research sections and the ten distinct Feeding fields: adult, juvenile and fry frequency; suitable foods; feeding behaviour/method; portions; community feeding access; leftovers; underfeeding signs; and overfeeding signs.
- References are consolidated in the profile References section at the bottom. No website names are placed inline in profile care fields.
- All ten remain `research-incomplete`; none is presented as a completed care profile or stocking approval.
- No exact-identity image with a verified Aquarium Adventures reuse licence was cleared for any Batch 10 species.
- South African import, possession, collection and transport requirements remain unverified. The Naked Goby has an older local collection-permit warning; current requirements must be confirmed with the competent authorities before any acquisition or movement.
- No shop links, marketplace listings, prices or supplier claims were added.

## Inventory checkpoint

- Unique canonical fish records: 792 → 802.
- Freshwater assignments: 730 → 734.
- Brackish assignments: 53 → 63.
- Marine assignments: 32 → 39.
- Water-type pending: 54 (unchanged).
- Reserved photo slots: 802.
- Cleared fish image assignments: 27 (unchanged).
- Water-type assignments overlap where natural life stages/habitats justify more than one directory.

## GitHub implementation files

- `src/data/brackish-fish-research-batch-10.ts`
- `src/data/fish-research-profiles.ts`
- `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`
- `src/data/aquarium-catalog.ts`
- `verification/fish-catalogue-population.test.cjs`
- `.github/workflows/deploy.yml`
- `research/catalogue/fish/brackish-research-queue.md`

## References used

1. Whitfield, A.K. (2025), *Fishes of Southern African Estuaries: From Species to Systems*, Smithiana Monograph No. 4, updated 2025, South African Institute for Aquatic Biodiversity.
2. Mofu et al. (2020), “Life history of the river goby *Glossogobius callidus*,” *Journal of Fish Biology*.
3. Whitfield et al., “Life cycles and challenges for fish species that breed in South African estuaries,” *Journal of Fish Biology*.
4. “Reproductive biologies of *Psammogobius knysnaensis* and *Caffrogobius gilchristi* in a warm-temperate South African estuary” (2024).
5. Coastal Fishes of the Western Indian Ocean, Volume 5, species account for *Croilia mossambica*.
6. FishBase species summaries and field guides for *Microphis brachyurus*, *Oxyurichthys keiensis* and *Caffrogobius gilchristi*.
7. Australian Museum species account for the Short-tail Pipefish.
8. Reef Life Survey species account for the Super Klipfish.

Build, deployment and live verification are still pending at the time this audit was written.
