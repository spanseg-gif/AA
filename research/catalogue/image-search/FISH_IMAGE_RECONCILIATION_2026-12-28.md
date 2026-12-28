# Fish image and inventory reconciliation — 28 December 2026

## Scope and source-of-truth

This audit uses only GitHub-native project files in `spanseg-gif/AA`. It joins image records to the bounded `Complete fish inventory` section in `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md` by canonical fish ID. Non-canonical keys are excluded from all coverage counts. No external legacy catalogue, retailer listing, or non-GitHub project source is used.

Audited main-branch source snapshot:
- Latest verified deployed commit at audit start: `c2fe675ba9f2f6158dcc5014e727401dcffe56c5`.
- Canonical inventory file blob: `b887a568587a4f31b24527ab2803327aa4cfeb76`.
- Image candidate registry blob: `be58cd499939990358c02a6627efdd5f6a3e9cdd`.
- Fish preview source blob: `d5142ca394d2b873f2c3ebb1231fc9fa3fb17a68`.
- Catalogue research source blob: `29ce32c22e34309c3e57a835db2061e056a55507`.

## Canonical inventory baseline

A direct parse of the active bounded inventory section returns:
- **828 rows**
- **828 unique canonical IDs**
- **828 unique common-name titles**
- **741 Freshwater assignments**
- **93 Brackish assignments**
- **58 Marine assignments**
- **54 water-type-pending records**

Water-type assignments overlap. Pending is a separate state and must not be treated as confirmed Freshwater. The older 830-row summary in this document's earlier checkpoint is superseded by the direct 828-row source parse and the correction recorded in `research/catalogue/fish/FRESHWATER_BRACKISH_RESEARCH_AUDIT_2026-12-28.md`. The two-row historical discrepancy remains unresolved; do not invent or restore identities based on the old aggregate.

## Image coverage — canonical ID union

Three GitHub-native image sources were joined to the 828 canonical IDs:
1. `src/data/research-image-candidates.json`
2. Image-bearing records in `src/data/fish-preview.ts`
3. Image-bearing records with a non-empty image URL in `src/data/catalogue-research.ts`

Results:
- **111** canonical IDs have a matching record in the dedicated image-candidate registry.
- **7** canonical IDs have an image URL in the fish-preview source; 2 overlap with the dedicated registry, leaving 5 additional IDs.
- **39** canonical IDs have a non-empty image URL in catalogue-research; 9 overlap with the dedicated registry, leaving 30 additional IDs.
- The three sources contain **146 unique canonical fish IDs** with at least one image URL/source record.
- **682 of 828** canonical fish IDs have no image URL/source record in these three audited sources.
- Within the dedicated image-candidate registry, **717 canonical IDs** have no matching registry entry. This is a registry-only gap, not the full three-source gap; the 29 catalogue-research-only and 5 preview-only IDs explain the difference.
- Overlaps: 2 preview/registry IDs; 9 catalogue-research/registry IDs; no preview/catalogue-research overlap.

These are source-record coverage counts. They do not prove that URLs currently load, that images render correctly on the live app, or that every candidate is suitable for final display.

## Dedicated image-candidate registry status

Among the **111 canonical IDs** matched to the dedicated registry:
- **26 cleared**: 25 marked `confirmed_by_user`; 1 marked `source_caption_and_structured_data_confirmed`.
- **83 needs_review**: all 83 have a non-empty image URL, source URL, creator credit and licence field. Of these, 23 explicitly declare `imageMatchType: exact`; the remaining 60 do not carry that explicit match-type field and must not be silently upgraded to exact.
- **2 lookalike_authorised**: Smallscale Archerfish and Pleco L330. They retain `imageMatchType: lookalike`, their canonical target IDs, and the persistent label **“Lookalike image · not an exact species photograph.”** They are not exact-species image clearances.

The 83 provisional candidates may be displayed with the app's explicit provisional label. Their presence does not constitute user confirmation or exact identity clearance. Candidates without adequate reuse metadata must remain unassigned.

