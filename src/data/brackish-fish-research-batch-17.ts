import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'status'>;

const legal = 'Current South African import, possession, collection, transport and trade requirements have not been verified against current official schedules. Check requirements before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule was verified; use small observed meals and adjust to body condition and water quality.',
  'Juvenile feeding frequency: No species-specific schedule was verified; offer appropriately sized foods often enough to support growth without persistent leftovers.',
  'Fry feeding frequency: No species-specific first-food or feeding-interval protocol was verified unless explicitly stated in the breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured captive ration is established; observe actual consumption and body condition rather than estimating from wild diet.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly and prevent organic waste accumulating in sand, leaf litter or filter intakes.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food; also assess illness and competition.',
  'Signs of overfeeding: Persistent leftovers, bloating where relevant, excess waste or deteriorating water quality.'
];

const profile = (p: Draft, feed: string[]): FishResearchProfile => ({
  ...p,
  status: 'research-incomplete',
  appliedResearchNotes: [
    { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
    { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint] },
    { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate] },
    { section: '4. Water parameters', notes: [p.waterAndStability, 'Natural salinity records are habitat observations, not a captive target or salt-dosing instruction.'] },
    { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
    { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feed] },
    { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
    { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
    { section: '9. Breeding and reproduction', notes: [p.breeding] },
    { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities remain insufficiently documented. Quarantine responsibly sourced fish and maintain stable, well-filtered water.'] },
    { section: '11. Special considerations', notes: [p.southAfricaLegal, ...p.unresolved] },
    { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', p.communitySuitability.reason] }
  ]
});

const commonUnknowns = [
  'Verify captive temperature, pH, GH, KH, TDS and salinity requirements; do not convert field records into a universal aquarium target.',
  'Confirm realistic adult aquarium footprint, group size and conspecific behaviour.',
  'Document long-term captive feeding, prepared-food acceptance, lifespan and health sensitivities.',
  'Verify species-specific captive breeding, egg or young care and fry first foods.',
  'Confirm current South African import, possession, transport and invasive-species requirements.',
  'Confirm local trade availability and source-population identity; no local availability is implied.'
];

export const BRACKISH_FISH_RESEARCH_BATCH_17: Record<string, FishResearchProfile> = {
  'mugilogobius-wilsoni': profile({
    id: 'mugilogobius-wilsoni', reviewedOn: '2026-12-29',
    identification: "Wilson's Mangrovegoby — Mugilogobius wilsoni Larson, 2001, family Gobiidae. Retain the species identity; do not merge with other Australian Mugilogobius mangrove gobies.",
    adultSizeAndFootprint: 'FishBase reports up to 4 cm standard length. No validated minimum aquarium footprint is published; provide a mature, covered, species-focused aquarium with sheltered benthic territory.',
    originAndHabitat: 'Northern Australia and New Guinea; recorded in tidal streams, muddy mangrove creeks, mangrove tidal flats and some freshwater spring-fed habitats.',
    waterAndStability: 'Naturally recorded in freshwater and brackish habitats. A short captive seawater holding record is not a long-term salinity recommendation. No validated captive SG, pH, GH, KH or TDS target was verified.',
    flowOxygenSubstrate: 'Provide sheltered muddy or fine-sand areas, leaf/root structure and small secure retreats, with clean oxygenated water. Avoid strong flow across all resting areas.',
    socialBehaviour: 'Small benthic goby; captive pair/group observations exist, but stable group size and aggression thresholds are not established. Provide multiple retreats and observe territorial interactions.',
    dietAndHealth: 'A specialist species account reports live brine shrimp acceptance. Its small size suggests appropriately tiny invertebrate foods; broader prepared-food acceptance and long-term diet remain unverified.',
    lifespanGrowthSourcing: 'Captive lifespan and growth curve are not established. No local South African trade availability or captive-bred supply is confirmed.',
    breeding: 'Captive spawning has been reported. A 15–20 mm PVC tube can serve as a nest site; clutches of roughly 50–60 eggs and hatching after about 6–7 days near 27°C are reported by specialist Australian sources. Newly hatched larvae are very small and free-swimming; first-food details need confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only for a mature, species-focused small goby aquarium with tiny foods, secure retreats and stable conditions. It is not established as a general community fish.' },
    southAfricaLegal: legal,
    unresolved: [...commonUnknowns, 'Verify the reported captive breeding method and larval first-food sequence from the cited original husbandry paper.'],
    sources: [
      { label: 'FishBase Field Guide — Mugilogobius wilsoni', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Mugilogobius&speciesname=wilsoni' },
      { label: 'ANGFA — Wilson’s Mangrovegoby', url: 'https://www.rainbowfish.angfa.org.au/gobies/mugilogobius_wilsoni.html' },
      { label: 'Fishes of Australia — Mugilogobius wilsoni', url: 'https://fishesofaustralia.net.au/home/species/2248' }
    ]
  }, feeding('Live brine shrimp is reported in captivity; try appropriately sized live or frozen micro-crustaceans and other tiny invertebrates only while observing acceptance.', 'Small benthic feeder; offer tiny foods near sheltered substrate and confirm each fish swallows them.', 'Avoid larger fish and fast competitors; individual food access is essential for a small benthic species.')),
  'mugilogobius-rivulus': profile({
    id: 'mugilogobius-rivulus', reviewedOn: '2026-12-29',
    identification: 'Drain Mangrovegoby — Mugilogobius rivulus Larson, 2001, family Gobiidae. Distinguish it from Wilson’s Mangrovegoby and other northern Australian Mugilogobius by its own diagnostic markings.',
    adultSizeAndFootprint: 'FishBase reports up to 4.5 cm standard length. No species-specific aquarium minimum has been validated.',
    originAndHabitat: 'Known from northern Australia, including the Darwin region and Melville Island. It inhabits shallow, relatively still brackish-to-freshwater creek habitats and has been collected among leaf litter.',
    waterAndStability: 'Naturally occurs in brackish and freshwater habitats. No verified captive salinity, temperature, pH, GH, KH or TDS target was found.',
    flowOxygenSubstrate: 'Provide calm sheltered margins, fine substrate, leaf litter and small retreats while maintaining good filtration and oxygenation.',
    socialBehaviour: 'Species-specific aquarium group size and territorial behaviour are not adequately documented. Do not infer social requirements from related Mugilogobius.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance remain unverified. Small live or frozen invertebrates are only cautious trial foods, not a confirmed complete diet.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and ornamental trade availability are not established.',
    breeding: 'A species-specific captive spawning and fry-rearing protocol was not verified in the sources reviewed.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural habitat and adult size are documented, but captive feeding, social requirements and compatibility evidence are too limited to recommend tankmates.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Mugilogobius rivulus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Mugilogobius&speciesname=rivulus' },
      { label: 'ANGFA — Drain Mangrovegoby', url: 'https://www.rainbowfish.angfa.org.au/gobies/mugilogobius_rivulus.html' }
    ]
  }, feeding('Species-specific diet is unresolved; small live or frozen invertebrates are cautious trial foods only, not a proven long-term ration.', 'Offer tiny foods near the bottom and verify actual ingestion; no species-specific feeding time is established.', 'Do not place with larger predatory fish or strong food competitors until compatibility is researched.')),
  'mugilogobius-littoralis': profile({
    id: 'mugilogobius-littoralis', reviewedOn: '2026-12-29',
    identification: 'Beachrock Mangrovegoby — Mugilogobius littoralis Larson, 2001, family Gobiidae. Also called Beachrock Mangrove Goby or Seep Goby; retain one canonical species record.',
    adultSizeAndFootprint: 'FishBase reports up to 5.5 cm standard length. No validated minimum aquarium footprint is available.',
    originAndHabitat: 'Northern and north-western Australia. Recorded in intertidal rocky shores, rock pools near freshwater seepages, brackish pools behind beach dunes and sandy mangrove lagoons.',
    waterAndStability: 'FishBase lists brackish and marine environments. Habitat is highly local and may include freshwater seepage; this does not establish a universal captive salinity. Exact aquarium parameters remain unknown.',
    flowOxygenSubstrate: 'Replicate sheltered shallow margins with stable rockwork, crevices and sand pockets. Prevent rock instability and maintain clean, oxygenated water.',
    socialBehaviour: 'No dependable captive group-size or aggression data were found. Provide multiple retreats and monitor interactions rather than assuming it is communal.',
    dietAndHealth: 'Species-specific diet and captive feeding acceptance remain unverified. Offer small invertebrate foods only as monitored trials.',
    lifespanGrowthSourcing: 'Captive lifespan, growth curve and aquarium trade availability are not established.',
    breeding: 'Species-specific courtship, egg deposition, parental care and captive fry development were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The species has specialised shallow intertidal habitat records, but captive husbandry and compatibility evidence are insufficient for a stocking recommendation.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Mugilogobius littoralis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=036&genusname=Mugilogobius&speciesname=littoralis' },
      { label: 'Fishes of Australia — Beachrock Mangrovegoby', url: 'https://fishesofaustralia.net.au/Home/species/2246' },
      { label: 'ANGFA — Mugilogobius genus notes', url: 'https://www.rainbowfish.angfa.org.au/gobies/mugilogobius_wilsoni.html' }
    ]
  }, feeding('Species-specific food records are insufficient; small benthic invertebrates may be trialled cautiously, with intake verified.', 'Offer food around rock and sand refuges; do not assume the fish will take floating or dry foods.', 'Avoid large fish, crustacean predators and competitive feeders until feeding and compatibility are established.')),
  'mugilogobius-stigmaticus': profile({
    id: 'mugilogobius-stigmaticus', reviewedOn: '2026-12-29',
    identification: 'Blackspot Mangrovegoby — Mugilogobius stigmaticus (De Vis, 1884), family Gobiidae. Retain the accepted species identity and distinguish it from similarly patterned congeners.',
    adultSizeAndFootprint: 'FishBase reports up to 4.2 cm standard length. No validated aquarium minimum is available.',
    originAndHabitat: 'Eastern Australia; recorded from estuarine areas. FishBase describes a small goby with several mid-side blotches and dark spots at the caudal base.',
    waterAndStability: 'The available species account confirms brackish estuarine occurrence but does not establish captive salinity or a full chemistry range. Do not invent an SG target.',
    flowOxygenSubstrate: 'Provide sheltered estuarine-style margins, fine substrate and small retreats; maintain stable, clean, oxygenated water.',
    socialBehaviour: 'Species-specific aquarium group size, pairing and territoriality remain unverified.',
    dietAndHealth: 'No robust species-specific captive diet or prepared-food acceptance was located. Small invertebrates are cautious trial foods only.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and trade availability are not established.',
    breeding: 'A species-specific breeding and fry-rearing account was not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'A small estuarine goby is documented, but captive care, feeding, social behaviour and compatibility are not sufficiently known.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Mugilogobius stigmaticus', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Mugilogobius&SpeciesName=stigmaticus&pda=1&sps=' }
    ]
  }, feeding('Species-specific diet is not established; small live or frozen invertebrates are cautious trial options only.', 'Feed near sheltered benthic areas and observe actual intake.', 'Avoid large predators and fast competitors; compatibility is not assessed.')),
  'pseudogobius-olorum': profile({
    id: 'pseudogobius-olorum', reviewedOn: '2026-12-29',
    identification: 'Bluespot Goby — Pseudogobius olorum (Sauvage, 1880), family Gobiidae. Retain the accepted species name; do not confuse it with other Pseudogobius species.',
    adultSizeAndFootprint: 'FishBase reports up to 6 cm standard length, with common length around 4 cm. No validated minimum aquarium footprint was located.',
    originAndHabitat: 'South-western Australia. Found in freshwater streams and ponds as well as brackish estuaries, usually over mud and rock and sometimes among aquatic vegetation.',
    waterAndStability: 'Naturally cross-salinity. Field spawning is recorded in upper estuary reaches at less than 30% seawater salinity; this is not a captive target. Exact aquarium SG and chemistry remain unverified.',
    flowOxygenSubstrate: 'Provide fine sand or mud-like areas, rocks, vegetation and sheltered margins. The genus includes facultative air-breathing species; do not treat this as a substitute for adequate dissolved oxygen.',
    socialBehaviour: 'Species-specific group size and aquarium aggression thresholds remain uncertain. Provide visual breaks and several retreats.',
    dietAndHealth: 'FishBase reports a diet mainly of insects, crustaceans and algae. Prepared-food acceptance and a complete captive ration remain unverified.',
    lifespanGrowthSourcing: 'Captive lifespan and trade availability are not established.',
    breeding: 'A female may lay up to about 150 eggs on the underside of a solid object. The male guards and fans the eggs; one account reports hatching after about four days. Exact captive fry first foods and rearing success need further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Small adult size and documented estuarine spawning make it a possible specialist aquarium subject, but captive water targets, social requirements and prepared-food acceptance remain unresolved.' },
    southAfricaLegal: legal,
    unresolved: [...commonUnknowns, 'Confirm whether the reported clutch and four-day incubation data apply consistently across populations.'],
    sources: [
      { label: 'FishBase — Pseudogobius olorum', url: 'https://www.fishbase.org/summary/22786' },
      { label: 'FishBase mirror — Pseudogobius olorum reproduction and ecology', url: 'https://www.fishbase.net.br/summary/22786' }
    ]
  }, feeding('Wild diet is reported as insects, crustaceans and algae; trial appropriately sized small invertebrates and suitable prepared foods only after acceptance is observed.', 'Benthic feeder over mud, rock and vegetation; offer small foods near cover.', 'Use only peaceful tankmates of compatible size; ensure the goby can reach food without competition.')),
  'pseudogobius-aquilonius': profile({
    id: 'pseudogobius-aquilonius', reviewedOn: '2026-12-29',
    identification: 'Northern Snubnose Goby — Pseudogobius aquilonius Larson & Hammer, 2021, family Gobiidae. This recently described species must not be merged with other snubnose or fat-nose gobies.',
    adultSizeAndFootprint: 'FishBase reports up to 3.3 cm standard length. No captive aquarium footprint has been validated.',
    originAndHabitat: 'Northern Australia, from Dampier in Western Australia to Brisbane in Queensland. Occupies very shallow estuarine tidal rivers, mangrove creeks and muddy tide pools, often among mangrove roots, logs and leaf litter.',
    waterAndStability: 'FishBase lists brackish and marine environments. No verified captive SG, temperature, pH, GH, KH or TDS target was found.',
    flowOxygenSubstrate: 'Provide shallow sheltered margins, fine sand/mud, mangrove-root-like cover and leaf litter. Maintain clean oxygenated water and secure cover.',
    socialBehaviour: 'The 2021 species description provides habitat and diagnostic data but no established aquarium group-size or aggression protocol.',
    dietAndHealth: 'A species-specific captive diet was not verified. Small benthic invertebrates are cautious trial foods only.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and ornamental availability are not established.',
    breeding: 'Species-specific reproductive behaviour, egg care and fry development remain unverified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Its tiny size and narrow shallow-estuary habitat are known, but captive husbandry and compatibility have not been demonstrated.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Pseudogobius aquilonius', url: 'https://fishbase.my/FieldGuide/FieldGuideSummary.php?GenusName=Pseudogobius&SpeciesName=aquilonius&pda=1&sps=' }
    ]
  }, feeding('No species-specific captive diet was verified; tiny live or frozen invertebrates are cautious trial foods only.', 'Offer very small foods close to mangrove-root and substrate refuges.', 'Avoid larger fish and fast feeders; compatibility remains unassessed.')),
  'stenogobius-genivittatus': profile({
    id: 'stenogobius-genivittatus', reviewedOn: '2026-12-29',
    identification: 'Chinstripe Goby — Stenogobius genivittatus (Valenciennes, 1837), family Gobiidae. Retain the species-level identity; do not confuse it with other Stenogobius species.',
    adultSizeAndFootprint: 'FishBase reports up to 18 cm standard length. This is a much larger goby than the small mangrove species in this batch; no validated aquarium minimum was located.',
    originAndHabitat: 'Indo-West Pacific from the east African coast and offshore islands through Indonesia and the western Pacific. Adults occur inshore and enter brackish and freshwater along upper tidal river zones.',
    waterAndStability: 'Naturally amphidromous: larvae spend time in marine plankton and juveniles recruit into freshwater streams. Field occurrence does not establish a captive salinity schedule.',
    flowOxygenSubstrate: 'Provide a broad benthic footprint, secure cover and stable substrate, with oxygenated water. Avoid small tanks and exposed unstable décor.',
    socialBehaviour: 'Species-specific aquarium social behaviour and group requirements are not established.',
    dietAndHealth: 'FishBase records mixed catches but does not provide a verified captive diet. As a larger goby, prey size and predation risk require careful assessment; prepared-food acceptance is unknown.',
    lifespanGrowthSourcing: 'Captive lifespan and aquarium trade supply are not established.',
    breeding: 'A benthic spawner. Marine planktonic larval development and later juvenile recruitment into freshwater streams are documented; a captive breeding or larval-rearing protocol was not verified.',
    communitySuitability: { verdict: 'No', reason: 'At up to 18 cm standard length with incomplete captive feeding and compatibility data, it is not appropriate for routine small community aquariums.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase — Stenogobius genivittatus', url: 'https://www.fishbase.org/summary/9997' },
      { label: 'FishBase species account — Stenogobius genivittatus', url: 'https://www.fishbase.org/summary/Stenogobius-genivittatus.html' }
    ]
  }, feeding('Captive foods are unverified. Do not assume a generic goby diet; any trial should use appropriately sized meaty foods and confirm acceptance.', 'Benthic forager; offer food near the substrate and monitor for predation or food refusal.', 'Do not house with small fish or ornamental crustaceans until predation risk and feeding behaviour are known.')),
  'redigobius-bikolanus': profile({
    id: 'redigobius-bikolanus', reviewedOn: '2026-12-29',
    identification: 'Speckled Goby — Redigobius bikolanus (Herre, 1927), family Gobiidae. FishBase notes that the bikolanus species group is under taxonomic revision; locality and specimen identity should be retained and not over-interpreted.',
    adultSizeAndFootprint: 'FishBase reports up to 4.9 cm total length. No validated aquarium footprint was found.',
    originAndHabitat: 'Broadly reported from the western tropical Pacific and parts of the Indian Ocean, including a South African record as far south as Coffee Bay. Recorded in brackish estuaries, tidal creeks, mangroves and lower freshwater streams.',
    waterAndStability: 'Naturally cross-salinity and amphidromous. The genus-group taxonomic revision means local records should not automatically be assumed to represent the same population-level identity.',
    flowOxygenSubstrate: 'Provide sheltered shallow benthic habitat with fine substrate, mangrove-root or rock cover and stable oxygenation.',
    socialBehaviour: 'Species-specific captive group size and territoriality are not adequately documented.',
    dietAndHealth: 'Species-specific diet and captive feeding response remain insufficiently documented; use small invertebrates only as cautious trial foods.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and aquarium trade supply are unknown. The taxonomic revision is a material sourcing and identity caution.',
    breeding: 'Species-specific captive spawning and fry-rearing evidence was not verified. Amphidromous life history means larval ecology should not be guessed from adult habitat alone.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Small size and broad habitat records are documented, but the species group is under revision and captive compatibility evidence is inadequate.' },
    southAfricaLegal: legal,
    unresolved: [...commonUnknowns, 'Confirm whether South African Redigobius records belong to the current R. bikolanus concept after taxonomic revision.'],
    sources: [
      { label: 'FishBase Field Guide — Redigobius bikolanus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=540&genusname=Redigobius&speciesname=bikolanus' }
    ]
  }, feeding('Species-specific captive diet is unresolved; small benthic invertebrates are cautious trial foods only.', 'Offer small foods close to cover and confirm individual feeding.', 'Avoid larger predators and strong competitors; compatibility remains unassessed.')),
  'redigobius-balteatus': profile({
    id: 'redigobius-balteatus', reviewedOn: '2026-12-29',
    identification: 'Rhinohorn Goby — Redigobius balteatus (Herre, 1935), family Gobiidae. Also written Rhino-horn Goby. Identify by its diagnostic dark cheek band and dorsal-fin markings; do not infer identity from common name alone.',
    adultSizeAndFootprint: 'FishBase reports up to 3.8 cm standard length. No validated aquarium minimum was located.',
    originAndHabitat: 'Indo-West Pacific and western Indian Ocean records include quiet mangrove estuaries, coastal lakes and lower reaches of freshwater streams.',
    waterAndStability: 'Naturally recorded in brackish, freshwater and marine environments. A field hardness record is not a captive chemistry target; species-specific aquarium salinity is unresolved.',
    flowOxygenSubstrate: 'Provide shallow, sheltered benthic areas with fine substrate, roots or rock cover and stable oxygenation.',
    socialBehaviour: 'Captive group size, pairing and territoriality are not sufficiently documented.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance remain unknown; trial small invertebrate foods cautiously.',
    lifespanGrowthSourcing: 'Captive lifespan, growth and aquarium trade availability are not established.',
    breeding: 'Species-specific spawning, parental care and fry protocol were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Small size and estuarine habitat are known, but captive care and compatibility evidence remain insufficient.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Redigobius balteatus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=360&genusname=Redigobius&speciesname=balteatus' },
      { label: 'FishBase — Redigobius balteatus', url: 'https://www.fishbase.org/summary/Redigobius-balteatus' }
    ]
  }, feeding('Species-specific diet is unresolved; small live or frozen invertebrates are cautious trial foods only.', 'Offer food close to sheltered benthic habitat and observe intake.', 'Avoid large predators and competitive tankmates; compatibility is not assessed.')),
  'redigobius-chrysosoma': profile({
    id: 'redigobius-chrysosoma', reviewedOn: '2026-12-29',
    identification: 'Spotfin Goby — Redigobius chrysosoma (Bleeker, 1875), family Gobiidae. Retain the species-level identity and distinguish it from other small Redigobius gobies.',
    adultSizeAndFootprint: 'FishBase reports up to 4.9 cm total length. No validated minimum aquarium footprint was found.',
    originAndHabitat: 'Indonesia, Philippines, New Guinea and Australia, with a report from New Caledonia. Recorded in brackish mangrove estuaries and lower reaches of freshwater streams.',
    waterAndStability: 'Natural records support freshwater and brackish occurrence. No validated captive salinity or full water-chemistry target was found.',
    flowOxygenSubstrate: 'Provide sheltered shallow margins with fine substrate, roots and cover; maintain stable, clean, oxygenated water.',
    socialBehaviour: 'No reliable captive group-size or aggression threshold was located.',
    dietAndHealth: 'Species-specific feeding ecology in captivity is not established; small benthic invertebrates are cautious trial foods only.',
    lifespanGrowthSourcing: 'Captive lifespan and trade availability remain unknown.',
    breeding: 'A species-specific captive spawning and fry-rearing protocol was not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The small adult size and estuarine/freshwater habitats are documented, but compatibility and captive diet evidence are insufficient.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Redigobius chrysosoma', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Redigobius&pda=1&print=&speciesname=chrysosoma' },
      { label: 'Fishes of Australia — Spotfin Goby', url: 'https://fishesofaustralia.net.au/Home/species/155' }
    ]
  }, feeding('No verified captive diet; small benthic invertebrates may be tested cautiously while monitoring intake.', 'Offer small foods around root and substrate cover.', 'Avoid larger fish and competitive feeders until the species-specific diet is established.')),
  'ambassis-buruensis': profile({
    id: 'ambassis-buruensis', reviewedOn: '2026-12-29',
    identification: 'Buru Glass Perchlet — Ambassis buruensis Bleeker, 1856, family Ambassidae. Distinguish from Commerson’s Glassy and other Ambassis species by its accepted scientific identity.',
    adultSizeAndFootprint: 'FishBase reports up to 8.2 cm total length. No validated aquarium footprint was located.',
    originAndHabitat: 'Western Pacific, including Buru, Sumatra, Java, Bali, Sulawesi and the Moluccas. Adults occur in brackish mangrove estuaries and lower reaches of freshwater streams.',
    waterAndStability: 'Naturally recorded in freshwater and brackish environments. FishBase temperature records are environmental data, not a complete aquarium target; captive salinity and chemistry remain unknown.',
    flowOxygenSubstrate: 'Provide open swimming space with sheltered margins and stable, oxygenated water; species-specific flow and substrate needs remain unresolved.',
    socialBehaviour: 'Natural schooling or group-size requirements are not sufficiently established for aquarium use.',
    dietAndHealth: 'FishBase suggests small insects, crustaceans and other invertebrates. Prepared-food acceptance and complete captive diet are unverified.',
    lifespanGrowthSourcing: 'Captive lifespan and ornamental trade availability are not established; FishBase notes it is not commonly seen in markets.',
    breeding: 'Species-specific captive spawning, egg care and fry-rearing data were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural estuarine occurrence and adult size are documented, but captive social, feeding and compatibility data are inadequate.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Ambassis buruensis', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=360&genusname=Ambassis&speciesname=buruensis' },
      { label: 'FishBase — Ambassis buruensis', url: 'https://fishbase.org/summary/SpeciesSummary.php?id=11783&lang=English' }
    ]
  }, feeding('FishBase suggests small insects, crustaceans and other invertebrates; prepared-food acceptance is unknown.', 'Offer small foods in the water column and observe whether the fish feeds mid-water or near the bottom.', 'Avoid large predators and ensure the fish is not outcompeted at feeding time.')),
  'ambassis-urotaenia': profile({
    id: 'ambassis-urotaenia', reviewedOn: '2026-12-29',
    identification: 'Banded-tail Glassy Perchlet — Ambassis urotaenia Bleeker, 1852, family Ambassidae. Do not confuse with Flag-tailed Glass Perchlet (A. miops); FishBase notes diagnostic body and fin differences.',
    adultSizeAndFootprint: 'FishBase reports up to 14 cm total length. No validated minimum aquarium footprint was found; plan for a larger active mid-water fish, not a nano aquarium.',
    originAndHabitat: 'Indo-Pacific from East Africa to the Philippines, Fiji and Caroline Islands, north to Japan. Common in brackish water near river mouths, where it occurs in schools; it also enters upper streams.',
    waterAndStability: 'FishBase describes the species as mainly marine but entering rivers and brackish river-mouth habitats. Natural occurrence is not a captive salinity schedule.',
    flowOxygenSubstrate: 'Provide open swimming space, secure cover and stable, well-oxygenated water; exact flow and chemistry needs remain unknown.',
    socialBehaviour: 'Schools are reported in brackish river-mouth habitat. Captive group size, shoaling stability and conspecific aggression remain unverified.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance remain unresolved; do not assume all glass perchlets accept flakes.',
    lifespanGrowthSourcing: 'Captive lifespan, growth curve and aquarium sourcing are not established.',
    breeding: 'Natural reproduction details and captive egg/larval care were not sufficiently verified. Do not infer a captive breeding method from related Ambassis species.',
    communitySuitability: { verdict: 'No', reason: 'The species reaches about 14 cm total length and its adult marine/estuarine life history and captive needs are unresolved; it is not a routine small community fish.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Ambassis urotaenia', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=156A&genusname=Ambassis&speciesname=urotaenia' }
    ]
  }, feeding('Captive diet is not established; offer appropriately sized small invertebrate and meaty foods only as monitored trials.', 'Mid-water schooling species in nature; observe whether food is taken in open water.', 'Small fish and fry may be at risk; avoid community claims until predation and food access are known.')),
  'ambassis-miops': profile({
    id: 'ambassis-miops', reviewedOn: '2026-12-29',
    identification: 'Flag-tailed Glass Perchlet — Ambassis miops Günther, 1872, family Ambassidae. FishBase distinguishes it from A. urotaenia by its larger eye and more rounded snout.',
    adultSizeAndFootprint: 'FishBase reports up to 10.3 cm total length; another diagnosis notes specimens around 8 cm. Retain the reported measurement distinction.',
    originAndHabitat: 'Indo-Pacific. Adults inhabit clear flowing creeks usually within about 20 km of the sea and are also found in brackish waters, mangrove river mouths, stagnant freshwater and coastal areas.',
    waterAndStability: 'Naturally cross-salinity with a probable marine larval phase. No validated captive salinity or full water-chemistry target was found.',
    flowOxygenSubstrate: 'Provide open swimming space and stable oxygenated water; some natural habitats are clear flowing creeks, but a captive flow rate is not established.',
    socialBehaviour: 'Individuals aggregate along vegetated stream margins in some field observations. Captive group size and social behaviour remain unverified.',
    dietAndHealth: 'A species-specific captive diet and prepared-food acceptance were not established in the sources reviewed.',
    lifespanGrowthSourcing: 'Captive lifespan and aquarium trade availability are unknown.',
    breeding: 'A marine larval stage is inferred from broad distribution; captive spawning and larval-rearing protocols were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural habitat and adult size are documented, but captive diet, group needs and compatibility remain unknown.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Ambassis miops', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=miops&print=&sps=' },
      { label: 'FishBase — Ambassis miops', url: 'https://www.fishbase.org/summary/9234' }
    ]
  }, feeding('Species-specific captive diet is unresolved; small crustaceans and other invertebrates are cautious trial foods only.', 'Observe feeding in open water and near vegetated margins; no captive feeding method is confirmed.', 'Avoid small vulnerable tankmates and strong feeding competitors until compatibility is established.')),
  'exyrias-puntang': profile({
    id: 'exyrias-puntang', reviewedOn: '2026-12-29',
    identification: 'Puntang Goby — Exyrias puntang (Bleeker, 1851), family Gobiidae. Also called Silver-spotted Goby. Distinguish it from other Exyrias species by diagnostic markings and meristics.',
    adultSizeAndFootprint: 'FishBase reports up to 16.2 cm total length. No validated aquarium footprint was found; it is not a nano or routine small-community fish.',
    originAndHabitat: 'Western Pacific from the Andaman Islands to Vanuatu, north to Japan and south to New Caledonia. Occurs on muddy bottoms of shallow turbid marine-to-brackish inlets, estuaries, mangroves, silty lagoons and brackish lakes.',
    waterAndStability: 'Naturally brackish and marine. No species-specific captive SG, temperature, pH, GH, KH or TDS target was verified.',
    flowOxygenSubstrate: 'Provide a broad soft muddy-sand benthic area and secure shelters; maintain oxygenation without excessive disturbance of fine substrate.',
    socialBehaviour: 'FishBase records solitary individuals or groups. Aquarium group size and territoriality are not established.',
    dietAndHealth: 'Species-specific captive diet is not sufficiently documented. Its benthic habitat suggests small invertebrate foods may be trialled cautiously, but a complete captive ration is unknown.',
    lifespanGrowthSourcing: 'Captive lifespan and aquarium trade supply are not established.',
    breeding: 'Species-specific spawning, parental care and larval development were not verified.',
    communitySuitability: { verdict: 'No', reason: 'At up to 16.2 cm total length with unresolved captive diet and compatibility, it is not suitable for routine small community aquariums.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Exyrias puntang', url: 'https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Exyrias&SpeciesName=puntang&print=&sps=' },
      { label: 'Fishes of Australia — Puntang Goby', url: 'https://fishesofaustralia.net.au/Home/species/115' }
    ]
  }, feeding('Captive diet is unresolved; appropriately sized benthic invertebrates are cautious trial foods only.', 'Bottom-oriented fish from muddy habitats; offer food on the substrate and monitor ingestion.', 'Avoid small fish, shrimp and other vulnerable bottom-dwellers; compatibility is not established.')),
  'ambassis-interrupta': profile({
    id: 'ambassis-interrupta', reviewedOn: '2026-12-29',
    identification: 'Long-spined Glass Perchlet — Ambassis interrupta Bleeker, 1853, family Ambassidae. The very long second spine of the first dorsal fin is a useful diagnostic feature; do not confuse it with other Ambassis glassfishes.',
    adultSizeAndFootprint: 'FishBase reports up to 12 cm total length and up to 12 g. No validated aquarium footprint is available.',
    originAndHabitat: 'Indo-Australian Archipelago, including Indonesia, Philippines, Borneo, Java, New Guinea, Vanuatu, New Caledonia and northern Australia. Recorded in brackish mangrove, estuarine and freshwater-stream habitats, usually within about 20 km of the sea.',
    waterAndStability: 'Field records include 28–32°C and freshwater-to-brackish habitats, but these are observations rather than captive targets. The species is also described as a predominantly marine or estuarine spawner.',
    flowOxygenSubstrate: 'Provide open swimming space, sheltered margins and stable oxygenated water. Exact captive flow, substrate and chemistry targets remain unverified.',
    socialBehaviour: 'FishBase reports schools and mainly diurnal activity. Aquarium group size and social behaviour require confirmation.',
    dietAndHealth: 'Species-specific captive diet and prepared-food acceptance were not verified.',
    lifespanGrowthSourcing: 'Captive lifespan and ornamental trade availability are unknown.',
    breeding: 'A non-obligate plant spawner; natural spawning is described as predominantly marine or estuarine. Captive spawning and fry-rearing methods were not verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Schooling and moderate adult size are documented, but captive salinity, group size, diet and breeding requirements need specialist confirmation before any community placement.' },
    southAfricaLegal: legal,
    unresolved: commonUnknowns,
    sources: [
      { label: 'FishBase Field Guide — Ambassis interrupta', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=598&genusname=Ambassis&speciesname=interrupta' },
      { label: 'FishBase — Ambassis interrupta biology and reproduction', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=5153' }
    ]
  }, feeding('Species-specific captive diet is unresolved; small invertebrates and other suitably sized meaty foods are cautious trial options.', 'Mainly diurnal and schooling in field records; observe mid-water food capture and individual intake.', 'Keep with appropriately sized, peaceful fish only after salinity and predation risks are established.'))
};
