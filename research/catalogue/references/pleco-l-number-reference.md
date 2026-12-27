# Pleco L-number reference — internal research

**Primary user-supplied reference:** https://www.planetcatfish.com/arn/numbers.php?mode=l  
**Reference purpose:** Identify and cross-check Loricariidae sold or discussed under L-numbers. This is an internal research source, not a public app page or a complete species dossier.

## How Aquarium Adventures must store L-numbers

- Keep the L-number as a searchable trade/identification code, separate from the accepted scientific name and common name.
- Preserve the supplier's exact label and the source/locality information where available.
- Some L-numbers are alternative identifiers for the same species or form; never create duplicate canonical species records solely because multiple L-numbers exist.
- Some numbers have historically been reused or confused. Verify each code against PlanetCatfish and taxonomic sources before mapping it to a species.
- Keep LDA numbers in a separate identifier field/system; do not merge LDA and L numbers.
- Where the record remains *sp.* or a species identity is uncertain, retain that uncertainty. Do not invent a binomial.
- L-number, LDA-number, CW-number and other collector codes should be searchable aliases/identifiers, not substitutes for the scientific identity.
- A supplier label or code alone does not establish adult size, husbandry, compatibility, conservation status, legal status or image rights.

## Cross-check sources

- PlanetCatfish L-number index: https://www.planetcatfish.com/arn/numbers.php?mode=l
- PlanetCatfish LDA-number index: https://www.planetcatfish.com/arn/numbers.php?mode=lda
- PlanetCatfish species catalogue: https://www.planetcatfish.com/arn/
- Explanation of L and LDA systems, including examples of shared/alternative numbers: https://www.qualitymarine.com/news/what-the-l-505e03/
- Specialist overview noting that L-numbers are informal trade identifiers and may be duplicated/misapplied: https://thescientificfishkeeper.co.uk/2024/07/25/plecos-and-whiptail-catfishes-the-beginners-guide-to-loricariid-catfishes/

## Current AA handling

Batch 05 already includes:
- Leopard frog pleco — L134 — *Peckoltia compta*
- Flash pleco — L204 — *Panaqolus albivermis*
- Gold laser cory — CW010 — *Corydoras* sp. CW010 (unresolved)

Earlier supplier candidates include:
- King Tiger Pleco L380 — *Hypancistrus* sp. (unresolved)
- Rio Itene L519 — *Ancistrus* sp. (unresolved)

These identifiers must be preserved in source provenance and linked to canonical records only after identity review.

## Cross-source review — 27 December 2026

The four user-supplied sources were checked together. The following already-registered fish recur across multiple independent references and must remain one canonical app record each:

| App record | Common name | Scientific identity | Identifier handling |
|---|---|---|---|
| `hypancistrus-zebra` | Zebra Pleco | *Hypancistrus zebra* | L046 is the principal trade identifier; L098 is recorded as a historical/variant allocation in some lists. |
| `pleco-l018` | Gold Nugget Pleco | *Baryancistrus xanthellus* | L018, L085, L177 and LDA060 are linked identifiers for this species; do not create separate species records for each code. |
| `pleco-l075` | Para Pleco | *Peckoltia sabaji* | L075 is retained as its trade identifier. |

These three species were already present in the GitHub fish publication register, so no duplicate catalogue records were created. Their search aliases are added to the canonical app records. L-numbers remain searchable identifiers, not formal taxonomic names.

### Cross-source interpretation

- L-numbers are informal hobby/trade identifiers, not a formal taxonomic classification. They can remain in use after a species receives a scientific name.
- A single species can carry more than one L-number or an LDA-number; keep the L and LDA systems distinct while linking verified synonyms/allocations to one canonical species.
- A code alone does not prove a specimen's identity. Preserve *sp.*, *cf.* and other uncertainty markers when the species-level assignment is not established.
- The AquariumDomain page supplied is Part 1 (L001–L100), not a complete list. Do not assume a code absent from that part does not exist.
- L260 is discussed by Glass & Gill as *Hypancistrus* sp. L260; it remains a code-identified trade form, not an invented binomial. It must only be added as its own candidate if it is not already present in the master fish register.
- L066 and L333 are treated as *Hypancistrus seideli* by the 2025 species-description discussion cited in Glass & Gill. The existing L236 / *H. seideli* record remains the canonical species; do not create separate species records for trade forms without evidence of separate taxa.

### References

- AquariumDomain — Understanding Pleco L-numbers and Complete L-number: Reference List (Part 1, L001–L100): https://www.aquariumdomain.com/blogs/UnderstandingPlecoLNumbersReferenceListPart1.shtml
- Glass & Gill — What Are L-Numbers? How Pleco Identification Really Works: https://www.glassandgill.co.za/blogs/plecos/what-are-l-numbers
- Aquarist Atlas — Plecos: https://www.aquaristatlas.com/plecos/
- AquaInfo — L-Numbers and LDA-numbers? The explanation!: https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/
