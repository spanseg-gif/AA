# Aquarium Adventures — Acceptance Test Register

A test is complete only when its actual result and evidence are recorded. A UI mock-up or a successful build alone is not a pass.

## A. Homepage and navigation

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| NAV-001 | Open homepage on mobile and desktop | Exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water; Food is separate and Chemistry is outside those water-type tiles. | Navigation implemented — needs browser test |
| NAV-002 | Inspect global navigation | My Aquarium, Fault Finding, AI Search and Compatibility Checker are accessible without becoming extra homepage category tiles. | Navigation implemented — needs browser test |
| NAV-006 | Select each water type | The selected water type shows its applicable organism categories, then subcategories. | Navigation implemented — needs browser test |
| NAV-007 | Check species placement | Only species with evidence-verified suitability appear under that water type; taxonomy alone is not proof. | Not implemented — catalogue data pending |
| NAV-008 | Select Food | Food is a separate homepage selection, not an organism category. | Navigation shell implemented — needs browser test |
| NAV-003 | Open Beginner Setups | It is nested under My Aquarium, not a sixth homepage selection. | Planned |
| NAV-004 | Navigate between pages | No dead links; browser back/forward and direct routes work. | Not tested |
| NAV-005 | Inspect inactive Marketplace | No public navigation, tile, route, search result or backend action is available. | Not tested |

## B. Directory and taxonomy

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| CAT-001 | Open Fresh Water | Relevant fish, shrimp, crayfish/other crustaceans, snails/molluscs, aquatic plants and other freshwater invertebrate categories appear. | Taxonomy/navigation shell implemented — needs browser test |
| CAT-002 | Open Brackish Water | Fish, shrimp/crustaceans, snails/molluscs, suitable plants and other verified brackish organism categories appear. | Taxonomy/navigation shell implemented — needs browser test |
| CAT-003 | Open Marine Water | Marine fish, crustaceans, molluscs, corals, separate anemones, marine algae/plants and other invertebrates appear. | Taxonomy/navigation shell implemented — needs browser test |
| CAT-004 | Open category within a water type | User can select a category and then a relevant subcategory. | Navigation implemented — needs browser test |
| CAT-005 | Open Marine organism groups | Includes marine fish, crustaceans, molluscs/snails, Soft/LPS/SPS/other validated corals, separate anemones, marine algae/plants and other invertebrates. | Navigation structure implemented — needs browser test |
| CAT-006 | Open one species through multiple directories | Same canonical species ID is used; no duplicate profile is created. | Not implemented |
| CAT-007 | Search by common, scientific, synonym and spelling variant | Correct canonical species resolves, common name is primary, scientific name is supporting. | Not implemented |
| CAT-008 | Review uncertain trade/supplier name | Identity remains unconfirmed until evidence and review support it. | Not implemented |
| CAT-009 | Browse Batch 001 fish from Fresh Water through Fish category/subcategory; also search by common/scientific name | The 17 Batch 001 fish research records appear in their intended browse groups, remain labelled as preliminary research, open their information, and are not offered as approved profiles or My Aquarium stocking options. | CODE PATH PRESENT + BUILD/DEPLOY SUCCESS on 998cfbce; MANUAL MOBILE/DESKTOP RETEST PENDING |
| CAT-010 | Search from AI Search while Fresh Water, Brackish Water or Marine Water is active | Instant local catalogue matches search all 837 canonical fish records by common name, scientific name and aliases, independent of active water section; selecting a result opens its primary browse location without creating a duplicate. | CODE FIX COMMITTED — automated and live verification pending |
| CAT-011 | Search “moray eel”, “eel”, “Murray eel” and “Gymnothorax polyuranodon” | Freshwater Moray resolves as one canonical record and opens under Fresh Water → Fish → Moray eels; it is not repeated in the Brackish Water browse directory, while its secondary brackish habitat remains described in its research profile. | CODE FIX COMMITTED — automated and live verification pending |
| CAT-012 | Review a fish whose canonical water types include both Freshwater and Brackish | It appears once under Fresh Water only; the fish profile shows “Brackish-water compatible.” beneath its description; no duplicate Brackish Water listing or duplicate profile is created; total fish inventory is unchanged. | CODE FIX COMMITTED — automated and live verification pending |

