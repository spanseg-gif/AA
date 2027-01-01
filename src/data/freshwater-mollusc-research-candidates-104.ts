import type { CatalogueResearchCandidate } from './catalogue-research';

/**
 * South African freshwater mollusc intake, batch 104.
 * Trade listings establish local relevance, not universal stock or exact identity.
 */
export const FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_104: CatalogueResearchCandidate[] = [
  {
    id: 'anentome-helena',
    commonName: 'Assassin Snail',
    scientificName: 'Anentome helena (von dem Busch, 1847) — trade identity provisional',
    category: 'Snails and molluscs',
    subcategory: 'Other freshwater molluscs',
    waterTypes: ['Freshwater'],
    aliases: ['Clea helena', 'Helena Snail', 'Assassin Snails'],
    summary: 'A predatory freshwater snail sold in the South African aquarium trade for feeding on other snails. Retail use of the name does not guarantee every specimen is correctly identified as Anentome helena.',
    caution: 'Predatory snail: it hunts and consumes other snails and may affect a deliberately maintained snail population. Do not assume it is safe with small ornamental snails. It is not a solution for correcting overfeeding or poor aquarium maintenance. Trade identity remains provisional because aquarium literature has questioned whether all snails sold under the traditional Clea helena name are the same species.',
    sourceUrl: 'https://www.artsfishroom.co.za/collections/snails',
    batch: 104,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://www.artsfishroom.co.za/collections/snails',
      'https://www.wazeersaquariums.co.za/tropical/crustaceans-snails-shrimp',
      'https://www.marinespecies.org/aphia.php?p=taxlist&tName=Clea+helena',
      'https://pubmed.ncbi.nlm.nih.gov/28828249/',
      'https://keys.lucidcentral.org/keys/v3/freshwater_molluscs/key/australian_freshwater_molluscs/Media/Html/entities/anentome_helena.htm',
      'https://www.fishi-pedia.com/molluscs/clea-helena'
    ,
      'https://tropicalfishandaquariums.com/snails/'],
    researchNotes: [
      'South African trade evidence: Art’s Fish Room lists Assassin Snails with the name Clea helena; Wazeers Aquariums lists Assassin Snails in its crustaceans and shrimp category. These are evidence of local aquarium-trade relevance, not proof of current stock.',
      'WoRMS accepts Anentome helena and treats Clea helena as a synonym. NCBI Taxonomy also lists Anentome helena as the current name.',
      'A 2017 molecular and morphological revision supports separating Anentome from Clea and notes that the aquarium-trade concept of “Clea helena” may include multiple taxa. Therefore retain the accepted name with a trade-identity caveat until specimens are verified.',
      'The species account describes a freshwater predator/scavenger feeding on worms, gastropods and carrion. Aquarium use as a snail predator is consistent with the South African trade label.',
      'Do not assign a detailed parameter range, minimum tank size, breeding profile or compatibility verdict from the retail listing alone. A full species profile remains pending.',
      'Tropical Fish & Aquariums lists Assassin Snail (Anentome helena) at 2–3 cm, 22–27°C and pH 7.0–8.0, and describes it as peaceful toward fish but predatory toward other snails. It reports slow reproduction with one egg at a time. These are useful comparison values, but the page does not resolve the provisional trade identity or establish a universal tank minimum.',
    ]
  },
  {
    id: 'tylomelania-orange-rabbit-trade',
    commonName: 'Orange Volcano Rabbit Snail',
    scientificName: 'Tylomelania sp. (orange-bodied Sulawesi trade form; exact species unconfirmed)',
    category: 'Snails and molluscs',
    subcategory: 'Rabbit snails',
    waterTypes: ['Freshwater'],
    aliases: ['Orange Rabbit Snail', 'Orange Volcano Rabbit Snail', 'Orange Tylomelania', 'Sulawesi Rabbit Snail'],
    summary: 'An orange-bodied Sulawesi rabbit-snail trade form listed by a South African aquarium retailer. The trade name alone does not establish a particular Tylomelania species.',
    caution: 'Keep the identification at genus level until the supplier provides a traceable species name or diagnostic photographs. Sulawesi Tylomelania are specialised freshwater snails; do not apply one species’ precise water parameters or adult size to every trade form. Their natural lake habitats are conservation-sensitive, so captive-bred origin should be established and wild collection should not be encouraged.',
    sourceUrl: 'https://www.wazeersaquariums.co.za/tropical/crustaceans-snails-shrimp',
    batch: 104,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://www.wazeersaquariums.co.za/tropical/crustaceans-snails-shrimp',
      'https://aqualibs.com/aquarium-snails/orange-rock-snail-orange-tylomelania/',
      'https://www.aqua-imports.com/product/orange-rabbit-snail/',
      'https://www.blackwaterbotanicalaquariums.co.uk/knowledge/rabbit-snail-tylomelania-gemmifera-habitat-and-care/',
      'https://www.fishi-pedia.com/molluscs/tylomelania-patriarchalis',
      'https://www.heldereef.co.za/freshwater-livestock/shrimp/yellow-spotted-giant-sulawesi-rabbit-snails-tylomelania-patriarchalis/',
      'https://sulawesikeepers.org/do-you-know-sulawesi-snails/'
    ,
      'https://tropicalfishandaquariums.com/snails/'],
    researchNotes: [
      'South African trade evidence: Wazeers Aquariums lists “Orange Volcano Rabbit Snail” and labels it Sulawesi. This establishes a local trade lead, not a verified species or current stock status.',
      'Orange Rabbit Snail and Orange Tylomelania are trade names applied to orange-bodied Sulawesi Tylomelania. Sources use different species names for orange forms; the retailer listing does not supply a binomial.',
      'Some overseas sources identify particular orange forms as Tylomelania gemmifera, but that species-level identification cannot be transferred to the South African listing without specimen-level evidence.',
      'Use Tylomelania sp. for this research candidate. Do not create separate entries for Orange Rabbit, Orange Rock or Orange Volcano names unless evidence establishes distinct taxa.',
      'Sulawesi Keepers describes the commonly traded orange form as Tylomelania sp. “Poso 1 – Orange”, associated with Lake Poso. The South African Wazeers listing does not state this locality or designation, so it remains a comparison lead rather than a confirmed identity.' ,
      'Fishipedia has a separate species sheet for Tylomelania patriarchalis, describing a dark black/brown/white animal around 6–10 cm. HeldeReef also lists T. patriarchalis explicitly in South Africa. These are distinct evidence for a named species and do not identify the orange-bodied Wazeers trade form; keep the existing orange candidate at Tylomelania sp. and create no synonym or duplicate link.',
      'No South African species-specific care consensus, adult size, tank minimum, breeding details or captive-bred provenance is established in this intake.',
      'Tropical Fish & Aquariums gives genus-level Rabbit Snail guidance for Tylomelania: 6–10 cm, 24–29°C and pH 7.2–8.2, with livebearing and one young at a time. This is a broad genus comparison only; it does not identify the orange-bodied South African trade form as T. patriarchalis or any other named species. Keep this candidate at Tylomelania sp.',
    ]
  }
];
