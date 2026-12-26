export type FishPreviewRecord = {
  id: string;
  commonName: string;
  scientificName: string;
  waterTypes?: ('Freshwater' | 'Brackish' | 'Marine')[];
  formerNames?: string[];
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: string;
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
  expandedResearch: {
    lifespan: string; feedingInNature: string; feedingInAquarium: string; behaviour: string;
    aquariumSetup: string; sexing: string; healthAndQuarantine: string; conservationAndSourcing: string;
    evidenceNotes: string; sources: { label: string; url: string }[];
  };
  evidenceUrl: string;
  evidenceLabel: string;
  evidenceLevel: 'Moderate';
  status: 'Research preview — not yet published';
};


export type FishDetailedProfile = {
  identification: string; origin: string; habitat: string; aquariumRequirements: string;
  substrate?: string; filtration?: string; lighting?: string; waterParameters?: string; temperature?: string;
  feeding?: string; suitableTankmates: string; incompatibleSpecies: string; commonProblems: string;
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
    group: 'Livebearers', subcategory: 'Common Guppy', diet: 'Omnivore; accepts quality small prepared foods with suitable frozen/live variety',
    temperament: 'Generally peaceful; flowing fins can be targeted by fin-nippers',
    socialNeeds: 'Keep a social group; manage sex ratio and rapid breeding',
    difficulty: 'Beginner', temperature: '17–28 °C', pH: '7.0–8.5', hardness: '8–30 dGH',
    adultSize: 'Up to about 6 cm standard length',
    beginnerNote: 'Prefers moderately hard or harder water long term. Commercial strains vary in health; choose active, well-conditioned stock.',
    feedingNote: 'Small omnivorous foods; offer a varied diet and ensure food is small enough to eat.',
    profile: {"identification":"Small livebearing poeciliid. Males are usually smaller and more colourful, with a gonopodium; females are larger and fuller-bodied. The current photo shows a female.","origin":"Northeastern South America and the southern Caribbean, including Venezuela, Guyana, Suriname, French Guiana and several Caribbean islands. Feral populations occur well outside the native range.","habitat":"Highly adaptable: streams, swamps, ditches and other waters, often with algae, marginal vegetation and aquatic plants. Some wild populations occur in brackish conditions.","aquariumRequirements":"Reference minimum footprint 45 × 30 cm (about 41 L). Keep 17–28 °C, pH 7.0–8.5 and 8–30 dGH; long-term care is best in moderately hard or harder water. Provide plants and floating cover; avoid strong current.","suitableTankmates":"Peaceful livebearers, rasboras, corydoras, small loricariids and similarly sized peaceful tetras where water chemistry overlaps.","incompatibleSpecies":"Avoid fin-nippers such as tiger barbs and serpae tetras, large predators and fish that harass long-finned strains.","commonProblems":"Commercial lines can be weakened by inbreeding and intensive production. Watch for poor condition, deformities, fin damage and persistent harassment of females. Population can increase rapidly; females may retain sperm for months.","communitySuitability":{"verdict":"Conditional","reason":"Generally peaceful, but hard-water needs, long fins, sex ratio and prolific breeding must be planned."},"reproduction":{"breedingConditions":"Very easy livebearer. If keeping both sexes, maintain several females per male to reduce persistent male attention. Dense planting and floating cover improve fry survival.","eggsOrYoung":"Females give birth to live young after roughly 4–6 weeks; broods vary widely, around 5–100 fry.","parentalCare":"No parental care. Adults may eat fry; dense cover or separate rearing improves survival. Stored sperm can allow females to produce young for six months or more after males are removed."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    expandedResearch: {
      lifespan: "A South African Water Research Commission culture appendix reports about 2–3 years. Treat this as an approximate expectation, not a guarantee; strain, temperature, health and husbandry affect longevity.",
      feedingInNature: "Wild guppies consume zooplankton, small insects and detritus. They forage through the water column and around vegetation.",
      feedingInAquarium: "Offer small omnivore foods in varied rotation: quality micro-pellets or crushed flakes, plus suitable frozen/live foods such as Artemia and small insect larvae. Include some plant/algal material. Feed portions the fish can finish; avoid using one food as the entire diet.",
      behaviour: "Active, social livebearers rather than tightly coordinated shoaling fish. Males continually court females; repeated pursuit can exhaust females. A group with several females per male, dense refuge and a plan for fry is safer than a pair.",
      aquariumSetup: "Use a planted aquarium with open swimming space, gentle-to-moderate flow and floating cover for fry. The current preview reference is 45 × 30 cm footprint; this is a planning reference, not a universal minimum. Avoid mixing ornamental long-fin strains with fin-nippers.",
      sexing: "Males are usually smaller and more colourful and have a narrow gonopodium (modified anal fin). Females are larger-bodied, usually less colourful and have a fan-shaped anal fin; gravid females may show a dark gravid spot.",
      healthAndQuarantine: "Quarantine new fish and observe appetite, swimming, body condition, fins and respiration before mixing. Commercial strains can be affected by intensive breeding. Persistent female harassment, fin damage, wasting and deformity need investigation; do not diagnose disease from one visual sign.",
      conservationAndSourcing: "FishBase records introduced/feral populations in parts of southern Africa, including coastal KwaZulu-Natal. Never release aquarium fish or water into natural systems. South African import/possession rules and supplier provenance still require a current species-specific legal check.",
      evidenceNotes: "The lifespan figure is from a WRC culture appendix; diet and distribution are supported by FishBase. Aquarium values and compatibility remain specialist-care guidance and need independent corroboration before publication.",
      sources: [
        { label: "FishBase — Guppy species summary", url: "https://www.fishbase.org/summary/Poecilia-reticulata" },
        { label: "FishBase — Guppy field guide (South African introduced records)", url: "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=484&genusname=Poecilia&speciesname=reticulata" },
        { label: "South African Water Research Commission — guppy culture appendix", url: "https://www.wrc.org.za/wp-content/uploads/mdocs/1313-1-041.pdf#page=88" },
        { label: "Seriously Fish — Guppy", url: "https://www.seriouslyfish.com/species/poecilia-reticulata" }
      ]
    },
    evidenceUrl: 'https://www.seriouslyfish.com/species/poecilia-reticulata',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'paracheirodon-innesi',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neonsalmler_Paracheirodon_innesi.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg', imageCredit: 'Holger Krisp', imageLicense: 'CC BY 3.0', commonName: 'Neon tetra', scientificName: 'Paracheirodon innesi', waterTypes: ['Freshwater'],
    formerNames: ['Hyphessobrycon innesi', 'Cheirodon innesi'],
    group: 'Tetras', subcategory: 'Tetras', diet: 'Omnivore; small invertebrates and varied small prepared, frozen or live foods',
    temperament: 'Generally peaceful; very small and can be preyed upon by larger fish',
    socialNeeds: 'Shoaling fish; keep a proper group, with 8–10 or more suggested by the cited profile',
    difficulty: 'Beginner', temperature: '21–25 °C', pH: '4.0–7.5', hardness: '1–12 dGH',
    adultSize: 'Up to about 3 cm standard length',
    beginnerNote: 'Needs stable, clean water and a group. Commercially bred stock quality can vary; observe fish carefully before purchase.',
    feedingNote: 'Use small foods; a varied menu can include quality dried food and suitable frozen/live foods.',
    profile: {"identification":"Small characid with a bright blue-green lateral stripe and red body marking. Distinguish it from cardinal and green neon tetras by the extent and pattern of red.","origin":"Amazonian region of Colombia, Brazil and Peru; confirmed records are geographically separated and the full natural distribution remains uncertain.","habitat":"Mainly acidic forest streams and small tributaries, often with leaf litter, submerged wood, dim light and low mineral content.","aquariumRequirements":"Reference minimum footprint 60 × 30 cm (about 54 L). Keep 21–25 °C, pH 4.0–7.5 and 1–12 dGH. Use a mature stable aquarium with dim lighting, plants, driftwood and gentle filtration. Keep at least 8–10 together.","suitableTankmates":"Similarly sized peaceful characins, small hatchetfish, pencilfish, smaller peaceful catfish and non-predatory small-to-medium cichlids only where water parameters match.","incompatibleSpecies":"Avoid large or predatory fish, aggressive cichlids, fin-nippers and tankmates large enough to swallow them. Avoid abrupt temperature changes and unstable immature tanks.","commonProblems":"Commercial strains may show poor condition and deformities. Neon tetra disease is a serious microsporidian infection; white patches, restlessness, increased respiration or a fish separating from the shoal are warning signs. Columnaris can resemble it, so diagnosis must not be guessed from appearance alone.","communitySuitability":{"verdict":"Yes","reason":"Peaceful shoaling fish for a carefully planned community of similarly sized, non-predatory species with compatible soft-water conditions."},"reproduction":{"breedingConditions":"Use a dedicated dim spawning tank with fine-leaved plants or mesh. Breeding water is softer and more acidic than general care: about pH 5.5–6.5, 1–5 dGH and 26.5–29 °C. Condition with small live foods.","eggsOrYoung":"Egg-scatterer. Eggs are deposited among plants or fall through mesh; they usually hatch in 24–36 hours and fry become free-swimming several days later.","parentalCare":"None. Adults eat eggs and should be removed after spawning. Eggs and early fry are light-sensitive; start fry on infusoria-type food."},"southAfricaStatus":"South African import, possession and invasive-species status not checked for this profile; do not infer legality from aquarium-trade availability.","researchStatus":"Species page reviewed and draft fields populated. Independent corroboration, South African legal review and final publication review remain outstanding."},
    expandedResearch: {
      lifespan: "A dependable species-specific aquarium lifespan range was not established from the sources checked for this update. Avoid presenting a single number as guaranteed.",
      feedingInNature: "A small-water-column forager taking tiny aquatic invertebrates and other appropriately sized food items. Its small mouth limits prey size.",
      feedingInAquarium: "Feed very small portions of quality micro-pellets or finely crushed flakes, supplemented with suitably sized frozen/live foods such as Artemia nauplii and Daphnia. Ensure food reaches the whole shoal and is not monopolised by faster tankmates.",
      behaviour: "A peaceful shoaling tetra. Keep a substantial group; the current care reference recommends at least 8–10. Small groups may be more nervous and spend less time displaying natural shoaling behaviour.",
      aquariumSetup: "Use a mature, stable aquarium with a 60 × 30 cm or larger footprint, gentle flow, plants, shaded areas, driftwood and optional leaf litter. The species' natural habitats include acidic, low-mineral forest streams, but captive-bred fish may have different acclimation histories; stability matters more than chasing extreme pH.",
      sexing: "Sexes are difficult to distinguish reliably. Mature females may be fuller-bodied, especially when carrying eggs, but body shape alone is not a dependable identification method.",
      healthAndQuarantine: "Observe stock before purchase for isolation from the shoal, abnormal respiration, white patches, wasting or erratic movement. Neon tetra disease is not diagnosed by a single symptom and can be confused with other conditions. Quarantine new arrivals and avoid abrupt temperature or chemistry changes.",
      conservationAndSourcing: "Wild collection and commercial breeding both occur in the trade. Confirm whether stock is captive-bred or wild-caught where possible; no current South African import/possession determination is recorded here.",
      evidenceNotes: "Habitat, footprint and commercial-strain health concerns are supported by the specialist species profile. Diet and detailed disease guidance need further independent veterinary and ecological corroboration.",
      sources: [
        { label: "Seriously Fish — Neon tetra", url: "https://www.seriouslyfish.com/species/paracheirodon-innesi" },
        { label: "FishBase — Neon tetra", url: "https://www.fishbase.org/summary/Paracheirodon-innesi" }
      ]
    },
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
    expandedResearch: {
      lifespan: "National Geographic reports roughly 2–5 years in captivity. This is a broad reported range, not a promise; breeding line, health, housing and care affect lifespan.",
      feedingInNature: "A surface-oriented predator of small aquatic and terrestrial invertebrates. Its labyrinth organ allows it to gulp air, but this does not make poor water quality or inadequate housing acceptable.",
      feedingInAquarium: "Use a quality betta-specific pellet as a staple, with small frozen/live invertebrate foods such as Artemia, Daphnia or suitable insect larvae for variety. Feed measured portions and monitor body condition; overfeeding and persistent leftovers degrade water quality.",
      behaviour: "Territorial, especially among males. Ornamental strains vary, and long fins can impede swimming. Individual housing is the safest default; community compatibility is an exception that depends on the individual fish, tank layout and a ready separation plan.",
      aquariumSetup: "Provide a heated, filtered, covered aquarium with gentle flow, plants, resting places near the surface and clear access to breathe air. Avoid tiny bowls, strong currents, sharp décor and unheated rooms. Keep warm, humid air above the water with a secure lid while allowing appropriate gas exchange.",
      sexing: "Males often have longer fins and stronger colour, but short-finned males and colourful females exist. Do not sex a betta by colour or fin length alone; inspect body shape and reproductive structures only when confident.",
      healthAndQuarantine: "Watch for clamped fins, loss of appetite, abnormal buoyancy, persistent hiding, damaged fins, lesions or laboured breathing. These signs are non-specific. Test water first, quarantine new fish and seek experienced aquatic veterinary advice for serious or worsening illness.",
      conservationAndSourcing: "The ornamental trade contains many selectively bred forms and hybrids within the Betta splendens group. Ask for the exact identity and breeding source; avoid treating wild-type and domestic forms as interchangeable in conservation claims.",
      evidenceNotes: "The behavioural and labyrinth-organ context is supported by a peer-reviewed husbandry review; the lifespan range is a secondary natural-history reference. The aquarium footprint and parameter recommendations remain specialist-care guidance requiring additional independent review.",
      sources: [
        { label: "Peer-reviewed review — Care and Use of Siamese Fighting Fish for Research", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9334006/" },
        { label: "Seriously Fish — Betta splendens", url: "https://www.seriouslyfish.com/species/betta-splendens" },
        { label: "National Geographic — Betta fish", url: "https://www.nationalgeographic.com/animals/fish/facts/betta-fish" }
      ]
    },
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
    expandedResearch: {
      lifespan: "A reliable, species-specific captive lifespan figure was not confirmed in the sources checked for this update; do not copy a generic livebearer estimate into this profile.",
      feedingInNature: "FishBase describes a mixed diet including worms, small crustaceans, insects and plant matter. This supports treating platies as omnivores rather than algae-only fish.",
      feedingInAquarium: "Use a varied omnivore diet: quality flakes or small pellets, suitable frozen/live invertebrates and foods containing plant or algal ingredients. Feed small portions and ensure subordinate fish receive food.",
      behaviour: "Generally peaceful and active. Males may persistently pursue females; a group containing multiple females per male, plants and visual breaks helps reduce pressure. Expect fry if both sexes are kept.",
      aquariumSetup: "A planted aquarium with open swimming room and a 60 × 30 cm or larger footprint is the current specialist reference. Moderately hard or harder water is important for long-term condition; do not force this species into persistently soft, acidic water.",
      sexing: "Males have a gonopodium (narrow modified anal fin); females have a fan-shaped anal fin and are usually fuller-bodied. Colour varieties are cultivated forms and do not establish a separate species.",
      healthAndQuarantine: "Commercially bred fish may be weakened by intensive production or inbreeding. Quarantine arrivals, assess body condition and swimming, and check water quality before assuming disease. Watch for persistent harassment and uncontrolled population growth.",
      conservationAndSourcing: "FishBase currently reports the species as Data Deficient in its Red List field, assessed in 2018. This is not the same as proof of safety or legality. South African import/possession and invasive-risk status needs a current official check.",
      evidenceNotes: "FishBase supports diet, habitat and livebearing details; Seriously Fish supports hard-water care and planted setup. Lifespan remains an evidence gap.",
      sources: [
        { label: "FishBase — Southern platyfish", url: "https://www.fishbase.org/summary/Xiphophorus_maculatus.html" },
        { label: "Seriously Fish — Platy", url: "https://www.seriouslyfish.com/species/xiphophorus-maculatus" }
      ]
    },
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
    expandedResearch: {
      lifespan: "A dependable lifespan figure was not confirmed from the species sources checked in this update. Research-laboratory longevity and aquarium longevity should not be treated as interchangeable.",
      feedingInNature: "An opportunistic small-food feeder in shallow vegetated waters. Natural diet includes small aquatic invertebrates and other tiny food items; exact diet varies with habitat and season.",
      feedingInAquarium: "Offer small floating and slowly sinking omnivore foods, with suitably sized frozen/live foods for variety. Use several small feeding points if faster fish monopolise food; avoid overfeeding.",
      behaviour: "Very active, fast-swimming and social. Maintain a group and a long horizontal swimming lane. Its constant activity may stress slow, shy or long-finned tankmates even when overt aggression is absent.",
      aquariumSetup: "Prioritise footprint over height: the current specialist reference is 90 × 30 cm or larger. Provide open swimming space with planted margins, floating cover and moderate flow. A secure cover is prudent because active danios can jump.",
      sexing: "Males are often slimmer and more golden; females tend to be fuller-bodied, especially when carrying eggs. These are tendencies, not reliable sexing criteria for juveniles or poorly conditioned fish.",
      healthAndQuarantine: "Quarantine new fish and monitor for spinal curvature, wasting, abnormal swimming, lesions and reduced feeding. These signs have multiple possible causes; do not assume a single pathogen. Stable, clean, well-oxygenated water and suitable group size support welfare.",
      conservationAndSourcing: "The species is widely used in research and the aquarium trade. Confirm ornamental morphs separately: long-fin, golden, leopard-pattern and fluorescent/transgenic forms are not automatically separate species. Local legal checks remain outstanding.",
      evidenceNotes: "The seasonal habitat description is supported by the specialist profile's cited field survey. Specific lifespan and detailed nutritional requirements need additional corroboration.",
      sources: [
        { label: "Seriously Fish — Zebra danio", url: "https://www.seriouslyfish.com/species/danio-rerio" },
        { label: "FishBase — Danio rerio", url: "https://www.fishbase.org/summary/Danio-rerio" }
      ]
    },
    evidenceUrl: 'https://www.seriouslyfish.com/species/danio-rerio',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'osteogaster-aenea',
    waterTypes: ['Freshwater'], commonName: 'Bronze Cory', scientificName: 'Osteogaster aenea',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Corydoras_aeneus_2.jpg/960px-Corydoras_aeneus_2.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_aeneus_2.jpg',
    imageCredit: 'Quatermass (Wikimedia Commons)', imageLicense: 'Public domain', imageStatus: 'cleared',
    formerNames: ['Corydoras aeneus', 'Green Cory', 'Green Corydoras', 'Albino Bronze Cory (colour morph)'],
    group: 'Catfish', subcategory: 'Corydoras & Aspidoras',
    diet: 'Omnivore; provide complete sinking foods for bottom-feeding catfish plus suitable frozen/live foods. Do not rely on leftovers.',
    temperament: 'Peaceful, gregarious bottom-dweller.',
    socialNeeds: 'Keep a group of at least six of the same confirmed type; unrelated Corydoras species are not substitutes for a conspecific group.',
    difficulty: 'Beginner',
    temperature: '21–27 °C', pH: '6.0–8.0', hardness: '2–15 dGH',
    adultSize: 'Up to about 7.5 cm standard length',
    beginnerNote: 'Use the aquarium-care ranges shown in this profile: 21–27 °C, pH 6.0–8.0 and 2–15 dGH. FishBase environmental records are retained separately in supporting research notes and are not aquarium-care targets.',
    feedingNote: 'Offer quality sinking catfish pellets/wafers and a varied diet including suitable frozen/live foods such as bloodworm or Tubifex. Make sure the Cory receives its own food.',
    profile: {
      identification: 'Armoured Corydoradinae catfish long known in the aquarium trade as Corydoras aeneus. The current accepted name used here is Osteogaster aenea; Corydoras aeneus is retained as a searchable former combination. Commercial fish sold under the old name may include similar taxa, so supplier labels alone do not guarantee identity.',
      origin: 'Described from Trinidad. A much wider South American distribution is reported, but the apparent range may represent a complex of similar species rather than one confirmed taxon.',
      habitat: 'Freshwater bottom-dweller that forages by sifting through the substrate. Provide open, clean foraging lanes with fine smooth sand where possible, plus sheltered pockets among plants and driftwood. A precise species-specific wild habitat description still needs corroboration.',
      aquariumRequirements: 'Minimum footprint 80 × 30 cm (about 72 L), based on the Seriously Fish aquarium-care recommendation. This is a footprint recommendation, not a universal volume-only rule.',
      waterParameters: 'pH 6.0–8.0; hardness 2–15 dGH (Seriously Fish aquarium-care recommendation).',
      temperature: '21–27 °C (Seriously Fish aquarium-care recommendation).',
      substrate: 'Fine, smooth sand is preferred for natural sifting and barbel protection. Smooth rounded fine gravel or suitable aquasoil can be alternatives if non-abrasive and kept clean. Leave open sand/foraging lanes rather than carpeting the entire bottom; use low plants in side clumps, driftwood and smooth shelters to create shaded resting pockets. Avoid narrow décor gaps where fish can become trapped.',
      filtration: 'Aim for low-to-moderate overall flow: maintain steady circulation and a surface ripple for oxygenation, while keeping bottom-foraging areas gentle and providing calm refuges out of the strongest current. Avoid blasting the substrate and prevent stagnant dead spots. Keep clear access to the surface, which Corydoras may visit to gulp air. A specific filter type or turnover rate has not been established.',
      suitableTankmates: 'Peaceful community fish occupying other levels and sharing compatible water conditions. Select other Corydoras carefully; avoid mixing uncertain commercial forms if maintaining a confirmed conspecific group matters.',
      incompatibleSpecies: 'Avoid aggressive bottom-dwellers, large predators, sharp/abrasive substrate and tankmates that monopolise sinking food. It is not a cleaner fish and must receive a complete diet.',
      commonProblems: 'Trade-name identity confusion; inadequate group size; dirty or abrasive substrate; barbel damage; excessive bottom current or stagnant/dead spots; insufficient oxygenation; trapped debris in dense ground cover; and being left to subsist on food scraps. Check breathing, barbels, body condition and ability to forage.',
      communitySuitability: {
        verdict: 'Yes',
        reason: 'Peaceful and gregarious in a compatible community when there is sufficient floor space, clean soft/smooth substrate, good oxygenation and a proper group. Confirm the identity of commercial stock and match water conditions.'
      },
      reproduction: {
        breedingConditions: 'Condition a group with varied foods. A commonly reported approach is about two males per female, followed by a large 50–70% cooler-water change when females are full of eggs; increase oxygenation and water movement during the spawning response. Treat exact triggers as husbandry guidance rather than a guaranteed formula.',
        eggsOrYoung: 'Eggs are attached to glass, fine-leaved plants or spawning mops. Incubation is normally around 3–4 days; after yolk absorption, fry require appropriately tiny foods and clean, well-oxygenated water.',
        parentalCare: 'No parental care. Adults may eat eggs; remove adults after spawning or transfer eggs carefully to a similarly oxygenated rearing container.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Do not infer legality from aquarium-trade availability.',
      researchStatus: 'Existing species research has been reallocated into the correct profile fields. Independent corroboration, exact commercial-stock identity, South African legal review and final publication review remain outstanding.'
    },
    expandedResearch: {
      lifespan: 'A reliable species-specific aquarium lifespan was not established in the sources checked. Avoid attaching a generic Corydoras lifespan without qualification, particularly while commercial-stock identity may be uncertain.',
      feedingInNature: 'A bottom-foraging omnivore. Specialist Corydoradinae references describe small invertebrates and other edible material taken from or near the substrate; a more precise species-specific diet account remains to be corroborated.',
      feedingInAquarium: 'Provide a complete sinking diet, including quality catfish pellets or wafers and appropriately sized frozen/live foods such as bloodworm or Tubifex. Feed deliberately, including after lights dim if needed. It is not an aquarium cleaner and must not live on leftovers.',
      behaviour: 'Peaceful and gregarious. Aim for at least six of the same confirmed type; do not count unrelated Cory species as substitutes for a conspecific group. Mature females tend to be larger and broader-bodied; males are generally slimmer. Commercial labels may cover more than one similar taxon.',
      aquariumSetup: 'Use an 80 × 30 cm or larger footprint. Provide fine smooth sand where possible, open foraging lanes, low plants in side clumps, driftwood and smooth sheltered pockets. Keep flow low to moderate overall, with steady circulation and a surface ripple but gentle current at the substrate. These flow/layout details are husbandry guidance supplied for this profile and still need independent source corroboration; no exact filter model or turnover rate is specified.',
      sexing: 'Mature females tend to be larger and broader when viewed from above; males are generally slimmer. Sexing young or underconditioned fish is unreliable.',
      healthAndQuarantine: 'Check barbels, body condition, breathing and ability to forage. Damaged barbels may indicate unsuitable substrate or poor bottom hygiene. Quarantine new arrivals and verify trade identity where possible; similar species may be mixed in commercial lines.',
      conservationAndSourcing: 'Commercially farmed specimens are common, but exact origins and identity of fish sold under the old name Corydoras aeneus can be unclear. Ask suppliers for breeding and identity details. South African import/possession status remains unchecked.',
      evidenceNotes: 'Aquarium-care recommendation (Seriously Fish): 80 × 30 cm minimum footprint, 21–27 °C, pH 6.0–8.0 and 2–15 dGH. Separate FishBase species-environment records: 20–28 °C, pH 6.0–8.0 and 5–19 dGH. The FishBase values are environmental records, not a second aquarium-care recommendation. Accepted name used here: Osteogaster aenea; Corydoras aeneus is the familiar former combination. The public care fields now separate footprint, substrate/layout and filtration/flow into their matching categories. The flow/layout details in this update are user-supplied husbandry notes, not independently verified source claims. Exact filter specification/turnover and precise wild habitat still need corroboration.',
      sources: [
        { label: 'Seriously Fish — Bronze Cory (Osteogaster aenea)', url: 'https://www.seriouslyfish.com/species/osteogaster-aenea/' },
        { label: 'FishBase — Osteogaster aenea (environment data, not aquarium-care range)', url: 'https://www.fishbase.org/summary/Osteogaster-aenea' },
        { label: 'ScotCat — Osteogaster aenea factsheet', url: 'https://www.scotcat.com/factsheets/osteogaster_aenea.html' }
      ]
    },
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
    expandedResearch: {
      lifespan: "A dependable aquarium lifespan range was not confirmed in the sources checked for this update. Keep this as an open research field rather than copying a general barb estimate.",
      feedingInNature: "FishBase reports an omnivorous diet including detritus, green algae, diatoms, aquatic insect larvae and other animal matter. It inhabits shaded, shallow, slow-flowing streams with leaf debris.",
      feedingInAquarium: "Offer quality small flakes or granules with regular suitable frozen/live foods such as Daphnia, Artemia and bloodworm. Include some plant/algal content and vary food size so all members of the shoal can feed.",
      behaviour: "A peaceful shoaling barb. Keep at least 6–10; larger groups generally look more natural and can reduce skittishness. Males often show stronger red colour when competing in the presence of other males.",
      aquariumSetup: "A planted 60 × 30 cm or larger footprint with shaded areas, gentle flow, dark substrate, driftwood and leaf litter reflects its natural habitat. Avoid aggressive or much larger fish and do not keep it as a solitary specimen.",
      sexing: "Males are typically slimmer and become more intensely red; females are fuller-bodied and less vividly coloured. Colour intensity varies with condition, age and strain, so do not rely on colour alone.",
      healthAndQuarantine: "Quarantine new fish and observe feeding, fin condition, breathing and shoal behaviour. Chronic stress can result from very small groups or aggressive tankmates. Disease diagnosis requires more than a single visible symptom.",
      conservationAndSourcing: "FishBase lists the species as Vulnerable (assessment dated 7 August 2019) and notes possible pressure on colourful wild varieties, alongside habitat threats such as deforestation and pollution. Prefer traceable captive-bred stock and recheck the current IUCN assessment before publication.",
      evidenceNotes: "FishBase supports the distribution, diet, habitat, egg-scattering reproduction and 2019 Vulnerable assessment. The aquarium footprint and group recommendations are from specialist husbandry guidance.",
      sources: [
        { label: "FishBase — Cherry barb field guide and IUCN assessment field", url: "https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?GenusName=Puntius&SpeciesName=titteya" },
        { label: "Seriously Fish — Cherry barb", url: "https://www.seriouslyfish.com/species/puntius-titteya" }
      ]
    },
    evidenceUrl: 'https://www.seriouslyfish.com/species/puntius-titteya',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  }
];
