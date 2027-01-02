# Aquarium Adventures — Master Product, Research, File and Delivery Register

**Register version:** 2.4 — reconciled current user-approved homepage structure and documentation references  
**Date:** 20 December 2026  
**Repository:** spanseg-gif/AA  
**Purpose:** This is the controlling register for the complete Aquarium Adventures product implemented in the GitHub `main` project. It defines what the product must contain, how it is organised, what research is required, where project files belong, and how completion is verified. Base44 is historical only and is not an active development target.

> **Important:** This is a requirements register, not a claim that all features exist. A feature is complete only after implementation and acceptance testing. GitHub `main` is the sole active implementation source. Historical Base44 notes must never be counted as GitHub implementation or completion.



## Active source of truth — 21 December 2026

GitHub repository `spanseg-gif/AA`, branch `main`, is the only active project source for code, catalogue data, research, documentation and releases. Do not continue Base44 development, synchronisation, or verification. Use `docs/GITHUB_MAIN_AUDIT_2026-12-20.md` for the verified current GitHub inventory and reconciliation findings. The catalogue target is all identifiable in-scope items; no fixed 540-item cap applies.

### Water-type browsing priority — user clarification, 29 December 2026

Freshwater is the common default aquarium environment and must be preferred as the primary browse location whenever reliable catalogue evidence supports a fish being kept in freshwater. Do not classify a fish primarily as Brackish Water merely because it can also tolerate brackish conditions. Brackish is a less common and less familiar setup for hobbyists, so reserve primary Brackish placement for fish whose researched aquarium requirements genuinely call for brackish conditions or where freshwater suitability is not supported. Preserve every evidence-backed secondary habitat/tolerance in the fish profile and canonical `waterTypes`; secondary tolerance does not automatically create a second directory listing. For freshwater-primary fish that also tolerate brackish water, show a concise note beneath the profile description — “Brackish-water compatible” — rather than creating a separate Brackish Water category listing. Marine placement remains evidence-led. Never infer freshwater suitability solely from a fish's name, family or estuarine origin; if evidence is insufficient, flag it for research rather than guessing. Apply this rule to reviewed records incrementally, without changing fish identity or inventory counts.


### Latest image-catalogue checkpoint — 21 December 2026

The mollusc image-candidate attachment batch is recorded in `research/catalogue/image-search/mollusc-image-candidate-attachment-batch-01.md`. The existing 23 snail/mollusc research candidates plus 4 freshwater snail profile records were audited: 17 exact-taxon image candidates are now attached to their individual catalogue records with source, credit, licence field and `needs_review` status; 10 marine candidates have `no_match_found` recorded for this discovery pass. No candidate is counted as rights-cleared or publicly displayed. Cone-snail hazard holds remain unchanged. Continue from this inventory; do not restart image discovery or claim full mollusc image coverage.

## 1. Status and evidence rules

- **Confirmed requirement:** explicitly requested or accepted by the user.
- **Historical Base44 record:** legacy context only; it is not part of the active GitHub implementation status.
- **GitHub prototype:** present in the GitHub codebase but not necessarily connected to real data or production services.
- **Planned:** required but not implemented.
- **In progress:** implementation or research has started.
- **Blocked / decision needed:** evidence, access or a product decision is missing.
- **Verified:** implementation passed its documented acceptance checks on the target environment.
- Keep separate counts for research candidates, draft profiles, reviewed profiles and published profiles.
- Never count a CatalogueEntry research candidate as a FishProfile or published species.
- Never mark a requirement verified because it appears in this document or a design.
- For every research-based fact, preserve source, date, evidence strength, uncertainty and relevant regional context.
- Common names are the primary user-facing labels; scientific names and synonyms support accurate identification and search.

## 2. Product vision and delivery principles

Aquarium Adventures is a practical aquarium companion for beginners through experienced fishkeepers. It must help people choose suitable livestock, understand aquarium water and chemistry, plan and manage each tank, feed and care for livestock, identify and solve problems, and find relevant products and services in South Africa.

Core principles:
1. Mobile-first, simple for beginners but sufficiently detailed for experienced users.
2. Evidence-led information; distinguish fact, recommendation, context-dependent guidance and uncertainty.
3. The app must help users make safer decisions before buying fish or starting a tank.
4. A species' difficulty/suitability must be visible at a glance and explained.
5. Each user's aquariums are separate, organised workspaces with their own details and records.
6. South African products, availability, terminology, currency and legal context matter.
7. Do not fabricate species, product availability, water readings, diagnoses, prices, sources or compatibility outcomes.
8. Marketplace remains completely invisible and inaccessible to ordinary users until deliberately launched.

## 3. Homepage, navigation and core sections

### 3.1 Homepage — exactly three water-type entry points

The homepage has exactly three water-type entry points:

1. **Fresh Water**
2. **Marine Water**
3. **Brackish Water**

Selecting a water environment opens its applicable organism categories, followed by subcategories. Organism categories are not additional homepage entry points. Show species only under environments for which suitability has been researched and verified. One canonical organism record may appear in multiple verified views without duplication.

**Food** is a separate South African food section, not a water-type entry point. **Chemistry** is a separate knowledge/tool area, not a water-type entry point; cycling guidance belongs under My Aquarium → Beginner Setups, not Chemistry. Marine includes corals.

Do not add Marketplace/Shop to the homepage while it is inactive. **Beginner Setups belongs under My Aquarium**, not as a sixth homepage selection.

Homepage design direction previously accepted: visual, photography-led, organised category entry points and useful search/knowledge tools. Keep it compact and mobile-first, with important actions visible without excessive scrolling.

### 3.2 Global navigation and secondary areas

- My Aquarium must be readily accessible as a core app area, but it is not one of the three water-type homepage entry points.
- Beginner Setups is a section within My Aquarium.
- AI Search must be accessible and discoverable without cluttering the three water-type homepage entry points.
- Chemistry opens the water education, water-type and water-parameter tools.
- Fault Finding / Problem Solver must be reachable from relevant areas (Chemistry, species profiles, plants, livestock and My Aquarium) and through a clear help/problem-solving entry point.
- Account, settings, help, privacy and admin functions must be permission-aware.
- No dead buttons, empty tabs presented as finished, or public Marketplace placeholders.

### 3.3 Homepage and navigation acceptance

- The three water-type entry points are exactly Fresh Water, Marine Water and Brackish Water. Food is separate; Chemistry is a separate knowledge/tool area.
- Beginner Setups is located within My Aquarium.
- Marketplace has no public trace when inactive.
- Navigation works on common mobile screen sizes and desktop.
- Empty categories explain what is available or that research/content is still being prepared; never pretend they are populated.
- Images have recorded rights/licensing and appropriate alternative text.

## 4. Catalogue architecture: types, categories and subcategories

Required hierarchy: **catalogue type → category → subcategory → species/item profile**. Each category must be expandable, searchable and maintainable. The final taxonomy is researched and validated, not guessed. Avoid duplicate records and misleading groupings.

### 4.1 Fish

Build a broad freshwater and, where included in scope, marine fish catalogue. Fish directory groups already reported in Base44: 29 groups, but their cover images were empty; the last reported baseline was 114 FishProfile records, including 15 Pleco profiles, all drafts and none published. Re-audit these records; do not assume all are complete or visible.

Illustrative category/subcategory structure to research and validate:
- Catfish
  - Corydoras
  - Aspidoras
  - Plecos
  - Bristlenose Plecos
  - Whiptail Catfish
  - Other validated catfish groups
- Cichlids
  - African Cichlids
  - South American Cichlids
  - Central American Cichlids
  - Dwarf Cichlids
  - Hybrid and Ornamental Cichlids (clearly identify hybrids and avoid treating them as wild species)
- Tetras and other characins
- Rasboras
- Danios
- Barbs
- Livebearers
- Gouramis and labyrinth fish
- Bettas
- Rainbowfish
- Loaches
- Killifish
- Goldfish
- Koi and pond fish, if included
- Other freshwater groups supported by research
- Marine fish and reef-associated groups, if included in the release scope

The above is a starting taxonomy, not a claim that every subgroup is complete. Preserve the existing directory's valid groupings after audit and map them into the improved hierarchy.

### 4.2 Shrimp

Create shrimp categories and useful subcategories, including (subject to taxonomic review):
- Dwarf freshwater shrimp
  - Neocaridina varieties/colour lines
  - Caridina varieties/complexes
  - Other dwarf shrimp
- Amano shrimp
- Filter-feeding shrimp
- Larger freshwater shrimp
- Brackish/marine shrimp where in scope

Variety/colour morphs must not be mistaken for separate species where they are not. Record accepted scientific identity, trade name and synonyms separately.

### 4.3 Other crustaceans

Include relevant freshwater and other in-scope crustaceans with meaningful subcategories, such as crayfish, dwarf crayfish, fan/filter shrimp and other validated groups. Assess legal restrictions and invasive-species concerns, particularly for South Africa. Do not expose restricted or unsuitable species as casual beginner recommendations.

### 4.4 Snails

Build snail groups and subcategories based on verified taxonomy and aquarium relevance, potentially including nerites, mystery/apple snails, rabbit snails, ramshorn, bladder/pond snails, Malaysian trumpet snails and other researched groups. Clearly flag reproduction, plant-eating risk, size, water-hardness needs, invasive/legal concerns and whether a species is suitable for a particular setup.

### 4.5 Aquatic plants

Build plant categories and subcategories, potentially including:
- Rhizome plants
- Rosette plants
- Stem plants
- Floating plants
- Mosses
- Carpeting plants
- Bulb/tuber plants
- Ferns
- Other aquatic and marginal plants, clearly distinguished

Record light, CO2, nutrients, growth speed, placement, substrate, propagation, difficulty and livestock compatibility. Distinguish fully aquatic plants from marginal plants and plants commonly mis-sold as aquatic.

### 4.6 Category usability

- Category cards and subcategories need relevant, licensed cover imagery.
- Show item counts only when counts are accurate and explain draft/research/publication status to admins.
- Search and filters must work across all hierarchy levels.
- A category with no published profiles must not appear as if it contains complete advice.
- Admins must be able to add, rename, reorder, merge and retire categories without breaking species links.
- Store taxonomy separately from display labels so names can be updated without losing identity.

## 5. Fish difficulty and beginner suitability labels

Fish listings and profiles must display a highly visible, consistent suitability label so a person starting an aquarium can quickly recognise whether a fish is appropriate.

Required user-facing levels:
- **Beginner**
- **Moderate**
- **Advanced**

The label must be visible on fish cards, search results, category lists and the species profile—not hidden deep in the text.

### 5.1 Rating meaning

- **Beginner:** generally suitable for a correctly prepared, stable beginner aquarium when the stated minimum tank, group, water and care requirements are met.
- **Moderate:** needs more planning, stable conditions, particular diet/social setup, or experience managing a known challenge.
- **Advanced:** specialist requirements, narrow tolerances, complex behaviour/breeding, demanding feeding, large/complex housing or other substantial risks make it unsuitable as a first-tank default.

### 5.2 Rating rules

- This is a care-difficulty/suitability label, not a measure of quality, beauty, price or desirability.
- Never label a fish Beginner merely because it is commonly sold or inexpensive.
- Evaluate tank size and footprint, water stability, temperature, pH/hardness needs, group size, aggression, compatibility, adult size, feeding, sensitivity, disease susceptibility and breeding/behavioural needs.
- Show a short reason beside the label, plus detailed explanation in the profile.
- If difficulty varies by species, strain, source, age or setup, explain the conditions and avoid false certainty.
- Distinguish beginner-friendly fish from beginner-friendly tank conditions; a fish may be easy to care for but unsuitable for a small or uncycled aquarium.
- Do not encourage stocking an uncycled aquarium. Beginner guidance must explain cycling and safe stocking.
- Provide an admin review process and evidence source for every rating.

## 6. Species profiles — common structure

Every published species profile should include, where relevant:
- Common name (primary), scientific name, synonyms, trade names and taxonomy.
- Identification, distinguishing features, lookalikes, sex differences and identification confidence.
- Adult size, lifespan (with source/variation), behaviour, temperament and activity.
- Natural habitat and environmental conditions.
- Recommended aquarium size and footprint, group size and social needs.
- Temperature, pH, GH, KH, TDS/conductivity and other relevant water ranges; explain that ranges are not targets to chase abruptly.
- Filtration, flow, oxygenation, substrate, plants, cover and swimming zones.
- Diet, feeding frequency, feeding behaviour and suitable food types.
- Difficulty label: Beginner / Moderate / Advanced, with reason.
- Compatibility risks and contextual requirements.
- Breeding, eggs/fry/juvenile care and sex ratio where known.
- Common health concerns, symptoms and prevention; no unsupported diagnosis.
- Conservation status, responsible sourcing, invasive/legal considerations and South African context.
- Source citations, date reviewed, evidence quality, unresolved conflicts and image licences.

## 7. AI Search and species discovery

AI Search is a core app capability, not a decorative search box.

It must:
- Understand ordinary language questions and misspellings.
- Search common names, scientific names, synonyms, historical names, trade names and recognised varieties.
- Resolve different names to one canonical species identity and prevent duplicates.
- Show the common name prominently and scientific name as supporting information.
- Search Fish, Shrimp, Plants, Snails and relevant Chemistry/knowledge content.
- Support queries such as “small peaceful fish for a 60 litre tank”, “fish that eat algae”, “what is this scientific name?”, “beginner fish” and “what can live with my current fish?”.
- Use a user's My Aquarium data only with permission and only for that user's own records.
- Return actual catalogue records and distinguish published profiles from research candidates and missing content.
- Never invent a species, profile, care parameter, product, local stockist, price or citation.
- Explain when it cannot confidently identify a species or when more information/photo is required.
- Offer filters for water type, category, adult size, difficulty, tank size, temperature and compatibility.
- Keep AI-generated interpretation separate from verified profile content.
- Provide evidence/source references for factual answers and flag uncertainty/conflicting sources.
- Support image-assisted identification as a suggestion only, with confidence limits and lookalike warnings.

## 8. Chemistry — homepage primary section

Chemistry is a separate knowledge/tool area, not one of the three water-type homepage entry points. It must be a complete learning and practical reference area, not merely a list of numbers.

### 8.1 Water types and subcategories

Provide a water-type landing page with expandable subcategories and tailored parameter guidance. At minimum research and organise:
- Freshwater
  - Tropical freshwater
  - Temperate/coldwater freshwater
  - Soft-water setups
  - Hard-water setups
  - Planted freshwater
  - Community freshwater
- Brackish water
  - Low/intermediate/high brackish ranges where meaningful
  - Estuary/mangrove-style environments where relevant
- Marine/saltwater
  - Fish-only marine
  - Fish-only with live rock (FOWLR)
  - Reef aquariums
  - Other validated marine subtypes
- Pond water, where supported, with appropriate distinction from indoor aquariums.
- Specialised water environments only where the app has enough reliable content to support them.

Do not imply that all water types are interchangeable. Each type/subcategory must explain livestock scope, salinity, equipment, filtration, cycling and key chemistry differences.

### 8.2 Chemistry topics

Include structured pages/guides for:
- pH
- Ammonia (NH3/NH4+), including toxicity relationship to pH and temperature
- Nitrite
- Nitrate
- GH (general hardness)
- KH (carbonate hardness/alkalinity)
- Chlorine and chloramine
- Temperature
- Dissolved oxygen
- Salinity / specific gravity for brackish and marine systems
- TDS/conductivity and their limitations
- Phosphate and other relevant nutrients
- Calcium, magnesium and trace elements where relevant
- CO2 and planted aquarium context
- Source water, tap water and conditioning
- Aquarium cycling and biological filtration

### 8.3 Each chemistry topic must explain

- What it measures and why it matters.
- Which livestock/plants or water types it affects.
- Units and how to read a test kit.
- Typical ranges and species-specific caveats, not one universal target.
- What high, low or changing readings may indicate.
- Common causes and how to investigate them.
- Safe next steps and what not to do.
- When to retest and how to record trends.
- How parameters interact; avoid treating each value in isolation.
- Source quality and uncertainty.

### 8.4 Tests, tools and beginner learning

- Explain liquid test kits, strips, meters and calibration/expiry limitations.
- Include a water-test log usable per tank in My Aquarium.
- Beginner-friendly explanations first, expandable advanced detail second.
- Explain aquarium cycling clearly; ammonia and nitrite must not be skipped or waved away.
- Do not recommend chasing pH or making sudden chemistry changes without understanding the cause and livestock risk.

## 9. Beginner Setups and learning pathways

Beginner Setups lives under **My Aquarium**.

It must guide a new keeper from planning to a stable, stocked tank:
1. Choose freshwater/brackish/marine/pond context and explain complexity/cost implications.
2. Choose a realistic tank size and footprint before choosing fish.
3. Select equipment: tank, stand, filter, heater where required, light, substrate, water conditioner and test kit.
4. Explain filter media and biological filtration.
5. Set up substrate, hardscape, plants and equipment.
6. Explain dechlorination and source water.
7. Cycle the aquarium and verify the cycle with tests before stocking.
8. Choose beginner-appropriate livestock using visible Beginner/Moderate/Advanced labels.
9. Plan stocking gradually and check adult size, group needs and compatibility.
10. Establish feeding, maintenance and water testing routines.
11. Troubleshoot common first-month problems.

Include staged setup checklists, progress tracking, plain-language explanations, optional deeper learning and warnings against shortcuts that risk livestock. Do not promote unnecessary products or imply bottled products replace a properly verified cycle.

## 10. Food and feeding knowledge — South African availability

Build a complete food knowledge section and connect relevant feeding advice to each species profile and My Aquarium stock list.

### 10.1 Food kinds to cover

- Dry foods: flakes, micro-granules, pellets, sinking wafers, tablets, sticks and specialty diets.
- Frozen foods: commonly used aquatic frozen foods and blends.
- Freeze-dried foods.
- Live foods: appropriate cultured/live options and hygiene/biosecurity cautions.
- Vegetable and plant-based foods.
- Algae-based foods and wafers.
- Bottom-feeder foods.
- Herbivore, omnivore, carnivore and specialist diets.
- Fry/larval foods and growth-stage diets.
- Shrimp/crustacean foods and mineral/nutrition-specific products.
- Snail diets and calcium-related husbandry where relevant.
- Marine foods and coral/invertebrate foods if marine scope is supported.

### 10.2 Feeding guidance

- Explain what the species actually eats and how it feeds in the aquarium.
- Distinguish staple diet from occasional treats/supplements.
- Include particle/pellet size, sinking/floating behaviour and feeding zone.
- Include feeding frequency and portion principles, with life-stage and temperature caveats.
- Explain overfeeding, uneaten food, water pollution and competition.
- Warn that “clean-up crew” animals still need suitable food.
- Avoid assuming all bottom-dwelling fish eat algae or leftovers.
- Include safe food storage, thawing, hygiene and live-food sourcing cautions.

### 10.3 South African product and availability directory

- Research fish foods and brands actually sold in South Africa, including local aquarium retailers, online shops and distributors.
- Record brand, exact product name, food type, target animals, pack size, ingredients/analysis where available, local seller, observed price, date checked and source.
- Distinguish locally available products from imported products that are not reliably stocked.
- Availability and prices must be dated and rechecked; do not present an old listing as current stock.
- Support South African rand (ZAR), local retailer links and regional delivery/collection details where confirmed.
- Do not claim a product is available in South Africa without a current supporting seller/source.
- Do not make paid placement or seller relationships influence husbandry recommendations.
- Compare products by suitability and nutrition, not just brand popularity or price.
- Admin workflow to add/update/archive products and retailers, with evidence and last-checked date.

## 11. My Aquarium — full tank workspace

My Aquarium must be properly designed and useful, not a simple list of tank names. Users can create multiple tanks. **Each tank must have its own selectable tab.** Selecting a tank opens that tank's own workspace, with its relevant details and tools organised underneath it. Information must never become mixed between tanks.

### 11.1 My Aquarium landing page

- Show all the user's tanks as clear individual cards/tabs.
- Each tank has a name, optional cover photo, water type, size/volume and useful status summary.
- Add Tank action with manual setup as the normal reliable path.
- Optional AI assistance can help interpret details or setup choices, but must not be compulsory.
- Beginner Setups is available here.
- Provide a clear empty state for a user who has not created a tank.
- Each user's data is private and access-controlled.

### 11.2 Individual tank tabs and detail sections

When a user opens a tank, show that tank's information in organised sub-tabs/sections, such as:

1. **Overview** — tank name, photo, water type, setup status, age, volume, dimensions, key alerts and summary.
2. **Tank Details** — length, width, height, units, calculated volume, usable/estimated water volume, substrate/hardscape displacement, tank location and notes.
3. **Water & Chemistry** — source water, salinity where relevant, current and historical readings, test method, date/time, parameter trends and alerts.
4. **Livestock / Fish** — all fish and other animals in this tank, exact species/variety, quantity, date added, adult size, group/sex/age where known, notes and status.
5. **Plants** — plants in this tank, quantity/area, placement, growth notes and care.
6. **Equipment** — filter, media, heater, lighting, air pump, CO2, UV and other equipment; make/model, capacity/specifications, installation/maintenance dates and notes.
7. **Food & Feeding** — foods used for this tank's inhabitants, feeding schedule, amount/observations and feeding notes.
8. **Compatibility** — personalised assessment based on this tank's actual water type, dimensions, livestock, quantities, group sizes and conditions.
9. **Maintenance** — water changes, filter care, substrate cleaning, plant trimming, equipment checks and recurring tasks.
10. **Health & Treatment** — symptoms, incidents, quarantine/isolation, treatments and outcomes, with careful safety guidance.
11. **Breeding** — spawning, eggs, fry, offspring and breeding observations where relevant.
12. **Photos & Journal** — dated photos, progress, observations, changes and notes.
13. **History / Activity** — chronological log of additions, removals, tests, maintenance, equipment changes, incidents and actions.

The final tab layout can be refined for mobile usability, but all these information groups must be available and clearly tied to the selected tank.

### 11.3 Tank creation and editing

- Allow manual creation and editing of every tank detail.
- Support multiple units and clear conversions.
- Calculate volume from dimensions but let the user record actual/estimated usable water volume separately.
- Allow the user to edit tank details, livestock and exact varieties (example: **Albino Bristlenose Pleco**, not only generic “Pleco”).
- AI assistance is optional; user can review and correct all AI-suggested values.
- Add/remove livestock with quantity, dates and notes; preserve history of changes.
- Deleting a tank requires explicit confirmation and clearly explains that the tank and all associated inhabitants, equipment, records, history, notes and activities will be permanently deleted. Do not silently delete or leave orphan records.
- Ensure all records are scoped to the correct tank and user.

### 11.4 My Aquarium tools

- Tank-specific compatibility checker.
- Tank-specific chemistry log and trends.
- Tank-specific maintenance and reminders.
- Tank-specific feeding notes.
- Tank-specific livestock health/incident log.
- Tank-specific fault finding using the tank's known information.
- Export/backup of the user's tank records, subject to privacy design.
- Optional sharing only through explicit user action and permissions.

## 12. Compatibility tools

Two separate experiences are required:

1. **General/public compatibility checker** on species information pages. Works without an account or My Aquarium.
2. **Personalised My Aquarium checker** using the selected tank's actual dimensions, water type, chemistry, livestock and group sizes.

Both must explain why a pairing is suitable, conditional or risky. Evaluate:
- Predation and adult/juvenile size differences.
- Aggression, territoriality and fin-nipping.
- Group size, shoaling, sex ratios and breeding behaviour.
- Tank size, footprint, swimming space, layout and hiding places.
- Temperature, pH, GH/KH, salinity, flow and other water requirements.
- Feeding method, food competition and habitat-zone overlap.
- Shrimp/snail/plant vulnerability.
- Individual temperament, age, life stage and context.
- Disease/quarantine and biosecurity considerations where relevant.

Show severity, evidence strength, likely mechanisms, context that changes the result and uncertainty. Never return only a yes/no answer. Do not imply compatibility is guaranteed.

## 13. Fault Finding / Aquarium Problem Solver

This is a major standalone feature and must cover the entire aquarium, not only fish disease.

### 13.1 Areas

- Fish behaviour and appearance.
- Shrimp, crustacean and snail problems.
- Plant health and plant melt.
- Algae identification and control.
- Water chemistry and test interpretation.
- Aquarium cycling and biological filtration.
- Filter, pump, heater, light, air pump, CO2 and other equipment faults.
- Leaks, flow, oxygenation and temperature problems.
- Substrate, hardscape and water-change problems.
- Feeding, overfeeding and waste accumulation.
- Sudden livestock deaths and multi-animal distress.
- Tank-specific and general problem investigation.

### 13.2 Guided workflow

1. Identify immediate danger to people, electrical safety and livestock.
2. Ask what changed and when.
3. Gather observations, photos/videos if useful, tank age and affected species.
4. Ask for measured water-test values, units, test kit/method and timestamp.
5. Check equipment and recent maintenance safely.
6. List possible causes with reasons and evidence strength.
7. Explain what test or observation would distinguish the possibilities.
8. Give safe, prioritised next steps and what not to do.
9. State when urgent specialist/veterinary help is needed.
10. Schedule/recommend retesting and record results.
11. Capture intervention history and whether the problem improved.
12. Explain prevention/root cause after stabilisation.

### 13.3 Safety and trust rules

- Never jump from a symptom or photo to a definitive diagnosis.
- Separate observed symptoms, measured facts, possible causes, confirmed causes and inference.
- Do not invent missing test results.
- Avoid blanket medication, chemical or algaecide recommendations.
- Check species/invertebrate sensitivity and product directions before discussing treatments.
- Do not recommend abrupt water chemistry changes without considering livestock risk.
- Include electrical safety; users should not handle wet electrical equipment while powered.
- Give emergency priority to oxygen shortage, suspected toxins, extreme temperature, electrical danger and rapid livestock distress.
- Preserve source references, uncertainty and follow-up outcomes.

## 14. Health, quarantine, breeding and education

- Species-specific health information and prevention.
- Symptom reference with differential possibilities, not unsupported diagnosis.
- Quarantine and acclimation guidance.
- Disease transmission and biosecurity.
- Safe treatment principles, sensitivity cautions and escalation to aquatic veterinary professionals.
- Breeding guides, conditioning, spawning, eggs, fry and juvenile care.
- Beginner-to-advanced educational guides and glossary.
- Responsible ownership, welfare and conservation education.

## 15. Marketplace — internal preparation, launch and operating model

Marketplace is a planned future business feature. Its preparation can proceed internally, but it must remain **OFF and completely hidden from ordinary users** until the user explicitly authorises launch.

### 15.1 Pre-launch development (admin/internal only)

- Define marketplace business model, scope, fees/commissions and seller responsibilities.
- Research South African legal, tax, consumer-protection, privacy and payment obligations.
- Decide permitted listing categories and prohibited/restricted live animals/products.
- Seller onboarding, identity/business verification and approval.
- Retailer/seller profiles and contact/business information.
- Product/service listing structure, images, descriptions, prices in ZAR, stock/availability and location.
- Search, categories, filters and location/delivery/collection options.
- Seller inventory and listing management.
- Buyer enquiry/order workflow.
- Payment provider and settlement model decision; never store raw card details.
- Delivery, collection, returns, refunds, cancellations and dispute handling.
- Reviews, reporting, moderation and fraud prevention.
- Animal welfare, lawful sourcing, invasive-species and transport safeguards.
- Admin dashboard, audit trail, seller suspension and listing removal.
- Clear separation between editorial care advice and paid/sponsored listings.

### 15.2 Launch readiness

Before launch, require:
- Explicit user approval to activate.
- Legal/compliance review for South Africa.
- Verified sellers and listing rules.
- Tested payment/order/refund workflows if transactions are enabled.
- Moderation, support and dispute processes.
- Privacy/security review.
- Clear terms, fees, returns and seller/buyer responsibilities.
- Controlled rollout and rollback switch.

### 15.3 Visibility and security gate

- Feature flag defaults OFF.
- While OFF, no Marketplace/Shop navigation, homepage tile, placeholder, “coming soon” text, seller link, product search result, public route or public API access.
- Direct URLs and backend actions must deny ordinary users.
- Admin-only internal tools may exist behind server-side authorisation.
- Tests must prove both public invisibility and backend denial.
- Marketplace must not be activated merely because development is complete.

## 16. Administration, research and publishing

- Admin-only research catalogue and explicit research inventory.
- Separate entities/states for candidate, draft profile, reviewed profile and published profile.
- Source/evidence register, source dates and evidence strength.
- Taxonomy/alias management and duplicate review.
- Species profile editor and review workflow.
- Image licensing/attribution register.
- South African legal/sourcing review.
- Category/subcategory management.
- Difficulty label review and approval.
- Food/retailer product availability review with last-checked date.
- Marketplace seller/listing moderation tools (internal until launch).
- User reports and content corrections.
- Audit history for important admin actions.
- Dashboard counts by entity type, category and publication state.

## 17. South African context

- South African rand (ZAR) for product prices and marketplace.
- Local food, equipment and retailer availability must be researched and dated.
- Consider regional stock and delivery differences; do not assume every product reaches every province.
- Research South African legislation, permits, invasive species, conservation and responsible sourcing.
- Use locally understandable units and terminology, with unit conversion where useful.
- Do not state legal conclusions without a current authoritative source and date.
- Do not imply a species is legal to own, sell, import or release without verifying applicable rules.

## 18. Accounts, privacy, security and operations

- Authentication, recovery, account deletion and user consent.
- Server-side access controls for private tank data and admin functions.
- POPIA assessment and privacy policy before public release.
- Minimise personal data and secure stored records.
- Secure secrets/configuration; no credentials in GitHub.
- Backups, export and restore tests.
- Logging/monitoring without exposing passwords, tokens or unnecessary personal data.
- Accessibility, readable contrast, touch targets and screen-reader support.
- Performance, pagination, image optimisation and poor-network handling.
- Offline strategy decision and safe cached reference content.
- Automated tests and release checklist.
- Android / Google Play first; iPhone support later without blocking architecture.

## 19. Data model — conceptual entities

The implementation must define and document entities and relationships for at least:
- Species (canonical identity)
- SpeciesAlias / Variety / TradeName
- TaxonomyGroup / Category / Subcategory
- SpeciesProfile
- DifficultyAssessment
- EvidenceSource / ProfileCitation
- MediaAsset / ImageLicence
- WaterType / WaterParameter / ChemistryGuide
- FoodType / FoodProduct / Retailer / AvailabilityObservation
- Aquarium / AquariumLivestock / AquariumPlant
- AquariumEquipment / EquipmentMaintenance
- WaterTest / WaterTestResult
- FeedingRecord / MaintenanceRecord
- HealthIncident / TreatmentRecord / QuarantineRecord
- BreedingRecord / AquariumJournal / ActivityEvent
- CompatibilityRule / CompatibilityAssessment
- TroubleshootingCase / Symptom / Observation / PossibleCause / Action / FollowUp
- User / Role / Permission / AuditEvent
- MarketplaceSeller / Listing / Order / PaymentReference / Dispute / Review (internal until launch)
- FeatureFlag

Exact schema and backend remain subject to Base44 audit and architecture decisions. Enforce user ownership and server-side permissions.

## 20. Project file and directory register

Keep source code, documentation, research, tests and operational material in predictable locations. Add files in the correct folder rather than creating a flat, unstructured repository.

