# Brackish fish research queue

**Status:** active GitHub research queue. Brackish classification is evidence-led and life-stage-specific; a tolerance statement alone is not sufficient to move a freshwater species into Brackish Water.

## Completed research checkpoints

### Brackish fish intake batch 01 — 27 December 2026
Ten new canonical fish listings were added and deployed: African scat, Duncker's river garfish, Zebra blenny, Javanese ricefish, Gulf killifish, Feathered river garfish, Jarbua terapon, New Guinea tiger perch, Paradise threadfin and Indian ricefish. Each has an individual research-incomplete profile and ten distinct Feeding fields. They are not completed stocking approvals.

Deployment verification: GitHub Actions workflow #1612 / run `52156696934` passed build, tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium. Deployed commit: `bfe6c3c7105a9c2b66ae219fb17b9adcf152849b`.

### Brackish fish profile batch 02 — 27 December 2026
Ten existing canonical listings were enriched without creating catalogue rows or changing inventory counts:
- Green chromide — `etroplus-suratensis`
- Orange chromide — `pseudetroplus-maculatus`
- Bumblebee goby — `brachygobius-doriae`
- Knight goby — `stigmatogobius-sadanundio`
- Violet goby (dragon goby) — `gobioides-broussonnetii`
- Empire gudgeon — `hypseleotris-compressa`
- African Angelfish (also called African moony) — `monodactylus-sebae`
- Spotted scat — `scatophagus-argus`
- Figure-eight puffer — `dichotomyctere-ocellatus`
- Green spotted puffer — `dichotomyctere-nigroviridis`

Each profile includes identification, adult size/footprint, habitat, available water data, setup, behaviour, diet, breeding, compatibility assessment, South African legal-status hold, References at the bottom and ten distinct Feeding fields. Unsupported values remain unresolved. The records remain research-incomplete and are not stocking approval.

**Important classification cautions retained:**
- Green and Orange chromides are naturally euryhaline, primarily associated with brackish estuaries/coastal lagoons, and also have freshwater records.
- Bumblebee goby occurs in fresh and brackish habitats; trade misidentification among Brachygobius species is common.
- Knight goby occurs in estuarine zones but is more often recorded in freshwater; low-brackish aquarium guidance is not a universal requirement.
- Violet goby is a large estuarine fish; aquarium guidance favours brackish water, despite broad natural salinity records.
- Empire gudgeon juveniles use estuaries, while adults commonly occupy lower rivers; seawater tolerance is not an adult marine requirement.
- African moony and Spotted scat have life-stage-dependent needs; juvenile brackish care must not be presented as the adult long-term target. Adult marine capacity is required.
- Figure-eight puffer sources conflict: Seriously Fish reports frequent brackish occurrence and a possible longevity benefit around 1.005 SG, while AquaInfo argues it should not be treated as a brackish species. The profile preserves the disagreement and does not prescribe 1.005 SG as mandatory.
- Green spotted puffer occurs in both freshwater and coastal brackish habitats; no universal life-stage transition schedule is claimed.

**Deployment status:** Batch 02 is deployed and verified in GitHub Actions run #1627 (`52159462153`), commit `ccf6337988884207438bf96b40fa1d7346aab1b1`. Build, regression tests, Pages publication, live inventory/deployed-commit checks and Chromium all passed.

## Brackish fish profile review batch 03 — 27 December 2026

Six existing canonical listings were enriched; no new catalogue rows were created:
- Silver moony — `monodactylus-argenteus`
- Spotbanded scat — `selenotoca-multifasciata`
- Royal twig catfish — `sturisoma-panamense`
- Banded archerfish — `toxotes-jaculatrix`
- Smallscale archerfish — `toxotes-microlepis`
- Spotted archerfish — `toxotes-chatareus`

Each profile now has ten distinct Feeding fields, practical adult/juvenile/fry guidance with unknown schedules explicitly qualified, and source references only at the bottom. Unsupported lifespan, captive breeding, salinity-transition, health and South African legal details remain unresolved. All six remain research-incomplete and are not stocking approval.

**Classification refinement:**
- Silver moony: juvenile freshwater entry is documented; adults are associated with estuarine/coastal and marine habitats, and breeding occurs at sea. Freshwater tolerance is not adult freshwater suitability.
- Spotbanded scat: adults commonly school in estuaries/river mouths; juveniles commonly enter freshwater. Naturally recorded across fresh, brackish and marine environments; no universal captive salinity target is asserted.
- Royal twig catfish: reclassified to Freshwater only. The accepted taxonomic account identifies freshwater river habitat and FishBase country records list freshwater salinity. A broad FishBase environment tag includes brackish, but no specific natural brackish population or brackish husbandry need was established.
- Banded archerfish: primarily brackish mangrove/estuary; freshwater occurrence is rare and does not establish a freshwater adult target.
- Smallscale archerfish: primarily freshwater river-associated; brackish occurrence is recorded but no routine salinity requirement is established.
- Spotted archerfish: naturally occurs in both freshwater and brackish habitats; wild breeding is reported in both. Do not transfer Banded Archerfish marine-spawning assumptions to this species.

Source module: `src/data/brackish-fish-research-batch-03.ts`. Profile-map integration commit: `e5170485b46afa773b61b74fe5c045b7af72eddf`. Regression coverage added. Deployment verification for the new batch is pending.

## Remaining brackish-assigned fish requiring profile review
The previous priority review list (Silver moony, Spotbanded Scat, Royal Twig Catfish and the three Archerfish profiles) is now covered by batch 03. Further candidates must be selected only after checking the existing GitHub inventory, canonical identity and natural habitat evidence; do not pad a batch with salt-tolerant freshwater species.

## Research requirements for every further candidate
- Verify canonical scientific identity, common-name aliases and trade-label uncertainty before editing.
- Separate natural habitat, life-stage distribution and captive tolerance. Do not infer brackish classification from salt tolerance alone.
- Record salinity as ppt or SG only when the source gives it; state the life stage and context. Do not convert a broad tolerance into a universal aquarium target.
- Research adult size and footprint, temperature, pH, hardness, diet, behaviour, breeding and parental care.
- Include all ten distinct Feeding fields. If no species-specific feeding schedule exists, say a daily schedule is a practical starting point, not a verified species-specific schedule.
- Keep sources only in one deduplicated References section at the bottom of each profile; no inline website names or citations in factual fields.
- Check South African import, possession, collection and invasive-species rules against current official sources. Unknown status remains explicitly unverified.
- Use only exact-identity images with reuse permission/licence verified; do not allocate an image because a similar species photo exists.
- Keep research-incomplete status visible internally. Do not enable compatibility or stocking advice merely because a draft profile exists.

### Water-type cross-list refinement — 27 December 2026
- Bumblebee goby is listed in Freshwater and Brackish because natural populations are recorded in both habitats.
- Violet goby is listed in Freshwater, Brackish and Marine because natural freshwater, estuarine and marine/offshore records are documented. Aquarium husbandry guidance still favours brackish conditions; cross-listing natural occurrence is not a recommendation to keep it in freshwater.
- The fish inventory remains 762 unique rows; current assignments are 704 freshwater, 25 brackish, 12 marine and 54 water-type-pending (overlapping assignments).
- No new rows were added. The regression test now expects the corrected freshwater assignment count.
