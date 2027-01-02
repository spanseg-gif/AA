import type { FishDetailedProfile } from './fish-preview';


const blankDetailedProfile: FishDetailedProfile = {
  identification: '',
  origin: '',
  habitat: '',
  aquariumRequirements: '',
  substrate: '',
  filtration: '',
  lighting: '',
  waterParameters: '',
  temperature: '',
  feeding: '',
  suitableTankmates: '',
  incompatibleSpecies: '',
  commonProblems: '',
  communitySuitability: { verdict: 'Conditional', reason: '' },
  reproduction: { breedingConditions: '', eggsOrYoung: '', parentalCare: '' },
  southAfricaStatus: 'NOT YET CHECKED — no species-specific South African home-keeping decision has been verified for this profile. Do not assume that keeping, importing, moving, buying, selling, breeding or releasing the species is permitted; check the national, provincial and municipal rules that apply to the exact species and location.',
  researchStatus: '',
};
export type CatalogueDetailedProfile = {
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  imageStatus?: 'cleared' | 'needs_review' | 'lookalike_pending_authorisation' | 'permission_required' | 'not_reusable' | 'no_match_found' | 'rejected_identity' | 'generated_ai_pending_visual_review' | 'generated_ai_user_confirmed_exact' | 'user_confirmed_exact';
  imageReviewedAt?: string;
  imageNotes?: string;
  profile?: FishDetailedProfile;
};

