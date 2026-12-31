# Marine mollusc research batch 93 — 15-candidate screen — 31 December 2026

## Scope and result

Fifteen distinct marine gastropod candidates were screened for accepted identity, duplicate status, aquarium relevance and South African legal-list matches before any new record was inserted.

**Result: six research-only candidates added to the live catalogue source; eight candidates held outside the active catalogue; one existing record reused rather than duplicated.** None is a completed care profile, stocking approval or legal clearance.

## Added to the catalogue

1. **Mud Snail — *Nassarius arcularia*** — accepted name; *Nassarius arcularius* retained as an alias. Small sand-burrowing scavenger of leftover meaty foods, not an algae eater.
2. **Money Cowrie — *Monetaria moneta*** — accepted name; former *Cypraea moneta* combination retained as an alias. Small nocturnal grazer/scavenger of algae, biofilm and detritus.
3. **Ringed Money Cowrie — *Monetaria annulus*** — accepted name; *Cypraea annulus* and *Erosaria annulus* retained as aliases. Diet evidence conflicts, so no single strict diet classification or universal reef-safe claim is made.
4. **Rough Turban Snail — *Turbo setosus*** — accepted name. Herbivorous/detritus-feeding Indo-Pacific reef snail; use the larger reported adult size of about 8.5 cm for planning.
5. **Spurred Turban Snail — *Astralium calcar*** — accepted name; *Astraea calcar* retained as an alias. Indo-West Pacific rocky-shore grazer, reported to about 6 cm.
6. **Florida Crown Conch — *Melongena corona*** — accepted name. Specialist predator that may eat other snails, clams and small crustaceans; not a clean-up crew or mixed-reef-safe animal.

All six records are research-only and carry the standing South African marine-invertebrate home-possession warning: **NOT CHECKED YET** pending written DFFE clarification of MLRA Regulation 55(1). DFFE marine ornamental import authorisation and source-country export documentation are separate requirements.

## Held or merged — no new catalogue records

7. **Baja Nassarius Snail — *Nassarius tiarula*** — held. WoRMS contains older 'sensu' usages mapped to other accepted taxa, while ITIS treats *N. tiarula* as valid. The retail trade label and limited species-specific aquarium evidence are insufficient to map the item safely.
8. **Small Cerith-like Snail — *Eulithidium affine*** — held. Accepted taxon, but no dependable species-specific aquarium-care evidence was established; generic family-level grazer advice is not substituted.
9. **Green Spiral Margarite Snail — *Tegula verdispira*** — held. Aquarium references describe a temperate eastern Pacific range from Alaska to Chile. It is not assigned to the tropical marine candidate set without evidence for suitable temperature and long-term captive care.
10. **Plicate Nerite — *Nerita plicata*** — held. Reeflex explicitly marks it unsuitable for aquarium keeping; natural-history sources describe an intertidal rocky-shore grazer.
11. **Waved Nerite — *Nerita undata*** — held. Natural-history evidence is mainly intertidal/mangrove and does not establish dependable long-term aquarium suitability.
12. **Giant Top Shell — *Rochia nilotica*** (older aquarium/trade name *Trochus niloticus*) — existing canonical AA record reused. No second record or duplicate created. Adult shell base can reach about 12–15 cm.
13. **Atlantic Fig Snail — *Ficus communis*** — held. The identity is recognised, but adequate aquarium-care and captive-suitability evidence was not found.
14. **Flowery Lace Murex — *Chicoreus florifer*** — held. Aquarium source reports predation on snails and other invertebrates and explicitly says it is not reef safe. No ordinary community/reef placement is recommended.
15. **Shark's Eye / Atlantic Moon Snail — *Polinices duplicatus*** — held. A sand-burrowing predator that drills and eats other molluscs, especially bivalves; not suitable for a typical reef clean-up or clam community.

## Mandatory South African legal screen completed before insertion

All 15 accepted names and available aliases were compared with the AA legal-exclusion register, NEMBA 2020 List 10, NEMBA 2016 List 11, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and current CITES appendices. No exact listed-taxon match or applicable higher-taxon match was identified for the names screened. This is a narrow schedule comparison, not blanket legal clearance.

Marine TOPS Notice 476/2017 exact-name searches found no match for the screened species, and searches for Mollusca, Gastropoda and the relevant families also found no higher-taxon match. Annexure 9 lists hard corals, sea fans, sea pens, sand dollars, giant clams, abalone, rock lobsters, seahorses/pipefish and specified fish groups; none of the snail candidates belongs to those listed groups.

The MLRA Regulation 55(1) interpretation for marine molluscs remains unresolved. Home keeping/possession stays **NOT CHECKED YET** pending written DFFE clarification. DFFE states that marine ornamental specimens intended for aquarium display require a Fisheries Management import permit, including hobbyist aquaria. Collection, import, purchase, sale, transport, provincial movement, municipal rules and lawful source remain separate checks.

## Catalogue implementation

- Added six unique records to src/data/catalogue-research.ts with Marine water type, common-name-first labels, accepted scientific names, aliases, evidence notes and source references.
- No duplicate record was created for Rochia nilotica.
- Held candidates were not inserted.
- Images were not substituted or invented. New entries are eligible for the repaired image-discovery workflow; any discovered image must be labelled exact only when the source identifies the exact species, otherwise lookalike or held for review.
- Existing user-approved images were not changed.

## Sources

- WoRMS / MolluscaBase: https://www.marinespecies.org/
- Nassarius arcularia: CSIRO CAAB, GBIF, Tropical Fish Hobbyist and Saltcorner.
- Monetaria moneta: WoRMS, Abyss Aquatics and Shirley Aquatics.
- Monetaria annulus: WoRMS, LiveAquaria and Fauna Marin.
- Turbo setosus: WoRMS, SeaLifeBase, Fauna Marin and SPREP tropical marine-invertebrate manual.
- Astralium calcar: NOAA COPEPEDIA, SeaLifeBase and Saltwaterfish.
- Melongena corona: WoRMS, Quality Marine and Blue Zoo Aquatics.
- South African NEMBA 2020 List 10: https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf
- South African NEMBA 2016 List 11: https://archive.opengazettes.org.za/archive/ZA/2016/government-gazette-ZA-vol-613-no-40166-dated-2016-07-29.pdf#page=103
- MLRA Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- Marine TOPS Notice 476/2017: https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf
- CITES Appendices: https://cites.org/eng/app/appendices.php
- DFFE marine ornamental import guidance: https://www.dffe.gov.za/fim_rightspermit_importsexports