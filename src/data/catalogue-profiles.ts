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
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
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
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Astronotus_ocellatus_-_Karlsruhe_Zoo_01.jpg',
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
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya_male_beta.jpg',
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
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Epalzeorhynchos_bicolor1.jpg',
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
  },

  'hoplisoma-sterbai': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras-sterbai.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras-sterbai.jpg',
    imageCredit: 'Nicklas Iversen / akvaportalen.no',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: "Sterbai's cory has pale spotting on a dark head. This pattern helps distinguish it from Brochis haraldschultzi, which has dark markings on a lighter head; B. haraldschultzi also has a more elongated snout.",
      origin: 'Bolivia and Brazil; the type specimen was collected from the Rio Guaporé.',
      habitat: 'Small tributaries, creeks, pools and flooded forest. Aquarium layouts can use clean sand, driftwood, roots and leaf litter, with subdued lighting or a well-planted alternative.',
      aquariumRequirements: 'Seriously Fish reference: 45 × 30 cm base for a small group; 24–28 °C, pH 6.0–7.6 and 1–15 dGH. Keep at least six in a mature, well-filtered aquarium. Use fine sand or clean smooth substrate, maintain excellent substrate hygiene and oxygenation, and avoid deteriorating water quality.',
      suitableTankmates: 'Peaceful small characins, cyprinids, anabantoids, dwarf cichlids and other peaceful catfish with compatible water and temperature needs.',
      incompatibleSpecies: 'Large or aggressive fish and species likely to injure, harass or outcompete this peaceful bottom-dweller.',
      commonProblems: 'Dirty substrate and poor maintenance can damage barbels; poor oxygenation and deteriorating water quality are risks. Corydoradine pectoral spines can snag nets and puncture skin.',
      communitySuitability: { verdict: 'Yes', reason: 'A peaceful shoaling species suitable for many community aquaria when kept in a group with compatible, non-aggressive tankmates.' },
      reproduction: {
        breedingConditions: 'Condition a group on varied live, frozen and prepared foods. Seriously Fish describes a dedicated shallow spawning setup, around 24 °C and pH 6.5, with fine substrate or bare bottom, gentle sponge filtration and vegetation. A higher male-to-female ratio is suggested; cooler, oxygenating water changes may trigger spawning.',
        eggsOrYoung: 'Egg-layer. Exact clutch size and incubation period were not specified in the reviewed profile and remain unrecorded here.',
        parentalCare: 'No parental care is reported in the reviewed aquarium source; adults should not be assumed to guard eggs.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Research candidate enriched with specialist care information and a CC BY-SA 4.0 image. Independent corroboration, detailed egg/fry data and South African legal review remain outstanding.'
    }
  },
  'hoplisoma-trilineatum': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_trilineatus1.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_trilineatus1.jpg',
    imageCredit: 'Soulkeeper',
    imageLicense: 'Public domain (author release)',
    profile: {
      identification: 'Three-lined cory with variable spotted or reticulated markings. It is often sold as the Julii cory. Pattern alone may not reliably separate it from Hoplisoma julii; collection locality and expert identification can be important.',
      origin: 'Amazon basin in Colombia, Peru and Brazil, and coastal river systems in Suriname.',
      habitat: 'Small tributaries, creeks, pools and flooded forest.',
      aquariumRequirements: 'Seriously Fish reference: 45 × 30 cm base; 22–26 °C, pH 5.8–7.2 and 1–12 dGH. Keep a group on clean fine sand or smooth rounded substrate with cover and stable, oxygenated water.',
      suitableTankmates: 'Peaceful small characins, cyprinids, dwarf cichlids and other calm fish with compatible water conditions and adult size.',
      incompatibleSpecies: 'Large predators, aggressive fish and tankmates likely to outcompete or injure this peaceful bottom-dweller.',
      commonProblems: 'Trade misidentification with H. julii, dirty substrate, barbel erosion, inadequate group size and poor water quality.',
      communitySuitability: { verdict: 'Yes', reason: 'A peaceful shoaling catfish suitable for a calm community with compatible water conditions and non-predatory tankmates.' },
      reproduction: {
        breedingConditions: 'Seriously Fish describes it as relatively easy to spawn, but a complete species-specific trigger and setup protocol was not captured in the reviewed evidence. Do not substitute generic Corydoras breeding figures as confirmed species facts.',
        eggsOrYoung: 'Egg-layer; exact clutch size, egg placement and incubation time require further species-specific verification.',
        parentalCare: 'Specific parental-care details were not confirmed in the reviewed sources; do not assume guarding behaviour.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'New research candidate with a public-domain image and specialist profile references. Identity caveat, breeding detail and South African legal review remain outstanding.'
    }
  },
  'aspidoras-raimundi': {
    imageUrl: '',
    imageSourceUrl: '',
    imageCredit: 'Not assigned',
    imageLicense: 'Not assigned — reuse licence not verified',
    profile: {
      identification: 'Small Aspidoras armoured catfish. Seriously Fish identifies the aquarium-trade form as C125. The 2022 taxonomic revision treats Aspidoras spilotus as a synonym of A. raimundi.',
      origin: 'Northern and northeastern Brazil, including the Parnaíba basin and coastal drainages in Ceará; the 2022 revision reports a wider set of northeastern Brazilian basins.',
      habitat: 'Freshwater creeks and river drainages. FishBase classifies it as benthopelagic and facultatively air-breathing.',
      aquariumRequirements: 'Seriously Fish reference: 60 × 30 cm base; 20–25 °C, pH 6.0–7.5 and 2–12 dGH. Use fine sand or clean rounded gravel, cover and stable, clean water. Do not add it to a biologically immature aquarium.',
      suitableTankmates: 'Peaceful, small fish with compatible water requirements; maintain a conspecific group. Species-specific community trials remain limited.',
      incompatibleSpecies: 'Large predators, aggressive fish and tankmates that compete strongly for food or require incompatible water conditions.',
      commonProblems: 'Unstable water and immature aquaria are highlighted risks. Misidentification may occur where A. spilotus is used as a separate label. Adult size reports conflict between FishBase (3.3 cm SL) and Seriously Fish (about 4.5 cm SL).',
      communitySuitability: { verdict: 'Conditional', reason: 'Likely suitable only with small peaceful tankmates in a mature, stable aquarium; detailed species-specific compatibility evidence is limited.' },
      reproduction: {
        breedingConditions: 'Species-specific captive breeding conditions were not established in the reviewed sources.',
        eggsOrYoung: 'Not confirmed from the reviewed species-specific sources.',
        parentalCare: 'Not confirmed from the reviewed species-specific sources.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Research candidate based on FishBase, Seriously Fish and the 2022 taxonomic revision. Adult-size conflict, image licensing, breeding detail and South African legal review remain outstanding.'
    }
  },
  'gastrodermus-pygmaeus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/C.pygmaeus.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:C.pygmaeus.jpg',
    imageCredit: 'AquaTuer',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: 'Tiny corydoradine with a dark stripe running along the lateral line. It is often confused with Gastrodermus hastatus, which has a distinct dark diamond-shaped spot at the caudal peduncle.',
      origin: 'Apparently endemic to the Rio Madeira basin, Brazil.',
      habitat: 'Small tributaries, creeks, pools and flooded forest; often found among marginal vegetation and tree roots.',
      aquariumRequirements: 'Seriously Fish reference: 45 × 30 cm base; 22–26 °C, pH 6.4–7.4 and hardness preferably below 8 dGH. Use fine sand, roots, driftwood, plants or leaf litter and subdued lighting. Keep a group of at least six, preferably ten or more. Provide very small foods and ensure larger fish do not outcompete or prey on them.',
      suitableTankmates: 'Other tiny, peaceful characins or cyprinids and carefully selected small freshwater shrimp; species-only housing is also suitable.',
      incompatibleSpecies: 'Large fish, angelfish, gouramis, larger catfish, aggressive species and any tankmates likely to swallow or intimidate them.',
      commonProblems: 'Intimidation by larger fish, food competition, inadequate group size, oversized foods and unstable pH or temperature.',
      communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a carefully planned nano community with similarly tiny, peaceful species; ordinary community fish may prey on or outcompete it.' },
      reproduction: {
        breedingConditions: 'Seriously Fish describes breeding in a dedicated small tank with gentle sponge filtration, fine substrate or bare bottom, vegetation and approximately 24 °C / pH 6.5. Condition with varied foods; cooler water changes and increased oxygenation/flow may stimulate spawning.',
        eggsOrYoung: 'Egg-layer. Fry are exceptionally small and need appropriately tiny first foods; exact clutch size and incubation period were not confirmed in the reviewed text.',
        parentalCare: 'No parental care is reported in the reviewed aquarium profile; protect eggs and fry from adults.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Research candidate enriched with specialist husbandry information and a CC BY-SA 4.0 image. Independent corroboration and South African legal review remain outstanding.'
    }
  },

  'corydoras-adolfoi': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras-adolfoi.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras-adolfoi.jpg',
    imageCredit: 'Nicklas Iversen / akvaportalen.no',
    imageLicense: 'CC BY-SA 4.0',
    profile: {
      identification: "Adolfo's cory has a dark oblique bar across the back and a coloured patch near the dorsal fin, but colour alone cannot reliably separate it from similar Rio Negro species such as Hoplisoma duplicareum. Confirm identity using several characters and locality where possible.",
      origin: 'Apparently highly endemic to the upper Rio Negro near São Gabriel da Cachoeira, Amazonas, Brazil. Reports from the Rio Uaupés require confirmation.',
      habitat: 'Pristine blackwater tributaries and flooded forest, with tea-coloured water, very low hardness and conductivity, and naturally acidic conditions.',
      aquariumRequirements: 'Seriously Fish reports 20–26 °C, pH 4.0–7.0 and hardness 1–5 dGH; the natural habitat is commonly pH 4–6 with very low mineral content. Aquarium size is not recorded by the source. Use fine sand or clean rounded gravel, cover, driftwood and leaf litter; maintain stable, clean water and a group of at least 4–6.',
      suitableTankmates: 'Peaceful small characins, lebiasinids, dwarf cichlids such as Apistogramma and other calm species with compatible soft-water needs.',
      incompatibleSpecies: 'Large predators, aggressive fish and species requiring hard, alkaline water or likely to outcompete this peaceful bottom-dweller.',
      commonProblems: 'Incorrect identification with H. duplicareum and other Rio Negro lookalikes; unstable or mineral-rich water; dirty substrate and barbel damage; stress when kept alone. Pectoral spines can puncture skin.',
      communitySuitability: { verdict: 'Yes', reason: 'Peaceful and group-oriented; suitable with carefully selected small, calm soft-water species. It is not a fit for hard-water or aggressive communities.' },
      reproduction: {
        breedingConditions: 'Condition a group with varied foods; a higher male-to-female ratio is suggested. Seriously Fish describes repeated 50–70% cooler water changes with increased oxygenation and flow when females are full of eggs.',
        eggsOrYoung: 'Eggs are usually deposited on aquarium glass; provide fine-leaved plants or spawning mops as alternatives. Incubation is normally about 3–4 days according to the specialist profile. Fry need very small foods such as microworms or Artemia nauplii.',
        parentalCare: 'No parental care is described. Remove adults or transfer eggs after spawning; adults may consume eggs.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Existing research candidate enriched in place; stable ID retained. A CC BY-SA 4.0 image is assigned. Independent corroboration, aquarium-size guidance and South African legal review remain outstanding.'
    }
  },
};
