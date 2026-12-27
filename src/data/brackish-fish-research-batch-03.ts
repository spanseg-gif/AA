import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified against official schedules. Check before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string, adult = 'No species-specific captive schedule was verified; one measured daily feeding is a practical starting point only, adjusted to body condition and water quality.', juvenile = 'No species-specific captive schedule was verified; offer appropriately small daily meals during active growth and adjust to condition.') => [
  'Adult feeding frequency: ' + adult,
  'Juvenile feeding frequency: ' + juvenile,
  'Fry feeding frequency: Species-specific first foods and schedule remain unverified; do not copy a related species protocol.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration is established. Offer modest portions, observe consumption and body condition, and adjust.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten foods promptly and siphon trapped organic waste before decomposition.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food; assess illness and competition too.',
  'Signs of overfeeding: Persistent leftovers, bloating where relevant, excess waste, fouled substrate or deteriorating water quality.'
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'research-incomplete', ...data });

export const BRACKISH_FISH_RESEARCH_BATCH_03: Record<string, Draft> = {
  'monodactylus-argenteus': profile('monodactylus-argenteus', {
    reviewedOn: '2026-12-27',
    identification: 'Silver moony — Monodactylus argenteus (Linnaeus, 1758). Also called silvery moony or fingerfish. Distinguish from African moony, Monodactylus sebae; juvenile and adult body markings differ.',
    adultSizeAndFootprint: 'FishBase records up to 27 cm standard length. It is a fast, deep-bodied, open-water shoaler; a large, long aquarium with substantial turning and swimming room is essential. A defensible species-specific minimum footprint was not confirmed in the reviewed sources, so no smaller tank figure is invented.',
    originAndHabitat: 'Indo-West Pacific, including the Red Sea and east coast of Africa south to the Breede River, across the Indian and Pacific oceans. Uses bays, mangrove estuaries, tidal creeks and lower freshwater-stream reaches. South African research records juveniles in KwaZulu-Natal estuaries and freshwater margins.',
    waterAndStability: 'Strongly euryhaline, with reported tolerance from freshwater to hypersaline conditions; the South African Institute for Aquatic Biodiversity monograph reports tolerance to at least 48 ppt. However, freshwater incursions are chiefly a juvenile phenomenon; adults leave freshwater and breeding takes place at sea. Do not translate tolerance into a recommendation to keep adults permanently in freshwater. No universal captive salinity-transition schedule is established.',
    flowOxygenSubstrate: 'Pelagic/neritic shoaler needing open swimming length, strong filtration and reliable gas exchange. Provide cover near the margins without obstructing the main swimming lane. Exact substrate and flow targets remain unverified.',
    socialBehaviour: 'Usually occurs in large schools; small juveniles may be solitary or in small aggregations. Keep social needs and adult swimming capacity in view; no verified aquarium minimum group number was found.',
    dietAndHealth: 'Wild diet includes plankton, detritus, zooplankton and epibenthic/epiphytic organisms such as amphipods and filamentous algae associated with submerged vegetation. Captive diet should be varied and appropriately sized; exact nutritional ratios and medication sensitivities remain unresolved.',
    lifespanGrowthSourcing: 'Maximum size is recorded, but captive lifespan, growth curve and captive-bred proportion in trade were not verified. South African estuary occurrence does not establish legal collection permission.',
    breeding: 'Sexual maturity is reported at approximately 13 cm standard length in the regional monograph; breeding occurs at sea. Aquarium spawning protocol, egg incubation and larval first foods remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a very large, appropriately saline system with a shoal and similarly sized, robust tankmates. Adult marine requirements, fast swimming and the risk to small tankmates rule it out for ordinary freshwater or small community aquariums.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify adult captive salinity and any gradual transition protocol from juvenile estuarine conditions.','Establish defensible aquarium footprint and group size from specialist husbandry evidence.','Verify captive lifespan, growth, full nutrition and disease/medication sensitivities.','Research marine spawning and larval rearing details.','Check current South African legal and invasive-species status.'],
    sources: [
      { label: 'FishBase — Monodactylus argenteus', url: 'https://fishbase.org/summary/5807' },
      { label: 'SAIAB — Smithiana Monograph, Monodactylidae', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=227' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult maximum reaches 27 cm SL; provide a large open-water footprint for an active shoal. A precise minimum tank dimension remains unverified.'] },
      { section: '4. Water parameters', notes: ['Euryhaline tolerance is not a care target. Juveniles may enter freshwater; adults are associated with estuarine/coastal and marine conditions, and breeding is at sea. SAIAB reports tolerance to at least 48 ppt.'] },
      { section: '6. Feeding and nutrition', notes: feeding('A varied omnivorous/planktivorous diet with suitable quality prepared foods, small crustaceans, zooplankton-type frozen foods and appropriate algae/vegetable matter.', 'Feed in the water column and allow all shoal members to intercept food; observe individuals rather than relying on surface leftovers.', 'Fast swimming and group feeding can create competition; spread food across the shoal and monitor smaller or subordinate fish.') },
      { section: '9. Breeding and reproduction', notes: ['Regional evidence places maturity around 13 cm SL and breeding at sea. Captive breeding and larval-rearing instructions are not established here.'] }
    ]
  }),
  'selenotoca-multifasciata': profile('selenotoca-multifasciata', {
    reviewedOn: '2026-12-27',
    identification: 'Spotbanded scat — Selenotoca multifasciata (Richardson, 1846). Also called striped scat or many-banded scat. Distinguish from Scatophagus argus: Selenotoca has narrow vertical bars on the upper flank and spots below; S. argus has a different spotted pattern.',
    adultSizeAndFootprint: 'FishBase records up to 40 cm standard length; the Australian Museum reports a maximum around 41 cm length. This is a large, deep-bodied schooling fish requiring a very large aquarium with substantial swimming length and adult bioload capacity. A validated minimum tank footprint was not found.',
    originAndHabitat: 'Indo-West Pacific from Sulawesi through western/eastern Australia to New Caledonia. Adults commonly school over sandy areas of estuaries and river mouths; juveniles commonly enter freshwater streams. Also recorded in mangrove creeks and lower freshwater reaches.',
    waterAndStability: 'Naturally recorded in freshwater, brackish and marine environments and described as amphidromous. The evidence supports life-stage and habitat use across salinities, not a single universal aquarium salinity or a fixed adult transition schedule. Maintain stable conditions and establish the source population/life stage before selecting salinity.',
    flowOxygenSubstrate: 'Provide open swimming space with strong biological filtration and good oxygenation. Sandy estuarine habitat is documented; detailed captive flow and substrate requirements remain unresolved.',
    socialBehaviour: 'Adults are reported schooling in estuarine sandy areas. Keep social needs in mind and do not house a large adult with small tankmates. Species-specific captive group minimum and aggression data remain incomplete.',
    dietAndHealth: 'Feeds on small benthic invertebrates and detritus. The Australian Museum reports a venom gland at the base of each fin spine; handling can cause painful wounds. Avoid hand-netting or bare-hand handling where possible and use suitable tools with care.',
    lifespanGrowthSourcing: 'Maximum size is approximately 40–41 cm depending on measurement/source. Captive lifespan, growth rate and trade sourcing remain unverified. IUCN assessment reported as Least Concern in 2020 by FishBase.',
    breeding: 'Amphidromous ecology is reported, but captive courtship, spawning, egg type, incubation and larval salinity schedule were not verified. Do not infer a breeding protocol from the genus or family.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a very large system with similarly sized, compatible fish and carefully matched salinity. Adult size, schooling behaviour, bioload and venomous fin spines make it unsuitable for small community aquariums or routine hand handling.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify adult group size and minimum footprint.','Confirm salinity needs by life stage and population; do not invent a universal target.','Research captive lifespan, growth, detailed nutrition and medication sensitivities.','Verify reproductive biology and larval requirements.','Check current South African legal/import and invasive-species status.'],
    sources: [
      { label: 'Australian Museum — Striped Scat', url: 'https://australian.museum/learn/animals/fishes/striped-scat-selenotoca-multifasciata/' },
      { label: 'FishBase — Selenotoca multifasciata', url: 'https://www.fishbase.se/summary/Selenotoca-multifasciata.html' },
      { label: 'Fishes of Australia — Selenotoca multifasciata', url: 'https://fishesofaustralia.net.au/Home/species/2213' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult size reaches approximately 40–41 cm. A large open swimming area and robust filtration are essential; no minimum footprint is asserted without evidence.'] },
      { section: '4. Water parameters', notes: ['Natural records include fresh, brackish and marine waters. Juveniles commonly enter freshwater streams while adults are often found schooling in estuaries and river mouths. No universal captive salinity target is established.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Small benthic invertebrates and detritus; in captivity provide a varied omnivore diet using suitable sinking prepared foods and appropriately sized frozen/live invertebrates.', 'Allow access to both bottom-associated and suspended foods; observe feeding rather than assuming detritus or tank leftovers are sufficient.', 'Distribute food across the tank and check that slower fish are not excluded by faster shoal members.') },
      { section: '11. Special considerations', notes: ['Fin spines have associated venom glands; puncture injuries can be painful. Use care during capture, transport and maintenance.'] }
    ]
  }),
  'sturisoma-panamense': profile('sturisoma-panamense', {
    reviewedOn: '2026-12-27',
    identification: 'Royal Twig Catfish — accepted current combination Sturisomatichthys panamensis (Eigenmann & Eigenmann, 1889). Retain Sturisoma panamense and Loricaria panamensis as synonyms/search aliases; do not create separate listings.',
    adultSizeAndFootprint: 'FishBase records up to 26 cm standard length; specialist catfish references report approximately 26 cm. A long aquarium with substantial bottom area is needed; a 150 cm tank length is a specialist recommendation, not a universally validated minimum.',
    originAndHabitat: 'Native to river basins of Panama and Colombia, with older range reports including Ecuador. Lives in freshwater rivers and streams, including clear, flowing habitats with sand, gravel, leaf litter, rocks, submerged roots and wood.',
    waterAndStability: 'Species accounts report approximately 20–22°C and pH 6.5–7.2, with hardness up to about 25 dH. FishBase has a broad freshwater/brackish environment label, but the Catalog of Fishes identifies the habitat as freshwater and country records list freshwater salinity. The available habitat evidence supports Fresh Water classification; the isolated broad brackish tag is not enough to claim a natural brackish population or recommend brackish husbandry.',
    flowOxygenSubstrate: 'Provide clean, well-oxygenated water with steady current, smooth sand/gravel and broad grazing surfaces, wood and secure resting places. Avoid sharp substrate and stagnant, waste-loaded areas. Adult body length and current needs require a long, unobstructed tank.',
    socialBehaviour: 'A relatively peaceful loricariid; can be maintained singly or in small groups if footprint, food and shelter are sufficient. Exact species-specific group minimum and territorial thresholds are not established.',
    dietAndHealth: 'Primarily consumes algae, detritus and plant material, with some small invertebrate matter. It is not a substitute for deliberate feeding. Offer vegetable-rich sinking foods and monitor body condition; ensure food reaches the fish without competition from faster tankmates.',
    lifespanGrowthSourcing: 'Maximum size is documented, but captive lifespan, growth rate and South African trade identity/sourcing remain unverified. Trade fish labelled “panamense” may be confused with similar Sturisomatichthys species; confirm diagnostic features.',
    breeding: 'A loricariid substrate spawner; older field records indicate seasonal reproductive activity, but aquarium-specific courtship, egg counts, incubation and fry schedule need species-specific confirmation. Do not present general whiptail behaviour as fully verified for this species.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful freshwater tankmates that tolerate cooler, well-oxygenated flowing water. Avoid boisterous fish and feeding competitors; do not place it in a brackish aquarium based solely on a broad database environment tag.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm species-specific aquarium temperature range and acceptable seasonal variation.','Verify group size, minimum footprint and flow target.','Confirm captive lifespan and breeding/egg-incubation details.','Resolve trade misidentification risk with diagnostic characters.','Check current South African legal/import and invasive-species status.'],
    sources: [
      { label: 'Catalog of Fishes — Sturisomatichthys panamensis', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=50198' },
      { label: 'FishBase — Sturisomatichthys panamensis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=218&genusname=Sturisomatichthys&speciesname=panamensis' },
      { label: 'ScotCat — Sturisomatichthys panamensis', url: 'https://www.scotcat.com/loricariidae/sturisomatichthys_panamensis.htm' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Adult size up to approximately 26 cm SL. Provide a long tank with generous floor area, open current lanes and grazing surfaces; 150 cm length is a specialist recommendation, not a universal minimum.'] },
      { section: '4. Water parameters', notes: ['Published figures include 20–22°C, pH 6.5–7.2 and hardness up to about 25 dH. FishBase has a broad brackish tag, but the accepted taxonomy source and country records support freshwater habitat; do not assign brackish care from that tag alone.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Vegetable-rich sinking foods, algae-based wafers, softened vegetables and modest suitable invertebrate foods as a varied supplement.', 'Allow grazing on smooth surfaces and wood while also providing deliberate sinking meals; do not assume biofilm alone is sufficient.', 'Feed after lights dim if necessary and use multiple feeding areas so faster bottom feeders do not monopolise food.') },
      { section: '9. Breeding and reproduction', notes: ['Keep the profile cautious: loricariid substrate-spawning is known at family level, but species-specific aquarium incubation and fry protocols remain unverified.'] }
    ]
  }),
  'toxotes-jaculatrix': profile('toxotes-jaculatrix', {
    reviewedOn: '2026-12-27',
    identification: 'Banded Archerfish — Toxotes jaculatrix (Pallas, 1767). The supplier/trade spelling “Toxotes jaculator” is incorrect and should remain only as a search alias/misspelling, not a second taxon. Distinguish from T. chatareus and T. microlepis.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 30 cm standard length and a 120 × 60 cm aquarium base for an adult. This is a large, surface-oriented fish; provide height/clearance for shooting behaviour and a secure lid.',
    originAndHabitat: 'Indo-West Pacific. Primarily associated with brackish mangrove swamps and estuaries; it also enters freshwater habitats but is only rarely encountered there in the Australian Museum account. Dense overhanging vegetation provides feeding sites.',
    waterAndStability: 'Tropical, with specialist aquarium guidance around 25–30°C, pH 7.0–8.0 and GH 20–30 dGH. Freshwater occurrence does not establish freshwater as the preferred long-term aquarium regime. Brackish is the safer default husbandry context; the species is believed to migrate to full seawater to breed, but this remains a reported natural-history interpretation, not a captive breeding recipe.',
    flowOxygenSubstrate: 'Provide slow to moderate circulation, unobstructed surface access, overhanging roots/branches, open shooting lanes and a tight-fitting lid. Ensure strong filtration and oxygenation without a disruptive surface jet.',
    socialBehaviour: 'Specialist guidance recommends groups of four or five to reduce conspecific aggression; smaller fish may be eaten. Do not mix with smaller archerfish species on the assumption they are interchangeable.',
    dietAndHealth: 'Surface-feeding insect predator known for shooting jets of water at prey above the surface. Offer suitable insects and other accepted meaty foods at the surface; exact nutritional supplementation and lifespan remain unresolved.',
    lifespanGrowthSourcing: 'Maximum size and specialist adult footprint are available, but captive lifespan, growth curve and wild-caught/captive-bred proportions were not verified.',
    breeding: 'No confirmed routine aquarium breeding reports in the specialist source reviewed. It is believed to migrate to full seawater to breed in nature; courtship, egg/larval details and first foods remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large brackish specialist aquarium with similarly sized tankmates, adequate group space and no small prey-sized fish. Adult size and surface predation risk exclude ordinary community setups.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify salinity range and transition needs from juvenile to adult.','Confirm adult group size and tank height/footprint beyond the cited base.','Research full captive diet, lifespan and disease/medication sensitivities.','Verify natural marine spawning evidence and larval development.','Check current South African legal/import status.'],
    sources: [
      { label: 'Seriously Fish — Toxotes jaculatrix', url: 'https://www.seriouslyfish.com/species/toxotes-jaculatrix' },
      { label: 'Australian Museum — Banded Archerfish', url: 'https://australian.museum/learn/animals/fishes/banded-archerfish-toxotes-jaculatrix/' },
      { label: 'Aquarium of the Pacific — Banded Archerfish', url: 'https://www.aquariumofpacific.org/onlinelearningcenter/species/banded_archerfish' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Specialist adult recommendation: 120 × 60 cm base; provide additional height and secure cover for surface shooting behaviour.'] },
      { section: '4. Water parameters', notes: ['Specialist aquarium figures: 25–30°C, pH 7.0–8.0, GH 20–30 dGH. Brackish mangrove/estuary habitat is primary; rare freshwater records do not make freshwater the preferred long-term setup.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Insects and other suitable surface-oriented meaty foods; offer a varied captive diet and do not rely on flake alone.', 'Use floating or surface-presented food and safe target-feeding to develop natural shooting/feeding behaviour.', 'Ensure every fish reaches food; group feeding can create competition and smaller fish may be outcompeted or preyed upon.') },
      { section: '7. Behaviour and temperament', notes: ['Specialist guidance recommends groups of four or five to mitigate conspecific aggression; smaller fish can be eaten.'] }
    ]
  }),
  'toxotes-microlepis': profile('toxotes-microlepis', {
    reviewedOn: '2026-12-27',
    identification: 'Smallscale Archerfish — Toxotes microlepis Günther, 1860. Keep distinct from Banded Archerfish (T. jaculatrix) and Spotted Archerfish (T. chatareus); do not assume trade names reliably distinguish juveniles.',
    adultSizeAndFootprint: 'FishBase records up to 15 cm standard length. Trade sources give smaller aquarium sizes but do not establish a reliable adult footprint; use a spacious, long aquarium with surface-feeding access and a secure lid rather than relying on retail tank claims.',
    originAndHabitat: 'Southeast Asian river systems including the Mekong and Chao Phraya basins. FishBase records freshwater and brackish environments; available regional accounts describe populations occurring well upstream and more strongly associated with freshwater than several congeners.',
    waterAndStability: 'Freshwater is the primary default for this species; FishBase also records brackish occurrence. Brackish tolerance/occurrence should not be turned into a mandatory salinity requirement. Exact species-specific pH, hardness and salinity limits require further verification.',
    flowOxygenSubstrate: 'Surface-oriented fish associated with riverbanks and overhanging vegetation. Provide open surface lanes, stable water quality, strong gas exchange and a secure lid. Exact flow and substrate preferences need more species-specific study.',
    socialBehaviour: 'Surface-feeding archerfish. Group size and conspecific hierarchy are not adequately established; do not transfer the group recommendation for T. jaculatrix automatically.',
    dietAndHealth: 'Wild diet includes insects, zooplankton, crustaceans and aquatic insect larvae. Captive feeding should include suitable surface foods and varied invertebrate items; lifespan and medication sensitivities remain unknown.',
    lifespanGrowthSourcing: 'Maximum standard length is documented, but lifespan, growth curve and trade sourcing are not verified.',
    breeding: 'Breeding and larval requirements are not sufficiently documented in the sources reviewed. Do not assume the marine spawning behaviour proposed for T. jaculatrix applies to this river-associated species.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only in a spacious freshwater specialist aquarium with similarly sized fish. Small tankmates may be prey; surface feeding and jumping require a secure lid.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify adult aquarium footprint and group size.','Confirm full temperature, pH, GH/KH/TDS ranges and salinity tolerance.','Verify captive diet breadth, lifespan and health sensitivities.','Research spawning, egg and larval requirements.','Check current South African legal/import status.'],
    sources: [
      { label: 'FishBase — Toxotes microlepis', url: 'https://www.fishbase.se/summary/Toxotes_microlepis.html' },
      { label: 'Aqua Imports — Small-scaled Archerfish', url: 'https://www.aqua-imports.com/product/freshwater-small-scaled-archerfish/' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum documented size is 15 cm SL. Provide a roomy surface-oriented aquarium and secure lid; retail volume claims are not treated as a verified minimum.'] },
      { section: '4. Water parameters', notes: ['FishBase lists freshwater and brackish environments. Freshwater is the primary default; no evidence establishes a routine salinity requirement.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Insects, aquatic insect larvae, zooplankton and small crustaceans; use varied suitable captive foods at the surface.', 'Present floating/surface food and allow natural surface hunting; avoid feeding only from the bottom.', 'Watch each individual during feeding and prevent larger fish from monopolising the surface.') },
      { section: '9. Breeding and reproduction', notes: ['No species-specific captive breeding protocol is verified. Do not copy T. jaculatrix marine-spawning assumptions.'] }
    ]
  }),
  'toxotes-chatareus': profile('toxotes-chatareus', {
    reviewedOn: '2026-12-27',
    identification: 'Spotted Archerfish — Toxotes chatareus (Hamilton, 1822), also called Seven-spot or Largescale Archerfish. Distinguish from T. jaculatrix by reliable diagnostic markings/meristics; common names vary between sources.',
    adultSizeAndFootprint: 'FishBase and specialist sources report up to 40 cm standard length; the Australian Museum gives about 40 cm total length, so the measurement discrepancy must remain visible. Seriously Fish recommends a 120 × 60 cm base for an adult; provide more space where group size requires it.',
    originAndHabitat: 'South and Southeast Asia through Indonesia, New Guinea and northern Australia. Primarily uses brackish mangrove swamps and estuaries but also occurs in freshwater rivers, streams, lakes and billabongs. Often feeds near shaded banks with overhanging vegetation.',
    waterAndStability: 'Tropical conditions around 25–30°C, pH 7.0–8.0 and GH 20–30 dGH are listed by specialist aquarium guidance. Natural populations occur in both freshwater and brackish habitats; wild breeding is reported in both fresh and brackish water. This species should not be assigned an obligatory marine adult phase based on T. jaculatrix.',
    flowOxygenSubstrate: 'Provide a large aquarium with open surface lanes, overhanging structure, slow to moderate flow and a tight lid. Strong filtration and oxygenation are important for a large active fish.',
    socialBehaviour: 'Surface-feeding predator. Specialist aquarium guidance suggests groups of four or five may reduce aggression, but also notes conspecific aggression and the risk to smaller fish. Keep similarly sized individuals and monitor interactions.',
    dietAndHealth: 'Feeds primarily on swimming and floating insects; wild diet also includes crustaceans and small fish. Surface feeding and water-shooting behaviour should be accommodated. Recently collected fish may be vulnerable to stress-related health problems after abrupt salinity changes; quarantine and gradual acclimation are important.',
    lifespanGrowthSourcing: 'Maximum length is large, up to 40 cm depending on measurement. Captive lifespan, growth curve and medication sensitivities remain unresolved.',
    breeding: 'FishBase reports breeding in fresh and brackish water during the wet season; females release buoyant eggs, with reported fecundity around 20,000–150,000. Incubation, larval development and captive breeding protocol remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large specialist aquarium with similarly sized fish and a matching freshwater or brackish regime. Small fish and crustaceans may be prey; adult size and conspecific aggression must be planned for.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve standard-length versus total-length maximum-size reporting.','Verify group size, adult footprint and captive salinity practice.','Research captive lifespan, full diet and health/medication sensitivities.','Verify egg incubation and larval first foods.','Check current South African legal/import status.'],
    sources: [
      { label: 'Seriously Fish — Toxotes chatareus', url: 'https://www.seriouslyfish.com/species/toxotes-chatareus/' },
      { label: 'Australian Museum — Seven-spot Archerfish', url: 'https://australian.museum/learn/animals/fishes/sevenspot-archerfish-toxotes-chatareus/' },
      { label: 'FishBase — Toxotes chatareus', url: 'https://www.fishbase.se/summary/SpeciesSummary.php?AT=Sum&ID=8079' },
      { label: 'ANGFA — Toxotes chatareus', url: 'https://www.rainbowfish.angfa.org.au/archerfishes/toxotes_chatareus.html' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Specialist adult base recommendation is 120 × 60 cm; maximum size may reach 40 cm SL. Allow additional room for group housing and surface hunting.'] },
      { section: '4. Water parameters', notes: ['Specialist aquarium figures: 25–30°C, pH 7.0–8.0, GH 20–30 dGH. Natural freshwater and brackish occurrence and breeding are documented; no obligatory marine adult stage is established.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Swimming/floating insects, suitable insect larvae and other appropriate invertebrates; wild diet can also include crustaceans and small fish.', 'Feed at the surface and provide open shooting lanes; use secure target-feeding and varied foods.', 'Check that every individual feeds; smaller fish may be outcompeted or eaten by larger specimens.') },
      { section: '9. Breeding and reproduction', notes: ['FishBase reports wet-season breeding in fresh and brackish water and buoyant eggs, with reported fecundity around 20,000–150,000; incubation and larval rearing remain unresolved.'] }
    ]
  })
};
