# Aquarium Adventures — Research and Publication Standards

## Research principles
- Research covers the whole aquarium project: freshwater, brackish and marine fish, crustaceans, snails, plants, corals, anemones, other invertebrates, chemistry, setups, equipment, food, health, breeding, compatibility, Fault Finding, South African legality/sourcing and media rights.
- Common names are primary display labels; scientific names and synonyms support identity.
- Search the existing canonical catalogue before creating a candidate.
- Preserve original supplier wording separately from a resolved scientific identity.
- Never turn an uncertain trade name into a confirmed species without evidence.
- Research is ongoing indefinitely; release catalogue readiness is a separate finite gate.

## Evidence record minimum
Every material claim should retain:
- Source title and author/publisher.
- URL, DOI or stable identifier.
- Publication date where available.
- Date accessed/reviewed.
- Claim or field supported.
- Evidence quality and limitations.
- Geographic applicability.
- Conflict or disagreement notes.
- Reviewer and review status.

## Evidence quality labels
- **High:** authoritative primary research, recognised taxonomic authority, official legislation, or strong convergent evidence.
- **Moderate:** reputable specialist reference or multiple credible sources with consistent findings.
- **Limited:** single/secondary source, incomplete methods, anecdotal husbandry report or uncertain taxonomic match.
- **Conflicting:** credible sources materially disagree; explain the disagreement rather than averaging away context.
- **Unknown:** evidence is not sufficient to support a statement.

These labels are internal guidance; user-facing explanations should use plain language.

## Publication lifecycle
1. Candidate identified.
2. Existing canonical records and aliases checked.
3. Taxonomic identity assessed.
4. Relevant sources collected.
5. Conflicts and uncertainty reviewed.
6. Safety, legality and conservation risks checked where relevant.
7. Profile fields populated with species-specific evidence.
8. Images and rights checked.
9. Reviewer approves the release-critical information.
10. Publish progressively.
11. Continue to update and version the profile as new research arrives.

A profile does not need every conceivable detail before publication. Identity, critical care, legal and safety risks must be sufficiently resolved or clearly qualified.

## Compatibility research
Record pairing context and mechanisms, not just an outcome:
- adult size and mouth/gape
- predation and aggression
- fin-nipping and territoriality
- group size, age and sex
- breeding behaviour
- habitat complexity and hiding spaces
- water conditions and salinity
- diet, feeding zone and competition
- plants/invertebrate vulnerability
- individual variation and tank dimensions

Explain why credible sources may disagree and never promise a pairing is guaranteed safe.

## Coral and marine research
Marine coral coverage includes Soft, LPS, SPS and other validated groups. Research species/group-specific lighting, flow, placement, stability, salinity, temperature, alkalinity, calcium, magnesium, feeding, photosynthesis, aggression/spacing, propagation, health and compatibility. Keep anemones separate. Do not present generic reef parameter values as universal.

## South African context
- Verify legal claims against the applicable current official source and exact species identity.
- Distinguish legal status, invasive risk, conservation concern, import restrictions and supplier availability.
- Record province/region where relevant.
- Supplier stock and prices are dated observations, not permanent catalogue facts.
- Do not publish a blanket legal conclusion from a genus-level match where species identity matters.

## Research batch integrity
For every supplied batch, retain original source, upload date, file identifier, item count, processed count, imported count, unresolved count, duplicate matches and reviewer. Uploading a batch does not mean it has been processed.


## Fish catalogue batches and public visibility (19 December 2026)

