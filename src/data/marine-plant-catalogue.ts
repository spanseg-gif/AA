import type { PlantCatalogueRecord } from './plant-catalogue';

/**
 * Marine macroalgae starter records.
 * Species identity and image reuse metadata are recorded per entry.
 * These remain research previews pending South African regulatory review.
 */
export const MARINE_PLANT_BATCH_18: PlantCatalogueRecord[] = [
  {
    id: 'chaetomorpha-sp',
    commonName: 'Spaghetti Algae',
    scientificName: 'Chaetomorpha sp.',
    aliases: ['Chaeto', 'Green wire algae'],
    subcategory: 'Macroalgae',
    summary: 'A marine filamentous green alga of the genus Chaetomorpha, commonly grown in a refugium. Its tangled, wiry growth provides habitat for small microcrustaceans and can export nutrients when harvested.',
    care: {
      growthForm: 'Unbranched filamentous macroalga forming loose tangled masses',
      placement: 'Refugium or algae chamber; may be kept in a display only where its growth and appearance are suitable',
      growthRate: 'Fast under suitable light, flow and nutrient availability',
      lightDemand: 'Moderate to strong',
      co2Demand: 'No routine CO₂ injection established for normal marine aquarium use',
      typicalHeight: 'Forms variable loose clumps rather than a fixed plant height',
      plantingOrAttachment: 'Usually left loose and tumbling; no substrate planting required',
      propagation: 'Fragments grow into new clumps under suitable conditions',
      notes: [
        'Provide good water movement through the clump and remove trapped detritus.',
        'Harvest excess growth to export nutrients from the system.',
        'The aquarium photograph identifies Chaetomorpha at genus level only; the exact species of a trade clump must be confirmed separately.'
      ]
    },
    waterTypes: ['Marine'],
    evidenceUrl: 'https://www.algaebarn.com/blog/macro-algae/an-overview-of-the-green-alga-chaetomorpha/',
    evidenceLabel: 'AlgaeBarn — genus-level Chaetomorpha refugium guidance; not a species-specific care profile',
    evidenceLevel: 'Moderate',
    imageStatus: 'Image reuse terms verified',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chaetomorpha.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Chaetomorpha.jpg',
    imageCredit: 'Tappinen',
    imageLicense: 'GNU Free Documentation License 1.2 or later',
    imageLicenseUrl: 'https://www.gnu.org/licenses/old-licenses/fdl-1.2.html',
    imageNote: 'Genus-level photograph of green Chaetomorpha algae in a reef-tank refugium; it does not establish the exact species. The file page offers GFDL 1.2 or later.',
    southAfricaRegulatoryReview: 'Checked against NEMBA 2020 List 2 (National List of Invasive Marine Plant Species) and the CITES Appendices valid from 5 March 2026: no exact listed-taxon match found for this catalogue identity. The Marine Living Resources Act defines aquatic plants to include algae found in the sea or on the seashore. Regulation 57 prohibits fishing for, collecting or removing an aquatic plant without a permit; it does not itself state that simple home possession of a legally sourced specimen is prohibited. Import, trade, provincial and municipal requirements still need separate verification before any availability guidance. Do not collect wild marine algae without the required permit.',
    batch: 18,
    status: 'Research preview — not yet a completed care profile'
  },
  {
    id: 'gracilaria-parvispora',
    commonName: 'Red Gracilaria',
    scientificName: 'Gracilaria parvispora',
    aliases: ['Ogo', 'Red ogo'],
    subcategory: 'Macroalgae',
    summary: 'A red marine macroalga documented in planted marine aquaria. It can be grown as a display alga or harvested as food for suitable marine herbivores.',
    care: {
      growthForm: 'Bushy red macroalga with cylindrical branching fronds',
      placement: 'Attach loosely to suitable rock or keep in a well-lit marine macroalgae/refugium area',
      growthRate: 'Moderate to fast when light, nutrients and flow are suitable',
      lightDemand: 'Moderate; stronger light may support faster growth',
      co2Demand: 'No routine CO₂ injection established for normal marine aquarium use',
      typicalHeight: 'Variable branching clump; trim to fit the aquarium',
      plantingOrAttachment: 'Secure gently to rock or allow the clump to rest where flow will not damage it',
      propagation: 'Fragments can establish new growth; handle gently because fronds may break',
      notes: [
        'Provide stable marine salinity and adequate water movement.',
        'Fragments may be eaten by herbivores or caught by mechanical filtration.',
        'Do not assume every Gracilaria species has identical care or food suitability.'
      ]
    },
    waterTypes: ['Marine'],
    evidenceUrl: 'https://www.qualitymarine.com/news/six-different-algae-and-their-uses/',
    evidenceLabel: 'Quality Marine — marine macroalgae display and feeding uses; species-specific identity supported by the Commons aquarium photograph',
    evidenceLevel: 'Moderate',
    imageStatus: 'Image reuse terms verified',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gracilaria_parvispora.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Gracilaria_parvispora.jpg',
    imageCredit: 'Coughdrop12',
    imageLicense: 'CC BY-SA 4.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    imageNote: 'Commons caption identifies Gracilaria parvispora growing in a planted marine tank; uploader offers CC BY-SA 4.0.',
    southAfricaRegulatoryReview: 'Checked against NEMBA 2020 List 2 (National List of Invasive Marine Plant Species) and the CITES Appendices valid from 5 March 2026: no exact listed-taxon match found for this catalogue identity. The Marine Living Resources Act defines aquatic plants to include algae found in the sea or on the seashore. Regulation 57 prohibits fishing for, collecting or removing an aquatic plant without a permit; it does not itself state that simple home possession of a legally sourced specimen is prohibited. Import, trade, provincial and municipal requirements still need separate verification before any availability guidance. Do not collect wild marine algae without the required permit.',
    batch: 18,
    status: 'Research preview — not yet a completed care profile'
  },
  {
    id: 'halimeda-opuntia',
    commonName: 'Cactus Algae',
    scientificName: 'Halimeda opuntia',
    aliases: ['Prickly pear Halimeda', 'Money plant algae'],
    subcategory: 'Macroalgae',
    summary: 'A calcifying green marine macroalga with segmented, cactus-like fronds. It is used as a decorative reef-aquarium alga and incorporates calcium carbonate as it grows.',
    care: {
      growthForm: 'Upright branching macroalga with calcified segments',
      placement: 'Rockwork or suitable sandy areas with room for growth',
      growthRate: 'Slow to moderate',
      lightDemand: 'Moderate to strong, depending on the system',
      co2Demand: 'No routine CO₂ injection established for normal marine aquarium use',
      typicalHeight: 'Variable branching clump; allow room for the colony to expand',
      plantingOrAttachment: 'Keep the holdfast stable on rock or suitable substrate; avoid repeated disturbance',
      propagation: 'Growth and spread occur from attached portions; avoid claiming a guaranteed propagation method without species-specific evidence',
      notes: [
        'Growth uses calcium carbonate, so monitor calcium and alkalinity stability.',
        'Avoid placing it where it can shade or overgrow neighbouring corals.',
        'Do not confuse this photographed species with other Halimeda species.'
      ]
    },
    waterTypes: ['Marine'],
    evidenceUrl: 'https://www.tfhmagazine.com/articles/saltwater/exploring-marine-algae-on-coral-reefs-and-beyond',
    evidenceLabel: 'TFH Magazine — Halimeda biology and reef-aquarium care; exact aquarium image and species identification from Wikimedia Commons',
    evidenceLevel: 'Moderate',
    imageStatus: 'Image reuse terms verified',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Watercress_algae_(Halimeda_opuntia).jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Watercress_algae_(Halimeda_opuntia).jpg',
    imageCredit: 'Coughdrop12',
    imageLicense: 'CC BY-SA 4.0',
    imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    imageNote: 'Commons caption identifies Halimeda opuntia in a personal planted marine aquarium; uploader offers CC BY-SA 4.0.',
    southAfricaRegulatoryReview: 'Checked against NEMBA 2020 List 2 (National List of Invasive Marine Plant Species) and the CITES Appendices valid from 5 March 2026: no exact listed-taxon match found for this catalogue identity. The Marine Living Resources Act defines aquatic plants to include algae found in the sea or on the seashore. Regulation 57 prohibits fishing for, collecting or removing an aquatic plant without a permit; it does not itself state that simple home possession of a legally sourced specimen is prohibited. Import, trade, provincial and municipal requirements still need separate verification before any availability guidance. Do not collect wild marine algae without the required permit.',
    batch: 18,
    status: 'Research preview — not yet a completed care profile'
  },
  {
    id: 'ulva-lactuca',
    commonName: 'Sea Lettuce',
    scientificName: 'Ulva lactuca',
    aliases: ['Sea lettuce algae'],
    subcategory: 'Macroalgae',
    summary: 'A sheet-forming green marine macroalga found attached to hard surfaces in coastal water. In aquaria it can be grown as a macroalgae specimen or harvested for suitable herbivores, but loose fragments can enter filters.',
    care: {
      growthForm: 'Thin, bright-green, sheet-like blade',
      placement: 'Attach or allow to rest in a well-lit marine macroalgae area with suitable water movement',
      growthRate: 'Fast when light and nutrients are sufficient',
      lightDemand: 'Moderate',
      co2Demand: 'No routine CO₂ injection established for normal marine aquarium use',
      typicalHeight: 'Variable sheet size; trim and remove excess growth',
      plantingOrAttachment: 'Can attach to hard surfaces; do not bury',
      propagation: 'Fragments can grow under suitable conditions',
      notes: [
        'Provide water movement and remove decaying or trapped fragments.',
        'Rapid growth can help export nutrients when harvested.',
        'The image identifies U. lactuca; care observations from genus-level marine-aquarium guidance should not be treated as a complete species-specific profile.'
      ]
    },
    waterTypes: ['Marine'],
    evidenceUrl: 'https://www.petco.com/content/content-hub/home/articlePages/caresheets/aquatic-plant/Marine-Aquatic-Plant-Macroalgae.html',
    evidenceLabel: 'Petco marine macroalgae care sheet — Ulva genus and marine aquarium care context',
    evidenceLevel: 'Moderate',
    imageStatus: 'Image reuse terms verified',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sea_lettuce_in_Brofjorden_2.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Sea_lettuce_in_Brofjorden_2.jpg',
    imageCredit: 'W.carter',
    imageLicense: 'CC0 1.0 Universal',
    imageLicenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    imageNote: 'Commons caption identifies Ulva lactuca growing on a marine quay; uploader dedicated the image to CC0 1.0.',
    southAfricaRegulatoryReview: 'Checked against NEMBA 2020 List 2 (National List of Invasive Marine Plant Species) and the CITES Appendices valid from 5 March 2026: no exact listed-taxon match found for this catalogue identity. The Marine Living Resources Act defines aquatic plants to include algae found in the sea or on the seashore. Regulation 57 prohibits fishing for, collecting or removing an aquatic plant without a permit; it does not itself state that simple home possession of a legally sourced specimen is prohibited. Import, trade, provincial and municipal requirements still need separate verification before any availability guidance. Do not collect wild marine algae without the required permit.',
    batch: 18,
    status: 'Research preview — not yet a completed care profile'
  }
];