```text
AA/
├── README.md                         # Project overview, setup and current status
├── package.json                      # Dependencies and scripts
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── .gitignore
├── .env.example                      # Names/placeholders only; never secrets
├── docs/
│   ├── MASTER_REGISTER.md            # This controlling product/delivery register
│   ├── FILE_DIRECTORY.md             # Directory map and file ownership
│   ├── ARCHITECTURE.md               # System architecture and integration decisions
│   ├── DECISIONS.md                  # Confirmed decisions and open questions
│   ├── ROADMAP.md                    # Phased delivery plan
│   ├── ACCEPTANCE_TESTS.md            # Feature acceptance criteria and test cases
│   ├── DATA_DICTIONARY.md            # Entities, fields, relationships and definitions
│   ├── BASE44_AUDIT.md               # Base44 schema, pages, functions and data audit
│   ├── MIGRATION_PLAN.md             # Reconciliation, migration, validation and rollback
│   ├── RESEARCH_STANDARDS.md         # Evidence, citation and uncertainty rules
│   ├── SOUTH_AFRICA.md               # Local legality, sourcing and market research
│   ├── MARKETPLACE_PLAN.md           # Internal marketplace and launch requirements
│   └── decisions/                    # Dated decision records
├── research/
│   ├── catalogue/
│   │   ├── fish/
│   │   ├── shrimp/
│   │   ├── crustaceans/
│   │   ├── snails/
│   │   └── plants/
│   ├── taxonomy/                     # Accepted names, aliases and hierarchy
│   ├── compatibility/                # Pairing evidence and contextual conflicts
│   ├── chemistry/                    # Water types, parameters and test evidence
│   ├── food/                         # Food types, nutrition and SA products
│   ├── troubleshooting/              # Symptoms, decision paths and safe actions
│   ├── health-breeding/              # Health, quarantine and breeding
│   ├── south-africa/                 # Legal, conservation and sourcing evidence
│   └── sources/                      # Source register and research notes
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── categories/
│   │   └── educational/
│   └── icons/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles/
│   ├── components/
│   │   ├── navigation/
│   │   ├── cards/
│   │   ├── search/
│   │   ├── forms/
│   │   ├── badges/
│   │   └── shared/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Fish/
│   │   ├── Shrimp/
│   │   ├── Plants/
│   │   ├── Snails/
│   │   ├── Chemistry/
│   │   ├── MyAquarium/
│   │   ├── Search/
│   │   ├── FaultFinding/
│   │   ├── Learning/
│   │   ├── Account/
│   │   └── Admin/
│   ├── features/
│   │   ├── catalogue/
│   │   ├── ai-search/
│   │   ├── species-profiles/
│   │   ├── difficulty-labels/
│   │   ├── chemistry/
│   │   ├── beginner-setups/
│   │   ├── my-aquarium/
│   │   ├── compatibility/
│   │   ├── food/
│   │   ├── troubleshooting/
│   │   ├── health/
│   │   ├── breeding/
│   │   ├── marketplace/              # Must be gated and non-public until launch
│   │   └── administration/
│   ├── domain/
│   │   ├── models/
│   │   ├── rules/
│   │   ├── validation/
│   │   └── services/
│   ├── data/
│   │   ├── repositories/
│   │   ├── adapters/
│   │   └── fixtures/                 # Clearly marked development/test data
│   ├── integrations/
│   │   ├── base44/
│   │   ├── ai/
│   │   └── payments/                 # Disabled until approved and configured
│   ├── hooks/
│   ├── utils/
│   └── types/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── accessibility/
│   ├── security/
│   └── fixtures/
└── scripts/
    ├── data-validation/
    ├── migration/
    └── catalogue-import/
```

This is the target directory map. Create folders/files as implementation reaches them; do not create empty placeholder features and call them complete. The current repository may contain only a subset.

## 21. Architecture and Base44/GitHub coordination

- Keep Base44 and GitHub as parallel tracks until a verified integration/migration decision is made.
- Audit Base44 pages, entities, functions, authentication, permissions, storage, API and export capabilities before choosing a new backend.
- Do not assume Supabase or any other backend has been selected.
- Preserve Base44 records and identifiers where possible; map, deduplicate and validate before migration.
- The React/TypeScript/Vite GitHub scaffold is a prototype, not proof of production architecture.
- Keep business/domain rules separate from presentation components.
- Use repositories/adapters so the data source can be changed without rewriting all features.
- Document environment configuration and test integrations without exposing secrets.

## 22. Existing baseline and known gaps — not a completion claim

Last reported Base44 checks from 16 December 2026:
- 114 FishProfile records, all drafts, none published.
- 12 admin-only shrimp CatalogueEntry research candidates seeded separately.
- 29 fish directory groups were reported; cover images were empty.
- 15 Pleco FishProfile records were reported within the 114.
- Plants and Snails tabs were observed empty by the user.
- Crustaceans tab lacked subcategories.
- User previously supplied five batches of catalogue/research material; the completeness and import status of all batches still require an audit. Do not assume all five were imported.
- Base44 and GitHub must be compared before any migration or duplicate seeding.

GitHub initial scaffold:
- React + TypeScript + Vite shell and basic navigation/category empty states exist.
- Search is not yet connected to catalogue data.
- My Aquarium is not yet functional.
- No full species catalogue/backend integration has been completed.
- No production Marketplace, Chemistry, AI Search or fault-finding system is implemented.
- Build/test status must be checked before claiming compilation or release readiness.

## 23. Delivery sequence and dependencies

1. **Register and file structure:** keep this register authoritative; create FILE_DIRECTORY, architecture, decisions, roadmap and acceptance-test documents.
2. **Base44 audit and data inventory:** inspect all five user-supplied batches, all 29 groups, all 114 profiles, 12 shrimp candidates, pages, entities and functions. Reconcile counts.
3. **Domain/data architecture:** canonical species identity, aliases, category hierarchy, profile states, evidence and user/tank ownership.
4. **Core mobile shell:** exact three water-type entry points, navigation, brand and responsive layout.
5. **Catalogue hierarchy and content:** fish, shrimp, plants, snails, crustaceans, subcategories, images and profiles.
6. **Difficulty labels:** Beginner / Moderate / Advanced, reviewed and visible throughout fish discovery.
7. **AI Search:** name resolution, aliases, natural-language discovery, tank-aware answers and evidence controls.
8. **Chemistry:** water types/subcategories, parameter library, testing education and tank-specific logs.
9. **Beginner Setups:** step-by-step setup under My Aquarium, including cycling and safe stocking.
10. **Food directory:** food kinds, species feeding guidance and verified South African product/retailer availability.
11. **My Aquarium:** multi-tank landing page, one workspace/tab per tank, all detail sections, editing, history and safe deletion.
12. **Compatibility:** general public checker and personalised tank checker, both explanatory and evidence-led.
13. **Fault Finding:** guided diagnostic workflows across water, equipment, livestock, plants, algae and invertebrates.
14. **Health, quarantine, breeding and learning:** integrated with species profiles and tank records.
15. **Admin and publishing:** research inventory, review, image licensing, category management and publishing controls.
16. **Marketplace internal build:** seller/listing/order/compliance tools behind strict OFF gate.
17. **Quality, privacy and security:** automated tests, POPIA, access controls, backups, accessibility and performance.
18. **Android release:** device QA, Google Play preparation and controlled release; iPhone later.
19. **Base44 coordinated update/migration:** only after audit, mapping, backup, validation and explicit approval.

## 24. Decisions still requiring evidence or approval

- Which water types (freshwater, brackish, marine, pond) belong in the first public release versus later expansion.
- Whether marine content is a first-release catalogue scope or a later phase.
- Backend and account/authentication strategy after Base44 audit.
- PWA versus Capacitor/native Android delivery.
- Offline scope.
- AI provider, cost controls, privacy and image-identification approach.
- South African retailer/product data sources and update frequency.
- Marketplace commercial model, payment provider, seller eligibility and launch date.
- Exact tank tab arrangement after mobile usability testing; all listed tank information groups remain required.
- Any change to the three water-type homepage entry points requires explicit user approval.

## 25. Definition of done

A feature is done only when:
- It is implemented in the intended application (Base44 and/or GitHub clearly identified).
- It uses real validated data or is explicitly labelled as a prototype.
- Required permissions and privacy controls are enforced.
- Empty/error/loading states work.
- Mobile and desktop layouts are checked.
- Relevant unit, integration and end-to-end tests pass.
- Content has sources, licensing and uncertainty labels where applicable.
- Acceptance criteria are recorded with test evidence.
- The register status and commit/file references are updated.


## 26. Integrated register clarification — catalogue scope, water classification and continuing research

This section is a controlling clarification and must be applied to all supporting registers, the data model, navigation, search, admin tools and acceptance tests.

### 26.1 Catalogue readiness is not research completion

The catalogue must be sufficiently complete, accurate and usable for the agreed release scope; research itself is ongoing and has no final completion date. Do not describe the catalogue as “complete” in the sense that no further research or additions are expected.

Maintain two distinct measures:
- **Release catalogue readiness:** required release-scope categories are represented, core identities and safety-critical information are reviewed, profiles meet publication standards, and no known critical omissions remain.
- **Ongoing research completeness:** continuously expanding and improving; always open to new species, varieties, synonyms, evidence, corrections, regional information and discoveries.

Research may continue after release. New findings must be added through controlled versioning/review without destabilising published profiles. Publish verified profiles progressively. Unreviewed candidates remain clearly marked and must not be presented as approved advice. Preserve source batches and unresolved identities. This distinction is required for realistic testing and release planning.

### 26.2 Cross-classification by water type AND organism type

The catalogue has two independent classification dimensions:
1. **Organism/type directory:** Fish, Shrimp, Plants, Snails, Crustaceans, Corals, Anemones, Other Invertebrates, and other approved groups.
2. **Water environment:** Freshwater, Brackish, Marine/Saltwater, and Pond/Specialist where supported.

A species/item has one clear primary browsing location in the water-type directory by default. The canonical record may retain multiple evidence-supported habitat/tolerance waterTypes, but secondary habitat information belongs in the individual profile and must not automatically create extra directory placements. Cross-list a record in another water-type directory only when there is a clear, evidence-backed practical reason for hobbyists (for example, a genuine life-stage transition or specialist salinity requirement), and explain that reason. Never create duplicate canonical records. The global catalogue search must search all canonical fish records and aliases regardless of the currently selected water type. Do not force plants or snails into fish-only taxonomy or assume every plant/snail belongs to freshwater.

**Freshwater** must support relevant fish, shrimp, crayfish/other crustaceans, snails, aquatic plants, and other freshwater organisms.

**Brackish** must support relevant fish, shrimp/crustaceans, snails/molluscs, plants and other organisms only where their brackish tolerance is evidenced. Clearly record salinity range and life-stage requirements; do not infer suitability from a broad common name.

**Marine/Saltwater** must support marine fish, shrimp/crustaceans, snails and other molluscs, corals, anemones, macroalgae/marine plants where appropriate, and other marine invertebrates. Marine corals are a required catalogue group, not an optional future footnote.

**Pond/Specialist** may include suitable fish, plants, snails and other organisms where the app has researched and validated content. Keep pond and aquarium care distinctions clear.

### 26.3 Marine coral and reef taxonomy

Create a dedicated Coral directory and include it in the Marine water environment. At minimum research and structure:
- Soft corals.
- Large Polyp Stony (LPS) corals.
- Small Polyp Stony (SPS) corals.
- Other recognised coral groups where relevant and supported.

Also include related marine reef organisms in their correct groups, including anemones and other invertebrates. Do not classify anemones as corals. Coral profiles must cover identification, lighting intensity/spectrum context, flow, placement, water stability, salinity, temperature, alkalinity, calcium, magnesium and other relevant parameters, feeding where applicable, photosynthetic needs, aggression/sweepers, spacing, propagation, health risks and compatibility. Clearly distinguish beginner/moderate/advanced care where the evidence supports a rating. Do not publish generic coral settings as universal targets; requirements vary by species and system.

### 26.4 Category and subcategory consistency

All supporting registers must use the same canonical category IDs/labels and water-environment mappings. Plants and Snails must be visible under their own homepage directory and also discoverable under relevant water types. Corals must be discoverable under the Marine water type and through the Coral directory/search. Filters, counts, search and My Aquarium Add Inhabitant must use the same taxonomy mappings.

### 26.5 Testing implications

Acceptance testing must verify primary browsing placement, secondary habitat details in the profile, and catalogue-wide search from every water-type page. Search must resolve common names, scientific names, synonyms and recorded spelling variants across all water types. Verify that any deliberately cross-listed record has a documented practical reason and still uses one canonical identity. Test freshwater, brackish and marine edge cases, including organisms with life-stage or salinity-dependent requirements.

### 26.6 Register integration and change control

The Master Register controls scope. Page Register controls pages/routes. Catalogue and taxonomy registers control identity and classification. Research standards control evidence. Defect register controls faults. Acceptance tests prove behaviour. File Directory defines storage. If any supporting document conflicts with this section, update that document; do not silently choose one interpretation. Keep status labels and Base44 versus GitHub implementation state separate.


## 27. Original register preservation and reconciliation

The original **Master Change Register v1.20 (17 December 2026)** is preserved at `docs/archive/MASTER_CHANGE_REGISTER_v1.20.md`; its original text is unchanged, with a labelled Part S audit-reconciliation addendum added 24 December 2026. It is a historical source document and must not be overwritten. The current version 2.4 remains the controlling register, with later explicit user decisions taking precedence over conflicting older notes. See `docs/RECONCILIATION.md` for the topic-by-topic reconciliation.

Detailed requirements from v1.20 remain in force unless explicitly superseded, including the Fish → Freshwater/Saltwater/Brackish hierarchy; Crustaceans → Shrimp/Crayfish/Crabs/Other Crustaceans; tank footprint and adult-size suitability; the full beginner setup sequence; species profile and image-rights standards; catalogue-first AI search; source provenance and five-batch reconciliation; public and tank-specific compatibility; My Aquarium plants, water/additive history and tank calculator; observation-led Fault Finding; food/nutrition; Marketplace seller/listing/WhatsApp/AA Inbox and supplier-upload safeguards; subscriptions/no-commission direction; account recovery, admin audit and privacy; and Base44 migration/testing controls.

### 27.1 Reconciled category decision — superseded by latest user instruction

The homepage structure recorded at this historical checkpoint has been superseded by the 24 December 2026 user decision. The current homepage has exactly three water-type entry points: **Fresh Water, Marine Water and Brackish Water**. Food is a separate South African food section; Chemistry is a separate knowledge/tool area. Each water type opens organism categories and then subcategories. My Aquarium, Fault Finding, AI Search and Compatibility Checker remain global/navigation tools rather than homepage category tiles.

### 27.2 Water-type and marine coverage

Fish must be divided first into Freshwater, Saltwater/Marine and Brackish. Plants and Snails remain dedicated homepage directories and are cross-discoverable under every evidenced applicable water type. Marine content must include corals (Soft, LPS, SPS and other validated groups), separate anemones, marine fish, crustaceans, molluscs, marine algae/plants and other invertebrates. Use one canonical record across multiple directory views.

### 27.3 Release readiness and continuous research

Release catalogue readiness is a finite, testable gate for the agreed release scope. Research is continuous and remains open after release. Publish sufficiently verified profiles progressively; do not wait for every possible research detail. Do not publish unresolved identity, legal or safety-critical information as fact.

### 27.4 GitHub build checkpoint — 18 December 2026

Historical implementation checkpoint (superseded 24 December 2026): GitHub then had five homepage selections (Fresh Water, Marine Water, Brackish Water, Chemistry and Food), organism categories and subcategories within each water environment, and global My Aquarium, Fault Finding, AI Search and Compatibility Checker entry points. The current homepage requirement is exactly three water-type entry points, with Food separate and Chemistry outside the homepage water-type tiles. The public Compatibility Checker is a requirement/interface shell only; no compatibility engine is connected. The personalised checker remains required inside each individual tank.

This checkpoint is **not** a claim of completed product functionality. Species records, persistent aquarium data, chemistry explanations, live AI search, compatibility logic, Fault Finding engine, authentication, backend access control and production security remain outstanding and must be implemented and tested.


### 27.5 Build verification evidence — 18 December 2026

GitHub Actions workflow `Build and type-check` run #8 completed successfully for commit `f175d94e47deb67b31a18c765dfbd61c762205a1`. Dependency installation and `npm run build` (TypeScript build plus Vite production build) passed. This verifies compilation and bundling only; it does not prove browser interaction, content accuracy, data persistence, security or accessibility.


## 18 December 2026 — Central product, chemistry and treatment library requirement

- Added the confirmed cross-section rule: one canonical product record is maintained centrally and linked from every relevant context (Plants, Food/Fish Nutrition, Fish Health, invertebrate health, Water Preparation, Water Clarity and other applicable areas). Full technical product detail is discoverable through Chemistry → Products; contextual sections show concise explanations and links, not duplicate records.
- Required a structured central product register covering plant fertilisers/nutrients, water conditioners, chemistry regulators, clarifiers, algae-control products, fish nutrition supplements/tonics, fish medicines, invertebrate products and test/measurement products.
- Every product record must include exact identity/formula/variant, intended and excluded uses, label-backed directions, active ingredients/composition where available, livestock and biofilter risks, evidence quality, South African retailer links/date checked and image rights.
- Added explicit separation of nutritional supplements from medicines; “general tonic” is not a sufficient classification. Freshwater Ich and marine Cryptocaryon must have separate disease/treatment paths. No generic dose or safety assumption across products.
- Created `research/chemistry/product-register.md` with eight initial intake rows: Flourish Advance, Flourish Potassium, Prime, Daro Aqua Chlor, Neutral Regulator, Dolphin Cloudiness Remover Special, product-specific general tonics, and product-specific Ich treatments. All are research-pending; exact labels, safety and local availability require verification.
- This register is a requirements/research artifact only. It does not mean the product library, full product pages or cross-links have been implemented in the app.


## My Aquarium — optional learning fields, personal notes and on-device privacy (18 December 2026)

- Tank setup must never require users to know or enter dimensions, volume, pH, temperature, GH, KH, TDS, salinity, ammonia, nitrite, nitrate, lighting, filtration or any other technical value. Every field is optional; users can save a tank with only a name or create a blank workspace.
- Invite users to add details progressively, with beginner-friendly explanations of what each field means, why it is useful, how it is measured and when it matters. Do not imply a value is known if the user has not entered/measured it.
- Support optional tank dimensions (length × width × height, units), calculated gross volume clearly labelled as an estimate, and optional user-entered actual/usable volume.
- Support optional water type, temperature, pH, GH, KH, TDS/conductivity, salinity, ammonia, nitrite, nitrate and other relevant readings. Readings should be dated/time-stamped where possible and distinguish measured values from estimates/imports.
- Provide personal notes for each tank and optional notes attached to readings, livestock, plants, equipment, treatments, maintenance and observations. Notes are free-form, private and editable/deletable by their owner.
- All My Aquarium data—including tank details, livestock, readings, treatments, maintenance history, photos and personal notes—must remain on the user's own phone/device. Do not upload or sync this content to a server, shared database, analytics pipeline, AI service or public profile.
- Any future export/backup must be user-initiated, clearly explained and under the user's control. No silent transmission. Explain that clearing app/browser data, resetting/uninstalling or losing the device may permanently remove locally stored information; do not claim cloud recovery or cross-device sync.
- Tank names and notes may contain personal information; treat them as private local content and do not expose them to other users or admins.
- Beginner and advanced detail must coexist: simple explanation first, expandable technical detail for enthusiasts. Users choose how much to enter and how deeply to read.


---

## Register update — 20 December 2026 (Version 2.2)

### Catalogue research field standard

For each relevant fish and aquatic-organism research record, capture the following fields where evidence supports them:

- **Reproduction:** breeding pattern; breeding conditions; eggs or young; parental care.
- **Care and compatibility:** aquarium requirements; community suitability (**Yes / Conditional / No**) with a short reason; suitable tankmates; incompatible species; common problems.
- Keep the content concise and practical. Use compact values (for example, `Water temperature: 24–27°C`). Where evidence is missing or uncertain, write **Not confirmed** or **Unknown** rather than estimating.
- Compatibility must remain context-aware. A community-suitability label is a summary, not a universal guarantee; retain relevant tank-size, group-size, behaviour, water and life-stage qualifications.
- These fields improve research records; their presence does not make a candidate a completed or approved care profile.

### Batch 001 research update

- Updated `research/catalogue/master-intake/batch-001-organism-information.md` with the reproduction and care/compatibility fields for all 20 intake records.
- Batch 001 contains 14 identified fish, 3 fish identity-hold records and 3 invertebrate records. These remain preliminary research records; they are not 20 completed profiles.
- The three unresolved fish identities remain on hold. Do not assign species-level care or compatibility advice to them until identity is established.

### Fish-directory visibility defect and fix

- User reported that none of the Batch 001 fish could be seen in the app.
- Root cause: the Batch 001 intake file was separate from the fish-directory data sources and had not been mapped into the directory groups.
- Added an explicit mapping for 17 Batch 001 fish research records (14 identified fish plus 3 identity holds) into their corresponding existing fish-directory groups. Cards are labelled as preliminary research and must not be treated as approved care profiles or stocking recommendations.
- A source-formatting error was caught by the first build and corrected in a follow-up commit.
- Current verified GitHub head for this update: `ce6a0d2aade4319cc355a07415f37a1b4955f3ca`.
- GitHub Actions **Build and type-check** and **Deploy development preview to GitHub Pages** both completed successfully for that exact commit on 20 December 2026.
- **Manual browser/mobile retest remains outstanding.** Automated build and deployment do not prove that the fish cards are visible and usable on the user's phone. Keep the defect open until the deployed directory is checked.

### Version 2.1 status rule

This register records requirements and evidence; it does not replace acceptance testing. Candidate visibility, profile approval, and public publication are separate states. Never describe the Batch 001 records as completed profiles.


## Register continuation — 20 December 2026 (Version 2.2)

### Correction: Batch 001 fish-directory visibility

The Version 2.1 statement that all 17 Batch 001 fish records had been mapped into browse groups was premature and is withdrawn as an implementation claim. A source inspection of `src/App.tsx` confirms:

- The `BATCH_001_FISH_GROUPS` mapping and `BATCH_001_FISH_SECTIONS` list are declared.
- `BATCH_001_FISH_SECTIONS` is not consumed by the fish-directory rendering path.
- The Batch 001 records are rendered by the separate Research Library component; this does not make them visible in the Fresh Water fish category/subcategory browse flow.
- Therefore DEF-020 remains OPEN. Do not describe the fish-directory visibility problem as fixed until the records appear in the intended browse groups and the result is manually verified on mobile and desktop.

The successful build/deployment for commit `ce6a0d2` verifies that commit was deployed; it does not verify the intended directory behaviour. The latest repository reconciliation commit is `a140f70364e986b8658d947f7969a9af5efb975e`. Its build passed; its GitHub Pages deployment was still in progress at the time of this register update.

### Register maintenance findings

- The current homepage primary selections in `src/App.tsx` are Fresh Water, Marine Water, Brackish Water, Chemistry and Food. This is the controlling set.
- The Roadmap contained obsolete Phase 1 checkbox wording naming Fish, Shrimp, Plants, Snails and Chemistry as the five homepage selections. That wording is corrected in the supporting roadmap.
- P-037 remains unresolved: the exact separately requested page has not been recovered. Do not invent its purpose or close it.
- The historical catalogue-batch reconciliation, canonical identity/duplicate review, incomplete provenance, water-type assignment, and mobile/browser acceptance testing remain open.
- Automated compilation and deployment are not substitutes for user-facing acceptance tests.

Version 2.2 is a documentation correction and status reconciliation. It does not claim the Batch 001 fish browse issue is resolved or that any research candidate is an approved profile.


---

## Register update — 20 December 2026 (Version 2.3)

### Current code recheck: Batch 001 fish directory

A fresh inspection of `src/App.tsx` on GitHub `main` (file blob `255984d82580c69700e878bfb800acb9cc10af76`) changes the earlier Version 2.2 source-path finding:

- `BATCH_001_FISH_SECTIONS` is now consumed by the actual fish-directory rendering path.
- The directory filters these records by the mapped browse group and searches both common and scientific names.
- Each matching record is rendered as an expandable preliminary-research card.
- The cards are clearly labelled as preliminary research, not approved care profiles or stocking recommendations.
- This confirms the source integration is present. It does not establish that every intended record is visible in the deployed browser or that mobile interaction works.

GitHub `main` head at this check: `998cfbce891dfcc8b4e21985fd06140e952a8e7d`.

For that exact head:
- Build and type-check run `50608893074`: **success**.
- GitHub Pages deployment run `50608892988`: **success**.
- Manual mobile and desktop acceptance testing: **outstanding**.

Therefore, DEF-020 is updated from “source mapping unused” to “code integration committed and deployed; manual acceptance retest pending”. CAT-009 must remain unpassed until the actual deployed browse flow is checked.

### Outstanding-work visibility requirement

Add a dedicated **Project Progress / Outstanding Work** area for the project owner, showing:
- outstanding items grouped by app area and priority;
- status labels (Not started, In progress, Blocked, Code complete, Retest required, Verified);
- short next action and dependency;
- links to the relevant register/acceptance evidence;
- a last-checked date and the GitHub commit used for the status snapshot.

This is a project-management view, not a normal aquarium-care feature. The project owner explicitly approved making it visible in the current app preview because they are currently the only intended user. The view is therefore visible to anyone who can access the preview URL; it is not private or access-controlled. Before the app is shared more widely or opened to public users, implement real role-based access control enforced server-side and restrict internal defects, research queues, project notes and release risks to authorised administrators. Sign-in alone is not an admin permission check.

### Current high-priority outstanding work (summary, not a replacement for the detailed registers)

1. **Mobile/desktop acceptance:** manually retest Batch 001 browse cards and all main navigation/category flows on the deployed preview.
2. **Plants and snails:** validate water-type placement and browsing; plant previews exist, while freshwater snail/mollusc coverage remains sparse and the 23 mollusc candidate water assignments need review.
3. **Catalogue reconciliation:** reconcile original intake batches and supplier labels to GitHub records; resolve aliases, duplicates, identity holds and missing provenance.
4. **Research quality:** enrich candidates into reviewed, evidence-backed profiles, including reproduction, care, compatibility, health, conservation, South African legal/biosecurity status and image rights.
5. **Organism coverage:** expand shrimp/crustaceans, marine fish, corals, anemones, molluscs and other in-scope aquatic life; do not imply the current candidate counts are the complete catalogue.
6. **Core functional engines:** implement real AI Search, chemistry guidance, My Aquarium persistence/local data handling, public and tank-specific compatibility, and Fault Finding beyond their current UI shells/previews.
7. **Security and release:** implement and test role-based permissions, privacy, backups/export, accessibility, direct-route behaviour and Marketplace server-side denial while inactive.
8. **Open product decision:** recover the exact separately requested P-037 page requirement; do not guess its purpose.

The detailed current status remains in `docs/DEFECT_REGISTER.md`, `docs/ACCEPTANCE_TESTS.md`, `docs/ROADMAP.md` and `docs/IMPLEMENTATION_STATUS.md`. No item is verified merely because this summary lists it.


### Owner decision — Project Progress visibility (20 December 2026)

The owner approved showing the Outstanding Work / Project Progress page in the current app preview while they are the only intended user. It is accessible from the project navigation and is not hidden behind sign-in. This is a temporary preview decision, not a security boundary: anyone with the app URL can view the page. Before wider sharing/public launch, add server-enforced admin-role access and test direct-route/API denial for non-admin users.


## Research batch-size decision — Batch 002 (20 December 2026)

The requested next information batch is **50 source entries**. The working sequence is labels 21–70 from the Aqua Marindo/QPS source comparison: master-intake Batch 02 (21–40), Batch 03 (41–60), and labels 61–70 from Batch 04. This scope is an interpretation of the existing repository sequence, not a claim that all 50 are unique accepted species.

Use the websites already linked to each source entry, then cross-check with additional reliable taxonomic, scientific, specialist-care, conservation and South African regulatory sources where needed. Preserve the original source links. Keep unresolved identities, endangered/restricted taxa and oversized species visible as research records with clear holds; do not turn them into stocking recommendations. Reuse canonical records and aliases rather than creating duplicates.

The seven-item file `research/catalogue/supplier/verified-lookup-batch-02.md` is a separate supplier quick-lookup series and is not the 50-item Batch 002 scope.

**Progress update:** A 50-entry Batch 002 organism information dossier has been created at `research/catalogue/master-intake/batch-002-organism-information.md`, and `src/App.tsx` now imports and displays it in the Research Library alongside Batch 001. The dossier carries the source URLs retained in the earlier intake files, common/scientific names, current identity decisions, preliminary care/compatibility and reproduction notes, and explicit holds/unknowns. This is a first research transfer, not 50 fully approved profiles: some entries still need field-by-field verification against specialist sources and South African legal/conservation checks. Direct specialist profile pages have now been checked for 22 of the species entries, with corrected adult-size, temperature, pH, hardness, aquarium-footprint and reproduction notes added where the source provided them. Build/type-check run `50610880175` and Pages deployment run `50610880185` succeeded for commit `93e6837f6040798660885656f1caf8c236d8bffb`. A subsequent Project Progress wording update is at commit `24cb6a8dc9fb560778b6eed3426e93d5b70d408a` and its own workflows are pending. Manual mobile/desktop content verification and remaining species-by-species source checks are still outstanding.


## 21 December 2026 — iNaturalist image discovery checkpoint

The authenticated AI Search area now includes an iNaturalist photograph-search panel. The protected `aa-ai` Supabase Edge Function has an `aquarium_image_search` task (version 2, ACTIVE, JWT verification enabled). Exact taxon matching is required before photos are returned; only CC0, CC BY and CC BY-SA research-grade observation photos are candidates. Each result preserves its observation URL, photographer attribution and licence. Candidates remain review-only and are never automatically published. See `research/catalogue/image-search/inaturalist-image-search-integration-batch-01.md`. This integration does not change catalogue image counts; existing plant/snail image gaps remain outstanding until individually reviewed and assigned.

### Latest image attachment checkpoint — 21 December 2026

- Fish research records: 598 total. Current source-code audit: 40 have non-empty image URLs (23 already marked `cleared`, 13 new `needs_review` candidates from fish batch 01, plus 4 older URL/status combinations that need reconciliation); 4 records are marked `no_match_found`. Most fish records still have no image URL. Continue immediately with the remaining fish records; do not treat research notes or search results as attached images.
- Mollusc research records: 23 total. Current source-code audit: 13 have non-empty image URLs and are marked `needs_review`; 10 have `no_match_found` recorded for the discovery pass. No mollusc candidate in this batch is counted as cleared.
- Fish candidate details: `research/catalogue/image-search/fish-image-candidate-attachment-batch-01.md`.
- Mollusc candidate details: `research/catalogue/image-search/mollusc-image-candidate-attachment-batch-01.md`.
- Every future image batch must update the exact organism record with `imageUrl`, `imageSourceUrl`, `imageCredit`, `imageLicense`, `imageStatus`, and review notes. Never count an image as attached unless a non-empty URL exists on the matching record.

- Additional fish image candidates: `research/catalogue/image-search/fish-image-candidate-attachment-batch-02.md`.

## 21 December 2026 — mobile tank layout and navigation drawer correction

- User reported that the My Aquarium “Thinking of adding another inhabitant?” area was misaligned on a phone and that the three-line mobile navigation drawer could not be scrolled far enough to reach lower tools such as Fault Finding.
- Source inspection found the mobile sidebar was fixed to the viewport but had no vertical overflow scrolling. The mobile tank editor had nested grid/flex children without a consistent zero-minimum-width constraint, allowing controls to exceed their available width on narrow screens.
- CSS correction committed in `src/styles.css`, commit `cf4c50bebc7f26d96d13c963a60c85e7597ac8f6`:
  - Make the mobile navigation drawer vertically scrollable with contained touch scrolling and safe-area bottom padding.
  - Constrain the My Aquarium panels, tank card, workspace, dashboard content and proposed-inhabitant controls to the available viewport width.
  - Prevent horizontal overflow inside the tank workspace.
- **Verification status: code committed; build, deployment and live mobile interaction retest are not yet confirmed.** Do not mark this fix verified until the exact commit passes GitHub Actions and the live phone-width drawer and inhabitant form are tested.


## 21 December 2026 — compatibility workflow separation (implementation in progress)

The owner clarified that Aquarium Adventures must have exactly two compatibility workflows, not multiple overlapping tank checks:

1. **My Aquarium — proposed addition vs entire selected tank:** one proposed animal or plant is compared against every recorded tank animal and plant, quantities, water type, tank dimensions/volume and saved readings. No individual-inhabitant checker and no standalone whole-tank-only checker.
2. **Standalone Compatibility Checker — item vs item:** exactly two organisms or aquarium items compared directly, with no selected tank context.

Source changes now remove the individual-inhabitant and whole-community actions, include catalogue plants in the My Aquarium proposed-addition selector, and separate the standalone two-selector interface from the tank-context interface. The assessment engine still has limited species-backed local evidence; plants or other unsupported records must remain unresolved rather than being presented as compatible. Build, deployment, live interaction and acceptance tests are pending. Do not mark this feature verified.


## 21 December 2026 — compatibility water-type selection (implementation in progress)

The Compatibility Checker is a cross-water-type tool and must work for Freshwater, Marine and Brackish aquariums, not only whichever catalogue section the user last browsed. Standalone item-vs-item comparisons now require the user to select the water type first. My Aquarium proposed-addition checks prefill the selected tank's saved water type and let the user confirm or change the water type used for that check; the temporary selection does not silently edit the saved tank record. If the tank has no water type recorded, the user must choose one before assessment. The assessment screens each selected organism against the canonical catalogue waterTypes mapping when available and flags mismatches or missing mapping as unresolved. This is only a preliminary water-type suitability screen: detailed pairwise care/behaviour evidence is still incomplete for most organism groups. Build, deployment and live verification pending.

