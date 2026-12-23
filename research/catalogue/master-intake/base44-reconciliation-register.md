# Base44 → GitHub reconciliation register

**Updated:** 2026-12-23  
**Canonical app and deployment target:** `spanseg-gif/AA`  
**Live app:** https://spanseg-gif.github.io/AA/

## Authority and scope

GitHub remains the sole canonical app, catalogue structure and deployment target. The Base44 export is reference/source material only. Its category and subgroup labels must not create AA navigation categories; imported records are mapped into the existing GitHub taxonomy.

Only aquarium-suitable organisms may become catalogue items. Mixed supplier bundles, uncertain group labels and records without a single defensible organism identity remain in the internal source-review register until split or verified. Source data and provenance are retained.

## Source snapshot

| Source table | Rows |
|---|---:|
| Base44 `CatalogueEntry` | 655 |
| Base44 `FishProfile` | 114 |
| Base44 `FishGroup` | 29 |
| Base44 `CatalogueSourceBatch` | 12 |

The automated verifier checks the source counts, unique IDs, linked FishProfile references, duplicate references and group-slug references.

## Reconciliation implementation

- Match explicit `linked_fish_profile_id` references before using scientific-name or common-name fallback.
- Do not merge records on a common-name match when the scientific identities conflict.
- Merge profile fields independently so a blank field in one source does not erase useful information in the other.
- Preserve source notes, synonyms, trade names, former names, research gaps and provenance.
- Map fish and plant records into existing AA water-type and subcategory taxonomy; do not expose Base44 subgroup labels as new navigation.
- Keep recognised variety records distinct where appropriate; merge collection-level summaries into a single parent record only when the parent identity is clear.
- Keep the audit disposition separate from profile completeness.

The code exposes a per-source-row `BASE44_RECONCILIATION_AUDIT` with four dispositions: added, merged, source-only review, and unaccounted. `accountedFor` means every source row has a disposition; `fullyResolved` remains false while any source-only review item is open.

## Source-only review queue

These 17 source rows are deliberately not emitted as separate public organism records. Their original data remains in `src/data/base44-source-export.json` and their reasons are included in the audit manifest.

| Source label | Reason held for review |
|---|---|
| Other fishes — mudskipper, bumblebee goby, glass knifefish and goby fragments | Mixed, unrelated fish labels |
| Snails — Black/Zebra Thorn Nerites, Sulawesi King Snail, Antenna and Zebra Sun Snail | Multiple snail identities in one row |
| Rainbowfish — assorted and shortbody red forms | Multiple forms/identities |
| Other fishes — halfbeaks and Cuvier's Bichir | Different organisms bundled together |
| Licorice Gouramis — Parosphromenus group | Multiple species |
| Wild Betta group | Multiple Betta species |
| Koi variety group | Pond-focused; aquarium suitability not established |
| Shrimp variety group | Colour forms may represent multiple species |
| Tropheus supplier variety group | Multiple forms/possible species |
| Angelfish supplier variety group | Multiple Pterophyllum species and strains |
| Discus supplier variety group | Multiple strains/possible species |
| Brushmouth Pleco | Unresolved supplier label |
| Borneo Hillstream Loach / Borneo Sucker | Ambiguous supplier identity |
| Corydoras unresolved supplier group | Not a species; must not reappear as a Corydoras catalogue item |
| Pencilfish unresolved | No single species identified |
| Hatchetfish unresolved | No single species identified |
| Sea Hare | Family-level identity only |

Other group summaries with a clear parent identity are routed to that existing parent record where possible (for example, Goldfish varieties and Dwarf Gourami forms). Individual recognised varieties are not automatically collapsed into the parent species.

## Build and deployment checkpoint

| Check | Status |
|---|---|
| Importer and audit implementation | Implemented |
| Earlier corrected importer build | Completed successfully |
| Earlier deployment job | Completed successfully |
| Earlier browser/live verification | Still running at last check |
| Latest main commit | `249397117c51dce5868603bfeca47b795454bfe9` |
| Latest workflow run | `51332200558` — pending |
| Latest commit live verification | Not yet verified |

**Do not mark reconciliation complete or remove any source export/batch material** until the latest build, deployment, live verification and per-entry audit all pass, with zero unaccounted rows.