# Aquarium Adventures — Corydoras profile completeness and display audit

Date: 2026-12-26  
Audit source: GitHub repository `spanseg-gif/AA` only.  
Baseline reviewed: `main` at `95ec17a12c81f6112dcfb1e369794b4f2ef38f27`.

## Inventory and truthful completion status

- Corydoras & Aspidoras directory: **50 catalogue listings**.
- Detailed research profiles connected to the fish profile renderer: **22**.
- The former separate Orange Laser trade-name listing has been removed; Orange Laser remains a searchable alias of Gold Laser Cory CW010. CW023 remains a separate numbered provisional taxon.
- Listings without a detailed species profile: **29**. These must not be described as fully researched or complete. The 28 approved Corydoradinae additions are identity-stage candidates; the remaining unprofiled listing also requires individual review.
- The 22 detailed profiles are:
  - Adolfo's Cory — `corydoras-adolfoi`
  - Sterbai's Cory — `hoplisoma-sterbai`
  - Bronze Cory — `osteogaster-aenea`
  - Panda Cory — `hoplisoma-panda`
  - Peppered Cory — `hoplisoma-paleatum`
  - Pygmy Cory — `gastrodermus-pygmaeus`
  - Tail-spot Pygmy Cory — `gastrodermus-hastatus`
  - Julii Cory — `hoplisoma-julii`
  - Bandit Cory — `hoplisoma-metae`
  - Similis Cory — `hoplisoma-simile`
  - Skunk Cory — `brochis-arcuata`
  - Emerald Cory — `brochis-splendens`
  - Ceará Bulldog Cory / Raimundi's Aspidoras — `aspidoras-raimundi`
  - Banded Cory — `hoplisoma-axelrodi`
  - Northern Cory — `corydoras-septentrionalis`
  - Oiapoque Cory — `hoplisoma-oiapoquense`
  - Rabaut's Cory — `osteogaster-rabauti`
  - Gold Laser Cory CW010 — `osteogaster-sp-cw010`
  - Orange Stripe Cory CW023 — `osteogaster-cw023`
  - Bearded Cory — `scleromystax-barbatus`
  - Elisa's Cory — `corydoras-elisae`
  - Three-lined Cory — `hoplisoma-trilineatum`

## Display audit findings

1. The app has the approved 12 category headings, but it does not render every checklist item as an empty field. It renders populated profile properties and applied research notes only. This is intentional for the user's rule that genuinely unsupported fields remain hidden, but it means a category heading is not proof that every item beneath it has been researched.
2. The shared Corydoradinae research supplies group-level notes in most categories. These notes must not be mistaken for species-specific evidence where the species differs in adult size, water chemistry, habitat, behaviour or breeding.
3. Feeding was not yet consistently split into the nine approved subcategories. A single feeding note could also be split into sentences before its label was extracted, causing later sentences to lose their correct subheading. The app renderer has now been changed to extract each note label first, keep it attached to every sentence in that note, and avoid repeating the same subheading for every sentence.
4. The shared Corydoradinae feeding guidance now includes supported adult maintenance, fry, conditioning, portioning, leftovers, food size, delivery, variety, feeding access and body-condition checks. The juvenile subcategory now uses a daily sinking staple as a cautious reference, with a study-specific caveat; it is not presented as a universal species-wide rule.
5. The Corydoras fry protocol is presented as a documented starting protocol, not a universal species-specific guarantee: newly hatched fry use their yolk sacs for about 1–2 days; after absorption, the published protocol uses tiny powdered prepared food, thawed baby brine shrimp and live microworms twice daily. Food size and water quality remain critical.
6. The detail-page References list remains at the bottom of the profile. No website names are intended in the practical care prose.
7. Unsupported values remain omitted from the public profile. This is not permission to call an incomplete profile complete.

## Feeding evidence added to the shared Corydoradinae guidance

- Adult routine maintenance: one deliberate feed daily is supported as a basic maintenance schedule for healthy adult Corydoras.
- Fry: wait until yolk-sac absorption (about 1–2 days after hatching), then begin with two small feeds daily; two to three is reported in specialist fry guidance, with the higher frequency dependent on consumption and water quality.
- Juveniles: use appropriately small sinking granules daily as a reference; the cited juvenile/subadult study is not a universal schedule for every species.
- Food: use sinking prepared granules or pellets as the staple; pulverise appropriately for very small fry; suitable live or frozen invertebrate foods provide variety.
- Portion and access: distribute food over the bottom, observe that slower fish feed, and adjust amounts to body condition and competition.
- Leftovers: remove uneaten food; fry-rearing guidance specifically calls for daily removal.
- Conditioning: varied prepared, frozen and live foods are used during breeding preparation; this is not the same as routine adult maintenance.

References:
- Comprehensive husbandry protocol for Corydoras and other Amazonian fishes: https://pmc.ncbi.nlm.nih.gov/articles/PMC11467888/
- OATA freshwater catfish care and feeding: https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-freshwater-catfish/
- Aquarium Co-Op Corydoras care: https://www.aquariumcoop.com/blogs/aquarium/cory-catfish-care-guide
- Aquarium Co-Op Habrosus Corydoras care: https://www.aquariumcoop.com/blogs/aquarium/habrosus-corydoras

## Remaining work — not yet complete

- Individually review all 22 detailed profiles against all 12 approved categories and all nine approved Feeding subcategories. Do not substitute genus-level guidance for species-specific requirements.
- Research and add detailed profiles for the remaining 29 catalogue listings, species by species, after verifying identity and taxonomy.
- Check each profile's identification, adult male/female size, footprint, water parameters, substrate/layout, behaviour, compatibility, breeding, health, special considerations and overall care assessment.
- Verify that each species has at least one appropriate source link in its bottom References list and that no website names or citation-style phrases appear in care prose.
- Verify every assigned photo in the rendered app and confirm exact taxon, creator and licence before marking it cleared.
- Run regression tests, type-check/build, deploy, and verify the published app in a browser. Source edits alone are not proof of live display.

## Status at this checkpoint

- **Implemented, not yet verified:** feeding label preservation and the shared Corydoradinae feeding subcategory content.
- **Not complete:** individual research clearance for all 50 listings.
- **Not complete:** all nine approved Feeding subcategories populated with species-specific evidence for every profile.
- **Not complete:** final live-app visual verification of this audit branch.