## 21 December 2026 — GitHub Actions run #827 failure checkpoint

- Workflow: **Deploy development preview to GitHub Pages**; run ID `50702492961`; source commit `1420a2182d698c98d058cd3b00b56829a3a928a7`.
- Overall result: **failure**. Build job passed; Pages deployment passed; only the `verify-live` job failed.
- The verifier confirmed the published site and deployment/source commit match. It also confirmed both research batch records were visible to the app parser and restored the durable inventory baseline.
- Image/rendering verification failed: 182 image URLs checked; 76 reported working; 2 classified broken/non-image (both returned HTTP 403 HTML); several additional URLs were skipped after HTTP 429 rate limiting; initial-route browser check detected 0 catalogue images.
- HTTP 403 candidates:
  - `https://www.planetcatfish.com/common/image.php?image_id=5905` — HTTP 403, `text/html`. Source record: `pleco-l002` in `src/data/catalogue-research.ts`. Image match and licence/version were already `needs_review`; do not count as cleared.
  - `https://mediaphoto.mnhn.fr/media/1415832136523dhTQzLAPw7k3wEA9` — HTTP 403, `text/html`. Source record: `za-marine-dactylastele-burnupi` in `src/data/catalogue-research.ts`. Reuse permission is not established; do not count as cleared.
- Wikimedia HTTP 429 results are **unverified due to rate limiting**, not confirmed broken.
- The 0-image result is a live-rendering failure signal that needs investigation; it does not prove the entire catalogue has no assigned images. The report notes that navigation/detail checks were also exercised, but the initial route still yielded zero detected catalogue images.
- Verification artifact: `aquarium-adventures-catalogue-verification-50702492961` (artifact ID `17396654519`).
- Follow-up: investigate/replace the two 403 image assignments while retaining source, credit and licence audit data; investigate why initial-route image detection returned zero; rerun checks with rate-limit-aware retries. Do not rerun unchanged and mark passed.
## 21 December 2026 — workflow restart checkpoint (#839–#842)

- Run #839 (`50703840702`) was **cancelled**, not failed; its build, deploy and live-verification jobs were all cancelled. It cannot be restarted as a failed-job retry.
- Run #840 (`50703844698`) failed in the **build** job; deploy and live verification were skipped.
- Run #842 (`50703963326`) is the latest observed run and also failed in the **build** job; deploy and live verification were skipped.
- Exact build error in #842: `src/App.tsx(3,37): error TS6133: 'Plus' is declared but its value is never read.` This is TypeScript no-unused-local/import enforcement, not a runtime or image-host failure.
- Fixed in `src/App.tsx` by removing the unused `Plus` import. Fix commit: `ced13fa64cc9e411fe5ba1e1539ec48dd967812e`.
- A new workflow run should be triggered by this fix commit. Build, deployment and live verification remain pending until that run completes. Do not retry the old cancelled #839 or claim the new fix is verified.

## 21 December 2026 — Edit Tank mobile alignment follow-up

- **Status:** Fix committed; build and live mobile verification pending.
- The Edit Tank dashboard's mobile CSS contained a conflicting later rule that forced `.tank-dashboard-content .tank-detail-grid` back to two columns at widths up to 640px, overriding the earlier single-column mobile rule.
- Corrected the mobile layout so water/setup detail fields, nested tank forms and journal edit forms use one full-width column on narrow screens; constrained labels and controls to the available width with `box-sizing:border-box`.
- Acceptance checks: at 320px, 360px, 390px and 430px viewport widths, all Edit Tank field labels and controls align to the same content edges; no field/control overflows horizontally; desktop/tablet layout remains intact; test water parameters, tank setup/equipment, inhabitants/plants and journal edit forms.
- Do not mark resolved until the updated build/deployment succeeds and live browser checks confirm the Edit Tank layout. Physical Android confirmation remains separate.


## 21 December 2026 — Edit Tank alignment screenshot reviewed

- User-provided Library screenshot `Screenshot_2026-12-21-08-22-27-635_com.android.chrome-edit.jpg` was inspected.
- **Exact visible issue:** within the expanded Inhabitants & plants section, the “Check against this tank” action is constrained/clipped at the right edge instead of aligning below the proposed-inhabitant selector. This is a specific action-row overflow, not merely a general tank detail-field grid issue.
- Added a narrow-screen flex-column layout for `.add-inhabitant-check`; selector and action now each occupy the full available width, with the action text allowed to wrap and centered. This supplements the earlier Edit Tank field alignment change.
- Acceptance: check the selector and “Check against this tank” button at 320px, 360px, 390px and 430px CSS viewport widths; verify neither clips, the button sits below the selector and both share the same left/right content edges. Also check the plants editor immediately below and desktop layout.
- **Status:** screenshot-specific fix committed; CI, deployment and live browser verification pending. Keep defect open until confirmed.


## Register update — 24 December 2026 (Version 2.4)

This addendum records later explicit user direction and supersedes conflicting historical homepage wording above:

- The homepage has exactly **three water-type entry points**: Fresh Water, Marine Water and Brackish Water.
- **Food** is a separate South African food section, not a fourth water-type entry point.
- **Chemistry** is a separate knowledge/tool area and is not part of the cycling journey or a homepage water-type tile.
- Marine includes corals.
- Do not restore the historical five-selection layout. Earlier five-selection statements in this register are retained only as historical records and are superseded by this dated addendum.
- GitHub `main` remains the sole active implementation and deployment source.

The current register version is 2.4. This version number identifies the controlling register; older version references in historical change notes remain historical and must not be rewritten as though they were current.


## Current homepage requirement clarification — 24 December 2026

This dated clarification supersedes any earlier five-selection language retained in historical sections or dated notes: the homepage has exactly three water-type entry points (Fresh Water, Marine Water and Brackish Water). Food is a separate South African food section. Chemistry is a separate knowledge/tool area, and cycling belongs under My Aquarium → Beginner Setups. Marine includes corals.


## 71. Mandatory fish profile information — user-approved update, 26 December 2026

The mandatory fish profile standard is expanded and supersedes any shorter generic fish-care checklist. Apply it to every canonical fish record, including existing freshwater, brackish and marine records.

Required sections:
1. **Tank Fit & Environment:** adult size and bioload; minimum dimensions and footprint; pH, GH, KH, TDS, temperature/salinity and swing sensitivity; flow and oxygenation; substrate, aquascape, cover and lighting.
2. **Social & Behaviour Profile:** temperament and hierarchy; social system and minimum group/sex ratio; compatibility by adult size, predation, activity zone, feeding competition and water chemistry, including shrimp/snails; activity cycle and startle/hiding response.
3. **Care, Diet & Health:** feeding guild and natural/practical diet; prepared/live/frozen food acceptance; lifespan and growth rate; quarantine, disease and verified medication sensitivities; wild/captive-bred sourcing, conservation and current South African legal/invasive context.
4. **Breeding & Fry Rearing:** reproductive mode; maturity and sexing; conditioning/pairing/sex ratios; spawning triggers; egg/fry development and parental care, predation/fungus risks; first foods, fry-safe filtration, grow-out, grading and rehoming capacity.

Each field must be evidence-backed or explicitly marked not yet verified/not applicable. Juvenile shop size must never substitute for adult size. Distinguish preferred ranges from tolerance limits and record source conflicts. Shared UI fields are a presentation requirement only; they do not imply that all 626 fish records have been researched to this standard. Catalogue counts and profile-completion counts must remain separate.

## Mandatory fish profile checklist — verbatim user specification (26 December 2026)

The required fish information is the user's exact four-section checklist recorded in `docs/RESEARCH_STANDARDS.md`. It must be applied to every freshwater, brackish and marine fish record. Do not replace it with a shortened or assistant-reinterpreted list. Each listed bullet is a separate research requirement. Record species-specific evidence or mark the answer “Not yet verified”; checklist prompts are not factual species answers. The four sections are Tank Fit & Environment; Social & Behavior Profile; Care, Diet & Health; and Breeding & Fry Rearing.


## Corydoras image assignment checkpoint — 26 December 2026

- **Authorised source:** GitHub repository `spanseg-gif/AA` only. Wikimedia Commons is the preferred image source for this pass.
- **Newly approved additions:** 23 of the 28 new Corydoradinae research candidates now have individual Wikimedia Commons image URLs with file-page source, creator credit, licence and review notes. Five remain without a suitable exact-species photograph.
- **Identity safeguard:** The tempting Commons file for *Brochis haraldschultzi* was rejected because the page description and image annotation conflict (the image annotation identifies *Corydoras trilineatus*). No lookalike substitution was made.
- **Existing Corydoras records:** Added image candidates for *Osteogaster rabauti*, *Corydoras septentrionalis* and *Scleromystax barbatus*. Improved the *Brochis arcuata* licence record to use the Commons CC BY-SA 3.0 option and changed *Hoplisoma paleatum* to a public-domain live-fish photograph. Existing species-matched images for Julii, Bandit/Metae, Similis, Panda, Emerald, Tail-spot Pygmy, Sterbai, Three-lined, Adolfo's, Pygmy and Bronze Cory are retained.
- **Display behaviour:** Attributed `needs_review` image candidates are now shown in catalogue photo slots with a pending visual-identity review note on full-size views. They are not marked `cleared` until final visual verification.
- **Rights status:** These image candidates are not counted as fully rights-and-identity cleared. The Commons file page, author and licence are stored on the matching record; the final visual inspection and live per-species image review remain outstanding.
- **Merged source commits:** `621946af7dc37f5ffb090e9b978f3d3a4472e1f9` (23 new candidate images and source metadata), `989109ce7696291cd61114b327281c93b7237d4e` (candidate image display and existing Corydoras additions), and `e8975994e6c3cf6243566cd37c4ea24373d32b47` (refined existing assignments).
- **Verification:** The deployment for `989109ce7696291cd61114b327281c93b7237d4e` completed build, regression tests, type-check, Pages publish, live-site/bundle/inventory/deployed-commit checks and Chromium launch successfully. The deployment for the final refinement commit is pending at the time of this register entry.

## 72. Pleco L-number cross-source research checkpoint — 27 December 2026

- **Authorised project source:** GitHub repository `spanseg-gif/AA` only. No alternate project platform or catalogue was accessed.
- **Research applied in the app:** Added identification-stage profile data to existing canonical records for Gold Spot Pleco (L001), Tiger Peckoltia (L002), Kieser/Kaiser Pleco (L003), Angelicus Pleco (L004/L005), Brown Dot Peckoltia (L006), Gold Nugget Pleco (L018), Peppermint Pleco (L031), *Hypostomus latifrons* (L051/L281), Para Pleco (L075), Woodeating Lasiancistrus (L092/L194), Blue-fin Thresher Pleco (L093/L195), Cute Pleco (L094/L123), Snowball Pleco (L102), Brilliant Bristlenose (L107/L184), Big White-spot Pleco (L142/LDA33), Colombian Snowball Pleco (L201), Queen Arabesque Pleco (L260), Mega Clown Pleco (L340/LDA19), and Mini Snowball Pleco (L471), King Tiger Pleco (*Hypancistrus seideli*: L66/L066, L236, L287, L333, L399 and L400), as well as the existing Zebra Pleco (L046/L098).
- **No duplicate fish listings created:** L102, L142, L201 and L471 were already present in the 760-row register. Their existing records were corrected/enriched; the canonical inventory remains **760 unique IDs and 760 unique common-name titles**. Water-type counts remain 702 Freshwater, 16 Brackish, 7 Marine and 54 pending confirmation.
- **Search aliases:** Linked verified alternative codes and trade names to existing canonical records, including L005→L004; L018/L085/L177/LDA060; L075/L124/L301/LDA02; L031/L176/L300/LDA04/LDA48; L051/L281; L092/L194; L093/L195; L094/L123; L107/L184; L340/LDA19; L002/L074; and L66/L066, L236, L287, L333, L399 and L400 to the canonical *H. seideli* record; and the previously recorded mappings for L046/L098, L142/LDA33/LDA033 and other duplicate allocations.
- **Identity conflicts preserved:** L002 remains genus-unresolved because references disagree between *Panaque* and *Panaqolus*. L102 retains *cf. inspector* rather than an unqualified *H. inspector*. L201 remains *Hypancistrus* sp. L201 pending resolution of the *H. contradens* conflict. L471 remains *Hypancistrus* sp. L471. L007 and L029 are consolidated into one canonical Galaxy Pleco record; both L-numbers are searchable aliases, with historical identification uncertainty retained in the profile. L093's generic placement remains under taxonomic review.
- **Applied care research:** L001 and L002 now have full 12-section research drafts, including the ten separately labelled feeding guidance fields. Adult-size and tank-footprint discrepancies are stated explicitly; the profile plans conservatively around 40–50 cm total length and a 180 cm+ adult aquarium. Exact lifespan, KH/TDS, fry care, breeding details, species-specific medication sensitivities and South African legal status remain unresolved. L142 retains its qualified adult-size/footprint and feeding-ecology notes; the reported 25–30 cm total length and 350 L planning starting point are not presented as a universal guarantee. Other new entries remain identification-stage / research-incomplete.
- **References presentation:** Each profile keeps its source list at the bottom only. Source names and citations are not repeated in profile fields or bullets; each source is listed once per profile. The internal cross-reference register records source URLs separately.
- **Files changed:** `src/data/aquarium-catalog.ts`, `src/data/fish-research-profiles.ts`, `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`, `research/catalogue/references/pleco-l-number-reference.md`, `verification/fish-catalogue-population.test.cjs`, and `.github/workflows/deploy.yml`.
- **Verification state — completed & verified:** Source-level inventory reconciliation confirms 760 rows, 760 unique IDs and names, no duplicate profile keys, and the expected water-type counts. GitHub Actions run #1471 for source commit `b1804e935c88e825d8e631a2e2512ebec45d60a7` passed the regression and catalogue-population tests, type-check, production build, GitHub Pages deployment, live-site/bundle/inventory/deployed-commit checks, and Chromium launch of the published app. The verified live app is https://spanseg-gif.github.io/AA/.


### Pleco research checkpoint — Kieser Pleco L003 — 27 December 2026

- **Research applied:** Existing canonical listing `pleco-l003` enriched in `src/data/fish-research-profiles.ts`; no new fish row created. Identity remains `Baryancistrus` sp. L003.
- **Applied profile:** 12 research sections contain notes. Feeding includes ten separately labelled fields for adults, juveniles, fry, food types, method, portions, community access, leftovers, underfeeding and overfeeding.
- **Evidence and uncertainty:** Adult size sources differ (approximately 25 cm versus 30 cm total length); temperature and pH ranges also vary. A 150 cm tank length is a published starting recommendation, not a universal minimum. Breeding, lifespan, hardness/TDS targets and South African legal status remain unresolved.
- **Identity safeguard:** L003 is not merged with Baryancistrus niveatus (L026), a separate look-alike.
- **Catalogue inventory:** remains 760 unique fish IDs and 760 unique common-name listings; no new listing was created.
- **Historical checkpoint status superseded:** **Completed & verified** in the current published app. The L003 profile is present in `src/data/fish-research-profiles.ts` and included in the successful current deployment, workflow #52132825530, deployed commit `da510b8705b5a13f33efc0f8aa903a3d14908003`.
- **References:** ScotCat L003; Welsfans L003 database; L-Welse L003; Brazilian IBAMA 2012 ornamental-fish list; Save the Little Fish L003. Source names remain in the profile References list only.


### Pleco batch checkpoint — L004/L005, L006, L007 and L008 — 27 December 2026

- **L004/L005:** Existing Angelicus Pleco listing enriched; L005 retained as alias for the same Rio Tocantins population. L028 and L073 remain separate geographic populations and are not merged.
- **L006:** Existing Brown Dot Peckoltia listing enriched as Peckoltia oligospila; older Hemiancistrus/Chaetostomus combinations retained as taxonomic history, not the primary name.
- **L007:** Existing Galaxy Pleco (L007) listing enriched as Leporacanthicus cf. galaxias. L007 and L029 now resolve to one canonical Galaxy Pleco entry by user preference; source disagreement is retained in the profile.
- **L008:** Existing Leopard Peckoltia listing enriched as Peckoltia sp. L008; no formal species name assigned.
- **Applied research:** Each of the four records now has 12 applied research sections and ten distinct feeding fields. Unknown breeding/lifespan/parameter details remain explicitly unresolved.
- **Inventory:** No new fish rows created; existing unique catalogue inventory is preserved at 760.
- **Historical checkpoint status superseded:** **Completed & verified** in the current published app. L004/L005, L006, L007 and L008 profiles are included in the successful current deployment, workflow #52132825530, deployed commit `da510b8705b5a13f33efc0f8aa903a3d14908003`; the earlier batch verification record is retained below.
- **Sources:** Species-specific specialist references are recorded only in each profile's References list and in the pleco research reference document.


### Final deployment checkpoint — pleco batch L004/L005, L006, L007 and L008 — 27 December 2026

- **Final source commit:** `8ae155dc5bcfa797d335bf31adf5b69baa0fd2b4`.
- **Profiles:** L004/L005, L006, L007 and L008 now each have 12 applied research sections and ten separately labelled feeding fields. L005 is an alias of L004; L028/L073 remain separate population records. L007 and L029 are combined on one Galaxy Pleco entry; both codes remain searchable.
- **Taxonomic names:** L006 uses Peckoltia oligospila as the current combination, with older combinations noted. L007 remains Leporacanthicus cf. galaxias. L008 remains Peckoltia sp. L008.
- **Uncertainty handling:** L007 adult size source does not consistently specify measurement basis; profile now explicitly records this. Species-specific lifespan, several feeding/fry details, some breeding details and South African legal status remain unresolved rather than guessed.
- **Catalogue inventory:** 760 unique fish listings remain unchanged; this was enrichment of existing records, not new additions. No catalogue/image count changes were made in this batch.
- **Automated verification:** regression and catalogue population tests passed; TypeScript type-check and Vite production build passed.
- **Deployment:** GitHub Pages publish succeeded. Live site/bundle/fish inventory/deployed commit checks passed; published app launched successfully in Chromium.
- **Workflow:** GitHub Actions run #1478 completed successfully for the final profile commit. Status: **Completed & verified**.
- **Images:** no image assignment or replacement was performed; image verification inventory is unchanged.


### Pleco canonical-entry rule and Galaxy Pleco consolidation — 27 December 2026

- Permanent catalogue rule: one public canonical entry per actual pleco species or established fish form. Alternative L-numbers, LDA codes and trade labels are searchable aliases on that one entry when identity equivalence is supported. Never create a second public fish listing merely because a specimen has another L-number.
- Keep genuinely distinct species, geographic forms or unresolved identities separate until evidence supports a merge. Shared genus names, similar appearance or overlapping trade names alone are not enough to merge.
- Galaxy Pleco: removed the duplicate pleco-l029 public listing and consolidated L007 and L029 under canonical pleco-l007, titled Galaxy Pleco (L007 / L029). Searches for either code resolve to the same record. The profile records the historical L007 cf. designation and the evidence uncertainty rather than concealing it.
- Canonical fish inventory reduced from 760 to 759; no fish has been lost—the second Galaxy Pleco listing was an alternate identifier for the same fish under the chosen AA treatment.
- Existing confirmed multi-code pleco entries remain single records. Ambiguous code relationships are not auto-merged; they are flagged for research before any consolidation.


### Galaxy Pleco consolidation — final deployment verification — 27 December 2026

- **Canonical source commit:** bececd3888d7ee9b742bc2e35ef8eb980f5f0085.
- **Public record:** one Galaxy Pleco entry, canonical ID pleco-l007, displayed as Galaxy Pleco (L007 / L029). L007 and L029 are both aliases and are searchable from the catalogue search field.
- **Scientific uncertainty:** sources do not all agree that L007 and L029 are identical. AA follows the user's one-entry preference while retaining the source distinction in the profile: L007 is historically listed as Leporacanthicus cf. galaxias and L029 as L. galaxias. Locality provenance should be kept where known.
- **Inventory:** 759 unique canonical fish records; freshwater 701, brackish 16, marine 7, water-type pending 54. The two former Galaxy listings are represented by one canonical record.
- **Automated checks:** regression/catalogue tests passed; type-check and production build passed; GitHub Pages publish passed; live homepage, bundle, 759-row inventory, alias presence and deployed commit passed; Chromium launch of the published app passed.
- **GitHub Actions:** workflow run #1483 completed successfully. Status: Completed & verified.
- **Images:** no image was added or changed; image assignment inventory remains unchanged.


### Pleco alias-collision audit correction — 27 December 2026

- Corrected the L142 alias set: canonical Baryancistrus sp. L142 now carries L142/LDA033/LDA33 only. Removed the erroneous L172 alias and removed L172 from the public common-name label.
- L172 remains an unresolved historical code, not a confirmed alias of L142. The available sources disagree about its identity, but they do not support mapping it to the L142 Baryancistrus.
- Regression coverage now prevents L172 from being reattached to the L142 record. No new fish record was added and the canonical inventory remains 759.


## Pleco locality-form consolidation — L131 — 1 January 2027

L131 (Rio Tapajós) has been consolidated into the existing Red-fin Thresher Pleco record with L011/L035/L108/L116. ScotCat lists all five codes within the *Aphanotorulus emarginatus* group; Welsfans and L-Welse classify L131 as *Aphanotorulus/Squaliforma cf. emarginata*. The canonical scientific label is now *Aphanotorulus cf. emarginatus* and locality provenance remains visible. This removes one standalone genus-misidentified listing; it does not claim the locality forms are interchangeable. Pleco/suckermouth catalogue count: **515**.

## Pleco duplicate-name and identity audit — 27 December 2026
- **Scope:** reviewed all 534 pleco/suckermouth-catalogue rows in the GitHub fish register, including repeated display names with and without L/LDA codes, and compared candidate identities against specialist L-number and locality references.
- **Canonical merges applied:** L127/L207 are one *Peckoltia lujani* listing; L240/L241 are one Orinoco Vampire Pleco listing, with the reported pattern/locality uncertainty retained in the research notes.
- **Inventory:** one duplicate L241 row removed; canonical fish inventory is now 758 (freshwater 700, brackish 16, marine 7, water-type pending 54).
- **Corrections applied:** L043/L045 receive distinct Mana/Cacao names; L136 is labelled Demini Angelicus to distinguish it from L004; L461/L462 retain distinct locality names; L381 corrected to *Cochliodon* sp.; L227/L229 corrected to *Cochliodon* sp.; LDA93 corrected to Purus Bristlenose; L234 separated from *Megalancistrus parananus* L113 and identified provisionally as *Megalancistrus* sp.; repeated Jari, Jatapu, Madeira, Recife, Saucipata and Tapajós display names now include their distinct codes.
- **Not merged:** L043/L045, L461/L462, L048/L133, L319 remains separate as *Baryancistrus micropunctatus*; L323/L324 are aliases of L219 *Baryancistrus hadrostomus*. L429/L489, L405/L498, LDA11/LDA24, L511/L512, LDA62/LDA87, L213/L309 and L530/LDA93 remain separate because locality, code, morphology or source evidence does not establish identity. Similar genus-level names alone are not merge evidence.
- **Research cautions:** L136c remains grouped as a searchable L136 variant but source disagreement is retained; L158 remains separate because similarity is not a confirmed synonym. L240/L241 are consolidated as one trade identity while the reported phenotype distinction remains documented.
- **Verification required:** run the complete regression suite, type-check, production build, GitHub Pages publication, published-bundle inventory/alias checks and Chromium smoke test before marking deployment complete.


### Common-name-first pleco display and L413/L416 identity consolidation — 27 December 2026

- **Display rule applied:** catalogue list rows now show common names only. Scientific names remain visible within each individual fish profile; search still matches scientific names and aliases.
- **Confirmed identity merge:** L413 and L416 are both associated with *Chaetostoma orientale*. The 2022 species description records the species from the Maicuru and Seiko rivers. AA now uses one canonical record, `pleco-l413`, displayed as **Oriental Rubbernose Pleco**; L413 and L416 both search to that record. Historical locality/provenance is retained in the research notes rather than represented as two species listings.
- **Inventory change:** 758 → 757 canonical fish listings; pleco/suckermouth rows 534 → 533. Freshwater assignment count 699, brackish 16, marine 7, water-type pending 54 (water-type counts are not mutually exclusive).
- **No broad genus-level merging:** repeated provisional labels such as *Ancistrus* sp., *Hypancistrus* sp. and *Panaqolus* sp. remain separate where the scientific name does not establish a species-level identity.
- **Verification:** <b>Completed & verified.</b> Regression tests passed; production type-check/build passed; GitHub Pages publication passed; the live 757-row inventory, searchable L413/L416 aliases and exact deployed commit passed; Chromium rendered the published app successfully. Workflow run #1501 (commit `bb7163f708ec623c192fdb8377c30af144e212fe`).


### Pleco common-name and confirmed alias cleanup — 27 December 2026

- **L071 / L181 / L249:** one Peppermint Bristlenose listing, because specialist references identify these three L-numbers as the same *Ancistrus* species. Preserve collection locality as provenance: L071 is associated with the Tapajós, L181 with the Negro, and L249 with the Trombetas/Cuminá region. Do not confuse this group with L183, the distinct Starlight/White-seam Bristlenose (*Ancistrus dolichopterus*).
- **L012 / L013:** one Gainsboro Pleco listing (*Ancistomus feldbergae*); L012 is the adult form and L013 the juvenile form. L163 remains separate as the provisional Portel/Rio do Pará form; sources differ on whether it is conspecific, so no merge is made without stronger confirmation.
- **Search/display:** common-name variants and all associated L-numbers now resolve through the canonical catalogue alias map. The public catalogue continues to show common names; scientific names remain inside profiles.
- **Inventory at that checkpoint:** 757 canonical fish listings; the update consolidated aliases and display labels only.
- **Sources:** ScotCat, Catfish Codex, Aquarium Glaser and Welsfans records are consolidated in `research/catalogue/references/pleco-l-number-reference.md`.
- **Historical checkpoint status superseded:** **Completed & verified**. Subsequent identity cleanup was deployed and verified in workflow #52109908132, commit `fd5e3845d95c2cf48b5f755f68553a574aff84bc`; the current published app also includes the correction.

- **L004 / L005 / L028 / L073:** one Angelicus Pleco species listing, with the four L-numbers searchable on the same profile. L004 and L005 represent juvenile/adult forms from the Tocantins population; L028 and L073 represent geographically distinct Guamá and Pará populations. Keep collection locality visible where known, and do not collapse locality provenance into a claim that all fish are identical in appearance.


### Pleco identity pass — common-name cleanup, species merges and corrected L233 allocation — 27 December 2026

- Consolidated: L140/LDA61/LDA62; L211/L295; L218/L247; L221/L223; L385/L492. Locality information remains documented under one common-name profile each.
- Corrected *Hypostomus* allocations: L224 and L233 are distinct. L233 is *Hypostomus fuscomaculatus* (L233/LDA09); L224 remains separate.
- Corrected aliases: LDA26 belongs to L206, not L226; LDA59 is separate from Gold Nugget; LDA33 belongs with L142, not L172.
- Added alias searches for L120/L182, L141/L215, L151/L216 and L104/L162/LDA22.
- Historical checkpoint status superseded: **Completed & verified** in workflow #52109908132, commit `fd5e3845d95c2cf48b5f755f68553a574aff84bc`; the current published app includes the identity corrections.


### Pleco identity audit — current checkpoint completed and verified — 27 December 2026

