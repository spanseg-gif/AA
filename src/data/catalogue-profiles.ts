import type { FishDetailedProfile } from './fish-preview';

export type CatalogueDetailedProfile = {
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  imageStatus?: 'cleared' | 'needs_review' | 'permission_required' | 'not_reusable' | 'no_match_found' | 'rejected_identity';
  imageReviewedAt?: string;
  imageNotes?: string;
  profile: FishDetailedProfile;
};

/** Individually researched drafts joined to candidate records by stable ID. */
const CATALOGUE_DETAILED_PROFILES_SOURCE: Record<string, CatalogueDetailedProfile> = {
  'apteronotus-albifrons': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
    imageCredit: 'Vassil',
    imageLicense: 'CC0 1.0',
    imageStatus: 'needs_review',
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
    imageStatus: 'needs_review',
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
    imageStatus: 'needs_review',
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
    imageStatus: 'needs_review',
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
    imageStatus: 'needs_review',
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
    imageUrl: '/AA/images/catalogue/user-sterbai-cory.webp',
    imageSourceUrl: 'User-supplied photograph',
    imageCredit: 'User-supplied photograph',
    imageLicense: 'Photographer permission granted',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-25',
    imageNotes: 'Original Sterbai Cory photograph supplied by the photographer and used with permission; resized for web display without changing the fish.',
    profile: {
      identification: "Sterbai cory (*Hoplisoma sterbai*; formerly *Corydoras sterbai*) has pale spots on a dark head and orange pectoral-fin spines. Do not confuse it with *Brochis haraldschultzi*, which has dark markings on a pale head and a more elongated snout.",
      origin: 'Bolivia and Brazil; the type specimen was collected from the Rio Guaporé.',
      habitat: 'Small tributaries, creeks, pools and flooded forest. In the aquarium provide clean fine sand, driftwood, roots and optional leaf litter, with subdued lighting or a well-planted alternative.',
      aquariumRequirements: 'Seriously Fish reference: 45 × 30 cm base for a small group; 24–28 °C, pH 6.0–7.6 and 1–15 dGH. Keep at least six conspecifics in a mature, well-filtered aquarium. Use fine sand or clean smooth substrate, maintain excellent substrate hygiene and oxygenation, and avoid deteriorating water quality. Do not treat the fish as a tank cleaner or rely on leftovers for its food.',
      feeding: 'Omnivorous bottom feeder. Use a quality sinking pellet or tablet as the staple, supplemented with varied live and frozen foods such as Daphnia, Artemia and bloodworm.',
      suitableTankmates: 'Peaceful small characins, cyprinids, anabantoids, dwarf cichlids and other peaceful catfish with compatible water and temperature needs. Ensure bottom-dwelling tankmates do not outcompete it for food.',
      incompatibleSpecies: 'Large or aggressive fish, predators, and boisterous tankmates likely to injure, harass or outcompete this peaceful bottom-dweller.',
      commonProblems: 'Dirty substrate and poor maintenance can damage barbels; poor oxygenation and deteriorating water quality are risks. Corydoradine pectoral spines can snag nets and puncture skin, so use a container rather than a fine net when practical.',
      communitySuitability: { verdict: 'Yes', reason: 'A peaceful shoaling species suitable for many community aquaria when kept in a group with compatible, non-aggressive tankmates and given reliable access to sinking foods.' },
      reproduction: {
        breedingConditions: 'Condition a group on varied live, frozen and prepared foods. Seriously Fish describes a dedicated spawning setup around 24 °C and pH 6.5, with fine substrate or bare bottom, gentle air-powered sponge filtration and vegetation such as Java moss. A higher male-to-female ratio is suggested (about two males per female). When females are visibly full of eggs, a large 50–70% water change using cooler, appropriately conditioned water, with increased aeration and flow, may trigger spawning. Do not make abrupt temperature or chemistry changes that risk the adults.',
        eggsOrYoung: 'Egg-layer. Females carry eggs in a pelvic-fin basket after the characteristic T-position pairing and attach individual eggs to glass, plants or other smooth surfaces, often where flow is good. Seriously Fish reports hatching in about 3–5 days. Once yolk sacs are absorbed, offer very small first foods such as microworms and newly hatched Artemia; keep the rearing water clean and well oxygenated.',
        parentalCare: 'No parental care: adults may eat eggs. After spawning, either remove the adults or carefully transfer the eggs to a separate, well-oxygenated container with water matching the spawning tank. Inspect eggs and remove fungused ones promptly.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Species-specific care and breeding instructions expanded from the Seriously Fish profile, with supporting taxonomic and husbandry references. The Commons image is rights-cleared under CC BY-SA 4.0; preserve creator attribution and ShareAlike terms. South African legal review and final publication review remain outstanding.'
    }
  },
  'hoplisoma-trilineatum': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_trilineatus1.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_trilineatus1.jpg',
    imageCredit: 'Soulkeeper',
    imageLicense: 'Public domain (author release)',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: "Commons source page records the uploader’s public-domain release; verify attribution statement is retained in the asset record.",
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
    imageStatus: 'no_match_found',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'A taxonomic paper and hobbyist photos were found, but no image with a verified reuse licence was assigned.',
    profile: {
      identification: 'Aspidoras raimundi is a small armoured catfish in the distinct Aspidoras genus (family Callichthyidae, subfamily Corydoradinae), closely related to but not interchangeable with Corydoras-group genera. The aquarium-trade form is C125. The 2022 taxonomic revision treats A. spilotus and A. menezesi as synonyms of A. raimundi; retain those names as search aliases, not separate species. The same revision transferred A. pauciradiatus to Gastrodermus, so it is not an Aspidoras synonym. Published genus species counts differ across revisions and databases; avoid hard-coding a count without a dated taxonomic source.',
      origin: 'Northern and northeastern Brazil, including the Parnaíba basin and coastal drainages in Ceará; the 2022 revision reports a wider set of northeastern Brazilian basins.',
      habitat: 'Freshwater creeks and coastal river drainages in northern and northeastern Brazil, including the Parnaíba basin and Ceará. FishBase classifies it as benthopelagic and facultatively air-breathing. Aspidoras species are Brazilian endemics; habitat and range must be recorded species by species rather than generalized to all shallow streams.',
      aquariumRequirements: 'Species-specific Seriously Fish reference: 60 × 30 cm base; 20–25 °C, pH 6.0–7.5 and 2–12 dGH. Use fine sand or clean rounded gravel, cover and stable, clean, well-oxygenated water. Do not add it to a biologically immature aquarium. Do not apply a generic 22–26 °C range to every Aspidoras species; consult the individual species profile.',
      suitableTankmates: 'Peaceful, small fish with compatible water requirements; maintain a conspecific group. Seriously Fish recommends a group of 4–6 for A. raimundi. Larger or boisterous tankmates may outcompete it for sinking foods. Species-specific community trials remain limited.',
      incompatibleSpecies: 'Large predators, aggressive fish and tankmates that compete strongly for food or require incompatible water conditions.',
      commonProblems: 'Unstable water and immature aquaria are highlighted risks. Misidentification may occur where A. spilotus or A. menezesi is used as a separate label; the 2022 revision places both in synonymy with A. raimundi. Adult-size reports conflict between FishBase (3.3 cm SL) and Seriously Fish (about 4.5 cm SL); retain standard-length units and source attribution.',
      communitySuitability: { verdict: 'Conditional', reason: 'Likely suitable only with small peaceful tankmates in a mature, stable aquarium; detailed species-specific compatibility evidence is limited.' },
      reproduction: {
        breedingConditions: 'Species-specific captive breeding conditions were not established in the reviewed sources.',
        eggsOrYoung: 'The reviewed sources do not confirm egg deposition, clutch size or fry development for this species.',
        parentalCare: 'Parental care after spawning is not described in the reviewed species-specific sources.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Species-level research candidate based on FishBase, Seriously Fish and the 2022 peer-reviewed taxonomic revision. Do not generalize genus-level size or water parameters to this species. Adult-size conflict, image licensing, breeding detail and South African legal review remain outstanding.'
    }
  },
  'gastrodermus-pygmaeus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/C.pygmaeus.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:C.pygmaeus.jpg',
    imageCredit: 'AquaTuer',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Commons source page and CC BY-SA 4.0 licence recorded; preserve photographer attribution and ShareAlike terms.',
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
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Commons source page and CC BY-SA 4.0 licence recorded; preserve photographer attribution and ShareAlike terms.',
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

  'peckoltia-compta': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peckoltia_compta_L134.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Peckoltia_compta_L134.jpg',
    imageCredit: 'Christian Dresel',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Species identity and CC BY-SA 4.0 licence verified on the original Wikimedia Commons file page. Preserve attribution and ShareAlike conditions.',
    profile: {
      identification: 'Leopard frog pleco (L134), a patterned loricariid with a pale line running within the dark longitudinal markings on the snout and head. Body pattern varies with age and locality: juveniles are often boldly banded, while adults may develop broken bands, spots and vermiculations. Do not identify every L134-looking fish from colour alone.',
      origin: 'Rio Tapajós drainage, including the Rio Jamanxim and tributaries in Pará, Brazil.',
      habitat: 'Freshwater river habitats in the Tapajós basin. Available field and aquarium accounts describe variable flow and wood- and rock-associated refuges; do not assume it requires the strong current used for some other loricariids.',
      aquariumRequirements: 'Base around 80 × 30 cm or larger for a small group.',
      temperature: '25–29 °C (commonly cited aquarium-care range; locality and form may vary).',
      waterParameters: 'pH 5.5–7.5; approximately 2–12 dGH (commonly cited aquarium-care range).',
      substrate: 'Use fine sand or smooth substrate, several caves and shaded refuges, and driftwood for cover. Provide multiple caves so males can establish separate territories.',
      filtration: 'Use a mature, well-filtered, well-oxygenated aquarium and maintain stable warm water.',
      suitableTankmates: 'Peaceful, similarly sized fish that tolerate warm, clean water, such as suitable small-to-medium characins and peaceful dwarf cichlids. Keep enough bottom space and caves for the pleco.',
      incompatibleSpecies: 'Large aggressive bottom-dwellers, cave competitors that monopolise shelters, or boisterous fish that continually disturb it. Avoid tankmates that require substantially cooler water.',
      commonProblems: 'Insufficient hiding places, poor oxygenation, deteriorating water quality, and competition for caves. Pattern and size differ between local forms, so trade labels should not be treated as proof of provenance.',
      communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful, but needs warm, clean water, multiple caves and tankmates that do not harass it or compete aggressively for shelters.' },
      reproduction: {
        breedingConditions: 'Cave spawning is reported. Provide clean, appropriately sized caves and stable warm water; a compatible pair and low disturbance are important.',
        eggsOrYoung: 'Specialist breeding accounts describe small clutches attached within a cave. Reported counts vary; no single clutch-size figure is treated as definitive here.',
        parentalCare: 'The male guards and fans the eggs in the cave until hatching. Protect the cave from disturbance and avoid treating this as a free-spawning community species.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been verified for this profile. Do not infer legality from aquarium-trade availability.',
      researchStatus: 'Incremental detailed draft. Taxonomy and core identification are supported by the original description and specialist catfish references; breeding and locality-form details still need additional independent review.'
    }
  },
  'panaqolus-albivermis': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panaqolus_sp._L204.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Panaqolus_sp._L204.jpg',
    imageCredit: 'Hantanplan',
    imageLicense: 'CC0 1.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Wikimedia Commons file depicts Panaqolus sp. L204 and its structured data identifies P. albivermis; CC0 dedication verified.',
    profile: {
      identification: 'Flash pleco (L204), a dark-bodied wood-associated loricariid with white to yellow spots, fine vermiculations and narrow oblique markings. Juveniles often show more continuous pale stripes; markings commonly break into shorter lines and spots as the fish matures.',
      origin: 'Known from the San Alejandro River, a tributary of the upper Ucayali River in central Peru. The original species description is based on specimens from this locality.',
      habitat: 'Freshwater upper Ucayali tributary habitat in the western Amazon basin. The precise range is restricted in the original description; do not generalise it to the whole Amazon.',
      aquariumRequirements: 'Provide a long footprint of roughly 90 cm or more for an adult, with additional space for groups.',
      temperature: '25–29 °C (commonly cited aquarium-care range).',
      waterParameters: 'pH about 6.0–7.5; a dependable species-specific hardness range was not established in the reviewed sources.',
      substrate: 'Provide abundant safe driftwood, caves and shaded resting places. Wood is an essential dietary component for this genus, not merely decoration.',
      filtration: 'Use a mature, strongly filtered and well-oxygenated aquarium. Avoid cool-water community setups.',
      suitableTankmates: 'Peaceful fish that tolerate warm, highly oxygenated water and do not compete aggressively for caves or wood surfaces. Select tankmates for the actual aquarium size and water conditions.',
      incompatibleSpecies: 'Cool-water species, aggressive cave competitors, and fish that continually disturb or injure a relatively shy nocturnal pleco. Avoid relying on a small tank simply because juveniles are sold at a small size.',
      commonProblems: 'Lack of driftwood, inadequate oxygenation, excessive protein with insufficient plant/wood matter, and immature or unstable aquaria. Males can be territorial around caves and food. Conservation risk makes traceable captive-bred sourcing preferable.',
      communitySuitability: { verdict: 'Conditional', reason: 'Peaceful with suitable warm-water tankmates, but its wood-dependent diet, oxygen needs, adult size and cave territoriality require deliberate planning.' },
      reproduction: {
        breedingConditions: 'Cave spawner. Provide secure caves and mature water conditions; breeding is considered more challenging than for some common plecos.',
        eggsOrYoung: 'Eggs are deposited inside a cave. A reliable, consistent clutch-size or incubation-time figure was not established from the sources reviewed.',
        parentalCare: 'The male guards the clutch and brood within the cave, as is typical for this group.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been verified for this profile. The global IUCN assessment is Endangered; this is not a substitute for checking South African legal requirements.',
      researchStatus: 'Incremental detailed draft. Original taxonomic description and FishBase support the restricted locality and 95.8 mm standard-length type specimen. Aquarium sources report larger total lengths; standard and total length must not be conflated.'
    }
  },
  'osteogaster-sp-cw010': {
    imageUrl: '',
    imageSourceUrl: '',
    imageCredit: 'Not assigned',
    imageLicense: 'Not assigned — reuse licence not verified',
    imageStatus: 'no_match_found',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'CW010-labelled photographs were discovered, but no suitable original-source reuse licence was verified. Do not use retailer or hobbyist images without permission.',
    profile: {
      identification: 'Gold laser cory (CW010), an undescribed Corydoradinae form identified by its gold or orange shoulder stripe running from behind the head towards the caudal peduncle over a greenish body. CW010 is a stable hobby/research code, not a formally described binomial species name.',
      origin: 'Reported from the Pucallpa region of Peru. More precise collection locality and formal taxonomic identity remain unresolved in the specialist hobby references.',
      habitat: 'Species-specific field habitat information is limited because CW010 has not been formally described. Treat general Corydoradinae habitat assumptions as provisional rather than verified facts for this form.',
      aquariumRequirements: 'Keep in a mature, clean, well-filtered aquarium with fine, smooth sand, shelter and a social group of at least six. Specialist CW010 references report approximately 22–26 °C and pH 6.5–7.2. A dependable species-specific minimum footprint and hardness range were not located; size the aquarium for the group and tankmates rather than inventing a precise minimum.',
      suitableTankmates: 'Peaceful small-to-medium community fish with overlapping water requirements, such as suitable small tetras, rasboras and danios. Keep with other calm bottom-dwellers only where there is enough floor space and food.',
      incompatibleSpecies: 'Large predatory fish, aggressive bottom-dwellers, and boisterous tankmates that outcompete or intimidate a small shoaling catfish.',
      commonProblems: 'Misidentification with other laser Cory forms, especially CW009 and CW023; keeping too few individuals; coarse or sharp substrate; and assuming a formal species identity that has not been established.',
      communitySuitability: { verdict: 'Conditional', reason: 'Reported to be peaceful and suitable for calm communities, but its exact taxonomy and full water-chemistry tolerances remain unresolved.' },
      reproduction: {
        breedingConditions: 'No dependable, species-specific breeding protocol for CW010 was confirmed in the sources reviewed.',
        eggsOrYoung: 'Egg number, incubation and fry-development details remain unverified for CW010.',
        parentalCare: 'Parental care has not been established from reliable CW010-specific documentation.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been verified for this undescribed form. Check current requirements before acquisition or import.',
      researchStatus: 'Incremental draft only. CW010 remains an undescribed form; 2024 Corydoradinae classification work supports use of Osteogaster as a genus-level placement, but does not establish CW010 as a formally named species. Image rights remain unresolved.'
    }
  },
  'placidochromis-phenochilus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg',
    imageCredit: 'Vassil',
    imageLicense: 'CC0 1.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Original Commons description explicitly identifies this as Mdoka White Lips (Placidochromis phenochilus Mdoka); CC0 dedication verified.',
    profile: {
      identification: 'Mdoka white lips cichlid, the locality-associated aquarium form commonly traded as Placidochromis phenochilus “Mdoka”. Adult males develop a strong blue body and conspicuous pale lips; females and juveniles are less brightly coloured. Keep this distinct from the undescribed “phenochilus Tanzania” trade form.',
      origin: 'Lake Malawi, with the Mdoka locality form associated with the northwestern part of the lake. The nominal species description is based on a specimen from Vua; aquarium locality names should be retained rather than treated as proof that every traded fish has verified provenance.',
      habitat: 'Sandy and intermediate habitats of Lake Malawi, including deeper open sand areas. Specialist locality accounts describe fish over sandy substrates at depths greater than about 15 m.',
      aquariumRequirements: 'A large, mature Lake Malawi aquarium with open swimming space, fine sand and limited rockwork for refuge. Specialist sources recommend around 500 L or more for a group of five to six; larger is preferable, particularly for adult males. A commonly reported temperature range is 23–28 °C and pH 7.5–8.5. Exact hardness should be matched to stable Lake Malawi conditions; do not use soft, acidic-water community assumptions.',
      suitableTankmates: 'Carefully selected Lake Malawi haplochromines and other robust, similarly sized species with compatible water requirements and temperament. Avoid overcrowding and allow adequate space for females to retreat.',
      incompatibleSpecies: 'Small fish that may be harassed or outcompeted, highly aggressive species, and mbuna or other tankmates whose territorial behaviour makes the combination unstable. Do not keep in a small mixed community aquarium.',
      commonProblems: 'Undersized aquaria, insufficient group space, persistent male harassment, unstable alkaline water and confusion with Placidochromis sp. “phenochilus Tanzania”. Preserve the locality identity in sourcing records.',
      communitySuitability: { verdict: 'Conditional', reason: 'Can work in a carefully planned Lake Malawi community with suitable haplochromines, but adult size, group requirements and territorial behaviour rule out ordinary community tanks.' },
      reproduction: {
        breedingConditions: 'Maternal mouthbrooder. Provide a spacious group with more females than males and suitable open sand or rock surfaces; breeding males can become territorial.',
        eggsOrYoung: 'The female carries eggs and developing young in her mouth. Specialist accounts report an incubation period of roughly three weeks, with duration varying by conditions.',
        parentalCare: 'The female mouthbroods and protects the developing young until release. The male does not provide ongoing brood care.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been verified for this profile. The global IUCN assessment for the nominal species is Endangered; check current South African requirements independently.',
      researchStatus: 'Incremental detailed draft. FishBase and Eschmeyer support the nominal species identity and type locality; specialist Lake Malawi locality sources support the Mdoka form and aquarium context. Do not merge with the separate “phenochilus Tanzania” form.'
    }
  },
  'cyprichromis-leptosoma-kitumba': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg',
    imageCredit: 'H. Zell',
    imageLicense: 'CC BY-SA 3.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Commons description identifies C. leptosoma “Kitumba”; preserve attribution and ShareAlike terms. This does not verify that all supplier-labelled “Jumbo Kitumba” fish are the same population.',
    profile: {
      identification: 'Kitumba sardine cichlid, a locality-labelled form associated in aquarium references with Cyprichromis leptosoma. Males are typically more colourful and polymorphic than females. Some trade sources use “Jumbo Kitumba” for a larger, potentially distinct form; verify the supplier locality and identity before treating all Kitumba-labelled stock as identical.',
      origin: 'Lake Tanganyika, East Africa. Cyprichromis leptosoma is endemic to the lake; the Kitumba name refers to a locality or trade form and is not a separately described species.',
      habitat: 'Open water along rocky shorelines, commonly at about 5–30 m depth, where fish form large shoals. They are midwater swimmers and need open horizontal swimming space.',
      aquariumRequirements: 'Use a long, stable Tanganyika-style aquarium with open swimming space, secure cover and a substantial shoal. For standard C. leptosoma, specialist references cite a footprint around 120 × 45 cm; larger “brilliant jumbo” Kitumba forms are reported to need at least about 400 L, with larger tanks strongly preferred. Typical species conditions are 24–27 °C, pH 7.8–9.0 and about 10–25 dGH. Confirm which form is being kept before applying the larger-form guidance.',
      suitableTankmates: 'Peaceful Lake Tanganyika species that occupy compatible niches and tolerate the same alkaline, mineral-rich water. Avoid crowding the open-water swimming zone.',
      incompatibleSpecies: 'Aggressive rock-dwelling cichlids that dominate the water column, predatory fish, and fish kept in soft or acidic water. Avoid mixing distinct locality forms when maintaining breeding-line provenance.',
      commonProblems: 'Keeping too few individuals, using a tank that is too short, poor cover that allows jumping, and confusing standard C. leptosoma with the larger “brilliant jumbo” trade form. Males can display actively and may jump.',
      communitySuitability: { verdict: 'Conditional', reason: 'A peaceful shoaling cichlid when kept in a sufficiently large Tanganyika community, but needs a large group, open-water space, secure cover and compatible alkaline-water tankmates.' },
      reproduction: {
        breedingConditions: 'Maternal mouthbrooder. Maintain a substantial group with multiple females per male and stable Tanganyika water conditions. Avoid mixing locality forms if preserving provenance.',
        eggsOrYoung: 'The female collects eggs and incubates them in her mouth; fry are released as free-swimming young. Exact brood size and incubation time vary and were not fixed to one number here.',
        parentalCare: 'The female mouthbroods and protects the developing young. No extended biparental care is expected.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.',
      researchStatus: 'Incremental detailed draft. Species-level distribution and habitat are supported by specialist Tanganyika references; the Kitumba locality/trade label remains conditional and must not be conflated with “Cyprichromis sp. brilliant jumbo Kitumba” without supplier-level evidence.'
    }
  },
  "paracyprichromis-nigripinnis": {
    "imageUrl": "",
    "imageSourceUrl": "",
    "imageCredit": "Not assigned",
    "imageLicense": "Not assigned — reuse licence not verified",
    "imageStatus": "no_match_found",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Specialist-site photographs were discovered, but no original-source reuse licence was verified. Keep image unassigned.",
    "profile": {
      "identification": "Blue neon cichlid, a deep-bodied Paracyprichromis with prominent eyes and iridescent blue lines in males. It is easily confused with P. brieni; P. nigripinnis generally has larger eyes and a deeper, stockier body. Several locality colour forms exist and should not be mixed casually because hybridisation is possible.",
      "origin": "Endemic to Lake Tanganyika, East Africa. The type locality is Msambu; populations occur around the lake, although the boundaries of some nigripinnis-like forms remain debated.",
      "habitat": "Deep rocky habitat, commonly below 25 m, with crevices and caves. Females feed in open water above rocky substrate while males hold positions under overhangs or inside caves.",
      "aquariumRequirements": "Use a deep, stable Tanganyika aquarium with a base around 120 × 45 cm or larger for a small shoal. Keep a group of at least eight, with ten or more preferred by some specialist sources. Provide open swimming space above vertical rock faces, overhangs and caves; subdued lighting helps preserve colour. Typical water guidance is 24–27 °C, pH 7.5–9.0 and 8–25 dGH.",
      "suitableTankmates": "Carefully selected peaceful Lake Tanganyika species that tolerate alkaline, mineral-rich water and do not dominate the open-water zone. Some peaceful bottom-dwellers may be suitable if the aquarium is large enough.",
      "incompatibleSpecies": "Aggressive or boisterous cichlids, fast disruptive fish that prevent normal feeding, and tankmates that require soft acidic water. Do not mix distinct colour/locality forms when maintaining breeding-line identity.",
      "commonProblems": "Loss of colour under bright lighting or with boisterous tankmates, stress from missing cave/overhang refuges, and aggression caused by too-small groups or cramped territories. Males may defend caves.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Can be maintained with carefully chosen Tanganyika tankmates, but it is a deep-water specialist requiring a large group, subdued lighting and rocky overhangs; it is not a general community fish."
      },
      "reproduction": {
        "breedingConditions": "Maternal mouthbrooder. Provide a group with several females per male and large caves or vertical rock walls. Males establish territories beneath overhangs and display to passing females.",
        "eggsOrYoung": "The female collects fertilised eggs into her mouth during spawning. Specialist accounts report around 5–25 eggs, with typical clutches smaller than the maximum.",
        "parentalCare": "The female carries the brood for roughly 3–4 weeks, then releases free-swimming fry. Brood care ends after release."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish and Tanganyika.si support the habitat, group, aquarium and reproduction notes. No image with verified reuse rights was found in this batch."
    }
  },
  "aulonocranus-dewindti": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Aulonocranus_dewindti_LT.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Aulonocranus_dewindti_LT.jpg",
    "imageCredit": "Stephan Koblm",
    "imageLicense": "CC BY 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Wikimedia Commons confirms the species identification and CC BY 3.0 licence; attribution required. The source image was originally hosted by FishBase.",
    "profile": {
      "identification": "Dewindti cichlid, a featherfin cichlid in the genus Aulonocranus. Do not confuse it with Aulonocara peacock cichlids; the accepted genus is Aulonocranus. It has delicate elongated fins and sensory pores on the head used to detect prey in sand.",
      "origin": "Widespread in Lake Tanganyika, with additional records from the Rusizi and Lukuga rivers in East Africa.",
      "habitat": "Semi-pelagic fish that forage over sandy bottoms, often in large schools. The species uses intermediate habitat with sand, scattered rocks and shells; it detects crustaceans and insect larvae in the substrate.",
      "aquariumRequirements": "Provide a large, stable Tanganyika aquarium with a broad sandy area, scattered smooth rocks and shells, open swimming space and several refuges. Keep a social group rather than a single fish. Use hard, alkaline, mineral-rich water and avoid rapid chemistry changes. FishBase reports a natural temperature range around 24–26 °C; an aquarium source recommends approximately 24–27 °C and pH near 8.2. A single harmonised hardness range was not confirmed.",
      "suitableTankmates": "Peaceful or moderately robust Lake Tanganyika species with compatible water chemistry and similar adult size. Leave open sandy foraging areas and provide enough space to reduce male harassment.",
      "incompatibleSpecies": "Aggressive territorial fish, small delicate species likely to be bullied, and fish requiring soft acidic water. Avoid overcrowding or keeping too few females around active males.",
      "commonProblems": "Male harassment of females or subordinate males, insufficient sand for natural feeding behaviour, unstable alkaline water and inadequate group space. Supplier labels may incorrectly spell the genus as Aulonocara.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "A social Tanganyika cichlid that may fit a carefully planned lake community, but it needs a large sandy habitat, stable alkaline water and enough space to manage male territories."
      },
      "reproduction": {
        "breedingConditions": "Males establish breeding territories and construct nests using shells, crushed coral, small rocks or similar material. Specialist accounts describe a female-biased group, although an ideal ratio is not established.",
        "eggsOrYoung": "Females incubate eggs and developing young in the mouth. Exact clutch size and incubation duration were not consistently established in the sources reviewed.",
        "parentalCare": "Maternal mouthbrooding; the female protects the brood until fry are ready for release."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. FishBase supports distribution, maximum length, temperature and mouthbrooding; AquaticCommunity provides locality-specific housing and breeding observations. Do not overgeneralise Ikola locality observations to every population."
    }
  },
  "betta-mulyadii": {
    "imageUrl": "https://binary.pensoft.net/fig/1330593",
    "imageSourceUrl": "https://doi.org/10.3897/zookeys.1238.142857",
    "imageCredit": "Ding et al. (2025), ZooKeys 1238, Figure 5",
    "imageLicense": "CC BY 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Original description figure identifies B. mulyadii, including a breeding male with bubble nest. ZooKeys article is open access under CC BY 4.0; preserve article and figure attribution.",
    "profile": {
      "identification": "Api-api betta, Betta mulyadii Ding, Lei, Haryono, Shi & Zhang, 2025. A small member of the Betta coccina complex with a reddish body and red unpaired fins edged in bright blue. It was previously circulated in the aquarium trade as Betta sp. Riau Red or api-api before formal description.",
      "origin": "Known only from Riau, Sumatra, Indonesia. The type locality is a tiny swamp near Duri; the exact location was withheld by the describing authors to reduce pressure on the wild population.",
      "habitat": "A very small peat-swamp remnant within an oil-palm plantation and adjacent to oil wells. The original forest swamp has been severely degraded; the remaining site is shaded by secondary shrubs.",
      "aquariumRequirements": "No dependable species-specific aquarium temperature, pH, hardness, tank-size or filtration range was established in the original description. Do not invent care numbers or substitute generic Betta splendens guidance. The species belongs to the Betta coccina complex associated with forest peat swamps and bubble-nest building, but exact water parameters for B. mulyadii remain unverified. Any future captive-care guidance must come from documented, legally sourced captive stock and specialist experience.",
      "suitableTankmates": "No community tankmates are recommended at this stage. Its natural history, captive-care needs and responsible captive availability are not sufficiently documented.",
      "incompatibleSpecies": "Do not recommend mixed-community stocking. Avoid wild collection or any supplier stock without credible legal and captive-bred provenance.",
      "commonProblems": "Major risks are habitat loss, extremely restricted known range, misidentification with older Riau Red trade labels, and inventing husbandry values from related species. The authors' proposed Critically Endangered category is not the same as a completed official IUCN assessment.",
      "communitySuitability": {
        "verdict": "No",
        "reason": "Not recommended for community stocking or routine aquarium trade while husbandry, legal provenance and captive-bred availability remain unverified; conservation and provenance take priority."
      },
      "reproduction": {
        "breedingConditions": "The original description illustrates a breeding male with a bubble nest, consistent with bubble-nest building in the Betta coccina complex. Detailed captive breeding conditions have not been established.",
        "eggsOrYoung": "The species description does not provide a verified clutch-size, incubation or fry-rearing protocol for aquarium use.",
        "parentalCare": "A male bubble nest is documented. Species-specific parental-care details beyond this observation require further research."
      },
      "southAfricaStatus": "South African import and possession status has not been verified. Do not assume that a newly described species is legal to import or keep; obtain official guidance and documented captive-bred provenance.",
      "researchStatus": "Conservation-sensitive detailed draft. Valid species described in 2025; the paper reports an 18.5 mm SL male holotype and paratypes 22.4–28.4 mm SL. Authors propose CR B2ab(iii) due to one known swamp under 5 km² and severe habitat degradation; this is a proposal, not a confirmed IUCN Red List category. Do not recommend wild collection."
    }
  },
  "boraras-merah": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Boraras_merah1.png?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Boraras_merah1.png",
    "imageCredit": "Andrewbogott",
    "imageLicense": "CC BY-SA 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file page identifies Boraras merah and confirms uploader's CC BY-SA 4.0 licence; attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "Phoenix rasbora, a miniature cyprinid with red pigmentation concentrated around dark spots or blotches. It is distinct from the chili rasbora, Boraras brigittae, which usually has more extensive red/orange pigmentation and a more continuous dark stripe. Fully striped B. merah males occur, so pattern alone is not always decisive.",
      "origin": "Appears endemic to southern Borneo, Indonesia. The type specimens came from the Jelai Bila river basin near Sukamara in Central Kalimantan.",
      "habitat": "Blackwater streams and rivers associated with ancient forest peat swamps, with tannin-stained water, very soft acidic conditions, leaf litter, twigs and dim light beneath forest canopy.",
      "aquariumRequirements": "Use a mature, biologically stable, densely planted aquarium with a base of at least 45 × 30 cm for a group. Provide soft sand, floating plants, roots, branches, leaf litter and subdued lighting. Avoid strong current and immature aquaria. Seriously Fish reports 20–28 °C, pH 4.0–6.5 and 1–5 dGH.",
      "suitableTankmates": "Other tiny, peaceful fish with matching soft acidic-water requirements, such as suitable Microdevario, Sundadanio, Danionella, small Trigonostigma, pygmy Corydoradinae and shy small anabantoids. Compatible dwarf freshwater shrimp may also be suitable.",
      "incompatibleSpecies": "Large, predatory or boisterous fish, fast feeders that outcompete it, and species that require hard alkaline water. Avoid tankmates large enough to view these 20 mm fish as food.",
      "commonProblems": "Stress or losses in immature tanks with unstable chemistry, strong flow, unsuitable hard water, insufficient group size and food that is too large. Confusion with B. brigittae is common in trade.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Very peaceful but tiny and timid; best in a species-focused aquarium or with similarly diminutive, calm fish and closely matched soft acidic water."
      },
      "reproduction": {
        "breedingConditions": "An egg-scattering, continuous spawner. Condition a group with tiny live/frozen foods and provide dense fine-leaved plants or moss in a mature, dimly lit tank.",
        "eggsOrYoung": "Small numbers of eggs may be laid daily. Eggs generally hatch around two days after spawning; fry are extremely small and initially need microscopic foods such as Paramecium before moving to Artemia nauplii or microworms.",
        "parentalCare": "No parental care. Adults may eat eggs, although they do not actively hunt for them as some other small cyprinids do."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish provides current identification, water, group and breeding information; FishBase should be checked for the latest conservation assessment. Do not confuse B. merah with B. brigittae."
    }
  },
  "syncrossus-hymenophysa": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Syncrossus_hymenophysa_Bleeker.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Syncrossus_hymenophysa_Bleeker.jpg",
    "imageCredit": "Zoologische Mededelingen; uploaded by Neil916",
    "imageLicense": "CC BY 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Historical scientific illustration of Syncrossus hymenophysa; Commons page confirms CC BY 3.0. This is an illustration, not a modern aquarium photograph.",
    "profile": {
      "identification": "Green tiger loach, a large botiid with 12–15 vertical body bars bordered in blue and a dark spot in the dorsal fin. It is sometimes confused with S. helodes; the number and blue edging of the bars and the dorsal-fin spot help distinguish it.",
      "origin": "Described from near Palembang in the Musi River basin, South Sumatra, Indonesia. Also recorded from elsewhere on Sumatra, Borneo and parts of the Malay Peninsula; some historical Peninsular Malaysia records may no longer represent extant populations.",
      "habitat": "Occurs in varied freshwater habitats from upland headwater streams to main river channels and lakes. It is associated with submerged branches, roots and logs, and moves into flooded areas during the wet season to feed and spawn.",
      "aquariumRequirements": "A large, mature, well-oxygenated aquarium with a minimum base around 150 × 45 cm for long-term care. Provide sand or fine smooth gravel, water-worn rocks, driftwood, roots, caves and secure cover; seal gaps where fish could become trapped and use a tightly fitting lid. Maintain clean water with flow and stable conditions. Seriously Fish reports 25–30 °C, pH 5.0–7.5 and 1–12 dGH.",
      "suitableTankmates": "Robust, fast-moving midwater fish such as suitable Devario, Rasbora and Danio, plus carefully selected robust bottom-dwellers in a large aquarium. Keep a proper group of at least five or six; ten or more may reduce social stress if the tank can support them.",
      "incompatibleSpecies": "Small fish that may be intimidated or eaten, slow-moving or long-finned fish such as guppies and bettas, and delicate cichlids. Avoid keeping only a pair or trio because dominant individuals may repeatedly attack subordinates.",
      "commonProblems": "Aggression in undersized groups, fin-nipping, stress from poor water quality, entrapment in narrow décor gaps and injury from the sharp movable subocular spines. Newly imported fish can be affected by wasting/skinny disease; diagnosis and treatment need veterinary or specialist input.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Can live with robust, fast-moving fish in a very large aquarium and a proper group, but its active, sometimes belligerent behaviour makes it unsuitable for ordinary community tanks."
      },
      "reproduction": {
        "breedingConditions": "Appears not to have been bred in aquaria. In nature it is presumed to be a seasonal migratory spawner associated with wet-season flooding.",
        "eggsOrYoung": "Captive egg and fry details are not established in the sources reviewed.",
        "parentalCare": "No verified parental-care information for captive breeding; do not infer a captive protocol from other botiids."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish provides adult size, tank footprint, water, social and compatibility guidance. The assigned Commons image is a historical scientific illustration, not a live photograph."
    }
  },
  "ctenopoma-acutirostre": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Ctenopoma_acutirostre_1.JPG?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Ctenopoma_acutirostre_1.JPG",
    "imageCredit": "Karelj",
    "imageLicense": "Public domain (worldwide dedication)",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies Ctenopoma acutirostre; uploader explicitly released the photograph into the public domain worldwide.",
    "profile": {
      "identification": "Leopard bushfish, also sold as spotted climbing perch. A laterally compressed African labyrinth fish with a pointed snout and irregular dark leopard-like spots. It uses camouflage and slow stalking to ambush prey; it is not a South American leaf fish.",
      "origin": "Middle Congo River basin in the Republic of the Congo, Democratic Republic of the Congo and Central African Republic, from Malebo Pool upstream to Boyoma Falls and associated tributaries.",
      "habitat": "Freshwater rivers and tributaries in the Congo basin, where it shelters among vegetation, submerged debris and cover. It is an ambush predator that mimics leaves and other debris.",
      "aquariumRequirements": "A mature aquarium with a base around 120 × 30 cm or larger for an adult. Provide dim lighting, surface vegetation, submerged cover, driftwood roots and branches, and leaf litter. Maintain 20–28 °C, pH 5.5–7.5 and 2–12 dGH. As a labyrinth fish it breathes air; a secure cover with a warm, humid air space above the water is important, especially if breeding.",
      "suitableTankmates": "Robust fish too large to be swallowed and that tolerate the same water conditions. Choose tankmates carefully; the leopard bushfish may coexist with suitable medium-to-large fish but is not a safe companion for tiny fish.",
      "incompatibleSpecies": "Small tetras, small rasboras, shrimp and other animals that can be swallowed; aggressive fish that prevent it from feeding; and delicate long-finned fish that cannot avoid an ambush predator.",
      "commonProblems": "Feeding with inappropriate mammal or bird meat, offering feeder fish that may carry parasites, lack of hiding places, and a poorly sealed cover. It may be shy and nocturnal, and can live for many years.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Can live with robust fish that are too large to be prey, but it is an obligate predator and will consume small fish and invertebrates."
      },
      "reproduction": {
        "breedingConditions": "Captive spawning is reported but uncommon. A large breeding aquarium with abundant floating plants and a tightly fitting cover is needed; a group of juveniles may allow a compatible pair to form naturally.",
        "eggsOrYoung": "The pair releases floating eggs that settle among surface vegetation. Eggs are reported to hatch after about 48 hours; fry become free-swimming soon after and initially require infusoria.",
        "parentalCare": "Adults show no parental care and should be removed after spawning. Fry survival can be low, and the labyrinth organ requires warm, humid air above the water."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports identification, range, aquarium size, water conditions, predatory diet and breeding. Image rights are cleared via a worldwide public-domain dedication."
    }
  },
  "danio-erythromicron": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/D.erythromicron_crop.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:D.erythromicron_crop.jpg",
    "imageCredit": "Cantospira",
    "imageLicense": "CC BY-SA 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file page identifies multiple male and female Danio erythromicron; uploader's CC BY-SA 4.0 licence verified. Attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "Emerald dwarf danio, formerly placed in Microrasbora and also marketed as emerald dwarf rasbora or cross-banded dwarf rasbora. A miniature danionin with iridescent blue vertical bars and reddish fin colouration. Do not confuse it with Danio margaritatus; hybridisation has been suspected in trade.",
      "origin": "Known from Lake Inle and its surrounding watershed in Shan State, eastern Myanmar, with records extending towards Loi Kaw in neighbouring Kayah State.",
      "habitat": "Clear, shallow Lake Inle water with a fertile loamy substrate and dense marginal vegetation. It is commonly collected around grasses, reeds and floating plant-root mats. The lake is neutral to slightly alkaline, not a peat-swamp blackwater habitat.",
      "aquariumRequirements": "Use a mature, heavily planted aquarium with a dark substrate and broken sightlines to reduce skittishness. A base of at least 60 × 30 cm is recommended. Use gentle filtration and avoid adding tannin-rich leaf litter or driftwood that acidifies the water. Seriously Fish reports 20–24 °C, pH 7.0–8.0 and 12–20 dGH. Keep a large shoal, ideally around 20 or more, so sparring between males is spread across the group.",
      "suitableTankmates": "Small, peaceful fish from Lake Inle or nearby Myanmar waters with matching neutral-to-alkaline conditions, such as suitable Danio choprae or Microdevario. Select calm species that will not outcompete this timid fish for food.",
      "incompatibleSpecies": "Danio margaritatus is not recommended because hybridisation may occur. Avoid larger or boisterous fish that intimidate it, outcompete it for food, or require acidic water.",
      "commonProblems": "Poor acclimatisation of newly imported fish, skittishness in open aquaria, male sparring and fin-nipping in undersized groups, and keeping it in acidic blackwater conditions. It is a shoaling fish rather than a tight schooling fish.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Peaceful with similarly sized, calm fish from compatible neutral-to-alkaline water, but it needs a large group and should not be mixed with D. margaritatus due to possible hybridisation."
      },
      "reproduction": {
        "breedingConditions": "An egg-scattering spawner. Condition the adult group with small live and frozen foods, then use a mature, densely planted spawning container with fine-leaved plants or spawning mops.",
        "eggsOrYoung": "A typical spawning event may deposit around 30 mildly adhesive eggs. Incubation is usually about 72 hours, with fry becoming free-swimming a few days later.",
        "parentalCare": "No parental care. Adults eat eggs and should be removed after spawning. Newly hatched fry need microscopic foods before they can accept Artemia nauplii or microworms."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports the current Danio placement, Lake Inle distribution, water parameters, group size and breeding notes. Preserve the distinction from D. margaritatus and avoid acidic-water advice."
    }
  },
  "pseudetroplus-maculatus": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Etroplus_Maculatus.JPG?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Etroplus_Maculatus.JPG",
    "imageCredit": "Raghu.kuttan",
    "imageLicense": "Public domain (worldwide dedication)",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies Etroplus maculatus, the former combination of Pseudetroplus maculatus; uploader explicitly released the photograph into the public domain worldwide.",
    "profile": {
      "identification": "Orange chromide, a small South Asian cichlid with a laterally compressed body and one to three dark blotches above the midbody. It is now accepted as Pseudetroplus maculatus; older sources and image repositories may label it Etroplus maculatus.",
      "origin": "Native to peninsular India and Sri Lanka, with records along India's western coast and the western and northwestern parts of Sri Lanka.",
      "habitat": "Euryhaline fish found mainly in brackish estuaries, coastal lagoons and lower river reaches, but it also occurs in freshwater. It tolerates a range of salinities but not acidic conditions.",
      "aquariumRequirements": "A large, stable aquarium with a base around 120 × 60 cm for a group of at least eight. It can be kept in freshwater or brackish water provided conditions remain neutral to alkaline. Seriously Fish reports 20–28 °C, pH 7.0–8.5 and 10–20 dGH. Use clean, well-filtered water, sandy substrate, rocks and driftwood for structure, and regular water changes; it is intolerant of accumulated organic pollutants.",
      "suitableTankmates": "Peaceful, robust fish that tolerate hard, neutral-to-alkaline freshwater or brackish conditions. In freshwater, suitable gregarious Danio, Devario or Rasbora can act as dither fish; in brackish water, choose salt-tolerant species with compatible adult size.",
      "incompatibleSpecies": "Aggressive territorial fish, most small delicate species during breeding, and fish requiring soft acidic water. Avoid other territorial cichlids unless the aquarium is very large.",
      "commonProblems": "Keeping it in acidic soft water, undersized aquaria, groups that are too small, poor water quality and breeding aggression. Trade strains sold as red or yellow chromides may lack the dark markings of wild fish.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Relatively peaceful outside breeding, but needs a large group and hard neutral-to-alkaline water; breeding pairs become territorial and may prey on fry."
      },
      "reproduction": {
        "breedingConditions": "Biparental substrate spawner. Buy a group and allow pairs to form naturally. A pair selects a rock or other firm surface, defends the site and lays eggs attached by short filaments.",
        "eggsOrYoung": "Incubation is approximately two days at around 27 °C, with fry becoming free-swimming after another two to three days. The adults excavate nursery pits and move newly hatched fry between them.",
        "parentalCare": "Both parents guard the territory, fan and mouth the eggs to keep them clean, and provide extended care to the fry. Parents may defend young until they are nearly adult-sized."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports current taxonomy, euryhaline habitat, 120 × 60 cm footprint, group size and biparental breeding. FishBase supports 9.5 cm TL and a broad brackish/freshwater ecology. The assigned Commons photograph uses the older Etroplus combination."
    }
  },
  "macrognathus-siamensis": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/UF-237526-Macrognathus-siamensis-IMG_4718_USE.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:UF-237526-Macrognathus-siamensis-IMG_4718_USE.jpg",
    "imageCredit": "Florida Museum",
    "imageLicense": "CC BY 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file page identifies Macrognathus siamensis collected in Thailand from Florida Museum collection UF 237526; CC BY 4.0 verified.",
    "profile": {
      "identification": "Peacock eel, also called peacock spiny eel or spot-finned spiny eel. It is not a true eel but a spiny eel in Mastacembelidae. The elongated brown body has a pale stripe and several eye-like spots along the rear dorsal-fin base.",
      "origin": "Mainland Southeast Asia, including the Mekong and other regional river systems. It occurs in slow-moving and still freshwater habitats.",
      "habitat": "Slow rivers, swamps, canals, ponds and flooded areas with soft sand, mud or silt. It is mostly nocturnal and often buries itself in substrate during daylight.",
      "aquariumRequirements": "Use a long aquarium of around 100–120 cm and approximately 180–200 L or larger for an adult; larger is preferable because it can approach 30 cm total length. Provide a soft sand bed for burrowing, several caves and roots, dim lighting, good filtration and a tightly fitting escape-proof lid. Commonly reported water guidance is 22–28 °C, pH 6.5–7.5 and about 5–15 dGH. Keep water clean and avoid sharp gravel that can damage the skin.",
      "suitableTankmates": "Peaceful medium-to-large fish too large to be swallowed and that do not compete aggressively for hiding places or food. It can coexist with similarly sized spiny eels where there is ample space and shelter.",
      "incompatibleSpecies": "Small fish and shrimp that may be eaten, aggressive predators, and tankmates that harass it when it is resting or feeding. Do not assume it is safe with tiny community fish.",
      "commonProblems": "Escape through small lid gaps, skin damage from coarse substrate, stress from inadequate hiding places, difficulty acclimatising newly imported fish and refusal of prepared foods. It may feed mainly after lights-out.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Generally peaceful towards fish too large to swallow, but it is a nocturnal carnivore and will prey on smaller fish and invertebrates; only suitable in a large, carefully planned community."
      },
      "reproduction": {
        "breedingConditions": "Reliable captive breeding has not been established in the sources reviewed. Natural spawning is associated with seasonal wet-season conditions and flooded habitats, but this is not a verified aquarium protocol.",
        "eggsOrYoung": "No dependable captive clutch size, incubation period or fry-rearing schedule was confirmed.",
        "parentalCare": "Captive parental-care details remain unverified. Do not infer a routine breeding method from other spiny eel species."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. FishBase and specialist aquarium references support the Southeast Asian range, carnivorous diet and burrowing habit. Aquarium size and water values vary between sources; the profile uses conservative adult-oriented guidance and keeps captive breeding unconfirmed."
    }
  },
  "pangio-myersi": {
    "imageUrl": "",
    "imageSourceUrl": "",
    "imageCredit": "Not assigned",
    "imageLicense": "Not assigned — reuse licence not verified",
    "imageStatus": "no_match_found",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Search results returned Pangio kuhlii and retailer photos, but no clearly identified Pangio myersi image with verified reuse rights. Do not substitute a related species.",
    "profile": {
      "identification": "Giant kuhli loach, also known as Myer's loach. A barred cobitid with an orange body and usually 8–11 very broad, regular dark bars. A dark submarginal bar or row of spots on the caudal fin helps distinguish it from P. kuhlii and P. semicincta, which have a dark caudal-base blotch only.",
      "origin": "Native to the lower Mekong basin in Laos, Cambodia and Thailand. The type locality is Nong Khor in southeastern Thailand.",
      "habitat": "Shallow, slow-moving forest streams, swamps, oxbows and backwaters. Some populations inhabit blackwater peat-swamp habitats with very soft, acidic water and deep leaf litter; others occur in clearer water.",
      "aquariumRequirements": "A mature aquarium with a base of at least 60 × 30 cm for a group. Use soft, fine sand because the fish buries itself; add roots, branches, leaf litter and shaded refuges. Gentle filtration and low flow are preferred. Fit a tight lid and guard filter intakes. Seriously Fish reports 21–26 °C, pH 3.5–7.0 and 0–8 dGH.",
      "suitableTankmates": "Small, peaceful fish from similar soft-water habitats, such as Boraras, Sundadanio, small Rasbora, Trichopsis and Sphaerichthys. Keep a group of at least five or six.",
      "incompatibleSpecies": "Large predatory fish, aggressive bottom-dwellers and boisterous fish that prevent it from feeding or resting. It may eat eggs or fry, so do not assume it is safe in a breeding tank.",
      "commonProblems": "Coarse substrate that damages the fish or prevents burrowing, strong current, insufficient group size, uncovered tanks and small specimens entering filter intakes. It may be confused with other barred Pangio species.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "A peaceful social loach for calm, small-fish communities with similar water requirements, provided it is kept in a group and has fine sand, leaf litter and secure cover."
      },
      "reproduction": {
        "breedingConditions": "Captive reproduction is unrecorded in the specialist species profile. No verified breeding protocol should be supplied.",
        "eggsOrYoung": "Captive egg number, incubation and fry requirements remain unknown.",
        "parentalCare": "No verified parental-care information is available; do not infer a method from related Pangio species."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports size, lower Mekong distribution, habitat, water values, group size and compatibility. No image with verified reuse rights was found; Pangio kuhlii images must not be substituted."
    }
  },
  "puntigrus-tetrazona": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Puntius_tetrazona001.JPG?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Puntius_tetrazona001.JPG",
    "imageCredit": "Faucon",
    "imageLicense": "CC BY-SA 2.5",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies a young tiger barb, Puntigrus tetrazona (historically Puntius tetrazona); CC BY-SA 2.5 verified. Attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "Tiger barb, a small but boisterous cyprinid with four dark vertical bars on a golden body. The accepted genus is Puntigrus; older references and image repositories use Puntius tetrazona. Commercial aquarium stocks are often farmed and may include ornamental colour strains, and the identity of some trade fish can be confused with related Puntigrus species.",
      "origin": "Probably endemic to central and southern Sumatra, Indonesia. Records from Borneo may represent related congeners rather than true P. tetrazona.",
      "habitat": "Natural habitat is not fully confirmed. Related Bornean Puntigrus are associated with forest streams and tributaries with clear water and sandy or stony substrates; this should not be presented as confirmed for every wild tiger barb population.",
      "aquariumRequirements": "A mature freshwater aquarium with a base of at least 80 × 30 cm. Keep at least 8–10 individuals, with larger groups preferred, so social sparring is directed towards conspecifics. Provide plants, driftwood roots and branches, open swimming space and stable water. Seriously Fish reports 20–26 °C, pH 5.0–8.0 and 1–20 dGH; wild stock generally does best towards the softer end.",
      "suitableTankmates": "Robust, active fish of similar size and temperament that occupy compatible water conditions. Suitable loaches and sturdy midwater fish may work in a sufficiently large aquarium after individual compatibility is assessed.",
      "incompatibleSpecies": "Timid, slow-moving or long-finned fish such as bettas, gouramis and many livebearers; tiger barbs may nip fins, especially in undersized groups or cramped aquaria.",
      "commonProblems": "Fin-nipping when group size is too small, overcrowding, and poor condition in some heavily inbred commercial strains. Artificially dyed or injected fluorescent fish are not separate species; genetically modified fluorescent lines require separate South African regulatory checks before import or sale.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Can work in a robust community when kept in a large group and given enough space, but it is boisterous and unsuitable for slow or long-finned tankmates."
      },
      "reproduction": {
        "breedingConditions": "Egg-scattering free spawner. Condition the group with small live and frozen foods; use a separate dim spawning tank with fine-leaved plants, spawning mops or a mesh/marble layer to protect eggs from adults.",
        "eggsOrYoung": "Eggs generally hatch in 24–48 hours, with fry becoming free-swimming about a day later. Start fry on infusoria-grade foods, then progress to microworms or Artemia nauplii.",
        "parentalCare": "No parental care. Adults should be removed after spawning because they readily eat eggs and fry."
      },
      "southAfricaStatus": "South African GMO import and handling authorisation must be checked for genetically modified fluorescent strains. Ordinary tiger barb import, possession and invasive-species status has not been independently verified here.",
      "researchStatus": "Incremental detailed draft. Seriously Fish provides the current Puntigrus placement, size, water values, group and breeding guidance. It also warns about uncertain trade identity and inbreeding in commercial stocks."
    }
  },
  "trigonostigma-espei": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Trigonostigma_espei.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Trigonostigma_espei.jpg",
    "imageCredit": "Lerdsuwa",
    "imageLicense": "CC BY-SA 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file page identifies Trigonostigma espei and provides CC BY-SA 3.0 (also GFDL) licensing. Attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "Lambchop rasbora, a small copper-orange cyprinid with a distinctive black lambchop-shaped wedge on the flank. It can be confused with T. heteromorpha and T. hengeli; T. espei generally has a narrower, more angular dark marking and a brighter copper body.",
      "origin": "Southwestern and southeastern Thailand, southwestern Cambodia and Phu Quoc Island, Vietnam. Reports from Laos may be misidentifications.",
      "habitat": "Gently flowing forest streams and tributaries with dense submerged plants, roots, branches and leaf litter. Many localities have soft, weakly acidic to neutral water, but a documented Krabi population lives in clear alkaline limestone pools at pH 7.0–7.4.",
      "aquariumRequirements": "Use a mature planted freshwater aquarium with a base of at least 60 × 30 cm. Keep a group of at least 8–10, preferably more. A dark sandy substrate, roots, branches, broad-leaved plants, leaf litter and floating plants provide cover; use gentle flow and fairly dim lighting. Seriously Fish reports 23–28 °C, pH 5.5–7.5 and 1–10 dGH, while recognising locality variation.",
      "suitableTankmates": "Peaceful small cyprinids, tetras, livebearers, dwarf cichlids, catfish and loaches that are not large enough to prey on them and have compatible water requirements.",
      "incompatibleSpecies": "Large predatory fish, aggressive species and boisterous feeders that outcompete or intimidate a small shoaling fish.",
      "commonProblems": "Keeping too few individuals, insufficient plant cover, bright lighting and assuming all populations require the same pH. It is generally peaceful and suitable for carefully planned community aquaria.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "A peaceful shoaling species for a well-maintained community with appropriately sized tankmates and suitable freshwater conditions."
      },
      "reproduction": {
        "breedingConditions": "Eggs are attached to the underside of broad leaves or similar surfaces rather than scattered randomly. Condition adults with small live foods and provide broad-leaved plants in a dimly lit mature spawning tank.",
        "eggsOrYoung": "Eggs hatch after a short incubation; exact timing varies with temperature and was not fixed to one universal figure in the reviewed source. Fry are tiny and need appropriately small foods.",
        "parentalCare": "No parental care. Adults may eat eggs and should be removed after spawning if a high fry yield is desired."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish provides current taxonomy, locality variation, aquarium values, group size and the unusual leaf-underside egg attachment method."
    }
  },
  "dichotomyctere-nigroviridis": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Dichotomyctere_nigroviridis_Natural_History_Museum_University_of_Pisa.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Dichotomyctere_nigroviridis_Natural_History_Museum_University_of_Pisa.jpg",
    "imageCredit": "Mattia Nocciola / Natural History Museum of the University of Pisa",
    "imageLicense": "CC BY-SA 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Original Commons file identifies D. nigroviridis and credits the photographer acting on behalf of the museum; CC BY-SA 4.0 verified.",
    "profile": {
      "identification": "Green spotted puffer, formerly widely traded as Tetraodon nigroviridis. A robust, active puffer with a greenish upper body covered in dark spots and a pale underside. It is often confused with D. fluviatilis and the Congo green spotted puffer, Tetraodon schoutedeni; check the pattern and geographic origin carefully.",
      "origin": "Widespread in South and Southeast Asia, including India, Sri Lanka, Myanmar, Thailand, Cambodia, Vietnam, Malaysia, Indonesia and the Philippines.",
      "habitat": "Occurs in coastal brackish water as well as freshwater rivers, streams, lakes and flooded areas. It is euryhaline; a freshwater record does not mean that every captive specimen should be kept permanently in freshwater.",
      "aquariumRequirements": "Use a mature, stable aquarium with a base around 120 × 30 cm or larger for one adult. Provide sandy substrate, roots, branches, plants with tougher leaves and open swimming space. Seriously Fish reports 24–28 °C, pH 7.5–8.5 and 10–20 dGH. Freshwater maintenance is possible, but Seriously Fish notes that low brackish salinity around SG 1.005 may support longer life in aquaria. Do not jump directly to full marine salinity without a deliberate, gradual plan.",
      "suitableTankmates": "Often best kept alone. Some robust, active fish may work in a very large brackish setup, but compatibility is individual and cannot be guaranteed. Other brackish fish must tolerate the same salinity and be too large to be prey.",
      "incompatibleSpecies": "Slow-moving or long-finned fish, small fish and invertebrates that may be eaten, and other green spotted puffers in ordinary-sized aquaria. Conspecific aggression can be severe, especially between males.",
      "commonProblems": "Overgrown teeth from lack of hard shelled foods, deteriorating water quality, fin and scale biting, conspecific aggression and mistaken assumptions that it is a routine freshwater community puffer. Offer snails and unshelled shellfish regularly to help wear down the teeth.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Usually best kept alone; only consider robust, active brackish-compatible tankmates in a large aquarium after individual temperament is assessed."
      },
      "reproduction": {
        "breedingConditions": "Has spawned in aquaria but is not easy to breed. Brackish water and flat rock surfaces are recommended as spawning sites.",
        "eggsOrYoung": "Eggs are laid on the substrate or a flat rock and hatch in about seven days. Fry are difficult to raise and require very small live foods such as Cyclops nauplii.",
        "parentalCare": "The male guards the eggs and moves newly hatched fry to a pre-excavated pit, where he continues to guard them."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish confirms 17 cm SL, 120 × 30 cm base, water values, freshwater/brackish tolerance, SG 1.005 longevity note, dental diet and male brood care. FishBase reports global Least Concern."
    }
  },
  "monodactylus-sebae": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Monodactylus_sebae.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Monodactylus_sebae.jpg",
    "imageCredit": "Ltshears",
    "imageLicense": "CC BY-SA 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies Monodactylus sebae at Louisville Zoo; CC BY-SA 3.0 verified. Attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "African moony, a deep, strongly compressed silver fish with dark vertical bands across the head and body. The body is taller than it is long, with a steep forehead and large eyes. Adults lose some juvenile pattern contrast.",
      "origin": "Eastern Atlantic coast of West Africa, from Cape Verde and Senegal south to Angola, including the Canary Islands.",
      "habitat": "Estuaries, lagoons, marshes and lower river courses, sometimes travelling far into freshwater; it also occurs in shallow marine bays and harbours. Shoals may contain hundreds of fish.",
      "aquariumRequirements": "This is a large, active shoaling fish, not a small brackish community species. OATA recommends an aquarium of at least 600 L for a group of monos, scats or archerfish, with a group of at least six. Provide strong water movement, high dissolved oxygen, root-like cover and a secure lid. OATA gives general group guidance of 24–27 °C and pH 7.5–8.5; salinity should be species- and life-stage-specific. Juveniles can be kept in brackish water, while adults do best in full-strength seawater. FishBase records it from freshwater, brackish and marine environments and reports 24–28 °C.",
      "suitableTankmates": "Best maintained in a species-focused shoal or with carefully selected large, robust marine/brackish fish that share the adult salinity and cannot be swallowed. Compatibility should be planned for full-grown fish.",
      "incompatibleSpecies": "Small fish, delicate or slow-moving tankmates and freshwater species that cannot tolerate the adult salinity. Avoid keeping a single individual or a small group in a cramped aquarium.",
      "commonProblems": "Outgrowing juvenile brackish setups, keeping adults in freshwater, inadequate swimming space, poor oxygenation and stress from keeping too few individuals. OATA notes that monos and scats may eat live plants and can jump.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Social and generally suitable only for a very large brackish-to-marine system with compatible adult-sized fish; not appropriate for ordinary freshwater communities."
      },
      "reproduction": {
        "breedingConditions": "Spawning occurs in estuaries and lagoons. OATA considers successful home-aquarium breeding unlikely because the life cycle requires salinity changes and microscopic larval foods.",
        "eggsOrYoung": "FishBase reports distinct pairing and a female laying 15,000 or more eggs, which hatch in about 24 hours. Larval requirements are specialised.",
        "parentalCare": "No extended parental care is documented in the sources reviewed; successful larval rearing requires conditions beyond routine home aquaria."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. FishBase supports 25 cm TL, eastern Atlantic distribution, euryhaline ecology, shoaling and reproduction; OATA provides adult marine salinity guidance, group size and a 600 L minimum group aquarium recommendation."
    }
  },
  "scatophagus-argus": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Scatophagus_argus.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Scatophagus_argus.jpg",
    "imageCredit": "Fokko Toelstede (Nyks)",
    "imageLicense": "CC BY-SA 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies Scatophagus argus and credits Fokko Toelstede; CC BY-SA 3.0 verified. Attribution and ShareAlike conditions apply.",
    "profile": {
      "identification": "Spotted scat, a deep, laterally compressed Indo-Pacific fish with a greenish or silvery body covered in dark spots. Juveniles may have large round spots or broad vertical bars; spots can become fainter and more restricted to the upper body in large adults.",
      "origin": "Indo-Pacific, from the Persian Gulf and Kuwait east to Fiji, north to southern Japan and south to New Caledonia.",
      "habitat": "Adults inhabit harbours, natural embayments, brackish estuaries, mangroves and lower freshwater streams. It is euryhaline and feeds on worms, crustaceans, insects and plant matter.",
      "aquariumRequirements": "A very large, stable brackish-to-marine aquarium is required. OATA recommends at least 600 L for a group of monos, scats or archerfish and a group of at least six. Provide strong water movement, high oxygen, root-like cover, sand or gravel and a secure lid. General OATA guidance is 24–27 °C and pH 7.5–8.5; medium-to-high brackish salinity is appropriate for juveniles, while adults do best in full-strength seawater. FishBase reports maximum length 45 cm TL, while OATA gives 30–40 cm for scats; plan for the larger reported size.",
      "suitableTankmates": "Best in a dedicated shoal or a carefully planned large brackish/marine aquarium with robust fish that tolerate the same salinity and adult size. Do not combine with freshwater fish that cannot adapt to marine conditions.",
      "incompatibleSpecies": "Small or delicate fish that may be eaten, species requiring soft freshwater, and aggressive fish that compete for food. Live plants may be eaten or damaged, especially at higher salinity.",
      "commonProblems": "Underestimating adult size, keeping adults in freshwater, inadequate group size, insufficient oxygenation, poor water quality and injury from sharp fin spines. Scats have venomous dorsal spines according to OATA; handle with extreme care and do not grasp the fish.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Social and potentially compatible with robust brackish or marine fish in a very large system, but not suitable for ordinary freshwater communities and requires a group."
      },
      "reproduction": {
        "breedingConditions": "Spawning is associated with estuarine and marine conditions. OATA considers home-aquarium breeding unlikely because successful larval development requires salinity changes and microscopic foods.",
        "eggsOrYoung": "FishBase classifies it as a multiple spawner, but dependable captive clutch size, incubation and larval details were not established in the sources reviewed.",
        "parentalCare": "No dependable parental-care protocol for aquarium breeding was confirmed."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. FishBase supports Indo-Pacific range, 45 cm TL maximum, omnivorous diet and Least Concern status (assessed 2009); OATA provides brackish-to-marine life-stage guidance, group size, 600 L recommendation and spine-safety warning."
    }
  },
  "acanthicus-adonis": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Acanthicus_adonis2.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Acanthicus_adonis2.jpg",
    "imageCredit": "Emőke Dénes",
    "imageLicense": "CC BY-SA 4.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons page identifies Acanthicus adonis; VRT permission archive confirms rights-holder approval and CC BY-SA 4.0 licence. Preserve attribution and ShareAlike.",
    "profile": {
      "identification": "Adonis pleco, also called polka-dot lyretail pleco. Juveniles have conspicuous white spots over a dark body and long tail filaments; the spots fade or disappear as the fish matures. Adult males develop strong odontodes and become increasingly territorial.",
      "origin": "Described from the lower Rio Tocantins near Cametá, Pará, Brazil. Seriously Fish suggests a much wider Amazon-basin distribution, but definitive range details remain incomplete.",
      "habitat": "Reported from slower-moving sections of rivers and tributaries, sometimes near human settlements. It is a large loricariid and, unlike some relatives, cannot respire atmospheric air; high dissolved oxygen is essential.",
      "aquariumRequirements": "No ordinary home-aquarium minimum can be recommended. Seriously Fish lists an adult footprint exceeding 600 × 200 cm (about 24,000 L), while its text says 600 mm or more and its quick facts list 1,000 mm standard length. The existing IUCN-linked candidate source reports a much smaller figure around 30.4 cm standard length. These sources conflict; do not silently reconcile them or use the large footprint as a settled minimum. Specialist-scale housing would be required if the larger reports are correct.",
      "filtration": "Very high-capacity filtration and high dissolved oxygen would be essential for any specialist holding system. This does not make the species suitable for a private home aquarium.",
      "suitableTankmates": "No routine community recommendation. Any specialist holding plan would need tankmates too large to be swallowed and robust enough to tolerate a large, increasingly territorial pleco; compatibility is not established here.",
      "incompatibleSpecies": "Small fish, vulnerable bottom-dwellers, other territorial plecos in limited space, and any species requiring low-oxygen or poorly filtered conditions.",
      "commonProblems": "Selling or buying juveniles without accounting for adult size, underestimating filtration and oxygen demand, aggression as the fish matures, and treating the fading juvenile spots as a different species.",
      "communitySuitability": {
        "verdict": "No",
        "reason": "Not suitable for ordinary community aquaria because of extreme and unresolved adult-size reports, territorial behaviour and specialist space and filtration requirements."
      },
      "reproduction": {
        "breedingConditions": "Reliable species-specific captive breeding information was not established in the sources reviewed.",
        "eggsOrYoung": "Clutch size, incubation and fry requirements remain unverified.",
        "parentalCare": "No dependable captive parental-care information was found."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified. Check official requirements before acquisition or import; the species' extreme adult requirements should be considered independently of legal status.",
      "researchStatus": "Conservation and welfare-sensitive detailed draft. Seriously Fish reports 600 mm or more in its text but 1,000 mm SL in quick facts and an adult footprint over 600 × 200 cm; the existing IUCN-linked candidate source gives a much smaller size. Conflict remains explicit and no ordinary home-tank recommendation is made."
    }
  },
  "acantopsis-dialuzona-trade-choirorhynchos": {
    "imageUrl": "",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Acantopsis_dialuzona.jpg",
    "imageCredit": "Drachenschwertträger36",
    "imageLicense": "CC BY-SA 2.0 Germany",
    "imageStatus": "rejected_identity",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "The Commons image is a correctly identified A. dialuzona reference with CC BY-SA 2.0 Germany rights, but the supplier specimen remains unidentified. Do not assign a representative image until the actual fish is checked.",
    "profile": {
      "identification": "Horseface loach candidate. The supplier label “Acanthopsis choirorhynchus” is misspelled and appears to refer to the historic Acantopsis choirorhynchos name, which some specialist sources treat as a junior synonym of A. dialuzona. A 2017 revision recognises several distinct Acantopsis species; the supplier specimen cannot be confirmed from the label alone.",
      "origin": "Unknown for the supplier specimen. The trade label does not include a collection locality or a diagnostic photograph.",
      "habitat": "Species-specific habitat cannot be assigned until the specimen is identified. Horseface loaches generally use soft substrates and may bury themselves, but this is genus-level guidance, not a confirmed record for the supplier fish.",
      "aquariumRequirements": "Do not publish a definitive species-specific tank size or water range yet. For temporary holding only, provide a mature, well-oxygenated freshwater aquarium with fine sand, open burrowing areas, secure cover and gentle-to-moderate flow. Confirm identity against the 2017 Acantopsis revision before adding precise parameters.",
      "suitableTankmates": "No final compatibility list until species identity is confirmed. If held temporarily, use only calm freshwater fish that cannot harass or prey on the loach.",
      "incompatibleSpecies": "Large predators, aggressive bottom-dwellers and sharp gravel or décor that could injure a burrowing fish.",
      "commonProblems": "Misidentification within a taxonomically complex genus, accepting misspelled supplier labels as valid names, and applying care data from one Acantopsis species to another.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "The genus includes peaceful bottom-dwellers, but the actual supplier fish is not identified. Do not make a stocking recommendation until the specimen is checked."
      },
      "reproduction": {
        "breedingConditions": "No species-specific breeding conditions can be assigned while the supplier fish remains unidentified.",
        "eggsOrYoung": "Clutch size, incubation and fry requirements are unknown for this specimen.",
        "parentalCare": "No species-specific parental-care information can be assigned."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for the unidentified supplier fish. Resolve taxonomy and check official requirements before acquisition or import.",
      "researchStatus": "Identity-unresolved draft. The 2017 Zootaxa revision and Seriously Fish support the taxonomy warning. A reusable image of confirmed A. dialuzona was found but deliberately rejected for this listing because it could falsely imply the supplier specimen is that species."
    }
  },
  "agamyxis-pectinifrons": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Dornwels.JPG?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Dornwels.JPG",
    "imageCredit": "Pit one (author attribution assumed on Commons)",
    "imageLicense": "Public domain (worldwide dedication)",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons page identifies Agamyxis pectinifrons and records the uploader's worldwide public-domain dedication. The author is assumed from upload history, not machine-readable; credit is retained cautiously.",
    "profile": {
      "identification": "Spotted Raphael catfish, also called spotted talking catfish or white-spotted doradid. A dark, heavily armoured catfish with white to pale-yellow spots, serrated scutes and strong defensive fin spines. It may produce audible croaking or clicking sounds when disturbed.",
      "origin": "Amazon basin in Bolivia, Brazil, Colombia and Peru. The precise extent of the natural range is not completely clear.",
      "habitat": "Freshwater Amazonian habitats. It is nocturnal and spends much of the day concealed among vegetation, wood, roots and caves.",
      "aquariumRequirements": "Use a mature aquarium with a base of at least 120 × 30 cm for adult fish. Provide soft sand, subdued lighting, driftwood tangles, caves and dense shaded cover. Seriously Fish reports 22–26 °C, pH 5.5–7.5 and 1–20 dGH. A group of four or more shows more natural gregarious behaviour, although solitary maintenance is possible.",
      "suitableTankmates": "Peaceful medium-sized Amazonian characins, cichlids and other catfish that are too large to be swallowed. Provide adequate hiding places and avoid food competition at night.",
      "incompatibleSpecies": "Very small fish, shrimp and fry may be eaten, especially at night. Avoid aggressive bottom-dwellers that compete for caves or damage the catfish.",
      "commonProblems": "Handling injuries from strong pectoral and dorsal spines, fish becoming trapped in fine nets, bright lighting and lack of hiding places. Use a rigid container rather than a net when moving it.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Generally non-aggressive and suitable for a medium-to-large Amazonian community, but it may eat very small fish and needs hiding places and careful handling."
      },
      "reproduction": {
        "breedingConditions": "No regular aquarium breeding reports were found apart from hormone-induced spawning in specialist literature.",
        "eggsOrYoung": "Natural clutch size, incubation and fry-rearing requirements remain poorly documented for captive breeding.",
        "parentalCare": "No dependable captive parental-care protocol was established in the sources reviewed."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish provides current size, aquarium footprint, water values, group behaviour and breeding uncertainty. The Commons image is rights-cleared under a worldwide public-domain dedication; its uploader's author attribution is assumed rather than machine-readable."
    }
  },
  "alestopetersius-caudalis": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Yellow_tailed_tetra.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Yellow_tailed_tetra.jpg",
    "imageCredit": "The Great Mule of Eupatoria",
    "imageLicense": "CC0 1.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons page identifies the aquarium photograph as Alestopetersius caudalis and confirms CC0 1.0 dedication.",
    "profile": {
      "identification": "Yellowtail tetra, also called yellow-tailed or yellow Congo tetra. A streamlined African alestid with a narrow dark lateral stripe that broadens onto the caudal fin. Adult males develop elongated median caudal rays and more extended white-tipped fins than females.",
      "origin": "Lower Congo region of the Democratic Republic of the Congo, from Boma upriver beyond Pool Malebo and as far as the Irebu channel, the principal outflow of Lake Tumba.",
      "habitat": "Little has been published about the species' precise natural habitat. A stream-like aquarium with rocks, sand and open swimming space is based on specialist husbandry guidance, not a fully documented field habitat description.",
      "aquariumRequirements": "Use a long freshwater aquarium with a base of at least 120 × 30 cm. Keep a group of at least 8–10, including males and females, and leave generous open swimming space. A river-style layout with sand, fine gravel, water-worn rocks and driftwood roots is suitable. Seriously Fish reports 22–26 °C, pH 5.0–7.5 and 2–15 dGH.",
      "suitableTankmates": "Peaceful, similarly sized cyprinids, other alestids, suitable cichlids, catfish and loaches that tolerate the same water conditions and do not outcompete a somewhat skittish shoaling fish.",
      "incompatibleSpecies": "Large predators, highly aggressive fish and boisterous tankmates that prevent normal shoaling or feeding. Avoid keeping it in a short aquarium without open swimming space.",
      "commonProblems": "Skittishness in small groups, male sparring and scale loss when space is limited, and assuming that its natural habitat is fully understood. The species is not bred regularly in the aquarium hobby.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "Generally peaceful and suitable for a well-researched larger freshwater community with similarly sized fish, provided it is kept in a group and has open swimming space."
      },
      "reproduction": {
        "breedingConditions": "An egg-scattering free spawner. Regular captive breeding is uncommon and details are limited. Specialist guidance describes conditioning a group and using an egg trap or separate spawning tank.",
        "eggsOrYoung": "Eggs are collected and hatched separately; fry need microscopic foods until large enough to accept Artemia nauplii and similar foods. Exact clutch size and incubation time were not established.",
        "parentalCare": "No parental care. Adults do not guard eggs or fry."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports size, range, aquarium base, water conditions, social group and egg-scattering reproduction. FishBase water figures differ slightly; the profile uses the specialist aquarium range and records the distinction in research notes."
    }
  },
  "amphilophus-lyonsi": {
    "imageUrl": "",
    "imageSourceUrl": "",
    "imageCredit": "Not assigned",
    "imageLicense": "Not assigned — reuse licence not verified",
    "imageStatus": "no_match_found",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "No suitable image with a verified original-source reuse licence was found in this discovery pass. Do not use aquarium-trade images without rights confirmation.",
    "profile": {
      "identification": "Lyons' cichlid, a Central American cichlid known from the Pacific slope of Costa Rica and Panama. The 2022 rediscovery paper provides updated morphological and ecological information; do not confuse rediscovery with a formal change in conservation status.",
      "origin": "Known from the Coto River in Costa Rica and the Dupí River in Panama, on the Pacific slope of Central America.",
      "habitat": "Reported from rivers with moderate flow and sandy bottoms. The species was rediscovered in Costa Rica in 2022, adding ecological observations to the earlier distribution record.",
      "aquariumRequirements": "Species-specific aquarium footprint, pH and hardness were not established in the sources reviewed. FishBase reports a habitat temperature around 26–29 °C and maximum size around 15 cm standard length. Provide a large, mature freshwater aquarium with sand, rocks, stable warm water and enough territory for a breeding pair; do not invent a precise minimum tank size or water-chemistry range.",
      "suitableTankmates": "Only robust Central American fish of compatible size and water needs in a large aquarium, with careful observation. A bonded breeding pair may need a dedicated setup.",
      "incompatibleSpecies": "Small delicate fish, slow-moving species and other territorial cichlids in insufficient space. Breeding pairs may become strongly defensive.",
      "commonProblems": "Confusing rediscovery with recovery, overlooking the Endangered global assessment, and using guessed pH or tank-size values where species-specific data are limited. Captive-bred provenance should be preferred.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "May be kept with robust, appropriately sized Central American fish in a large aquarium, but territorial breeding behaviour and conservation status require caution."
      },
      "reproduction": {
        "breedingConditions": "A substrate-spawning cichlid. Provide stable warm water, a clean firm spawning surface and sufficient territory. Pair compatibility and space are important.",
        "eggsOrYoung": "Exact clutch size, incubation time and fry-care details were not confirmed in the reviewed species-specific sources.",
        "parentalCare": "Parental care is reported for the species; both adults defend the spawning territory and developing young. Further detail needs a specialist breeding source."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Conservation-sensitive detailed draft. FishBase reports up to 15 cm SL and a 26–29 °C habitat temperature. The global IUCN assessment is Endangered (2019); a 2022 rediscovery paper adds ecological information but does not replace the official assessment. No reusable image was verified."
    }
  },
  "ancistrus-temminckii": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus_temminckii_%28Mitaraka_Mountains%2C_French_Guiana%29.png?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Ancistrus_temminckii_(Mitaraka_Mountains,_French_Guiana).png",
    "imageCredit": "Fréderic Melki",
    "imageLicense": "CC0 1.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons page identifies a wild Ancistrus temminckii from a stream in the Mitaraka Mountains, French Guiana; CC0 1.0 confirmed. Original figure credits Fréderic Melki.",
    "profile": {
      "identification": "Temminck's bristlenose, Ancistrus temminckii, a small freshwater loricariid. The accepted scientific name is supported by FishBase and the Catalog of Fishes, but the common name is a descriptive trade label rather than a universally standard name. Do not confuse confirmed A. temminckii with the mass-traded Ancistrus cf. cirrhosus / Ancistrus sp. '3' complex.",
      "origin": "Saramacca River basin in Suriname and Maroni River basin in French Guiana and Suriname.",
      "habitat": "A wild specimen has been documented in a stream in the Mitaraka Mountains of French Guiana. Species-specific habitat and flow preferences remain sparsely documented.",
      "aquariumRequirements": "A dependable species-specific aquarium footprint has not been established in the sources reviewed. Do not copy a minimum tank size from the common bristlenose complex.",
      "temperature": "21–24 °C (FishBase environmental reference; not independently confirmed here as an aquarium-care target).",
      "waterParameters": "pH range not established. FishBase reports hardness up to 25 dH as an environmental reference; this is not a complete aquarium-care range.",
      "substrate": "Provide smooth surfaces, driftwood and caves.",
      "filtration": "Use a mature, well-filtered, oxygenated freshwater aquarium with stable conditions.",
      "suitableTankmates": "No species-specific compatibility trials were located. If captive care is attempted, choose peaceful fish that tolerate the verified water conditions and do not compete aggressively for bottom refuges or food.",
      "incompatibleSpecies": "Aggressive bottom-dwellers and tankmates that require substantially different water conditions. Avoid assuming that every common bristlenose community recommendation applies to this species.",
      "commonProblems": "Misidentification with Ancistrus sp. '3', A. cf. cirrhosus and other trade bristlenoses; unverified captive provenance; and overconfident husbandry advice based on related species rather than A. temminckii itself.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Ancistrus are generally peaceful, but species-specific captive behaviour and water requirements are insufficiently documented for a firm community recommendation."
      },
      "reproduction": {
        "breedingConditions": "A species-specific captive breeding protocol was not confirmed in the sources reviewed. Do not assume that cave-spawning details for common bristlenose forms have been demonstrated for A. temminckii.",
        "eggsOrYoung": "Clutch size, incubation time and fry requirements remain unverified for this species.",
        "parentalCare": "Species-specific parental-care details remain unverified."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. FishBase supports distribution, maximum size and limited water references; Zenodo's Fishes of the Mitaraka Mountains provides a wild photograph and stream locality. Species-specific aquarium diet and breeding remain unresolved."
    }
  },
  "andinoacara-pulcher": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Aequidens_pulcher.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Aequidens_pulcher.jpg",
    "imageCredit": "Loïc Tremblay",
    "imageLicense": "CC BY-SA 3.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file caption identifies Andinoacara pulcher under its former combination Aequidens pulcher; CC BY-SA 3.0 verified. Preserve attribution and ShareAlike.",
    "profile": {
      "identification": "Blue acara, Andinoacara pulcher, formerly widely known as Aequidens pulcher. A medium-sized freshwater cichlid with iridescent blue-green markings and a dark central blotch. Commercial electric-blue strains and mixed/hybrid stocks should not be assumed to represent wild-typical A. pulcher.",
      "origin": "Native to Trinidad and Tobago and parts of Venezuela. Introduced populations occur elsewhere.",
      "habitat": "An adaptable species occupying murky standing waters as well as clear flowing streams and rivers.",
      "aquariumRequirements": "A mature, well-filtered aquarium with a base around 120 × 30 cm is cited as just sufficient for a pair; larger is preferable, especially for a community or a breeding pair. Provide soft sand, driftwood branches, floating plants for shade and stable biological filtration. It is an avid digger, so rooted plants may be uprooted. Seriously Fish reports 22–28 °C, pH 6.5–8.0 and 5–25 dGH.",
      "suitableTankmates": "Medium-sized characins, suitable catfish and loricariids, Corydoras and relatively peaceful cichlids that are too large to be swallowed and can tolerate the same water conditions.",
      "incompatibleSpecies": "Small fish that may be eaten, aggressive cichlids and delicate tankmates that cannot tolerate territorial behaviour during breeding. Avoid relying on rooted plants in the substrate.",
      "commonProblems": "Breeding aggression, poor water quality, uprooted plants, and confusion between wild-typical blue acara and pale or electric-blue commercial strains. Some aquarium stocks may have hybrid ancestry or narrowed captive gene pools.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Generally peaceful for a cichlid of its size, but it becomes territorial when breeding and should only be combined with robust fish in a sufficiently large aquarium."
      },
      "reproduction": {
        "breedingConditions": "A readily bred substrate-spawning cichlid. A group of six juveniles can be grown together to allow a compatible pair to form; remove other fish unless the aquarium is very large. Provide flat stones, broad leaves or a clean pit as spawning sites. Slightly soft, mildly acidic water around pH 6.5–7.0 and 25–28 °C is recommended for spawning.",
        "eggsOrYoung": "The female lays rows of eggs on the selected surface and the male fertilises them. Up to about 200 eggs are reported. Eggs hatch in approximately 48–72 hours; fry become free-swimming after another roughly 72 hours.",
        "parentalCare": "Both parents guard the clutch. The male defends the spawning site while the female tends the eggs; role-swapping may occur. Brood care can continue for about two weeks after free swimming."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports 15 cm SL, 120 × 30 cm pair footprint, water parameters, diet and detailed substrate-spawning behaviour. FishBase reports up to 16 cm TL and global IUCN Least Concern (2020); keep SL and TL separate."
    }
  },
  "rineloricaria-eigenmanni": {
    "imageUrl": "",
    "imageSourceUrl": "",
    "imageCredit": "Not assigned",
    "imageLicense": "Not assigned — reuse licence not verified",
    "imageStatus": "no_match_found",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Image discovery returned Hemiloricaria eigenmanni retailer/AI-style images, but no verified original-source reuse licence. Keep image unassigned.",
    "profile": {
      "identification": "Common whiptail catfish, Rineloricaria eigenmanni. The black bars across the extended caudal peduncle continue right around the underside and the fins are barred; this combination helps distinguish it from other species sold as whiptail catfish. Older sources may use Hemiloricaria eigenmanni.",
      "origin": "Colombia and Venezuela.",
      "habitat": "Found among leaf litter over sandy substrates in both clearwater and sediment-rich whitewater habitats.",
      "aquariumRequirements": "A largely inactive species that can be kept in a base around 90 × 30 cm. Provide sand, dried leaf litter, twisted branches, rounded stones and rock/wood caves or PVC spawning tubes. Avoid very bright lighting. Seriously Fish reports 24–29 °C, pH 6.0–7.4 and 2–15 dGH.",
      "suitableTankmates": "Small characins, Apistogramma, Corydoras and other quiet loricariids, as well as peaceful community fish that will not outcompete it for food.",
      "incompatibleSpecies": "Vigorous or aggressive fish that intimidate it or outcompete it at feeding time. Avoid sharp substrate and high-energy tankmates that disturb the bottom.",
      "commonProblems": "Misidentification with other whiptail species, underfeeding due to competition, overly bright lighting and insufficient leaf litter or cave refuges.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "A peaceful whiptail suitable for calm communities with small characins, dwarf cichlids and other quiet bottom-dwellers, provided it can feed without competition."
      },
      "reproduction": {
        "breedingConditions": "Cave spawner. Start with a group of six or more juveniles to allow a pair to form. Provide narrow PVC tubes or caves, soft slightly acidic water and a varied diet with greens and live/frozen foods.",
        "eggsOrYoung": "The female deposits eggs inside a cleaned cave. Eggs hatch in about 4–5 days and fry become free-swimming roughly 2–3 days later. Fry need constant access to soft greens and small live foods and are sensitive to water quality.",
        "parentalCare": "The male guards and fans the eggs; the female takes no further part after laying. The male can be removed after fry become free-swimming."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish reports 15 cm SL and 90 × 30 cm base, while FishBase reports 10.2 cm SL; the size discrepancy is preserved. The 2026 specialist profile supports identification, water values, group and breeding."
    }
  },
  "rineloricaria-fallax": {
    "imageUrl": "",
    "imageSourceUrl": "",
    "imageCredit": "Not assigned",
    "imageLicense": "Not assigned — reuse licence not verified",
    "imageStatus": "no_match_found",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Only specialist database images and historical plates with unclear reuse rights were found. Keep image unassigned until original source and licence can be verified.",
    "profile": {
      "identification": "Whiptail catfish, Rineloricaria fallax, a slender freshwater loricariid with a long, tapering body and flattened head. Older sources may refer to it as Hemiloricaria fallax, but Rineloricaria is the currently accepted genus.",
      "origin": "Upper Rupununi and Branco River basins in Guyana and Brazil.",
      "habitat": "Shallow, flowing waters, almost always among leaf litter over sandy substrates.",
      "aquariumRequirements": "A mature aquarium with a base around 90 × 30 cm. Provide a layer of fine sand, dried leaf litter, twisted branches, rounded stones and rock or wood caves or narrow PVC spawning tubes. It does not appreciate very bright lighting or high temperatures. Seriously Fish reports 15–25 °C, pH 5.8–7.8 and 1–25 dGH.",
      "suitableTankmates": "Small characins, Apistogramma, Corydoras and other quiet loricariids or peaceful fish that do not outcompete it for food.",
      "incompatibleSpecies": "Vigorous or aggressive fish that intimidate it or outcompete it at feeding time. Avoid warm-water tankmates that require temperatures above its preferred range.",
      "commonProblems": "Being outcompeted for food, keeping it too warm, insufficient leaf litter and hiding places, and confusing it with other whiptails sold under the same common name.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "Very peaceful and suitable for calm freshwater communities, provided tankmates do not outcompete it and temperatures remain relatively cool."
      },
      "reproduction": {
        "breedingConditions": "Cave spawner. Start with six or more juveniles to allow a pair to form. Provide narrow PVC spawning tubes or caves, soft slightly acidic water and a varied diet including greens and live/frozen foods.",
        "eggsOrYoung": "The female deposits eggs in the cave. Eggs hatch in about 4–5 days; fry become free-swimming another 2–3 days later. Fry need constant access to soft greens and small live foods.",
        "parentalCare": "The male guards and fans the eggs; the female leaves after spawning. The male can be removed once fry are free-swimming."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish supports 15.5 cm SL, 90 × 30 cm base, 15–25 °C and detailed breeding. The species is sensitive to high temperatures; no image with verified reuse rights was found."
    }
  },
  "rineloricaria-lanceolata": {
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Rineloricaria_lanceolata_01.jpg?width=900",
    "imageSourceUrl": "https://commons.wikimedia.org/wiki/File:Rineloricaria_lanceolata_01.jpg",
    "imageCredit": "5snake5",
    "imageLicense": "CC0 1.0",
    "imageStatus": "cleared",
    "imageReviewedAt": "2026-12-20",
    "imageNotes": "Commons file identifies Rineloricaria lanceolata in an aquarium; creator's CC0 1.0 dedication verified.",
    "profile": {
      "identification": "Lanceolate whiptail catfish, also known as chocolate-coloured catfish. A slender, peaceful loricariid with a long tapering tail. Colouration is highly variable, and it may be confused with other Rineloricaria species sold as whiptails.",
      "origin": "Upper Amazon basin in Peru and Brazil.",
      "habitat": "Found among leaf litter over sandy substrates in clearwater and sediment-rich whitewater habitats.",
      "aquariumRequirements": "Use a mature freshwater aquarium at least around 80 cm long, with fine sand, leaf litter, driftwood roots, branches, caves and subdued lighting. It is peaceful and should be kept with other calm fish. FishBase reports 25–28 °C, pH 6.0–8.0 and 5–19 dGH; Seriously Fish reports 9.5 cm SL, while FishBase reports 12.3 cm total length, so measurement labels must remain distinct.",
      "suitableTankmates": "Small characins, Apistogramma, Corydoras and other quiet loricariids. It can be kept in most peaceful communities if food reaches the bottom.",
      "incompatibleSpecies": "Vigorous or aggressive tankmates that outcompete it for food or make it retreat. Avoid sharp gravel and boisterous bottom-dwellers.",
      "commonProblems": "Being outcompeted at feeding time, confusion with similar whiptails, inadequate caves and bright lighting. Its peaceful nature can make it seem inactive or shy in unsuitable company.",
      "communitySuitability": {
        "verdict": "Yes",
        "reason": "One of the more peaceful whiptails and suitable for most calm freshwater communities, provided it is not outcompeted for food."
      },
      "reproduction": {
        "breedingConditions": "Cave spawner. Provide a narrow pipe or cave around 5–7 cm diameter and a mature aquarium. The male cleans the cave before spawning.",
        "eggsOrYoung": "The female deposits eggs inside the cave. The eggs hatch after about 4–5 days; exact clutch size varies and was not fixed in the sources reviewed.",
        "parentalCare": "The male guards and fans the eggs until hatching. Remove or protect eggs/fry if adults or tankmates are likely to eat them."
      },
      "southAfricaStatus": "South African import, possession and invasive-species status has not been verified for this profile. Check current requirements before acquisition or import.",
      "researchStatus": "Incremental detailed draft. Seriously Fish and FishBase support range, habitat, care and breeding. Size values differ by measurement: FishBase 12.3 cm TL versus Seriously Fish 9.5 cm SL. Commons image is rights-cleared under CC0 1.0."
    }
  },
  'hoplisoma-paleatum': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hoplisoma_paleatum_Natural_History_Museum_University_of_Pisa.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Hoplisoma_paleatum_Natural_History_Museum_University_of_Pisa.jpg',
    imageCredit: 'Mattia Nocciola',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'needs_review',
    imageNotes: 'Exact-species Commons file is listed in the Hoplisoma paleatum category. CC BY-SA 4.0 attribution is recorded in the supporting photo-credit reference; individual file-page licence and visual suitability still require final verification.',
    profile: {
      identification: 'Mottled grey-brown armoured catfish with pepper-like dark markings; wild specimens may show stronger patterning than many captive-bred fish.',
      origin: 'Southern Brazil, Uruguay, Paraguay and Argentina.',
      habitat: 'Rivers, tributaries and standing waters including pools and small lakes.',
      aquariumRequirements: 'Reference base 61 × 38 cm. Keep 22–26 °C, pH 6.0–7.0 and 0–12 dGH. This is a moderate-temperature species, not a genuinely cold-water cory; do not assume it is suitable for an unheated room or persistently cool tank. Provide fine sand, cover and clean, well-oxygenated water.',
      suitableTankmates: 'Peaceful fish with overlapping water requirements and no risk of predation; allow sufficient bottom space for the Cory group.',
      incompatibleSpecies: 'Large predators, aggressive bottom-dwellers and fish requiring persistently hot water.',
      commonProblems: 'Barbel damage or infection from dirty substrate, sharp gravel, poor water quality and chronic overheating.',
      communitySuitability: { verdict: 'Yes', reason: 'Peaceful and suitable for a compatible community when kept in a group with sufficient floor area and stable water.' },
      reproduction: {
        breedingConditions: 'Condition a group with varied foods; specialist Cory breeding accounts describe cooler, well-oxygenated water changes as common triggers, but exact species-specific cues need further verification.',
        eggsOrYoung: 'Eggs are attached to glass or plant leaves; specialist aquarium guidance reports hatching in roughly three days.',
        parentalCare: 'No parental care; remove adults or protect eggs after spawning.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Profile enriched from Seriously Fish and FishBase. Breeding specifics, South African legal review and final image-rights check remain outstanding.'
    }
  },

  'hoplisoma-julii': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_julii.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_julii.jpg',
    imageCredit: 'Kai Schreiber',
    imageLicense: 'CC BY-SA 2.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file identifies Corydoras julii and records CC BY-SA 2.0. The file is a photograph; visual identity review is still required because H. trilineatum is frequently sold as Julii Cory.',
    profile: {
      identification: 'Small spotted armoured catfish. Hoplisoma julii has numerous small, distinct spots on the head; H. trilineatum more often has vermiform head markings, although overlap occurs and trade fish are frequently misidentified.',
      origin: 'Coastal river systems south of the Amazon delta in northeastern Brazil, including the states of Piauí, Maranhão, Pará and Amapá.',
      habitat: 'Freshwater coastal rivers and tributaries in northeastern Brazil. Exact aquarium layout should provide clean fine sand, cover and stable water.',
      aquariumRequirements: 'Reference base 90 × 30 cm. Keep 20–26 °C, pH 5.5–7.5 and 2–12 dGH. Use fine sand or clean rounded gravel, secure cover and excellent substrate hygiene.',
      suitableTankmates: 'Peaceful small-to-medium community fish with compatible water requirements; keep a group of at least 4–6 conspecifics.',
      incompatibleSpecies: 'Large predators, aggressive bottom-dwellers and fish that monopolise sinking food. Do not mix uncertain Cory trade forms when preserving pure species identity is important.',
      commonProblems: 'Trade misidentification with H. trilineatum, barbel damage from dirty or sharp substrate, poor water quality and insufficient group size.',
      communitySuitability: { verdict: 'Yes', reason: 'Peaceful and gregarious when kept in a compatible community with enough bottom area and a proper group.' },
      reproduction: {
        breedingConditions: 'Condition adults with varied foods; a ratio of two or more males per female is useful. When females are full of eggs, use a large 50–70% cooler-water change and increase oxygenation and flow; repeat as needed.',
        eggsOrYoung: 'Eggs are deposited on glass, fine-leaved vegetation or spawning mops. Incubation is normally 3–4 days; fry can begin with microworms and Artemia nauplii after yolk absorption.',
        parentalCare: 'No parental care. Remove adults or protect/remove eggs after spawning.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Detailed care and breeding profile populated from Seriously Fish and ScotCat. Exact identity of individual trade fish and South African legal review remain outstanding.'
    }
  },
  'hoplisoma-metae': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Acuario.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Acuario.jpg',
    imageCredit: 'Gonzalo Valenzuela',
    imageLicense: 'CC BY-SA 2.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file page identifies Corydoras metae and records CC BY-SA 2.0. Visual identity review is still required.',
    profile: {
      identification: 'Bandit or masked Cory. The oblique dark bar on the rear body ends at the caudal-fin base and does not continue onto the tail fin or split along the caudal peduncle.',
      origin: 'Endemic to the upper Río Meta basin and tributaries in eastern Colombia.',
      habitat: 'Freshwater tributaries of the upper Río Meta system; detailed microhabitat data remain limited in the sources checked.',
      aquariumRequirements: 'Reference base 80 × 30 cm. Keep 20–26 °C, pH 6.0–7.5 and 5–12 dGH. Provide fine sand or clean rounded substrate, cover and excellent water quality.',
      suitableTankmates: 'Peaceful small-to-medium fish with compatible water needs; keep at least 4–6 Bandit Corys together.',
      incompatibleSpecies: 'Large predators, aggressive bottom-dwellers and fish that compete strongly for sinking foods.',
      commonProblems: 'Misidentification with other masked or barred Corydoradinae, dirty substrate, barbel damage and insufficient group size. The species has a restricted natural range and its sourcing deserves care.',
      communitySuitability: { verdict: 'Yes', reason: 'Peaceful and gregarious, suitable for a compatible community with sufficient floor space and stable water.' },
      reproduction: {
        breedingConditions: 'Condition a group on varied foods; a ratio of about two males per female is recommended. When females are full of eggs, use a large 50–70% cooler-water change and increase oxygenation and flow.',
        eggsOrYoung: 'Eggs are normally deposited on glass, fine-leaved vegetation or spawning mops. Incubation is usually 3–4 days; fry accept microworms and Artemia nauplii after yolk absorption.',
        parentalCare: 'No parental care. Remove adults or transfer eggs after spawning to reduce egg predation.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile. Wild sourcing should be assessed carefully because of its restricted range.',
      researchStatus: 'Detailed care and breeding profile populated from Seriously Fish and NCBI taxonomy. Conservation and South African legal/sourcing checks remain outstanding.'
    }
  },
  'hoplisoma-simile': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_similis.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_similis.jpg',
    imageCredit: 'Sergen Tuncer',
    imageLicense: 'CC BY 3.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file identifies Corydoras similis and records CC BY 3.0. The current accepted name is Hoplisoma simile; visual identity review is still required.',
    profile: {
      identification: 'Smudge Spot Cory with a bluish diffuse blotch at the caudal peduncle. Distinguish from H. caudimaculatum, which has a darker, more sharply defined blotch, and from midwater-swimming Gastrodermus guapore.',
      origin: 'Rio Madeira basin, Brazil.',
      habitat: 'Small tributaries, creeks, pools and areas of flooded forest.',
      aquariumRequirements: 'Reference base 45 × 30 cm for a small group. Keep 21–27 °C, pH 5.6–7.0 and 0–12 dGH. Use river sand, driftwood and leaf litter or a well-planted alternative; keep the substrate scrupulously clean and avoid undergravel filtration.',
      suitableTankmates: 'Small peaceful characins, cyprinids, anabantoids, dwarf cichlids and other peaceful catfish with compatible water needs. Keep a group of at least six.',
      incompatibleSpecies: 'Large or aggressive fish and species that outcompete it for sinking food.',
      commonProblems: 'Sensitivity to deteriorating water and dirty substrate, barbel loss, confusion with similarly marked species and being kept in too small a group.',
      communitySuitability: { verdict: 'Yes', reason: 'Very peaceful and suitable for many community tanks when maintained in a group with compatible tankmates.' },
      reproduction: {
        breedingConditions: 'A breeding setup around 45 × 30 cm with sponge filtration, sand or fine gravel and vegetation is described. Condition with varied live, frozen and prepared foods; two males per female is recommended. A 50–70% cooler-water change with increased oxygenation and flow can trigger spawning.',
        eggsOrYoung: 'Eggs are laid on the glass, often in higher-flow areas. Adults may eat eggs. Hatch time is about 3–5 days; fry accept microworms and brine shrimp nauplii after yolk absorption.',
        parentalCare: 'No parental care. Remove adults or move eggs to a separate, similarly oxygenated container.'
      },
      southAfricaStatus: 'South African import, possession and invasive-species status has not been checked for this profile.',
      researchStatus: 'Detailed profile populated from the 2026 Seriously Fish species page and specialist ScotCat reference. South African legal review and final image verification remain outstanding.'
    }
  },

};

const blankDetailedProfile: FishDetailedProfile = {
  identification: '', origin: '', habitat: '', aquariumRequirements: '',
  suitableTankmates: '', incompatibleSpecies: '', commonProblems: '',
  communitySuitability: { verdict: 'Conditional', reason: '' },
  reproduction: { breedingConditions: '', eggsOrYoung: '', parentalCare: '' },
  southAfricaStatus: '', researchStatus: '',
};

export const CATALOGUE_DETAILED_PROFILES: Record<string, CatalogueDetailedProfile> =
  Object.fromEntries(Object.entries(CATALOGUE_DETAILED_PROFILES_SOURCE).map(([id, entry]) => [
    id,
    { ...entry, profile: blankDetailedProfile },
  ]));
