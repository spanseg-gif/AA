# Fish water-type research — Batch 05

**Date:** 1 January 2027  
**Scope:** 15 fish from the remaining multi-water allocation queue. Decisions describe the primary aquarium browse location, not every natural habitat in which a species has been recorded.

## Decision rule

- Use **Freshwater** when reliable aquarium evidence supports sustained freshwater keeping. Retain brackish tolerance as a profile note rather than a second catalogue entry.
- Use **Brackish** when species-specific aquarium guidance calls for brackish conditions.
- Use **Marine** when adults require or are best maintained in full-strength seawater, even if juveniles enter estuaries or freshwater.
- Use **Water type to confirm** when stock population, adult life stage, or captive salinity evidence is unresolved.

## Applied decisions

| Species | Primary placement | Reason |
|---|---|---|
| Smallscale Archerfish (*Toxotes microlepis*) | Freshwater | Species-specific aquarium guidance supports freshwater keeping; brackish habitat records do not make it a brackish-only fish. |
| Green Chromide (*Etroplus suratensis*) | Freshwater | Aquarium sources support freshwater or brackish maintenance; freshwater is a valid primary home, with brackish compatibility noted. |
| Orange Chromide (*Pseudetroplus maculatus*) | Freshwater | Freshwater maintenance is supported; brackish tolerance is secondary. |
| Empire Gudgeon (*Hypseleotris compressa*) | Freshwater | Adults live and reproduce in freshwater; marine conditions relate to early life stages, not adult aquarium placement. |
| Spotbanded Scat (*Selenotoca multifasciata*) | Marine | Adult scats are recommended for full-strength seawater; juvenile estuarine/brackish use is not the adult primary home. |
| Duncker's River Garfish (*Zenarchopterus dunckeri*) | Freshwater | Aquarium guidance reports freshwater keeping is possible and added salt is not essential; brackish compatibility remains a note. |
| Zebra Blenny (*Omobranchus zebra*) | Brackish | Species-specific aquarium guidance recommends brackish salinity rather than ordinary freshwater. |
| Javanese Ricefish (*Oryzias javanicus*) | Water type to confirm | Salinity preference varies between populations; the source population of catalogue stock is not established. |
| Gulf Killifish (*Fundulus grandis*) | Water type to confirm | The species tolerates a wide salinity range, but a reliable long-term captive salinity target was not established. |
| Feathered River Garfish (*Zenarchopterus dispar*) | Water type to confirm | Natural records span freshwater, estuarine and marine habitats; a species-specific captive salinity target was not verified. |
| New Guinea Tiger Perch (*Datnioides campbelli*) | Freshwater | Species-specific aquarium guidance supports medium-hard freshwater as well as brackish water; freshwater is the primary browse home. |
| Paradise Threadfin (*Polynemus paradiseus*) | Freshwater | Aquarium reporting supports hard, alkaline freshwater maintenance despite the species' estuarine natural history. |
| Indian Ricefish (*Oryzias dancena*) | Freshwater | The species is euryhaline and can be maintained in freshwater; brackish compatibility is secondary. |
| Banded Banjo Catfish (*Platystacus cotylephorus*) | Freshwater | Freshwater maintenance is possible and added salt is not essential; retain brackish compatibility as a note. |
| Neon Blue-eye (*Pseudomugil cyanodorsalis*) | Brackish | Species-specific aquarium guidance favours brackish conditions for long-term condition and breeding. |

## Sources consulted

- Aqua Imports — species-specific archerfish and blenny care.
- Seriously Fish — Etroplus, Pseudetroplus, Hypseleotris, Oryzias, Platystacus and Pseudomugil species accounts.
- OATA — monos and scats adult salinity guidance.
- Aquarium Glaser — Zenarchopterus, Omobranchus and Datnioides species accounts.
- Practical Fishkeeping — Paradise Threadfin care.
- FishBase and Fishes of Australia — habitat and life-stage context for euryhaline species.
- UF/IFAS — Gulf Killifish salinity tolerance.
- Peer-reviewed Oryzias dancena salinity review.

## Outcome

Twelve species received an explicit primary water placement. Three remain pending rather than being assigned from natural habitat alone. The decisions are applied in `src/data/aquarium-catalog.ts` and covered by regression tests in `verification/water-allocation.test.cjs`.
