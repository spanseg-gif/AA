import type { CatalogueResearchCandidate } from './catalogue-research';

/**
 * South African freshwater mollusc intake, batch 107.
 * One exact species-level local trade lead was verified and screened against the active exclusion registry.
 */
export const FRESHWATER_MOLLUSC_RESEARCH_CANDIDATES_107: CatalogueResearchCandidate[] = [
  {
    id: 'tylomelania-patriarchalis',
    commonName: 'Yellow-spotted Giant Sulawesi Rabbit Snail',
    scientificName: 'Tylomelania patriarchalis (Sarasin & Sarasin, 1897)',
    category: 'Snails and molluscs',
    subcategory: 'Rabbit snails',
    waterTypes: ['Freshwater'],
    aliases: ['White-spotted Rabbit Snail', 'Giant Sulawesi Rabbit Snail', 'Yellow-spotted Rabbit Snail', 'Elephant Snail'],
    summary: 'A large, soft-substrate-dwelling freshwater rabbit snail endemic to Lake Matano, Sulawesi. A South African retailer lists the exact scientific name; the trade listing was out of stock when checked.',
    caution: 'This is a large, warm-water specialist rather than a generic small cleanup snail. Provide soft sand or mud, stable warm alkaline water, mature grazing surfaces and supplemental food. It is conservation-sensitive in its restricted native lake; favour traceable captive-bred stock. Do not transfer care details from the separate orange-bodied Tylomelania trade form.',
    sourceUrl: 'https://www.heldereef.co.za/freshwater-livestock/shrimp/yellow-spotted-giant-sulawesi-rabbit-snails-tylomelania-patriarchalis/',
    batch: 107,
    reviewedOn: '2027-01-01',
    status: 'Research candidate — not verified for stocking advice',
    references: [
      'https://www.heldereef.co.za/freshwater-livestock/shrimp/yellow-spotted-giant-sulawesi-rabbit-snails-tylomelania-patriarchalis/',
      'https://www.fishi-pedia.com/molluscs/tylomelania-patriarchalis',
      'https://sulawesikeepers.org/conservation-breeding/',
      'https://www.practicalfishkeeping.co.uk/features/articles/snails-from-sulawesi',
      'https://ojs.portalpublikasi.com/index.php/inomatec/article/view/602',
      'https://www.researchgate.net/publication/226774021_Ancient_lakes_as_hotspots_of_diversity_A_morphological_review_of_an_endemic_species_flock_of_Tylomelania_Gastropoda_Cerithioidea_Pachychilidae_in_the_Malili_lake_system_on_Sulawesi_Indonesia'
    ,
      'https://tropicalfishandaquariums.com/snails/'],
    researchNotes: [
      'Local trade evidence: HeldeReef Aquatics lists Yellow Spotted Giant Sulawesi Rabbit Snails and explicitly identifies them as Tylomelania patriarchalis. The listing was out of stock when checked; this proves a South African species-labelled trade listing, not current availability or the identity of every specimen sold under a rabbit-snail name.',
      'Fishipedia lists T. patriarchalis as a freshwater snail and gives a broad size of about 6–10 cm. Its species sheet is still being prepared, so its index classification and size are useful supporting data, not a complete care profile.',
      'A 2026 morphometric study of 115 Lake Matano specimens measured shell lengths of 56.9–102.9 mm. This independently supports a large adult size; use approximately 6–10 cm shell length as a practical planning range.',
      'The species is endemic to Lake Matano in South Sulawesi. Research describes it as a soft-substrate dweller on sand and mud, recorded from shallow water down to deeper lake habitats. Keep it separate from the orange-bodied Tylomelania sp. trade form already listed in AA; that trade form is not established as T. patriarchalis.',
      'Aquatic Arts gives 24.4–29°C, pH 7.5–8.5 and KH 2–15 dKH for captive T. patriarchalis and recommends about 10 US gallons per snail. Fishiotherapy independently gives 23–30°C and pH 7.5–8.5. Practical Fishkeeping gives 27–30°C and pH 7.5–8.5 for Sulawesi Tylomelania generally. A cautious 27–29°C and pH 7.5–8.5 are the overlapping practical starting figures; the KH and tank-volume values remain source-specific rather than validated universal limits. No dependable GH or TDS target was established.',
      'Diet evidence supports an omnivorous scavenger/detritivore role: algae, biofilm, decaying plant matter and supplemental sinking foods, algae wafers or blanched vegetables. Delicate plants may be nibbled. Keep natural grazing available and supplement when it is insufficient. The reviewed sources do not establish a measured species-specific daily ration or fixed feeding frequency; do not invent one.',
      'Practical Fishkeeping describes Tylomelania as live-bearing, with embryos developing in a brood pouch and usually one juvenile released at a time, with slow growth. Sulawesi Keepers specifically says long-term successful breeding of T. patriarchalis is not established. Therefore do not promise routine home breeding or publish a species-specific breeding schedule.',
      'Sulawesi Keepers identifies T. patriarchalis as an endangered Lake Matano endemic and notes concern about poor juvenile recruitment in the wild. This is a conservation context, not a claim about the identity or provenance of any particular shop specimen.',
      'No reliable species-specific lifespan, measured feeding frequency/portion, GH/TDS consensus, or controlled minimum aquarium volume was established. Keep those fields explicitly open rather than copying values from other Tylomelania species.',
      'Tropical Fish & Aquariums lists Rabbit Snails at genus level (Tylomelania) with typical adult size 6–10 cm, 24–29°C, pH 7.2–8.2 and livebearing, usually one young at a time. This broadly overlaps the species-specific size and warm-water references, but it is a genus-level comparison and should not replace T. patriarchalis locality-specific water chemistry or habitat evidence.',
    ],
    profile: {
      identification: 'A large rabbit snail with a long, sculptured, conical shell and a dark body marked with pale yellow or white spots. Shell length is commonly planned around 6–10 cm; individual study specimens ranged from about 5.7 to 10.3 cm.',
      origin: 'Endemic to Lake Matano, South Sulawesi, Indonesia.',
      habitat: 'Freshwater lake habitat. Species-level research describes it as a soft-substrate dweller on sand and mud, occurring from shallow margins into deeper lake areas.',
      aquariumRequirements: 'Freshwater only. Use a mature, stable, spacious aquarium with soft substrate, grazing surfaces, hiding places and reliable filtration. This is a large specialist snail, not a generic nano-tank cleanup animal. One specialist retailer suggests about 10 US gallons per snail, but a controlled universal minimum has not been established.',
      substrate: 'Provide soft fine sand or mud that the snail can move through and sift. Include stable rocks or wood for shelter and biofilm; avoid sharp or unstable hardscape.',
      filtration: 'Maintain stable, clean, well-oxygenated water with established biological filtration. No species-specific flow rate or filter type was established.',
      lighting: 'Avoid excessively bright, exposed conditions. Provide shaded retreats and crevices; genus-level specialist observations report that wild-origin Tylomelania often retreat when lighting is too intense.',
      waterParameters: 'A specialist captive-care source gives pH 7.5–8.5 and KH 2–15 dKH. Treat KH as a single-source guide, not a validated species-wide range. No reliable GH or TDS target was established.',
      temperature: 'About 27–29°C is a cautious starting range based on overlapping specialist aquarium and Sulawesi Tylomelania habitat guidance. Published ranges vary and some are genus-level rather than specific to this species.',
      feeding: 'An omnivorous scavenger/detritivore that grazes algae and biofilm and consumes decaying plant matter. Supplement with suitable sinking foods, algae wafers and blanched vegetables. Offer small amounts that can be consumed and remove leftovers; maintain natural grazing. A measured daily portion and species-specific feeding frequency were not established, so do not prescribe a fixed ration.',
      suitableTankmates: 'Potentially suitable with peaceful small fish and dwarf shrimp that do not attack snails, provided food is not monopolised and the aquarium is large enough. Monitor actual interactions.',
      incompatibleSpecies: 'Avoid snail-eating or predatory fish, large crayfish and aggressive invertebrates. Avoid heavy food competition that prevents the snail from reaching supplemental food.',
      commonProblems: 'Starvation in a clean aquarium with little algae or biofilm; stress from unstable water conditions; shell deterioration where mineral supply is inadequate; and poor welfare in undersized tanks without suitable soft substrate or shelter.',
      communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a warm, stable, spacious freshwater aquarium with soft sand or mud, grazing surfaces, supplemental feeding and peaceful tankmates. Its adult size and specialist conditions make it unsuitable as an assumed beginner cleanup snail.' },
      reproduction: {
        breedingConditions: 'Tylomelania are live-bearing snails with embryos developing inside a brood pouch. Aquarium reproduction is reported for the genus, but Sulawesi Keepers says long-term successful breeding of T. patriarchalis is not established.',
        eggsOrYoung: 'A developed juvenile is released from the female, generally one at a time. Genus-level sources report slow juvenile growth; a species-specific interval and juvenile schedule are not established.',
        parentalCare: 'Embryos are retained and develop within the female brood pouch before release. No further parental care after release was established.'
      },
      southAfricaStatus: '',
      researchStatus: 'Identity, South African trade listing, native range, adult size, broad habitat, diet and provisional aquarium conditions are researched. Remaining gaps: species-specific feeding frequency and portion, lifespan, GH/TDS consensus, controlled minimum tank size and dependable long-term captive breeding.'
    }
  }
];