## C. Chemistry

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| CHEM-001 | Open Chemistry | Water environments and chemistry topics are discoverable. | Navigation implemented — needs browser test |
| CHEM-002 | Open a parameter topic | Explanation covers what it measures, units, context, interactions, high/low implications, safe actions and sources. | Not implemented |
| CHEM-003 | Compare freshwater, brackish and marine | No freshwater-only assumptions are applied to marine/brackish systems. | Not implemented |
| CHEM-004 | Read a test result | No universal target or unsafe sudden adjustment is recommended. | Not implemented |

## D. My Aquarium

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| AQUA-001 | Create multiple tanks | Each tank has its own workspace and independent records. | Not implemented |
| AQUA-002 | Add fish, crustaceans, snails and plants | All supported inhabitant types can be recorded. | Not implemented |
| AQUA-003 | Switch between tanks | No readings, inhabitants, notes or history leak between tanks. | Not implemented |
| AQUA-004 | Record water reading and additive | Test readings and chemical additions are separate record types with date/time and tank association. | Not implemented |
| AQUA-005 | Lose device and sign in elsewhere | Account-owned aquarium data can be recovered securely. | Not implemented |

## E. Compatibility and Fault Finding

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| COMP-001 | Open public Compatibility Checker without an account | Public checker is discoverable in global navigation and does not require My Aquarium. | Navigation/scope shell implemented — needs browser test |
| COMP-002 | Select two or more species in public checker | Returns an evidence-backed explanation covering aggression, fin-nipping, predation, competition, territory, adult size/footprint, water needs, group size, age/sex and individual variation. | Not implemented |
| COMP-003 | Run tank-specific pairing | Uses actual tank dimensions, inhabitants, quantities, plants and water parameters. | Not implemented |
| COMP-004 | Conflicting compatibility sources | Disagreement and likely reasons are explained; no guaranteed-safe claim. | Not implemented |
| COMP-005 | Explain context-dependent result | Explains how tank size/footprint, habitat, breeding, life stage and individual behaviour may change the outcome. | Not implemented |
| FAULT-001 | Submit plain-language symptom with no readings | User can proceed; no forced technical test fields. | Implemented — unit-tested; browser verification pending |
| FAULT-002 | Add timeline and several symptoms | Timeline and reported events appear in the investigation-linked plan; cause statements remain explicitly suspected. | Implemented — unit-tested; browser verification pending |
| FAULT-003 | Submit urgent water/oxygen risk | Prompt checks are prioritised, result is identified as user-reported, and expert escalation is advised for severe distress. | Implemented — unit-tested; browser verification pending |
| FAULT-004 | Submit unclear symptoms | Uncertainty, practical checks and reassessment steps are provided; no definitive unsupported diagnosis. | Implemented — unit-tested; browser verification pending |
| FAULT-005 | Generate freshwater, marine and brackish plans | Every plan is linked to its selected tank and investigation; marine/brackish guidance includes salinity verification. | Implemented — unit-tested; browser verification pending |
| FAULT-006 | Update action status and reassess | Each action has an independent status; updates append dated entries visible in the relevant tank’s Tank Progress Log. | Implemented — unit-tested; browser verification pending |
| FAULT-007 | Create multiple plans and retain existing journal history | Earlier plans, action events, reassessments and tank journal entries remain intact. | Implemented — unit-tested; browser verification pending |
| FAULT-008 | Read malformed plan data | Show an error without overwriting existing local data. | Implemented — unit-tested |
| FAULT-009 | Read legacy observations | Display every original report and its stored details read-only; do not rewrite or discard records. | Implemented — mocked-storage tests; browser verification pending |
| FAULT-010 | Enter additional readings/method notes | Preserve parameter fields, units, free text, test method and measurement notes as keeper-reported data. | Implemented — unit-tested; browser verification pending |
| FAULT-011 | Delete a tank with Action Plans | Keep the plans and all progress history in an accessible archive under the original tank name and ID. | Implemented — mocked-storage test; browser verification pending |
| FAULT-012 | Enter malformed numeric reading or unit | Request clarification and do not use that value in urgency calculation. | Implemented — unit-tested; browser verification pending |
| FAULT-013 | Encounter duplicate/missing tank IDs | Block new linked plans and avoid ambiguous plan attachment without overwriting existing records. | Implemented — unit-tested; browser verification pending |