/** Individually researched drafts joined to candidate records by stable ID. */
const CATALOGUE_DETAILED_PROFILES_SOURCE: Record<string, CatalogueDetailedProfile> = {
  'apteronotus-albifrons': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Apteronotus_albifrons_Aquarium_tropical_du_Palais_de_la_Porte_Dor%C3%A9e_10_04_2016_1.jpg',
    imageCredit: 'Vassil',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Commons file page confirms the photograph depicts Black ghost knifefish (Apteronotus albifrons), credits Vassil and carries CC0 1.0. Exact-species photo and reuse terms checked 2026-12-28.',
    imageStatus: 'cleared'},
  'astronotus-ocellatus': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Astronotus_ocellatus_-_Karlsruhe_Zoo_01.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Astronotus_ocellatus_-_Karlsruhe_Zoo_01.jpg',
    imageCredit: 'H. Zell',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Commons file page confirms Oscar (Astronotus ocellatus), photographer H. Zell, and CC BY-SA 3.0. Exact-species photo and reuse terms checked 2026-12-28.',
    imageStatus: 'cleared'},
  'aulonocara-stuartgranti': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya_male_beta.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Frankfurt_Zoo_-_Aulonocara_stuartgranti_Usisya_male_beta.jpg',
    imageCredit: 'Mike Peel',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'needs_review'},
  'botia-lohachata': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Botia_lohachata_Natural_History_Museum_University_of_Pisa.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Botia_lohachata_Natural_History_Museum_University_of_Pisa.jpg',
    imageCredit: 'Mattia Nocciola / Natural History Museum, University of Pisa',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Commons file page identifies Reticulate loach (Botia lohachata), photographer Mattia Nocciola acting on behalf of the Natural History Museum of the University of Pisa, and CC BY-SA 4.0. Exact-species museum specimen photograph; rights checked 2026-12-28.',
    imageStatus: 'cleared'},
  'epalzeorhynchos-bicolor': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Epalzeorhynchos_bicolor1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Epalzeorhynchos_bicolor1.jpg',
    imageCredit: 'Astellar87',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Commons file page identifies Red-tailed black shark (Epalzeorhynchos bicolor), photographer Astellar87, and CC BY-SA 4.0. Exact-species photo and reuse terms checked 2026-12-28.',
    imageStatus: 'cleared'},

  'hoplisoma-sterbai': {
    imageUrl: '/AA/images/catalogue/user-sterbai-cory.webp',
    imageSourceUrl: 'User-supplied photograph',
    imageCredit: 'User-supplied photograph',
    imageLicense: 'Photographer permission granted',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-25',
    imageNotes: 'Original Sterbai Cory photograph supplied by the photographer and used with permission; resized for web display without changing the fish.'},
  'hoplisoma-trilineatum': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_trilineatus1.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_trilineatus1.jpg',
    imageCredit: 'Soulkeeper',
    imageLicense: 'Public domain (author release)',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: "Commons source page records the uploader’s public-domain release; verify attribution statement is retained in the asset record."},
  'aspidoras-raimundi': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Aspidoras_pauciradiatus_-_AquariumPorteDoree_01.JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Aspidoras_pauciradiatus_-_AquariumPorteDoree_01.JPG',
    imageCredit: 'Cédric Loury (Cedricguppy)',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'lookalike_pending_authorisation',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Aspidoras pauciradiatus aquarium photograph, same genus as Aspidoras raimundi but not the exact species. High-resolution live aquarium photo, CC BY-SA 4.0. Keep the visible lookalike label and replace when an exact A. raimundi photo is available.'},
  'gastrodermus-pygmaeus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/C.pygmaeus.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:C.pygmaeus.jpg',
    imageCredit: 'AquaTuer',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Commons source page and CC BY-SA 4.0 licence recorded; preserve photographer attribution and ShareAlike terms.'},

  'corydoras-adolfoi': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras-adolfoi-alone.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras-adolfoi-alone.jpg',
    imageCredit: 'Nicklas Iversen / akvaportalen.no',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-26',
    imageNotes: 'Single-fish photograph; Commons identifies the subject as Corydoras adolfoi. Attribution: © Nicklas Iversen / akvaportalen.no. CC BY-SA 4.0; preserve attribution, link the licence, and indicate any changes.'},

  'peckoltia-compta': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Peckoltia_compta_L134.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Peckoltia_compta_L134.jpg',
    imageCredit: 'Christian Dresel',
    imageLicense: 'CC BY-SA 4.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Species identity and CC BY-SA 4.0 licence verified on the original Wikimedia Commons file page. Preserve attribution and ShareAlike conditions.'},
  'panaqolus-albivermis': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panaqolus_sp._L204.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Panaqolus_sp._L204.jpg',
    imageCredit: 'Hantanplan',
    imageLicense: 'CC0 1.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Wikimedia Commons file depicts Panaqolus sp. L204 and its structured data identifies P. albivermis; CC0 dedication verified.'},
  'osteogaster-sp-cw010': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Corydoras_sp._CW010.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_sp._CW010.jpg',
    imageCredit: 'Soulkeeper',
    imageLicense: 'CC BY-SA 3.0 (also CC BY 2.5)',
    imageStatus: 'needs_review',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact-title candidate: Wikimedia file title says Corydoras sp. CW010 and shows three laser-like Corydoras. The page description only says Corydoras sp. and its usage includes C. melanotaenia, so species identity is not fully confirmed. Keep needs_review until the exact CW010 identity is reconciled.'},
  'placidochromis-phenochilus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Zoo_K%C3%B6ln_Placidochromis_phenochilus_31122014_2.jpg',
    imageCredit: 'Vassil',
    imageLicense: 'CC0 1.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Original Commons description explicitly identifies this as Mdoka White Lips (Placidochromis phenochilus Mdoka); CC0 dedication verified.'},
  'cyprichromis-leptosoma-kitumba': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Cyprichromis_leptosoma_%27Kitumba%27_-_Karlsruhe_Zoo_01.jpg',
    imageCredit: 'H. Zell',
    imageLicense: 'CC BY-SA 3.0',
    imageStatus: 'cleared',
    imageReviewedAt: '2026-12-20',
    imageNotes: 'Commons description identifies C. leptosoma “Kitumba”; preserve attribution and ShareAlike terms. This does not verify that all supplier-labelled “Jumbo Kitumba” fish are the same population.'},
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
      "identification": "Emerald dwarf danio, also marketed as emerald dwarf rasbora or cross-banded dwarf rasbora. It is a miniature danionin, not a true rasbora; older combinations include Microrasbora erythromicron and Celestichthys erythromicron. Males show iridescent blue vertical flank bars and reddish fins; females are usually rounder and may grow slightly larger.",
      "origin": "Known from Lake Inle and its surrounding watershed in Shan State, eastern Myanmar, with records extending towards Loi Kaw in neighbouring Kayah State.",
      "habitat": "Clear, shallow Lake Inle water with a fertile loamy substrate and dense marginal vegetation. It is commonly collected around grasses, reeds and floating plant-root mats. The lake is neutral to slightly alkaline, not a peat-swamp blackwater habitat.",
      "aquariumRequirements": "Use a mature, heavily planted aquarium with a dark substrate, broken sightlines and gentle filtration. A base of at least 60 × 30 cm (about 54 L) is recommended despite the fish's tiny size because dominant males spar. Seriously Fish reports 20–24 °C, pH 7.0–8.0 and 12–20 dGH; it does not do well in acidic water. Keep a substantial group; Seriously Fish recommends ideally 20 or more to spread male sparring and reduce shyness. The profile's claim that 70% of the tank must be planted is not an evidence-based threshold.",
      "suitableTankmates": "Small, peaceful fish from Lake Inle or nearby Myanmar waters with matching neutral-to-alkaline conditions. Similarly sized, calm surface-dwelling fish may help reduce skittishness, but avoid tankmates that outcompete it for food.",
      "incompatibleSpecies": "Danio margaritatus is not recommended because the two species are probably capable of hybridisation; the evidence is limited, so do not describe hybridisation as frequent or conclusively established. Avoid larger or boisterous fish that intimidate it, outcompete it for food, or require acidic water.",
      "commonProblems": "Newly imported fish may be in poor condition and difficult to acclimatise. Other risks include skittishness in open aquaria, male sparring and occasional fin-nipping within the group, food competition, and keeping it in acidic blackwater conditions. It is a shoaling fish rather than a tight schooling fish.",
      "communitySuitability": {
        "verdict": "Conditional",
        "reason": "Suitable only with similarly sized, calm fish in compatible neutral-to-alkaline water. Maintain a substantial group and avoid D. margaritatus because hybridisation is considered possible, although evidence is limited."
      },
      "reproduction": {
        "breedingConditions": "An egg-scattering spawner. Condition the adult group with small live and frozen foods, then use a mature, densely planted spawning container with fine-leaved plants or spawning mops.",
        "eggsOrYoung": "A spawning event may yield around 30 mildly adhesive eggs. Incubation is usually about 72 hours; fry generally become free-swimming another 3–4 days later. Start with microscopic foods such as Paramecium or appropriately fine fry food before introducing Artemia nauplii or microworms.",
        "parentalCare": "No parental care. Adults may eat eggs and are normally removed after spawning."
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
    imageUrl: '/AA/images/catalogue/myers-giant-kuhli-loach-magnific.svg',
    imageSourceUrl: 'https://www.magnific.com/app/creation/IfVqDvltvE',
    imageCredit: 'Aquarium Adventures (AA) — AI-generated artwork (generated with Magnific)',
    imageLicense: 'AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures. This is not a Creative Commons licence; any applicable AI-provider terms still apply.',
    imageStatus: 'generated_ai_pending_visual_review',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'User-approved AI-generated illustration created with Magnific on 2026-12-28 using P-Image Ideogram. Creator/attribution recorded as Aquarium Adventures (AA) at the project owner’s direction. Reuse is authorised within the AA project; provider terms remain applicable. Intended for Myers\' giant kuhli loach (Pangio myersi). This is artwork, not a real photograph; species identity and fine diagnostic morphology are not independently verified. Keep replaceable.',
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
      "identification": "African moony, a deep, strongly compressed silver fish with dark vertical bands across the head and body. The body is taller than it is long, with a steep forehead and large eyes. Adults lose some juvenile pattern contrast. Other common names: African Angelfish, Mono Angel and Fingerfish.",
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
    "imageUrl": '/AA/images/catalogue/lyons-cichlid-magnific.jpg',
    "imageSourceUrl": 'https://www.magnific.com/app/creation/s7q64cfl8e',
    "imageCredit": 'Aquarium Adventures (AA) — AI-generated artwork (generated with Magnific)',
    "imageLicense": 'AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures. This is not a Creative Commons licence; any applicable AI-provider terms still apply.',
    "imageStatus": 'generated_ai_pending_visual_review',
    "imageReviewedAt": '2026-12-28',
    "imageNotes": 'AI-generated catalogue artwork created with Magnific, not a documentary photograph. Creator/attribution recorded as Aquarium Adventures (AA) at the project owner’s direction. Reuse is authorised within the AA project; provider terms remain applicable. Visually reviewed against published descriptions: olive-green/golden body, dark lateral bars and blotches, turquoise edging and orange-red eye are broadly represented. Exact species identity and fine morphology are not independently confirmed; keep replaceable and do not label as an exact photograph.',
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
    "imageUrl": "/AA/images/catalogue/rineloricaria-fallax-meta-ai.webp",
    "imageSourceUrl": "User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)",
    "imageCredit": "AI-generated with Meta AI (user-provided)",
    "imageLicense": "AI-generated artwork — Meta AI terms apply; not a documentary photograph",
    "imageStatus": "generated_ai_pending_visual_review",
    "imageReviewedAt": "2026-12-28",
    "imageNotes": "User confirmed this image is the intended Rineloricaria fallax artwork. AI-generated illustration, not a documentary photograph; exact morphology has not been independently validated. Replaceable when a better image is available.",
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
    imageNotes: 'Exact-species Commons file is listed in the Hoplisoma paleatum category. CC BY-SA 4.0 attribution is recorded in the supporting photo-credit reference; individual file-page licence and visual suitability still require final verification.'},

  'hoplisoma-julii': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_julii.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_julii.jpg',
    imageCredit: 'Kai Schreiber',
    imageLicense: 'CC BY-SA 2.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file identifies Corydoras julii and records CC BY-SA 2.0. The file is a photograph; visual identity review is still required because H. trilineatum is frequently sold as Julii Cory.'},
  'hoplisoma-metae': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Acuario.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Acuario.jpg',
    imageCredit: 'Gonzalo Valenzuela',
    imageLicense: 'CC BY-SA 2.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file page identifies Corydoras metae and records CC BY-SA 2.0. Visual identity review is still required.'},
  'hoplisoma-simile': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corydoras_similis.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_similis.jpg',
    imageCredit: 'Sergen Tuncer',
    imageLicense: 'CC BY 3.0',
    imageStatus: 'needs_review',
    imageNotes: 'Commons file identifies Corydoras similis and records CC BY 3.0. The current accepted name is Hoplisoma simile; visual identity review is still required.'},

  'pterophyllum-altum': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Altum_Angel.jpeg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Altum_Angel.jpeg',
    imageCredit: 'Chris Sherlock',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact Altum angelfish photograph. Commons file page confirms Pterophyllum altum, photographer Chris Sherlock and CC BY-SA 4.0. Original image visually checked; retain attribution and share-alike terms.',
    imageStatus: 'cleared'},
  'pterophyllum-leopoldi': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Labroidei_-_Pterophyllum_leopoldi_-_1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Labroidei_-_Pterophyllum_leopoldi_-_1.jpg',
    imageCredit: 'Emőke Dénes',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact Leopolds angelfish photograph. Commons file page identifies Pterophyllum leopoldi, credits Emőke Dénes and records CC BY-SA 4.0. Original image visually checked; retain attribution and share-alike terms.',
    imageStatus: 'cleared'},
  'pleco-l481': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/20/Ancistrus_sp._in_aquarium.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_sp._in_aquarium.jpg',
    imageCredit: 'Júlio Reis',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: this is an Ancistrus sp. genus-level aquarium photograph, not a confirmed L481 specimen. User-approved close-lookalike strategy; keep the visible lookalike label and replace when an exact L481 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l524': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Ancitrusas.JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancitrusas.JPG',
    imageCredit: 'Gasasasas',
    imageLicense: 'Public domain (author release)',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Commons identifies an unidentified Ancistrus genus representative, not a confirmed L524 specimen. Author released the photograph to the public domain. Keep the visible lookalike label and replace when an exact L524 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l088': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Bristlenose_Pleco_Male_%26_Female.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Bristlenose_Pleco_Male_%26_Female.jpg',
    imageCredit: 'Anthony C',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: a generic male/female bristlenose Ancistrus aquarium photograph, not a confirmed L088 specimen. Keep the visible lookalike label and replace when an exact L088 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l375': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/32/Pseudacanthicus_spec.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Pseudacanthicus_spec.jpg',
    imageCredit: 'JSutton93',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Pseudacanthicus sp. photographed at Berlin Aquarium, same genus as the L375 Anapu Cactus Pleco (Pseudacanthicus cf. spinosus), but not verified as L375. Keep the visible lookalike label and replace when an exact L375 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l403': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Panaqolus_sp._L204.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Panaqolus_sp._L204.jpg',
    imageCredit: 'Hantanplan',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Panaqolus sp. L204, not the Anapu Panaqolus L403. Same genus, different L-number. CC0 1.0; keep the visible lookalike label and replace when an exact L403 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l374': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/78/Panaqolus_maccus.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Panaqolus_maccus.jpg',
    imageCredit: 'Jarne Colman',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: exact Panaqolus maccus (clown pleco), same genus as the Anapu Tiger Panaque L374 but not verified as L374. CC0 1.0; keep the visible lookalike label and replace when an exact L374 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'pleco-lda91': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chaetostoma_microps,_lateral_view.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Chaetostoma_microps,_lateral_view.jpg',
    imageCredit: 'Geoffrey Hoese',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: exact Chaetostoma microps photograph, same genus as the Amapari Rubbernose Pleco LDA91 but not confirmed as that L-number. CC BY 4.0. Keep the visible lookalike label and replace when an exact LDA91 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l032': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Ancistrus_temminckii_%28Mitaraka_Mountains%2C_French_Guiana%29.png',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_temminckii_(Mitaraka_Mountains,_French_Guiana).png',
    imageCredit: 'Fréderic Melki',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: wild Ancistrus temminckii, not Ancistrus aguaboensis. Same genus, different species. CC0 1.0. Keep the visible lookalike label and replace when an exact Ancistrus aguaboensis photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l100': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Antennenwels_auf_einer_Kokusnussschale_Ancistrus_dolichopterus_P1010134.JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Antennenwels_auf_einer_Kokusnussschale_Ancistrus_dolichopterus_P1010134.JPG',
    imageCredit: 'JanRehschuh',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: male Ancistrus dolichopterus, not a confirmed L100 specimen. Same genus, different species/identity. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact L100 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l111': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Ancistrus_%28Tennessee_Aquarium%29.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_(Tennessee_Aquarium).jpg',
    imageCredit: 'Sesamehoneytart',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: generic Ancistrus photograph from Tennessee Aquarium, not a confirmed L111 specimen. Same genus, different/unknown species. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact L111 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'pleco-l089': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Ancistrus_sp._%22wabenmuster%22_or_%22honeycomb%22.png',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_sp._%22wabenmuster%22_or_%22honeycomb%22.png',
    imageCredit: 'EnjiBenji',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Very close lookalike: Commons identifies this as male Ancistrus sp. “wabenmuster” / honeycomb, matching the L089 Honeycomb Patterned Ancistrus trade form, but the L-number is not independently confirmed on the file page. CC0 1.0. Keep the visible lookalike label until exact L089 identity is confirmed.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l180': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7a/Ancistrus_L-181.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_L-181.jpg',
    imageCredit: 'Fcbaum',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Very close lookalike: exact L181 Ancistrus photograph, a related white-spot bristlenose close to L180, but not the L180 specimen. CC BY 4.0. Keep the visible lookalike label and replace when an exact L180 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'allenbatrachus-grunniens': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Allenbatrachus_grunniens_-_Grunniens_S%C3%BC%C3%9Fwasser_Kr%C3%B6tenfisch.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Allenbatrachus_grunniens_-_Grunniens_S%C3%BC%C3%9Fwasser_Kr%C3%B6tenfisch.jpg',
    imageCredit: '5snake5',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact Grunting toadfish (Allenbatrachus grunniens) aquarium photograph. Commons file page confirms species, creator 5snake5 and CC0 1.0. Original file URL returned an access error during this check, so keep as needs_review until the live app confirms the image renders.',
    imageStatus: 'needs_review'},
  'pseudomugil-cyanodorsalis': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Pseudomugil_signifer_in_habitat.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Pseudomugil_signifer_in_habitat.jpg',
    imageCredit: 'Lek Khauv',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Pacific blue-eye (Pseudomugil signifer), same genus but not P. cyanodorsalis. CC BY 4.0. The file page confirms the species, photographer and licence; keep the visible lookalike label and replace when an exact P. cyanodorsalis photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pseudomugil-inconspicuus': {
    imageUrl: 'https://data.nhm.ac.uk/media/76619ff5-aa0a-4260-9d55-231e8377a350',
    imageSourceUrl: 'https://www.gbif.org/occurrence/1057006451',
    imageCredit: 'The Trustees of the Natural History Museum, London',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-31',
    imageNotes: 'Provisional exact-species candidate from the Natural History Museum via GBIF. The accepted species key matches Pseudomugil inconspicuus and the media is recorded as CC BY 4.0. Human visual identity review is still required; replace if the media does not clearly show the fish.',
    imageStatus: 'needs_review'},

  'lacustricola-myaposae': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lacustricola_myaposae_(10.3897-zookeys.923.48420)_Figure_7.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Lacustricola_myaposae_(10.3897-zookeys.923.48420)_Figure_7.jpg',
    imageCredit: 'Bragança PHN, van Zeeventer RM, Bills R, Tweddle D and Chakona A (2020)',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact-species candidate from the 2020 ZooKeys paper on Lacustricola myaposae. The article and associated Commons media are CC BY 4.0. File preview could not be independently inspected in this check; keep needs_review until the live app confirms rendering and the figure identity.',
    imageStatus: 'needs_review'},
  'micropanchax-johnstoni': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Lacustricola_johnstoni_%2810.3897-zookeys.923.48420%29_Figure_4.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Lacustricola_johnstoni_(10.3897-zookeys.923.48420)_Figure_4.jpg',
    imageCredit: 'Bragança PHN, van Zeeventer RM, Bills R, Tweddle D and Chakona A (2020)',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact-species candidate: the paper figure identifies Lacustricola johnstoni, colouration in life. The AA record uses Micropanchax johnstoni; current taxonomic sources differ on the genus combination, so retain needs_review pending identity reconciliation. CC BY 4.0.',
    imageStatus: 'needs_review'},
  'platystacus-cotylephorus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Platystacus_cotylephorus_-_Peitschenwels.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Platystacus_cotylephorus_-_Peitschenwels.jpg',
    imageCredit: '5snake5',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact Banded banjo (Platystacus cotylephorus) photograph from Wikimedia Commons, creator 5snake5; reuse status is reported as CC0 1.0. The individual Commons file page did not load during this check, so keep needs_review until live rendering is confirmed.',
    imageStatus: 'needs_review'},
  'gastromyzon-punctulatus': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Gastromyzon_ctenocephalus_picture2.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Gastromyzon_ctenocephalus_picture2.jpg',
    imageCredit: 'HelinaKa',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Gastromyzon ctenocephalus, same genus and a similar hillstream-loach body form, but not G. punctulatus. CC BY-SA 4.0. Keep the visible lookalike label and replace when an exact G. punctulatus photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'monodactylus-kottelati': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Monodactylus_sebae.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Monodactylus_sebae.jpg',
    imageCredit: 'Ltshears',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: African moony (Monodactylus sebae), same genus and similar deep-bodied moony form, but not M. kottelati. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact Kottelat\'s moony photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'brachirus-panoides': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brachirus_orientalis.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Brachirus_orientalis.jpg',
    imageCredit: 'BEDO (Thailand)',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Brachirus orientalis, same genus and flatfish body form as Brachirus panoides, but not the exact species. CC BY-SA 4.0. Keep the visible lookalike label and replace when an exact B. panoides photo is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'parosphromenus-gunawani': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Parosphromenus_deissneri.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Parosphromenus_deissneri.jpg',
    imageCredit: 'YIE BABEL',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Parosphromenus deissneri, same genus but not P. gunawani. Live aquarium photograph; CC BY-SA 4.0. Keep the visible lookalike label and replace when an exact P. gunawani photo is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'parosphromenus-linkei': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parosphromenus_spec_Langgam_2.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Parosphromenus_spec_Langgam_2.jpg',
    imageCredit: 'Martin Fischer (Parostoteles)',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Parosphromenus spec. Langgam males in aggressive display, same genus but not P. linkei. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact P. linkei photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'parosphromenus-ornaticauda': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Parosphromenus_harveyi_1.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Parosphromenus_harveyi_1.jpg',
    imageCredit: 'Martin Fischer (Parostoteles)',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Parosphromenus harveyi in courtship display, same genus but not P. ornaticauda. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact P. ornaticauda photo is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'parosphromenus-filamentosus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parosphromenus_deissneri_spawning_cave.png',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Parosphromenus_deissneri_spawning_cave.png',
    imageCredit: 'Andrew Bogott',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Parosphromenus deissneri male with spawn, same genus but not P. filamentosus. Photo shows the fish in its spawning cave; CC BY-SA 4.0. Keep the visible lookalike label and replace when an exact P. filamentosus photo is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'galaxias-zebratus': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cape_zebra_(Galaxias_zebratus)_8.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Cape_zebra_(Galaxias_zebratus)_8.jpg',
    imageCredit: 'olvr_a',
    imageLicense: 'CC0 1.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Exact Cape zebra (Galaxias zebratus) photograph from Wikimedia Commons/iNaturalist, released under CC0 1.0. The file page preview was not independently accessible during this check; keep needs_review until live rendering is confirmed.',
    imageStatus: 'needs_review',
    profile: {
      ...blankDetailedProfile,
      southAfricaStatus: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Galaxias zebratus is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003. Section 103 requires a permit to catch or possess this listed fish; sections 108 and 109 control sale/buying and import/transport/export of live indigenous fish. NORTHERN CAPE — SPECIALLY PROTECTED FISH: Schedule 1 lists *Galaxias zebratus* as a specially protected fish. Section 32 requires a permit to keep, possess, import, export, transport, breed or trade this fish. Section 43(1) also requires a permit to possess live fish; this taxon is not a Schedule 6 exemption. No Western Cape Schedule 1 match was found in the checked schedule. Check the province where the aquarium is kept."
    }},
  'sandelia-capensis': {
    imageUrl: '',
    imageSourceUrl: '',
    imageCredit: '',
    imageLicense: '',
    imageStatus: 'no_match_found',
    profile: {
      ...blankDetailedProfile,
      southAfricaStatus: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Sandelia capensis is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003. Section 103 requires a permit to catch or possess this listed fish; sections 108 and 109 control sale/buying and import/transport/export of live indigenous fish. WESTERN CAPE — POSSESSION AND TRADE PERMIT REQUIRED: it is listed in Schedule 1 of the Western Cape Nature Conservation Ordinance 19 of 1974; sections 52(a), 57(a) and 58(b) require permits for possession/capture, sale/purchase and import/export/transport. NORTHERN CAPE — SPECIALLY PROTECTED FISH: Schedule 1 lists *Sandelia capensis* as a specially protected fish. Section 32 requires a permit to keep, possess, import, export, transport, breed or trade this fish. Section 43(1) also requires a permit to possess live fish; this taxon is not a Schedule 6 exemption. Check the province where the aquarium is kept."
    }},
  'pleco-l125': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus.jpg',
    imageCredit: 'Dake',
    imageLicense: 'CC BY-SA 2.5',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: unidentified Ancistrus genus aquarium photograph, not confirmed as Silver-spot Bristlenose L125. CC BY-SA 2.5. Keep the visible lookalike label and replace when an exact L125 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l148': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/20230702_125239_Original.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:20230702_125239_Original.jpg',
    imageCredit: 'Romawxckt',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: generic Ancistrus aquarium photograph, not confirmed as Manacapuru Bristlenose L148. CC BY 4.0. Keep the visible lookalike label and replace when an exact L148 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l149': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Ancistrus_sp._--_NOT_dolichopterus_%282%29.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_sp._--_NOT_dolichopterus_(2).jpg',
    imageCredit: 'Billyhill',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: male Ancistrus dolichopterus with hatchlings, not confirmed as Rusty-edged Bristlenose L149. Same genus, different identity. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact L149 photo is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l208': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Ancistrus_multispinis%2C_Tingu%C3%A1%2C_Nova_Igua%C3%A7u_-_RJ,_Brasil_imported_from_iNaturalist_photo_45705947.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_multispinis,_Tingu%C3%A1,_Nova_Igua%C3%A7u_-_RJ,_Brasil_imported_from_iNaturalist_photo_45705947.jpg',
    imageCredit: 'Diogo Luiz',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Ancistrus multispinis, a related Ancistrini member, not confirmed as L208. CC BY-SA 4.0; the iNaturalist observation and species identity are recorded on the Commons page. Keep the visible lookalike label and replace when an exact L208 image is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l210': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus_dolichopterus_(Wroclaw_zoo).JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_dolichopterus_(Wroclaw_zoo).JPG',
    imageCredit: 'Guérin Nicolas',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Ancistrus dolichopterus photographed at Wrocław Zoo, related Ancistrini representative, not confirmed as L210. CC BY-SA 3.0. Keep the visible lookalike label and replace when an exact L210 image is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l373': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spectracanthicus_punctatissimus.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Spectracanthicus_punctatissimus.jpg',
    imageCredit: 'Gabriel Lelis Togni',
    imageLicense: 'CC BY 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Close lookalike: Spectracanthicus punctatissimus, formerly classified as Oligancistrus punctatissimus, the type species of Oligancistrus. It is not confirmed as Anapu Oligancistrus L373, so retain the visible lookalike label. CC BY 3.0.',
    imageStatus: 'lookalike_pending_authorisation'},

  'parosphromenus-parvulus': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Parosphromenus_nagyi.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Parosphromenus_nagyi.jpg',
    imageCredit: 'Zakqary Roy',
    imageLicense: 'CC BY 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Close lookalike: Parosphromenus nagyi, same genus; the male breeding colouration is specifically described as nagyi-like in P. parvulus. Not the exact species. CC BY 4.0. Keep the visible lookalike label and replace when an exact P. parvulus photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l159': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus_cirrhosus_3.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_cirrhosus_3.jpg',
    imageCredit: 'Emőke Dénes',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Ancistrus cirrhosus, a spotted bristlenose in the same genus, not confirmed as Aripuanã Bristlenose L159. CC BY-SA 2.5. Keep the visible lookalike label and replace when an exact L159 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l213': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ancistrus_cirrhosus.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_cirrhosus.jpg',
    imageCredit: 'The Last 99',
    imageLicense: 'CC BY-SA 3.0 DE',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Ancistrus cirrhosus, a spotted bristlenose in the same genus, not confirmed as Pimental White-spotted Bristlenose L213. CC BY-SA 3.0 DE. Keep the visible lookalike label and replace when an exact L213 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'osteogaster-cw023': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Corydoras_aeneus_2.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_aeneus_2.jpg',
    imageCredit: 'Quatermass',
    imageLicense: 'Public domain (author release)',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: bronze Corydoras (Corydoras aeneus), same Corydoradinae body plan but not Orange Stripe Cory CW023. Public domain. Keep the visible lookalike label and replace when an exact CW023 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l156': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Ancistrus_sp._%28aka%29.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_sp._(aka).jpg',
    imageCredit: 'André Karwath (Aka)',
    imageLicense: 'CC BY-SA 2.5',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: female Ancistrus dolichopterus, same genus and a spotted bristlenose body form, not confirmed as Cametá Bristlenose L156. CC BY-SA 2.5. Keep the visible lookalike label and replace when an exact L156 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l292': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/54/Ancistrus_cirrhosus_Orbigny.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_cirrhosus_Orbigny.jpg',
    imageCredit: 'Paul Louis Oudart (1847)',
    imageLicense: 'Public domain',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Historical illustration lookalike: Ancistrus cirrhosus, a related bristlenose in the same genus, not confirmed as Aripuaña White-spot Bristlenose L292. Public-domain 1847 illustration, not a photograph. Keep the lookalike label and replace when an exact L292 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l293': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Ancistrus_sp._super_red_2.jpg',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_sp._super_red_2.jpg',
    imageCredit: 'Corydoras-adolfoi (Nicklas Iversen)',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: Ancistrus sp. “super red”, an ornamental colour morph in the same genus, not confirmed as L293. CC BY-SA 4.0. Colour differs substantially; retain the visible lookalike label and replace with a closer L293 image when available.',
    imageStatus: 'lookalike_pending_authorisation'},
  'pleco-l325': {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Ancistrus_pinne_a_vela.JPG',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Ancistrus_pinne_a_vela.JPG',
    imageCredit: 'Gianluca Alaimo',
    imageLicense: 'CC BY-SA 3.0',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'Lookalike only: longfin Ancistrus, same genus and bristlenose body form, not confirmed as Jari Spotted Bristlenose L325. CC BY-SA 3.0. Fin shape differs; retain the visible lookalike label and replace when an exact L325 photograph is available.',
    imageStatus: 'lookalike_pending_authorisation'},

  'amatolacypris-trevelyani': {
    imageUrl: '',
    imageSourceUrl: 'https://www.fishbase.org/photos/ThumbnailsSummary.php?ID=6099',
    imageCredit: 'J.A. Cambray',
    imageLicense: 'Permission required — photographer/institute retains copyright',
    imageReviewedAt: '2026-12-28',
    imageNotes: 'An exact Border barb photograph is listed on FishBase and credited to J.A. Cambray. FishBase explicitly states that copyright remains with the photographer/institute and reuse requires permission. Do not display or download the image until permission is granted. No sufficiently close reusable lookalike was approved.',
    imageStatus: 'permission_required',
    profile: { ...blankDetailedProfile, southAfricaStatus: "EASTERN CAPE — POSSESSION PERMIT REQUIRED: Amatolacypris trevelyani is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003 under the former name Barbus trevelyani. Section 103 requires a permit to catch or possess this listed fish; sections 108 and 109 control sale/buying and import/transport/export of live indigenous fish. WESTERN CAPE — POSSESSION AND TRADE PERMIT REQUIRED: it is listed in Schedule 1 of the Western Cape Nature Conservation Ordinance 19 of 1974 under Barbus trevelyani; sections 52(a), 57(a) and 58(b) require permits for possession/capture, sale/purchase and import/export/transport. NORTHERN CAPE — LIVE FISH POSSESSION PERMIT: section 43(1) of the Northern Cape Nature Conservation Act 9 of 2009 requires a permit to possess, import, export or transport live fish; this taxon is not a Schedule 6 exemption. Check the province where the aquarium is kept." }},
  'poeciliopsis-gracilis': {
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Poeciliopsis_gracilis.png',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Poeciliopsis_gracilis.png',
    imageCredit: 'Andrewbogott',
    imageLicense: 'CC BY-SA 4.0',
    imageReviewedAt: '2027-01-02',
    imageNotes: 'Exact-species Wikimedia Commons file; the caption identifies Poeciliopsis gracilis and the page records Andrewbogott as the author under CC BY-SA 4.0. Visual inspection shows two fish with the characteristic rounded flank spots. The photograph is slightly soft and low-contrast, so retain as a provisional exact match pending final quality review.',
    imageStatus: 'needs_review'
  }

};

export const CATALOGUE_DETAILED_PROFILES: Record<string, CatalogueDetailedProfile> =
  Object.fromEntries(Object.entries(CATALOGUE_DETAILED_PROFILES_SOURCE).map(([id, entry]) => [
    id,
    { ...entry, profile: { ...blankDetailedProfile, ...(entry.profile || {}) } },
  ]));
