# Aquarium Adventures — Page Register

This register lists every required user-facing and admin page. A page is not complete until its route, permissions, content, responsive behaviour and acceptance tests pass.

## Global navigation rules
- Homepage primary selections must be exactly: **Fresh Water, Marine Water, Brackish Water, Chemistry, Food**.
- Selecting a water environment opens its applicable organism categories, then subcategories; show only evidence-verified species under each environment.
- My Aquarium is a core area accessible from global navigation, but is not a sixth homepage category tile.
- Beginner Setups is located under My Aquarium.
- AI Search and the public Compatibility Checker are accessible from global navigation without changing the three water-type homepage entry points.
- The general Compatibility Checker is usable without My Aquarium; each individual tank also has its own personalised compatibility checker.
- Fault Finding / Problem Solver is reachable from relevant species, plant, chemistry and tank areas.
- Marketplace is entirely hidden and inaccessible to ordinary users while its feature flag is OFF.
- No dead buttons, misleading empty tabs, placeholder Marketplace content or public draft profiles.

## Page inventory

| Page ID | Page / route concept | Required content | Status |
|---|---|---|---|
| P-001 | Home | AA branding, prominent search access, exactly three water-type entry points, with Food separate and Chemistry outside those entry points, mobile-first design. | REQUIRED |
| P-002 | Fish directory | Parent categories, subcategories, searchable cards, difficulty labels and published profiles. | REQUIRED |
| P-003 | Shrimp directory | Shrimp types, varieties, identity distinctions and care profiles. | REQUIRED |
| P-004 | Plants directory | Plant types/subcategories, real licensed imagery, plant profiles and plant care. | REQUIRED |
| P-005 | Snails directory | Verified snail categories and profiles; do not mix unrelated marine molluscs/invertebrates into freshwater snails. | REQUIRED |
| P-006 | Chemistry landing page | Homepage Chemistry selection; water types, chemistry topics, testing and learning. | REQUIRED |
| P-007 | Water type detail pages | Freshwater, brackish, marine and supported pond/specialist subcategories. | REQUIRED |
| P-008 | Chemistry topic pages | pH, ammonia, nitrite, nitrate, GH, KH, TDS, salinity, oxygen, chlorine/chloramine, CO2 and other relevant topics. | REQUIRED |
| P-009 | Species profile | Identity, care, adult size, tank footprint, water, diet, difficulty, compatibility, health, breeding, sources. | REQUIRED |
| P-010 | AI Search | Natural-language search, alias matching, spelling tolerance, ambiguity and source-aware responses. | REQUIRED |
| P-011 | Fault Finding / Problem Solver | Guided fault investigation for livestock, plants, water, equipment, algae and maintenance. | REQUIRED |
| P-012 | My Aquarium landing | Multiple user-owned tank cards/tabs, tank status, add/edit tank and empty state. | REQUIRED |
| P-013 | Individual tank workspace | Each tank has its own tab/workspace; all records remain scoped to that tank. | REQUIRED |
| P-014 | Tank Overview | Tank identity, photo, dimensions, volume, water type, status and alerts. | REQUIRED |
| P-015 | Tank Details | Dimensions, usable water volume, location, substrate/hardscape and notes. | REQUIRED |
| P-016 | Tank Water & Chemistry | Tank-specific readings, methods, timestamps, history, trends and alerts. | REQUIRED |
| P-017 | Tank Livestock | Fish, shrimp, crayfish, crabs, snails and other inhabitants; identity status and quantity. | REQUIRED |
| P-018 | Tank Plants | Live plants, quantities, placement, growth and care. | REQUIRED |
| P-019 | Tank Equipment | Filters, media, heater, lighting, pumps, CO2, UV and maintenance. | REQUIRED |
| P-020 | Tank Food & Feeding | Foods, schedules, quantities and observations for that tank. | REQUIRED |
| P-021 | Tank Compatibility | Personalised compatibility based on that tank's inhabitants, conditions and dimensions. | REQUIRED |
| P-022 | Tank Maintenance | Water changes, filter/substrate care, trimming and recurring tasks. | REQUIRED |
| P-023 | Tank Health & Treatment | Symptoms, incidents, quarantine, treatment history and outcomes. | REQUIRED |
| P-024 | Tank Breeding | Spawning, eggs, fry, offspring and notes. | REQUIRED |
| P-025 | Tank Photos & Journal | Dated photos, observations and changes. | REQUIRED |
| P-026 | Tank History / Activity | Chronological record of additions, removals, readings, maintenance and incidents. | REQUIRED |
| P-027 | Beginner Setups | Step-by-step planning, equipment, cycling, stocking and maintenance guide, under My Aquarium. | REQUIRED |
| P-028 | Food directory | Food kinds, species diet links, feeding guidance and South African product directory. | REQUIRED |
| P-029 | Compatibility (public) | General species-pair checker with explanatory mechanisms; usable without an account. | REQUIRED |
| P-038 | Compatibility Checker (global entry) | Select two or more organisms and explain risks from aggression, fin-nipping, predation, competition, territory, tank footprint, water requirements, group size, age/sex, breeding and individual variation. | REQUIRED — SHELL ONLY IN GITHUB |
| P-030 | Learning / glossary | Beginner-first learning with expandable moderate/advanced detail. | REQUIRED |
| P-031 | Account / settings | Profile, privacy, recovery and account controls. | REQUIRED |
| P-032 | Admin catalogue | Candidate/profile distinction, taxonomy, aliases, research and publication workflow. | REQUIRED |
| P-033 | Admin content/research | Sources, conflicts, confidence, images/licences, legal review and review queue. | REQUIRED |
| P-034 | Admin food/product directory | South African product and retailer evidence, availability dates and maintenance. | REQUIRED |
| P-035 | Marketplace admin (private) | Seller/listing/order/moderation development tools; server-side admin access only. | REQUIRED — PRIVATE |
| P-036 | Marketplace public | Must not exist publicly while Marketplace feature flag is OFF. | HIDDEN / BLOCKED |

