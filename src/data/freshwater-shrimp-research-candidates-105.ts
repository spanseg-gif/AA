import type { CatalogueResearchCandidate } from './catalogue-research';

/**
 * South African freshwater shrimp intake, batch 105.
 * Local trade evidence supports Caridina mariae as a relevant aquarium taxon.
 * Trade colour forms remain aliases, not separate species.
 */
export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_105: CatalogueResearchCandidate[] = [
  {
    id: 'caridina-mariae',
    commonName: 'Tiger Shrimp',
    scientificName: 'Caridina mariae Klotz & von Rintelen, 2014',
    category: 'Crustaceans',
    subcategory: 'Freshwater shrimp',
    waterTypes: ['Freshwater'],
    aliases: [
      'Orange Eye Red Tiger Shrimp',
      'Orange Eye Blue Tiger Shrimp',
      'Orange Eye Blonde Tiger Shrimp',
      'Aura Blue Tiger Shrimp',
      'Blue Tiger Shrimp',
      'Tiger Caridina'
    ],
    summary: 'A small freshwater Caridina from southern China, represented in the aquarium trade by several selectively bred tiger-pattern colour forms. South African listings identify Orange Eye Red Tiger as Caridina mariae.',
    caution: 'Do not merge every product called “Tangerine Tiger” into this species: some South African sellers label that form Caridina serrata. Keep Caridina mariae and C. serrata distinct unless specimen-level evidence supports a synonym or trade-name correction. The exact identity of every colour-line listing still depends on the supplier’s identification.',
    sourceUrl: 'https://mcmerwe.co.za/shop/orange-eye-red-tiger-shrimp/',
    batch: 105,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://mcmerwe.co.za/shop/orange-eye-red-tiger-shrimp/',
      'https://fishhub.co.za/species/aura-blue-tiger-shrimp',
      'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-red-tiger/',
      'https://saturnshrimp.co.za/shop/livestock/freshwater-shrimp/caridina-shrimp/orange-eye-blonde-tiger/',
      'https://www.fishi-pedia.com/crustacea/caridina-mariae-tiger',
      'https://www.fishi-pedia.com/crustacea/caridina-mariae-blue-tiger',
      'https://www.fishi-pedia.com/crustacea/caridina-mariae-super-tiger',
      'https://www.mapress.com/zt/article/view/zootaxa.3889.2.1',
      'https://pubmed.ncbi.nlm.nih.gov/25544138/'
    ],
    researchNotes: [
      'South African local-trade evidence: McMerwe explicitly identifies Orange Eye Red Tiger Shrimp as Caridina mariae. FishHub identifies Aura Blue Tiger as Caridina mariae var. “Aura Blue”. Saturn Shrimp also lists Orange Eye Red Tiger and Orange Eye Blonde Tiger forms.',
      'Fishipedia has separate entries for Caridina mariae “Tiger”, “Blue Tiger”, “Super Tiger”, “Black Tiger” and “Royal Tiger OE”. These are not separate species records; consolidate them under C. mariae as trade/selection forms.',
      'Klotz and von Rintelen (2014) formally described Caridina mariae from southern China and Hong Kong within the C. serrata species group. The original description distinguishes C. mariae from related taxa, including C. serrata.',
      'South African listings use conflicting names for Tangerine Tiger: Aqua Atlantis and Saturn Shrimp label it Caridina serrata, while other trade sources may use Tiger Shrimp broadly. Do not automatically map Tangerine Tiger to C. mariae.',
      'Fishipedia’s species sheet is marked as being prepared. Its reported 2–3 cm size, group behaviour and broad water values are preliminary guidance, not a final consensus profile.',
      'This candidate remains research-only. Complete species-specific husbandry, feeding, breeding, compatibility and source reconciliation before promoting it to a finished profile.'
    ]
  }
];