## Additional image-bearing source records

- The fish-preview source contributes 5 unique canonical IDs beyond the registry: Guppy, Neon tetra, Platy, Zebra danio and Bronze Cory. Their source statuses are 3 needs-review, 1 permission-required and 1 cleared.
- Catalogue-research contributes 30 unique canonical IDs beyond the registry. Its 39 canonical non-empty image URLs comprise 24 cleared and 15 needs-review records before deduplication against the registry.
- Records explicitly marked `no_match_found` with empty image URLs and records marked `rejected_identity` with empty image URLs are not counted as image coverage.

## App integration and verification

The current `src/data/aquarium-catalog.ts` implementation applies fully attributed image candidates to canonical fish records:
- User-confirmed exact candidates can be marked cleared.
- Attributed `needs_review` candidates can be shown provisionally.
- Lookalikes require an explicit lookalike status, match type and matching canonical target ID.
- Existing cleared images are not silently replaced by lower-confidence candidates.

The regression test `verification/fish-catalogue-population.test.cjs` checks image metadata, exact/provisional candidate handling, lookalike labels and canonical target IDs. The latest deployment workflow **#2114** passed regression tests, type-check/build, Pages publication, live inventory/deployed-commit checks and Chromium app launch for deployed commit `42ec271b2be7e53db7b884c138e7f5aa36e65572`. Its live verification does **not** establish that all 146 image-bearing records load or that every image was visually checked in the rendered catalogue.

## Outstanding work

1. Perform a separate URL-load and rendered-image audit for the 146 canonical image-bearing records; record broken URLs, redirects, wrong subjects, crops and rendering failures without changing identity status automatically.
2. Review the 83 provisional registry candidates visually. Preserve them as clearly labelled candidates while identity remains uncertain; only promote exact matches after evidence and reuse rights are checked.
3. Review the 30 catalogue-research-only and 5 preview-only records for attribution, licence terms, identity and display policy. Do not assume that a status in one source automatically overrides another source.
4. Replace the two authorised lookalikes when suitable exact-taxon photographs become available; retain their labels until replacement.
5. Discover image sources for the 682 canonical IDs with no image URL/source record.
6. Keep image coverage, exact identity, reuse permission, rendered verification, research completeness and South African legal review as separate measures.
7. Resolve the separate 828-versus-830 historical inventory discrepancy from GitHub-native evidence before changing canonical inventory rows.

**Reconciliation status:** Source counts reconciled and recorded. Rendered-image verification remains outstanding. No image count is being presented as a live-render success count.


## Superseding source-count correction — 28 December 2026

A fresh ID-bounded parse of the current `main` versions of `src/data/fish-preview.ts`, `src/data/catalogue-research.ts`, and `src/data/research-image-candidates.json` was run against all 828 IDs in the bounded canonical fish register. It confirms 7 preview IDs (5 beyond the registry), 39 catalogue-research IDs (9 overlapping the registry, 30 additional), and 111 dedicated-registry IDs. There are no preview/catalogue-research overlaps. The corrected unique union is **146**, and **682**, not 683, canonical fish IDs have no image URL/source record in these three sources. The 39 catalogue-research records comprise 24 cleared and 15 needs-review entries. This supersedes the earlier 145/683 and 38/23 totals. All 39 canonical catalogue-research records have non-empty image URL, source URL, creator credit and licence fields; their image URLs are unique within this 39-record subset. This remains source coverage only, not URL-load or rendered-image verification.

The same follow-up clarified the Corydoras group label: `44 assigned` means water-type assigned, not image assigned. See `IMAGE_URL_AND_LIVE_RENDER_AUDIT_2026-12-28.md` for the corrected interpretation and the 41/50 live image observation.


## Attribution and licence metadata check for additional source records — 28 December 2026

