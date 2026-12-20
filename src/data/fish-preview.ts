export type FishPreviewRecord = {
  id: string;
  commonName: string;
  scientificName: string;
  formerNames?: string[];
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  imageNote?: string;
  group: string;
  subcategory: string;
  diet: string;
  temperament: string;
  socialNeeds: string;
  difficulty: 'Beginner' | 'Moderate' | 'Advanced' | 'Not assessed';
  temperature: string;
  pH: string;
  hardness: string;
  adultSize: string;
  beginnerNote: string;
  feedingNote: string;
  profile: FishDetailedProfile;
  evidenceUrl: string;
  evidenceLabel: string;
  evidenceLevel: 'Moderate';
  status: 'Research preview — not yet published';
};


export type FishDetailedProfile = {
  identification: string; origin: string; habitat: string; aquariumRequirements: string;
  suitableTankmates: string; incompatibleSpecies: string; commonProblems: string;
  communitySuitability: { verdict: 'Yes' | 'Conditional' | 'No'; reason: string };
  reproduction: { breedingConditions: string; eggsOrYoung: string; parentalCare: string };
  southAfricaStatus: string; researchStatus: string;
};

export const FISH_PREVIEW_RECORDS: FishPreviewRecord[] = [
  {
    id: 'poecilia-reticulata',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Guppy_Poecilia_reticulata.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Guppy_Poecilia_reticulata.jpg', imageCredit: 'Holger Krisp', imageLicense: 'CC BY 3.0',
    imageNote: 'Female guppy; male guppies can have very different colours and tail shapes.', commonName: 'Guppy', scientificName: 'Poecilia reticulata',
    group: 'Livebearers', subcategory: 'Livebearers', diet: 'Omnivore; accepts quality small prepared foods with suitable frozen/live variety',
    temperament: 'Generally peaceful; flowing fins can be targeted by fin-nippers',
    socialNeeds: 'Keep a social group; manage sex ratio and rapid breeding',
    difficulty: 'Beginner', temperature: '17–28 °C', pH: '7.0–8.5', hardness: '8–30 dGH',
    adultSize: 'Up to about 6 cm standard length',
    beginnerNote: 'Prefers moderately hard or harder water long term. Commercial strains vary in health; choose active, well-conditioned stock.',
    feedingNote: 'Small omnivorous foods; offer a varied diet and ensure food is small enough to eat.',
    profile: {"identification":"Small livebearing poeciliid. Males are usually smaller and more colourful, with a gonopodium; females are larger and fuller-bodied. The current photo shows a female.","origin":"Northeastern South America and the southern Caribbean, including Venezuela, Guyana, Suriname, French Guiana and several Caribbean islands. Feral populations occur well outside the native range.","habitat":"Highly adaptable: streams, swamps, ditches and other waters, often with algae, marginal vegetation and aquatic plants. Some wild populations occur in brackish conditions.","aquariumRequirements":"Reference minimum footprint 45 × 30 cm (about 41 L). Keep 17–28 °C, pH 7.0–8.5 and 8–30 dGH; long-term care is best in moderately hard or harder water. Provide plants and floating cover; avoid strong current.","suitableTankmates":"Peaceful livebearers, rasboras, corydoras, small loricariids and similarly sized peaceful tetras where water chemistry overlaps.","incompatibleSpecies":"Avoid fin-nippers such as tiger barbs and serpae tetras, large predators and fish that harass long-finned strains.","commonProblems":"Commercial lines can be weakened by inbreeding and intensive production. Watch for poor condition, deformities, fin damage and persistent harassment of females. Population can increase rapidly; females may retain sperm for months.","communitySuitability":{"verdict":"Conditional","reason":"Generally peaceful, but hard-water needs, long fins, sex ratio and prolific breeding must be planned."},"reproduction":{"breedingConditions":"Very easy livebearer. If keeping both sexes, maintain several females per male to reduce persistent male attention. Dense planting and floating cover improve fry survival.","eggsOrYoung":"Females give birth to live young after roughly 4–6 weeks; broods vary widely, around 5–100 fry.","parentalCare":"No parental care. Adults may eat fry; dense cover or separate rearing improves survival. Stored sperm can allow females to produce young for six months or more after males are removed."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/poecilia-reticulata',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'paracheirodon-innesi',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neonsalmler_Paracheirodon_innesi.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg', imageCredit: 'Holger Krisp', imageLicense: 'CC BY 3.0', commonName: 'Neon tetra', scientificName: 'Paracheirodon innesi',
    formerNames: ['Hyphessobrycon innesi', 'Cheirodon innesi'],
    group: 'Tetras', subcategory: 'Tetras', diet: 'Omnivore; small invertebrates and varied small prepared, frozen or live foods',
    temperament: 'Generally peaceful; very small and can be preyed upon by larger fish',
    socialNeeds: 'Shoaling fish; keep a proper group, with 8–10 or more suggested by the cited profile',
    difficulty: 'Beginner', temperature: '21–25 °C', pH: '4.0–7.5', hardness: '1–12 dGH',
    adultSize: 'Up to about 3 cm standard length',
    beginnerNote: 'Needs stable, clean water and a group. Commercially bred stock quality can vary; observe fish carefully before purchase.',
    feedingNote: 'Use small foods; a varied menu can include quality dried food and suitable frozen/live foods.',
    profile: {"identification":"Small characid with a bright blue-green lateral stripe and red body marking. Distinguish it from cardinal and green neon tetras by the extent and pattern of red.","origin":"Amazonian region of Colombia, Brazil and Peru; confirmed records are geographically separated and the full natural distribution remains uncertain.","habitat":"Mainly acidic forest streams and small tributaries, often with leaf litter, submerged wood, dim light and low mineral content.","aquariumRequirements":"Reference minimum footprint 60 × 30 cm (about 54 L). Keep 21–25 °C, pH 4.0–7.5 and 1–12 dGH. Use a mature stable aquarium with dim lighting, plants, driftwood and gentle filtration. Keep at least 8–10 together.","suitableTankmates":"Similarly sized peaceful characins, small hatchetfish, pencilfish, smaller peaceful catfish and non-predatory small-to-medium cichlids only where water parameters match.","incompatibleSpecies":"Avoid large or predatory fish, aggressive cichlids, fin-nippers and tankmates large enough to swallow them. Avoid abrupt temperature changes and unstable immature tanks.","commonProblems":"Commercial strains may show poor condition and deformities. Neon tetra disease is a serious microsporidian infection; white patches, restlessness, increased respiration or a fish separating from the shoal are warning signs. Columnaris can resemble it, so diagnosis must not be guessed from appearance alone.","communitySuitability":{"verdict":"Yes","reason":"Peaceful shoaling fish for a carefully planned community of similarly sized, non-predatory species with compatible soft-water conditions."},"reproduction":{"breedingConditions":"Use a dedicated dim spawning tank with fine-leaved plants or mesh. Breeding water is softer and more acidic than general care: about pH 5.5–6.5, 1–5 dGH and 26.5–29 °C. Condition with small live foods.","eggsOrYoung":"Egg-scatterer. Eggs are deposited among plants or fall through mesh; they usually hatch in 24–36 hours and fry become free-swimming several days later.","parentalCare":"None. Adults eat eggs and should be removed after spawning. Eggs and early fry are light-sensitive; start fry on infusoria-type food."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/paracheirodon-innesi',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'betta-splendens',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bettasplendens.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Bettasplendens.jpg', imageCredit: 'Funfood', imageLicense: 'CC BY-SA 3.0', commonName: 'Siamese fighting fish (Betta)', scientificName: 'Betta splendens',
    formerNames: ['Siamese fighting fish'],
    group: 'Bettas', subcategory: 'Bettas', diet: 'Primarily animal-based; specialist betta pellets plus appropriate frozen/live foods',
    temperament: 'Territorial; individual housing is the safer beginner default, especially for males',
    socialNeeds: 'Do not house males together; community tankmates require careful individual assessment',
    difficulty: 'Moderate', temperature: '22–30 °C', pH: '6.0–8.0', hardness: '1–15 dGH',
    adultSize: 'Up to about 7 cm standard length',
    beginnerNote: 'Needs a heated, filtered, appropriately sized and covered aquarium with gentle flow; tiny bowls are not suitable.',
    feedingNote: 'Choose small, protein-rich foods formulated for bettas; avoid relying on generic flakes alone.',
    profile: {"identification":"Labyrinth fish with many wild and ornamental forms. Domestic strains vary greatly in colour, body shape and fin length; the pictured specimen is an aquarium form.","origin":"Central Thailand. Records from other parts of Southeast Asia may refer to related Betta species or introduced populations.","habitat":"Still or sluggish waters including rice paddies, swamps, ditches, streams and ponds, often shaded by submerged, surface or marginal vegetation. Natural habitats can have low dissolved oxygen.","aquariumRequirements":"Reference minimum footprint 45 × 30 cm (about 41 L) for one fish. Keep 22–30 °C, pH 6.0–8.0 and 1–15 dGH. Provide a heated, planted, shaded aquarium, surface cover, shelter, gentle filtration and access to warm humid air. Use a secure lid; bettas can jump.","suitableTankmates":"Safest default is individual housing. Some individuals may tolerate carefully selected small, peaceful species from similar habitats, but this is exceptional and requires a backup plan and close monitoring.","incompatibleSpecies":"Do not keep males together. Avoid fish with long flowing fins or similar body shapes, fin-nippers, aggressive species and tankmates that outcompete the betta for food.","commonProblems":"Tiny bowls and jars are unsuitable. Strong current, lack of surface access, chilling, poor water quality, obesity from overfeeding and stress from unsuitable tankmates are avoidable risks. Mass-produced strains may have genetic defects or health issues.","communitySuitability":{"verdict":"No","reason":"Not recommended for a standard community aquarium. Individual housing is the safest default; exceptions are individual-specific and cannot be guaranteed."},"reproduction":{"breedingConditions":"Bubble-nest breeder. Provide warm stable water, floating vegetation and ample cover for the female. A tight-fitting cover is important so fry have warm, humid air for labyrinth-organ development.","eggsOrYoung":"The male places fertilised eggs in a bubble nest. Eggs usually hatch in 24–48 hours; fry remain in the nest for another 3–4 days before free swimming.","parentalCare":"The male guards and tends the nest, returning fallen eggs or larvae. Separate the female if harassed; remove the male once fry swim freely. Fry need very small first foods."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/betta-splendens',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'xiphophorus-maculatus',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Two_Xiphophorus_maculatus_in_aquarium.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Two_Xiphophorus_maculatus_in_aquarium.jpg', imageCredit: 'Carlosar', imageLicense: 'CC BY-SA 3.0',
    imageNote: 'Shows two aquarium platies; commercial colour varieties can look quite different.', commonName: 'Platy', scientificName: 'Xiphophorus maculatus',
    formerNames: ['Southern platyfish'],
    group: 'Livebearers', subcategory: 'Livebearers', diet: 'Omnivore; include plant matter alongside suitable prepared and small animal foods',
    temperament: 'Generally peaceful; males may persistently pursue females',
    socialNeeds: 'Plan sex ratio and breeding; provide planted cover',
    difficulty: 'Beginner', temperature: '20–26 °C', pH: '7.0–8.2', hardness: '10–30 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'Needs moderately hard or harder water; not a good choice for persistently soft, acidic conditions.',
    feedingNote: 'A varied omnivorous diet; do not assume a single algae food is nutritionally complete.',
    profile: {"identification":"Small livebearing platy with many selectively bred colour and fin varieties. Males are smaller and have a gonopodium; some commercial forms may be hybrids with other Xiphophorus species.","origin":"Atlantic coastal plain of Mexico, Guatemala, Belize and Nicaragua. Most aquarium fish are commercially bred.","habitat":"Streams and rivers. Aquarium strains are adaptable but require moderately hard or harder water for long-term health.","aquariumRequirements":"Reference minimum footprint 60 × 30 cm (about 54 L). Keep 20–26 °C, pH 7.0–8.2 and 10–30 dGH. A planted aquarium is beneficial. Do not keep long-term in soft, acidic water.","suitableTankmates":"Peaceful community fish of similar size that tolerate moderately hard, alkaline water. Other calm livebearers and small schooling fish may work where temperature and water chemistry overlap.","incompatibleSpecies":"Avoid large predators, aggressive fish and persistent fin-nippers. Do not combine species solely on temperament if their water requirements conflict.","commonProblems":"Intensive commercial breeding and inbreeding can reduce hardiness; some lines are prone to disease and premature death. Male attention can be relentless when too few females are present. Continual fry production can overcrowd a tank.","communitySuitability":{"verdict":"Yes","reason":"Peaceful community fish when kept in suitable hard water with compatible tankmates and a managed sex ratio."},"reproduction":{"breedingConditions":"Livebearer that breeds readily in a mature aquarium. If keeping both sexes, keep several females per male and provide dense planting. Avoid using breeding traps as long-term fry-rearing spaces.","eggsOrYoung":"Gestation is around 4–6 weeks; broods of up to about 80 fry are reported. Fry are relatively large and can accept suitable powdered food or newly hatched brine shrimp.","parentalCare":"No meaningful parental care. The source reports adults generally do not eat their young, but separating a gravid female for birth can improve control and survival."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'danio-rerio',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zebrafisch.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Zebrafisch.jpg', imageCredit: 'Azul', imageLicense: 'Copyrighted free use (Commons file page)',
    imageNote: 'Long-finned/fantail breeding form, not the standard short-fin form. Use as a species reference, not a morph standard.', commonName: 'Zebra danio', scientificName: 'Danio rerio',
    formerNames: ['Brachydanio rerio'],
    group: 'Danios', subcategory: 'Danios', diet: 'Omnivore; small prepared foods and appropriately sized frozen/live foods',
    temperament: 'Active and generally peaceful; its speed and activity can stress slower fish',
    socialNeeds: 'Shoaling fish; provide a group and ample horizontal swimming space',
    difficulty: 'Beginner', temperature: '18–25 °C', pH: '6.0–8.0', hardness: '5–20 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'Very active swimmer. The cited profile recommends a long footprint; do not select a tank by litres alone.',
    feedingNote: 'Small floating or slowly sinking foods that all fish can reach; avoid overfeeding.',
    profile: {"identification":"Small active cyprinid with horizontal blue and silver stripes. Leopard-spotted and golden forms are colour variants; long-fin and transgenic forms should be labelled separately.","origin":"Current evidence supports native populations in India and Bangladesh; some older records elsewhere likely represent similar species or misidentifications.","habitat":"Seasonally variable shallow waters, marginal pools, rice paddies and slower stream sections, often with silt, vegetation and seasonal flooding.","aquariumRequirements":"Reference minimum footprint 90 × 30 cm (about 81 L), because this is a very active swimmer. Keep 18–25 °C, pH 6.0–8.0 and 5–20 dGH. Provide a long open swimming lane, plants, floating cover and moderate movement. Keep at least 8–10.","suitableTankmates":"Peaceful, active fish of similar size, including compatible small cyprinids, tetras, livebearers, rainbowfish, some anabantoids, catfish and loaches, where water needs overlap.","incompatibleSpecies":"Avoid large predators, very slow or delicate fish that may be stressed by constant activity, and fish small enough to be eaten. Do not use a short tank just because the fish is small.","commonProblems":"Poor-quality mass-produced stock may show deformities. Microsporidial infections can cause wasting, white patches or spinal curvature; similar symptoms can have different causes and require careful diagnosis.","communitySuitability":{"verdict":"Yes","reason":"Peaceful and adaptable, but only with enough horizontal swimming room and similarly robust, compatible tankmates."},"reproduction":{"breedingConditions":"Egg-scattering free spawner. Condition adults, then use a separate dim spawning tank with fine plants or mesh so eggs fall beyond adult reach. Slightly acidic to neutral water near the warmer end of the normal range is used.","eggsOrYoung":"Eggs usually hatch in roughly 24–36 hours; fry become free-swimming a few days later. Begin with infusoria or very fine food, then introduce larger live foods.","parentalCare":"None. Adults eat eggs and should be removed after spawning. Use a mature sponge filter for fry."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/danio-rerio',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'osteogaster-aenea',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Female_Bronze_Corydoras_(Corydoras_aeneus).jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Female_Bronze_Corydoras_(Corydoras_aeneus).jpg', imageCredit: 'Andrew Keller', imageLicense: 'CC0 1.0', commonName: 'Bronze cory', scientificName: 'Osteogaster aenea',
    formerNames: ['Corydoras aeneus'],
    group: 'Catfish', subcategory: 'Corydoras', diet: 'Omnivore; sinking foods formulated for bottom-feeding catfish plus suitable frozen/live foods',
    temperament: 'Peaceful bottom-dweller',
    socialNeeds: 'Social species; keep a group. Provide suitable substrate and access to food at the bottom.',
    difficulty: 'Beginner', temperature: '21–27 °C', pH: '6.0–8.0', hardness: '2–15 dGH',
    adultSize: 'Up to about 7.5 cm standard length',
    beginnerNote: 'Taxonomic name has changed from the familiar Corydoras aeneus. Commercial fish sold under this name may have uncertain origins/identity.',
    feedingNote: 'Use sinking foods sized for the fish; ensure it receives food rather than assuming leftovers are enough.',
    profile: {"identification":"Armoured catfish long known in the trade as Corydoras aeneus. The identity of many commercially bred fish is uncertain; similar-looking taxa and historical trade names have been mixed.","origin":"Described from Trinidad. A much wider South American distribution is reported, but the apparent range may represent a complex of similar species rather than one confirmed taxon.","habitat":"Freshwater bottom-dweller. Use a clean, well-oxygenated aquarium with fine sand or smooth rounded gravel and secure cover. A precise species-specific wild habitat description needs further corroboration.","aquariumRequirements":"Reference minimum footprint 80 × 30 cm (about 72 L). Keep 21–27 °C, pH 6.0–8.0 and 2–15 dGH. Use fine sand ideally; smooth rounded gravel is acceptable if scrupulously clean. Provide cover and a group of at least 4–6.","suitableTankmates":"Peaceful community fish occupying other levels and sharing water conditions. Select other corydoras carefully; avoid mixing uncertain commercial forms if identity matters.","incompatibleSpecies":"Avoid aggressive bottom-dwellers, large predators, sharp substrate and tankmates that monopolise sinking food. It is not a cleaner fish.","commonProblems":"Identity confusion is a major trade issue. Poor substrate hygiene and lack of a proper group can cause stress or barbel damage. It needs its own complete diet; do not rely on leftovers.","communitySuitability":{"verdict":"Yes","reason":"Peaceful and gregarious in a compatible community with clean soft substrate and enough floor space. Confirm commercial-stock identity."},"reproduction":{"breedingConditions":"Condition a group with varied foods. A common approach is about two males per female, followed by a large 50–70% cooler-water change, increased oxygenation and flow when females are full of eggs.","eggsOrYoung":"Eggs attach to glass, fine-leaved plants or spawning mops. Incubation is normally around 3–4 days; fry take small live foods after yolk absorption.","parentalCare":"None. Remove adults after spawning or move eggs to a similarly oxygenated container; keep water clean and protect eggs from fungus."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Commercial-stock identity, independent corroboration, South African legal review and final publication review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/osteogaster-aenea/',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'puntius-titteya',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puntius_titteya.JPG?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Puntius_titteya.JPG', imageCredit: 'Jakub Friedl', imageLicense: 'CC BY-SA 3.0',
    imageNote: 'Female cherry barb; males are typically more intensely red.', commonName: 'Cherry barb', scientificName: 'Puntius titteya',
    group: 'Barbs', subcategory: 'Barbs', diet: 'Omnivore; small prepared foods with suitable frozen/live variety',
    temperament: 'Generally peaceful schooling barb',
    socialNeeds: 'Keep a group; the cited profile suggests at least 6–10',
    difficulty: 'Beginner', temperature: '20–27 °C', pH: '6.0–8.0', hardness: '2–20 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'A planted aquarium with cover is useful. Wild populations are native to Sri Lanka; check conservation and sourcing information before purchase.',
    feedingNote: 'Small varied foods appropriate to its omnivorous diet.',
    profile: {"identification":"Small barb with a distinctive dark lateral marking. Males become slimmer and more intensely red; females are generally fuller and less colourful. Albino and selectively bred red strains occur.","origin":"Endemic to the wet-zone river basins of southwestern Sri Lanka, especially the Kelani and Nilwala systems.","habitat":"Shallow, shaded forest streams with clear or slightly stained water, sandy bottoms, leaf litter and overhanging vegetation. Wild habitats are threatened by forest loss and degradation.","aquariumRequirements":"Reference minimum footprint 60 × 30 cm (about 54 L). Keep 20–27 °C, pH 6.0–8.0 and 2–20 dGH. Use plants, dark substrate, floating cover, driftwood and leaf litter. Provide gentle-to-moderate movement and a shoal of 6–10 or more.","suitableTankmates":"Peaceful small cyprinids, tetras, livebearers, rainbowfish, suitable anabantoids, catfish and loaches where water requirements and adult size overlap.","incompatibleSpecies":"Avoid large predators, aggressive fish and fin-nippers. Do not keep as a tiny group; low numbers can increase skittishness.","commonProblems":"Wild populations face habitat degradation. Choose traceable captive-bred fish where possible. Poor group size and aggressive tankmates can cause chronic stress.","communitySuitability":{"verdict":"Yes","reason":"Peaceful shoaling barb for a planned community with similar-sized fish and compatible water conditions."},"reproduction":{"breedingConditions":"Egg-scattering free spawner. Condition adults, then use a dim spawning tank with fine-leaved plants, spawning mops or a mesh/marble barrier. Slightly acidic to neutral water and good oxygenation are useful.","eggsOrYoung":"Eggs are scattered among plants or fall through mesh; they hatch in about 24–48 hours and fry become free-swimming roughly a day later.","parentalCare":"None. Adults may eat eggs and should be removed once spawning is observed. Start fry on infusoria-grade food, then microworm or Artemia nauplii."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, conservation/sourcing and South African legal review remain outstanding."},
    evidenceUrl: 'https://www.seriouslyfish.com/species/puntius-titteya',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  }
];
