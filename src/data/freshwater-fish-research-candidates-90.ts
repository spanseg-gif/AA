import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'National screen: the AA fish exclusion register and NEMBA 2020 List 7 were checked by accepted name, recorded synonyms and genus; no match was found for Danio tinwini or genus Danio. The operative national freshwater TOPS schedule (2007, as amended) was also checked by accepted name and genus; no Danio match was found. This is not full legal clearance. For alien freshwater fish already within South Africa when NEMBA Notice 2 took effect, paragraph 1(e) provides a limited section 65(1) exemption, except release into rivers, wetlands, natural lakes and estuaries. Later imports require risk assessment, import authorisation and entry in SANBI’s register of alien species legally imported into the Republic. The current freshwater aquarium import whitelist, veterinary import permit, specimen provenance and provincial requirements remain NOT YET CHECKED as separate requirements. Never release aquarium fish or aquarium water.';

export const FRESHWATER_FISH_RESEARCH_CANDIDATES_90: CatalogueResearchCandidate[] = [
  {
    id: 'danio-tinwini',
    commonName: 'Gold Ring Danio',
    scientificName: 'Danio tinwini',
    category: 'Fish',
    subcategory: 'Danios',
    waterTypes: ['Freshwater'],
    aliases: ['Brachydanio tinwini', 'Danio sp. TW02', 'Danio sp. fire ring', 'Danio sp. gold ring', 'Danio sp. spotted', 'Danio sp. Burma', 'Ringlet danio'],
    batch: 90,
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A tiny, peaceful schooling danio from the Mogaung stream in Kachin State, northern Myanmar.',
    caution: 'Research candidate only, not a stocking recommendation. Seriously Fish reports about 20–30 mm standard length, 18–26°C, pH 6.5–7.5, GH 1–5 dGH and a minimum base footprint around 45 × 30 cm for a group. Keep at least 8–10 together and provide a very tightly fitting lid. Its tiny adult size makes it vulnerable to predation and food competition from larger tankmates. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/danio-tinwini',
    references: [
      'https://www.seriouslyfish.com/species/danio-tinwini',
      'https://www.gbif.org/taxon/3443X',
      'https://www.fishbase.org/summary/Danio-tinwini.html'
    ],
    researchNotes: [
      'GBIF / Catalogue of Life lists Danio tinwini as an accepted species; FishBase records freshwater habitat and a maximum length of about 22 mm SL for males and 26 mm SL for females.',
      'Seriously Fish records historic trade labels including Danio sp. TW02 and fire-ring, gold-ring, spotted and Burma forms.',
      'Distinguish it from Danio kyathit and Danio nigrofasciatus: D. tinwini is smaller and has spotted markings on the unpaired fins and shorter barbels.',
      'The species is an egg-scatterer with no parental care; adults may eat eggs.'
    ]
  }
];
