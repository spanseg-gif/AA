# Tropical Fish & Aquariums — Wild Betta Cross-check (2027-01-02)

## Scope
Compared the Tropical Fish & Aquariums wild Betta species guide and its printable care sheet with Aquarium Adventures' existing Betta catalogue identities. The source guide is a genus-level overview, not a substitute for species-specific profiles.

Primary source:
- Wild Betta Species: https://tropicalfishandaquariums.com/betta/wild-betta/
- Wild Betta care sheet: https://tropicalfishandaquariums.com/assets/pdf/betta--wild-betta/wild-betta-care-sheet-a4.pdf
- Betta types guide: https://tropicalfishandaquariums.com/betta/types-of-betta-fish/
- Betta care guide: https://tropicalfishandaquariums.com/betta/betta-fish-care/

## AA records cross-checked and enriched
The following existing AA records received a visible genus-level cross-check note in `src/data/fish-research-profiles.ts`:

- Betta splendens — `betta-splendens`
- Api-api Betta — `betta-mulyadii`
- Brown's Betta — `betta-brownorum`
- Dimidiata Betta — `betta-dimidiata`
- Edith's Betta — `betta-edithae`
- Flame Red Betta — `betta-rutilans`
- Foersch's Betta — `betta-foerschi`
- Persephone Betta — `betta-persephone`
- Red Sumatran Betta — `betta-rubra`
- Scarlet Betta — `betta-coccina`
- Simorum Betta — `betta-simorum`
- Uberis Betta — `betta-uberis`

No duplicate fish entries were created.

## Information applied to AA
- Distinguish domestic Betta splendens tail, colour and scale varieties from separate wild Betta species.
- Preserve species-specific adult size; the source's broad 5–7.5 cm description does not apply to every wild Betta. Some large mouthbrooding species may approach 13 cm.
- Keep water values species-specific. The source's general 23–27°C, pH 5.5–7.0, GH 1–8 dGH and KH 0–4 dKH are only a broad reference. Peat-swamp species and the splendens complex have different needs; no TDS range is established by this guide.
- Provide a secure lid, suitable surface access, cover and calm or gently moving water. Do not impose peat-swamp blackwater conditions on species from other habitats.
- Treat wild Bettas as carnivorous micro-predators. Offer appropriately sized live/frozen invertebrate foods, check that shy feeders eat, and remove leftovers. Pellet acceptance may need gradual conditioning.
- Separate bubble-nesting from paternal mouthbrooding species. Do not apply a universal pair/group recommendation, incubation period or tankmate list across the genus.
- Assess compatibility and hybridisation risk at species level.

## Candidate species not found in the current AA catalogue source
These names are discussed by the TF&A wild Betta guide but were not found by exact scientific name in `src/data/aquarium-catalog.ts` during this comparison:

- Betta imbellis
- Betta smaragdina
- Betta mahachaiensis
- Betta albimarginata
- Betta channoides
- Betta macrostoma
- Betta unimaculata
- Betta pugnax
- Betta hendra
- Betta siamorientalis
- Betta stiktos

These are research candidates, not additions in this batch. Before adding, each needs its own identity, distribution, aquarium suitability, adult size, water parameters, feeding, social behaviour and breeding checks. Betta mahachaiensis is described by TF&A as inhabiting brackish palm swamps; if corroborated and added, AA's primary category should remain Freshwater with a brackish-compatibility note, not a duplicate Brackish entry.

## Important source limitations
- The genus-level guide gives broad care ranges while also acknowledging major species differences. Those broad values must not overwrite AA's individual species consensus.
- The general pair-housing and tankmate recommendations are not safe as genus-wide rules.
- The guide's lifespan, nitrate and water-change figures are not adopted as universal species values.
- This comparison does not establish missing species as suitable for AA until the individual species research is complete.

## Result
- 12 existing AA Betta records cross-checked and given genus-level research notes.
- 0 new catalogue records added in this batch.
- 11 additional wild Betta species held as research candidates pending species-level verification.
