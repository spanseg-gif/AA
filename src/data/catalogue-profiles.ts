import type { FishDetailedProfile } from './fish-preview';

export type CatalogueDetailedProfile = {
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  profile: FishDetailedProfile;
};

/** Individually researched drafts joined to candidate records by stable ID. */
export const CATALOGUE_DETAILED_PROFILES: Record<string, CatalogueDetailedProfile> = {
  'apteronotus-albifrons': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_2.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_2.jpg',
    imageCredit: 'Vassil',
    imageLicense: 'CC0 1.0',
    profile: {
      identification: 'Long, laterally compressed knifefish with a continuous undulating anal fin and a weak electric organ discharge. Its electric field is used for navigation, prey detection and communication; it is not dangerous to people.',
      origin: 'Upper South America, recorded from Colombia, Ecuador, the Guianas, Venezuela, Peru, Bolivia, Brazil and Paraguay.',
      habitat: 'Swiftly flowing streams and rivers, usually over sand; also recorded in flooded forests during the wet season.',
      aquariumRequirements: 'Adult reference minimum base 180 × 60 cm, around 648 L at 60 cm water depth. Keep 23–28 °C, pH 6.0–8.0 and 5–10 dGH. Provide soft sand, dim lighting, driftwood or rock cover, good oxygenation, some current and very efficient filtration. It is sensitive to deteriorating water quality.',
      suitableTankmates: 'Peaceful, robust fish too large to be swallowed and not excessively active. Seriously Fish lists larger South American cichlids such as Geophagus or Satanoperca, angelfish, discus, larger characins and peaceful catfish as possibilities, subject to individual tank conditions.',
      incompatibleSpecies: 'Small fish that can fit in its mouth, aggressive or highly active tankmates, and poorly planned groups of conspecifics. A pair can be unstable; a single specimen or a group in a very large aquarium is safer.',
      commonProblems: 'Undersized aquaria, bright exposed layouts, inadequate filtration, unstable water quality and unsuitable tankmates. Nocturnal habits and poor eyesight mean it needs quiet shaded refuges.',
      communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful, suitably large tankmates and an exceptionally large, mature aquarium. Small community fish are potential prey.' },
      reproduction: {
        breedingConditions: 'A repeatable home-aquarium breeding protocol was not established in the reviewed species profile. Do not invent a temperature or spawning setup.',
        eggsOrYoung: 'Captive egg and fry details remain unverified in the sources reviewed.',
        parentalCare: 'Parental-care behaviour in aquarium breeding remains unverified; further species-specific research is required.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Do not infer legality from aquarium-trade availability.',
      researchStatus: 'Detailed draft populated from the linked species profile and supporting research. Reproduction, independent corroboration and South African legal review remain outstanding.'
    }
  },
  'astronotus-ocellatus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Astronotus_ocellatus_-_Karlsruhe_Zoo_01.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Astronotus_ocellatus_-_Karlsruhe_Zoo_01.jpg',
    imageCredit: 'H. Zell',
    imageLicense: 'CC BY-SA 3.0',
    profile: {
      identification: 'Large, deep-bodied South American cichlid with variable blotched or barred colour patterns and an ocellated spot near the caudal peduncle in many populations. Juveniles are often dark with pale bars; ornamental strains vary.',
      origin: 'Amazon region and adjacent northern South American river systems, recorded from Colombia, Venezuela, Bolivia, Ecuador, Peru, Brazil, French Guiana, Paraguay and Argentina.',
      habitat: 'Shallows of slow-moving or still waters in forested areas, often in silt-laden water near submerged tree roots and marginal vegetation.',
      aquariumRequirements: 'Adult reference minimum base 150 × 60 cm, about 540 L, for one fish; a pair or group needs more. Keep 20–28 °C, pH 6.0–7.5 and 5–20 dGH. Use sand, dimmer lighting, large driftwood roots and strong filtration. A 30–50% weekly water change is recommended in the source profile. Oscars dig and may damage equipment.',
      suitableTankmates: 'Only robust, appropriately sized fish in a very large aquarium. Larger characins, anostomids, selected other cichlids and larger loricariid or doradid catfish may be considered after individual compatibility checks.',
      incompatibleSpecies: 'Small fish that can be swallowed and delicate or timid tankmates. Its adult size rules out ordinary community aquaria.',
      commonProblems: 'Severe long-term welfare risk when bought for a small tank; adult size, 10–20 year lifespan, digging behaviour and heavy waste production are often underestimated. Avoid mammal or bird meat and feeder fish because of nutritional and disease risks.',
      communitySuitability: { verdict: 'No', reason: 'Not suitable for an ordinary community aquarium. Only carefully selected large tankmates in a very large, purpose-designed system may work.' },
      reproduction: {
        breedingConditions: 'Substrate spawner that forms extended pair bonds. A compatible pair may form from a group of juveniles; provide several flat rocks or other cleanable spawning surfaces.',
        eggsOrYoung: 'Eggs are laid on a cleaned surface. A female may produce up to about 2,000 eggs. Viable eggs may change colour during the first day; exact timing can vary.',
        parentalCare: 'Both parents guard the eggs and fry, with extended care after hatching. Once fry are free-swimming they can be separated from adults if necessary.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Its invasive status in some other countries does not establish South African legal status.',
      researchStatus: 'Detailed draft populated from the 2026 revised species profile and supporting museum reference. Independent corroboration and South African legal review remain outstanding.'
    }
  },
  'aulonocara-stuartgranti': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya_male_beta.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya_male_beta.jpg',
    imageCredit: 'Mike Peel',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: 'Lake Malawi peacock cichlid with strong locality-linked colour variation. Adult males are usually much more colourful than females. Preserve locality names because populations can differ and some may represent distinct taxa.',
      origin: 'Endemic to Lake Malawi, with populations recorded along both east and west coasts.',
      habitat: 'Intermediate zones where rocky shores transition to open sandy expanses with scattered rocks. It forages over sand for small invertebrates.',
      aquariumRequirements: 'Reference minimum base 120 × 45 cm, about 243 L. Keep 23–29 °C, pH 7.5–9.0 and 10–25 dGH. Provide fine sand, scattered rocks and caves. Keep one male with several females (commonly 4–6) unless the aquarium is exceptionally large; provide visual barriers and stable alkaline, mineral-rich water.',
      suitableTankmates: 'Peaceful Lake Malawi cichlids of compatible size and temperament, with careful attention to aggression and habitat. Avoid mixing locality forms or similar Aulonocara where hybridisation is possible.',
      incompatibleSpecies: 'Highly aggressive or boisterous mbuna, fish with conflicting soft-water needs, and other Aulonocara locality forms where hybridisation or loss of locality identity is a concern. Males may attack similarly coloured rivals.',
      commonProblems: 'Hybridisation between Aulonocara forms, loss of locality provenance, male aggression and stress from boisterous tankmates. Do not treat every blue or yellow peacock cichlid as the same locality or taxon.',
      communitySuitability: { verdict: 'Conditional', reason: 'Can work in a carefully planned Lake Malawi community with compatible peaceful cichlids, a suitable harem ratio and enough territory. Not a general community fish.' },
      reproduction: {
        breedingConditions: 'Maternal mouthbrooder. Provide sandy open areas, caves or rock shelters and a compatible male-to-female group. Males defend spawning territories; females should have places to retreat.',
        eggsOrYoung: 'The female collects fertilised eggs into her mouth and incubates them. Exact holding time varies with conditions and locality; do not assume a fixed number of days.',
        parentalCare: 'The female mouthbroods and protects the developing young until release. The male does not provide post-spawning parental care.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Do not infer legality from aquarium-trade availability.',
      researchStatus: 'Detailed draft populated from the revised species profile and Malawi locality references. Independent corroboration, locality-specific identity and South African legal review remain outstanding.'
    }
  },
  'botia-lohachata': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Botia_lohachata_Natural_History_Museum_University_of_Pisa.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Botia_lohachata_Natural_History_Museum_University_of_Pisa.jpg',
    imageCredit: 'Mattia Nocciola / Natural History Museum, University of Pisa',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: 'Reticulate or yo-yo-patterned botiid loach. Aquarium trade names are confused: fish sold as Botia almorhae, B. lohachata and related Kosi or Teesta forms may not all be the same taxon. Keep supplier identity and locality details rather than silently merging them.',
      origin: 'Reported from the Indus and Ganges drainage regions of Pakistan, India, Bangladesh and Nepal; exact records depend on the taxonomic identity being applied.',
      habitat: 'Freshwater creeks and river reaches with rocky or gravel bottoms, pools and slower areas between flowing sections.',
      aquariumRequirements: 'Use a mature, well-oxygenated aquarium with a long footprint; 120 × 45 cm is a useful minimum reference for the closely related yo-yo loach group, but confirm the exact trade taxon and adult size. Keep stable, clean water, fine sand or smooth gravel, rounded rocks, caves and driftwood. Seal narrow gaps and use a tight-fitting lid because botiids jump and wedge into crevices.',
      suitableTankmates: 'Keep a social group, generally at least 5–6, with peaceful active open-water fish of compatible size. Some other loaches and robust catfish may work in larger tanks after careful compatibility checks.',
      incompatibleSpecies: 'Avoid long-finned slow fish such as bettas and guppies because fin-nipping is reported for some botiids. Avoid small fish that may be harassed, sharp décor, undersized groups and tankmates with incompatible water requirements.',
      commonProblems: 'Trade-name and species misidentification, poor water quality, immature aquaria, jumping, entrapment in narrow décor gaps, fin-nipping and wasting/weight loss sometimes called skinny disease in botiids.',
      communitySuitability: { verdict: 'Conditional', reason: 'A social, active loach that needs a group and a large, mature aquarium. Compatibility is conditional because trade identity, adult size and fin-nipping behaviour vary.' },
      reproduction: {
        breedingConditions: 'A repeatable private-aquarium breeding protocol is not established in the reviewed species sources. Some botiids in trade are commercially produced using hormone-assisted methods.',
        eggsOrYoung: 'It is an egg-laying fish, but reliable species-specific home-spawning and fry-development details were not confirmed.',
        parentalCare: 'No parental care is documented in the reviewed aquarium sources; treat the details as unknown rather than assuming a specific pattern.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Do not infer legality from aquarium-trade availability.',
      researchStatus: 'Detailed draft populated, but identity remains a key caveat: trade fish may be mislabelled or represent related taxa. Independent taxonomic and South African legal review remain outstanding.'
    }
  },
  'epalzeorhynchos-bicolor': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Epalzeorhynchos_bicolor1.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Epalzeorhynchos_bicolor1.jpg',
    imageCredit: 'Astellar87',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: 'Distinctive cyprinid with a black body and bright red caudal fin. It is not a true shark; the common name refers to its body shape and swimming style.',
      origin: 'Native to central and western Thailand, historically recorded from the lower Mae Klong, lower Chao Phraya and Bang Pakong river systems. Some other basin records need confirmation.',
      habitat: 'Flowing rivers and streams with clear water, sand and large rocks. Seasonal movement into floodplains may have been disrupted by dams and other habitat alteration.',
      aquariumRequirements: 'Reference minimum base 120 × 45 cm, about 243 L. Keep 20–26 °C, pH 6.0–8.0 and 2–15 dGH. Provide a mature, very clean, well-oxygenated aquarium with moderate flow, rocks, gravel, driftwood and secure cover. It is sensitive to organic waste accumulation.',
      suitableTankmates: 'If attempted, use robust, active schooling fish occupying upper levels and not resembling the red-tail. Add the red-tail late, provide substantial visual barriers and allow each fish adequate territory. Many keepers will be better served by a species-only setup.',
      incompatibleSpecies: 'Avoid other red-tail black sharks, similar-looking or similarly shaped bottom fish, many other bottom-dwellers and delicate slow fish. It may repeatedly attack lookalikes and can bully catfish or cichlids.',
      commonProblems: 'Territorial aggression increases with age; it is frequently sold as an algae eater despite not being a specialist algae-control fish. Poor oxygenation, accumulated waste and inadequate territory are major risks. Wild populations are critically endangered; verify captive-bred provenance.',
      communitySuitability: { verdict: 'Conditional', reason: 'Generally unsuitable for a typical community tank. It may coexist with carefully selected robust upper-water fish in a large, structured aquarium, but individual aggression is unpredictable.' },
      reproduction: {
        breedingConditions: 'No reliable private-aquarium breeding protocol is reported in the reviewed species profile. Commercial production is reported to use hormone-assisted methods.',
        eggsOrYoung: 'Species-specific captive egg and fry details are not sufficiently documented in the reviewed source.',
        parentalCare: 'Unknown in the reviewed aquarium sources; do not assume parental care.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Global Critically Endangered status does not by itself determine South African trade legality.',
      researchStatus: 'Detailed draft populated from the 2026 revised species profile and supporting fish reference. Global conservation status, captive-bred provenance and South African legal review remain to be independently rechecked before publication.'
    }
  }
};
