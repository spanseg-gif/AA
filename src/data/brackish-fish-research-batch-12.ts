import type { FishResearchProfile } from './fish-research-profiles';

const legal = "Current South African import, possession, collection, transport and trade requirements have not been verified. Native occurrence is not collection permission. Do not collect protected or restricted fish; never release aquarium fish.";
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No verified captive schedule; monitor intake and body condition.',
  'Juvenile feeding frequency: No verified captive schedule; adjust prey size to growth.',
  'Fry feeding frequency: No verified first-food protocol.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific captive ration established.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly.',
  'Signs of underfeeding: Progressive thinning, poor growth or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality.'
];
const make = (p: Omit<FishResearchProfile, 'status'>): FishResearchProfile => ({ ...p, status: 'research-incomplete' });
const applied = (p: any) => [
  { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
  { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint, 'No unsupported sex-specific size difference is shown.'] },
  { section: '3. Aquarium size and environment', notes: ['Minimum tank volume and footprint are not established; do not invent a recommendation.'] },
  { section: '4. Water parameters', notes: [p.waterAndStability, 'Field observations are not captive targets.'] },
  { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
  { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feeding('Natural prey types are listed in the diet field; captive acceptance is unverified.', 'Captive feeding method is not established.', 'Competition risk is unknown; do not assume successful community feeding.')] },
  { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
  { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
  { section: '9. Breeding and reproduction', notes: [p.breeding] },
  { section: '10. Health and common problems', notes: ['Captive disease patterns and medication sensitivities are not established; quarantine responsibly sourced fish and maintain stable water.'] },
  { section: '11. Special considerations', notes: [legal, 'No exact-identity image with verified AA reuse permission has been cleared.'] },
  { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', p.communitySuitability.reason] }
];
export const BRACKISH_FISH_RESEARCH_BATCH_12: Record<string, FishResearchProfile> = {
  'syngnathus-watermeyeri': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'syngnathus-watermeyeri',
      reviewedOn: '2026-12-28',
      identification: "River Pipefish — Syngnathus watermeyeri.",
      adultSizeAndFootprint: "About 13 cm TL.",
      originAndHabitat: "Known only from tidal reaches of the Kariega, Kasouga and Bushmans estuaries; associated with submerged macrophytes, especially Zostera capensis.",
      waterAndStability: "Brackish estuarine specialist; captive numeric targets are unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Specialised pipefish feeding; prey and captive protocol require further study.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Ovoviviparous; male carries eggs in a brood pouch beneath the tail.",
      communitySuitability: { verdict: 'No', reason: "Critically endangered and confined to a few South African estuaries. Do not collect or recommend routine stocking." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Syngnathus&speciesname=watermeyeri"},{"label":"Reference 2","url":"https://www.sciencedirect.com/science/article/pii/S0006320716305298"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'monodactylus-falciformis': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'monodactylus-falciformis',
      reviewedOn: '2026-12-28',
      identification: "Cape Moony — Monodactylus falciformis.",
      adultSizeAndFootprint: "Matures around 15 cm TL; reported maximum about 25 cm TL.",
      originAndHabitat: "Shoaling fish of shallow rocky shorelines, rivers, estuaries, harbours and coastal sea from Tanzania south to the Breede River.",
      waterAndStability: "Freshwater, brackish and marine occurrence; no captive salinity-transition protocol verified.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Zooplankton and small crustaceans are reported natural foods; captive diet needs verification.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Species-specific spawning and parental-care details not established.",
      communitySuitability: { verdict: 'Not assessed', reason: "Adult size, shoaling needs and captive care remain insufficiently established for a community recommendation." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://www.aquarium.co.za/animals/cape-moony-oval-moony"},{"label":"Reference 2","url":"https://www.fosaf.org.za/guide-onshore-saltwater.php"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'galeichthys-feliceps': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'galeichthys-feliceps',
      reviewedOn: '2026-12-28',
      identification: "White Sea Catfish — Galeichthys feliceps.",
      adultSizeAndFootprint: "Often around 35 cm; larger maximum sizes are reported in regional references.",
      originAndHabitat: "Southern African endemic; coastal and estuarine habitats. Juveniles forage in estuaries; adult males enter estuaries during mouth-brooding.",
      waterAndStability: "Marine and estuarine use; no captive salinity or temperature target verified.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Adults take benthic crustaceans, polychaetes, molluscs and fish; juveniles feed on amphipods, decapods and chironomid larvae.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Male mouth-broods large eggs for several months; spawning occurs on shallow reefs.",
      communitySuitability: { verdict: 'No', reason: "Large predatory fish with venomous fin spines and specialised reproduction; not a routine community fish." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://biodiversityadvisor.sanbi.org/search/detail/79625"},{"label":"Reference 2","url":"https://www.aquarium.co.za/animals/white-sea-catfish"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'chelon-richardsonii': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'chelon-richardsonii',
      reviewedOn: '2026-12-28',
      identification: "Southern Mullet — Chelon richardsonii.",
      adultSizeAndFootprint: "Maximum recorded length about 40.5 cm TL.",
      originAndHabitat: "South African coastal waters; enters estuaries that serve as nursery areas; also occurs near rocky points and sandy beaches.",
      waterAndStability: "Catadromous; recorded from freshwater, brackish and marine environments. Captive transition requirements unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Feeds mainly on diatoms and detritus, with planktonic crustaceans also recorded.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Oviparous with pelagic, non-adhesive eggs; captive spawning details unknown.",
      communitySuitability: { verdict: 'No', reason: "Large mobile coastal fish with a multi-salinity life cycle; ordinary home-aquarium suitability is not established." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=024&genusname=Chelon&speciesname=richardsonii"},{"label":"Reference 2","url":"https://www.ecognosis.org/species-view/?species_id=11343"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'liza-tricuspidens': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'liza-tricuspidens',
      reviewedOn: '2026-12-28',
      identification: "Striped Mullet — Liza tricuspidens.",
      adultSizeAndFootprint: "Maximum adult size not confirmed in the sources reviewed for this entry.",
      originAndHabitat: "Southern African endemic from southern Angola to Mozambique; uses estuarine and coastal habitats.",
      waterAndStability: "Estuary and marine occurrence; captive salinity and temperature targets are not verified.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Estuarine diet includes filamentous algae, macrophyte material and epiphytic diatoms; marine diet also includes isopods and polychaetes.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Oviparous; main KwaZulu-Natal spawning season reported August to November.",
      communitySuitability: { verdict: 'Not assessed', reason: "Adult size, long-term space needs and captive feeding requirements remain insufficiently verified." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://biodiversityadvisor.sanbi.org/search/detail/78122"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'gerres-methueni': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'gerres-methueni',
      reviewedOn: '2026-12-28',
      identification: "Evenfin Pursemouth — Gerres methueni.",
      adultSizeAndFootprint: "About 23 cm SL maximum recorded in southern African waters; another field guide reports up to 30 cm TL. Length bases differ.",
      originAndHabitat: "Subadults and adults recorded in warm-temperate estuaries; all life stages abundant in subtropical KwaZulu-Natal estuaries. Adults also use coastal waters.",
      waterAndStability: "Brackish and marine; estuary-associated juvenile stages. Captive targets unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Early juveniles feed mainly on copepods; larger fish take varied prey from or just below the substrate.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Ripe adults leave the Kosi Estuary mouth before spawning; gonad activity recorded summer, autumn and winter.",
      communitySuitability: { verdict: 'Not assessed', reason: "Schooling and estuarine nursery use are documented, but captive diet, adult space and breeding needs remain unverified." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=230"},{"label":"Reference 2","url":"https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Gerres&SpeciesName=methueni&print=&sps="}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'pomadasys-commersonnii': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'pomadasys-commersonnii',
      reviewedOn: '2026-12-28',
      identification: "Spotted Grunter — Pomadasys commersonnii.",
      adultSizeAndFootprint: "Maximum recorded length up to about 80 cm TL.",
      originAndHabitat: "Coastal and estuarine fish across South Africa's east coast to False Bay; juveniles and adults show estuary residency with seaward spawning movements.",
      waterAndStability: "Brackish and marine; may tolerate freshwater, but tolerance alone does not make it freshwater-only. Captive targets unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Uses water jets to expose benthic crustaceans, worms and small bivalves; larger prey may include fish.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Spawns at sea; estuarine dependence is important during early life. Captive breeding protocol unknown.",
      communitySuitability: { verdict: 'No', reason: "Large active predatory fish with specialised benthic feeding and substantial adult size; not a routine community fish." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://biodiversityadvisor.sanbi.org/search/detail/78848"},{"label":"Reference 2","url":"https://www.sanparks.org/conservation/scientific-services/stories/spotted-grunter-spawning-aggregations-observed-in-knysna-estuary"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'rhabdosargus-holubi': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'rhabdosargus-holubi',
      reviewedOn: '2026-12-28',
      identification: "Cape Stumpnose — Rhabdosargus holubi.",
      adultSizeAndFootprint: "Maximum recorded length about 40–45 cm TL.",
      originAndHabitat: "Southern African endemic. Juveniles depend on estuaries and seagrass beds as nursery habitat; adults are primarily marine and move out at about 14–15 cm SL.",
      waterAndStability: "Marine adult with estuary-dependent juvenile stage; captive transition protocol unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Juveniles consume algae and seagrass-associated epiphytic diatoms; adults take echinoderms, crustaceans, molluscs, barnacles and worms.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Spawning occurs nearshore in marine waters; seasonal records vary regionally. Reproductive style remains uncertain in the cited assessment.",
      communitySuitability: { verdict: 'No', reason: "Large adult marine fish with nursery-dependent juveniles; not a routine brackish community recommendation." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://speciesstatus.sanbi.org/assessment/last-assessment/2926/"},{"label":"Reference 2","url":"https://uwcscholar.uwc.ac.za/items/2ae696fc-2eae-4a28-ab45-7b99f6a167a8"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'acanthopagrus-berda': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'acanthopagrus-berda',
      reviewedOn: '2026-12-28',
      identification: "River Bream — Acanthopagrus berda.",
      adultSizeAndFootprint: "Maximum recorded length up to about 90 cm.",
      originAndHabitat: "Estuary-dependent; juveniles inhabit protected bays and estuaries, while adults use shallow coastal sandy and muddy grounds.",
      waterAndStability: "Brackish and marine use; captive salinity and temperature requirements unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Feeds on worms, molluscs, crustaceans, echinoderms and small fish; juvenile mangrove-creek diet is rich in amphipods.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Protandrous hermaphrodite; detailed spawning season and captive breeding protocol need verification.",
      communitySuitability: { verdict: 'No', reason: "Large predatory sparid with substantial adult space needs; not a routine community fish." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://speciesstatus.sanbi.org/taxa/detail/2956/"},{"label":"Reference 2","url":"https://journals.co.za/doi/10.10520/AJA00445096_1721"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
  'ambassis-productus': (() => {
    const p: Omit<FishResearchProfile, 'status' | 'appliedResearchNotes'> = {
      id: 'ambassis-productus',
      reviewedOn: '2026-12-28',
      identification: "Longspine Glassy — Ambassis productus.",
      adultSizeAndFootprint: "Maximum recorded length in southern African waters about 14 cm SL.",
      originAndHabitat: "Recorded in subtropical KwaZulu-Natal estuaries; included in South African estuary-associated fish inventories.",
      waterAndStability: "Brackish estuarine use documented; captive salinity and temperature targets unknown.",
      flowOxygenSubstrate: 'Natural habitat is recorded; species-specific aquarium substrate, flow, oxygen and footprint prescriptions are not verified.',
      socialBehaviour: 'Captive social structure, territoriality and group-size requirements are not established.',
      dietAndHealth: "Zooplankton is important; also takes fish prey and benthic prey. Feeding ecology varies among estuaries.",
      lifespanGrowthSourcing: 'Captive lifespan, growth rate and reliable captive-bred availability are unverified. Do not assume wild-caught availability is lawful.',
      breeding: "Species-specific reproductive timing and captive breeding details not established.",
      communitySuitability: { verdict: 'Not assessed', reason: "Predation on small fish and specialised prey selection make tankmate and feeding compatibility unresolved." },
      southAfricaLegal: legal,
      unresolved: ['Verify captive water targets and acclimation requirements; field observations are not aquarium targets.','Establish aquarium footprint, substrate, flow and oxygen needs.','Verify captive diet, food acceptance and feeding schedule.','Confirm lifespan, growth and captive breeding feasibility.','Assess tankmate, conspecific and invertebrate compatibility.','Verify current South African legal and sourcing requirements.','No exact-identity image with verified AA reuse permission has been cleared.'],
      sources: [{"label":"Reference 1","url":"https://journals.co.za/doi/10.10520/AJA00445096_2219"},{"label":"Reference 2","url":"https://resource.capetown.gov.za/documentcentre/Documents/Project%20and%20programme%20documents/Chapter%203%20-%20Coastal%20setback%20delineation.pdf#page=578"}]
    };
    return make({ ...p, appliedResearchNotes: applied(p) });
  })(),
};
