# Aquarium Adventures — Brackish Batch 04 orphan-key reconciliation
Date: 30 December 2026
Authoritative source: GitHub repository `spanseg-gif/AA`, branch `main` only.
Scope: Reconcile the six profile keys in `src/data/brackish-fish-research-batch-04.ts` against the current bounded `Complete fish inventory` section of `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md`. Screen unmatched candidates against applicable South African exclusions before any catalogue integration.

## Current source reconciliation

A fresh parse of the active bounded inventory on 30 December 2026 returns **871 unique canonical IDs** with no repeated IDs in that section. This replaces the older 828/830 snapshots in earlier audit notes for the current main branch.

The six Batch 04 keys were checked individually:

| Profile key | Current canonical inventory match | Disposition |
|---|---|---|
| `brachirus-panoides` | Yes | No longer orphaned; retain its existing profile mapping. |
| `allenbatrachus-grunniens` | Yes | No longer orphaned; retain its existing profile mapping. |
| `monodactylus-kottelati` | No | Remains research-only; do not add automatically. |
| `cynoglossus-puncticeps` | No | Remains research-only; do not add automatically. |
| `datnioides-polota` | Yes | No longer orphaned; retain its existing profile mapping. |
| `polynemus-paradiseus` | Yes | No longer orphaned; retain its existing profile mapping. |

**Result: four of the six keys now match the current canonical inventory; two remain unmatched.** The earlier audit's five-key orphan list is stale and must not be repeated as current.

## Identity and aquarium-relevance review of the two unmatched keys

### Kottelat's Moony — `monodactylus-kottelati`

- FishBase recognises `Monodactylus kottelati` as a valid species; ITIS also reports its current standing as valid.
- FishBase reports it as mainly coastal. A specialist marine-fish reference describes coastal, brackish and marine habitat, a maximum size around 7.8 cm standard length and a large specialist aquarium recommendation. The freshwater occurrence claim in the old profile is not corroborated by the FishBase summary inspected.
- It is a genuine aquarium-relevant moonyfish candidate, but captive water targets, feeding, social minimum, lifespan and breeding remain poorly documented.
- **Disposition:** retain as an unmatched research draft only. Do not add a canonical catalogue row until the freshwater claim is resolved, species-specific care evidence is strengthened and legal review is completed.

### Speckled Tonguesole — `cynoglossus-puncticeps`

- NCBI Taxonomy recognises `Cynoglossus puncticeps` as the current species name; FishBase lists it as a valid tonguesole.
- FishBase describes it from sandy/muddy continental-shelf bottoms and lower rivers/estuaries, feeding mainly on benthic invertebrates. The species reaches about 35 cm standard length in the current draft's cited data.
- The profile itself correctly says it is not suitable for an ordinary home community aquarium. Captive husbandry and routine ornamental-trade suitability are not established.
- **Disposition:** do not add to the active aquarium catalogue at this stage. Keep only as a research/educational candidate if the project explicitly retains specialist, non-community fish; otherwise exclude from the hobbyist stocking catalogue.

## Mandatory South African exclusion screen — completed before any proposed integration

The two unmatched scientific names were screened against the following relevant national sources and the repository's current exclusion register:

1. `docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md`: neither name appears as an existing excluded fish record or as a stated family-level exclusion in the fish section.
2. Marine Living Resources Regulations, Annexure 9 (Prohibited Aquarium Fish): neither species belongs to the listed prohibited taxa/groups (including Syngnathidae, Palinuridae, Scleractinia, Gorgonacea, Pennatulacea, Tridacna, and the individually named prohibited fishes).
3. Marine TOPS Notice 476 of 2017: exact-name searches of the official marine TOPS Gazette did not return either scientific name. This is a name-level screen, not proof that every possible legal obligation is cleared.
4. NEMBA 2020 List 7 is specifically the **National List of Invasive Fresh-water Fish Species**. Neither name was found in that list. This freshwater-only schedule is not used as a marine clearance.
5. The Marine Living Resources Regulations, regulation 24(1)(a), broadly requires a permit for fishing/collecting marine aquarium fish and for keeping fish in an aquarium. The exact application to specimens imported or sourced through different routes requires written DFFE clarification. Absence from a prohibited-species list is not permission to possess, import, buy, sell, transport or keep either fish.

**Screen outcome:** no exact prohibited-list match was identified in the sources checked, but neither candidate receives legal clearance. Both remain on legal hold pending route-specific DFFE and provincial confirmation. No catalogue entry, water-type assignment, stocking recommendation, image allocation or public legal “Yes” status is authorised by this reconciliation.

## Source references

- FishBase — `Monodactylus kottelati`: https://www.fishbase.se/summary/59430
- ITIS — `Monodactylus kottelati`: https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=645806
- FishBase — `Cynoglossus puncticeps`: https://www.fishbase.org/summary/4807
- NCBI Taxonomy — `Cynoglossus puncticeps`: https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=435148
- DFFE — Marine Living Resources Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf
- Government Gazette 40875 — Marine TOPS Notice 476 of 2017: https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf
- DFFE — NEMBA Alien and Invasive Species Lists, 2020: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf

## Verification boundary

This is a GitHub-source reconciliation and documented screening result. It does not claim that the two profiles are complete, that either fish is legally approved for private keeping, or that a deployment/live UI check has passed. No catalogue rows or profile modules were modified by this audit.