## Explicitly remembered additional page request

The user has explicitly corrected the project handover: **a new page had already been requested and must not be omitted**. The exact page name, original wording and intended content could not be recovered from the currently available project history with sufficient certainty.

| Page ID | Requirement | Status |
|---|---|---|
| P-037 | Recover the separately requested new page from the original request/conversation. Add its exact title, purpose, navigation placement, content, behaviour and acceptance tests here. Do not assume it is covered by another page. | OPEN QUESTION — MUST RESOLVE |

Do not close P-037 until the exact requested page is identified and reflected in the app navigation, page implementation plan and tests.

## Page completion checklist
- Correct page title, route and navigation placement.
- Correct user role and access permissions.
- Correct data source and no invented/demo content presented as real.
- Loading, empty, error and success states.
- Mobile-first responsive layout and accessible controls.
- All links, filters, tabs and actions work.
- No leakage of draft profiles, private tank data or Marketplace features.
- Acceptance tests pass and evidence is recorded.


## Cross-classification requirements — mandatory on water-type pages

Water type pages are not fish-only directories. Each water-type page must expose the organism groups relevant to that environment, including **Fish, Shrimp/Crustaceans, Plants, Snails/Molluscs, Corals and Anemones where applicable, and Other Invertebrates**. Show only organisms with evidenced suitability for that environment.

- Freshwater: include freshwater fish, shrimp, crayfish/other crustaceans, snails, aquatic plants and other supported freshwater life.
- Brackish: include only species/plants with evidenced brackish tolerance; show salinity range and life-stage caveats.
- Marine/Saltwater: include marine fish, shrimp/crustaceans, snails/molluscs, **Corals (Soft, LPS, SPS and other validated groups)**, anemones, macroalgae/marine plants where appropriate and other marine invertebrates. Anemones are not corals and must remain separately classified.
- Pond/specialist: include relevant organisms only when researched, with pond-specific care distinctions.

The organism directory and water-type pages are cross-linked views of the same canonical records. Do not duplicate species records. Plants and Snails are catalogue directories discoverable under applicable water types; they are not homepage primary selections.

## Research and catalogue readiness rule

Research is continuous and must never be marked finally complete. Track release-scope catalogue readiness separately from ongoing research. Verified profiles may be published progressively; new candidates, corrections and evidence continue to enter the research queue. Testing must cover incomplete/research states without misrepresenting them as approved public content.

## Additional page request

P-037 remains open until the user's longer original page description is supplied and translated into an exact page specification. Do not close it or assume the description is covered by another page.


## GitHub navigation foundation — current implementation checkpoint

The current homepage requirement is exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water. Food is separate; Chemistry is a separate knowledge/tool area. Each water environment opens its relevant organism categories and then subcategories. This is a navigation foundation only; the following remain requirements, not completed content:
- Freshwater includes relevant fish, shrimp, crayfish/other crustaceans, snails, aquatic plants and other freshwater invertebrates.
- Brackish includes only species and plants with evidenced tolerance, including salinity and life-stage caveats.
- Marine includes fish, crustaceans, molluscs, Soft/LPS/SPS/other corals, separate anemones, marine algae/plants and other invertebrates.
- Chemistry and Food are separate homepage selections.
- General compatibility is accessible publicly without My Aquarium; a separate personalised checker belongs inside each tank.
- Species suitability must be researched and verified; taxonomy labels do not prove suitability.
- AI Search is reachable from the header, but live catalogue and external research connections are not implemented.
- My Aquarium is not a sixth homepage tile; Beginner Setups belongs inside it.

P-037 remains OPEN until the separately requested page's exact original description is recovered. Do not infer its content from the original v1.20 register.
