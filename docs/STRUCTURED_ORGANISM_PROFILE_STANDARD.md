# Aquarium Adventures — Structured Organism Profile Standard

Status: proposed implementation standard  
Applies to: fish, crustaceans (including shrimp), snails and molluscs, aquatic plants, corals, anemones and other aquarium organisms.

## Core rule

A catalogue entry is not a species profile. An external website link is evidence for a profile, not the profile itself. Aquarium Adventures must store and display the useful researched facts as structured, species-specific fields. A user should be able to understand the organism's care requirements without opening an external source.

Never invent a value to make a profile look complete. Use an explicit unknown / not yet researched state, explain what is missing, and keep the profile unpublished until its release requirements are met.

## Profile lifecycle

Keep these states separate:

1. **Discovery candidate** — identity or relevance found; not enough verified species-level research for care guidance.
2. **Research in progress** — structured fields are being populated; evidence and conflicts are being checked.
3. **Research complete — review required** — required fields have evidence, but a reviewer has not approved the profile.
4. **Reviewed profile** — evidence, identity, image rights and safety checks reviewed.
5. **Published profile** — approved for public display.

A candidate or research preview must never be treated as stocking approval or a completed profile.

## Shared identity and evidence fields

Every organism profile should include:
- Stable canonical ID.
- Preferred common name (primary display label).
- Accepted scientific name.
- Synonyms, former combinations and common spelling variants.
- Identification notes; distinguish similar species and trade-name confusion.
- Organism group, water type(s), native range and habitat.
- Profile lifecycle status, last researched date and reviewer status.
- Field-level evidence references: source title, exact URL, author/organisation, publication or access date, which fields it supports, evidence quality, and any caveat.
- Conflicts between credible sources, with both positions recorded and a reason no single value was selected (if unresolved).

Sources should be attached to the facts they support. A single generic source link at the bottom is not sufficient for a detailed profile.

## Standard animal care fields

Use structured values and units, not only free-text paragraphs:

### Water requirements
- Temperature minimum and maximum in °C; optional preferred range/target only when supported.
- pH minimum and maximum.
- GH and KH ranges in stated units, or marine salinity / specific gravity as applicable.
- Water type and salinity tolerance.
- Flow/current preference, oxygenation and water-stability sensitivity.
- Explain meaningful locality, population, life-stage or captive-bred differences.

### Size, lifespan and aquarium
- Adult size with measurement type (standard length, total length, shell length, height, etc.).
- Typical size versus maximum reported size where sources distinguish them.
- Expected lifespan and the conditions behind the estimate.
- Minimum tank footprint and volume, with the source's assumptions; do not convert a footprint recommendation into a litres-only rule.
- Substrate, hiding places, planting, open swimming space, lighting, flow and filtration needs.
- Activity level and preferred water column / feeding zone.

### Food and feeding
- Dietary guild (herbivore, omnivore, carnivore, detritivore, aufwuchs grazer, filter feeder, etc.).
- Natural diet and feeding behaviour.
- Suitable prepared foods by type: pellets, flakes, wafers/tablets, granules, gel foods or species-specific diets.
- Suitable frozen and live foods, plant/algae foods or other supplements.
- Food size, feeding zone, frequency guidance and known nutritional cautions.
- Do not say simply "pellets" if the species needs a particular formulation, particle size or diet balance.

### Behaviour and social requirements
- Temperament with qualified language (for example generally peaceful, territorial, predatory, boisterous).
- Social system and minimum group / sex ratio where evidence supports one.
- Territoriality, aggression, fin-nipping, predation, competition, activity mismatch and breeding-related behaviour.
- Individual, sex, age, life-stage, locality and tank-layout caveats.
- Avoid one-word temperament labels when the behaviour is context-dependent.