- **Canonical inventory:** 752 unique fish listings (694 freshwater-assigned, 16 brackish-assigned, 7 marine-assigned, 54 water-type pending; water-type assignments may overlap).
- **Identity cleanup:** confirmed L-number groups now use one common-name listing each. L233 is separately listed as *Hypostomus fuscomaculatus* (L233/LDA09), distinct from L224.
- **Alias corrections:** LDA26 → L206; LDA59 remains separate from Gold Nugget; LDA33 → L142, not L172. Added runtime search aliases for L104/L162/LDA22, L120/L182, L141/L215 and L151/L216.
- **Presentation:** catalogue rows display common names; scientific names remain visible inside individual fish profiles.
- **Verification:** <b>Completed & verified.</b> Regression and catalogue-population tests passed; type-check and production build passed; GitHub Pages publication passed; live 752-row inventory and deployed commit passed; Chromium rendered the published application successfully.
- **Successful workflow:** [AA deployment run 52109908132](https://github.com/spanseg-gif/AA/actions/runs/52109908132), commit `fd5e3845d95c2cf48b5f755f68553a574aff84bc`.


## 2026-12-27 — Pleco research batch L009–L025

- Work prepared on branch work/pleco-batch-009-025-2026-12-27 from main commit ba0ffeb757d1083ec851df9f6f1939cebb6ca0d9.
- Ten existing pleco listings enriched: L009, L011, L014, L015, L016, L017, L019, L020, L024 and L025.
- Confirmed aliases: L011/L035/L108/L116; L016/L030/L315; L020/L354; L024/LDA118. L017 historical reassignment documented; L067 and LDA15 not added.
- L024 and L025 remain distinct species. L016 Blue-spotted Pleco remains distinct from L031 Peppermint Pleco.
- Common names remain public listing titles; scientific names stay within individual profiles. All ten profiles include ten distinct feeding fields.
- Inventory remains 752 unique canonical fish listings; no photo assignments changed. South African legal status remains explicitly unverified where not researched.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52121046564 successfully deployed commit `f249f87d58c68f25fe91aaf147d0c025c21dfea6`; all build, regression, Pages, live-bundle/commit and Chromium checks passed.


## Pleco research checkpoint — 27 December 2026

- Previous pleco batch L009–L025: deployed and verified on commit `f249f87d58c68f25fe91aaf147d0c025c21dfea6`, workflow 52121046564. Build, regression/catalogue tests, Pages publication, live deployed-commit/inventory check and Chromium rendering all passed.
- Next research batch added to GitHub `main` on commit `7a90f30552af7a16df51e48fe812cc4ef385c797`: L026, L032, L039, L041, L043, L045 and L050. These enrich seven existing listings; they do not increase the canonical fish inventory.
- Common names remain the public-facing names; scientific names stay within the profile details. L043/L045 remain undescribed trade forms; L050 remains provisional; conflicting size/temperature evidence is explicitly recorded.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52121535377 successfully deployed commit `fc1816315f58690ea91f589c55fa598a159a095b`; regression/catalogue tests, type-check, production build, Pages publication, live bundle/inventory/deployed-commit checks and Chromium rendering passed.

- Verification completed: workflow 52121535377 succeeded. Regression/catalogue tests, TypeScript type-check, production build, Pages publication, live bundle/inventory/deployed-commit verification and Chromium rendering all passed for commit `fc1816315f58690ea91f589c55fa598a159a095b`.
- Status: Completed & verified. Live app: https://spanseg-gif.github.io/AA/ .


## Pleco locality-form research checkpoint — L052/L168 — 27 December 2026

- Added researched drafts to two existing entries on main: Atabapo Butterfly Pleco (L052) and Rio Negro Butterfly Pleco (L168). Inventory remains 752; no new listing or image assignments.
- Retained locality forms separately pending resolution: Seriously Fish (2026) treats L052 as *Dekeyseria picta*; Catfish Codex still distinguishes L052 and L168 as Orinoco and Rio Negro forms with different pattern/fear-colour traits. No merge/alias applied.
- Common names remain public titles; scientific names and taxonomy discussion remain inside profiles. Both drafts include ten distinct feeding fields and explicit unresolved items.
- Commit: `bd84b4fcc4f2d1d2be24f50f2b18d456a2747c74`. Historical checkpoint status superseded: **Completed & verified**. This profile commit is an ancestor of deployed commit `3b3615124aac40537b25a9b17ba5d837cda35e9a`; workflow #52126717024 passed build/tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch.


## Pleco research checkpoint — Rio Araguari L053–L057 — 27 December 2026

- Added researched drafts for five existing records: L053, L054, L055, L056 and L057. No new fish rows or images; canonical inventory remains 752 pending the next full audit.
- L053 retained separately from L040 because the suggested equivalence is uncertain; genus usage varies between *Harttia* and *Cteniloricaria*. L054/L055/L057 remain genus-level IDs.
- Corrected the L056 catalogue entry from the misleading “Rubber Pleco” / *Pseudancistrus* sp. to **Araguari Guyanancistrus** / *Guyanancistrus* sp. The often-repeated L056 = *Parancistrus aurantiacus* trade identification is false; L056 is the undescribed Rio Araguari Guyanancistrus.
- All five drafts include ten distinct feeding fields; unknown diet, chemistry, breeding and legal details remain explicitly unresolved where species-specific evidence is missing.
- Profile commit: `3b3615124aac40537b25a9b17ba5d837cda35e9a`; catalogue correction commit: `1ecd06503882b4f6dfb17317dfd0ab427fa2b1ce`. Status: Completed & verified. Deployment workflow #52126717024 passed build/tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch.


## Pleco research checkpoint — L059–L061 — 27 December 2026

- Added researched drafts for the three existing catalogue entries L059, L060 and L061; no new fish rows or image assignments were added. The previous 752-item inventory figure remains a prior audit count, not a new recount.
- L059 retained as **Orange-spotted Bristlenose** / *Ancistrus hoplogenys*. The profile flags that the L059 trade code may cover a species complex and does not assume all trade fish are authenticated Rio Capim *A. hoplogenys*.
- L060 public common name corrected to **Thread-finned Pleco**; scientific name normalised to *Hypostomus nematopterus*. The profile records the IUCN Endangered assessment (2021), Oyapock-only range and conflicting size reports (standard length versus an unclear hobby listing).
- L061 public name changed to **Pantanari Peckoltia**, explicitly a descriptive locality-based catalogue name rather than an established common name; scientific identification remains *Peckoltia* sp.
- All three drafts include the ten distinct feeding fields, preserve sources only in the References/source list at the bottom, and leave unsupported chemistry, social, breeding and legal details unresolved.
- Aquarist Atlas is now an approved **image-discovery lead** for AA, not blanket image permission. Each candidate image must be checked individually: use only a licence that permits AA's intended use or obtain explicit photographer/rights-holder permission; record photographer, original image URL, exact licence/version, licence URL and any modifications. Do not copy Atlas article prose, page design or compiled material. The L059 and L060 pages currently expose “See photos”/Google Images links rather than an identified, cleared photo in the page content; no image is marked usable from those pages without individual verification.
- Profile commit: `056c8c2a7516f8cc82a0ce69e7db81aea570d398`; catalogue common-name commit: `989fb7eced734a39c00940118abf52d42eb08034`. Status: Completed & verified. Deployment workflow #52128074920 passed build/tests, Pages publication, live inventory/deployed-commit checks and Chromium launch.


## Catfish research checkpoint — L062–L064 — 27 December 2026

- Corrected existing catalogue identities/names; no new fish rows or image assignments were added. The previous 752-item figure remains a prior audit count, not a new recount.
- L062 corrected from the incorrect *Ancistrus* sp. label to **Amapá Grande Whiptail** / *Loricaria* sp., Rio Amapá Grande. A modern atlas maps L062 to *Loricaria cataphracta*, but the specialist L-number record says that identification is only a possibility and remains unconfirmed; the AA profile retains the conservative genus-level identity. The catalogue subcategory is now Whiptails & twig catfish.
- L063 corrected from unsupported *Pseudacanthicus cf. serratus* to **Tocantins Cactus Pleco** / *Pseudacanthicus* sp.; use approximately 40 cm and a conservative 200 cm aquarium baseline because published recommendations vary.
- L064 corrected to **Giant Tocantins Cactus Pleco** / *Pseudacanthicus cf. major*. It remains distinct from L186 *P. major*; published size reports conflict (>60 cm versus >100 cm total length), and the conservative aquarium recommendation is around 300 cm. Community suitability is marked No for ordinary home/community tanks.
- L062–L064 drafts each include the ten distinct feeding fields, sources only at the bottom, and explicit unresolved fields for unknown chemistry, breeding, growth and South African legal status.
- Catalogue correction commit: `4f2ec3dcf0126e735e15c698c6075d8ccfb64b88`; profile commit: `2060b0fec172b1352c9de89e18c8bd5aa5831ba1`. Status: **Completed & verified.** Build, regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed in workflow [#52129066883](https://github.com/spanseg-gif/AA/actions/runs/52129066883), deployed commit `4c49e35bb2a6754eb476a150f455be03a8789cd7`.
- Image licensing rule refined: Aquarist Atlas is an image-discovery lead only. Its species pages may mix CC-licensed photographs with photographs shown by permission from a rights-holder; each photograph must be checked individually. Record the photographer, source page, exact licence/version and licence URL, attribution text, and any changes. Permission for use on Atlas does not transfer to AA. No Atlas image is cleared by default.

- L062 locality/identity conflict clarified in the profile: L-Welse records the code from Rio Amapá Grande, while Aquarist Atlas maps it to *Loricaria cataphracta* and notes a PlanetCatfish association with specimens exported from Suriname. The descriptive “Amapá Grande Whiptail” name is therefore tied to the L-Welse locality record, not assumed for every fish traded as L062.

## Pleco research checkpoint — L065 and L067 — 27 December 2026

- Enriched two existing records in src/data/fish-research-profiles.ts: Blizzard Cactus Pleco (L065) and Yellow-spotted Stream Pleco (L067). No catalogue rows, aliases or image assignments were added.
- L065 remains an undescribed Pseudacanthicus-like Rio Manacapuru form. Adult-size sources span approximately 20–30 cm total length; 150 cm is the conservative aquarium baseline. Juvenile spots may fade with age. It remains distinct from L097, L282 and L380 because identity equivalence is unresolved. Captive cave spawning with male brood guarding is documented, while exact incubation and standard fry schedules remain unknown.
- L067 is Pseudancistrus asurini, formally described in 2015 from the Rio Xingu/Rio Iriri region. Approximate adult size is 25 cm total length; specialist aquarium guidance gives 120 cm. It is primarily an aufwuchs grazer, and mature males can be territorial toward other large loricariids.
- L067 is not L017: L017 is Hopliancistrus wolverine. No L017 or LDA15 alias was added. L066 remains a searchable alias on the existing King Tiger Pleco record and is not a separate entry.
- Both profiles contain the ten distinct Feeding fields. Source names and links are kept only in each profile's bottom References list. Unverified lifespan, chemistry, fry and South African legal details remain open.
- No images were assigned or changed. Image-verification inventory remains unchanged.
- Historical checkpoint status superseded: **Completed & verified**. Workflow #52130453234 passed regression/catalogue tests, type-check, production build, Pages, live-site/bundle/commit checks and Chromium launch; deployed commit `39a79374bc6b3a54760fac4674872deef6098f38`.

## Pleco research deployment verification — L065 and L067 — 27 December 2026

- Status updated to **Completed & verified** after workflow #52130453234 passed regression/catalogue tests, TypeScript check, production build, Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch.
- Deployed commit: `39a79374bc6b3a54760fac4674872deef6098f38`.

## Pleco research batch — L068–L087 — 27 December 2026

- Applied research to ten existing candidates: L068 Cotton-spotted, L069 Orange-black, L070 Zombie, L071/L181/L249 Peppermint Bristlenose, L072 Yellow Prince Tiger, L075 Para, L076 Orange-seam, L077 Bruno, L078 Velhomonge and L087 Iron-faced Pleco.
- No catalogue rows or image assignments were added. Common names remain the display names; scientific names are held in profile details.
- Identity safeguards: L068 updated to *Baryancistrus* sp.; L069 remains undescribed with *Peckoltia* versus *Ancistomus* conflict; L071/L181/L249 are one profile; L078 is *Hypostomus velhomonge*; L077 remains separate from L137 due to unresolved locality/identity conflict. L076/L099 possible colour-form link is documented but the existing L099 row is not merged in this batch; L265 remains separate.
- All ten profiles have the ten required Feeding fields and bottom-only References. Unsupported facts remain explicitly unresolved. No image work was performed.
- Historical checkpoint status superseded: **Completed & verified**. Final deployment workflow #52132282782 passed regression/catalogue tests, type-check, production build, Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch; deployed commit `c29500951063090dcd084ec57136942a507baafe`. The later register-only deployment #52132825530 also passed and is the current register baseline.

### Verification — pleco batch L068–L087 — 27 December 2026

- Status: **Completed & verified**. Workflow #52132038077 passed regression/catalogue population tests, TypeScript check, production build, GitHub Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch.
- Deployed commit: `a23d65ff1a13532e3735c61b3ede6dc0e9a71b7a`.


### Final deployment verification — pleco batch L068–L087 — 27 December 2026

- Final status: **Completed & verified**. Workflow [#52132282782](https://github.com/spanseg-gif/AA/actions/runs/52132282782) completed successfully for commit `c29500951063090dcd084ec57136942a507baafe`.
- Regression/catalogue population tests, TypeScript check, production build, Pages artifact upload/publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed.
- This final successful run supersedes earlier pending/failed attempts. No catalogue rows or image assignments were added in this batch.

## Pleco research batch — L088–L111 — 27 December 2026

- Applied researched draft profiles to ten existing pleco records: L088, L089, L099, L100, L101, L103, L104, L105, L106 and L111. No new catalogue rows, alias merges or image assignments.
- Identity safeguards retained: L088/L089/L111 are distinct Ancistrus forms; L099 is not merged with L076 while the colour-form evidence is unresolved; L100 is not merged with similar L180; L104 and L105 remain separate provisional *Panaqolus* forms; L106 now uses *Iriancistrus guahiborum* following the 2026 multilocus revision; *Guyanancistrus* and *Hemiancistrus* are retained only as historical combinations.
- All ten profiles contain the ten separate Feeding fields. Research references are consolidated at the bottom of each profile only.
- **Status:** **Completed & verified.** GitHub Actions workflow [#52134459995](https://github.com/spanseg-gif/AA/actions/runs/52134459995) completed successfully for deployed `main` commit `a2736fb7d52be4d62ed191dde92df0dc4e138bff`. Regression/catalogue tests, type-check, production build, Pages publication, live-site/bundle/fish-inventory/deployed-commit checks and Chromium launch all passed. No catalogue rows, alias merges or image assignments were added.


## 2026-12-27 — Pleco research checkpoint L147–L179

- Ten existing records enriched: L147, L148, L149, L154, L156, L159, L166, L170, L175 and L179. No new catalogue rows, alias merges, image assignments or inventory-count changes.
- All ten profiles include ten distinct Feeding fields and bottom-only References. Common names/descriptive names are primary; scientific names and taxonomy conflicts remain within profile details.
- L147 remains `Ancistomus` sp. (formerly `Peckoltia` sp.); L148 locality conflict remains explicit; L149 and L156 remain distinct undescribed Ancistrus forms; L159 is `Ancistrus luzia`; L154 is `Pterygoplichthys multiradiatus` with invasive history elsewhere flagged; L166 is an obsolete L-code for `Hypostomus carinatus`; L170 remains `Peckoltia` sp.; L175 remains unresolved between `Oligancistrus` and `Spectracanthicus`; L179 remains large undescribed `Pseudacanthicus` sp.
- L158 is held out because it may be part of the L136/LDA5/LDA6 form complex; no duplicate profile/alias merge was made. L131 remains unresolved and excluded.
- Profile source commit: `bcd5ab4ce9192385e1684ada076a8e3d1ff4deb0`.
- Status: **Implemented not yet verified** until build, tests, Pages, live inventory/deployed commit and Chromium checks pass.


## Current fish inventory reconciliation — 27 December 2026

The historical 760-row checkpoint from 25 December is superseded by the current GitHub register. An exact parse of the complete fish inventory section on `main` returns **752 rows, 752 unique canonical IDs and 752 unique common-name titles**. No duplicate IDs or titles remain. The current water-type counts are 694 freshwater-assigned, 16 brackish-assigned, 7 marine-assigned and 54 water-type-pending; water-type assignments can overlap.

The arithmetic is fully accounted for: **760 historical rows − 9 duplicate allocation rows consolidated + 1 separately restored L233 listing = 752 current rows**. The nine removed rows are retained as searchable aliases on these canonical listings:

| Removed allocation ID | Retained canonical ID | Alias retained |
|---|---|---|
| `pleco-l492` | `pleco-l385` | L492 |
| `pleco-l029` | `pleco-l007` | L029 |
| `pleco-l416` | `pleco-l413` | L416 |
| `pleco-l241` | `pleco-l240` | L241 |
| `pleco-l247` | `pleco-l218` | L247 |
| `pleco-l295` | `pleco-l211` | L295 |
| `pleco-l223` | `pleco-l221` | L223 |
| `pleco-lda61` | `pleco-l140` | LDA61 |
| `pleco-lda62` | `pleco-l140` | LDA62 |

The former L224/L233 combined allocation was withdrawn because L233 is *Hypostomus fuscomaculatus* and L224 remains a separate provisional Hypostomus form. The distinct L233 listing (`pleco-l233`) was therefore restored; it is not a duplicate of L224.

The application parser, build-time guard, regression test and deployment bundle check all use the current 752-row register as their expected inventory. The prior 760 figure is retained only as a dated historical checkpoint, not as the current target.


## 27 December 2026 — Beginner Tank water-type differentiation

The Beginner Tank guide under My Aquarium now distinguishes Freshwater, Brackish and Marine environments and provides a dedicated brackish setup sequence. Brackish salinity is species-, population- and life-stage-specific; the app must not prescribe one generic SG value or salt dose. Use proper marine/reef salt mix, mix and measure replacement water separately, cycle fishlessly, top up evaporation with fresh conditioned water only, and match salinity/temperature during water changes. Retailer categories are discovery aids only: Wazeer's page explicitly marks Arrowhead Puffer and Dwarf Pea Puffer as freshwater despite their appearance in its brackish category. Current OATA species guidance and Aquarium Co-Op's practical setup guide are used alongside the dated 2010 Tropical Aquariums SA forum article, which is contextual background rather than definitive current advice.


## 27 December 2026 — Brackish / estuarine fish intake (Batch 16)

- Added ten new canonical fish listings to the GitHub fish register and ten research-incomplete profiles: African scat (*Scatophagus tetracanthus*), Duncker's river garfish (*Zenarchopterus dunckeri*), Zebra blenny (*Omobranchus zebra*), Javanese ricefish (*Oryzias javanicus*), Gulf killifish (*Fundulus grandis*), Feathered river garfish (*Zenarchopterus dispar*), Jarbua terapon (*Terapon jarbua*), New Guinea tiger perch (*Datnioides campbelli*), Paradise threadfin (*Polynemus paradiseus*) and Indian ricefish (*Oryzias dancena*).
- Classification follows natural habitat and documented life stages. Naturally cross-salinity species retain their freshwater and/or marine assignments; they are not described as brackish-exclusive. Freshwater-only species that merely tolerate salt are excluded.
- Each draft includes the ten feeding subfields. Daily adult/juvenile schedules are labelled practical starting points where no species-specific schedule was found; fry schedules and other unknowns remain explicitly unverified.
- South African legal status, local trade availability, full chemistry, lifespan and some breeding details remain open research items. These drafts are not stocking approval.
- **Status:** Completed & verified. Workflow [#52156696934](https://github.com/spanseg-gif/AA/actions/runs/52156696934) passed build, regression tests, type-check, Pages publication, live bundle/inventory/deployed-commit checks and Chromium. Deployed application commit: `bfe6c3c7105a9c2b66ae219fb17b9adcf152849b`.
- **Current inventory:** 767 unique fish listings (709 freshwater-assigned, 30 brackish-assigned, 15 marine-assigned, 54 water-type-pending; assignments overlap).


## Brackish batch 02 water-type cross-list correction — 27 December 2026

- Bumblebee goby (*Brachygobius doriae*) is cross-listed Freshwater and Brackish because reliable habitat references record both freshwater and brackish coastal populations.
- Violet goby (*Gobioides broussonnetii*) is cross-listed Freshwater, Brackish and Marine because FishBase and specialist aquarium references document freshwater, estuarine/brackish and marine/offshore occurrence. Aquarium husbandry guidance still recommends a brackish system; natural occurrence does not mean freshwater is the preferred captive setup.
- Canonical fish inventory at the Batch 06 checkpoint was 767 unique rows (709 freshwater-assigned, 30 brackish-assigned, 15 marine-assigned and 54 pending; assignments overlap).
- Updated the register and regression expectation; no rows were added, removed or duplicated.

## 27 December 2026 — Brackish / estuarine fish batch 07

- Added three unique canonical fish listings: Four-eyed Sleeper (*Bostrychus sinensis*), Duckbill Sleeper (*Butis butis*) and Dusky Sleeper (*Eleotris fusca*).
- Natural water-type assignments: Four-eyed Sleeper — Freshwater, Brackish and Marine (amphidromous inshore species); Duckbill Sleeper — Freshwater and Brackish (coastal/estuarine, also enters tidal freshwater); Dusky Sleeper — Freshwater, Brackish and Marine (adult freshwater/estuary habitat, juvenile brackish mangrove habitat and marine larval dispersal phase).
- All three have individual research-incomplete profiles and ten separate Feeding fields. Four-eyed and Dusky Sleepers are marked No for routine community stocking; Duckbill Sleeper is Conditional for a specialist solitary setup only.
- Inventory: 770 unique canonical fish rows; 712 freshwater-assigned, 33 brackish-assigned, 17 marine-assigned and 54 water-type-pending (assignments overlap). Reserved fish photo slots: 770; cleared image assignments remain 27.
- Source module: `src/data/brackish-fish-research-batch-07.ts`. Build, regression tests, deployment and live verification are pending.

## Pleco locality-form audit — 28 December 2026

- **Scope:** GitHub-only audit of pleco catalogue identities, L/LDA alias handling, existing profile coverage and duplicate-allocation decisions. The water-type reconciliation in the separate workstream was not changed.
- **Correction:** The previous canonical register and alias map incorrectly grouped L028 and L073 with L004/L005. The existing L004 profile and the 2026 Seriously Fish account identify L004/L005 as the Rio Tocantins population, L028 as the Rio Guamá population near Ourém, and L073 as the Rio do Pará population near Portel.
- **Catalogue decision:** Keep three locality records within one undescribed *Hypancistrus* species complex: Angelicus Pleco (L004/L005), Guamá Angelicus Pleco (L028), and Portel Angelicus Pleco (L073). Only L004/L005 are merged as aliases. L028 and L073 remain separate searchable catalogue IDs; they are not asserted to be separate formally described species.
- **Profiles applied:** Added researched draft profiles for L028 and L073, including locality-specific identification, adult-size measurement distinctions, water and habitat guidance, territoriality, feeding, cave spawning, compatibility cautions, South African legal uncertainty, ten distinct feeding fields, and bottom-only References.
- **Other alias audit:** Confirmed the existing canonical alias map contains the prior merged allocations including L011/L035/L108/L116; L016/L030/L315; L020/L354; L024/LDA118; L012/L013; L071/L181/L249; L104/L162/LDA22; L120/L182; L141/L215; L151/L216; L140/LDA61/LDA62; L206/LDA26; L211/L295; L218/L247; L221/L223; L233/LDA09; L290/L291; L385/L492; L127/L207; L136/LDA05/LDA06; L240/L241; L413/L416; L265/LDA84; L002/L074; L066/L236/L287/L333/L399/L400; L001/L022; L003; L007/L029; L018/L085/L177/LDA060; L031/L176/L300/LDA04/LDA48; L051/L281; L075/L124/L301/LDA02; L092/L194; L093/L195; L094/L123; L107/L184; L340/LDA19; L142/LDA033; L213/L370; L289/L485; L037/L161; L187b/L444; and L455/L456/L457.
- **Separation safeguards:** L052/L168, L016/L031, L017/L067, L024/L025, L040/L053, L077/L137, L076/L099, L100/L180, L183/L163, L224/L233, L158 versus the L136/LDA05/LDA06 complex, and L172 versus L142 remain unmerged where identity/locality evidence is conflicting or insufficient.
- **Inventory delta:** Added two canonical fish rows; the application and regression inventory guard now expect 782 records. The older aggregate totals elsewhere in the clearance register are historical and remain for the parallel full water-type reconciliation to reconcile. No water-type assignment or photo clearance was changed.
- **Register audit:** The fish register now contains 782 rows, 782 unique IDs and 782 unique common-name titles. The 530-record Plecos & suckermouth catfish group has 107 linked research profiles; the 17-record Whiptails & twig catfish group has one. The remaining 423 pleco-category records are catalogue entries awaiting species-profile research, not missing catalogue rows.
- **Alias collision check:** No L/LDA code in the canonical alias override map is assigned to more than one canonical ID. The 16 confirmed duplicate-allocation groups remain one listing each with their supported codes searchable.
- **Image status:** Added L028 and L073 to the image-verification backlog as pending. No photograph was marked cleared.
- **Verification — Completed & verified:** The first run exposed two stale regression expectations (unique-title count and freshwater count); both were corrected to 782 total and 721 freshwater. Final workflow #52179358531 (run 1767) passed regression tests, type-check, production build, Pages publication, live bundle/inventory/deployed-commit verification and Chromium rendering. Deployed main commit: `8ccbd9583116034abad198e11a3db42532791227`.
- **GitHub integration:** Merged through pull request #51. Live application: https://spanseg-gif.github.io/AA/.
- **Branch:** `pleco-audit-locality-forms-2026-12-28-v2` (merged).


## 28 December 2026 — Pleco research batch L211–L290

- **Scope:** Ten existing canonical pleco records researched and connected to the shared profile map: L211, L213, L218, L221, L224, L233, L240, L265, L289 and L290. No catalogue rows, water-type assignments or image clearances were changed.
- **Identity and alias handling:** L211/L295 remain one trade allocation while the Rio Jaci-Paraná versus Rio Aripuanã locality discrepancy is retained as unresolved provenance. L213/L370, L218/L247, L221/L223, L240/L241, L265/LDA84, L289/L485 and L290/L291 remain single canonical records. L224 and L233 remain separate.
- **New taxonomic update:** L218/L247 is now identified in profile details as *Peckoltia kahxi*, formally described in 2026 from the Rio Trombetas basin. The common-name catalogue heading remains primary.
- **L224/L233 safeguard:** L233 is *Hypostomus fuscomaculatus* (2022); it is not the juvenile form of L224. L224 remains an unresolved *Hypostomus* sp. trade form with conflicting locality records.
- **L290/L291 update:** Current accepted placement is *Aphanotorulus horridus* (Kner, 1854), formerly treated as *Squaliforma horrida* and *Hypostomus horridus*. Adult-size sources conflict (approximately 35 cm versus a 65 cm report); the profile explicitly preserves the uncertainty and recommends specialist-scale housing.
- **Profile quality:** All ten new profiles contain the ten distinct Feeding fields, bottom-only References, compatibility verdicts/reasons, explicit unresolved items and unverified South African legal status. No male/female size difference was invented. No images were marked cleared.
- **Status:** **Completed & verified.** Pull request [#52](https://github.com/spanseg-gif/AA/pull/52) merged. Regression tests (47/47), type-check, production build, Pages publication, live homepage/bundle/fish inventory/deployed-commit verification (782 rows, 54 water-type-pending labels) and Chromium rendering all passed in deployment workflow [#52180550759](https://github.com/spanseg-gif/AA/actions/runs/52180550759) (run 1775). Deployed main commit: `563a872327cb10fbc1ae098ebf80708f66a9e0c7`.
- **Research references:** ScotCat, Welsfans, L-Welse, Ancistrus.at, Aquarium Glaser, Seriously Fish, Fauna Tropica, FishBase, Eschmeyer's Catalog of Fishes, Neotropical Ichthyology and Welse.net. Exact source URLs are consolidated in the individual profile References fields.


## 28 December 2026 — Pleco research batch L292–L314

- **Scope:** Added researched profile records for ten existing canonical listings: L292, L293, L302, L306, L308, L309, L310, L311, L312 and L314. No new fish rows or water-type assignments were added.
- **Distinct records retained:** L292 and L293 share an Aripuanã locality but no verified synonymy; they remain separate. L308 is a large *Hypostomus* allocation and remains separate from the current L289 Ancistrus. The L-Welse record documents that L289 was historically misapplied to the L308 fish before the corrected L308 number was assigned.
- **Verified aliases merged:** L306/LDA64 (also written LDA064), L312/LDA71, and L314/LDA56. The alias override map now exposes these codes through their canonical entries.
- **Unresolved identities deliberately not merged:** L310 has conflicting Bahia/Cuiabá provenance and disagreement over *Cochliodon* sp. versus *Hypostomus cochliodon*; LDA51 was not merged. L311 remains an undescribed Bahia *Hypostomus*; a possible relationship with *H. roseopunctatus* is unproven and geographically problematic. L314 is not merged with L264 merely because both have been called Sultan Pleco.
- **Research notes:** L302 is treated as *Lasiancistrus schomburgkii*; L306 as *Panaqolus claustellifer* (2016); L312 as *Lasiancistrus caucanus* (LDA71). L309 remains an undescribed Tapajós *Ancistrus*, distinct from the earlier L213/L370 listing.
- **Profile quality:** Each profile has the ten distinct feeding fields, bottom-only References, community suitability with a reason, explicit unresolved questions and unverified South African legal status. Sex-specific size differences were not invented. No image was marked cleared.
- **Status:** **Completed & verified.** Pull request [#57](https://github.com/spanseg-gif/AA/pull/57) merged. Regression/catalogue tests (49/49), type-check, production build, GitHub Pages publication, live application/bundle/fish inventory/deployed-commit checks and Chromium rendering all passed in workflow [#52182290399](https://github.com/spanseg-gif/AA/actions/runs/52182290399) (run 1799). Deployed main commit: `4db1c9640a4d9f6acaf9bd613f6538d82921367b`.
- **Research sources:** Welsfans, Ancistrus.at, Aquarium Glaser, L-Welse, ScotCat, FishBase, the Lasiancistrus taxonomic revision, Catfish Codex, Panaqolus.at and Fauna Tropica. Exact URLs are consolidated in the ten profile References fields.


## 28 December 2026 — Pleco research batch L325–L374

- **Scope:** Ten existing canonical freshwater pleco records enriched and connected to the application: L325, L327, L328, L329, L330, L331, L332, L357, L373 and L374. No catalogue rows, water-type assignments or image clearances were changed.
- **Identity safeguards:** L325 (Jari I) and L327 (Jari II) remain distinct despite sharing the Rio Jari drainage. L329 is linked to LDA27/LDA28 as supported aliases. L330 is the formally described subspecies *Panaque nigrolineatus laurafabianae*. L331 retains conflicting Rio Magdalena/Rio Meta provenance. L373 retains unresolved Oligancistrus versus Spectracanthicus placement and remains distinct from L374. The visually similar “Alto Nhamunda” form is not merged into L374 without proof.
- **Profile quality:** All ten profiles contain the ten distinct Feeding fields, bottom-only References, community verdicts/reasons, explicit unresolved items and unverified South African legal status. No unsupported sex-specific size differences were added. No images were marked cleared.
- **Status:** **Completed & verified.** Pull request [#58](https://github.com/spanseg-gif/AA/pull/58) merged. Regression/catalogue tests, type-check, production build, GitHub Pages publication, live homepage/bundle/fish inventory/deployed-commit verification (802 fish rows; 54 water-type-pending labels) and Chromium rendering all passed in deployment workflow [#52183376567](https://github.com/spanseg-gif/AA/actions/runs/52183376567) (run 1805). Deployed main commit: `1a06f1a0f2b5f748ec1351eb24aa416830bf804f`.
- **Research references:** Ancistrus.at, Welsfans, Catfish Codex, L-Welse, ScotCat, Aquarium Glaser, Welse.net, AquaInfo and the 2020 formal description of *Panaque nigrolineatus laurafabianae*. Exact URLs are consolidated in the ten profile References fields.


## 28 December 2026 — Pleco research batch L375–L384

- **Scope:** Added researched profiles to ten existing canonical freshwater pleco records: L375, L376, L377, L378, L379, L380, L381, L382, L383 and L384. No fish catalogue rows, category assignments or water-type assignments were added or changed.
- **Identity safeguards:** L375 remains *Pseudacanthicus* sp.; pattern similarity to *P. spinosus* is not treated as proof. L376 remains an unresolved Hypostominae sp. L377/LDA18 and L378/LDA44 (also LDA044) are connected as supported aliases. L379 and L381 remain separate. L381 retains both Cochliodon and Hypostomus generic labels in searchable identity notes. L380 remains distinct from L375 despite similar Pseudacanthicus patterning. L383 remains *Pseudancistrus* sp. based on specialist records, while the conflicting secondary genus label is retained as an unresolved note. L384 is updated from the trade allocation Baryancistrus sp. L384 to the formally described *Baryancistrus quilombola* (2025).
- **Research findings:** L375 is a very large, mainly carnivorous Anapu cactus pleco; L376 remains poorly known, with conflicting size/footprint data; L377 is a small omnivorous Prince Tiger Pleco; L378 is a vegetarian/plant-focused Gurupi Ancistrus; L379 is a large omnivorous Gurupi Hypostomus; L380 is a large carnivorous Gurupi cactus pleco; L381 is a large wood-eating Gurupi loricariid; L382 is an omnivorous Gurupi Peckoltia with captive breeding reported; L383 is a large, mainly vegetarian Trombetas Pseudancistrus; and L384 is *Baryancistrus quilombola*, described in 2025 from the Rio Trombetas basin.
- **Profile quality:** All ten profiles contain the ten distinct Feeding fields, bottom-only References, community verdicts/reasons, explicit unresolved items and unverified South African legal status. Conflicting size measurements and genus placements are preserved rather than silently resolved. No unsupported sex-specific size differences were added. No images were marked cleared.
- **Status:** **Completed & verified.** Pull request [#59](https://github.com/spanseg-gif/AA/pull/59) merged. Regression/catalogue tests, type-check, production build, GitHub Pages publication, live homepage/bundle/fish inventory/deployed-commit verification (812 canonical fish rows; 54 water-type-pending labels) and Chromium rendering all passed in deployment workflow [#52184627256](https://github.com/spanseg-gif/AA/actions/runs/52184627256) (run 1826). Deployed main commit: `c68b748766cabfc93f317e0dadd18aefdc990a8c`.
- **Research references:** Welsfans, L-Welse, ScotCat, Ancistrus.at, Catfish Study Group, Indofish Exporter, Neotropical Ichthyology, FishBase and Aquarist Atlas. Exact source URLs are consolidated in the ten profile References fields.


## 28 December 2026 — Pleco research batch L385–L394 and L392/L513 reconciliation

- **Scope:** Added researched profiles for ten canonical pleco identities L385–L394. The existing L513 entry was confirmed to be the same Gold Star Bristlenose identity as L392 and was merged into `pleco-l392`; no separate L513 listing remains.
- **Identity safeguards:** L385/L492 remain one provisional *Pseudolithoxus cf. kinja* identity, with Rio Trombetas and Rio Branquinho locality provenance retained. L386 remains an undescribed *Lasiancistrus* sp. L387 retains Ancistomus as the specialist placement and Peckoltia as the historical label. L388 and L389 remain separate; a possible L389/*Hypostomus renestoi* relationship is not confirmed. L390 is the formally described *Hypostomus peckoltoides*, with standard-length and total-length reports kept distinct. L391 retains Oligancistrus/Spectracanthicus alternatives. L392/L513 are one Gold Star Bristlenose identity; Madre de Dios and Las Piedras locality evidence is preserved. L393 remains separate, with the original adult-male allocation uncertainty noted. L394 retains Cochliodon/Hypostomus alternatives.
- **Research and profile quality:** All ten profiles contain the ten separate Feeding fields, bottom-only References, common-name-first headings, community verdicts/reasons, explicit unresolved evidence and unverified South African legal status. No unsupported sex-specific size differences were added. No images were marked cleared.
- **Canonical inventory reconciliation:** 812 → **811** unique fish listings after the supported L392/L513 duplicate merge. Freshwater assignments 736 → **735**; brackish 73, marine 44 and water-type-pending 54 remain unchanged. Photo slots 812 → **811**; cleared fish image assignments remain 27.
- **Verification and repair:** Pull request [#60](https://github.com/spanseg-gif/AA/pull/60) merged. Regression tests and type-check/build passed. The first post-merge deployment smoke test (run 1828) correctly exposed an outdated hard-coded 812-row expectation in the deployment workflow; the application and catalogue inventory were already at 811. Updated the smoke-test count and added L513 to the searchable alias check in commit `cc778276e43c182fed40caf9f7676e4b25823728`. Deployment workflow [#52185969184](https://github.com/spanseg-gif/AA/actions/runs/52185969184) (run 1829) then passed build, regression/catalogue tests, type-check, Pages publication, live 811-row inventory/deployed-commit verification and Chromium rendering.
- **Status:** **Completed & verified.** Live app: https://spanseg-gif.github.io/AA/.
- **Research references:** Welsfans, L-Welse, ScotCat, Ancistrus.at, Catfish Codex, FishBase and the formal 2010 *Hypostomus peckoltoides* description. Exact URLs are consolidated in the ten profile References fields.


## 28 December 2026 — Pleco research batch L395–L406

- **Scope:** Added research drafts to ten existing canonical pleco records: Madeira Panaqolus (L395), Tambopata Ancistrus (L396), Tangerine Tiger Panaqolus (L397), Tanke Tiger Pleco (L398), Yellow Zebra Pleco, Zuata Bulldog Pleco (L402), Anapu Panaqolus (L403), Margarita Pleco (L404), Madeira Peckoltia (L405) and Lyretail Cactus Pleco (L406). L399 and L400 are not separate entries in the current canonical register and were not created.
- **Naming:** Common names are the primary headings and catalogue labels; scientific names remain within identification details and are used for identity verification.
- **Identity safeguards:** L397 remains distinct from L387 and L374; L398 is *Panaqolus tankei*; L401 remains distinct from L333; L402's *cf. joropo* label is not treated as confirmed; L403 remains distinct from L374; L404 is not merged with L136; L405 remains distinct from L498; L406 remains distinct from L407. L395's *Panaqolus nix* identity is retained with locality provenance noted.
- **Profile quality:** All ten profiles include the ten separate Feeding fields, bottom-only References, community verdicts/reasons, unresolved evidence, and unverified South African legal status. Conflicting size and temperature reports are documented. No unsupported male/female size differences were added.
- **Scope controls:** No catalogue rows, water-type assignments, image clearances or inventory counts changed. L401's common catalogue name was clarified to Yellow Zebra Pleco and its previous L401 label retained as a searchable alias. L406's common catalogue name was clarified to Lyretail Cactus Pleco, with Hystrix Cactus Pleco and L406 retained as searchable aliases. No images were marked cleared. L406 is marked No for routine community stocking because adult-size sources range from >40 cm to approximately 80–100 cm total length and indicate specialist-scale housing needs.
- **Status:** **Completed & verified.** GitHub Actions workflow [#1856](https://github.com/spanseg-gif/AA/actions/runs/52234291764) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live canonical inventory/deployed-commit verification and Chromium rendering. The live check confirmed 821 canonical fish, 738 freshwater, 83 brackish, 51 marine and 54 water-type-pending records. Deployed main commit: `44625566dd6212598b1e23dcaebfca96c984d976`. No catalogue rows, water-type assignments, image clearances or inventory counts changed.
- **Research references:** FishBase, ScotCat, Welsfans, L-Welse, Catfish Codex, Seriously Fish, Panaqolus.at, Ancistrus.at and formal species descriptions. Exact URLs are consolidated in each profile's References section.


## 2026-12-28 — Pleco research batch checkpoint (next ten)

- **Branch:** `pleco-research-batch-next-10-2026-12-28`
- **Scope applied:** Ten existing canonical pleco profiles added: L481, LDA91, L524, L127/L207, L136 group, L278, LDA49, L510, L509 and L522. Common names remain primary; no new catalogue rows or image clearances.
- **Identity safeguards:** L509 and L510 retain conflicting source allocations; L127/L207 remains one canonical species; L136 pattern/locality labels are not expanded into unsupported separate species; L522's import label is not treated as a confirmed native locality.
- **Current GitHub-only inventory after the LDA68/L448 alias consolidation:** 820 fish rows; 520 canonical pleco listings; 203 canonical researched pleco drafts; 317 outstanding. Freshwater listings decreased from 738 to 737 because one duplicate freshwater allocation row was merged. Brackish, marine and water-type-pending counts are unchanged. Fourteen placeholder-only canonical pleco entries and one non-canonical legacy profile ID are excluded from the researched count.
- **Research standards:** Ten separate Feeding fields, references only at the bottom of each profile, explicit unknowns, compatibility verdict/reason, and South African legal status unverified. No sex-specific size difference inferred.
- **Verification state:** **Completed & verified.** Pull-request workflow #1000 passed regression tests, TypeScript check and production build. Deployment workflow #1872 passed regression/catalogue tests, TypeScript check, production build, Pages publication, live inventory/deployed-commit verification and Chromium rendering. Deployed main commit: `2a241950ab4f0f2c1f151cbac3cb055358c01caa`.


## 28 December 2026 — Pleco allocation alias reconciliation

- LDA68 is an allocation alias of the existing L448 *Panaqolus* sp. aff. *maccus* identity. The separate LDA68 research-candidate row was removed; LDA68 is searchable under L448.
- L187a and Villavicencio I are searchable aliases for the formally described *Chaetostoma joropo* L445.
- L225 (*Dolichancistrus setosus*) and L442 (*Dolichancistrus fuesslii*) remain distinct.
- L443 (*Chaetostoma* sp. aff. *dorsale*) remains distinct from L187 *C. dorsale* because of the different river systems and unresolved diagnostic evidence.
- L439 and L491 remain separate pending resolution of the possible identity overlap.
- **Canonical inventory is now 520 pleco listings, 213 researched drafts and 307 outstanding.** The 528-row clearance queue is a research-tracking list, not the canonical denominator. LDA68 was merged into L448, reducing the canonical fish inventory from 821 to 820 and freshwater from 738 to 737. L456 and L457 are search aliases of the already consolidated L455 register row; removing their separate candidate rows does not change the canonical inventory total. No images were assigned or cleared by these alias corrections. The reconciliation passed full deployment and live verification in [workflow #1878](https://github.com/spanseg-gif/AA/actions/runs/52241625187), deployed commit `5585b2a3ed6222a057e9f44f9189d2adb741fbe0`.


## 28 December 2026 — Pleco batch L449–L460 and Sacramento identity merge

- Added ten researched profiles: L449, L450, L451, L452, L453, L454, L455, L458, L459 and L460.
- Consolidated L455/L456/L457 as one *Chaetostoma sacramento* record. L456 and L457 remain searchable aliases of L455; their separate catalogue candidates were removed.
- Kept L458 Peru I and L459 Peru II distinct despite their shared Rio Itaya origin.
- Kept L454 separate from the other *Hypancistrus debilittera* locality forms to avoid crossbreeding between populations.
- **Current canonical inventory after the batch:** 820 fish rows, 737 freshwater, 520 pleco listings, 213 researched drafts and 307 outstanding. L455/L456/L457 were already one row in the canonical register; removing the two duplicate candidate rows changes search/candidate data only, not the canonical inventory total. Brackish, marine and water-type-pending counts are unchanged.
- No images were assigned or cleared; image verification remains a separate status.


**Verification checkpoint — batch L449–L460:** workflow [#1881](https://github.com/spanseg-gif/AA/actions/runs/52243135707) passed regression tests, type-check, production build, GitHub Pages deployment, live inventory/alias/deployed-commit checks and Chromium rendering. Deployed commit: `2da950feef8d6eaabd00ff92b5d663b2cd369078`. Current pleco progress: **213 researched / 307 outstanding** out of 520 canonical pleco listings.



## 2026-12-28 — Pleco research batch checkpoint (next ten)

- Added research drafts to ten existing profile IDs: L004/L005, L488, L473, LDA17, L219/L323/L324, L084, LDA85, LDA83, L225 and L142/LDA33.
- Corrected L004 aliases: L005 remains its alias, while L028 and L073 remain separate locality populations. Added L323/L324 as aliases of *Baryancistrus hadrostomus* L219, based on the 2019 species description.
- No new catalogue rows or images were added; no water-type assignments changed.
- All ten profiles include the shared ten-field Feeding section and bottom-only References. Unknown species-specific information and South African legal status remain unresolved.
- **Expected pleco inventory:** 520 canonical listings; 223 researched drafts; 297 outstanding after this batch. Reconcile against latest main before merge.
- **Verification state:** Implemented not yet verified. CI, build, deployment, live inventory and Chromium checks pending.


## 2026-12-28 — Pleco research audit checkpoint (ten existing identities)

- Reviewed and updated ten existing canonical profile IDs: `pleco-l012`, `pleco-l021`, `pleco-l027`, `pleco-l031`, `pleco-l033`, `pleco-l034`, `pleco-l036`, `pleco-l037`, `pleco-l038` and `pleco-l039`. The prior-main audit found no detailed profile for the first nine; `pleco-l039` already had a researched draft and was revised, not counted as a new profile.
- No new canonical fish rows, water-type assignments or image clearances were added.
- Identity corrections: L037/L161 are grouped under *Hypostomus faveolus*; L037a is not an alias. L012/L013 remain one *Ancistomus feldbergae* population; L163 is separate. L034/L255 remain separate.
- Alias conflicts retained: sources disagree whether L300/LDA48 belong with *Parancistrus nudiventris* L031 or represent a separate trade form. No definitive merge is asserted.
- Common names are the primary labels. Scientific names and provisional placements remain inside the profiles. References are consolidated at the bottom of each profile only.
- Each profile has ten distinct feeding fields, a community verdict/reason, explicit unresolved evidence and unverified South African legal status. No unsupported sex-specific adult-size differences were added.
- Conservation caution: L031 has a Brazilian recovery-plan Vulnerable assessment; L034 has a FishBase/IUCN Near Threatened assessment dated 2018. Current global and South African legal status still require checking.
- Pleco inventory before this batch: 520 canonical listings, 223 distinct researched profiles, 297 outstanding. After this batch: **232 researched profiles and 288 outstanding** (net +9). L039 was already counted before this batch. Placeholder-only records are not counted as researched.
- **Status:** Code and deployment verified by workflow #1879 (`52257907035`): regression/catalogue tests, type-check/build, GitHub Pages publication, live bundle/inventory/deployed-commit checks and Chromium launch passed. Research completeness and image clearance remain separate.

## 28 December 2026 — Brackish fish research batch 13

- Added ten new canonical fish records and connected individual research-incomplete profiles: Greenback Mullet, Mangrove Red Snapper, Long-whiskered Catfish, Largescale Four-eyes, Blackchin Tilapia, White Steenbras, Blacktail, Knysna Seahorse, Striped Eel Catfish and Grey Eel-catfish.
- Common names remain catalogue labels; scientific names remain inside profiles for identity checks. No existing record was reused or merged.
- All ten profiles include twelve research sections, ten distinct Feeding fields, bottom-only References, explicit unknowns and separate community suitability verdicts. Natural salinity and life-stage records are not captive salinity prescriptions.
- White Steenbras is Endangered; Knysna Seahorse is Endangered and CITES Appendix II; both are excluded from collection and routine stocking advice. Striped Eel Catfish and Grey Eel-catfish have venomous fin spines. Large predators and schooling mullets are not ordinary home-community choices.
- No exact-identity images with verified AA reuse permission were cleared. South African legal/import/collection status remains unverified where not specifically documented.
- **Inventory:** 820 → 830 canonical fish rows; 743 freshwater, 93 brackish, 58 marine and 54 water-type-pending assignments (overlapping).
- **Status:** Batch 13 deployment and live verification **Completed & verified** in [workflow #1919](https://github.com/spanseg-gif/AA/actions/runs/52261545654), deployed commit `81681a5ada3f3da2bdb3652e4cdc9b45024950ff`. Later image-allocation changes are tracked separately. Research completeness, image clearance and South African legal review remain incomplete.


## 28 December 2026 — fish image allocation and catalogue reconciliation

- Canonical fish inventory is 830 rows with 830 unique IDs and common names. Current water-type assignments: 743 freshwater, 93 brackish, 58 marine and 54 pending (overlapping assignments).
- Every canonical fish receives a reserved photo slot, but a slot is not an allocated photograph. Image assignment is tracked separately.
- The image candidate registry has 165 records; 34 IDs match the current fish inventory (27 marked `cleared`, 7 `needs_review`). Only 25 satisfy the stricter automatic assignment gate: exact scientific-name match, source URL, creator, licence, cleared status and user-confirmed visual identity. Two other `cleared` records are intentionally withheld pending exact identity confirmation.
- The canonical catalogue code now applies those 25 exact-confirmed images by stable fish ID; unverified candidates are not substituted for species images. This is a source assignment audit, not proof that every URL loads or renders on the live site.
- Fish without an approved image retain the honest **Photo coming soon** state. The fish image backlog remains substantial; the previous 550-item queue is a stale snapshot and must be regenerated against the 830-row canonical register before it is used for progress totals.
- The latest pre-repair deployment run failed on stale 820-row and water-type assertions; the common-name runtime validation has been corrected to 830. Re-run regression tests, build, Pages publication and live image rendering checks before calling the update verified.
- **Status:** Implemented not yet verified. Image identity/licence clearance and live image rendering remain separate checks.


## 28 December 2026 — image-source re-audit and provisional allocation policy

- User-approved approach: do not reject a usable candidate solely because it is a lookalike. Allocate a close visual candidate when comparison is plausible, retain its original source/creator/licence, and mark it **lookalike pending comparison and authorisation**. Do not label it an exact species photograph or clear it until confirmed.
- Re-audited the GitHub fish preview records, catalogue research records and research-image candidate registry against the 830-row canonical fish register. **88 unique canonical fish IDs** currently have a sourced image record: **25 cleared**, **31 exact-taxon provisional visual-review candidates**, **2 lookalikes awaiting comparison and authorisation**, **1 permission-required**; **745** have no sourced candidate in these audited sources.
- Eleven exact-taxon records (seven iNaturalist and four Wikimedia Commons) are now eligible for provisional display when attribution and licence metadata are complete. Five previously unlabelled Wikimedia Commons fish preview images and three cory image sources were explicitly classified `needs_review`. The Zebra danio Commons file is held as `permission_required` because its recorded reuse statement is not a standard open licence.
- Catalogue code now supports explicit lookalike assignments only when the candidate record identifies `imageMatchType: lookalike`, the exact canonical `imageTargetId`, and complete source/credit/licence metadata. The UI labels these as lookalikes awaiting comparison and authorisation. No lookalike image is automatically treated as an exact match.
- Status: **Implemented not yet verified**. The new image-assignment logic, UI labels and regression checks require a successful build/deploy and live image-render audit. Continue source discovery in batches of 10, starting with the largest unfilled fish groups, and use common names as the display headings.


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


## 2026-12-28 — Current canonical Pleco and profile-map reconciliation

- **Canonical fish inventory:** 830 unique rows and IDs.
- **Plecos & suckermouth catfish:** 527 canonical listings. L062 is excluded from this count and retained as **Amapá Grande Whiptail** / *Loricaria* sp. in **Whiptails & twig catfish**. Its possible identification as *Loricaria cataphracta* remains unresolved; keep the conservative genus-level identity.
- **Whiptails & twig catfish:** 18 canonical listings after L062 is restored to its correct group. L062 retains stable ID `pleco-l062` so the existing candidate and research-profile links are not broken.
- **App-connected Pleco profile entries:** 143 of 527 canonical Pleco IDs have explicit entries in `src/data/fish-research-profiles.ts`; **384 remain without a connected profile key**. This is a profile-presence count, not a claim that all 142 profiles are complete. Unresolved research, image clearance and South African legal checks remain separate.
- **Counting method:** exact intersection of canonical IDs in the active `Complete fish inventory` Pleco group with explicit profile-object keys and literal `FISH_RESEARCH_PROFILES[id]` assignments. Default pending-profile fallbacks are not counted.
- This source-based current count supersedes historical Pleco inventory/profile snapshots elsewhere in this register. In particular, do not use the earlier 528 Pleco listing total or the older 232/288 profile split as current app-connected counts.
- The L062 correction and the 527/142/385 counts are implemented in GitHub source; regression, build, deployment and live verification are pending.


## 28 December 2026 — Pleco research batch and canonical alias reconciliation

- **Current canonical fish inventory:** 828 unique fish rows and IDs. Water-type allocations: 741 freshwater, 93 brackish, 58 marine and 54 pending confirmation (assignments overlap).
- **Pleco catalogue:** 525 canonical listings after removing two duplicate rows; 246 have connected research profiles and 279 still need profiles. These are profile-presence counts, not a measure of full research completion or image clearance.
- **Alias consolidations:** LDA003 is now searchable under Brilliant Bristlenose L107/L184; L187a remains a searchable alias under Joropo Rubbernose Pleco L445 in line with the earlier AA identity decision. Both duplicate rows were removed from the canonical inventory.
- **Ten profiles applied directly in** `src/data/fish-research-profiles.ts`: Big-spot Peckoltia (L163), Black Cactus Pleco (L320), Brilliant Bristlenose (L107), Black-eyed Yellow Bristlenose (L144), Black-spotted Hypostomus (LDA12), Bolivian Frog-headed Bristlenose (L514), Bloodfin Bulldog Pleco (L276), Blue Panaque (L239), Blue Phantom Pleco (L128), and Blue-eyed Red-fin Pleco (L137).
- **Taxonomy safeguards:** L320 remains an undescribed *Pseudacanthicus* sp.; L163 remains provisional; the modern L144 label is not assumed to be the original wild identity; L239 follows the 2026 transfer to *Iriancistrus beggini*; L128 is not automatically assigned to *Iriancistrus subviridis*.
- **Research content:** all ten profiles include the structured care/reproduction/compatibility fields and ten separate Feeding fields. Sources are consolidated at the bottom of each profile. Unverified values remain unresolved.
- **Images and legal clearance:** no image was assigned or cleared by this batch. South African legal/import status remains unverified where stated.
- **Status:** **Completed & verified.** GitHub Actions workflow [#1991](https://github.com/spanseg-gif/AA/actions/runs/52271157931) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live inventory and deployed-commit verification, and Chromium rendering. Verified deployed main commit: `b2db4daa7099f85bc2ea2f49a60ef31caeeac98b`.



## 28 December 2026 — Pleco research batch 2 (pending verification)

- **Canonical inventory:** 828 fish rows; freshwater 741, brackish 93, marine 58, and 54 awaiting water-type confirmation (water assignments can overlap).
- **Pleco inventory:** 525 canonical listings; 256 connected research profiles; 269 without a connected profile.
- **Ten profiles applied:** L292, L293, L308, L311, L515, L146, L461, L462, L472 and LDA41.
- **Identity safeguards:** L292/L293 remain distinct; L308 is not confused with L289; L311 is not automatically identified as *Hypostomus roseopunctatus*; L146 remains *Peckoltichthys cf. bachi*; L461/L462 remain separate mountain-stream locality identities; L472 remains separate from L165; LDA41 uses a descriptive common name because no established common name was verified.
- **Visible progress card:** corrected to the current 828/741/525/256/269 counts and current operational status.
- **Status:** **Completed & verified.** GitHub Actions workflow [#2001](https://github.com/spanseg-gif/AA/actions/runs/52272126141) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live inventory and alias verification, and Chromium rendering. Verified deployed commit: `ceb80ba5cc856a2b7a65b0c843ff147b4c3e3b84`.



## 28 December 2026 — Pleco research batch 3 (pending verification)

- **Canonical inventory:** 828 fish rows; freshwater 741, brackish 93, marine 58, and 54 awaiting water-type confirmation (water assignments can overlap).
- **Pleco inventory:** 525 canonical listings; 266 connected research profiles; 259 without a connected profile.
- **Ten profiles applied:** LDA78, L354, L238, LDA20, L523, L486, L504, L463, L270 and L474.
- **Identity safeguards:** LDA78 remains separate from L205; L354 is *Spectracanthicus zuanoni* with *Oligancistrus* generic usage noted; L238/LDA040 are one allocation; LDA20/LDA21 are one *P. caenosa* allocation; L270/L307/LDA76 are one population; L474 remains separate from L129/L340/L454 populations.
- **Status:** **Completed & verified.** GitHub Actions workflow [#2011](https://github.com/spanseg-gif/AA/actions/runs/52273415918) passed regression/catalogue tests, TypeScript check, production build, GitHub Pages publication, live inventory and alias verification, and Chromium rendering. Verified deployed commit: `b8040be2f92941649ea543ce004ce9b263fb6df5`.



## Aquarium Adventures — Batch 15 research and reconciliation checkpoint — 29 December 2026

- Active source remains GitHub `spanseg-gif/AA`; no Base44 source or records were accessed.
- Reviewed 15 existing brackish/estuarine catalogue entries. Added 14 research-incomplete profile drafts to existing IDs; no new fish rows were added.
- Resolved a duplicate taxon: *Ambassis productus* is a junior synonym of *Ambassis ambassis*. Removed the duplicate row and retained “Longspine Glassy” plus “Ambassis productus” as searchable aliases on Commerson’s Glassy.
- Corrected *Giuris margaritacea* to *Giuris margaritaceus* under the same stable ID.
- Removed freshwater-primary placement from Cape moony, Southern mullet and River bream; their profiles distinguish marine adults from estuarine juvenile use and do not infer freshwater aquarium suitability from tolerance alone.
- The unidentified *Brachygobius* genus-level record is explicitly Not assessed for compatibility until the species is identified.
- Inventory: **836 unique fish rows; 796 freshwater, 105 brackish and 62 marine assignments (963 overlapping memberships); zero pending water classifications.** No new image assets or assignments; image counts unchanged.
- **Status:** Completed & verified. Pull request [#79](https://github.com/spanseg-gif/AA/pull/79) merged as `47d2d4d3e7a98631ea1deb14f4517b8353e17f12`. Workflow [#52482495579](https://github.com/spanseg-gif/AA/actions/runs/52482495579) passed regression tests, TypeScript/production build, Pages publication, live bundle/deployed-commit checks and Chromium app-shell verification. The automated browser test did not individually inspect all 14 new fish detail pages; image assignments remain unchanged.
\n\n## Aquarium Adventures — Brackish Fish Batch 17 checkpoint — 29 December 2026\n\n- GitHub-only source: `spanseg-gif/AA`; no Base44 source or records accessed.\n- Added 15 new canonical estuarine/brackish identities and connected fifteen research-incomplete profiles in `src/data/brackish-fish-research-batch-17.ts`. Exact scientific names and stable IDs were checked against the current 836-row canonical register before allocation.\n- Research distinguishes natural habitat, freshwater/estuarine/marine life stages, and captive aquarium targets. Field salinity is not converted into an aquarium SG recommendation. No unsupported captive breeding or fry protocol is inferred.\n- Updated canonical inventory and runtime/test expectations to 851 unique fish rows: 807 freshwater, 120 brackish and 71 marine assignments (overlapping); zero pending water classifications.\n- No image assets were generated, uploaded, reassigned or replaced in this research batch. Existing user-approved images remain untouched.\n- **Status:** Completed & verified. Regression tests, type-check, production build, GitHub Pages deployment, live homepage/bundle/deployed-commit checks and Chromium app rendering passed. All 15 Batch 17 fish detail pages rendered their matching scientific identity and Feeding section in workflow #2267; verification commit `89bedc89c51c6301bfb3eb364ccba1995b723d35`. The Batch 17 application data was first deployed and smoke-tested in workflow #2265, commit `d057d733e3db33b9444b6f8da557014dd968f2f7`.\n

## Aquarium Adventures — Batch 17 final verification checkpoint — 29 December 2026

- **Status:** Completed & verified.
- **Canonical inventory:** 851 unique fish rows; 807 Freshwater, 120 Brackish and 71 Marine assignments (overlapping); zero water-type-pending entries.
- **Research:** 15 new canonical fish identities, 15 connected research-incomplete profiles, 12 structured research categories and 10 Feeding fields per profile. Natural water occurrence is distinguished from captive salinity targets. Unknowns remain explicit; Redigobius bikolanus group is flagged for taxonomic revision.
- **Build and deploy:** Workflow #2265 succeeded; app-data commit `d057d733e3db33b9444b6f8da557014dd968f2f7` deployed to GitHub Pages.
- **Live verification:** Workflow #2267 succeeded on `89bedc89c51c6301bfb3eb364ccba1995b723d35`. Live homepage, JS bundle, deployed commit, catalogue image checks and Chromium app rendering passed. Chromium opened all 15 new detail pages and confirmed the matching scientific identity and Feeding section on every page.
- **Images:** No image candidates were assigned or replaced. Existing approved user images remain untouched.


## Brackish directory taxonomy correction — 30 December 2026

**Status: Implemented in GitHub; deployment and live verification pending.** The active canonical inventory was parsed from the bounded `Complete fish inventory` section. It contained 44 Brackish-primary fish records at this pre-legal-exclusion checkpoint; the current active directory contains 41. The previously quoted 113 was not a valid count of the current Brackish directory; it was carried forward from a historical/inconsistent snapshot and must not be used. Brackish water-type membership can include secondary habitat tags on freshwater-primary fish, so it is not interchangeable with the directory listing count.

Sixteen goby-family records previously assigned to `Other brackish fish` were reclassified to `Gobies` in the active inventory. The records are Tiger Dwarf Goby, Java Fat-nose Goby, Knysna Sandgoby, Prison Goby, Speartail Goby, Barehead Goby, Blackthroat Goby, Tropical Sand Goby, Eyebrow Goby, Shadow Goby, Bearded Eelgoby, Baldy, Beachrock Mangrovegoby, Blackspot Mangrovegoby, Northern Snubnose Goby and Puntang Goby. No pufferfish was present among the 44 Brackish-primary fish in this pre-exclusion checkpoint, so the empty `Puffers` subcategory was removed from the Brackish taxonomy.

The app's fish-subcategory navigation now derives visible groups from actual water-type-visible catalogue records. Static empty fish groups are hidden; a group becomes visible automatically when a correctly assigned fish record exists. The 44-record historical Brackish-primary total was unchanged by these category-only edits; subsequent national TOPS exclusions reduced the current active directory to 41. This checkpoint does not certify image coverage, care-profile completeness or the broader 120 Brackish habitat-membership count.


### Full 44-fish Brackish subcategory audit — 30 December 2026

The initial 16-goby-only correction was expanded into a full classification pass across all 44 Brackish-primary fish in the pre-exclusion checkpoint. Every record now has a populated, evidence-based fish subcategory; there are no remaining fish under `Other brackish fish`. Counts: Gobies 16; Archerfish 1; Scats and monos 2; Pipefish and seahorses 4; Blennies and klipfish 4; Killifish 1; Halfbeaks 1; Mullets 2; Catfish 2; Toadfish 1; Flatheads and flounders 2; Groupers 1; Grunters 1; Seabreams 5; Waspfish 1. Total: 44. The empty Puffers and Other brackish fish categories have been removed from the Brackish fish taxonomy. The UI filters fish subcategories against currently visible records, so empty static fish categories do not render and newly populated categories can appear when records are assigned. The earlier 16-goby correction is superseded by this complete 44-record classification.

**Implementation status:** active inventory and taxonomy edits committed to `main`; automated deployment and live mobile rendering verification are pending. No fish identities or water-type assignments were added or removed in this category-only pass.


## Brackish directory taxonomy correction — final verification — 30 December 2026

- **Status: Completed & verified.** The user's visual confirmation establishes that the updated Brackish Water directory and subcategory layout are visible in the published app.
- GitHub Actions workflow [#52698269443](https://github.com/spanseg-gif/AA/actions/runs/52698269443) completed successfully on commit `7a57fe8aac7beb4f98f8d62b0b69d3821a2ee964`.
- The workflow passed safe regression tests, TypeScript checking, production build, Pages artifact upload, GitHub Pages publication, live-site/deployed-commit/bundle checks, and Chromium launch/render verification.
- At this historical taxonomy checkpoint, the Brackish-primary directory contained 44 fish across 15 populated subcategories. After subsequent national TOPS exclusions, the current active directory contains 41 fish across 13 populated subcategories. The 120 Brackish habitat tags recorded at that checkpoint have since increased to 126; habitat tags are a broader overlapping membership count, not the Brackish-primary directory count.
- No fish identities or water-type assignments were changed in this category-only correction. No images were added, replaced or cleared.


## Aquarium Adventures — Brackish Fish Batch 18 checkpoint — 30 December 2026

- Fifteen new canonical fish identities screened against the GitHub-only inventory and added once each; no duplicate IDs or common-name titles.
- Fifteen research-incomplete profiles applied in `src/data/brackish-fish-research-batch-18.ts`, connected through the canonical profile map, with twelve research sections, the current shared Feeding template and bottom-only references.
- Water-type reconciliation: 13 Freshwater-primary fish retain secondary Brackish habitat tags; only Banded Lampeye (*Aplocheilichthys spilauchen*) and Black Bream (*Acanthopagrus butcheri*) are Brackish-primary. Smallmouth Hardyhead is Freshwater-primary because freshwater use is documented, despite its estuarine preference and broad salinity tolerance.
- Historical pre-legal-screen inventory immediately after Batch 18 allocation: **866 unique fish**, **820 Freshwater**, **135 Brackish**, and **78 Marine** assignments (overlapping); **46 Brackish-primary directory fish**; **44 populated fish groups**.
- Added appropriate freshwater group labels for Gudgeons, Halfbeaks, Pipefish and seahorses, and Hardyheads and silversides. No image assets or assignments changed.
- **Status: Completed & verified.** GitHub Actions workflow [#52700993134](https://github.com/spanseg-gif/AA/actions/runs/52700993134) passed safe regression tests, TypeScript checking, production build, Pages publication, live homepage/bundle/deployed-commit checks and Chromium rendering. Chromium opened all 15 Batch 18 detail pages and verified scientific identity, Feeding content and the Freshwater brackish-compatibility note where applicable. Verified deployed main commit: `733a6a93724a75b14e80c284e139d6a5741d1260`.

## Fish-title and legal-exclusion reconciliation — 30 December 2026

- The 866-fish figure above is a historical snapshot immediately after Batch 18 was added and before the national TOPS exclusions were applied.
- Nine fish were then removed: the eight Syngnathidae pipefish/seahorse entries and Giant Grouper. Two further entries, Bluefin notho and White Steenbras, were removed during the first national TOPS pass. White Steenbras was later restored after checking the 14 December 2007 amendment, which deleted it from national TOPS.
- The net current exclusions are therefore ten fish: the eight Syngnathidae entries, Giant Grouper and Bluefin notho. White Steenbras remains active. Eastern Cape rocky (*Sandelia bainsii*) also remains active with its province-specific permit warning.
- Reconciled count: 866 − 9 − 2 + 1 = 856, plus **15 Marine Batch 01 research-scaffold records**, giving **871 current fish listings**. The live canonical inventory has **871 unique IDs and 871 unique common-name titles**, with no duplicate IDs or duplicate titles.
- Current overlapping water assignments are **815 Freshwater**, **126 Brackish habitat tags** and **88 Marine**. The current Brackish-primary directory contains **41 fish across 13 populated subcategories**; the new marine intake adds **15 Marine-only** records. Water-type totals must not be added together.
- The 836, 851, 855, 856, 857 and 866 figures elsewhere in this register are dated historical checkpoints, not the current active fish total.



### Feeding-template reconciliation item — 30 December 2026

The current shared repository checklist contains ten Feeding fields, while a later user instruction specified a nine-field structure. The exact approved nine labels / the field to remove are not established by the current source files. Batch 18 did not change the shared Feeding template; do not treat its field count as final until this is resolved.

## Feeding checklist repair and full-profile audit reset — 30 December 2026

The controlling detailed record is `docs/FEEDING_CHECKLIST_REPAIR_AUDIT_2026-12-30.md`. The previous ten-heading Feeding rendering was incorrect. The approved nine categories and expanded prompts have been restored in GitHub source. The full audit of all active fish profiles is restarted; prior Feeding completeness claims are superseded until the new audit is finished.

## Feeding checklist repair and full-profile audit reset — 30 December 2026

The controlling detailed record is `docs/FEEDING_CHECKLIST_REPAIR_AUDIT_2026-12-30.md`. The previous ten-heading Feeding rendering was incorrect. The approved nine categories and expanded prompts have been restored in GitHub source. The full audit of all active fish profiles is restarted; prior Feeding completeness claims are superseded until the new audit is finished.


## Feeding audit restart — Batch 01 coverage scan — 30 December 2026

The first 30 canonical fish entries have undergone an initial Feeding evidence inventory: 20 have connected species-specific diet notes and ten have no species-specific Feeding notes under their canonical IDs. The legacy diet/health split has also been corrected in the app. None of the 30 is declared fully audited. Detailed per-fish findings and the gaps are in `docs/FEEDING_AUDIT_BATCH_01_2026-12-30.md`. Continue with entries 31–60; do not mark the full audit complete until all fish profiles have been checked and repaired.


## Feeding audit restart — Batch 02 coverage scan — 30 December 2026

Catalogue entries 31–60 have undergone an initial Feeding evidence inventory: four Corydoradinae profiles have shared nine-category Feeding guidance and 26 fish have no species-specific Feeding notes under their canonical IDs. The Adolfo's Cory profile's lost group Feeding section was restored. None of the 30 is declared fully species-audited. Details: `docs/FEEDING_AUDIT_BATCH_02_2026-12-30.md`. Continue with entries 61–90.


## Feeding audit restart — Batch 03 coverage scan — 30 December 2026

Catalogue entries 61–90 (Corydoradinae/Corydoras group) have been checked. All 30 receive the shared nine-category Feeding profile; 16 have separate species-specific Feeding additions, two have species research but no separate Feeding supplement, and 12 have group guidance only. None is declared fully species-audited. Details: `docs/FEEDING_AUDIT_BATCH_03_2026-12-30.md`. Continue with entries 91–120.


## Feeding audit restart — Batch 04 coverage scan — 30 December 2026

Catalogue entries 91–120 have undergone an initial Feeding evidence inventory: 16 Corydoradinae have shared group guidance only, five fish have species-specific Feeding evidence, one unidentified Brachygobius has an intentionally unresolved diet, and eight entries have no species-specific Feeding profile located. None is declared fully audited. Details: `docs/FEEDING_AUDIT_BATCH_04_2026-12-30.md`. Continue with entries 121–150.


## Feeding audit restart — Batch 05 coverage scan — 30 December 2026

Catalogue entries 121–150 have undergone an initial Feeding evidence inventory: 12 profiles contain species-specific feeding information, one Api-api betta has an explicitly unresolved diet, and 17 have no species-specific Feeding profile located. None is declared fully audited. Details: `docs/FEEDING_AUDIT_BATCH_05_2026-12-30.md`. Continue with entries 151–180.


## Feeding audit restart — Batch 06 coverage scan — 30 December 2026

Catalogue entries 151–180 have undergone an initial Feeding evidence inventory: five profiles contain feeding evidence and 25 have no species-specific Feeding profile located. None is declared fully audited. Details: `docs/FEEDING_AUDIT_BATCH_06_2026-12-30.md`. Continue with entries 181–210.


## Legal audit continuation — NEMBA List 10 marine invertebrates — 30 December 2026

- Compared all 17 taxa in the operative 2020 NEMBA List 10 against the 34 active aquarium invertebrate research candidates (24 molluscs and 10 crustaceans), including marine snail and shrimp candidates; no exact listed-taxon match was found.
- No List 10 exclusions or new species-specific List 10 warnings were applied. Existing candidate status and all other legal checks remain in force.
- This does not clear corals or other marine invertebrates outside the 34-candidate set, nor does it replace TOPS, CITES, provincial, fisheries, collection or municipal checks.
- Full evidence and the complete 17-taxon comparison are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “NEMBA List 10 — marine invertebrate candidate reconciliation”.
- Next: identify and screen the remaining marine organism records, then continue the unresolved provincial legal checks.


## Legal audit continuation — NEMBA List 2 marine macroalgae — 30 December 2026

- Screened the four Marine Plant Batch 18 records against all four taxa in NEMBA 2020 List 2; no exact listed-taxon match was found, including for the genus-level Chaetomorpha record.
- Applied the result to all four marine macroalgae regulatory notes in the application. They remain research previews and are not legally cleared for acquisition or availability.
- Full comparison and limitations are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “NEMBA List 2 — marine macroalgae candidate reconciliation”.
- Continue with remaining marine organisms and unresolved provincial checks.


## Legal audit continuation — MLRA Regulation 55 marine invertebrates — 30 December 2026

- Identified the broad definition of “fish” in section 1 of the Marine Living Resources Act and the permit requirement in regulation 55(1) for keeping/possessing invertebrate fish.
- Applied an explicit NOT CHECKED YET / DFFE clarification caution to all 28 Marine-tagged invertebrate research candidates. Freshwater-only invertebrate candidates were not given this marine-specific caution.
- The rule's treatment of imported, retail-sourced and captive-bred aquarium invertebrates, and the permit type available to private keepers, remains unresolved. Do not describe these candidates as legally cleared or automatically prohibited.
- Full analysis and DFFE clarification questions are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Marine invertebrate possession — Marine Living Resources Act regulation 55(1)”.


## Legal audit continuation — MLRA Annexure 9 marine invertebrates — 30 December 2026

- Compared the 34 active aquarium invertebrate candidates, including all 28 Marine-tagged candidates, against each invertebrate group in Annexure 9: hard corals, sea fans, sea pens, sand dollars, giant clams, abalone and rock lobsters.
- No current candidate matched a prohibited Annexure 9 group; no new exclusion was required.
- This does not clear the separate Regulation 55(1) marine-invertebrate possession/permit question or Regulation 56 collection/disturbance controls. New candidates from any listed group must be held for legal review.
- Full scope and sources are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Marine aquarium Annexure 9 — invertebrate-group reconciliation”.


## Legal audit continuation — CITES 2026 invertebrate candidates — 30 December 2026

- Compared all 34 active invertebrate research candidates against relevant Mollusca and Cnidaria entries and higher-taxon listings in the CITES Appendices valid from 5 March 2026.
- No exact species or applicable higher-taxon match was found. Strombus mutabilis is not the listed queen conch Strombus gigas; the Strombidae heading does not list the entire family.
- No CITES-specific exclusion or warning was added. The 28 Marine-tagged candidates remain under the separate MLRA Regulation 55(1) permit clarification hold.
- Full comparison and limitations are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “CITES 2026 — aquarium invertebrate candidate reconciliation”.


## Legal audit continuation — CITES 2026 marine macroalgae — 30 December 2026

- Checked all four Marine Plant Batch 18 identities against CITES Appendices I, II and III valid from 5 March 2026; no exact listed-taxon match was found.
- Applied the result to all four application regulatory notes alongside the completed NEMBA List 2 screen. The records remain research previews and are not legally cleared for availability.
- Full evidence is recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “CITES 2026 — marine macroalgae candidates”.


## Legal audit continuation — MLRA Regulation 57 marine macroalgae — 30 December 2026

- Applied the Marine Living Resources Act definition of aquatic plant and Regulation 57 to all four Marine Plant Batch 18 records.
- The app now distinguishes the permit required for wild marine-algae collection/removal from ordinary home possession; Regulation 57 alone does not state a separate simple-possession ban.
- Import, trade and provincial requirements remain separate checks. Full evidence is in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Marine macroalgae — Marine Living Resources Act regulation 57”.


## Legal audit continuation — axolotl CITES status — 30 December 2026

- Confirmed Ambystoma mexicanum is listed in CITES Appendix II in the Appendices valid from 5 March 2026.
- International import/export requires applicable CITES documents and any separate South African authorisation. CITES Appendix II alone does not create a blanket domestic home-possession ban.
- Axolotl remains an audit candidate, not an active catalogue record. Provincial home status is now reconciled: PERMIT NEEDED in Gauteng, Limpopo, Mpumalanga, Eastern Cape and Western Cape; YES under the Northern Cape Schedule 5 pet-species exception; NOT CHECKED YET in Free State, KwaZulu-Natal and North West. Ekurhuleni/Germiston municipal home status is NOT CHECKED YET. CITES Appendix II trade documentation remains separate.
- Full notes are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Axolotl — CITES Appendix II”.


## Legal audit continuation — provincial axolotl restrictions — 30 December 2026

- Found the axolotl (*Ambystoma mexicanum*) expressly included in Limpopo Environmental Management Act 7 of 2003, Schedule 7, as an alien salamander under Order *Urodela*. Section 41(1)(a) requires a permit for acquiring, possessing, keeping, conveying, buying, selling, donating or receiving listed animals. Limpopo home keeping is therefore recorded as **PERMIT NEEDED**, subject to confirmation of later amendments and exemptions.
- Gauteng Nature Conservation Ordinance 12 of 1983, section 44 and Schedule 6, includes exotic amphibians and requires a permit for import into the province and for listed keeping, possession, conveyance and trade activities. Gauteng axolotl home keeping is recorded as **PERMIT NEEDED**, subject to confirmation of later amendments and exemptions.
- Axolotl remains an audit candidate, not an active catalogue record. CITES Appendix II international trade paperwork remains separate from provincial domestic possession rules. The complete nine-province home-status matrix and Ekurhuleni municipal caveat are recorded in the axolotl section of docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md.
- Full findings and source/version caveats are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Provincial axolotl restrictions — Gauteng and Limpopo”.

## Legal audit continuation — Gauteng and Limpopo invertebrate schedule comparison — 30 December 2026

- Compared Gauteng Nature Conservation Ordinance 12 of 1983, Schedule 7, and Limpopo Environmental Management Act 7 of 2003, Schedule 10, against the current 34 aquarium invertebrate research candidates.
- Gauteng Schedule 7 lists baboon spiders (*Ceratogyrus* and *Harpactira* spp.), golden copper butterfly, emperor butterflies (*Charaxes* spp.) and scarce copper butterfly. Limpopo Schedule 10 lists specified baboon spiders and butterfly taxa. No current mollusc or crustacean candidate matched either provincial schedule.
- This is a no-match only for the current 34 candidates and the accessible schedule texts. It does not clear the separate MLRA Regulation 55(1) concern for 28 Marine-tagged candidates, collection from protected areas, or other provincial/municipal/import rules. Check later provincial amendments before claiming final clearance.


## Provincial legal audit continuation — six provinces and aquatic plant schedules — 30 December 2026

- **Eastern Cape and Western Cape:** Nature and Environmental Conservation Ordinance 19 of 1974 defines wild animal to include live non-domestic vertebrates and invertebrates, including captive-born animals. Section 31 requires a captivity permit; section 44(1)(a) requires a permit for import/export/transport. Fish are excluded from Chapter IV and separately regulated. CapeNature confirms the Western Cape captivity-permit position.
- **Eastern Cape axolotl and invertebrates:** captivity permit needed under section 31, subject to exact identity and exemptions. Eastern Cape Environmental Management Act 2 of 2024 remains marked not commenced in the latest consolidated text located; verify commencement gazette before replacing the older Ordinance.
- **Eastern Cape aquatic plant correction:** previous plant notes incorrectly cited “Eastern Cape Environmental Conservation Act 13 of 2003”, section 110 and Schedule 6. Correct source is Ordinance 19 of 1974, section 60 and Schedule 5. Schedule 5 lists *Eichhornia* spp., *Myriophyllum* spp. and *Salvinia* spp.; section 60 prohibits cultivation, possession, transport, sale, donation, purchase, acquisition or import. All relevant *Salvinia* and *Myriophyllum* plant records have been corrected to **PROHIBITED in Eastern Cape**, not “permit required”.
- **Free State:** section 16 requires a permit to import an exotic animal into the Province. The reviewed Schedule 4 does not list axolotl/salamanders, so home keeping remains NOT CHECKED YET rather than marked allowed or permit-required. Schedule 5 lists *Azolla* spp., *Egeria densa*, *Myriophyllum spicatum*, *Salvinia auriculata*, *Pistia stratiotes* and *Eichhornia crassipes*; section 29 requires a permit for the listed activities.
- **Mpumalanga:** section 34 and Schedule 6 require permits for exotic newts/salamanders, including axolotl home keeping. Schedule 6 also names exotic crustaceans, but section 1 defines “exotic animal” as a live vertebrate excluding fish; whether section 34 applies to invertebrate crustaceans is unresolved. Crustacean home keeping is **NOT CHECKED YET** pending written MTPA clarification. Schedule 10 aquatic-growth entries include *Azolla* spp., *Egeria densa*, *Myriophyllum aquaticum*, *Salvinia molesta*, *Pistia stratiotes* and *Eichhornia crassipes*; section 68 requires a permit for listed activities.
- **KwaZulu-Natal:** section 104A requires a permit to import exotic amphibians, invertebrates or reptiles. Section 102 applies the captivity permit to protected indigenous amphibians/invertebrates/reptiles, not as a blanket rule for exotic axolotls. Axolotl import permit needed; home keeping NOT CHECKED YET pending other rules/authority confirmation.
- **North West:** section 44(1)(a) requires a permit to import a live exotic animal, convey it in the Province or set it free. Section 44(1)(b) applies possession/keeping/trade permits to Schedule 6 exotic animals; axolotl is not named there. Schedule 7 covers specified spiders and butterflies, not current mollusc candidates. Axolotl entry permit needed; home keeping NOT CHECKED YET.
- **Northern Cape:** still NOT CHECKED YET. No province-wide clearance claim made.
- Full sources, schedule scopes and caveats are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Provincial legal audit continuation — six provinces and aquatic plant schedules”.


## Catalogue legal-gate correction — 30 December 2026

- Corrected the Eastern Cape Salvinia and Myriophyllum plant records from “permit required” to **PROHIBITED** under section 60 / Schedule 5 of Nature and Environmental Conservation Ordinance 19 of 1974. Added the genus-wide Eastern Cape / Western Cape *Eichhornia* noxious-growth prohibition to the Water Hyacinth record.
- Added Eastern Cape / Western Cape section 60 / Schedule 5 holds to the remaining Salvinia research candidates (*Salvinia minima* and the taxonomically unresolved *S. cucullata* form).
- Fixed the canonical plant-status gate in src/data/aquarium-catalog.ts: a legal hold/prohibition now takes precedence over a permit-only preview. This prevents a record with a permit note from being treated as a public research preview when it also has a prohibition or other legal hold. The public selectors already exclude legal-review records.


## Northern Cape provincial legal audit — 30 December 2026

- Northern Cape Nature Conservation Act 9 of 2009 commenced 1 January 2012; reviewed consolidated version includes amendments through 15 September 2025.
- Axolotl (*Ambystoma mexicanum*) is expressly included in Schedule 5 as a pet species. Section 17(2) exempts pet species from the general captivity permit in section 17(1). Northern Cape home keeping recorded **YES** as a listed pet species; permit required to import, transport or release an exotic wild animal under section 18(1), and import/export/transport under section 26(1). CITES Appendix II international trade remains separate.
- Section 1 defines wild animal to include live vertebrate or invertebrate animals, indigenous or exotic, including captive-bred specimens. Section 17(1) therefore requires a captivity permit for non-domestic aquarium molluscs and crustaceans not listed as Schedule 5 pet species. Section 26(1) requires import/export/transport permits; section 41 requires a permit to release live fish or other animals into aquatic systems. Section 44(b) separately covers sale/purchase of live exotic invertebrate freshwater fauna.
- Added a Northern Cape permit warning to all Crustaceans and Snails and molluscs candidates in src/data/catalogue-research.ts. Existing marine MLRA Regulation 55(1) caution remains separate.
- Northern Cape Schedule 6 exact-name check found no entries for Azolla, Egeria densa, Myriophyllum, Salvinia, Pistia stratiotes or Eichhornia; section 48 also incorporates applicable CARA schedules, which remain to be compared. No plant clearance claimed.
- Full findings and source/version caveats are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Northern Cape provincial legal audit”.


## Northern Cape CARA aquatic-plant cross-reference — 30 December 2026

- Corrected the earlier incomplete Northern Cape plant screen: section 48 incorporates applicable CARA schedules, not only Northern Cape Schedule 6. CARA Regulation 15 Table 3 Category 1 entries match *Azolla filiculoides*, *Egeria densa*, *Eichhornia crassipes* / *Pontederia crassipes*, *Elodea canadensis*, *Myriophyllum aquaticum*, *Myriophyllum spicatum*, *Pistia stratiotes*, and *Salvinia molesta* plus other Salviniaceae.
- Northern Cape Act section 48 prohibits importing, exporting, transporting, possessing, placing in an aquatic system, cultivating, propagating, trading in or acquiring these noxious aquatic growths. They are **PROHIBITED in Northern Cape**, not permit-only candidates.
- Added the Northern Cape section 48 prohibition to the corresponding plant source records, including all current Salvinia records covered by the Salviniaceae entry. The legal-hold status gate keeps them out of public catalogue selectors.
- CARA Regulation 15A also restricts Category 1 plants nationally; do not overstate this as a universal urban home-possession ban outside Northern Cape. The exact provincial section 48 rule is the basis for the Northern Cape prohibition.
- Full match list and source/version notes are in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Northern Cape CARA cross-reference correction — aquatic plants”.


## Invertebrate provincial activity reconciliation — 30 December 2026

- Added activity-specific province notes to all Snails and molluscs / Crustaceans research candidates. Home keeping is kept separate from import, conveyance, sale/purchase, release and wild collection.
- Eastern Cape / Western Cape: non-domestic invertebrate captivity permit required under Ordinance 19 of 1974 s31; import/export/transport permit under s44(1)(a).
- Northern Cape: non-domestic invertebrate captivity permit required under Act 9 of 2009 s17(1); transport/import/export under s26(1), release under s41.
- Mpumalanga: crustacean home status **NOT CHECKED YET**. Schedule 6 lists all exotic crustaceans, but Act 10 of 1998 s1 defines an exotic animal as a live vertebrate excluding fish; s35 / Schedule 7 applies to specified baboon spiders only. The mismatch needs written MTPA interpretation. No general home-possession permit identified for current mollusc candidates under s34–35.
- KwaZulu-Natal: exotic invertebrate import permit under Ordinance 15 of 1974 s104A; protected indigenous invertebrate keeping permit under s102; other indigenous invertebrates may be kept without that permit subject to care conditions. Species-specific status still required.
- Free State: Regulation 14 of 1983 Regulations requires permit to import aquatic animals other than fish, sell alive or place/release in waters; simple home possession is not separately listed.
- Limpopo: s57(1)(c) requires permit for import, conveyance, purchase, sale, donation or receipt of live aquatic biota unless MEC exemption list applies; list not located. s61 applies to Schedule10 baboon spiders and other invertebrates only for specified collection/commercial/entomology purposes. Simple home possession is not stated in s57(1)(c).
- Gauteng / North West: Ordinance 12 of 1983 sections 44–45 and Schedule7 do not match current aquarium mollusc/crustacean candidates; no general home-possession permit identified under those provisions. Marine MLRA Reg55 remains separate.
- Full source references and caveats are recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, section “Invertebrate provincial activity reconciliation”.


## Provincial aquatic-plant schedule reconciliation — 30 December 2026

- Reconciled current plant records against Gauteng / North West Ordinance 12 of 1983 Schedule 10, Mpumalanga Act 10 of 1998 Schedule 10, Limpopo Act 7 of 2003 Schedule 9, Free State Ordinance 8 of 1969 Schedule 5, Eastern Cape / Western Cape Ordinance 19 of 1974 Schedule 5, and Northern Cape Act 9 of 2009 section 48 plus CARA Table 3.
- Added province-specific permit/prohibition text to the corresponding Azolla, Egeria, Eichhornia, Elodea, Myriophyllum, Pistia and Salvinia source records. Exact species scope is preserved; genus-wide schedule entries are not applied to unrelated species without a taxonomic match.
- Corrected the legal register's earlier Eastern Cape “permit required” wording to the section 60 / Schedule 5 prohibition; added Free State and Limpopo schedule matches; recorded the Northern Cape CARA cross-reference.
- Public catalogue legal-review records remain excluded from selection pending a province-aware status display. Source records remain available for audit and existing-owner care/legal research.


## Ekurhuleni municipal aquarium-keeping clarification — 30 December 2026

- Expanded the existing Ekurhuleni Public Health By-Law review beyond fish: axolotl (amphibian) and non-domestic aquarium molluscs/crustaceans may also fall within the broad “wild animal” wording, while the defined “pet” list does not expressly include fish, amphibians, molluscs or crustaceans.
- Section 96(3) restricts animals other than approved pets on erven in proclaimed townships; the by-law does not define “approved pet” or provide an aquarium-specific exemption. Section 117 may add premises approval/enclosure requirements.
- Ekurhuleni / Germiston home keeping for aquarium fish, axolotl and non-domestic aquarium invertebrates remains **NOT CHECKED YET** pending written municipal clarification. This is not a confirmed ban. No temperature-based rule was found in the by-law text reviewed.
- Added the municipal caution to all Snails and molluscs / Crustaceans research-candidate notes. Existing fish profiles already carry the Ekurhuleni-specific NOT CHECKED YET warning. Axolotl remains an audit candidate and must receive the same municipal note if added.


## Axolotl nine-province home-status reconciliation — 30 December 2026

- Replaced the earlier incomplete “other provinces not checked” statement with a nine-province matrix.
- Home keeping: **PERMIT NEEDED** in Gauteng, Limpopo, Mpumalanga, Eastern Cape and Western Cape; **YES** under Northern Cape Schedule 5 pet-species exception; **NOT CHECKED YET** in Free State, KwaZulu-Natal and North West. Free State, KwaZulu-Natal and North West entry/import permits are separately recorded.
- Ekurhuleni / Germiston municipal home keeping remains **NOT CHECKED YET** under the Public Health By-Law “approved pet” ambiguity. No temperature-based rule was found in the by-law text reviewed.
- CITES Appendix II documentation remains a separate international trade requirement. Axolotl remains an audit candidate, not an active catalogue record.


## 2017 Marine TOPS crosswalk — 30 December 2026

- Screened all 88 marine-tagged records in the current 871-fish inventory against NEMBA Government Gazette 40875, GoN 476 (30 May 2017). No exact scientific-name match was found.
- Family-level listings and named protected marine fish in the Gazette were also reviewed; held research-only Brindle Bass and pipefish/seahorse candidates remain excluded separately.
- This is an exact-name screen, not a synonym-complete clearance. CITES, MLRA Regulation 24, provincial and municipal controls remain separate.


## Northern Cape Schedule 1 fish matches — 30 December 2026

- Found three active fish inventory matches in Northern Cape Schedule 1: *Galaxias zebratus*, *Sandelia bainsii* and *Sandelia capensis*.
- Section 32 requires a permit to keep, possess, import, export, transport, breed or trade specially protected fish. Section 43(1) also requires a permit to possess live fish unless Schedule 6 applies; these three are not Schedule 6 exemptions.
- Updated all three individual fish profile/research legal notices to **Northern Cape — PERMIT NEEDED**. This is provincial, not a national TOPS listing.


## Mpumalanga Schedule 10 aquatic-growth and freshwater-fish clarification — 30 December 2026

- Matched nine plant source records to Schedule 10: four *Azolla* taxa, *Egeria densa*, *Myriophyllum aquaticum*, *Salvinia molesta*, *Pistia stratiotes* and *Pontederia crassipes* (listed in the Act as *Eichhornia crassipes*). Their source records now state the section 68(1) permit requirement for possession, sale, purchase, donation/receipt, conveyance, provincial import, cultivation and placing in waters.
- Sections 62–64 of the Mpumalanga Act separately cover placing/releasing live fish in waters, sale of live freshwater fish and importing live fish into the Province. Section 66 concerns fish believed to have been caught unlawfully; it is not phrased as a blanket home-possession ban for lawfully sourced aquarium fish.
- Schedule 6's “all exotic species of crustacean” entry conflicts with the Act's definition of “exotic animal” as a live vertebrate excluding fish, while section 35 applies to Schedule 7 invertebrates only. Crustacean home-keeping status remains **NOT CHECKED YET** pending written provincial interpretation; no categorical permit warning has been invented.


## Ekurhuleni / Germiston municipal fish warning — 30 December 2026

- Added an Ekurhuleni-specific **HOME KEEPING: NOT CHECKED YET** warning to every fish profile for residential erven in proclaimed townships.
- The warning explains that the Public Health By-law's pet definition does not expressly name fish, its wild-animal wording is broad, and section 96(3) restricts animals other than approved pets. The separate livestock policy excludes fish from its own wild-animal definition but does not amend the by-law.
- No blanket ban or automatic permission is inferred. Written City confirmation remains necessary.
- Added regression checks and the official Public Health By-law, livestock policy and municipal by-law directory references.


## 2026 National Environmental Health Norms and Standards — 30 December 2026

- Recorded Government Gazette 55152, GN 7779 (7 August 2026), which replaces GN 6740 (17 October 2025).
- Section 19.1 requires a local-authority permit for premises used in connection with keeping and breeding animals; section 19.2(l) adds a rule for wild animals on residential premises.
- Chapter 1 section 2.2 limits Chapter 3 premises standards to facilities providing specific services to the public. “Breeding” is defined as controlled reproduction for commercial sale.
- Do not apply this as a blanket permit requirement to an ordinary private home aquarium. Commercial breeding facilities, pet shops and public aquaria need separate local-authority scope confirmation.
- Ekurhuleni aquarium-fish home status remains **NOT CHECKED YET** pending written City interpretation; no new blanket restriction was applied.


## National CARA Regulation 15 aquatic-plant crosswalk — 30 December 2026

- Matched 15 AA plant records to Category 1 entries in Table 3: *Azolla filiculoides*, *Egeria densa*, *Eichhornia crassipes* / *Pontederia crassipes*, *Elodea canadensis*, *Myriophyllum aquaticum*, *Myriophyllum spicatum*, *Pistia stratiotes* and eight *Salvinia* records covered by the family-level Salviniaceae entry.
- Matched Pickerelweed (*Pontederia cordata*) to the Category 3 entry.
- Added Regulation 15A / 15C activity restrictions to all 16 plant source records and regression checks. Closed-indoor-aquarium simple possession remains **NOT CHECKED YET** because the Regulations do not expressly address that scenario.
- All 16 records remain held out of ordinary aquarium recommendations. No blanket home-possession ban or permission is inferred.


## NEMBA 2020 List 1 aquatic-plant crosswalk — 30 December 2026

- Corrected the plant list reference: terrestrial and freshwater invasive plants are in **NEMBA List 1**; List 9 is freshwater invertebrates.
- Matched five Category 1a plant records requiring combat/eradication and twelve Category 1b records requiring control.
- Applied the Notice 1 distinction: possession is exempted for Category 1a/1b, but import, propagation, movement, sale/acquisition, spread and release are prohibited; Category 1a must be eradicated and Category 1b controlled.
- Confirmed Kew synonym matches for *Azolla mexicana* / *Azolla filiculoides* subsp. *cristata* and *Echinodorus tenellus* / *Helanthium tenellum*.
- Kept *Azolla pinnata* subspecies scope unresolved; did not apply the subsp. *asiatica* listing to the entire species. *Azolla caroliniana* is a distinct accepted species and is not an exact List 1 match.
- Corrected the false Northern Cape CARA Table 3 claim for *Cabomba caroliniana*; it is NEMBA Category 1a, but no CARA Table 3 match was found.
- Updated all 17 matched plant source records and regression checks. Existing CARA and provincial restrictions remain separate.


## Legal source-version verification — Ekurhuleni and Free State — 30 December 2026

- Checked the City of Ekurhuleni's official Public Health By-law document page, displayed with a 29 September 2026 page date. The linked PDF still identifies Council Resolution A-ET (01-2009), commenced 27 November 2009. The page date is not an enactment/amendment date; no replacement text or amending instrument was identified in the material checked. Existing Ekurhuleni/Germiston aquarium home-keeping status remains **NOT CHECKED YET** pending written City interpretation. No ban or permission has been inferred.
- Rechecked Free State Nature Conservation Regulations regulation 12. The provision was replaced by PN 61 of 4 April 1996 and points to the Department of Agriculture Directorate of Plant and Quality Control's “Consolidated List for Freshwater Fish”. That exact referenced list was not located.
- The 2014 NEMBA List 7 prohibited freshwater-fish schedule and the 2020 NEMBA List 7 invasive freshwater-species schedule are not proven to be the exact external list referenced by Free State regulation 12. Do not substitute either list or infer that the provincial reference was automatically amended/repealed.
- App decision remains unchanged: Free State home keeping is **NOT CHECKED YET** against regulation 12 for each fish; section 28 import, live-sale and release permit rules remain separately displayed. Existing Ekurhuleni and Free State cautions are already applied in the application and covered by regression tests.


## Current terrestrial/freshwater TOPS status verified — 30 December 2026

- Checked the DFFE's official explanation of the 2023 TOPS withdrawal. Government Notice 3238 in Gazette 48349 withdrew the February 2023 revised terrestrial/freshwater TOPS Regulations and species list on 31 March 2023, before their stated 1 April 2023 commencement.
- DFFE confirms the 2007 TOPS Regulations remain in effect. The existing Bluefin notho / Rainbow Killifish (*Nothobranchius rachovii*) exclusion based on the 2007 protected-species list is therefore retained. Do not treat the withdrawn 2023 list as the current replacement.
- This does not change the separate 2017 marine TOPS schedule or NEMBA invasive-species schedules.

- **Legal default-status correction (30 December 2026):** unreviewed fish profiles now display **NOT YET CHECKED**, not a provisional YES. Species-specific verified legal notices remain authoritative; absence of a recorded restriction is not treated as proof of permission.

- **CITES 2026 freshwater plant screen (30 December 2026):** all 340 freshwater/brackish plant records (40 detailed profiles and 300 research-preview records) were compared against the current Appendices I–III at species/genus and recorded-synonym scope across 111 unique genera/synonym genera. No exact CITES-listed species or genus match was found. This is an international-trade result only; existing NEMBA/CARA/provincial holds remain.

- **Helanthium tenellum correction (30 December 2026):** Kew confirms *Echinodorus tenellus* is a synonym of *Helanthium tenellum*. The AA plant is a confirmed NEMBA 2020 List 1 Category 1b match. Possession is exempted nationally, but import, growing/propagation, movement, trade/acquisition, spread and release are prohibited. The plant remains hidden under legal review pending provincial/municipal reconciliation.

- **Limnophila sessiliflora legal correction (30 December 2026):** no match in current 2020 NEMBA Lists 1 or 2; the 2016 lists were superseded. A 2011 study reported Department of Agriculture import restrictions, but current species-specific NPPOZA import conditions remain unverified. Keep admin-only under an import/biosecurity hold, without claiming a current NEMBA home-possession or propagation ban.

- **Plant imports (30 December 2026):** the NPPOZA phytosanitary import warning is now attached to all 40 current freshwater aquarium plant records. Regulated plant goods require an import permit unless an official exemption applies; exact species/form/country conditions remain to be checked. This is an import rule, not a home-possession rule.

- **CITES non-fish coverage updated (30 December 2026):** 34 invertebrate candidates (24 molluscs, 10 crustaceans), 340 freshwater/brackish plant records (40 detailed profiles plus 300 research-preview records), and four marine macroalgae records have been compared against the current CITES species/higher-taxon listings. No exact species/genus match was found for those groups. The Axolotl audit candidate and Zebra Pleco are Appendix II matches; the latter carries annotation A20. Non-fish SANBI/CIB comparison remains open.

- **Tshwane municipal fish status updated (30 December 2026):** ordinary home aquarium fish are marked YES at municipal level because the 2017 animal-keeping by-law’s defined animal list excludes fish and does not create a fish-specific home-keeping permit/ban. The separate 2005 Public Amenities By-law controls bringing fish into municipal facilities, feeding them there and introducing/releasing them into public waters.

- **Axolotl national-list check (30 December 2026):** no match for *Ambystoma mexicanum* or *Ambystoma* in 2020 NEMBA List 6. CITES Appendix II still applies to international trade. The Eastern Cape Environmental Management Act 2 of 2024 remains shown as uncommenced in the latest consolidated material located; Ordinance 19 of 1974 remains the working provincial rule pending a commencement proclamation.

- **Excluded Knysna Seahorse CITES note (30 December 2026):** *Hippocampus capensis* is covered by the current CITES Appendix II listing for *Hippocampus* spp., in addition to the South African marine TOPS restriction. The other seven excluded pipefish records are not covered by that seahorse genus listing.

- **Limpopo plant-profile implementation (30 December 2026):** the section 57(1)(c) species-list warning now appears on all 340 freshwater/brackish plant records, and distinguishes that species list from section 102 person-specific exemptions. The exact species list remains unlocated, so import, internal movement and transactions remain NOT YET CHECKED pending exact-taxonomy matching.

- **Marine ornamental fish batch 01 legal screen (30 December 2026):** 15 Marine-only research-scaffold profiles are now included in the 871-fish canonical inventory (88 Marine-tagged records total). The 15 have no exact CITES, NEMBA List 7, marine TOPS 2017, MLRA Annexure 9 or Annexure 10 match. MLRA Regulation 24(1)(a) leaves ordinary home keeping NOT YET CHECKED pending DFFE clarification. Imports require DFFE marine ornamental authorisation plus a veterinary import permit. Their catalogue presence is not legal clearance or an acquisition recommendation.


## Limpopo section 57 species-exemption Gazette recheck — 30 December 2026

- Checked the official CoGHSTA 2025/2026 Gazette index: Gazette 3816 dated 20 May 2026 is listed, but its File field is blank and no downloadable issue is exposed there.
- Retrieved Gazette 3811 dated 7 May 2026 separately; it is a Musina valuation-roll notice, not the missing 3816 issue and not an aquatic-biota exemption list.
- The exact MEC species exemption list under Limpopo Environmental Management Act section 57(1)(c) remains NOT LOCATED / NOT CHECKED YET. Do not mark fish transactions or movement exempt without the actual Gazette notice and exact species match. Home possession remains a separate question under section 57(1)(c).
- Independent archive cross-check: SAFLII’s 2026 Limpopo Provincial Gazette index also lists Vol. 33 No. 3816 dated 20 May 2026, but the index does not expose the issue PDF/content in the accessible record. This confirms the issue entry, not its contents; the section 57(1)(c) exemption list remains unresolved and no exemption is inferred. Source: https://www3.saflii.org/za/gaz/ZALMPrGaz/2026/.
- Sources: official CoGHSTA Gazette index and GPW archive; detailed audit note in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md.

- **DFFE marine permit-route clarification (30 December 2026):** the DFFE recreational permit guide lists a Marine Aquarium permit, while the accessible eFishing menu (UAT copy) separately lists a permit to import marine ornamental fish. Neither page clarifies whether import authorisation also satisfies the Regulation 24(1)(a) home-keeping requirement. The 88 Marine-tagged profiles remain NOT YET CHECKED for ordinary home keeping pending DFFE confirmation.

- **Marine aquarium collection cap clarification (30 December 2026):** the DFFE Recreational Permit User Guide states no more than 10 aquarium fish may be collected per day in total. Regulation 22(18) separately caps collection at five per species or the lower Annexure 7 bag limit. Both conditions are now shown in marine fish legal notes.

## Marine shrimp research and legal reconciliation — 30 December 2026

- Audited and enriched the six existing marine shrimp research candidates in place; no duplicate catalogue identities or new marine-crustacean rows were created in this pass.
- Applied species-specific habitat, behaviour, diet, host-association, identification and compatibility cautions plus bottom-only source labels to the individual app entries.
- Screened the six accepted names against NEMBA List 10, MLRA Annexure 9 and Marine TOPS Notice 476/2017. No exact prohibited-list match was found. The existing CITES crosswalk for the current 34 invertebrate candidates records no exact or applicable higher-taxon match.
- Retained the MLRA Regulation 55(1) legal hold: ordinary home keeping remains NOT CHECKED YET pending DFFE clarification for imported, retail-sourced and captive-bred specimens.
- Full evidence and unresolved fields: research/catalogue/marine-crustaceans-batch-01.md.
- Next: pre-screen the remaining marine crustacean candidates (hermit crabs, other crabs, pistol shrimp and mantis shrimp) before adding any new catalogue identity.


## Municipal aquarium-keeping audit expansion — 30 December 2026

- Reviewed Mangaung's 2019 Keeping of Animals, Poultry and Bees By-law. Broad animal/pet definitions do not expressly classify fish; home-keeping status remains NOT CHECKED YET pending municipal interpretation.
- Reviewed Nelson Mandela Bay's 2010 animal-keeping/public-nuisance by-law. Section 4 requires permission for animals excluding pets; “pet” means a tame household animal, but fish are not named. Home-keeping status remains NOT CHECKED YET pending classification.
- Found a critical Buffalo City primary-law lead: the municipality's official by-law index lists a dedicated By-Law Relating to Aquarium, PN 93/2000, dated 3 April 2000, marked copy available for Greater East London. The text and current status/territorial application still need verification. The 2025/2026 IDP shows the proposed consolidated Municipal Health and Keeping of Animals by-law is still in public participation and is not treated as enacted.
- No municipal status was upgraded to YES, NO or PERMIT NEEDED from ambiguous definitions. Detailed evidence and sources: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Additional municipal aquarium-keeping audits”.

- Buffalo City source-status correction: official by-law index entry 10 lists Aquarium By-law PN 93/2000 (3 April 2000), Greater East London, with a tick meaning “Copy available”; it does not carry the index's separate old-by-law-review dot. The actual by-law text and subsequent amendments/repeal/current application have not yet been inspected. Keep home-keeping status NOT CHECKED YET. Obtain the actual PN 93/2000 copy from the Municipality and verify it against the Gazette. Evidence recorded in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md.

- Buffalo City follow-up: official document folder lists a Municipal Health By-Law dated 31 July 2023, but its PDF could not be accessed for review. The 2010 Environmental Health By-law has sections 19, 24 and 86 relevant to animal keeping and repeal; section 86 may affect PN 93/2000, but its application cannot be determined without both texts. Buffalo City fish/aquarium home status remains NOT CHECKED YET. Obtain PN 93/2000 and the complete 2023 Municipal Health By-Law, check amendments/repeal, and interpret whether aquarium fish are covered. Full analysis in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md.

## Marine crustacean research batch 02 — 30 December 2026

- Added ten new research-only marine crustacean entries after screening accepted names and aliases against NEMBA List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and current CITES Appendices.
- Batch contains three hermit crabs, four other crabs, two pistol shrimp and one mantis shrimp. No exact prohibited-list or current CITES match was found for these ten names.
- Applied species-specific research notes and caveats to the individual catalogue entries, including shell needs, anemone-host dependence, conditional reef compatibility, goby-symbiosis limits and the predatory nature of the peacock mantis shrimp.
- Home keeping remains NOT CHECKED YET for all ten pending DFFE clarification of MLRA Regulation 55(1) for marine invertebrates.
- Full notes and screening: research/catalogue/marine-crustaceans-batch-02.md; queue: research/catalogue/marine-crustaceans-queue.md.
- Continue the full marine crustacean inventory audit; this batch does not exhaust the category.

## Marine crustacean research batch 03 — 30 December 2026

- Added ten further marine crustacean research candidates after duplicate, accepted-name, extant-status and South African legal screening: *Calcinus elegans*, *Enoplometopus debelius*, *Enoplometopus occidentalis*, *Lysmata grabhami*, *Lysmata kuekenthali*, *Ancylomenes pedersoni*, *Hymenocera picta*, *Rhynchocinetes durbanensis*, *Saron marmoratus* and *Stenopus tenuirostris*.
- Applied species-specific notes to the individual catalogue entries, including shell competition, reef-lobster predation and territoriality, anemone-host dependence, starfish-specialist feeding, coral-polyp predation and species-complex/identification cautions.
- Screened before insertion against NEMBA List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026; no exact South African prohibited-list or current CITES match was found.
- *Stenopus zanzibaricus* was held outside the active catalogue because aquarium-trade identity can be confused with *Stenopus cf. zanzibaricus* and species-specific captive evidence is inconsistent.
- Home keeping remains NOT CHECKED YET for all ten pending DFFE clarification of MLRA Regulation 55(1) for marine invertebrates. Provincial/municipal and import/collection/trade checks remain separate.
- Full evidence: research/catalogue/marine-crustaceans-batch-03.md; queue: research/catalogue/marine-crustaceans-queue.md.
- The marine crustacean research queue now contains 34 active entries across four passes. Continue the remaining category audit; this is not a completed crustacean inventory.

## Marine crustacean batch 61 legal reconciliation — 30 December 2026

- Reconciled 12 active marine crustacean candidates: ten already in the repository were retrospectively checked; two further species were screened before insertion. *Dardanus pedunculatus* was screened but held outside the active catalogue because specialist aquarium references state it is not collected for the home aquarium trade.
- No exact NEMBA List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 or current CITES Appendix match was found. Reef lobsters in family Enoplometopidae are not the rock lobsters in the Annexure 9 family Palinuridae.
- DFFE states marine ornamental specimens intended for aquarium display require an import permit from its Fisheries Management branch. This does not settle home possession or domestic sale.
- Home keeping remains NOT CHECKED YET pending DFFE clarification of MLRA Regulation 55(1) for marine invertebrates.
- Full species and legal notes: research/catalogue/marine-crustaceans-batch-03.md; updated queue: research/catalogue/marine-crustaceans-queue.md.

## Marine crustacean batch 62 — 30 December 2026

- Added six further marine crustacean research candidates after duplicate, accepted-name, extant-status and South African legal screening: *Calcinus tibicen*, *Enoplometopus daumi*, *Stenopus pyrsonotus*, *Stenopus cyanoscelis*, *Lysmata boggessi* and *Lysmata seticaudata*.
- Applied individual notes on shell competition, reef-lobster predation, cave use and aggression among boxer shrimp, peppermint-shrimp trade misidentification, Aiptasia feeding uncertainty and Mediterranean-versus-tropical temperature uncertainty.
- Screened before insertion against NEMBA List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026; no exact South African prohibited-list or current CITES match was found.
- Corrected the prior batch 61 list: *Dardanus pedunculatus* was removed from active candidates because specialist aquarium references state it is not collected for the home aquarium trade. *Dardanus megistos* and *Stenopus scutellatus* remain active research candidates.
- Merged *Hymenocera elegans* as an alias of accepted *Hymenocera picta*, not a separate species.
- DFFE requires an import permit for marine ornamental specimens intended for aquarium display, including hobbyist aquaria. Home keeping remains NOT CHECKED YET pending DFFE clarification of MLRA Regulation 55(1) for marine invertebrates.
- The active marine crustacean research queue now contains 34 entries across four passes. Full evidence: research/catalogue/marine-crustaceans-batch-04.md.

## NEMBA List 9 candidate-list correction — 30 December 2026

- Removed Common Yabby (*Cherax destructor*, Category 1a), Redclaw Crayfish (*Cherax quadricarinatus*, Category 1b), Spiny-cheek Crayfish (*Faxonius limosus*, listed as *Orconectes limosus*, Category 1a), and Quilted Melania Snail (*Tarebia granifera*, Category 1b) from the active aquarium research-candidate list.
- Their legal status remains documented in the exclusion register for audit history. NEMBA possession exemptions for already-held specimens do not authorise import, acquisition, movement, breeding, sale or trade.
- Updated the regression test so these four identities cannot re-enter the candidate catalogue without deliberate legal review.
- Source: DFFE 2020 NEMBA List 9, Government Gazette 43726, pages 73–74.

## DFFE marine ornamental import guidance — 30 December 2026

- DFFE's current import and export guidance states that marine ornamental specimens intended for display in hobbyist or commercial aquaria require an import permit from Fisheries Management. CITES/TOPS permits are additional where applicable. This import requirement does not settle private home possession or domestic sale.
- Official guidance: https://www.dffe.gov.za/fim_rightspermit_importsexports.

## Marine crustacean legal reconciliation — 30 December 2026

- Confirmed that all 34 marine crustacean identities were already present in the authorised catalogue; no duplicate rows were added.
- Screened the 34 against NEMBA 2020 List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and the current CITES Appendices (valid from 5 March 2026). No exact NEMBA List 10, Annexure 9, Marine TOPS or CITES species match was identified. No applicable higher-taxon match was identified in the CITES review.
- Clarified that MLRA Annexure 9's rock-lobster prohibition is family Palinuridae; the catalogue's *Enoplometopus* reef lobsters are family Enoplometopidae and are not covered by that specific family entry.
- Retained the MLRA Regulation 55(1) home-possession legal hold for marine invertebrates: NOT CHECKED YET pending DFFE clarification.
- Corrected the research queue to show the actual 34 existing marine crustacean candidates and moved the next review to the 24 existing marine mollusc candidates.
- Full screen and candidate list: research/catalogue/marine-crustaceans-queue.md.

## Marine crustacean supplier batch 63 — deduplication and species research — 30 December 2026

- Retained six distinct, accepted aquarium-relevant marine crustaceans after species-level review: *Gnathophyllum americanum*, *Urocaridella antonbruunii*, *Alpheus armatus*, *Alpheus soror*, *Alpheus immaculatus* and *Petrolisthes galathinus*.
- Applied individual research notes covering echinoderm feeding and conflicting captive reports, cleaner-shrimp identity and diet, anemone-associated pistol shrimp, variable goby associations, and porcelain-crab filter feeding.
- Removed duplicate records for *Lysmata amboinensis*, *Lysmata debelius*, *Stenopus hispidus* and *Thor amboinensis*. Merged *Periclimenes brevicarpalis* into *Ancylocaris brevicarpalis* and *Neopetrolisthes ohshimai* into *Neopetrolisthes maculatus*.
- Held *Alpheus rubromaculatus* (not collected for home aquarium trade), *Alpheus ochrostriatus* (unaccepted/nomen nudum trade label) and *Tetralia nigrolineata* (obligate *Acropora* hard-coral host, listed under MLRA Annexure 9) outside the active catalogue.
- Reconciled the active marine crustacean count to 42 unique research-candidate records after Batch 64. These remain research-only; private home keeping is NOT CHECKED YET. One *Cambarellus diminutus* freshwater candidate remains separate with water-type and legal review pending.
- DFFE marine ornamental imports require a Fisheries Management import permit for aquarium display, including hobbyist aquaria. Home keeping remains NOT CHECKED YET pending Regulation 55(1) clarification.
- Full evidence: research/catalogue/marine-crustaceans-batch-05.md; queue: research/catalogue/marine-crustaceans-queue.md.

## Freshwater crayfish water-type and legal review — 30 December 2026

- Corrected the supplier typo “Cambarellus diminitus” to accepted *Cambarellus diminutus* and assigned Fresh Water. It is not included in the 40-species marine crustacean count.
- NEMBA List 9 (2020) exact-name screen found no match; current CITES Appendices found no exact name match. This does not establish private possession or import permission.
- Home keeping, import, provincial and municipal requirements remain NOT CHECKED YET. Do not release the crayfish or aquarium water into natural waterways.
- Full evidence: research/catalogue/freshwater-crustacean-review-01.md.

## Legal audit correction — unlisted alien freshwater crayfish — 30 December 2026

- Confirmed that Cherax destructor, Cherax quadricarinatus, Faxonius limosus (listed as Orconectes limosus) and Tarebia granifera are excluded from active aquarium candidates. For Category 1a/1b taxa, possession is exempted under the general 2020 table, but import, breeding, movement, trade/acquisition and release remain prohibited; the species-specific List 9 wording also prohibits catch-and-release for the named crayfish.
- Reviewed the separate Cambarellus diminutus freshwater candidate. It is not named in NEMBA List 9 or List 10, but it is an alien invertebrate. NEMBA section 65 and 2020 Notice 2 mean unlisted status alone does not authorise import or other restricted activities. No qualifying exemption or permit evidence is present in AA records.
- Removed Cambarellus diminutus from active research candidates and retained it in the legal hold register pending evidence of a section 65 permit or Notice 2 exemption.
- Corrected the active invertebrate count to 66: 26 molluscs and 40 marine crustaceans. The later mollusc additions already recorded in the repository are *Dolabella auricularia* (Batch 67), *Aplysia juliana* (Batch 68) and *Elysia crispata* (Batch 69). The separate freshwater crayfish remains held outside the active catalogue.
- Evidence: DFFE 2020 Alien and Invasive Species Lists, Notice 1 and Notice 2; NEMBA section 65. Detailed correction in docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md and research/catalogue/marine-crustaceans-queue.md.


## Buffalo City municipal aquarium audit — 2023 by-law text now reviewed — 30 December 2026

- Corrected the earlier evidence gap: the Buffalo City Municipal Health Services By-law, 2017 was promulgated in Eastern Cape Provincial Gazette 4949, Notice 101, on 10 July 2023; its official Gazette text has now been reviewed.
- Section 11 repeals other by-laws only insofar as they conflict with this by-law in its area of operation. It does not expressly repeal every earlier by-law. Whether it affects the dedicated Aquarium By-law PN 93/2000 cannot be decided without that by-law's text.
- Section 114 defines “animal” by listing livestock, rabbits, reptiles, insects and wild animals; “pet” includes domestic animals, reptiles, insects, birds and poultry. Fish are not expressly named. “Wild animal” covers species not generally domesticated, including indigenous South African animals, leaving uncertainty for ornamental aquarium fish.
- Section 115(3) restricts keeping an animal other than an approved pet on an erf in a proclaimed township, subject to its wording and exceptions. It does not expressly classify aquarium fish.
- **Buffalo City / Greater East London home aquarium status remains NOT CHECKED YET.** Do not infer YES, NO or PERMIT NEEDED from the definitions. The next required evidence is the actual Aquarium By-law PN 93/2000, its amendments and territorial application, followed by comparison with the 2023 conflict-only repeal provision.
- Full analysis and sources: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Buffalo City — 2023 Municipal Health Services By-law review”.
- Primary Gazette: https://gpwonline.sharepoint.com/sites/gpw-web/Shared%20Documents/Provincial/2021-2024/4949%2010-07%20ECape.pdf. Verified transcription: https://getlawed.co.za/law/bylaws/buffalo-city-metropolitan-municipality-municipal-health-services-by-law-2017/.


## Buffalo City PN 93/2000 — targeted public-source retrieval completed — 30 December 2026

- Searched Buffalo City's official website, public indexed documents and available Eastern Cape Gazette repositories for the exact Aquarium By-law PN 93/2000, dated 3 April 2000.
- The official municipal index confirms entry 10, “By-Law Relating to Aquarium”, PN 93/2000, territorial note Greater East London, with a tick meaning a copy is available. The actual by-law text was not located in the public search results; the index cannot substitute for the instrument.
- The 2023 Municipal Health Services By-law section 11 repeals other by-laws only insofar as they conflict. Without PN 93/2000, its continuing force and any conflict cannot be determined.
- **Home aquarium status remains NOT CHECKED YET.** No ban, permit requirement or exemption is inferred.
- Next evidence step: request the complete PN 93/2000, amendments/repeal notices and current territorial application from Buffalo City. Official route: customercare@buffalocity.gov.za; Environmental Health Services East London 043 705 2901 / 2907; customer care 043 722 0660 / 086 111 3017.
- Full retrieval record and source links: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Buffalo City PN 93/2000 — public-source retrieval attempt”.


## Municipal aquarium audit — Mangaung and Nelson Mandela Bay primary-text recheck — 30 December 2026

- **Mangaung:** Rechecked the official 2019 rationalised Keeping of Animals, Poultry and Bees By-law (Provincial Notice 48 of 2019). It amended the 2016 version and is applicable throughout Mangaung. “Animal” includes other wild or exotic animals; “pet” includes a domesticated or other animal lawfully kept as a pet, but fish are not expressly named. Section 73(3) restricts keeping animals other than approved pets on proclaimed-township erven and limits pets to three; section 54 governs permits required elsewhere in the by-law. No fish-specific permit provision was found. The classification of aquarium fish as approved pets versus wild/exotic animals remains unresolved. **Home aquarium status: NOT CHECKED YET.**
- **Nelson Mandela Bay:** Cross-checked the 2010 animal-keeping by-law against the separate 2010 Municipal Health By-law. Section 4(1) of the animal-keeping by-law requires written permission for animals excluding pets; “pet” means a tame household animal and does not expressly name fish. The Municipal Health By-law sections 6–7 expressly cover fish and crustaceans and prohibit keeping them in a way that creates a municipal health nuisance, but do not settle the section 4 pet/permit classification. **Home aquarium status: NOT CHECKED YET for permit classification; nuisance controls apply.**
- No unsupported YES/NO/PERMIT NEEDED classification assigned. Written municipal interpretations remain the next evidence step.
- Full clauses, caveats and official source links: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Mangaung — 2019 operative animal-keeping by-law…” and “Nelson Mandela Bay — cross-check…”.


## Mpumalanga exotic aquarium crustaceans — statutory conflict recorded — 30 December 2026

- Rechecked Act 10 of 1998, section 1, sections 34–35 and Schedules 6–7.
- Schedule 6 names all exotic crustacean species under section 34, but section 34's “exotic animal” trigger is defined as a live vertebrate excluding fish. The Act's “fish” definition includes aquatic fauna generally, excluding mammals and birds, which may include aquatic crustaceans.
- Section 35/Schedule 7 applies to listed invertebrates; Schedule 7 lists specified baboon spiders, not crustaceans.
- This creates an unresolved statutory mismatch. **Mpumalanga exotic aquarium crustacean home keeping: NOT CHECKED YET.** Written interpretation required; do not mark permit-needed or exempt from the text alone.
- Full reasoning and source links: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Mpumalanga — exotic crustaceans: statutory definition conflict isolated”.


## Free State axolotl — provincial import versus home-possession distinction clarified — 30 December 2026

- Section 16 of Nature Conservation Ordinance 8 of 1969 requires a permit to import an exotic animal into the Free State, including an axolotl brought from another province.
- Section 19(1)(b) applies the captivity/possession and transaction permit requirement only to exotic animals listed in Schedule 4. The Schedule 4 text reviewed does not list newts, salamanders or axolotls.
- Section 14(1) concerns “wild animals”; the Ordinance's definition excludes species whose habitat is outside South Africa, so it does not appear to govern the exotic axolotl.
- Provincial result: import permit needed; no separate section 19 captivity permit identified for an axolotl already lawfully in the province. This does not clear NEMBA, lawful source, municipal rules or later Gazette changes. Overall home keeping remains NOT CHECKED YET pending those separate checks.
- Full analysis: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Free State — axolotl provincial permit distinction clarified”.


## Aquarium-only legal audit boundary and stopping point — 30 December 2026

- Scope is now explicitly limited to aquarium fish, aquarium invertebrates (shrimp, crayfish, crabs, snails and other molluscs), and aquatic plants. Amphibians, spiders and other non-aquarium animals are excluded from the remaining audit and must not delay additions.
- Latest public-source recheck found no later amendment to MLRA Regulations 24 or 55 in the DFFE material reviewed. Regulation 24(1)(a) retains broad aquarium-fish permit wording; applicability to ordinary retail/captive-bred marine fish remains NOT CHECKED YET pending DFFE interpretation. Regulation 55(1) retains broad marine-invertebrate possession wording; private aquarium permit route remains NOT CHECKED YET.
- Marine ornamental imports for aquarium display require DFFE Fisheries Management import authorisation, including hobbyist aquaria; this does not by itself settle home possession or domestic sale.
- Public-source work is stopped at the current evidence limit. Outstanding aquarium-only blockers: Buffalo City PN 93/2000 actual text; written municipal classification answers (Mangaung, Nelson Mandela Bay, Buffalo City and Ekurhuleni); Free State Regulation 12 incorporated freshwater-fish list; Limpopo section 57(1)(c) species list; Mpumalanga Schedule 6 crustacean interpretation; DFFE interpretations of MLRA Regulations 24(1)(a) and 55(1).
- Resume catalogue additions now, screening every batch against prohibited/excluded lists before insertion. Keep unresolved taxa on hold; do not delay unrelated aquarium additions for amphibian/spider checks.
- Full details and sources: docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md, “Aquarium-only legal audit boundary and final public-source recheck”.


## Buffalo City aquarium by-law — primary-text and repeal check — 30 December 2026

- The official Buffalo City by-law index lists “By-Law Relating to Aquarium”, Provincial Notice 93 of 2000, dated 3 April 2000, with a copy marked available and a territorial note of “Greater East London”. This does not prove coverage across the whole current metropolitan area. The actual PN 93/2000 text remains unrecovered.
- The operative Environmental Health By-law was promulgated in Provincial Gazette Extraordinary 2459 on 22 October 2010. Chapter 3, section 19 defines “animal” to include indigenous and other wild or exotic animals but does not expressly name fish or aquatic invertebrates. “Pet” is defined as a domestic animal, bird or poultry kept for companionship or amusement. Section 24 requires written Council permission to keep an animal other than an approved pet on a proclaimed-township erf or other designated area.
- Section 86 repeals earlier municipal by-laws only where they pertain to a matter regulated by the 2010 by-law. It does not name PN 93/2000. Without the 2000 text, it is unresolved whether the specific aquarium by-law is wholly or partly displaced, and whether the 2010 animal/pet definitions and section 24 apply to aquarium fish or invertebrates.
- The 2010 by-law's general health-nuisance provisions still apply, but do not establish a fish-specific permit. The 2025/2026 consolidated municipal health/animal-keeping proposal remains public-participation material, not enacted law.
- **Buffalo City / Greater East London aquarium home keeping: NOT CHECKED YET.** Do not infer a ban, permit requirement or exemption. Obtain PN 93/2000 and written municipal confirmation of territorial reach and interaction with the 2010 by-law.
- Sources: official Buffalo City by-law index item 10 (PN 93/2000): https://www.buffalocity.gov.za/CM/uploads/documents/8953223440797.pdf; Environmental Health By-law, Gazette 2459, 22 October 2010: https://www.saflii.org/za/gaz/ZAECPrGaz/2010/183.pdf.


### Provincial aquarium-law audit — 30 December 2026

A nine-province legal research snapshot has been added at `research/legal/SA_PROVINCIAL_AQUARIUM_LEGAL_AUDIT_2026-12-30.md`. It separates possession from import, transport, buying, selling and release; records the Free State and Limpopo missing Gazette lists, the Mpumalanga crustacean definition conflict, the Northern Cape Schedule 5/section 43 interaction, and outstanding amendment/municipal checks. This is a research register, not legal clearance. Keep affected species at **NOT CHECKED YET** until the relevant species, schedule and activity are reconciled.

## Research batch-size update — 31 December 2026

The owner has increased the default working batch size to **15 items per batch**, effective immediately for all ongoing and future catalogue expansion work (marine fish, freshwater fish, brackish fish, freshwater invertebrates and aquatic plants). Prepare and process 15 eligible unique candidate identities per batch where 15 remain available. If fewer than 15 eligible items remain, process the remainder and state the actual count.

This is a working batch-size target, not permission to lower research quality or bypass screening. Before any candidate is added, screen it against the current prohibited/excluded-species lists, accepted taxonomy and synonyms, existing catalogue identities/aliases, extant status, aquarium suitability and applicable South African legal schedules. Hold uncertain, prohibited, extinct, duplicate or unsuitable candidates out of additions and record the reason. Never pad a batch with unverified or out-of-scope entries. Existing batches are not to be rewritten merely to reach 15; apply the new size to the next unprocessed batch.


## Freshwater fish research batch 91 — reconciled to 15 items

Batch 91 contains 15 unique Freshwater-only fish: Glowlight Danio, Three-spot Gourami, Bolivian Ram, Cockatoo Cichlid, Discus, Yellow Lab Cichlid, Electric Blue Hap, Demasoni Cichlid, Red Zebra Cichlid, Masked Julie, Multis Shell Dweller Cichlid, Golden Wonder Killifish, Odessa Barb, Checkered Barb and Red Wolf Fish. The existing Glowlight Danio entry was retained and 14 additional fish were added; Croaking Gourami was held out of this batch to avoid a conflicting Batch 91 record. Green Neon Tetra remains the separate Batch 92 candidate. The canonical fish inventory is 914 unique fish (900 before the 14 additions). Freshwater assignments: 843; Brackish: 127; Marine: 103; overlapping memberships: 1,073. These remain research candidates, not completed profiles or legal approvals. Image review, CITES status, provenance and province-specific legal checks remain separate gates.


## 2027-01-01 — Pleco audit continuation

- Corrected L089 from **Purus Bristlenose** to **Honeycomb-patterned Ancistrus**. Specialist Ancistrus.at identifies LDA93 as the Purus Bristlenose and warns that LDA93 has sometimes been misidentified as L089. The app now keeps the two records distinct and routes the Purus aliases to LDA93.
- L089's exact collection locality is now marked uncertain; Manaus export is supported, while the older Purus attribution is not treated as definitive.
- Corrected LDA50 to **Unplaced Hypostominae (LDA50)**. No reviewed source supports the previous Mazaruni locality or an established English common name.
- L439/L491 remain separate pending comparative diagnosis despite a DATZ summary calling them highly likely identical; both are recorded from the Rio Jauaperi and Welsfans notes a spotting difference.
- L446/L447 remain separate: DATZ 11/2010 records different bycatch associations. L446 is “Villavicencio III”; no established English common name was found for L447.
- Updated the live catalogue source, research profile, image backlog, reference notes and regression checks. Deployment verification is pending.


## 2027-01-01 — L224/L388 confirmed identity merge

- Research confirmed L224 and L388 are both records of *Hypostomus latirostris*. The 2018 redescription cites both L-number photographs; L-Welse explicitly identifies L388 as *H. latirostris*.
- Merged L388 into the L224 canonical record. The app now displays **Cuiabá Hypostomus (L224 / L388)**, scientific name *Hypostomus latirostris*, and searches both codes. Removed the duplicate L388 catalogue row, separate profile, and duplicate image slot.
- L389 remains separate because its possible *Hypostomus renestoi* relationship is unresolved. L233 remains separate as *H. fuscomaculatus*.
- Inventory change: **927 → 926** total canonical fish; pleco listings **523 → 522**. Freshwater assignments **856 → 855**; total habitat memberships **1086 → 1085**. The freshwater-primary count decreases **771 → 770**.
- Updated the register, runtime alias map, L224 profile, image backlog, references and regression tests. Deployment verification is pending.


## 2027-01-01 — L152 common-name disambiguation

- Corrected the public title to **Orinoco Pinecone Pleco (L152)** using the specialist L152 record from the Río Apure, Venezuela. “Pineapple Pleco” remains a search alias only.
- Kept L152 separate from L095 (Demini/Rio Negro form) and from L197/L269 (*Spectracanthicus* trade forms). Shared hobby labels are not evidence of shared species identity.
- Updated the active register, app alias map, image backlog, references and regression coverage. No inventory-count change.


## 2027-01-01 — Tropical Fish & Aquariums pleco cross-check batch 01

- Applied the site's dedicated care guides to the existing L142, L270 and L260 profile records; no fish listings or photo slots were added.
- **L142 / LDA33:** the site reports 15–18 cm (exceptional fish about 20 cm), 40 US gallons minimum / 55 gallons preferred, and 26–30°C. Existing specialist sources report about 25 cm and a 120 × 45 cm base, with a higher temperature range in Seriously Fish. These conflicts remain visible; AA retains the larger specialist footprint as the conservative planning baseline. L142 remains distinct from L201 and other white-spotted Hypancistrus.
- **L270:** the site reports 9–10 cm, 20 US gallons for one fish / 40 gallons for a small group, 26–29°C and a meaty-food-preferring omnivore diet. Specialist sources report 10–14 cm and 80–100 cm aquarium lengths. AA retains the larger footprint for group planning and records the size disagreement.
- **L260:** added the current care-sheet findings to the existing research-pending profile: 8–10 cm, 20 US gallons for one fish, 29 gallons for a small group, cave-per-fish guidance and a meaty/invertebrate-led diet. The same site's older 2024 article gives 24–27°C, conflicting with its current 26–30°C sheet; temperature remains unresolved pending specialist corroboration.
- Site care guides are supporting evidence, not authority. No tank-volume recommendation was copied without checking footprint, adult size, group size and species behaviour. No unsupported lifespan, sex ratio, breeding schedule or exact feeding ration was promoted to confirmed status.
- Profile source commit: `2312cfb2446782de96dffe7b731ca1297231c716`. Deployment and regression verification pending.


## 2027-01-01 — Tropical Fish & Aquariums barb comparison batch 02

- Compared the TF&A barb-family guide and species sheets against the current AA fish inventory.
- Added seven missing freshwater species: Arulius Barb (*Dawkinsia arulius*), Tambraparnie Barb (*D. tambraparniei*), Gold Barb (*Barbodes semifasciolatus*), Silver Barb (*Barbonymus gonionotus*), Tinfoil Barb (*B. schwanenfeldii*), Snakeskin Barb (*Desmopuntius rhomboocellatus*) and Spanner Barb (*Striuntius lateristriga*). Black Ruby Barb and Denison Barb remain held out under AA's earlier conservation review.
- Enriched the existing Checkered Barb and Rosy Barb research profiles with TF&A and specialist-source comparisons.
- Applied TF&A's group-level feeding, shoaling, breeding, compatibility and setup findings to the 15 distinct active barb species in the comparison.
- Kept Green Tiger Barb as a colour form of the existing Tiger Barb entry. Kept true *Dawkinsia arulius* separate from *D. tambraparniei*, which is often traded under the same “Arulius Barb” name. Kept Denison and Spanner taxonomy aligned to the current specialist placements while retaining TF&A's alternative combinations as synonyms/references.
- Used conservative adult aquarium footprints for the large Silver and Tinfoil Barbs; do not treat small juvenile trade sizes or volume-only estimates as adequate adult guidance.
- Full comparison notes: `research/catalogue/fish/TFA_BARBS_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums danio, rasbora and minnow comparison batch 03

- Compared all 30 entries in the TF&A Danio, Rasbora and Minnow family guide with the current AA freshwater inventory.
- Added 14 missing species: Giant Danio (*Devario malabaricus*), Striped Devario (*D. aequipinnatus*), Kyathit Danio (*Danio kyathit*), Fireline Danio (*Devario sondhii*), Hengeli Rasbora (*Trigonostigma hengeli*), Strawberry Rasbora (*Boraras naevus*), Exclamation Point Rasbora (*B. urophthalmoides*), Kubotai Rasbora (*Microdevario kubotai*), Red-line Rasbora (*Trigonopoma pauciperforatum*), Red-tail Rasbora (*Rasbora borapetensis*), Brilliant Rasbora (*R. einthovenii*), Scissortail Rasbora (*R. trilineata*), Clown Rasbora (*R. kalochroma*) and Rosy Red Minnow (*Pimephales promelas*).
- Applied TF&A family-level guidance to 26 active danio, rasbora and minnow profiles.
- Kept *Sundadanio axelrodi*, *Brevibora dorsiocellata* and *Sawbwa resplendens* out of the active catalogue under earlier AA conservation reviews.
- Corrected the Giant Danio trade identity: the common aquarium Giant Danio is *Devario malabaricus*; true *D. aequipinnatus* is kept as a separate Striped Devario record. Leopard and Fluorescent Danio remain *Danio rerio* forms; Emerald Dwarf Rasbora remains *Danio erythromicron* under Danios.
- Recorded the TF&A Exclamation Point Rasbora link mismatch and the ambiguous Glowlight Rasbora trade name; species-specific values are not copied across different species.
- Full comparison notes: `research/catalogue/fish/TFA_DANIO_RASBORA_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums freshwater invertebrate comparison batch 04

- Compared the 20-species TF&A invertebrate overview against AA's research-candidate catalogue. All 20 have matching AA entries; no duplicate records were created.
- Extended the app's catalogue research mapping so the general invertebrate findings appear directly in every invertebrate research-candidate detail: stable cycled water, gradual acclimation, species-specific GH/KH and mineral needs, copper avoidance, feeding by guild, predation/compatibility and secure lids.
- Retained species-level cross-checks for shrimp, snails, crabs, crayfish and clams. Important distinctions include Amano larval brackish development, nerite eggs not hatching in freshwater, filter-feeder food/current needs, semi-terrestrial vampire crabs, and the brackish/semi-land Red Claw Crab.
- Preserved AA's Mystery Snail identification as *Pomacea diffusa* rather than copying TF&A's *P. bridgesii* label; kept Tylomelania and Geosesarma trade groups provisional where species identity varies.
- Full comparison: `research/catalogue/invertebrates/TFA_INVERTEBRATE_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums rainbowfish and blue-eye comparison batch 05

- Compared the 18 TF&A rainbowfish/blue-eye table entries and its additional Iranian Red Rainbowfish guide against AA's current freshwater inventory.
- Added six missing species: Forktail Blue-eye (*Pseudomugil furcatus*), Kamaka Rainbowfish (*Melanotaenia kamaka*), Australian Rainbowfish (*M. fluviatilis*), Emerald Rainbowfish (*M. splendida*), Banded Rainbowfish (*M. trifasciata*) and Parkinsoni Rainbowfish (*M. parkinsoni*).
- Applied TF&A family-level setup, shoaling, feeding, breeding, hybridisation and compatibility findings to ten active AA rainbowfish/blue-eye profiles.
- Kept Red Neon Blue-eye, Paskai, Celebes, Yellow, Madagascar, Millennium and Red Rainbowfish out of the active catalogue following conservation review. Iranian Red remains unresolved because its trade identity is unclear. The generic Pseudomugil row was not treated as a species.
- Kept Australian Rainbowfish (*M. fluviatilis*) separate from *M. duboulayi*; kept former *M. splendida inornata* within *M. splendida*; recorded locality-form and hybridisation cautions for *M. splendida* and *M. trifasciata*.
- Full comparison: `research/catalogue/fish/TFA_RAINBOWFISH_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums killifish and ricefish comparison batch 06

- Compared the ten TF&A killifish guide entries plus the Nothobranchius genus guide and species explicitly named within it.
- Added five missing species: Medaka (*Oryzias latipes*), Lyretail Killifish (*Aphyosemion australe*), Variable Lampeye (*Procatopus similis*), Turquoise Killifish (*Nothobranchius furzeri*) and Bluefin Notho (*N. rachovii*).
- Applied group-level TF&A guidance to nine active AA killifish, lampeye and ricefish profiles.
- Kept Medaka under Ricefish, not Killifish; kept *Procatopus similis* as a lampeye; kept annual Nothobranchius peat incubation separate from plant/mop spawning.
- Blue Gularis (*Fundulopanchax sjoestedti*) and Redtail Notho (*Nothobranchius guentheri*) remain held out following conservation review.
- Recorded the N. furzeri lifespan disagreement between TF&A and FishBase rather than averaging it.
- Full comparison: `research/catalogue/fish/TFA_KILLIFISH_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums dwarf cichlid comparison batch 07

- Compared all eight TF&A dwarf-cichlid guide entries with AA's freshwater cichlid inventory.
- Added two missing species: German Blue Ram (*Mikrogeophagus ramirezi*) and Curviceps / Flag Acara (*Laetacara curviceps*).
- Applied TF&A group-level water, tank footprint, social, feeding, breeding and compatibility findings to eight active dwarf cichlid profiles.
- Kept the Apistogramma genus guide as a group reference, not a generic species record. Kept German Blue, Electric Blue, Gold, long-fin and Balloon Rams as forms of one *M. ramirezi* species.
- Preserved differences between German Ram, Bolivian Ram, Apistogramma, Kribensis and Curviceps water needs and breeding behaviour.
- Full comparison: `research/catalogue/fish/TFA_DWARF_CICHLID_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums African cichlid comparison batch 08

- Compared TF&A's African cichlid guide and linked species entries with AA's freshwater inventory and specialist taxonomy/conservation evidence.
- Added ten eligible missing species: Kenyi (*Maylandia lombardoi*), Livingstoni (*Nimbochromis livingstonii*), Three-spot Jewel (*Rubricatochromis bimaculatus*), Auratus (*Melanochromis auratus*), Cobalt Blue Zebra (*Maylandia callainos*), Pindani (*Chindongo socolofi*), Red Empress (*Protomelas taeniolatus*), Afra (*Cynotilapia afra*), Johanni (*Pseudotropheus johannii*) and Blue Zebra (*Maylandia zebra*).
- Red Zebra (*Maylandia estherae*) was already in AA; its research profile was enriched without creating a duplicate.
- Applied group-level TF&A findings to 17 active African cichlid profiles, distinguishing Malawi mbuna, Malawi haps/peacocks and West African river cichlids.
- Kept Blue Dolphin (*Cyrtocara moorii*, Vulnerable), Demasoni (*Chindongo demasoni*, Vulnerable), Maingano (*Pseudotropheus cyaneorhabdos*, Critically Endangered), Spothead Hap (*Nimbochromis fuscotaeniatus*, Vulnerable), Yellow Peacock (*Aulonocara baenschi*, Critically Endangered), Obliquidens (current specialist taxonomy maps TF&A's label to Critically Endangered *Haplochromis latifasciatus*) and Menarambo (*Paretroplus menarambo*, Endangered) out of the active catalogue.
- Corrected older scientific combinations for *Maylandia*, *Chindongo*, *Pseudotropheus* and *Rubricatochromis*; kept the generic Peacock guide and OB hybrid from becoming duplicate species records.
- Full comparison: `research/catalogue/fish/TFA_AFRICAN_CICHLID_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums South American cichlid comparison batch 09

- Compared TF&A's South American cichlid family guide and species pages with AA's current inventory and specialist references.
- Added eight distinct species: Cupid Cichlid (*Biotodoma cupido*), Festivum (*Mesonauta festivus*), Banded Severum (*Heros severus*), Efasciatus Severum (*Heros efasciatus*), Uaru (*Uaru amphiacanthoides*), Chocolate Cichlid (*Hypselecara temporalis*), Green Terror (*Andinoacara rivulatus*) and Lyretail Checkerboard Cichlid (*Dicrossus filamentosus*).
- Kept existing Keyhole, Blue Acara, Oscar and Red Terror records; Electric Blue Acara remains a colour-form alias of *Andinoacara pulcher*.
- Applied family-level care findings to existing South American cichlid profiles, keeping eartheater sand-feeding, soft-water needs, large adult footprints, varied diets and species-specific breeding separate.
- Kept Peacock Bass (*Cichla ocellaris*) out of the active home-aquarium catalogue because TF&A itself describes it as a public-aquarium/huge-custom-system fish. Did not create generic *Crenicichla* or *Geophagus* species records from genus-level guides.
- Corrected TF&A's Severum taxonomic conflation: current sources recognise *Heros severus* and *H. efasciatus* as distinct; AA now keeps them separate. Flagged the common-name identity issue.
- Full comparison and source disagreements: `research/catalogue/fish/TFA_SOUTH_AMERICAN_CICHLID_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums Central American cichlid comparison batch 10

- Compared TF&A's Central American cichlid family guide and linked species/hybrid guides with AA's inventory and specialist sources.
- Added 12 distinct species: Convict (*Amatitlania nigrofasciata*), Firemouth (*Thorichthys meeki*), Salvini (*Trichromis salvini*), Texas (*Herichthys cyanoguttatus*), Redhead (*Vieja melanurus*), Midas (*Amphilophus citrinellus*), Jaguar (*Parachromis managuensis*), Sajica (*Amatitlania sajica*), Dovii (*Parachromis dovii*), Green Guapote (*Mayaheros beani*), Umbee (*Kronoheros umbrifer*) and Cuban Cichlid (*Nandopsis tetracanthus*).
- Added four separate hybrid trade-form research profiles: Flowerhorn, Blood Parrot, Blood Dragon and Macaw. They are explicitly not species and have no invented binomials.
- Kept existing Rainbow Cichlid, Jack Dempsey and Nicaraguan Cichlid records; Electric Blue Jack Dempsey remains a line-bred *Rocio octofasciata* form.
- Kept Midas separate from Red Devil, Green Guapote separate from Dovii, and Redhead's older *Vieja synspila* trade name as an alias.
- Applied family-level findings to existing records, including pair aggression, substrate spawning, species-specific diets, large adult footprints, shrimp predation and hybrid identity cautions.
- Cuban Cichlid and Green Guapote remain Freshwater-only catalogue assignments with brackish-compatible habitat notes; no overlapping water-type category was added.
- Full comparison: `research/catalogue/fish/TFA_CENTRAL_AMERICAN_CICHLID_CROSSCHECK_2027-01-01.md`.


## 2027-01-01 — Tropical Fish & Aquariums dwarf cichlid comparison batch 11

- Compared TF&A's Dwarf Cichlid and Apistogramma guides with AA's current freshwater inventory and Seriously Fish species profiles.
- Added six missing species: Borelli's Apisto (*Apistogramma borellii*), Macmaster's Dwarf Cichlid (*A. macmasteri*), Hongslo's Dwarf Cichlid (*A. hongsloi*), Inca Dwarf Cichlid (*A. baenschi*), Panda Apisto (*A. nijsseni*) and Three-striped Apisto (*A. trifasciata*).
- Existing German Blue Ram, Bolivian Ram, Cockatoo, Agassiz's, Panduro, Viejita, Kribensis and Curviceps records were retained; no duplicates were created.
- Applied species-specific temperature, pH and hardness ranges, A-number/locality identity cautions, cave-spawning behaviour, female brood defence, fine-sand/leaf-litter layouts, feeding competition and shrimp predation notes to the relevant existing profiles.
- Generic Apistogramma spp. and Dwarf Cichlid pages remain group guides, not additional species records.
- Full comparison: `research/catalogue/fish/TFA_DWARF_CICHLID_CROSSCHECK_2027-01-01.md`.

## 2027-01-02 — Tropical Fish & Aquariums freshwater snail comparison

- Compared all 11 species/trade-group rows on TF&A's freshwater snail guide against AA's current canonical invertebrate research candidates.
- Confirmed exact AA coverage for *Physella acuta*, *Vittina natalensis*, *Planorbella duryi*, *Anentome helena*, *Melanoides tuberculata*, *Asolene spixii*, *Pomacea diffusa*, *Lymnaea stagnalis* and *Cipangopaludina japonica*; existing provisional Tylomelania records cover the rabbit-snail genus group.
- Did not create a generic *Pomacea* species entry from TF&A's genus-only Apple Snail row, and retained AA's researched *P. diffusa* identity rather than adopting TF&A's conflicting *P. bridgesii* label.
- Applied additional profile notes for bladder-snail food-driven population growth, nerite algae starvation and larval salinity, Assassin Snail predation on small ornamental snails, and Malaysian Trumpet Snail livebearing reproduction.
- Existing shared invertebrate baseline remains applied to the app; species-specific water ranges are not overwritten by TF&A's single-source editorial table.
- Full comparison: `research/catalogue/invertebrates/TFA_FRESHWATER_SNAIL_CROSSCHECK_2027-01-02.md`.


## Sex-specific size and identification audit — 2 January 2027

- Confirmed that verified male/female size differences and visible sexual dimorphism belong in both **Identification** and **Adult size** where supported by species-specific evidence.
- Added a concise Corydoradinae sex-identification note to the Identification section of Corydoradinae profiles: mature females are generally broader/deeper-bodied and often somewhat larger; species-level variation and additional characters must be checked individually.
- Updated the profile renderer so supported Corydoradinae sex-difference notes are no longer stripped as if they were unverified claims.
- Added Goldie Pleco L014 to the renderer's species-specific verified-sex-difference exception based on specialist documentation; this is not a genus-wide pleco rule.
- Explicitly rejected a blanket claim that all male plecos are larger. Record species-specific differences such as head profile and odontode development only when sourced; publish separate male/female lengths only where comparable measurements exist.
- Full audit and evidence: `research/catalogue/fish/SEX_SPECIFIC_SIZE_AND_IDENTIFICATION_AUDIT_2027-01-02.md`.


## 2027-01-02 — Gold Nugget Pleco L-number alias correction

- Applied the Tropical Fish & Aquariums glossary cross-check to the existing Gold Nugget Pleco record; added **L081** as a searchable alias alongside L018, L085, L177 and LDA060.
- Cross-checked the L081 assignment against current specialist references, including Seriously Fish and ScotCat, which identify it as *Baryancistrus xanthellus*. Older hobby references differ on whether L081 should remain a provisional small-spot form, so the historical disagreement is retained in the internal reference note.
- Updated the runtime alias map and catalogue-population regression expectation. No new fish record or duplicate was created; all five identifiers resolve to the existing Gold Nugget Pleco entry.


## 2027-01-02 — Gold Nugget Pleco full-profile completion

- Completed the previously identification-only `pleco-l018` research profile as a full 12-section species dossier, using the Tropical Fish & Aquariums guide/care sheet, Seriously Fish, the 2011 original description, FishBase, Welsfans locality records, Eschmeyer’s Catalog of Fishes, Wikipedia as a secondary cross-check, and the 2025 reproductive research paper.
- Applied species identity and searchable identifiers: *Baryancistrus xanthellus*; L018, L081, L085 and L177, with LDA060 kept explicitly as a separate identifier system. No duplicate fish record created.
- Completed adult size and SL/TL distinctions, aquarium footprint/volume comparison, origin and rapids habitat, water parameters with source conflicts preserved, current/oxygen/filtration, substrate and caves, social behaviour, tankmate cautions, diet, detailed feeding practice, lifespan, sex differences, breeding evidence/unknowns, conservation note, South African legal-status caveat and unresolved evidence list.
- Conflicts were not flattened: TFA’s 15–20 cm typical size is distinguished from the 2011 sample maximum of 224.1 mm SL and FishBase’s 29.7 cm TL; the 208 L TFA tank figure is distinguished from the larger specialist footprint guidance; breeding is marked as exceptionally poorly documented rather than inventing egg counts or fry schedules.
- Profile content is assigned once to its appropriate field; the feeding list holds operational frequency/portion/access/cleanup/signs, while the diet field holds natural diet and overall nutrition. No duplicate catalogue row, water assignment or photo clearance was added.
- Commit: `291de622d966eb12445cc52d68173ae9cb4a1f80`. Deployment and production checks pending.


## Pleco identity audit — L027 versus L488 — 2 January 2027

- Kept **Royal Pleco locality group L027** and **Aripuanã Royal Panaque L488** as separate catalogue identities; L488 is not an L027 alias.
- L-Welse records L488 as *Panaque* sp. from the Rio Aripuanã and describes diagnostic dentition differences from the *P. armbrusteri* locality forms. Welsfans classifies it more cautiously as *Panaque cf. armbrusteri*. The app retains the provisional identification and records the disagreement rather than forcing a species-level decision.
- L027 remains a locality-coded group. The formally described *Panaque armbrusteri* is associated with the Tapajós population; other L027-labelled river forms remain qualified as *cf.* where the evidence does not establish conspecificity.
- Size evidence for the L027 group and L488 differs (including 40 cm versus 60 cm reports for L488). Keep the maximum-size field qualified by source and measurement basis; do not treat a retailer's 35 cm figure as a verified group-wide maximum.
- Full source comparison and URLs are recorded in `research/catalogue/references/pleco-l-number-reference.md`.


## Pleco identity audit — Hypancistrus L454 / L474 / L527 — 2 January 2027

- Kept L454 (Atabapo), L474 (Cinaruco/Sinaruco) and L527 (Vaupés near Mitú) as separate locality-specific catalogue records; none is an alias of another.
- L454 and L474 are treated by specialist sources as forms in the *Hypancistrus debilittera* complex, but have different locality, size and diagnostic tooth/eye traits. Similar forms can hybridise, so breeding lineages should remain separate.
- L527 is a distinct Vaupés record; available evidence does not establish that it is conspecific with L454/L474. Its breeding status remains unknown.
- Welsfans gives approximate total lengths of 13 cm (L454), 11 cm (L474) and 10 cm (L527), with suggested aquarium lengths of 80 cm, 60 cm and 60 cm respectively. Catfish Codex gives some different/less consistent size estimates for L474; retain source distinctions.
- Detailed source notes and URLs are recorded in `research/catalogue/references/pleco-l-number-reference.md`.


## Pleco identity audit — L163 versus L424 — 2 January 2027

- Kept **Big Spot Peckoltia L163** and **Portel Peckoltia L424** as separate records. Both are associated with the Rio do Pará near Portel and are provisionally compared with *Ancistomus feldbergae*, but specialist references only flag them as possibly identical; no definitive synonymy was found.
- L-Welse describes distinct pattern traits and provides cave-spawning notes for L424. Seriously Fish treats L163 as undescribed *Ancistomus* sp. and warns about confusion with the Xingu L013 form.
- The app retains qualified *Ancistomus cf. feldbergae* labels rather than asserting the described Xingu species. Source-specific size differences (L163 110 mm SL vs about 15 cm TL; L424 about 20 cm TL) are preserved.
- Full source notes are in `research/catalogue/references/pleco-l-number-reference.md`.



## Pleco identity audit — L294, L426/LDA31 and L102/L501 — 2 January 2027

- Verified existing L240/L241 as one Orinoco Vampire Pleco trade identity under pleco-l240; retained phenotype variation notes. L294 remains separate as a Brazilian *Leporacanthicus cf. galaxias* variant; reliable species-specific information is sparse, so no alias or size assumption is added.
- Kept L426 and LDA31 as separate *Panaqolus cf. albomaculatus* locality forms: L426 from the Río Marañón (about 15 cm TL; Welsfans aquarium-length reference 100 cm) and LDA31 from the Río San Alejandro (about 14 cm TL; 80 cm reference). Same provisional species comparison does not establish synonymy.
- Kept L102 (Rio Negro Snowball) and L501 (Mitu/Cuduari form) separate. Some sources consider both potentially related to *H. inspector*, but locality and morphology differ and specialist sources advise against mixing. No alias connection was added; scientific identity remains qualified.
- Detailed source URLs, measurement cautions and uncertainty are recorded in research/catalogue/references/pleco-l-number-reference.md.



## Pleco identity audit — L043/L045, L461/L462 and L048/L133 — 2 January 2027

- Kept L043 (Mana basin) and L045 (Crique Cacao, Comté drainage) separate. L043 has a provisional *Ancistrus cf. leucostictus* comparison in L-Welse, while Ancistrus.at retains *Ancistrus* sp.; the app now records the cf. identification as unconfirmed. L045 remains *Ancistrus* sp. with its own spotted pattern.
- Kept L461 (Río El Fuerte) and L462 (Río Las Cascadas) separate as distinct Bolivian mountain-stream Ancistrini locality forms. Welsfans reports about 10 cm TL and an 80 cm aquarium-length reference for each.
- Kept L048 and L133 as separate Golden Cloud locality records, not duplicate entries. L133 is the described *Scobinancistrus pariolispos* trade form from Tocantins/Tapajós/Itacaiúnas; L048 is the Xingu/Iriri form generally treated as *S. cf. pariolispos*. Evidence allows a broader species-complex relationship and locality-associated variation, but does not justify collapsing the locality records.
- Size evidence for *S. pariolispos* conflicts (FishBase 27 cm TL, ScotCat 25 cm, Welsfans around 40 cm); retain source-specific values and do not flatten them.
- Full source notes are in research/catalogue/references/pleco-l-number-reference.md.


## 2027-01-02 — Corrected Jari Baryancistrus identity mapping

- Corrected an internal contradiction between the 28 December research checkpoint and the 2 January pleco summary.
- Canonical *Baryancistrus hadrostomus* remains L219; L323 and L324 are searchable aliases of L219, based on the 2019 species description and L-Welse synonym record.
- L319 is the separate described species *Baryancistrus micropunctatus*. The two species are sympatric in the Jari basin and must not be merged.
- Removed L323 and L324 as independent catalogue rows from the clearance register and image backlog; updated L319's scientific identification.
- L429/L489 and L405/L498 remain separate; their individual evidence is retained in the pleco reference register.


## 2027-01-02 — Verified remaining pleco identity comparisons

- **L429 and L489:** retained as separate, syntopic Rio Jatapu *Hypancistrus* forms. Specialist descriptions distinguish their spotting/ground-colour patterns and report different size references; same locality is not synonym evidence.
- **L405 and L498:** retained as separate Madeira-basin Peckoltia records. L405 is *Peckoltia* sp. near Porto Velho; L498 is provisionally *Peckoltia cf. brevis* from the Rio Madeira in Amazonas.
- **LDA11 and LDA24:** separate records. LDA24 is the Recife *Hypostomus*; LDA11 is associated with Mato Grosso, not Recife. Welsfans currently calls LDA11 *Hypostomus* sp., while an older LDA list calls it *Chaetostoma* sp. “Marbled Mato Grosso”. The LDA11 catalogue display label needs correction and its genus remains unresolved.
- **L511 and L512:** separate Saucipata-area *Ancistrus* codes. L512's exact collection point was intentionally not disclosed; no synonym evidence found.
- **LDA62 and LDA87:** separate Tapajós *Peckoltia* codes; no synonym evidence found. However, LDA62's allocation is disputed: ScotCat groups L140/LDA61/LDA62, while Welsfans lists LDA62 separately and LDA61 as a similar Xingu form. Keep the existing L140 alias grouping provisional pending stronger resolution; LDA87 remains separate.
- **L319/L219/L323/L324:** reaffirmed as two described species: L319 = *Baryancistrus micropunctatus*; L219/L323/L324 = *B. hadrostomus*. L323/L324 remain searchable aliases of L219.
- Detailed evidence and source conflicts are recorded in `research/catalogue/references/pleco-l-number-reference.md`. No further catalogue merges or deletions were made in this verification pass.

## 2027-01-02 — Verification follow-up: L350 and pleco identity pairs

- **L350 Coal / Imperial / Black Lyretail Pleco:** the app retains L350 as the trade identity and *Peckoltia pankimpuju* as a commonly used but unresolved match for black trade specimens. ScotCat/Aquarist Atlas describe the formally named species at about 13 cm (Aquarist Atlas specifies standard length); Fauna Tropica reports black trade fish over 35 cm and over 40 cm including filaments, while Aquarium Glaser reports offered specimens around 40 cm and states the true maximum is unknown. Do not publish 13 cm as the black trade form's safe maximum. Diet reports range from omnivorous/animal-leaning to carnivorous; captive breeding details remain unverified.
- **L319/L219/L323/L324:** L319 is *Baryancistrus micropunctatus*; L219 with L323/L324 aliases is *B. hadrostomus*. The 2019 description and specialist databases support this correction. Do not retain L323/L324 as independent catalogue species.
- **L429/L489:** separate, syntopic *Hypancistrus* forms from Rio Jatapu. Same locality is not evidence of synonymy; size and care reports remain species-specific.
- **L405/L498:** separate Madeira-basin *Peckoltia* trade records. L405 is *Peckoltia* sp. near Porto Velho; L498 is provisionally *P. cf. brevis* from the Rio Madeira in Amazonas. Do not infer synonymy or transfer one form's water/breeding/sexing data to the other.
- Full specialist sources and locality/measurement cautions are in research/catalogue/references/pleco-l-number-reference.md; relevant profile drafts are in src/data/fish-research-profiles.ts and src/data/freshwater-fish-research-batch-14.ts.
- **Build integrity:** the deployment workflow exposed two independent shrimp-data syntax faults: malformed Caridina mariae candidate object punctuation and unescaped apostrophes in src/data/shrimp-profile-enrichments.ts. Both source corrections have been committed. The first post-fix workflow attempt was cancelled before type-check/build, so a successful production build and Pages publication are still required before calling the live site verified.

- **L213 and L309:** retained as separate Tapajós *Ancistrus* forms. L213 is the Pimental form; L309 is recorded upstream of São Luís and has distinct body/pattern diagnostics.
- **L530 and LDA93:** retained as separate *Ancistrus* identities. L530 is the small, densely white-spotted Rio Negro Snowflake Bristlenose; LDA93 is the larger Purus Bristlenose with a distinctive dorsal-base mark. Do not confuse LDA93's occasional historical misidentification as L089 with L530.


## 2027-01-02 — Araza Ancistrus evidence correction

- Updated the L509 research profile to the best-supported identification *Ancistrus maldonadoi* (ScotCat and Ancistrus.at explicitly associate L509 with the described species); retained the older Welsfans *A. cf. megalostomus* allocation as a source-history conflict.
- Preserved size measurement differences (12–13 cm ML versus about 17 cm TL) rather than averaging them; the larger 120 cm aquarium-length reference remains the conservative planning value.
- The L510 record remains flagged for review: Ancistrus.at identifies L510 as *Ancistrus greeni*, while Welsfans records an Araza/Marcapata L510 allocation at genus level. The locality evidence is compatible with the species assignment. L512 is not merged because its locality allocation differs between sources.


## 2027-01-02 — 2026 Iriancistrus taxonomic revision applied

- Applied the new genus *Iriancistrus* combinations to L200 low-fin (*I. subviridis*), L200 high-fin/L200a (*I. demantoides*) and L106 (*I. guahiborum*). L239 was already updated to *I. beggini*.
- Kept L200 low-fin and high-fin as separate species. AA's L200b code remains an internal disambiguator only; current specialist sources generally call the low-fin fish L200 and the high-fin fish L200a.
- Retained L128 as an unresolved trade identity; the revision does not prove it is *I. subviridis*.
- Updated the L106 profile, clearance register and image backlog; recorded the primary 2026 taxonomic paper in the pleco reference register.
- No catalogue rows were merged or removed and no husbandry values were transferred between the two L200 species.

## 2027-01-02 — Pleco verification follow-up: active inventory and CI status

- Corrected the active fish inventory rows for L063 and L064 to match their completed research profiles: **Tocantins Cactus Pleco (L063)** — *Pseudacanthicus* sp.; **Giant Tocantins Cactus Pleco (L064)** — *Pseudacanthicus cf. major*. The previous inventory labels and L063 genus/species comparison were stale despite the earlier research-completion note.
- Confirmed L062 is already listed as **Amapá Grande Whiptail** under Whiptails & twig catfish, with the *Loricaria* sp. identification retained provisionally.
- Confirmed the active inventory excludes *Acanthicus adonis*; L407 remains a separate active **Acanthicus sp. aff. hystrix** identity and is not the Adonis Pleco. L406 is a separate *Pseudacanthicus* record.
- Regression run #4588: the new pleco checks for L219/L323/L324 versus L319 and the L062–L064 active inventory rows passed. The full safe regression suite still fails at the existing legal-summary UI test assertion that App.tsx must not reference candidate.references. The TypeScript/build, artifact upload and Pages publish steps were skipped, so live deployment is not verified.

- **LDA95/L095 clarification:** the active LDA95 title is now neutral (**Colombian LDA95 Pleco**) and its inventory identification preserves both *Hypostomus* sp. and *Cochliodon* sp. as conflicting genus assignments. L095 remains a separate *Pseudorinelepis genibarbis* record; the codes are not aliases.
- Regression run #4599 passed the new pleco checks for L219/L323/L324 versus L319, L062–L064 active inventory names, and LDA95 versus L095. The only safe-regression failure remains the separate legal-summary UI assertion about candidate.references in App.tsx. Build, type-check and Pages publication were skipped; live deployment remains unverified.

## 2027-01-02 — Six-code pleco verification: L019, L043, L127, L136, L350 and L462

- **Audit rule:** retain each established trade identity, preserve uncertain scientific assignments, merge only supported synonyms/aliases, and do not merge similar-looking L-numbers or locality forms without evidence. All aquarium volumes remain in litres; where sources provide only aquarium length or footprint, do not invent a volume.
- **L019 — Xingu Baryancistrus:** remains *Baryancistrus* sp. L019 and separate from L003, L057 and L082. ScotCat reports 30 cm; Welsfans reports approximately 40 cm total length and recommends a 250 cm aquarium length. Working overlap: 26–30°C and pH 6.0–7.0. Welsfans and ScotCat describe a mostly vegetarian diet. Small groups are suggested by Welsfans, but adult territoriality reported by ScotCat makes one adult the lower-risk default. Captive breeding remains unverified.
- **L043 — Mana Bristlenose:** remains *Ancistrus* sp. L043, with *A. cf. leucostictus* retained as a provisional comparison, not a confirmed binomial. Ancistrus.at reports 12–13 cm and an 80 cm aquarium; Welsfans reports about 15 cm total length and recommends 100 cm. Working overlap: 24–27°C and pH 6.0–7.5; Ancistrus.at lists conductivity below 450 µS/cm. Welsfans recommends small groups but says individual keeping is possible. No detailed captive breeding record was verified.
- **L127/L207 — Lujan's Peckoltia:** one canonical *Peckoltia lujani* profile; L207 remains a searchable alias, not a second fish. Welsfans reports about 16 cm total length, 75.1 mm documented standard length and a 100 cm aquarium recommendation. Working water range remains 25–29°C and pH 5.5–7.5. Small groups are suggested; cave spawning and male egg guarding are reported. Clutch, incubation and fry-rearing detail remains incomplete.
- **L136 — Demini Angelicus Pleco:** L136a/LDA05 and L136b/LDA06 remain in the L136 allocation; L136c remains a reported pattern variant with source uncertainty. L158 stays separate because similarity does not establish synonymy. Keep 90 mm standard length distinct from approximately 12 cm total length. The profile retains the 90 × 30 cm base reference, the reported water/hardness range and the hybridisation warning: do not house with other *Hypancistrus* species if avoiding hybrid offspring. Cave spawning, male brood care and regular captive breeding are reported.
- **L350 — Coal / Imperial / Black Lyretail Pleco:** profile data from freshwater research batch 14 is now explicitly applied to the active research registry. L350 remains the trade identity; *Peckoltia pankimpuju* / *Hemiancistrus pankimpuju* is a commonly used but unresolved match for black trade specimens. Keep the 13 cm standard-length record for described *P. pankimpuju* separate from reports of black trade fish around 40–50 cm total length. Welsfans recommends a 200 cm aquarium length; no reliable minimum volume in litres is established. Shared working range from the cited sources: 24–27°C and pH 6.0–7.5. Strong current and oxygenation are essential. Diet reports conflict; no dependable captive breeding protocol is verified. Do not publish 13 cm as the safe maximum for the black trade form.
- **L462 — Las Cascadas Mountain Pleco:** remains separate from L461 despite their related undescribed lineage and nearby locality context. Welsfans confirms approximately 10 cm, an 80 cm aquarium recommendation, Rio Las Cascadas locality and small-group keeping as an option; L-Welse reports 18–24°C and very fast, cool stream conditions. pH, GH, KH and TDS remain unverified. Diet and captive breeding remain unknown. Not suitable for ordinary warm tropical community tanks.
- **Profile completeness:** all six records have the 12-section research checklist and feeding guidance fields. Unverified facts remain explicitly unresolved rather than being filled with genus-level assumptions. Research updates and source comparisons are applied to the active GitHub research data; live deployment is not marked complete until the current Pages workflow and published-bundle checks pass.
