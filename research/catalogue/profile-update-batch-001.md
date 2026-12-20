# Aquarium Adventures — existing profile update batch 001

Date: 21 December 2026  
Repository: `spanseg-gif/AA`, branch `main`  
Starting source commit: `35812e9eb872dd9a42bb2a44df4020da779560e8`

## Scope and reconciliation

The request was to start with the existing 40 draft profiles. A fresh scan of the current source files did **not** find 40 distinct profile records in the active catalogue sources. It found 26 profile-bearing records across three source sets:

| Source set | Records | Category |
|---|---:|---|
| `src/data/catalogue-profiles.ts` | 15 | Detailed fish profile records |
| `src/data/fish-preview.ts` | 7 | Existing fish preview profiles |
| `src/data/catalogue-research.ts` | 4 | Embedded snail/mollusc profiles |
| **Total located** | **26** | |

The 14-record difference against the previously stated 40 is unresolved. Do not invent 14 IDs or count unrelated candidates as profiles. Continue reconciling the earlier inventory/history before declaring the 40-profile scope complete.

## Structural audit

The 15 detailed profiles were checked for the agreed sections:
- Identification, origin and habitat
- Aquarium requirements
- Suitable tankmates and incompatible species
- Common problems
- Community suitability (Yes / Conditional / No, with reason)
- Reproduction: breeding conditions, eggs or young, parental care
- South African status caveat
- Research status

All 15 contain these fields. The same required field check passed for all 7 fish preview profiles and all 4 embedded snail/mollusc profiles. This is a structural check, not independent scientific verification or publication approval.

## Changes made

Commit `a5ad25d4860518d472b47e2bbdda3d00057d0178`:
- Added explicit `imageStatus: 'needs_review'` to the five legacy detailed profiles whose image metadata had a source page, creator and licence string but no explicit image-clearance status:
  - `apteronotus-albifrons`
  - `astronotus-ocellatus`
  - `aulonocara-stuartgranti`
  - `botia-lohachata`
  - `epalzeorhynchos-bicolor`
- This avoids silently treating legacy image metadata as a confirmed clearance. No image source, attribution or licence was changed.
- Existing `cleared` image statuses were retained; `no_match_found` records were left without an image assignment.
- No public-facing research-warning text was added.

## Profile records located

### Detailed fish profiles (15)
`apteronotus-albifrons`, `astronotus-ocellatus`, `aulonocara-stuartgranti`, `botia-lohachata`, `epalzeorhynchos-bicolor`, `hoplisoma-sterbai`, `hoplisoma-trilineatum`, `aspidoras-raimundi`, `gastrodermus-pygmaeus`, `corydoras-adolfoi`, `peckoltia-compta`, `panaqolus-albivermis`, `osteogaster-sp-cw010`, `placidochromis-phenochilus`, `cyprichromis-leptosoma-kitumba`.

### Fish preview profiles (7)
`poecilia-reticulata`, `paracheirodon-innesi`, `betta-splendens`, `xiphophorus-maculatus`, `danio-rerio`, `osteogaster-aenea`, `puntius-titteya`.

### Embedded snail/mollusc profiles (4)
`pomacea-diffusa`, `melanoides-tuberculata`, `helisoma-duryi`, `anentome-helena`.

## Outstanding work — do not mark these drafts complete

- Independently corroborate care, adult size, diet, water parameters, reproduction and compatibility against suitable species-specific references.
- Resolve taxonomy/trade-name caveats where present; retain unresolved identities as such.
- Verify South African import, possession, invasive-species and conservation status against current authoritative sources.
- Review each image source and licence; keep unresolved images undisplayed.
- Review the seven legacy fish previews' image reuse records and status consistency.
- Reconcile the missing 14 records against prior inventory/history.
- Run and inspect build, deployment and live verification for this commit before calling the update deployed.

## Verification checkpoint

- Profile structural audit: 26/26 located records contain the agreed required fields.
- Commit `a5ad25d4860518d472b47e2bbdda3d00057d0178`: build preview step passed; workflow run `50687181362` was still uploading its Pages artifact at the time of this checkpoint.
- Deployment and live verification: pending at checkpoint creation.
- Next task: continue species-specific evidence review and reconcile the 14-profile gap; deploy only after successful build and live verification.