- Process fish research in batches of exactly 20 canonical species records wherever 20 distinct, resolvable taxa are available. If duplicates, synonyms, unresolved trade labels or legal/safety holds reduce the number, record the actual number of unique species and carry unresolved items forward; never invent a replacement species merely to fill a batch.
- Maintain a batch ledger with batch ID, canonical species IDs, common and accepted scientific names, aliases/synonyms, source references, research status, duplicate decisions, unresolved issues, South African legal/invasive review, image-rights status and publication decision.
- A supplier lookup, name list, single-source summary or research-candidate record is not a completed species profile.
- Public fish directory and My Aquarium selection must not expose unverified research candidates. Keep them in GitHub research intake until identity, core care, adult size/footprint, diet, behaviour/social needs, breeding/health essentials, water-type suitability, compatibility risks, South African legal/invasive concerns and image rights have been reviewed to the release standard.
- Publish progressively: a species that passes the release-critical review may become visible without waiting for the entire catalogue to be complete. Clearly retain any field-level uncertainty and source disagreement. Hide only the entries that remain unresolved or fail a release-critical gate; do not hide unrelated reviewed entries.
- Research previews are not completed profiles. Keep their preview label and do not use them as compatibility verdicts or definitive stocking recommendations until the full profile and evidence gates pass.
- After every batch, reconcile canonical IDs and aliases against the existing catalogue, update the master register and running totals, and run the build plus directory/tank-selection checks before calling the batch visible.

## Structured species dossier requirements (19 December 2026)

The canonical TypeScript contract is `src/domain/species-profile.ts`. It is an evidence-first model, not a shortcut for copying free-text source notes into public pages.

- Every field has an explicit state: supported, provisional, conflicting, not researched, or not applicable.
- Supported/provisional values carry evidence IDs, a confidence label and optional context. Conflicting values preserve source-specific alternatives and a resolution note; never average materially different reports into a false consensus.
- Unknown fields remain not-researched with a reason or visible research task. They are not silently omitted from internal coverage reporting.
- Breeding is a core profile section, not a short optional note. Research reproductive mode, sexual dimorphism, maturity, courtship, mating/spawning sequence, triggers, egg/embryo or gestation/incubation details, hatching/birth, larval/fry development, parental care, offspring rearing, brood size/frequency, hybridisation risk, difficulty and common failures as applicable.
- The model supports organism-specific extensions for plants, shrimp/crustaceans, snails/molluscs, corals and anemones. Do not force fish-only reproductive concepts onto other groups.
- Images require species identity confidence and a rights state. An image with unresolved identity or licence remains pending and must not be presented as a verified species photograph.
- Lifecycle states distinguish discovery candidate, research in progress, review required, reviewed, published and retired. A data file or preview is not automatically publishable.
- The structured detail component displays field states, source links, conflicting evidence and unresolved research tasks. Mobile sections are expandable; breeding is expanded by default.
- The Guppy pilot is a demonstration of the contract only. It remains research-in-progress and is not a release-approved species profile.

### Current implementation checkpoint
- Added the structured domain contract and coverage counter.
- Added the Guppy evidence-backed pilot dossier.
- Added a reusable profile detail component and connected the pilot to the Livebearers directory.
- Remaining: migrate existing catalogue research only where claims can be traced, add more species dossiers, build robust schema/data tests, audit source accuracy and rights, and connect the rest of the catalogue/profile routes.

## Explicit unknowns and batch-wide profile shells

The catalogue must not wait for research completion before listing a discovered organism. Every organism record in the canonical catalogue must open an in-app structured profile. Unknown values are valid profile data and must be displayed as **Unknown — follow-up research required**. Do not omit fields, invent values, or use a website link as a substitute for the app's own profile.

- Profile shells are created for every canonical organism record, including existing species previews, research candidates, aquatic plants and records under legal review.
- A shell has lifecycle `research-in-progress`; it is not a completed, reviewed or published profile.
- Field values remain `not-researched` until evidence is mapped to that exact field. A list of source URLs at profile level is a research lead, not proof for every claim.
- Use `conflicting` when credible sources disagree. Preserve the alternatives and their evidence; do not average incompatible values.
- Use `not-applicable` only when the field genuinely does not apply and the reason is recorded.
- Every profile includes a follow-up queue for taxonomy, natural history, husbandry, feeding, behaviour, detailed reproduction/propagation, health, conservation, South African legal status, biosecurity, sourcing and image rights.
- Legal-review entries remain visible with their hold status. Profile creation does not clear legal, conservation or biosecurity holds.
- Incomplete profiles must not power definitive compatibility verdicts or stocking recommendations.

The current master inventory at `research/structured-batches/MASTER_INDEX.md` lists all 652 organism records from the current canonical catalogue in 20-item transformation batches. This is catalogue-shell coverage, not a claim that 652 dossiers have been researched or approved.