## F. Privacy, security and release

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| SEC-001 | User requests another user's tank | Server denies access. | Not implemented |
| SEC-002 | Non-admin attempts catalogue publishing | Server denies action. | Not implemented |
| SEC-003 | Marketplace feature flag is OFF | Public routes and backend/API actions deny ordinary users. | Not tested |
| SEC-004 | Admin acts on behalf of user | Actual admin, affected user, timestamp and before/after changes are audited. | Not implemented |
| SEC-005 | Inspect repository | No secrets, private user exports or unlicensed images are committed. | Not tested |

## Test evidence format

For each execution record: date, commit SHA, environment/browser/device, steps, expected result, actual result, pass/fail/blocked, screenshot/log/reference, regression checks and tester.


## Fish and product image preview tests — 18 December 2026

- [ ] Fresh Water → Fish → Livebearers displays Guppy and Platy preview cards.
- [ ] Fresh Water → Fish → Tetras displays Neon tetra.
- [ ] Fresh Water → Fish → Bettas displays Betta with Moderate difficulty and individual-housing caution.
- [ ] Fresh Water → Fish → Danios displays Zebra danio.
- [ ] Fresh Water → Fish → Catfish displays Bronze cory with its former-name note.
- [ ] Fresh Water → Fish → Barbs displays Cherry barb.
- [ ] Every fish card displays common name first and scientific name second, source link, research-preview status and source-reported values.
- [ ] “Use in tank test” routes to My Aquarium and selects the fish name in the demo selector.
- [ ] Food displays Hikari package image; Chemistry displays API Stress Coat and Tetra AquaSafe bottle images.
- [ ] Product image failure/absence falls back to brand/product text without a broken or unrelated image.
- [ ] Product cards link to the exact retailer listing and show image-rights review notice.
- [ ] No product price, live stock guarantee, universal dosing advice or product endorsement is invented.
- [ ] Verify mobile layout, image loading, broken-image fallback, keyboard navigation and external links in browser/device QA.


## Live fish identification image tests — 18 December 2026

- [ ] Every fish preview card shows a photograph of the live fish, not a drawing or food/container image.
- [ ] Photo alt text includes the common and scientific names.
- [ ] Each image has a visible creator, licence and clickable source attribution.
- [ ] If a photo fails, the card shows a clean placeholder and remains readable.
- [ ] Zebra danio photo is explicitly labelled as a long-fin/fantail form, not a standard short-fin reference.
- [ ] Guppy and cherry barb photo notes identify that the shown examples are female; users are told that males can differ in colour.
- [ ] Check all images load on mobile and desktop; check crop does not hide diagnostic body shape, fins or markings.
- [ ] Add further image views for sex, age, colour morphs and lookalike species before publishing full identification guides.


## Chemistry beginner guide and treatment tabs — 18 December 2026
- [ ] Beginner guide explains beneficial bacteria and the nitrogen cycle: ammonia → nitrite → nitrate.
- [ ] Fishless cycling steps explain setup, ammonia source, testing, proof of cycle completion, gradual stocking and filter maintenance.
- [ ] Clearly states that clear water and a fixed number of days do not prove cycling is complete.
- [ ] Clearly warns against using fish to cycle a tank.
- [ ] Chemistry offers separate Water, Fish, Plants and Shrimp/other invertebrate treatment tabs.
- [ ] Water tab contains the current conditioner examples and their container images.
- [ ] Fish and plant tabs show treatment categories/examples without inventing unsupported product endorsements or dosing.
- [ ] Warnings explain that some fish medicines can harm shrimp/snails and may affect biological filtration; some plant products/algaecides can harm sensitive invertebrates or plants.
- [ ] Each future product record identifies target problem/species, active ingredients, dose from exact label, exclusions/risks, water type, South African source and last-checked date.
- [ ] Chemistry body text is comfortably readable on mobile (minimum 14px target for explanatory copy); tabs and controls are easy to tap.
- [ ] Check all tab switching, responsive layouts, text wrapping, image loading and keyboard accessibility.


