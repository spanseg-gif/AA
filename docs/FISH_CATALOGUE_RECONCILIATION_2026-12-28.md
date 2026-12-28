# Fish catalogue reconciliation checkpoint — 28 December 2026

## Canonical source repair

- Active source: `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, section `Complete fish inventory`.
- The app and regression tests now parse only that bounded section. Historical batch notes and superseded inventory snapshots elsewhere in the document are excluded.
- Canonical fish inventory after Brackish Batch 13: **830 rows, 830 unique IDs, 830 unique common names**.
- The repair restores 68 intake records that had been documented in batch notes but were absent from the active inventory: Batch 01 (10), Batches 05–11 (48), and Batch 12 (10).
- **Correction — Batch 04 allocation:** the earlier statement that six Batch 04 identities were excluded was incorrect. The freshwater Batch 04 source contains ten profile IDs, and all ten IDs are present in the active `Complete fish inventory` section. They are existing catalogue listings enriched with research profiles; no Batch 04 allocation is blocked.

## Water-type allocation

- Freshwater-assigned: **743**
- Brackish-assigned: **93**
- Marine-assigned: **58**
- Water type pending: **54**
- Assignments overlap where a species has documented occurrence in multiple water types. Pending entries are not represented as confirmed freshwater fish.
- New brackish/estuarine additions are assigned Brackish; additional Freshwater or Marine tags are retained only where the register records support them.

## Images and research

- Reserved fish photo slots: **830**.
- Reconciled image-source audit across fish preview records, catalogue research records and the image-candidate registry: **88 unique canonical fish IDs** have at least one sourced image record; **51 exact-taxon images are cleared**, **34 are exact-taxon provisional visual-review candidates**, **2 are lookalikes awaiting comparison and authorisation**, and **1 remains permission-required**. The two lookalike records are the Smallscale Archerfish comparison image and the L330 pleco comparison image; both are explicitly labelled and await individual authorisation. The provisional set includes exact-taxon observations awaiting visual review and previously sourced, attributed images now explicitly labelled `needs_review`. The app can also accept a deliberate lookalike candidate when its record includes `imageMatchType: lookalike`, the canonical `imageTargetId`, source, creator and licence; none are counted as confirmed until reviewed and authorised. **742 fish still have no sourced image candidate** in these three audited sources. Counts are unique canonical IDs and exclude non-canonical legacy IDs. These are source/assignment counts, not proof that every URL loads or renders live.
- Batch 12 profiles remain research-incomplete, not completed care profiles or stocking approvals.
- South African legal/import/collection status remains unresolved where the species profile says it has not been verified.

## Verification state

- Source and parser repair: implemented. 830-row inventory and water-type counts have been reconciled in regression expectations.
- Latest pre-repair run failed because regression expectations still used the previous 820-row inventory and water-type counts. Runtime common-name validation has also been corrected from 820 to 830; rerun and live-app verification remain pending.
- Do not mark Batch 12 completed or begin the next research batch until all checks pass and the deployed app visibly lists the restored entries.


## Image-source discovery batch 02 — 28 December 2026

- Added five exact-taxon photograph candidates to `src/data/research-image-candidates.json`: Cherry barb, African butterfly cichlid, Agassiz's dwarf cichlid, Blue acara, and Altum angelfish.
- All five are `needs_review` exact matches with creator, source-file page, and licence metadata. They are not marked cleared; visual comparison and final authorisation remain outstanding.
- No suitable source was allocated in this pass for Assimilis barb, Border barb, Eight-band barb, Eight-banded false barb, or Filament barb. Do not substitute an uncertain or watermarked photograph.
- Latest prior publication checkpoint: workflow #1942 succeeded, including regression tests, type-check/build, Pages publication, live bundle/inventory checks, and Chromium app-shell rendering. This new batch is a subsequent source change and requires its own full verification.
- Audit caveat: historical image totals are not being carried forward until the source register is reconciled against canonical IDs only. No legacy/non-canonical source identifiers are being used for allocations or totals.
- Live UI observation from the #1942 Chromium check: the published shell still exposes a `DEVELOPMENT PREVIEW · Work in progress` label and extra Chemistry navigation item. These are separate UI discrepancies and should be corrected in a dedicated UI pass.

**Status:** Image candidates implemented; deployment and rendered-image verification pending.


## GitHub-only image inventory reconciliation — 28 December 2026

A fresh canonical-ID reconciliation was run against the bounded `Complete fish inventory` section and the current `src/data/research-image-candidates.json` registry:

- Active canonical fish inventory: **830 unique IDs** and **830 unique common-name titles**.
- Image-candidate registry: **183 records**; only **52 keys** match an active canonical fish ID. The other **131 unmatched keys** are excluded from current catalogue coverage and must not be counted as allocated fish images.
- Among the 52 canonical matches: **26 marked cleared**, **24 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **778 canonical fish IDs have no matching image-candidate record** in this registry.
- These are registry-state counts, not proof that image URLs load or that rendered images have passed visual review. The 26 cleared records also retain their existing identity/metadata constraints; no new clearance is implied by this reconciliation.


## Image-source discovery batch 03 — 28 December 2026

Five further exact-taxon photo candidates have been added to the GitHub image registry:

- **Filament barb** — *Dawkinsia filamentosa* · `dawkinsia-filamentosa` · Sajan. S · CC BY 3.0 · Wikimedia Commons. Status: `needs_review`. The source file is only 640 × 283 pixels and its file history records a watermark-removal edit; inspect quality and identity before authorisation.
- **Siamese fighting fish (Betta)** — *Betta splendens* · `betta-splendens` · Funfood · CC0 1.0 selected (the uploader also offers CC BY-SA 3.0) · Wikimedia Commons. Status: `needs_review`. Visual comparison and final authorisation remain pending.
- **Dewindti cichlid** — *Aulonocranus dewindti* · `aulonocranus-dewindti` · Stephan Koblm · CC BY 3.0 · Wikimedia Commons. Status: `needs_review`; 640 × 480 photograph.
- **Neon blue cichlid** — *Paracyprichromis nigripinnis* · `paracyprichromis-nigripinnis` · Klaus Rudloff · CC BY-SA 4.0 · Wikimedia Commons. Status: `needs_review`; the Commons file page records VRT confirmation of the licence.
- **Chisel-tooth cichlid** — *Cincelichthys bocourti* · `cincelichthys-bocourti` · NasserHalaweh · CC BY-SA 4.0 · Wikimedia Commons. Status: `needs_review`; the file uses the established synonym *Cichlasoma bocourti*, cross-checked against the accepted taxon.

No image was allocated for **Assimilis barb**, **Border barb**, **Eight-band barb**, or **Eight-banded false barb** in this pass. The available Assimilis crop has unknown original authorship; the Border barb FishBase image retains photographer copyright; and the available Eight-banded false barb FishBase images are CC BY-NC 4.0, which is not a safe general-purpose choice for a project with possible future commercial use. The Borneo Convict barb retail image did not expose a verifiable reuse licence. These sources remain research references only, not app image assets.

**Status:** two provisional exact-taxon candidates added; neither is cleared. No image-render verification is claimed. The next deploy must pass build, catalogue regression, Pages publication, live commit/bundle checks and image URL/render checks before the changes are marked deployed and verified.


## Water-type fish directory reconciliation — 28 December 2026

- **Canonical inventory:** 830 fish rows, 830 unique IDs and 830 unique common-name titles.
- **Populated group coverage:** 32 canonical groups overall. The register contains 32 populated groups in the Freshwater view (including entries awaiting water-type confirmation), 8 in Brackish and 5 in Marine. Navigation may also retain empty taxonomy groups for future population.
- **Freshwater:** 743 records have a confirmed Freshwater assignment. A further 54 have no assigned water type and remain visible only in the Freshwater review directory with the explicit label “Water type to confirm”. Therefore 797 records are visible in that directory, but only 743 are confirmed freshwater.
- **Brackish:** 93 records have a Brackish assignment.
- **Marine:** 58 records have a Marine assignment.
- Water-type assignments overlap where a species has documented occurrence in more than one environment. Do not add the three assignment totals to infer unique fish.
- **Plecos & suckermouth catfish:** 527 canonical listings after the L062 identity correction. L062 is **Amapá Grande Whiptail** / *Loricaria* sp. and belongs in **Whiptails & twig catfish**, not Plecos. The possible identification as *Loricaria cataphracta* remains disputed; the profile retains genus-level identification. Its Freshwater assignment and stable ID `pleco-l062` are retained to preserve existing profile and candidate links.
- **Pleco profile-map audit:** 143 of the 527 canonical Pleco IDs have explicit entries in `FISH_RESEARCH_PROFILES`; 384 have no connected profile key. The Whiptails & twig catfish group contains 18 canonical listings, including L062. This measures app-connected draft-profile presence, not completion of every research field, image clearance or legal review. Older profile totals in historical checkpoints are superseded for the current app-connected count.
- App category and group count labels distinguish visible records from water-type-confirmed records and pending freshwater review entries. Individual pending records retain the “Water type to confirm” label.
- The previous 528 Pleco count included L062 in the wrong group and must not be reused.
- **Verification:** The water-type count-label implementation passed workflow [#1962](https://github.com/spanseg-gif/AA/actions/runs/52267944875). The L062 reclassification and corrected Pleco/profile counts are implemented but awaiting their own build, deployment and live verification.
- **Previous deployed count-label commit:** `0e49f9610119b8716935d64d8055d0faf9027873`.

**Next:** verify the L062 reclassification and corrected counts, then resume ten-profile research batches. Keep research-profile presence, research completeness, image clearance and South African legal review as separate measures.


## GitHub-only image inventory reconciliation — 28 December 2026 (refresh)

Reconciled the active `Complete fish inventory` section against the current image-candidate registry after discovery batch 04:

- Active canonical fish inventory: **830 unique IDs**.
- Image-candidate registry: **186 records**; **55 keys** match active canonical fish IDs. The remaining **131 unmatched keys** are excluded from current catalogue coverage.
- Canonical matches: **26 marked cleared**, **27 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **775 canonical fish IDs** have no matching image-candidate record.
- These are registry metadata counts only. They do not prove every URL loads, that every image has been visually verified in the app, or that pending candidates are authorised for final display.


## Image-source discovery batch 04 — 28 December 2026

Three additional photo candidates have been added to the GitHub image registry:

- **Dwarf angelfish (Leopold's angelfish)** — *Pterophyllum leopoldi* · `pterophyllum-leopoldi` · Andrew Bogott (current revision colour-adjusted by Togabi) · CC BY-SA 4.0 · Wikimedia Commons · 2,572 × 2,204 px. Status: `needs_review`.
- **Gibberosa cichlid** — *Cyphotilapia gibberosa* · `cyphotilapia-gibberosa` · George Berninger (current revision colour-adjusted by Togabi) · CC BY-SA 4.0 · Wikimedia Commons · 1,991 × 1,363 px. Status: `needs_review`.
- **Grant's peacock** — *Aulonocara stuartgranti* · `aulonocara-stuartgranti` · Riftreef · CC BY 2.5 selected · Wikimedia Commons. Status: `needs_review`. Important filename mismatch: the source filename says `Aulonocara jacobfreigi.jpg`, but its Commons description identifies the subject as *A. stuartgranti* (Riftreef). Verify the photographed phenotype/variant before authorisation.

All three are provisional exact-taxon candidates, not cleared photographs. No image-render verification or final user authorisation is claimed.


## Image-source discovery batch 05 — 28 December 2026

Three additional exact-taxon photo candidates were identified and added to the GitHub image registry:

- **Copadichromis borleyi** — *Copadichromis borleyi* · `copadichromis-borleyi` · NasserHalaweh · CC BY-SA 4.0 · Wikimedia Commons. Provisional exact-taxon candidate.
- **Frontosa** — *Cyphotilapia frontosa* · `cyphotilapia-frontosa` · Hectonichus · CC BY-SA 3.0 selected (GFDL also offered) · Wikimedia Commons. Provisional exact-taxon candidate.
- **Green chromide** — *Etroplus suratensis* · `etroplus-suratensis` · Peter Corbett · CC BY 2.0 · Wikimedia Commons; Flickr source licence reviewed on Commons. Provisional exact-taxon candidate.

All three remain `needs_review`. The file pages identify the relevant taxa and provide reuse licences, but visual specimen comparison, rendered-image checks and final authorisation remain outstanding. No image is marked cleared.

## GitHub-only image inventory reconciliation — 28 December 2026 (batch 05)

- Active canonical fish inventory: **830 unique IDs**.
- Image-candidate registry: **189 records**; **58 keys** match active canonical fish IDs. The remaining **131 unmatched keys** are excluded from current catalogue coverage.
- Canonical matches: **26 marked cleared**, **30 marked needs_review**, and **2 lookalikes pending individual authorisation**.
- **772 canonical fish IDs** have no matching image-candidate record.
- These are registry metadata counts only; they do not establish that each image URL loads, that each image is visually verified in the app, or that pending candidates are authorised for final display.


## User-authorised lookalike images — 28 December 2026

The user explicitly authorised display of both previously pending lookalike candidates:

- **Smallscale Archerfish** (`toxotes-microlepis`): source photograph depicts *Toxotes jaculatrix*, a close congener, not *Toxotes microlepis*. CC BY-SA 3.0; creator credit retained.
- **Pleco L330** (`pleco-l330`): source photograph depicts *Panaque nigrolineatus*, not the *Panaque nigrolineatus laurafabianae* subspecies. CC0 1.0; source and licence retained.

Both registry records now use `imageStatus: lookalike_authorised`, retain `imageMatchType: lookalike` and their canonical target IDs, and record the authorisation date. The catalogue may display them with a persistent label: **“Lookalike image · not an exact species photograph.”** They are not counted as exact-taxon photographs or as exact-image clearance. Replace them when a suitable exact-taxon photograph becomes available.

**Status:** authorised in source; build, deployment and live rendered-image verification pending.


## Superseding source reconciliation — 28 December 2026

The direct GitHub-only source join is now recorded in [`research/catalogue/image-search/FISH_IMAGE_RECONCILIATION_2026-12-28.md`](../research/catalogue/image-search/FISH_IMAGE_RECONCILIATION_2026-12-28.md). It supersedes the earlier 830-row and image-coverage snapshots above where they conflict.

- Active bounded fish inventory: **828 rows / 828 unique IDs / 828 common names**, not 830. The two-row historical discrepancy remains unresolved; no identities are to be invented or restored from aggregate counts.
- Active water-type counts: **741 Freshwater, 93 Brackish, 58 Marine and 54 pending** (overlapping assignments; pending separate).
- Three-source image union: **146 unique canonical fish IDs** have an image URL/source record; **682** have none in the audited sources.
- Dedicated image-candidate registry canonical matches: **111** — 26 cleared, 83 needs-review and 2 authorised lookalikes. These status groups are distinct; authorised lookalikes are not exact-species clearances.
- The 146 figure is source coverage, not URL-load or live-render verification. Workflow #2094 verified the build, deployment, inventory/deployed commit and Chromium app shell; it did not certify all image URLs or rendered subjects.

**Current status:** Canonical source counts reconciled and documented. Image URL/render audit and the 828-versus-830 historical discrepancy remain open.


## Superseding image URL and live-render audit — 28 December 2026

The follow-on read-only audit is recorded in [`research/catalogue/image-search/IMAGE_URL_AND_LIVE_RENDER_AUDIT_2026-12-28.md`](../research/catalogue/image-search/IMAGE_URL_AND_LIVE_RENDER_AUDIT_2026-12-28.md).

- The 111 canonical records in the dedicated image-candidate registry contain **109 distinct image URLs** after duplicate URLs are collapsed.
- All **109/109** distinct URLs loaded as visible images in three individual browser-check batches. No error, blocked response or empty image was observed. This confirms URL reachability only; it does not establish specimen identity, licensing, attribution or universal in-app rendering.
- A read-only inspection of the live app confirmed the three home water-type entry points and successful navigation into Fresh Water → Fish → Catfish → Corydoras & Aspidoras.
- In that one catalogue group, **41 of 50** rows had loaded image elements; nine rows displayed labelled text-only states. Adolfo’s cory, Bronze Cory and Sterbai’s cory images rendered in detail views. No broken-image element or unlabeled blank frame was observed in the inspected group.
- **Open discrepancy:** the same group displayed “44 assigned”, but only 41 rows had loaded image elements in the browser inspection. The three-count difference is unresolved and must be reconciled before treating the assigned counter as a rendered-image count.
- The live UI inspection covered one freshwater fish group only. The remaining image-bearing records in `fish-preview.ts` and `catalogue-research.ts`, other fish groups, Marine and Brackish views, and full catalogue-wide rendering remain unaudited.

**Status:** Dedicated-registry URL reachability **Completed & verified (109/109)**; sampled Corydoras & Aspidoras app rendering **Completed & verified**; catalogue-wide image rendering **Not completed**; assigned-counter discrepancy **Open**. No app code or catalogue assignments were changed by this audit. No new application deployment was triggered by these documentation-only commits.


## Counter clarification — Corydoras & Aspidoras image audit (28 December 2026)

The prior live-render note compared the Corydoras & Aspidoras label `50 visible · 44 assigned · 6 to confirm` with 41 observed rendered images. This was not a valid like-for-like comparison. The `fishDirectoryCountLabel()` implementation in `src/App.tsx` defines `assigned` as `records.length - pending`, where `pending` counts records with `waterTypeAssignmentPending === true`. The 44 assigned / 6 to confirm values refer to water-type assignment, not image assignment.

The independent browser observation remains 41 of 50 rows with loaded image elements and nine explicit text-only image states. No broken image element or unlabeled blank frame was observed in that inspected group. The apparent 44-versus-41 discrepancy is **resolved as a terminology misunderstanding**, not an image-counter defect. The detailed audit was corrected in commit `5685a88feaebff0f4f05b38e28847a2d94182afa`.

Further live inspection of Marine and Brackish groups was attempted but the public browser inspection service returned an insufficient-credits error before navigation. No new claims are made about those groups; their live rendering remains unaudited. Source-level checks can continue without that browser service, but they cannot substitute for in-app rendering verification.


## Further GitHub source audit — 28 December 2026

A second ID-bounded parse corrected the earlier one-record image-source overcount: `catalogue-research.ts` has **38** canonical fish IDs with non-empty image URLs, not 39. Its 9 overlaps with the 111-record candidate registry leave 29 research-only IDs. Together with 5 preview-only IDs, the three-source union is **145 unique fish**, and **683/828** have no image URL in those three sources. The 38 research records split into 23 cleared and 15 needs-review; all 38 carry source URL, credit and licence fields. Three needs-review records (Black ghost knifefish, Reticulate loach and Red-tail black shark) were checked against their individual Commons file pages; their exact licences and source metadata are now corrected in GitHub. Their image statuses remain needs-review pending final visual suitability, not because the licence versions remain unknown. Of the five preview-only records, Zebra danio is marked permission-required; Bronze Cory is cleared; Guppy, Neon tetra and Platy remain needs-review.

The source-level audit is detailed in [`FISH_IMAGE_RECONCILIATION_2026-12-28.md`](../research/catalogue/image-search/FISH_IMAGE_RECONCILIATION_2026-12-28.md). These are GitHub source metadata checks, not new URL-load or rendered-image results. The public browser inspection attempt for Marine and Brackish paths could not start because the browser service reported insufficient credits; those routes remain unverified.


## Individual Commons licence verification applied — 28 December 2026

The image source pages were checked for Black ghost knifefish (ProjectManhattan, CC BY-SA 4.0), Reticulate loach / *Botia lohachata* synonym (Lukáš Mižoch, CC BY-SA 2.5), and Red-tail black shark (Astellar87, CC BY-SA 4.0; also GFDL 1.2-or-later). Exact licence strings, author credits and source-page notes have been applied to `src/data/catalogue-research.ts`. The images remain `needs_review` pending visual suitability; the update does not mark them cleared. The source update commit is `a0c3f53459dade579b7b7553f4bcafcf009eb13c`; deployment run #2112 is in progress at the time of this checkpoint.


## Superseding GitHub-only inventory and image-source reconciliation — 28 December 2026

The active bounded `Complete fish inventory` section in `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md` currently parses to **828 unique canonical fish IDs**. Older addenda in this document record historical 830-row snapshots; those historic totals are not the current active inventory and must not be used to restore identities or calculate current coverage. The two-ID historical discrepancy remains unresolved; the current bounded source is the operational count until GitHub evidence establishes a safe correction.

A direct ID-bounded parse of the current image sources gives **111** dedicated-registry matches, **7** preview IDs (2 overlap the registry), and **39** catalogue-research IDs (9 overlap the registry). There is no preview/catalogue-research overlap. The unique union is **146 canonical fish IDs with image URL/source records**, leaving **682 of 828** without an image URL/source record in these three sources. The 39 catalogue-research records comprise 24 cleared and 15 needs-review entries; all 39 have source URL, creator credit and licence metadata. The five preview-only records remain three needs-review, one permission-required and one cleared. These are source-coverage counts, not URL-load, rendered-image, identity or final-use clearance counts.

The detailed current reconciliation is in `research/catalogue/image-search/FISH_IMAGE_RECONCILIATION_2026-12-28.md`. The dedicated-registry URL audit remains 109/109 reachable; sampled live rendering remains limited to the inspected Corydoras & Aspidoras path. Catalogue-wide visual verification is still outstanding.