### Breeding
- Reproductive mode (egg scatterer, egg-layer, cave/spawning substrate, mouthbrooder, livebearer, broadcast spawner, etc.).
- Courtship and spawning / mating behaviour.
- Breeding conditions or triggers, including seasonal/locality differences where known.
- Egg, fry, larval or juvenile care requirements.
- Parental care or lack of it; brood size only when reliable.
- Hybridisation risks and taxonomic complications where relevant.
- Explicitly state when breeding behaviour is not yet researched.

### Health, conservation and responsible sourcing
- Known species-specific health sensitivities and husbandry risks, avoiding unsupported disease claims.
- Wild conservation status with assessment date and source.
- South African legal, invasive-species, permit and biosecurity review as applicable.
- Captive-bred / wild-caught sourcing considerations, with uncertainty about trade provenance clearly stated.

## Group-specific extensions

The shared schema must not force irrelevant animal fields onto plants or corals.

- **Plants:** growth form, placement, light, CO₂, nutrient demand, temperature, pH/hardness tolerance, growth rate, propagation, emersed/submersed form, invasiveness and South African legal/biosecurity status.
- **Shrimp/crustaceans:** adult size, molt needs, mineral requirements, diet, aggression/predation, group/sex structure, larval development, salinity stages and breeding conditions.
- **Snails/molluscs:** adult shell size, calcium/mineral needs, diet/grazing, operculum where relevant, egg laying, larval stage, salinity requirements and whether captive breeding is practical.
- **Corals/anemones:** light/PAR, flow, placement, photosynthetic status, feeding, water chemistry, aggression/stinging distance, propagation, symbiosis, acclimation and reef-specific risks.

## Image standard

Each profile must have its own species-accurate image or a clearly labelled image-pending placeholder.

Store:
- Image URL or repository asset path.
- Original source page URL (not just a hotlink).
- Creator / photographer.
- Exact licence and required attribution.
- Species identification confidence.
- Depicted sex, colour morph, locality or life stage if known.
- Crop / orientation notes if they affect identification.

Do not:
- Reuse another species' image to fill a blank.
- Use a generic aquarium scene as if it depicts the species.
- Treat search-engine thumbnails as licensing permission.
- Publish images with unknown rights as cleared assets.

If a suitable, correctly identified and rights-cleared image is unavailable, show an intentional placeholder and record an image research task.

## Field-level status and confidence

Every field should be able to distinguish:
- supported value;
- supported range;
- conflicting evidence;
- provisional / weak evidence;
- not researched;
- not applicable.

Confidence must describe the evidence, not make uncertain information look precise. Store the source(s) for each populated field. Preserve original source wording/units alongside normalized values when conversion or interpretation is required.

## Example of the required presentation

A species page should show a real profile such as:

- Water temperature: 24–27 °C (preferred target shown separately only if supported).
- Food: small species-appropriate pellets and flakes, with suitable frozen/live foods where supported.
- Temperament: generally peaceful; explain any context-specific chasing, territoriality or predation.
- Breeding: reproductive mode and actual observed/reported behaviour, or “Not yet researched”.
- Image: species-verified photograph with creator and licence, or “Image pending verification”.

These example values are illustrative only. They must not be copied onto an unrelated species.

## Publication gate

A profile is not ready for publication merely because a source URL or image URL exists. Require:
- Identity/taxonomy check.
- Core care fields populated or explicitly marked not applicable / unresolved with a reason.
- Field-level evidence and conflict review.
- Image identity and licence check, or approved placeholder policy.
- South African legal/biosecurity review where relevant.
- Group-specific care fields completed.
- Compatibility claims withheld unless sufficient pairwise evidence exists.
- Automated schema tests and a human content review.

## Coverage reporting

Track completeness by species and by field. Report:
- Number of candidates, research-in-progress, review-ready, reviewed and published profiles.
- Missing required fields per species.
- Number of field values without evidence.
- Conflicting values awaiting resolution.
- Images pending identity or licence review.
- Coverage by organism group and water type.

A large candidate count must never be reported as a large completed-profile count.
