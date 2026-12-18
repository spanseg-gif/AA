# Water Type × Organism Directory Matrix

This is the canonical taxonomy planning matrix. It is not a claim that every listed organism is researched or approved for publication.

## Classification principles
- Every organism has one canonical record ID.
- Directory membership and water-environment suitability are separate many-to-many relationships.
- A record may appear in more than one directory view without being duplicated.
- Do not infer brackish or marine tolerance from a common name or broad taxonomic group.
- Record salinity range, life-stage needs, acclimation limitations and source evidence where relevant.
- Keep Anemones separate from Corals.
- Keep macroalgae and seagrasses distinguishable from freshwater aquatic plants and marginal plants.

| Organism directory | Freshwater | Brackish | Marine / saltwater | Pond / specialist |
|---|---|---|---|---|
| Fish | Yes, evidence per species | Yes, evidence per species | Yes, evidence per species | Where researched |
| Shrimp | Yes, evidence per species | Where verified | Where verified | Where relevant |
| Crayfish | Yes, evidence per species | Only where verified | Only where verified | Where relevant |
| Crabs | Where verified | Where verified | Where verified | Where relevant |
| Other crustaceans | Where verified | Where verified | Where verified | Where relevant |
| Snails / molluscs | Yes, evidence per species | Where verified | Where verified | Where relevant |
| Aquatic plants | Fully aquatic species and validated groups | Only verified tolerant species | Marine algae/seagrasses and other validated marine plants | Pond/marginal plants, clearly labelled |
| Corals | No general freshwater coral category; do not infer | Only if a specific validated organism requires it | Soft, LPS, SPS and other validated coral groups | No unless a specialist case is evidenced |
| Anemones | No general freshwater category | Only if a specific validated organism requires it | Dedicated marine group, separate from corals | No unless specialist evidence exists |
| Other invertebrates | Evidence per organism | Evidence per organism | Evidence per organism | Evidence per organism |

## Marine coral coverage
- Soft corals.
- Large Polyp Stony (LPS) corals.
- Small Polyp Stony (SPS) corals.
- Other validated coral groups.
- Related anemones remain a separate group.

Coral profiles require species/group-appropriate lighting, flow, placement, water stability, salinity, temperature, alkalinity, calcium, magnesium, feeding where applicable, photosynthetic needs, aggression/spacing, propagation, health and compatibility information. Do not present one generic coral parameter set as universal.

## Implementation fields (proposed data model)
- `organism_id`: stable canonical identity.
- `directory_group_id`: category/subcategory membership.
- `water_environment_id`: freshwater, brackish, marine or pond/specialist.
- `suitability_status`: confirmed / conditional / unsupported / unknown.
- `salinity_min`, `salinity_max`, `salinity_unit`: where relevant and evidence-supported.
- `life_stage_notes`: where requirements differ by life stage.
- `evidence_refs`: source references supporting the mapping.
- `review_status`, `reviewed_at`, `reviewer`.

The exact database representation is not final until the data model and backend are approved.