## My Tank navigation and Beginner Tank — 18 December 2026
- [ ] Sidebar groups My Aquarium, Beginner Tank, Fault Finding and Compatibility Checker under MY TANK.
- [ ] Compatibility Checker no longer appears as a separate Explore item.
- [ ] My Aquarium dashboard exposes shortcuts to all three tools.
- [ ] Beginner Tank explains planning, tank location/size, equipment, water conditioning, fishless cycling, testing, gradual stocking and maintenance.
- [ ] Each beginner step explains why it matters and what risk it prevents.
- [ ] Beginner guidance warns against cycling with fish and against adding treatments without diagnosis.
- [ ] Navigation works on desktop and mobile and all cards are keyboard accessible.
- [ ] Compatibility Checker distinguishes general species-pair research from tank-specific compatibility based on actual inhabitants and tank conditions.
- [ ] Compatibility results explain both positive and negative factors, context and uncertainty; no unsupported yes/no verdicts.
- [ ] Fault Finding explains likely causes, supporting evidence, contradictory clues, urgency and what to test next; no definitive diagnosis without evidence.


## Central product library and cross-section links — 18 December 2026
- [ ] Each product has one canonical product identity; links from multiple app sections do not create duplicates.
- [ ] Plants can surface relevant plant fertilisers/nutrients and open the same canonical product record under the appropriate plant-care area.
- [ ] Food → Fish Nutrition can surface food supplements, vitamins, enrichers and tonics, with clear separation from medicines.
- [ ] Medical Care has a searchable Medications tab for fish medicines, with each canonical product record appearing once alongside disease guidance.
- [ ] Chemistry contains water-care, parameter-adjustment, water-clarity and test products; fish medication records do not appear in Chemistry.
- [ ] Product records explain purpose, what they do not do, suitable use, exclusions, exact variant, label-backed dosage, method, duration, monitoring and risks.
- [ ] “General tonic” is not treated as a uniform product class; classify each exact product from its label/ingredients and distinguish supplements from medicines.
- [ ] Freshwater Ich (*Ichthyophthirius multifiliis*) and marine white spot (*Cryptocaryon irritans*) are distinct disease/treatment contexts.
- [ ] No generic dose is copied across brands, strengths, variants or water types; pending products display no invented dosage.
- [ ] Shrimp, snails, corals, plants, fry and biofilter sensitivity is checked per product/variant before safety claims.
- [ ] South African retailer listing, exact pack variant, price/stock check date and source are recorded; no undated availability claims.
- [ ] Product image reuse permission/licence is recorded; uncleared images are not embedded and exact retailer links remain available.
- [ ] Editing a canonical product updates all linked contextual cards without creating duplicate entries.
- [ ] Search handles brand, product name, aliases, function and known misspellings; mobile product lists are searchable/filterable rather than long unfiltered lists.


## My Aquarium optional setup fields, personal journal and local-only privacy — 18 December 2026
- [ ] User can create and save a tank with only a name.
- [ ] Dimensions, water type, pH, temperature, GH, KH, TDS, salinity, ammonia, nitrite, nitrate, equipment, inhabitants and all other setup details are optional.
- [ ] Blank/unknown values never block save and are never silently treated as zero or a default measurement.
- [ ] Beginner-friendly explanation accompanies optional fields; advanced technical detail is expandable.
- [ ] Missing-field prompts are optional, dismissible and never block tank creation or use.
- [ ] Dimension-based gross volume is labelled as an estimate and never overwrites manually entered usable volume.
- [ ] Free-form private notes can be created, edited and deleted without completing structured fields.
- [ ] Notes, readings, treatments and maintenance history remain associated with the correct tank.
- [ ] My Aquarium personal content remains stored only on the user's phone/device; no server, analytics, AI or third-party transmission.
- [ ] No cloud sync, account recovery or administrator access to private tank notes is claimed or implemented.
- [ ] UI explains that clearing browser/app data, uninstalling/resetting or losing the phone may remove local records.
- [ ] Any future backup/export is explicit, user-initiated and local.
- [ ] Verify network traffic and storage behaviour on supported mobile devices before marking privacy acceptance tests complete.


## Plant and snail directory wiring — 19 December 2026
- [ ] Fresh Water → Aquatic plants opens all 13 populated plant subcategory groups, including labels introduced in batches 13–17.
- [ ] Each plant group displays only canonical records assigned to that exact group and supports common-name, scientific-name and alias search.
- [ ] Plant cards are explicitly labelled research previews, not completed care profiles or planting recommendations.
- [ ] Records under legal/biosecurity review are excluded from public plant cards and My Aquarium plant selection; a count-only notice may indicate withheld records.
- [ ] Every displayed plant source link opens its evidence source; no uncleared images are shown.
- [ ] Fresh Water → Snails and molluscs shows per-group research-candidate counts and does not invent records for empty groups.
- [ ] The two current freshwater snail/mollusc research candidates appear under their exact subcategories: Clithon corona under Nerite-type snails and Faunus ater under Other freshwater molluscs.
- [ ] No marine mollusc is misclassified as a freshwater snail.
- [ ] Search matches common and scientific names in plant and snail groups.
- [ ] Verify the plant and snail directories on a narrow mobile screen and desktop.

