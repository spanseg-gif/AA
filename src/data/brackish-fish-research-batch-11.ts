import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, collection, transport and invasive-species requirements have not been verified. Native occurrence is not collection permission. Do not collect protected or restricted fish; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; base feeding on observed intake, body condition and water quality.',
  'Juvenile feeding frequency: No verified captive schedule; offer appropriately sized small meals during growth and monitor condition.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific captive ration established; begin modestly and adjust to observed consumption.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly, especially from mud, sand, vegetation and burrows.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'research-incomplete', ...data });
const applied = (identity: string, size: string, habitat: string, water: string, setup: string, diet: string, behaviour: string, compatibility: string, breeding: string, feed: string[]) => [
  { section: '1. Fish identification', notes: [identity, habitat] },
  { section: '2. Physical characteristics', notes: [size, 'No sex-specific adult size difference is shown without reliable evidence.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'No unsupported minimum volume or footprint is invented.'] },
  { section: '4. Water parameters', notes: [water, 'Field salinity observations are not captive targets or acclimation schedules.'] },
  { section: '5. Substrate and aquarium layout', notes: [setup] },
  { section: '6. Feeding and nutrition', notes: [diet, ...feed] },
  { section: '7. Behaviour and temperament', notes: [behaviour] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breeding] },
  { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not established. Quarantine responsibly sourced arrivals and maintain stable, clean, well-oxygenated water.'] },
  { section: '11. Special considerations', notes: [legalPending, 'No exact-identity image with a verified AA reuse licence has been cleared.'] },
  { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', compatibility] }
];

export const BRACKISH_FISH_RESEARCH_BATCH_11: Record<string, Draft> = {
  'clinus-spatulatus': profile('clinus-spatulatus', {
    reviewedOn: '2026-12-28',
    identification: 'Bot River Klipfish — Clinus spatulatus Bennett, 1983; family Clinidae. Southern African endemic restricted to the Bot and Kleinmond/Klein River estuary systems.',
    adultSizeAndFootprint: 'Maximum recorded size approximately 17.5 cm TL. A captive adult size range, growth curve and aquarium footprint have not been established.',
    originAndHabitat: 'Known from the Bot River and Kleinmond/Klein River estuarine systems in the southwestern Cape. Common among riverine and estuarine weeds. Its highly restricted range and habitat pressures make wild collection inappropriate.',
    waterAndStability: 'Brackish, demersal estuarine species. A reliable captive temperature, salinity, pH, GH, KH and TDS schedule has not been verified; do not derive a target from a broad field tolerance.',
    flowOxygenSubstrate: 'Associated with aquatic weeds in estuarine reaches. Captive substrate, current, shelter and oxygen requirements are not established.',
    socialBehaviour: 'Species-specific sociality, territoriality and group size in captivity are unknown.',
    dietAndHealth: 'Species-specific diet and captive feeding evidence are insufficient. Do not assume a generalist prepared-food diet.',
    lifespanGrowthSourcing: 'Maximum recorded length about 17.5 cm TL. Captive lifespan, growth and legitimate captive-bred availability are unverified.',
    breeding: 'Gravid females have been recorded between March and September. Full spawning behaviour, fecundity, egg development and parental care are not established.',
    communitySuitability: { verdict: 'No', reason: 'Endangered, highly range-restricted estuary fish with poor captive-care evidence. Do not recommend collection or routine aquarium stocking.' },
    southAfricaLegal: 'Endangered and range-restricted. Current national/provincial collection, possession, transport and trade rules require official confirmation. Do not collect; no permit or captive-bred availability is assumed.',
    unresolved: ['Confirm current conservation assessment and legal protection with SANBI and provincial authorities.', 'Establish species-specific captive water targets and habitat needs.', 'Research natural diet and captive feeding acceptance.', 'Document reproduction and larval development.', 'Confirm whether any legitimate captive-bred population exists.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Clinus spatulatus', url: 'https://www.fishbase.net.br/FieldGuide/FieldGuideSummary.php?GenusName=Clinus&SpeciesName=spatulatus&print=&sps=' },
      { label: 'South African Red Data Book of Fishes — Bot River klipfish', url: 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/South%20African%20red%20data%20book_fishes.pdf#page=164' },
      { label: 'SANBI National Biodiversity Assessment 2018 synthesis', url: 'https://www.sanbi.org/wp-content/uploads/2024/06/2019_NBA-Synthesis-report.pdf#page=136' }
    ],
    appliedResearchNotes: applied('Clinus spatulatus', 'Maximum recorded size about 17.5 cm TL.', 'Restricted to Bot River and Kleinmond/Klein River estuarine systems; associated with estuarine weeds.', 'Brackish estuarine occurrence; captive numeric targets are unknown.', 'Aquatic weed habitat; captive substrate, flow and shelter details remain unresolved.', 'Species-specific diet is insufficiently documented.', 'Captive social behaviour unknown.', 'No; endangered and range-restricted, not a stocking recommendation.', 'Gravid females reported March–September; complete reproductive biology remains unknown.', feeding('Species-specific prey not established.', 'Do not assume pellet acceptance; diet research is incomplete.', 'No community stocking recommendation; conservation concerns take priority.'))
  }),
  'caffrogobius-natalensis': profile('caffrogobius-natalensis', {
    reviewedOn: '2026-12-28',
    identification: 'Baldy — Caffrogobius natalensis (Günther, 1874), family Gobiidae; also called Baldy Goby or Kaalkop.',
    adultSizeAndFootprint: 'Maximum recorded size about 10.2 cm TL. Captive growth and minimum aquarium footprint are unverified.',
    originAndHabitat: 'Southern African species recorded from KwaZulu-Natal to Knysna. Occurs in estuaries, coastal lagoons, tide pools and sheltered inshore bottoms; usually demersal.',
    waterAndStability: 'Recorded as marine and brackish. No verified captive temperature, salinity schedule, pH, GH, KH or TDS target found. Avoid sudden changes.',
    flowOxygenSubstrate: 'Bottom-dwelling fish from estuarine and sheltered inshore habitats. Natural substrates and channel habitats vary; exact aquarium substrate and flow needs remain unverified.',
    socialBehaviour: 'Captive territoriality, group size and conspecific tolerance are not established.',
    dietAndHealth: 'Species-specific diet details are sparse. Likely benthic feeding cannot be converted into a precise captive diet without evidence.',
    lifespanGrowthSourcing: 'Maximum recorded size about 10.2 cm TL. Captive lifespan, growth rate and reliable captive-bred supply are unknown.',
    breeding: 'Species-specific spawning season, egg substrate, fecundity, larval duration and parental care remain unresolved.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuary occurrence is established, but captive feeding, social behaviour and long-term water requirements are not sufficiently documented.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify current taxonomy and regional distribution.', 'Establish captive temperature and long-term salinity needs.', 'Research natural prey and captive diet acceptance.', 'Determine territoriality and suitable tankmate size.', 'Research breeding and larval development.', 'Verify South African legal and sourcing requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'FishBase Field Guide — Caffrogobius natalensis', url: 'https://fishbase.my/FieldGuide/FieldGuideSummary.php?GenusName=Caffrogobius&SpeciesName=natalensis&print=&sps=' },
      { label: 'Coastal Fishes of the Western Indian Ocean, Volume 5 — Caffrogobius natalensis', url: 'https://saiab.ac.za/wp-content/uploads/2022/11/1._wiof_volume_5_text.pdf#page=59' },
      { label: 'DiveFree — Baldy', url: 'https://divefree.co.za/dive/guide/baldy' }
    ],
    appliedResearchNotes: applied('Caffrogobius natalensis', 'Maximum recorded size about 10.2 cm TL.', 'Southern African estuaries, coastal lagoons, tide pools and sheltered inshore bottoms.', 'Marine and brackish occurrence; captive targets unresolved.', 'Demersal; exact substrate, current and shelter requirements need further study.', 'Species-specific diet remains poorly documented.', 'Captive group size and territoriality unknown.', 'Not assessed; captive evidence is insufficient.', 'Spawning and parental care details not verified.', feeding('Benthic prey likely; species-specific diet and captive acceptance need confirmation.', 'Observe bottom feeding; do not infer diet from related gobies.', 'No community recommendation until prey needs and temperament are known.'))
  }),
  'caffrogobius-nudiceps': profile('caffrogobius-nudiceps', {
    reviewedOn: '2026-12-28',
    identification: 'Barehead Goby — Caffrogobius nudiceps (Valenciennes, 1837), family Gobiidae; also called Bles-dikkop.',
    adultSizeAndFootprint: 'A regional field guide reports up to about 14 cm TL; maturity is reported at approximately 45 mm SL. Measurement bases differ and should not be conflated.',
    originAndHabitat: 'Southern African endemic from East London to Walvis Bay. Occurs in lower estuary reaches, often among submerged Zostera capensis beds, and also in littoral marine habitats and sheltered sandy shallows.',
    waterAndStability: 'Recorded estuary salinity range approximately 1–42‰. This is a field range, not a captive target. Captive temperature, pH, GH, KH and TDS are not verified.',
    flowOxygenSubstrate: 'Demersal fish associated with submerged vegetation, sand and lower estuary habitats. Provide stable bottom habitat only as a research hypothesis; aquarium requirements are not established.',
    socialBehaviour: 'Captive group size, territoriality and aggression triggers remain unknown.',
    dietAndHealth: 'Detailed species-specific captive diet is not verified. Related-species assumptions are not used as confirmed feeding guidance.',
    lifespanGrowthSourcing: 'Field guide reports up to about 14 cm TL. Captive lifespan, growth and captive-bred availability are unverified.',
    breeding: 'Breeding biology is poorly known. Estuarine spawning followed by a marine larval phase is considered likely based on close relatives, but is not confirmed as a species-specific protocol.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuary and marine habitat use is documented, but captive diet, adult footprint and behaviour are not sufficiently known.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm adult maximum size from primary regional sources.', 'Establish captive water targets and substrate requirements.', 'Research diet and prey size.', 'Confirm breeding pattern and larval migration.', 'Determine conspecific aggression and tankmate risks.', 'Verify local legal sourcing.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Biology and ecology of fishes in Southern African estuaries — Caffrogobius nudiceps', url: 'https://file.iflora.cn/fastdfs/group3/M00/00/FC/wKhnrV3Hu4CAam97AYd3slpvUP0528.pdf#page=136' },
      { label: 'DiveFree — Barehead Goby', url: 'https://divefree.co.za/dive/guide/barehead-goby' },
      { label: 'Coastal Fishes of the Western Indian Ocean, Volume 5', url: 'https://saiab.ac.za/wp-content/uploads/2022/11/1._wiof_volume_5_text.pdf' }
    ],
    appliedResearchNotes: applied('Caffrogobius nudiceps', 'Regional field guide reports about 14 cm TL; maturity around 45 mm SL.', 'Southern African estuaries, Zostera beds, littoral marine zones and sheltered sandy shallows.', 'Recorded estuary salinity about 1–42‰; no captive target established.', 'Demersal; associated with vegetation and sand; captive layout unresolved.', 'Captive diet and prey size not verified.', 'Captive social behaviour unknown.', 'Not assessed; do not infer compatibility from related gobies.', 'Estuarine spawning and marine larval phase are suggested by relatives, not confirmed for this species.', feeding('Species-specific prey and captive diet acceptance unknown.', 'Monitor bottom feeding; no confirmed feeding schedule or food list.', 'No routine community recommendation pending care evidence.'))
  }),
  'favonigobius-melanobranchus': profile('favonigobius-melanobranchus', {
    reviewedOn: '2026-12-28',
    identification: 'Blackthroat Goby — Favonigobius melanobranchus (Fowler, 1934), family Gobiidae; historical South African name Swartkeel-dikkop.',
    adultSizeAndFootprint: 'Reported to reach about 40 mm SL. A reliable captive size range and footprint are unknown.',
    originAndHabitat: 'Historical South African records identify a single specimen from the Mgeni Estuary. The species is poorly known locally; the record should not be treated as proof of a currently secure local population.',
    waterAndStability: 'Estuarine association is reported, but species-specific salinity and captive water parameters are not established.',
    flowOxygenSubstrate: 'Specific substrate, vegetation, flow and oxygen requirements are unknown.',
    socialBehaviour: 'Sociality, territoriality, group size and activity pattern are undocumented.',
    dietAndHealth: 'Biology and diet are poorly researched. No captive feeding protocol can be responsibly specified.',
    lifespanGrowthSourcing: 'Maximum reported size about 40 mm SL. Captive lifespan, growth and captive-bred availability are unknown.',
    breeding: 'No reliable species-specific breeding or larval information was found.',
    communitySuitability: { verdict: 'No', reason: 'Endangered in the historical South African assessment and known locally from a single specimen record; do not collect or recommend aquarium stocking.' },
    southAfricaLegal: 'Historical South African Red Data Book classifies this species as Endangered and reports only one local specimen from the Mgeni Estuary. Current legal status and restrictions must be confirmed with SANBI and relevant authorities. No collection or trade is recommended.',
    unresolved: ['Obtain current IUCN/SANBI conservation assessment.', 'Confirm whether additional verified South African records exist.', 'Establish taxonomic and distribution status.', 'Captive biology, diet, breeding and water needs remain unknown.', 'Confirm legal protection and trade restrictions.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'South African Red Data Book of Fishes — Blackthroat Goby', url: 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/South%20African%20red%20data%20book_fishes.pdf#page=164' },
      { label: 'Smithiana Monograph No. 4 — Coastal fishes of southern Africa', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf' }
    ],
    appliedResearchNotes: applied('Favonigobius melanobranchus', 'Reported maximum about 40 mm SL.', 'Historical South African record from the Mgeni Estuary; local occurrence evidence is extremely limited.', 'Estuarine association reported; numeric water parameters unknown.', 'Habitat structure and substrate requirements unknown.', 'Diet unknown; no captive protocol.', 'Behaviour and sociality unknown.', 'No; conservation concern and inadequate captive evidence.', 'Breeding and parental care unknown.', feeding('Unknown; no reliable species-specific diet data.', 'Do not assume acceptance of prepared foods.', 'No stocking or collection recommendation.'))
  }),
  'favonigobius-reichei': profile('favonigobius-reichei', {
    reviewedOn: '2026-12-28',
    identification: 'Tropical Sand Goby — Favonigobius reichei (Bleeker, 1853), family Gobiidae; also called Spotted Sandgoby.',
    adultSizeAndFootprint: 'Maximum recorded size in southern African waters approximately 65 mm SL; some field guides give about 8 cm. These are different measurement bases.',
    originAndHabitat: 'Indo-West Pacific species reaching KwaZulu-Natal and recorded from a small number of South African estuaries. Uses sandy and muddy substrates, sometimes vegetated, and relies on camouflage.',
    waterAndStability: 'Recorded local estuary salinity range about 3–28‰. This is an ecological range, not a captive schedule. Captive temperature, pH, GH, KH and TDS remain unknown.',
    flowOxygenSubstrate: 'Associated with silt, muddy sand and shallow estuarine habitat. A fine, stable substrate may be relevant, but exact burrowing and flow requirements are unresolved.',
    socialBehaviour: 'Small groups are reported in some field observations; captive group size and territoriality are not established.',
    dietAndHealth: 'Species-specific prey composition and captive feeding acceptance remain insufficiently documented.',
    lifespanGrowthSourcing: 'Maximum about 65 mm SL in southern African records. Captive lifespan, growth and reliable captive-bred supply are unknown.',
    breeding: 'Species-specific breeding biology is poorly known; no captive spawning or larval protocol verified.',
    communitySuitability: { verdict: 'No', reason: 'Rare in South Africa with few estuarine records and inadequate captive-care evidence. Do not encourage wild collection.' },
    southAfricaLegal: 'Historical South African assessments classify the species as rare. Confirm current provincial and national collection/possession requirements before any acquisition; no wild collection is recommended.',
    unresolved: ['Confirm current conservation status and updated local records.', 'Establish captive water targets and substrate depth.', 'Research natural prey and prepared-food acceptance.', 'Determine captive group size and territoriality.', 'Research reproduction and larval development.', 'Verify legal sourcing and captive-bred availability.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Smithiana Monograph No. 4 — Favonigobius reichei', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=271' },
      { label: 'South African Red Data Book of Fishes — Tropical Sand-goby', url: 'https://researchspace.csir.co.za/server/api/core/bitstreams/825d0f86-6b6b-4379-b289-33ff48516b9c/content#page=176' },
      { label: 'Biology and ecology of fishes in Southern African estuaries — Favonigobius reichei', url: 'https://file.iflora.cn/fastdfs/group3/M00/00/FC/wKhnrV3Hu4CAam97AYd3slpvUP0528.pdf#page=138' }
    ],
    appliedResearchNotes: applied('Favonigobius reichei', 'Maximum about 65 mm SL in southern African waters; some guides report about 8 cm.', 'Rare in KwaZulu-Natal estuaries; sandy/muddy shallows and mangrove/vegetated margins.', 'Recorded local salinity about 3–28‰; not a captive target.', 'Fine silt to muddy sand; exact burrowing and substrate depth unknown.', 'Natural prey composition and captive diet acceptance need research.', 'Small groups observed in some field accounts; captive social behaviour unknown.', 'No routine stocking recommendation due rarity and poor captive evidence.', 'Breeding and parental care unknown.', feeding('Species-specific prey composition unknown.', 'Provide suitable tiny benthic foods only after prey-size research; monitor intake.', 'No community recommendation until feeding and social requirements are known.'))
  }),
  'hippichthys-heptagonus': profile('hippichthys-heptagonus', {
    reviewedOn: '2026-12-28',
    identification: 'Belly Pipefish — Hippichthys heptagonus Bleeker, 1849, family Syngnathidae; also called Madura Pipefish.',
    adultSizeAndFootprint: 'Maximum recorded southern African size about 15 cm SL. It is elongated and needs structured habitat with room to manoeuvre; a validated aquarium minimum is unavailable.',
    originAndHabitat: 'Indo-West Pacific species recorded in South African estuaries. Common in lower rivers, streams, mangrove estuaries and tidal creeks; shelters among Zostera capensis and Halodule uninervis.',
    waterAndStability: 'Recorded estuary salinity range about 1–38‰. This is a field range only. Captive temperature, pH, GH, KH and TDS targets need species-specific confirmation.',
    flowOxygenSubstrate: 'Uses submerged seagrass and other vegetation for shelter. A planted, calm-to-moderate flow environment is a habitat-based inference, not a validated captive recipe.',
    socialBehaviour: 'Cryptic pipefish; captive social grouping and conspecific interactions are not sufficiently documented.',
    dietAndHealth: 'Wild diet dominated by zooplankton, especially copepods and amphipods. Continuous access to suitably small live prey may be required; prepared-food acceptance is unverified.',
    lifespanGrowthSourcing: 'Maximum about 15 cm SL. Captive lifespan, growth and sustainable captive-bred availability are not established.',
    breeding: 'Male carries developing embryos in a brood pouch beneath the tail. Male maturity reported around 75–80 mm SL. Captive courtship, brood size and fry feeding remain unresolved.',
    communitySuitability: { verdict: 'No', reason: 'Specialised live-prey feeding and delicate feeding access make routine community keeping unsuitable on current evidence.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify exact live-prey size range and continuous feeding needs.', 'Establish captive temperature and salinity schedule.', 'Determine minimum planted footprint and flow.', 'Verify prepared-food acceptance and long-term nutrition.', 'Research captive brood size, fry survival and first foods.', 'Confirm South African collection/import requirements.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Biology and ecology of fishes in Southern African estuaries — Hippichthys heptagonus', url: 'https://file.iflora.cn/fastdfs/group3/M00/00/FC/wKhnrV3Hu4CAam97AYd3slpvUP0528.pdf#page=128' },
      { label: 'FishBase Field Guide — Hippichthys heptagonus', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Hippichthys&SpeciesName=heptagonus&print=&sps=' },
      { label: 'Fishes of Australia — Madura Pipefish', url: 'https://fishesofaustralia.net.au/home/species/1532' }
    ],
    appliedResearchNotes: applied('Hippichthys heptagonus', 'Maximum about 15 cm SL; male maturity reported around 75–80 mm SL.', 'Lower rivers, streams, mangrove estuaries and tidal creeks; shelters in seagrass beds.', 'Recorded field salinity about 1–38‰; captive targets unknown.', 'Vegetation and seagrass shelter are documented; exact aquarium footprint and flow unknown.', 'Wild diet dominated by copepods and amphipods.', 'Cryptic pipefish; captive social requirements unknown.', 'No routine community recommendation; specialised live-prey needs.', 'Male carries embryos in a brood pouch beneath the tail.', feeding('Copepods, amphipods and other appropriately sized zooplankton.', 'Offer small live prey among vegetation and verify repeated successful feeding.', 'Fast or aggressive tankmates may outcompete it; routine community stocking not recommended.'))
  }),
  'oxyurichthys-ophthalmonema': profile('oxyurichthys-ophthalmonema', {
    reviewedOn: '2026-12-28',
    identification: 'Eyebrow Goby — Oxyurichthys ophthalmonema (Bleeker, 1857), family Gobiidae; also called Tentacle Goby.',
    adultSizeAndFootprint: 'Maximum reported size about 18 cm TL. Captive adult size range and minimum footprint are not established.',
    originAndHabitat: 'Indo-West Pacific species reported from the Indian Ocean including eastern and southern Africa. Inhabits estuaries, mangroves, river mouths, lagoons and bays with muddy sand flats, rubble or rocky areas. South African occurrence needs locality-level confirmation.',
    waterAndStability: 'Estuarine and coastal occurrence is documented across its range, but no verified captive salinity schedule or species-specific temperature, pH, GH, KH and TDS targets were found.',
    flowOxygenSubstrate: 'Demersal fish associated with muddy sand, rubble and estuarine margins. Captive substrate depth, flow and shelter requirements are unresolved.',
    socialBehaviour: 'Captive territoriality, group size and activity pattern are not established.',
    dietAndHealth: 'Detailed species-specific diet and captive food acceptance remain unresolved.',
    lifespanGrowthSourcing: 'Maximum reported size about 18 cm TL. Captive lifespan, growth and regional availability are unknown.',
    breeding: 'Species-specific breeding, egg deposition, parental care and larval development are not established in the reviewed evidence.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Habitat records are broad but South African locality evidence and captive husbandry are insufficient for a stocking verdict.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify South African occurrence with museum/locality records before final water-type placement.', 'Establish captive salinity and water targets.', 'Research prey and captive diet acceptance.', 'Determine adult footprint and substrate needs.', 'Research breeding and parental care.', 'Verify legal sourcing.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Fishes of Australia — Oxyurichthys ophthalmonema', url: 'https://fishesofaustralia.net.au/Home/species/3075' },
      { label: 'Coastal Fishes of the Western Indian Ocean, Volume 5 — goby plates', url: 'https://saiab.ac.za/wp-content/uploads/2022/11/2._wiof_volume_5_colour_plates.pdf#page=42' }
    ],
    appliedResearchNotes: applied('Oxyurichthys ophthalmonema', 'Maximum reported size about 18 cm TL.', 'Indo-West Pacific estuaries, mangroves, river mouths, lagoons and bays; South African locality needs confirmation.', 'Estuarine/coastal range; captive targets unknown.', 'Muddy sand, rubble and rocky habitat reported; aquarium needs unknown.', 'Diet and prey size unknown.', 'Captive behaviour unknown.', 'Not assessed pending local occurrence and husbandry evidence.', 'Breeding and parental care unknown.', feeding('Species-specific prey not verified.', 'Do not infer feeding method from related Oxyurichthys species.', 'Avoid community stocking until feeding and compatibility are established.'))
  }),
  'yongeichthys-nebulosus': profile('yongeichthys-nebulosus', {
    reviewedOn: '2026-12-28',
    identification: 'Shadow Goby — Yongeichthys nebulosus (Forsskål, 1775), family Gobiidae; also called Hairfin Goby, Hair-finned Goby and Three-blotch Goby.',
    adultSizeAndFootprint: 'Maximum reported size about 18 cm TL. Captive minimum footprint and growth rate are not established.',
    originAndHabitat: 'Indo-West Pacific species recorded in KwaZulu-Natal estuaries and harbours, including Durban Bay, Richards Bay and St Lucia. Lives on silty and muddy bottoms around mangroves and lower river reaches.',
    waterAndStability: 'Estuarine occurrence is documented. Species-specific captive salinity, temperature, pH, GH, KH and TDS targets remain unverified.',
    flowOxygenSubstrate: 'Demersal fish associated with silty and muddy bottoms. Provide a stable soft-bottom habitat only as a cautious habitat inference; exact captive requirements remain unknown.',
    socialBehaviour: 'Field accounts describe it as solitary. Captive territoriality and tankmate interactions need further study.',
    dietAndHealth: 'Wild diet includes benthic crustaceans and polychaete worms. Skin and internal organs contain tetrodotoxin; this is a handling/food-safety warning, not evidence that aquarium water is toxic.',
    lifespanGrowthSourcing: 'Maximum reported size about 18 cm TL. Captive lifespan and reliable captive-bred supply are unknown.',
    breeding: 'Species-specific breeding season, egg care and larval development remain unresolved.',
    communitySuitability: { verdict: 'No', reason: 'A potentially large solitary benthic goby with poorly established captive care; tetrodotoxin is also a serious handling and food-safety warning. Not a routine community fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm current taxonomy and southern African locality records.', 'Establish captive water targets and suitable bottom footprint.', 'Verify diet, prey size and prepared-food acceptance.', 'Determine aggression and tankmate risk.', 'Research reproduction and larval development.', 'Verify legal sourcing and handling guidance.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'DiveFree — Shadow Goby', url: 'https://divefree.co.za/dive/guide/shadow-goby' },
      { label: 'Fishes of Australia — Hairfin Goby', url: 'https://fishesofaustralia.net.au/Home/species/184' },
      { label: 'Whitfield (2023), Life cycles and challenges for fish species that breed in South African estuaries', url: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jfb.15618' }
    ],
    appliedResearchNotes: applied('Yongeichthys nebulosus', 'Maximum reported size about 18 cm TL.', 'KwaZulu-Natal estuaries and harbours; silty/muddy bottoms, mangroves and lower river reaches.', 'Estuarine occurrence; captive numeric targets unknown.', 'Soft silty/muddy bottom habitat; aquarium substrate depth unknown.', 'Wild diet includes benthic crustaceans and polychaetes.', 'Field accounts describe solitary behaviour; captive interactions unknown.', 'No; unsuitable for routine community recommendations on current evidence.', 'Breeding and parental care unresolved.', feeding('Benthic crustaceans and polychaete worms reported in wild diet.', 'Offer appropriately sized benthic foods and monitor feeding; prepared-food acceptance unverified.', 'Solitary field behaviour and unknown aggression mean it should not be treated as a community-safe goby.'))
  }),
  'trypauchenopsis-intermedia': profile('trypauchenopsis-intermedia', {
    reviewedOn: '2026-12-28',
    identification: 'Bearded Eelgoby — Trypauchenopsis intermedia Volz, 1903, family Gobiidae, subfamily Amblyopinae. Historical South African synonym: Taenioides jacksoni.',
    adultSizeAndFootprint: 'South African account reports about 11 cm SL; other summaries report 9.5 cm TL, which conflict in measurement basis. Do not treat these as equivalent.',
    originAndHabitat: 'Indo-West Pacific species recorded from Maputo Bay to the Mthatha River in the Western Indian Ocean. Burrows in soft mud in lower open estuaries and mangrove habitats; rarely seen.',
    waterAndStability: 'A South African habitat account reports brackish burrow habitat at salinities 0–28‰ and temperatures 16–27°C. These are habitat observations, not captive targets.',
    flowOxygenSubstrate: 'Requires fine, soft, burrowable mud in nature, sometimes anaerobic. Recreating anaerobic substrate in an aquarium can create serious water-quality risks; no safe captive substrate protocol is established.',
    socialBehaviour: 'Cryptic burrowing eel-goby. Social behaviour, territoriality and group size are poorly known.',
    dietAndHealth: 'Species-specific diet and captive feeding behaviour remain poorly documented. A specialised benthic predator diet is possible but unconfirmed.',
    lifespanGrowthSourcing: 'South African literature reports about 11 cm SL. Captive lifespan, growth and trade availability are unknown.',
    breeding: 'No reliable South African captive breeding protocol or detailed parental-care account was found.',
    communitySuitability: { verdict: 'No', reason: 'Specialised soft-mud burrowing habitat and poorly known feeding needs make safe long-term aquarium care uncertain; not suitable for routine community stocking.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm taxonomy and synonyms against current catalogues.', 'Determine safe captive substrate that supports burrowing without anoxic hazards.', 'Research natural diet and feeding method.', 'Establish captive salinity and temperature targets.', 'Research reproduction and larval stages.', 'Verify legal sourcing and collection rules.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Coastal Fishes of the Western Indian Ocean, Volume 5 — Trypauchenopsis intermedia', url: 'https://saiab.ac.za/wp-content/uploads/2022/11/1._wiof_volume_5_text.pdf#page=29' },
      { label: 'Redescription of the eel goby Trypauchenopsis with comments on relationships', url: 'https://www.researchgate.net/publication/260098719_A_Redescription_of_the_Eel_Goby_Trypauchenopsis_Gobiidae_Amblyopinae_with_Comments_on_Relationships' },
      { label: 'Whitfield (2023), Life cycles and challenges for fish species that breed in South African estuaries', url: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jfb.15618' }
    ],
    appliedResearchNotes: applied('Trypauchenopsis intermedia', 'South African literature reports about 11 cm SL; some databases give 9.5 cm TL.', 'Burrows in soft mud in lower open estuaries and mangroves; recorded from Maputo Bay to Mthatha River.', 'Field habitat record 0–28‰ and 16–27°C; not captive targets.', 'Specialised fine soft mud burrowing; recreating anaerobic conditions is unsafe without a validated protocol.', 'Diet and captive prey needs remain unknown.', 'Cryptic burrower; social behaviour unknown.', 'No; habitat and feeding requirements are too poorly established.', 'Detailed reproduction and parental care unknown.', feeding('Species-specific diet unknown; investigate benthic prey before any feeding recommendation.', 'Do not assume it accepts pellets or standard frozen foods.', 'No routine community recommendation; specialised burrowing and feeding requirements.'))
  }),
  'hippichthys-spicifer': profile('hippichthys-spicifer', {
    reviewedOn: '2026-12-28',
    identification: 'Bellybarred Pipefish — Hippichthys spicifer (Rüppell, 1838), family Syngnathidae; also called Blue-spotted Pipefish.',
    adultSizeAndFootprint: 'Maximum reported size about 175 mm SL in Fauna Africana and 18 cm TL in FishBase; measurement bases differ.',
    originAndHabitat: 'Indo-Pacific species occurring in shallow coastal and estuarine waters, mangroves, tidal creeks and lower river reaches. Regional references include the east African coast.',
    waterAndStability: 'Recorded across marine, brackish and freshwater environments. A FishBase summary lists pH 7.5–8.2 and hardness 20–30 dH, but these are database ranges and not validated captive targets.',
    flowOxygenSubstrate: 'Uses shallow vegetated coastal and estuarine habitat. Captive vegetation, flow, substrate and oxygen needs are not established.',
    socialBehaviour: 'Captive social grouping, conspecific behaviour and tankmate tolerance are unknown.',
    dietAndHealth: 'Pipefish generally require small live prey; species-specific diet and prepared-food acceptance have not been confirmed for this record.',
    lifespanGrowthSourcing: 'Maximum reported size around 175 mm SL. Captive lifespan, growth and sustainable captive-bred supply are unknown.',
    breeding: 'Male carries eggs in a brood pouch beneath the tail. Brooding males are reported at about 9.8 cm SL; captive brood size and fry care remain unknown.',
    communitySuitability: { verdict: 'No', reason: 'Specialised feeding and poor captive husbandry evidence make routine community keeping unsuitable.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the South African distribution and whether local records refer to this species or a related pipefish.', 'Confirm exact prey types and prey size.', 'Establish captive water parameters and vegetation requirements.', 'Verify prepared-food acceptance and continuous feeding needs.', 'Research brood size, fry survival and first foods.', 'Verify legal sourcing.', 'No exact-identity licensed image cleared.'],
    sources: [
      { label: 'Fauna Africana — Hippichthys spicifer', url: 'https://faunafri.africamuseum.be/cloffa/table/taxon2/view?idtaxon%3Aint=7904' },
      { label: 'FishBase Field Guide — Hippichthys spicifer', url: 'https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Hippichthys&SpeciesName=spicifer&print=&sps=' },
      { label: 'Whitfield (2023), Life cycles and challenges for fish species that breed in South African estuaries', url: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jfb.15618' }
    ],
    appliedResearchNotes: applied('Hippichthys spicifer', 'About 175 mm SL or 18 cm TL in references; measurement bases differ.', 'Shallow coastal and estuarine waters, mangroves, tidal creeks and lower rivers.', 'Marine, brackish and freshwater occurrence reported; captive schedule unknown.', 'Vegetated shallow habitat; exact aquarium layout and flow unknown.', 'Species-specific diet unresolved; small live prey may be necessary.', 'Captive social behaviour unknown.', 'No routine community recommendation; specialised feeding concerns.', 'Male carries eggs in a tail brood pouch.', feeding('Species-specific prey not verified; small live prey likely requires testing.', 'Offer suitably small live prey and verify repeated feeding before considering any captive care.', 'Fast or aggressive tankmates may outcompete it; not a routine community fish.'))
  })
};
