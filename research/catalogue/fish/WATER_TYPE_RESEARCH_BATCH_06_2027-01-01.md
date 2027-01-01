# Fish water-type research — Batch 06

**Date:** 1 January 2027  
**Scope:** The next 15 multi-water fish after the completed batches. Decisions are the primary aquarium browse location, not every natural habitat in which a species has been recorded.

## Decision rule

- Keep a freshwater-capable species under **Freshwater** when aquarium or life-history evidence supports freshwater keeping; note brackish compatibility separately.
- Use **Brackish** when species-specific evidence indicates that brackish conditions are the more dependable long-term aquarium home.
- Use **Marine** when adult life history is primarily coastal marine, even if fish enter freshwater.
- Keep the placement pending when population differences or missing captive salinity guidance prevent a dependable recommendation.

## Applied decisions

| Species | Primary placement | Reason |
|---|---|---|
| Elegant Paradise Fish (*Polynemus multifilis*) | Freshwater | Recorded from middle and lower river reaches as well as estuaries; freshwater is a valid primary home, with brackish compatibility retained as a note. |
| Dusky Sleeper (*Eleotris fusca*) | Freshwater | Practical Fishkeeping reports that freshwater should be suitable in most cases, although brackish may be preferable; keep freshwater primary and note compatibility. |
| Leaf Goblinfish (*Neovespicula depressifrons*) | Brackish | Aquarium sources report that long-term freshwater keeping is unsuitable; brackish or marine water is needed, with brackish the primary browse home. |
| Mud Sleeper (*Butis koilomatodon*) | Brackish | Aquarium Glaser reports tolerance of freshwater and marine water but recommends brackish conditions for long-term keeping. |
| Bald Glassy (*Ambassis gymnocephalus*) | Brackish | Common in estuaries and coastal water; freshwater tolerance is reported only within a narrow 23–26°C range, so brackish is the safer primary placement. |
| Scalloped Perchlet (*Ambassis nalua*) | Brackish | Usually found in brackish bays and estuaries; it also enters freshwater creeks, which is secondary habitat use. |
| Estuarine Glass Perchlet (*Ambassis macracanthus*) | Brackish | Found in brackish estuaries and tidal creeks, with some use of lower freshwater streams. |
| Slender Glassy (*Ambassis natalensis*) | Water type to confirm | Records span freshwater, brackish and marine environments, but a reliable captive salinity target was not established. |
| Estuarine Roundherring (*Gilchristella aestuaria*) | Water type to confirm | Freshwater and estuarine populations are documented; stock origin and a stable captive salinity target are not established. |
| Cape Silverside (*Atherina breviceps*) | Water type to confirm | Breeding populations occur in estuaries, marine water and freshwater coastal lakes; a single captive primary salinity is not supported. |
| Commerson's Glassy (*Ambassis ambassis*) | Brackish | Southern African research describes juveniles and adults occupying estuaries for most or all of the life cycle. |
| Rainwater Killifish (*Lucania parva*) | Brackish | Aquarium guidance says the species can survive in freshwater, but brackish conditions are ideal for long-term keeping. |
| Mummichog (*Fundulus heteroclitus*) | Water type to confirm | It occupies salt marshes, tidal creeks and nearby freshwater, but aquarium maintenance is difficult and no dependable captive salinity target was found. |
| Hogchoker (*Trinectes maculatus*) | Marine | Adults inhabit coastal waters; freshwater use is associated with movement through rivers and nursery areas rather than the adult primary home. |
| Sheepshead Minnow (*Cyprinodon variegatus*) | Freshwater | It is easy to maintain in aquariums and occurs naturally in fresh, brackish and salt water; freshwater is a valid primary home. |

## Sources consulted

- Practical Fishkeeping — Dusky Sleeper and Leaf Goblinfish care.
- Aquarium Glaser — Mud Sleeper husbandry.
- FishBase — species environment and life-history records for the glassfishes, threadfin and killifishes.
- Fishes of Australia — Scalloped Perchlet habitat.
- Smithsonian / Japan National Museum of Nature and Science — glassfish habitat records.
- South African Institute for Aquatic Biodiversity (SAIAB) — southern African Ambassis ecology.
- PubMed — freshwater and estuarine population study of Estuarine Roundherring.
- Journal of Fish Biology — Cape Silverside population and salinity evidence.
- Outdoor Alabama and Atlantic Aquaculture — Rainwater Killifish habitat and aquarium salinity.
- Virginia Institute of Marine Science — Hogchoker life history.
- Seriously Fish — Sheepshead Minnow aquarium suitability.

## Outcome

Eleven species received an explicit primary placement. Four remain pending because the available evidence does not support one dependable captive water type. The decisions are applied in `src/data/aquarium-catalog.ts` and covered by `verification/water-allocation.test.cjs`.
