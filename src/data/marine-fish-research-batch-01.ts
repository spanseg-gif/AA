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
      southAfricaLegal: 'PRE-SCREENED — No exact match was found for this species in the current 2026 CITES Appendices, 2020 NEMBA List 7, 2017 Marine TOPS schedule, Marine Living Resources Regulations Annexures 9–10, or the AA national exclusion register. This is not legal clearance. HOME KEEPING: NOT YET CHECKED — DFFE clarification is required on Regulation 24(1)(a), including imported, retail-purchased and captive-bred fish. The DFFE recreational permit guide lists a Marine Aquarium permit under recreational fishing and states a maximum of 10 aquarium fish collected per day in total; regulation 22(18) separately limits collection to five per species or the lower Annexure 7 bag limit. The accessible eFishing permit menu (UAT copy) separately lists a permit to import marine ornamental fish; neither page explains whether import authorisation also covers home keeping. IMPORT: species- and country-specific DFFE marine ornamental authorisation and a separate veterinary import permit must be confirmed. Domestic sale/transfer and provincial movement requirements remain NOT YET CHECKED. Do not collect, import, buy, sell, move or keep on the assumption that this species-list screen grants permission.',
      sources: [
        ...pending.sources,
        { label: 'CITES Appendices — current 2026 schedules', url: 'https://cites.org/eng/app/appendices.php' },
        { label: 'NEMBA Alien and Invasive Species Lists, 2020 — List 7', url: 'https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf' },
        { label: 'Marine TOPS Notice 476 of 2017, Government Gazette 40875', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'Marine Living Resources Regulations — Regulation 24 and Annexures 9–10', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf' },
        { label: 'DFFE Recreational Permit User Guide — Marine Aquarium permit', url: 'https://www.dffe.gov.za/sites/default/files/docs/licensesandpermits/fishingpermit_e.guideline.pdf' }
      ],
      unresolved: [
        ...pending.unresolved,
        'Verify accepted taxonomy, synonyms and any common-name ambiguity.',
        'Verify current conservation status and wild/captive-bred sourcing risks.',
        'Research species-specific adult size and minimum aquarium footprint.',
        'Research marine water stability and species-specific salinity, temperature and chemistry; do not infer targets from generic reef guidance.',
        'Research social structure, territory, aggression and suitable tankmates.',
        'Research diet, feeding frequency, portions, feeding competition and leftover removal.',
        'Research breeding and captive-bred availability.',
        'Obtain DFFE written clarification on Regulation 24(1)(a) for imported, retail-purchased and captive-bred marine aquarium fish.',
        'Verify species- and exporting-country-specific DFFE marine ornamental import authorisation and veterinary health conditions.',
        'Complete province- and municipality-specific live-fish movement, sale and home-keeping checks.',
        'Confirm source-country export legality and whether the specimen is wild-caught or captive-bred.',
        'Add an exact-identity image with verified reuse rights or an approved Canva-generated image.'
      ]
    }];
  })
);