## My Aquarium catalogue-backed plants — 19 December 2026
- [ ] Plant selector lists canonical plant research-preview records and excludes legal-review records.
- [ ] Selecting a plant stores its canonical catalogue ID, common name, scientific name and research status.
- [ ] User can still add an unlisted plant as a private free-text tank note.
- [ ] Existing plant entries saved before this update remain visible and editable/removable.
- [ ] Plant compatibility actions pass the catalogue ID when one exists; free-text entries remain explicitly unmatched.
- [ ] Plant entries remain local to the device/browser and are not sent to AI without explicit consent.


## My Aquarium and compatibility follow-up — 19 December 2026

- [ ] Open My Aquarium on a narrow mobile viewport and confirm the “Check whole community” action is fully visible, wraps cleanly and does not create horizontal overflow.
- [ ] Search inhabitants for “corydoras”; every catalogue entry matching common name, scientific name or alias is shown, with common name primary and scientific name smaller.
- [ ] Search by a scientific name and a known alias; verify the same canonical catalogue record is selected, not a duplicate.
- [ ] Select a research candidate; it remains clearly labelled and is not presented as verified stocking advice.
- [ ] Add an inhabitant already present; quantity increases instead of creating a duplicate row.
- [ ] Open whole-community compatibility from a tank; verify the selected tank name, all recorded inhabitants, plants and entered readings are included.
- [ ] Confirm the Compatibility Checker no longer displays the tank-to-tank/emergency transfer panel.
- [ ] Confirm local evidence results appear automatically and unmatched organisms are explicitly reported as unresolved.
- [ ] Verify that no compatibility result claims safety when species evidence is missing.
- [ ] Mobile and desktop browser/device QA remains required after the PR is merged and deployed.


## 20 December 2026 — Batch 001 visibility retest requirement

CAT-009 was added after source inspection found that the Batch 001 mapping constant is not consumed by the fish-directory rendering path. Do not pass this test based on the Research Library page or a successful build/deployment. Record actual mobile and desktop browse-path results.


## 20 December 2026 — CAT-009 retest status

Source inspection confirms the current Fresh Water fish-directory branch renders the Batch 001 mapped records as expandable preliminary-research cards and filters them by common/scientific-name search. Exact deployed head `998cfbce891dfcc8b4e21985fd06140e952a8e7d` passed build run `50608893074` and Pages deployment run `50608892988`.

**CAT-009 is not passed.** Manually verify on the deployed preview that all 17 records appear in the intended browse groups, search correctly, expand, remain marked preliminary, and cannot be selected as approved My Aquarium stock. Record device/browser and evidence when tested.


## G. Project Progress / Outstanding Work page

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| PROG-001 | Open Outstanding Work from project navigation | Page lists remaining work grouped by app area, with priorities, statuses, next actions and links to project registers. | Implemented in source — build/deployment and browser retest pending |
| PROG-002 | Open progress page on mobile | Content is readable, cards fit screen width, and links/status labels remain usable without horizontal scrolling. | Needs device test |
| PROG-003 | Review progress status accuracy | Code-complete, retest-required, ongoing and blocked items are clearly distinguished; snapshot date and code baseline are shown. | Needs owner review |
| PROG-004 | Access progress page as ordinary unauthorised user | Temporary preview currently allows access by anyone with the app URL, as explicitly approved by the owner. Before public sharing, enforce server-side administrator access. | TEMPORARILY VISIBLE BY OWNER APPROVAL — security restriction required before wider release |


## 20 December 2026 — CAT-010 Batch 002 Research Library transfer

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| CAT-010 | Open Research Library and inspect Batch 002 | Exactly 50 numbered records (01–50) display; each shows common name, scientific name, identity/review status, aquarium/care notes, reproduction notes, compatibility and retained source links. Holds and unknowns remain explicit and are not promoted to approved stock. | Implemented; build/deploy succeeded for `93e6837`; manual mobile/desktop verification pending |
| CAT-011 | Open Batch 002 source links | Source URLs remain visible in each record and open the cited reference. | Implemented as clickable source URLs; manual link check pending |
| CAT-012 | Review Batch 002 factual completeness | Each record's water parameters, adult size, feeding, reproduction and compatibility claims are independently checked against the linked specialist source(s); conflicts and unavailable facts are documented. | Not passed — further source-by-source review required |


