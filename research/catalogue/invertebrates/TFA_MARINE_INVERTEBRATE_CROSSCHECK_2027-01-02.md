# Tropical Fish & Aquariums marine invertebrate cross-check — 2 January 2027

Repository: `spanseg-gif/AA`

## Sources browsed

- https://tropicalfishandaquariums.com/saltwater/
- https://tropicalfishandaquariums.com/saltwater/saltwater-crabs/
- https://tropicalfishandaquariums.com/saltwater/cleaner-shrimp/
- https://tropicalfishandaquariums.com/saltwater/saltwater-snails/
- https://tropicalfishandaquariums.com/saltwater/mantis-shrimp/
- https://tropicalfishandaquariums.com/saltwater/starfish/

## Marine crabs — reconciliation

TF&A's ten-entry crab comparison was checked against AA's candidate inventory.

- Existing AA species-level records cover Emerald Crab (*Mithraculus sculptus*), Blue-legged Hermit Crab (*Clibanarius tricolor*), Scarlet Reef Hermit Crab (*Paguristes cadenati*), Anemone Porcelain Crab (*Neopetrolisthes maculatus*), Boxer/Pom Pom Crab (*Lybia tessellata*), Yellowline Arrow Crab (*Stenorhynchus seticornis*) and Halloween Hermit Crab (*Ciliopagurus strigatus*).
- **Sally Lightfoot Crab (*Percnon gibbesi*) was missing from the active candidate catalogue.** It has now been added to the canonical research catalogue through the existing marine crustacean Batch 110 source file. It is Marine-only and remains a research candidate, not a stocking approval.
- Generic “Gorilla Crab” is a group of multiple possible taxa; it is not added as a false species-level record.
- Horseshoe Crab (*Limulus polyphemus*) is not a true crab and is unsuitable for ordinary home reef aquaria because of its adult size and specialised sand-bed food needs. It is not added to the active aquarium catalogue.

### Sally Lightfoot evidence and caution

- TF&A places the species in its caution group, not among the most reef-safe crabs.
- IUCN-MedMIS and CIEM describe its rocky-shore habitat and predominantly algal natural feeding.
- A peer-reviewed trophic-ecology study documents seasonal dietary variation.
- Saltcorner warns that mature individuals may prey on small fish, shrimp and other invertebrates and does not recommend it for reef tanks.
- These differences are retained in the candidate notes. AA does not call it universally reef-safe or algae-only.
- An exact reusable image has not yet been assigned; no lookalike is presented as exact.

## Starfish and brittle stars

TF&A compares eight sea-star trade groups. AA's existing marine echinoderm candidate batch contains species-level candidates for Green Brittle Star (*Ophiarachna incrassata*), Chocolate Chip Starfish (*Protoreaster nodosus*), Red Fromia (*Fromia milleporella*), Sand Sifting Star (*Astropecten polyacanthus*), Bahama Starfish (*Oreaster reticulatus*) and Blue Linckia (*Linckia laevigata*).

- “Serpent star” is identified by TF&A as multiple *Ophioderma* species, not one confirmed species.
- “Spiny brittle star” includes *Ophiocoma*, *Ophiothrix* and related genera.
- These two remain genus/trade-group discovery items until an exact species identity is established; do not invent a single species record.
- Apply TF&A's practical cautions to the existing candidates: brittle stars are not all harmless (Green Brittle Star may catch small fish); Chocolate Chip and Bahama stars are fish-only rather than reef-safe; Fromia and Blue Linckia need mature live rock and stable salinity; sand sifters may deplete the sand-bed fauna and starve.
- The source recommends mature, stable marine systems and slow acclimation. Copper exposure is unsafe for echinoderms.

## Cleaner shrimp, coral-banded shrimp and mantis shrimp

- Pacific Cleaner Shrimp (*Lysmata amboinensis*) is already present in AA's marine crustacean candidates. TF&A reinforces that cleaning behaviour does not replace quarantine or disease management; predatory fish may eat it.
- Banded Coral Shrimp (*Stenopus hispidus*) is already present. TF&A reinforces territoriality and risk to other shrimp and small crustaceans; keep singly or as a proven pair and provide caves.
- Peacock Mantis Shrimp (*Odontodactylus scyllarus*) is already present as a specialist solitary predator. TF&A reinforces a species-only tank, secure construction, burrowing substrate and a diet of hard-shelled prey. It is not a general community or reef clean-up animal.
- Harlequin shrimp are specialist sea-star predators and must not be paired with sea stars intended to remain alive; keep this compatibility relationship explicit.

## Marine snails

TF&A's marine snail guide covers turbo, astraea, trochus, cerith, nassarius and conch-type grazers/scavengers. AA already has a broad marine mollusc candidate register, including local marine gastropods and several reef-associated grazers. Exact species-level name mapping and duplicate checks remain a separate audit; trade-group labels must not be turned into fabricated species identities.

## Freshwater cross-check carry-forward

The existing freshwater TF&A cross-check remains in force:
- The 20-species freshwater invertebrate comparison is already represented by AA research candidates.
- Additional TF&A snail names Spixi Snail (*Asolene spixii*), Bladder Snail (*Physella acuta*) and Great Pond Snail (*Lymnaea stagnalis*) are already present in the AA candidate data.
- Keep freshwater Pom Pom Crab trade records distinct from the marine Boxer/Pom Pom Crab (*Lybia tessellata*).

## Implementation

- Updated the existing `src/data/marine-crustacean-research-candidates-110.ts` record for Sally Lightfoot Crab with corroborating natural-history and aquarium evidence, explicit source disagreement, a cautious compatibility statement and an image-coverage gap.
- Wired the existing Batch 110 source file into `src/data/aquarium-catalog.ts`, so the record is included in the canonical catalogue read model.
- Removed a temporary duplicate source file created during implementation; only one Sally Lightfoot candidate ID remains.
- The record remains research-only and is not promoted to a verified stocking recommendation.
- Automated deployment and catalogue regression verification are required before calling the change live.

## Remaining work

1. Complete exact identity reconciliation for TF&A's marine snail trade groups against AA's marine mollusc candidates.
2. Check TF&A's remaining coral, anemone, reef equipment, water, disease, feeding and setup pages; apply useful husbandry research to AA's matching sections rather than copying their wording.
3. Continue fish-group browse comparisons and verify each species-level addition against AA's current canonical IDs, aliases and exclusion rules.
4. Find an exact, reusable Sally Lightfoot photograph and retain source, creator and licence metadata before attaching it.
