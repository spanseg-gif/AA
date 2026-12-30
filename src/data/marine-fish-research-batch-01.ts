import { createPendingFishResearchProfile, type FishResearchProfile } from './fish-research-profiles';

/**
 * Marine fish batch 01 — research scaffolds only.
 * Each ID is already present in the canonical fish inventory. These profiles
 * deliberately remain incomplete until species-specific husbandry and legal
 * research is applied; no stocking or compatibility approval is implied.
 */
const MARINE_FISH_BATCH_01_IDS = [
  "blue-green-chromis",
  "pterapogon-kauderni",
  "sphaeramia-nematoptera",
  "gramma-loreto",
  "nemateleotris-magnifica",
  "cryptocentrus-cinctus",
  "zebrasoma-flavescens",
  "paracanthurus-hepatus",
  "salarias-fasciatus",
  "ecsenius-bicolor",
  "pseudocheilinus-hexataenia",
  "siganus-vulpinus",
  "centropyge-bispinosa",
  "ptereleotris-zebra",
  "synchiropus-splendidus"
] as const;

export const MARINE_FISH_RESEARCH_BATCH_01: Record<string, FishResearchProfile> = Object.fromEntries(
  MARINE_FISH_BATCH_01_IDS.map(id => {
    const pending = createPendingFishResearchProfile(id);
    return [id, {
      ...pending,
      reviewedOn: '2026-12-30',
      southAfricaLegal: 'NOT YET CHECKED — This is a marine aquarium fish. South African Marine Living Resources Regulations, marine ornamental import controls, veterinary import rules and provincial/municipal requirements must be checked separately. Do not collect, import, acquire or keep it on the assumption that ordinary freshwater-fish rules or shop availability authorise it.',
      unresolved: [
        ...pending.unresolved,
        'Verify accepted taxonomy, synonyms and any common-name ambiguity.',
        'Verify current conservation status and wild/captive-bred sourcing risks.',
        'Research species-specific adult size and minimum aquarium footprint.',
        'Research marine water stability and species-specific salinity, temperature and chemistry; do not infer targets from generic reef guidance.',
        'Research social structure, territory, aggression and suitable tankmates.',
        'Research diet, feeding frequency, portions, feeding competition and leftover removal.',
        'Research breeding and captive-bred availability.',
        'Complete South African MLRA, import, veterinary, provincial and municipal legal checks.',
        'Add an exact-identity image with verified reuse rights or an approved Canva-generated image.'
      ]
    }];
  })
);