A field-by-field pass over the corrected 39 canonical `catalogue-research.ts` image records found that all 39 contain a non-empty image URL, source URL, creator credit and licence field. They split into 24 `cleared` and 15 `needs_review`; there are no duplicate image URLs within these 39 canonical records. Three needs-review licence strings were checked against their individual Wikimedia Commons file pages and corrected in `src/data/catalogue-research.ts`:

- Black ghost knifefish — Commons identifies *Apteronotus albifrons*, author ProjectManhattan, CC BY-SA 4.0, original 2160 × 3840 px. [File page](https://commons.wikimedia.org/wiki/File:Black_Knife_Ghost_Fish.jpg).
- Reticulate loach (Pakistani loach) — Commons identifies *Botia almorhae* and lists *Botia lohachata* as a synonym, author Lukáš Mižoch, CC BY-SA 2.5, original 1024 × 600 px. [File page](https://commons.wikimedia.org/wiki/File:Botia_almorhae.jpg).
- Red-tail black shark — Commons identifies *Epalzeorhynchos bicolor*, author Astellar87, dual-licensed CC BY-SA 4.0 and GFDL 1.2-or-later, original 3648 × 2736 px. [File page](https://commons.wikimedia.org/wiki/File:Epalzeorhynchos_bicolor1.jpg).

The three source-page licence uncertainties are resolved and the corrected metadata has been committed. Their image status deliberately remains `needs_review`: confirming a licence does not by itself confirm crop quality or final visual suitability. The app can now display them with its provisional species-identity label after the deployment passes.

The five preview-only records are Guppy, Neon tetra, Platy, Zebra danio and Bronze Cory: three needs-review, one permission-required (Zebra danio) and one cleared (Bronze Cory). A permission-required image is not a reusable cleared photograph. The app's `FishPhotoSlot` displays needs-review images only when the licence string passes its recorded-licence check. These source statuses and app display rules remain distinct from URL reachability and visual identity review.


## Freshwater photo batch 01 — 28 December 2026

Five additional image candidates were discovered and committed to `src/data/research-image-candidates.json` for fish that were previously absent from all three audited image sources:

| Common name | Canonical ID | Commons file | Creator | Licence | Status |
|---|---|---|---|---|---|
| Assimilis barb | `dawkinsia-assimilis` | [Puntius assimilis.png](https://commons.wikimedia.org/wiki/File:Puntius_assimilis.png) | Haplochromis (derivative crop; original figure author not identified) | CC BY-SA 3.0 | needs_review |
| Jack Dempsey | `rocio-octofasciata-trade-archocentrus` | [Rocio octofasciata.jpg](https://commons.wikimedia.org/wiki/File:Rocio_octofasciata.jpg) | Tomolyka | CC BY-SA 3.0 (GFDL 1.2-or-later also offered) | needs_review |
| Malawi eyebiter | `dimidiochromis-compressiceps` | [Cichlidae - Dimidiochromis compressiceps.JPG](https://commons.wikimedia.org/wiki/File:Cichlidae_-_Dimidiochromis_compressiceps.JPG) | Hectonichus | CC BY-SA 3.0 (GFDL also offered) | needs_review |
| Red shoulder peacock | `aulonocara-hansbaenschi` | [Aulonocara hansbaenschi.jpg](https://commons.wikimedia.org/wiki/File:Aulonocara_hansbaenschi.jpg) | Georgebonbon | CC BY-SA 4.0 | needs_review |
| Sphenozona acara | `guianacara-sphenozona` | [Guianacara sphenozona (6260217551).jpg](https://commons.wikimedia.org/wiki/File:Guianacara_sphenozona_(6260217551).jpg) | Jonathan (Jon) Armbruster | CC BY 2.0 | needs_review |

The Commons file pages identify the target taxa and expose the recorded reuse licences. The selected Jack Dempsey image is the accessible 275 × 224 px Commons original by Tomolyka, rather than the separate 600 × 418 px candidate whose media URL could not be validated in this pass. The Dawkinsia file is a labelled crop from a combined comparison figure; the Red shoulder peacock image is 320 × 215 px; the Sphenozona acara image shows a hand-held specimen. Those caveats are retained in each candidate record. All five remain provisional; none is cleared or described as user-confirmed.

**Updated source-count reconciliation:** 828 canonical fish IDs; 116 have a matching dedicated-registry record; 7 have a preview image; 39 have a catalogue-research image. The five new registry IDs do not overlap the preview or catalogue-research sets. Cross-source union is now **151 canonical fish IDs**, leaving **677** with no image URL/source record in the three audited sources. Preview/registry overlap remains 2; catalogue-research/registry overlap remains 9; preview/catalogue-research overlap remains 0. These are source-record counts, not URL-load or rendered-image counts.

The remaining first 50 queue is not fully resolved: this pass produced five candidate records, not 50. The next search pass should continue from the same canonical missing-image queue, preserving common names and excluding unresolved identities from exact-match claims.


## Freshwater photo batch 02 — 28 December 2026

Twelve new candidates have been committed for canonical IDs previously absent from the three audited image sources:

| Common name | Canonical ID | Commons file | Creator | Licence |
|---|---|---|---|---|
| Panda Cory | `hoplisoma-panda` | [Panda Corydoras.jpg](https://commons.wikimedia.org/wiki/File:Panda_Corydoras.jpg) | Chronotopian | CC BY-SA 3.0 |
| Peppered Cory | `hoplisoma-paleatum` | [Peppered cory 01.jpg](https://commons.wikimedia.org/wiki/File:Peppered_cory_01.jpg) | Gourami Watcher | CC BY-SA 3.0 |
| Tail-spot Pygmy Cory | `gastrodermus-hastatus` | [Corydoras hastatus.jpg](https://commons.wikimedia.org/wiki/File:Corydoras_hastatus.jpg) | AquariaNR | CC BY-SA 3.0 Germany |
| Similis Cory | `hoplisoma-simile` | [Corydoras similis.jpg](https://commons.wikimedia.org/wiki/File:Corydoras_similis.jpg) | Sergen Tuncer | CC BY 3.0 |
| Julii Cory | `hoplisoma-julii` | [Callichthyidae Corydoras julii 1.jpg](https://commons.wikimedia.org/wiki/File:Callichthyidae_Corydoras_julii_1.jpg) | NasserHalaweh | CC BY-SA 4.0 |
| Emerald Cory | `brochis-splendens` | [Brochis splendens NonstickRon.jpg](https://commons.wikimedia.org/wiki/File:Brochis_splendens_NonstickRon.jpg) | NonstickRon | CC BY-SA 2.0 |
| Skunk Cory | `brochis-arcuata` | [Corydoras arcuatus PiaH.jpg](https://commons.wikimedia.org/wiki/File:Corydoras_arcuatus_PiaH.jpg) | Pia Helminen | CC BY-SA 3.0 selected |
| Bearded cory | `scleromystax-barbatus` | [Schleromystax barbatus5015 (clipped).png](https://commons.wikimedia.org/wiki/File:Schleromystax_barbatus5015_(clipped).png) | Birger A (crop; uploaded by -serwacy01-) | CC BY-SA 3.0 |
| Bandit Cory | `hoplisoma-metae` | [Acuario.jpg](https://commons.wikimedia.org/wiki/File:Acuario.jpg) | Gonzalo Valenzuela | CC BY-SA 2.0 |
| Longnose Corydoras | `corydoras-acutus` | [Corydoras acutus by Frank M. Greco.jpg](https://commons.wikimedia.org/wiki/File:Corydoras_acutus_by_Frank_M._Greco.jpg) | Frank M. Greco | CC BY 3.0 |
| Agassiz's Corydoras | `brochis-agassizii` | [Callichthyidae Corydoras agassizii 1.jpg](https://commons.wikimedia.org/wiki/File:Callichthyidae_Corydoras_agassizii_1.jpg) | NasserHalaweh | CC BY-SA 4.0 |
| Elegant Corydoras | `gastrodermus-elegans` | [Elegant corydoras (Corydoras elegans).JPG](https://commons.wikimedia.org/wiki/File:Elegant_corydoras_(Corydoras_elegans).JPG) | Kennyannydenny | CC BY-SA 3.0 |

All twelve media URLs opened successfully in the source inspection. The candidates remain `needs_review`. The Peppered Cory and Similis Cory images are lower-contrast/lower-resolution; the Bearded cory is an extracted transparent cutout; Longnose Corydoras is also low resolution. These caveats remain in the registry.

**Updated source-count reconciliation:** 828 canonical fish IDs; 128 have matching dedicated-registry records; 7 have preview images; 39 have catalogue-research images. The twelve new registry IDs do not overlap the preview or catalogue-research sets. Cross-source union is now **163 canonical fish IDs**, leaving **665** without an image URL/source record in the three audited sources. Registry/preview overlap remains 2; registry/catalogue-research overlap remains 9; preview/catalogue-research overlap remains 0. These are source-record counts, not final image clearance or rendered-image counts.


## Freshwater photo batch 03 — 28 December 2026

Six provisional exact-taxon image candidates and one explicit lookalike candidate were added for canonical fish IDs previously absent from all three audited image sources:

| Common name | Canonical ID | Commons file | Creator | Licence | Status |
|---|---|---|---|---|---|
| Sveni eartheater | `geophagus-sveni` | [Geophagus sveni.jpg](https://commons.wikimedia.org/wiki/File:Geophagus_sveni.jpg) | Klaus Rudloff | CC BY-SA 4.0 | needs_review |
| Nicaraguan cichlid | `hypsophrys-nicaraguensis` | [Hypsophrys nicaraguensis.jpg](https://commons.wikimedia.org/wiki/File:Hypsophrys_nicaraguensis.jpg) | Tomolyka | CC BY-SA 3.0 (GFDL also offered) | needs_review |
| Panduro dwarf cichlid | `apistogramma-panduro-trade-pandurini` | [Apistogramma Panduro male.jpg](https://commons.wikimedia.org/wiki/File:Apistogramma_Panduro_male.jpg) | Cisamarc | CC BY-SA 3.0 | needs_review |
| Threadfin acara | `geophagus-heckelii` | [Acarichthys heckelii - subadulte 01.jpg](https://commons.wikimedia.org/wiki/File:Acarichthys_heckelii_-_subadulte_01.jpg) | Cedricguppy - Loury Cédric | CC BY-SA 4.0 | needs_review |
| Viejita dwarf cichlid | `apistogramma-viejita` | [維吉塔短鯛 Apistogramma viejita - panoramio.jpg](https://commons.wikimedia.org/wiki/File:維吉塔短鯛_Apistogramma_viejita_-_panoramio.jpg) | lienyuan lee | CC BY 3.0 | needs_review |
| Owroewefi acara | `guianacara-owroewefi` | [Guianacara owroewefi 5587337.jpg](https://commons.wikimedia.org/wiki/File:Guianacara_owroewefi_5587337.jpg) | Julien Renoult | CC BY 4.0 | needs_review |
| Red terror cichlid | `mesoheros-festae` | [Oniria - Poisson 42.jpg](https://commons.wikimedia.org/wiki/File:Oniria_-_Poisson_42.jpg) | Tylwyth Eldar | CC BY-SA 4.0 | lookalike_pending_authorisation |

The Red terror image is not exact: the Commons caption explicitly marks *Mesoheros festae* with a question mark and the image shows two cichlids. It is stored as a lookalike pending comparison and authorisation, with a canonical target ID and no exact-species claim. The Nicaraguan cichlid image is only 275 × 160 px. The other six file pages identify the target taxon and expose the recorded attribution/licence; they remain provisional.

**Updated source-count reconciliation:** 828 canonical fish IDs; 135 have matching dedicated-registry records; 7 have preview images; 39 have catalogue-research images. The seven new IDs do not overlap the preview or catalogue-research sets. Cross-source union is now **170 canonical fish IDs**, leaving **658** without an image URL/source record in the three audited sources. Registry/preview overlap remains 2; registry/catalogue-research overlap remains 9; preview/catalogue-research overlap remains 0. These are source-record counts, not final image clearance or rendered-image counts.

Across the initial 50-fish missing-image queue, **31 candidates have now been attached** (29 exact-taxon provisional candidates and two lookalikes pending authorisation); **19 queue entries still have no candidate from these discovery passes**. This is not completion of the 50-fish batch.


## Main-branch reconciliation refresh — 28 December 2026 (post-deployment #2133)

A fresh parse was run against the current GitHub `main` source files after commit `bad3dfeb125d276da828a363dd3a487afeb4c6ba` ("Correct catfish image assignments and add admin photo replacement"). This refresh does not reuse the earlier 163/665 checkpoint.

### Current canonical source counts

- Active bounded fish inventory: **828 unique canonical fish IDs**.
- Dedicated image-candidate registry: **266 total keys**, of which **135** match the 828 canonical fish IDs. Non-matching keys are excluded from catalogue coverage.
- Of the 135 canonical registry matches: **26 cleared**, **106 needs_review**, **2 lookalike_authorised**, and **1 lookalike_pending_authorisation**.
- Fish-preview source: **7** canonical image-bearing IDs.
- Catalogue-research source: **39** canonical image-bearing IDs.
- Overlaps: **2** registry/preview, **9** registry/catalogue-research, and **0** preview/catalogue-research.
- Unique union across the three canonical fish image sources: **170 of 828**.
- **658 of 828** canonical fish IDs still have no image URL/source record in those three sources.

These are source-record counts only. They are not counts of images cleared for exact identity, currently reachable URLs, or images visually verified in the live application.

### Generated artwork cross-check

`src/data/generated-catalogue-images.ts` contains three AI-art entries. Two species-level IDs (Common Whiptail Catfish and Whiptail Catfish) are already represented within the 170-ID union through other source records, so they do not increase the unique coverage count. The Farlowella genus-level artwork is not a species-level canonical fish ID and is excluded from the 828-species count. All three retain their AI-generated attribution and pending visual/morphology review status; they are not documentary photographs.

### Agassiz's dwarf cichlid image wiring — superseded gap note

The earlier statement that Agassiz's dwarf cichlid (`apistogramma-agassizii`) had no registry candidate was incorrect. The exact-taxon candidate was already in the dedicated registry as an attributed `needs_review` image. The app's custom entry overrode it with empty image fields; that override has been corrected and deployed in run #2139. The candidate remains provisional and does not change the 170/828 source-coverage count.

### Deployment verification

Current main commit: `bad3dfeb125d276da828a363dd3a487afeb4c6ba`.

GitHub Actions deployment run **#2133** (`52373567605`) completed successfully. Build/package, regression tests, type-check/build, Pages publication, live bundle/inventory/deployed-commit checks, and Chromium launch all passed. This confirms the published application build, not a manual visual review of every catalogue image. The full 170-image-bearing-ID set has not yet had a complete live rendered-image audit.

**Reconciliation status:** source counts refreshed and internally consistent at 170/828; 658 image-source gaps remain. Image identity review, URL reachability for every current record, and full live rendered-image verification remain separate outstanding tasks.


## Correction — Agassiz's dwarf cichlid image was already in the registry

The previous refresh correctly identified the app profile's blank image fields, but incorrectly stated that no matching dedicated-registry candidate existed. A direct check of `src/data/research-image-candidates.json` confirms that the exact-taxon candidate was already recorded for `apistogramma-agassizii`:

- File: [Apistogramma agassizii in aquarium.jpg](https://commons.wikimedia.org/wiki/File:Apistogramma_agassizii_in_aquarium.jpg)
- Creator: Cisamarc
- Licence: CC BY-SA 3.0
- Original dimensions: 3,483 × 2,613 px
- Candidate status: `needs_review`, match type `exact`; not cleared.

The cause of the missing app image was an app-level override: the custom Agassiz's dwarf cichlid entry in `src/App.tsx` hard-coded empty image fields and `no_match_found`, replacing the attributed candidate when the record was assembled. This has now been corrected: the app entry reads the image metadata directly from the candidate registry. A regression test was added to prevent the blank override from returning.

The source-record totals do **not** increase because this candidate was already included in the 135 canonical registry matches and the 170-ID union. Deployment run #2139 (`52375804002`) passed the build, regression, Pages publication and published-app verification gates for the app wiring.

## Image-upload purpose and quality-reconciliation checkpoint — 28 December 2026

The user clarified the current purpose of the photo-upload feature: it is an **image-only maintenance workflow for existing fish records**, not a workflow for creating catalogue fish or expanding stock. It is intended to let the administrator upload replacement photographs and update image assignments across the existing catalogue. A photograph may be added to an existing fish that has no usable image, or used to replace an image that is unclear, blurry, dark, poorly framed, too small to identify, unsuitable, outdated, or depicts the wrong fish. The existing fish record, canonical ID, research and inventory count must remain unchanged. Creating new fish records is a separate future capability and is not part of the current photo-upload purpose.

For this reconciliation, keep these measures separate:
- Fish inventory: **828 existing canonical fish records**.
- Image-source coverage: **170/828** canonical IDs have at least one image URL/source record in the three audited GitHub image sources; **658/828** have no image URL/source record in those sources.
- Registry matches: **135** canonical IDs; status distribution remains 26 cleared, 106 needs_review, 2 lookalike_authorised and 1 lookalike_pending_authorisation.
- Image quality/replacement need: **not yet fully audited across all 828 records**. The 170 source-bearing records must still be checked for clarity, framing, subject accuracy, attribution, URL reachability and live rendering. The 658 source gaps also remain to be addressed.
- Live rendered-image verification: only the specific routes and records covered by recorded browser checks may be described as visually verified. A successful deployment-wide smoke test is not proof that all catalogue images are clear or correct.

Do not use image assignment, upload, replacement, or AI-photo creation to increment the fish inventory. Count a fish only when a distinct canonical fish record is explicitly created through a separate catalogue-entry workflow. Preserve source/creator/licence metadata and AI-generated attribution. Keep provisional identity labels where exact identity is not established; do not silently promote an image to cleared.

### Agassiz's dwarf cichlid correction — deployment verification

The existing registry candidate for **Agassiz's dwarf cichlid** (`apistogramma-agassizii`) was already included in the 135 registry matches and 170-ID union. The app-level hard-coded empty image override was corrected to read the attributed `needs_review` candidate from the registry, and a regression test was added. Deployment **#2139** (run ID `52375804002`) completed successfully for commit `bf501113a2f4fff5966fa1c7da8df4db260f4158`: regression tests, type-check/build, GitHub Pages publication, live bundle/inventory/deployed-commit verification and Chromium app launch all passed. This corrects the app wiring; the candidate remains provisional and the source-coverage totals do not increase.

**Current status:** inventory and source counts are reconciled; Agassiz's app wiring is deployed and smoke-verified. The catalogue-wide image-quality audit, all-record URL/render checks, and replacement of poor or missing photographs are **still outstanding**. The reconciliation is not nearly finished: the remaining work is substantial and is now explicitly quality-led as well as gap-led.

## Photo-upload implementation and access-control audit — 28 December 2026

The existing photo-upload component is attached to an existing fish detail record and keys the saved override by that record's canonical `fish_id`. The runtime reads the override rows and applies each image to the matching existing fish record. The component does not create a fish catalogue entry or increment the fish inventory. It supports replacement of an existing photo and assignment of a photo to an existing fish whose image is missing.

Read-only inspection of the connected Aquarium Adventures Supabase project confirmed:
- The `catalogue_image_overrides` table has Row Level Security enabled.
- Public SELECT is permitted so the shared catalogue can display saved image overrides.
- INSERT, UPDATE and DELETE policies on `catalogue_image_overrides` restrict writes to the AA administrator JWT email; INSERT/UPDATE also constrain `uploaded_by` to the administrator email.
- The `aa-catalogue-images` Storage bucket is public for shared image delivery, while Storage INSERT, UPDATE and DELETE policies restrict writes to the AA administrator JWT email.
- The upload panel also hides itself from non-administrator sessions. The database and Storage policies provide the backend restriction; the UI check is not the only protection.

The current override table contains **0 rows**: 0 pending sync, 0 synced, 0 failed, 0 AI-generated uploads and 0 photograph uploads. This is a baseline before the user begins using the feature, not a count of images already replaced.

**Important sync limitation:** the upload component writes the image to Supabase Storage and an override row, marks `sync_status: pending`, and explicitly tells the administrator that GitHub canonical sync is a separate step. The table has no database trigger. The component itself does not sync the new image into the GitHub repository. The separate GitHub-sync mechanism has not yet been verified in this audit. Until that hand-off is verified, a saved override may be visible in the live app through Supabase while not yet being recorded in GitHub's canonical image registry. Do not describe a photo upload as fully reconciled to GitHub until its sync status and GitHub record are confirmed.

The public bucket is intentional for public catalogue photographs; it does not make upload permissions public. Current write policies remain administrator-only. No Supabase schema, policy, storage, or data changes were made during this read-only audit.

## Automatic photo-to-GitHub deployment pipeline — 28 December 2026

The former manual Supabase-only hand-off has been replaced with an automated GitHub Actions processing path. The workflow checks the administrator photo-upload queue every five minutes and can also be manually dispatched. The upload interfaces now poll for completion and report success only after deployment and live verification.

Processing sequence:
1. Read pending image overrides from the public-read-only catalogue image override table.
2. Validate that each fish ID is already in the bounded canonical inventory; photo processing cannot create fish records.
3. Retrieve the image from the AA public image bucket, verify supported image-file signatures and size, and retain creator/photographer credit, rights/licence, image type, match type and notes.
4. Commit the image under `public/images/catalogue/user-uploads/` and update the GitHub image candidate registry.
5. Trigger the GitHub Pages deployment and wait for that exact commit's deployment workflow to pass.
6. Retrieve the live published image and compare its SHA-256 hash byte-for-byte with the uploaded file.
7. Only after the Pages deployment and byte comparison succeed, use the secured Supabase callback to update the override to `synced`, store its GitHub commit/path and change its public URL to the GitHub Pages image. Failed validation/deployment is recorded as `failed`; the upload is retained for recovery rather than falsely marked complete.

The callback is the active Supabase Edge Function `aa-photo-sync-status`. It verifies the GitHub Actions OIDC signature and restricts accepted tokens to the `spanseg-gif/AA` main-branch photo-sync workflow before using the server-side Supabase service role to update the matching pending row. No GitHub personal access token or service-role key is exposed in the browser.

### Verification and current queue

- Supabase Edge Function `aa-photo-sync-status`: deployed and active (version 1).
- Photo-sync workflow run **#3** (`52379593214`): completed successfully after the GitHub token-expression correction; it reported **no pending photo uploads**.
- Latest GitHub Pages deployment run **#2147** (`52379698860`) for commit `c25af260a8f9fc68b215f78fa8e0a3575ac165bc`: build, regression tests, type-check, Pages publish, live site/bundle/deployed-commit check and Chromium launch all passed.
- Current override table: **0 total, 0 pending, 0 synced, 0 failed**.

The no-pending workflow path and current app deployment are verified. There are no uploaded images in the queue to process today, so the complete image-upload-to-GitHub-to-live-image callback has not yet been exercised with a real uploaded photo. The first real upload will be the end-to-end acceptance test. Fish inventory remains **828**; photo processing does not add fish records.