## H. Compatibility workflow separation — 21 December 2026

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| COMP-001 | My Aquarium proposed animal vs tank | One candidate is assessed against all saved animal inhabitants, all saved plants, quantities, water type, dimensions/volume and available readings. No individual-inhabitant or whole-tank-only action is offered. | Implementation in progress; build/live verification pending |
| COMP-002 | My Aquarium proposed plant vs tank | A catalogue plant can be selected as the one proposed addition and is compared against all saved tank animals and plants plus tank conditions. Unsupported plant evidence remains unknown. | Implementation in progress; build/live verification pending |
| COMP-003 | Standalone compatibility checker | Exactly two selectable organisms/items are shown; the user cannot add a third. The assessment receives no saved tank context. | Implementation in progress; build/live verification pending |
| COMP-004 | Workflow separation | Opening the standalone checker does not inherit a previously selected tank; entering My Aquarium proposed-addition mode does not show standalone selectors. | Implementation in progress; build/live verification pending |
| COMP-005 | Evidence limitations | Missing or unsupported species/plant evidence is explicitly unresolved and never treated as proof of safety. | Existing engine limitation; requires targeted tests and possible future data coverage |


## I. Cross-water-type compatibility selection — 21 December 2026

| Test ID | Scenario | Expected result | Status |
|---|---|---|---|
| COMP-006 | Standalone comparison water type | User must choose Freshwater, Marine or Brackish before the two-item assessment is displayed. Checker remains accessible from all catalogue sections. | Implementation in progress; build/live verification pending |
| COMP-007 | My Aquarium saved water type | Proposed-addition check preselects the tank's saved water type and lets the user confirm or change the water type used for that assessment without silently editing saved tank details. | Implementation in progress; build/live verification pending |
| COMP-008 | My Aquarium missing water type | Do not assume freshwater; require an explicit Freshwater, Marine or Brackish selection before assessment. | Implementation in progress; build/live verification pending |
| COMP-009 | Organism water-type screening | Each selected organism is checked against canonical catalogue waterTypes when present; mismatch is flagged and missing mapping remains unknown. | Implementation in progress; mapping coverage and evidence QA pending |


## Beginner tank — freshwater, brackish and marine guidance — 27 December 2026

- [ ] Beginner Tank clearly distinguishes freshwater, brackish and marine environments; it does not imply that brackish means a fixed half-fresh/half-salt recipe.
- [ ] Brackish setup is species-led: target salinity is researched for the selected species, population and life stage; no universal SG target or salt-per-litre dose is presented.
- [ ] Guide explains use of a proper marine/reef salt mix, separate mixing, full dissolution, temperature matching and salinity measurement with a calibrated refractometer or suitable hydrometer.
- [ ] Guide explicitly rejects table salt, freshwater aquarium salt, livebearer salt and pond salt as substitutes for marine mix.
- [ ] Guide explains fishless cycling and confirms that ammonia and nitrite must be processed before stocking.
- [ ] Evaporation top-ups use fresh conditioned water only; water-change water is mixed to match target salinity and temperature.
- [ ] Guide warns that species may change salinity requirements with age and that plants/invertebrates/tankmates need individual suitability checks.
- [ ] Local Wazeer's listing exceptions are explained: Arrowhead Puffer and Dwarf Pea Puffer are identified on the source page as freshwater, despite appearing in its brackish category.
- [ ] Mobile and desktop layouts keep the three water-type explanations readable and brackish setup steps accessible under My Aquarium → Beginner Tank.

### CAT-012 — Freshwater-first primary browse placement

- For every fish whose authoritative water-type evidence includes Freshwater, Freshwater is its primary browse location.
- Any supported Brackish or Marine tolerance remains visible in the fish profile/canonical habitat data.
- Secondary habitat tolerance does not automatically create another directory listing.
- Fish without supported Freshwater suitability are not moved into Freshwater by assumption; retain evidence-led Brackish/Marine placement or flag uncertain assignment for research.
- Fish identity and total catalogue inventory remain unchanged by browse-placement changes.
