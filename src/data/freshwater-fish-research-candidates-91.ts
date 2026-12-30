import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'National screen: the AA fish exclusion register and NEMBA 2020 List 7 were checked by accepted name, recorded taxonomic combinations and genus; no match was found for Danio choprae or genus Danio. The operative freshwater TOPS list (Government Notice R.151 of 2007, as amended by R.1187 in December 2007) was checked by accepted name, the recorded combinations and genus; no Danio listing was found. The 2023 replacement list was withdrawn before coming into force. This is not full legal clearance. For alien freshwater fish already within South Africa when NEMBA Notice 2 took effect, paragraph 1(e) provides a limited section 65(1) exemption, except release into rivers, wetlands, natural lakes and estuaries. Later imports require risk assessment, import authorisation and entry in SANBI’s register of alien species legally imported into the Republic. Provincial possession/movement rules, current freshwater aquarium import whitelist, veterinary import permit and specimen provenance remain NOT YET CHECKED as separate requirements. Never release aquarium fish or aquarium water.';

export const FRESHWATER_FISH_RESEARCH_CANDIDATES_91: CatalogueResearchCandidate[] = [
  {
    id: 'danio-choprae',
    commonName: 'Glowlight Danio',
    scientificName: 'Danio choprae',
    category: 'Fish',
    subcategory: 'Danios',
    waterTypes: ['Freshwater'],
    aliases: ['Celestichthys choprae', 'Brachydanio choprai', 'Danio choprai'],
    batch: 91,
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A small, active schooling danio from rocky streams in northern Myanmar.',
    caution: 'Research candidate only, not a stocking recommendation. Seriously Fish gives an adult standard length of about 30 mm, a minimum base footprint of 80 × 30 cm (about 72 L), 16–26°C, pH 6.0–8.0 and hardness 1–12 dGH. Keep a group of at least 8–10 and use a tightly fitting lid: danios are accomplished jumpers. Males may spar and establish a hierarchy; occasional fin-nipping can occur between group members, so avoid too-small groups and monitor individuals. A quality small-pellet or flake staple can be supplemented with suitably sized frozen or live foods. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/danio-choprae',
    references: [
      'https://www.seriouslyfish.com/species/danio-choprae',
      'https://www.gbif.org/taxon/343ZT',
      'https://www.fishbase.se/summary/24366',
      'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=52801'
    ],
    researchNotes: [
      'GBIF / Catalogue of Life and the California Academy of Sciences Catalog of Fishes recognise Danio choprae Hora, 1928 as the accepted name.',
      'Celestichthys choprae is a former generic placement. Brachydanio choprai and Danio choprai are older combinations or incorrect subsequent spellings; they are searchable aliases, not separate species.',
      'Do not confuse Glowlight Danio with Glowlight Tetra. Danio choprae is a small Asian cypriniform fish, not a South American characin.',
      'It closely resembles Danio flagrans; reliable identification should use the diagnostic features described in the taxonomic literature rather than colour alone.',
      'FishBase reports freshwater habitat, upper Irrawaddy drainage in Myanmar, and maximum length around 3.1 cm standard length. Its IUCN status is recorded as Least Concern in the available FishBase summary.'
    ]
  }
];
