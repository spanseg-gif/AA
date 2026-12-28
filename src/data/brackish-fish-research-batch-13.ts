import type { FishResearchProfile } from './fish-research-profiles';

const legal = "Current South African import, possession, collection, transport and trade requirements are unverified. Native occurrence does not grant collection permission. Do not collect protected or restricted fish or release aquarium fish.";
const noImage = "No exact-identity image with verified AA reuse permission has been cleared.";
type Draft = Omit<FishResearchProfile, 'status'>;
const feeding = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; use small observed meals and monitor body condition.',
  'Juvenile feeding frequency: No verified schedule; adjust prey size and meal frequency to growth and actual intake.',
  'Fry feeding frequency: No species-specific first-food schedule or interval verified.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific captive ration established; avoid uneaten food.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly and prevent organic waste accumulating.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced condition or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste or deteriorating water quality.'
];
const profile = (p: Draft, feed: string[]): FishResearchProfile => ({
  ...p, status: 'research-incomplete',
  appliedResearchNotes: [
    { section: '1. Fish identification', notes: [p.identification, p.originAndHabitat] },
    { section: '2. Physical characteristics', notes: [p.adultSizeAndFootprint, 'No unsupported sex-specific size difference is shown.'] },
    { section: '3. Aquarium size and environment', notes: [p.flowOxygenSubstrate, 'A validated minimum aquarium size is not available unless explicitly stated.'] },
    { section: '4. Water parameters', notes: [p.waterAndStability, 'Wild salinity records are not captive targets.'] },
    { section: '5. Substrate and aquarium layout', notes: [p.flowOxygenSubstrate] },
    { section: '6. Feeding and nutrition', notes: [p.dietAndHealth, ...feed] },
    { section: '7. Behaviour and temperament', notes: [p.socialBehaviour] },
    { section: '8. Tankmates and compatibility', notes: [p.communitySuitability.reason] },
    { section: '9. Breeding and reproduction', notes: [p.breeding] },
    { section: '10. Health and common problems', notes: ['Species-specific captive disease patterns and medication sensitivities are not established. Quarantine responsibly sourced fish and maintain stable, filtered water.'] },
    { section: '11. Special considerations', notes: [p.southAfricaLegal, noImage] },
    { section: '12. Overall care assessment', notes: ['Research-incomplete educational record; not a completed care profile or stocking approval.', p.communitySuitability.reason] }
  ]
});

export const BRACKISH_FISH_RESEARCH_BATCH_13: Record<string, FishResearchProfile> = {
  'planiliza-subviridis': profile({
    id: 'planiliza-subviridis', reviewedOn: '2026-12-28',
    identification: 'Greenback Mullet — Planiliza subviridis (Valenciennes, 1836), family Mugilidae. Liza subviridis is a historical combination, not a separate species.',
    adultSizeAndFootprint: 'Maximum reported size about 40 cm standard length. No validated home-aquarium minimum footprint or captive growth curve found.',
    originAndHabitat: 'Indo-West Pacific, from the Persian Gulf and Red Sea south to Natal, South Africa, and east to the Pacific. Schools in shallow coastal water and enters lagoons, estuaries and freshwater to feed; juveniles may use mangroves.',
    waterAndStability: 'Freshwater, brackish and marine occurrence is recorded, with a catadromous life history. These are natural records, not a captive salinity schedule. Aquarium temperature, pH, GH, KH and TDS targets remain unverified.',
    flowOxygenSubstrate: 'Shallow coastal and estuarine bottom-feeder. A large open swimming area, stable oxygenation and effective filtration are necessary; exact captive current and substrate requirements are unresolved.',
    socialBehaviour: 'Forms schools in shallow coastal water. Captive group size and conspecific aggression thresholds are not established.',
    dietAndHealth: 'Feeds on small algae, diatoms and benthic detrital material taken with sand or mud; fry also consume zooplankton. Captive diet balance and prepared-food acceptance remain unverified.',
    lifespanGrowthSourcing: 'Maximum reported size about 40 cm SL. Captive lifespan, aquarium growth and reliable captive-bred availability are unknown.',
    breeding: 'Oviparous with pelagic, non-adhesive eggs; spawning is reported at sea. No captive spawning or larval-rearing protocol verified.',
    communitySuitability: { verdict: 'No', reason: 'A mobile schooling mullet with a large adult size and coastal-to-estuarine life history. Long-term space, group and feeding needs are not established for ordinary home aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify current generic placement and historical Liza combination.', 'Establish adult group size and aquarium footprint.', 'Verify captive water targets and salinity-transition needs.', 'Confirm balanced captive diet and prepared-food acceptance.', 'Research captive spawning and larval first foods.', 'Verify South African sourcing and collection requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Planiliza subviridis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Planiliza&speciesname=subviridis' },
      { label: 'FishBase — Planiliza subviridis', url: 'https://www.fishbase.org/summary/4819' }
    ]
  }, feeding('Small algae, diatoms and benthic detritus are documented wild foods; fry consume zooplankton. Complete captive nutrition is not established.', 'Benthic grazer taking material with sand or mud; captive feeding position and prepared-food acceptance need confirmation.', 'A schooling species; ensure all fish can reach food without crowding, but do not invent a minimum group size.')),
  'lutjanus-argentimaculatus': profile({
    id: 'lutjanus-argentimaculatus', reviewedOn: '2026-12-28',
    identification: 'Mangrove Red Snapper — Lutjanus argentimaculatus (Forsskål, 1775), family Lutjanidae. Mangrove Jack is another common name for this same species.',
    adultSizeAndFootprint: 'Reported maximum sizes differ: FishBase field-guide data reach about 150 cm TL, while another regional summary reports 104 cm TL. It is an exceptionally large predator.',
    originAndHabitat: 'Indo-West Pacific from East Africa to the western Pacific. Juveniles and young adults use mangrove estuaries, tidal creeks and lower freshwater streams; adults commonly occupy coral reefs and move offshore.',
    waterAndStability: 'Euryhaline across freshwater, brackish and marine habitats, but life stage matters: estuarine/lower-river use is especially documented for juveniles; adults are marine reef fish. No universal captive salinity transition schedule is established.',
    flowOxygenSubstrate: 'Natural habitats include mangrove roots, tidal creeks, soft bottoms and reef shelters. Adults require exceptional swimming space, strong filtration, oxygenation and secure cover; no home-aquarium minimum is defensible.',
    socialBehaviour: 'Mainly nocturnal predator. Adults may occur in reef groups, but captive group size and safe conspecific arrangements are not established.',
    dietAndHealth: 'Carnivorous predator feeding mainly on fishes and crustaceans. Small tankmates and ornamental invertebrates are prey risks.',
    lifespanGrowthSourcing: 'Maximum age up to 31 years is reported in a regional source. Captive lifespan and aquarium growth are not established.',
    breeding: 'Adult reproduction is associated with marine habitat; a species-specific captive spawning, egg and larval protocol was not verified.',
    communitySuitability: { verdict: 'No', reason: 'An exceptionally large, nocturnal fish-eating snapper. Juvenile estuary use must not be mistaken for a small or permanently brackish adult aquarium requirement.' },
    southAfricaLegal: legal,
    unresolved: ['Reconcile regional maximum-size records.', 'Establish life-stage-specific captive salinity and transition requirements.', 'No realistic home-aquarium footprint or filtration specification verified.', 'Confirm captive feeding schedule and nutrition.', 'Research captive breeding and larval development.', 'Verify South African import and trade requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Lutjanus argentimaculatus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=I16&genusname=Lutjanus&speciesname=argentimaculatus' },
      { label: 'FishBase ecology — Lutjanus argentimaculatus', url: 'https://www.fishbase.org/Ecology/Lutjanus_argentimaculatus' },
      { label: 'FishBase summary — Lutjanus argentimaculatus', url: 'https://www.fishbase.org/summary/1407' }
    ]
  }, feeding('Fish and crustaceans are the documented main prey. Captive food choice and nutritional balance require specialist confirmation.', 'Nocturnal predator; offer appropriately sized meaty foods and confirm consumption.', 'Small fish, shrimp and other crustaceans may be eaten; not suitable for ordinary community feeding arrangements.')),
  'mystus-gulio': profile({
    id: 'mystus-gulio', reviewedOn: '2026-12-28',
    identification: 'Long-whiskered Catfish — Mystus gulio (Hamilton, 1822), family Bagridae. Long Whiskers Catfish and Nona Tengra are common-name variants.',
    adultSizeAndFootprint: 'Maximum reported length about 46 cm TL. A suitable home-aquarium footprint has not been verified.',
    originAndHabitat: 'South Asian and Southeast Asian fish recorded from India through the eastern Indian Ocean region to Indonesia and Viet Nam. Primarily brackish, but also enters freshwater; freshwater adults occur mainly in larger rivers and streams over mud or clay.',
    waterAndStability: 'Brackish is a primary natural habitat, with freshwater occurrence also documented. No species-specific captive temperature, pH, hardness or salinity target verified; hatchery conditions are not universal aquarium targets.',
    flowOxygenSubstrate: 'Larger freshwater habitats with mud or clay substrate are recorded. Provide broad bottom area, robust filtration and oxygenation; current, shelter and aquarium substrate prescriptions remain unresolved.',
    socialBehaviour: 'Schools of approximately 10–25 and daytime activity are reported. Captive group compatibility and the space needed for a school are not established.',
    dietAndHealth: 'Species-specific wild diet proportions and ornamental captive diet guidance remain limited. Hatchery production demonstrates controlled broodstock and larval rearing, not a complete home-aquarium feeding standard.',
    lifespanGrowthSourcing: 'Maximum reported length about 46 cm TL. Captive lifespan and growth curve are unknown. Fisheries/aquaculture use does not prove ornamental stock is captive-bred.',
    breeding: 'Oviparous; distinct pairing is reported. Hatchery seed-production methods report fecundity around 25,000–50,000 eggs. Broodfish may consume eggs, so hatchery protocols separate broodfish or eggs; this is not a home-aquarium protocol.',
    communitySuitability: { verdict: 'No', reason: 'A large brackish-water catfish that forms schools and may reach about 46 cm TL. Group footprint and long-term captive needs are not established for ordinary home aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify species-specific captive temperature, pH, hardness and salinity.', 'Establish adult aquarium footprint and practical group size.', 'Confirm natural diet and balanced captive feeding plan.', 'Distinguish hatchery-induced spawning from spontaneous aquarium breeding.', 'Verify egg incubation, fry first foods and juvenile growth.', 'Check South African import and possession requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Mystus gulio', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=356&genusname=Mystus&speciesname=gulio' },
      { label: 'ICAR-CIBA — Long Whiskers Catfish seed production', url: 'https://www.ciba.res.in/wp-content/uploads/2020/07/Catfish.pdf' }
    ]
  }, feeding('No complete species-specific ornamental diet was established in reviewed sources. Do not invent a food list or assume generic catfish foods are sufficient.', 'Bottom-associated catfish; offer suitable sinking foods only after confirming acceptance and nutritional adequacy.', 'A schooling species in nature; feeding space and competition in a home community aquarium are unresolved.')),
  'anableps-anableps': profile({
    id: 'anableps-anableps', reviewedOn: '2026-12-28',
    identification: 'Largescale Four-eyes — Anableps anableps (Linnaeus, 1758), family Anablepidae. Its divided eye has separate aerial and aquatic optical regions.',
    adultSizeAndFootprint: 'Maximum reported length about 30 cm TL. Specialist guidance recommends a very large, long, shallow aquarium with substantial surface area; one recommendation is about 150 × 45 cm base for at least six fish, not a universal minimum.',
    originAndHabitat: 'Northern South America from Trinidad and Venezuela to the Amazon delta. FishBase describes it as mainly freshwater with occasional brackish lagoon and mangrove occurrence; it uses tidal mudflats and may remain on exposed mud at low tide.',
    waterAndStability: 'Natural freshwater and brackish records are documented. Sources differ in emphasis: field summaries say mainly freshwater with occasional brackish occurrence, while aquarium specialists focus on brackish mangrove conditions. Do not prescribe one salinity for all populations.',
    flowOxygenSubstrate: 'Surface-oriented fish needing a large water surface, shallow depth and open swimming margins. Secure the aquarium against jumping; provide a shallow margin only in a suitably designed enclosure.',
    socialBehaviour: 'Travels in schools. Specialist aquarium guidance recommends a group; exact sex ratio and long-term captive social thresholds are not established.',
    dietAndHealth: 'Feeds on insects, other invertebrates, mud-surface diatoms and small fishes. Surface feeding access and suitable insect-sized foods are important.',
    lifespanGrowthSourcing: 'Maximum reported length about 30 cm TL. Captive lifespan and growth curve are not established.',
    breeding: 'Viviparous, producing fully formed young. Specialist guidance reports gestation around 12 weeks, but birth complications and juvenile survival can be problematic.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a specialist, very large, shallow aquarium with broad surface area and a compatible group. Small fish may be eaten; a typical deep community tank is unsuitable.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm population-specific captive salinity and temperature.', 'Validate minimum tank length, surface area and shallow-water layout.', 'Establish group composition and sex ratio.', 'Confirm captive diet and juvenile nutrition.', 'Research gestation complications and safe fry rearing.', 'Verify South African import requirements and responsible sourcing.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Anableps anableps', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=862&genusname=Anableps&speciesname=anableps' },
      { label: 'Seriously Fish — Anableps anableps', url: 'https://www.seriouslyfish.com/species/anableps-anableps/' },
      { label: 'FishBase summary — Anableps anableps', url: 'https://www.fishbase.org/summary/7379' }
    ]
  }, feeding('Insects, aquatic invertebrates, diatoms and small fish are recorded natural foods. Use appropriately sized insect and invertebrate foods; dry-food acceptance is unverified.', 'Surface and mud-edge feeder; deliver food where the fish can reach it without competition.', 'Small fish may be prey; keep feeding access open for the whole group and avoid aggressive surface feeders.')),
  'sarotherodon-melanotheron': profile({
    id: 'sarotherodon-melanotheron', reviewedOn: '2026-12-28',
    identification: 'Blackchin Tilapia — Sarotherodon melanotheron Rüppell, 1852, family Cichlidae. Several geographic subspecies are recognised; do not assume identical breeding behaviour across populations.',
    adultSizeAndFootprint: 'Maximum reported size about 28 cm SL. A large aquarium footprint is required for adults and breeding territories; no validated home minimum established.',
    originAndHabitat: 'West African species from Mauritania to Cameroon, especially abundant in mangrove zones, brackish lagoons and estuaries. It also enters freshwater and is recorded in saline water; introduced populations occur outside its native range.',
    waterAndStability: 'Naturally euryhaline, with freshwater, brackish and marine records and reported high-salinity tolerance. These records do not define a captive salinity target. Maintain stability and avoid abrupt changes.',
    flowOxygenSubstrate: 'Shallow-water fish of lagoons, estuaries and mangrove margins. Sand or fine gravel suits reported pit-nesting behaviour; provide robust filtration, open swimming room and separate retreats.',
    socialBehaviour: 'Forms schools outside breeding periods. Breeding pairs become territorial, especially males around nests. Small fish may be eaten.',
    dietAndHealth: 'Feeds on aufwuchs and detritus, as well as bivalves and zooplankton. Captive feeding should be varied and not rely on a single vegetable or protein food.',
    lifespanGrowthSourcing: 'Maximum reported size about 28 cm SL. Captive lifespan and population-specific growth are not established. Confirm subspecies and provenance because reproductive behaviour can differ.',
    breeding: 'Paternal mouthbrooding is described for the nominate form: the female initiates courtship and pit excavation, eggs are laid and fertilised in the pit, then the male takes the brood into his mouth. Some recognised subspecies are reported as maternal mouthbrooders; do not generalise one parental role.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a large, species-focused brackish or euryhaline system with room for breeding territories. Adults become territorial and may eat small tankmates.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm the subspecies or geographic population in trade.', 'Verify captive temperature, pH, hardness and appropriate salinity for that population.', 'Establish adult group size and aquarium footprint.', 'Confirm long-term nutritional balance and feeding frequency.', 'Verify paternal versus maternal mouthbrooding in the traded population.', 'Check South African import, possession and biosecurity requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Sarotherodon melanotheron', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=288&genusname=Sarotherodon&speciesname=melanotheron' },
      { label: 'FishBase ecology — Sarotherodon melanotheron', url: 'https://www.fishbase.se/Ecology/Sarotherodon_melanotheron' },
      { label: 'Seriously Fish — Sarotherodon melanotheron melanotheron', url: 'https://www.seriouslyfish.com/species/sarotherodon-melanotheron-melanotheron' }
    ]
  }, feeding('Aufwuchs, detritus, bivalves and zooplankton are documented foods. Offer varied omnivore foods with vegetable, algal and invertebrate components.', 'Picks up and swallows bites from surfaces and substrate; spread food across the aquarium.', 'Breeding adults become territorial and small fish may be eaten; use multiple feeding points and avoid small tankmates.')),
  'lithognathus-lithognathus': profile({
    id: 'lithognathus-lithognathus', reviewedOn: '2026-12-28',
    identification: 'White Steenbras — Lithognathus lithognathus (Cuvier, 1829), family Sparidae. South African endemic with a strongly life-stage-dependent estuary and marine distribution.',
    adultSizeAndFootprint: 'Large, slow-growing fish. Aquarium and regional sources report around 1 m TL; one FishBase field-guide entry gives a higher 2 m TL maximum, so the published maximum-size conflict remains unresolved.',
    originAndHabitat: 'Endemic to South Africa from the Orange River mouth to KwaZulu-Natal. Small juveniles depend on estuarine nursery grounds; older juveniles use surf-zone habitat, while subadults and adults occupy inshore marine waters and migrate seasonally.',
    waterAndStability: 'Brackish estuary use is important during the juvenile nursery phase; adults are marine. Field salinity records are not a captive salinity schedule. Aquarium temperature, pH and hardness targets were not verified.',
    flowOxygenSubstrate: 'Uses sandy and mixed sand/rock shorelines, estuary nurseries and surf zones. Powerful and mobile, requiring exceptional open-water space and oxygenation; a home-aquarium footprint is not established.',
    socialBehaviour: 'Often relatively solitary outside seasonal movements; adults can aggregate during migration and spawning. Captive social needs are unknown.',
    dietAndHealth: 'Benthic invertebrate feeder; reported prey include worms, crabs, shrimp and molluscs.',
    lifespanGrowthSourcing: 'Slow-growing and long-lived, with late maturity. South African and global sources assess the species as Endangered; captive lifespan and sustainable aquarium sourcing are not established.',
    breeding: 'Spawns at sea, with a localised late-winter period reported along the Transkei and Eastern Cape coasts. Small juveniles enter estuarine nurseries mainly in spring; no captive spawning protocol verified.',
    communitySuitability: { verdict: 'No', reason: 'An Endangered South African fish that grows very large, migrates between estuaries and sea, and has obligatory estuarine juvenile habitat. Not a home-aquarium or routine community species.' },
    southAfricaLegal: 'Assessed as Endangered in South African and global sources. Current collection, possession, sale and transport rules must be checked with competent authorities; do not collect or recommend wild specimens.',
    unresolved: ['Resolve the 1 m versus 2 m maximum-length discrepancy.', 'Verify adult marine and juvenile estuarine temperature and salinity.', 'Establish lawful captive-bred supply; do not assume wild specimens are available.', 'Confirm captive diet, lifespan and disease sensitivities.', 'No captive egg incubation or larval-rearing protocol verified.', 'Confirm current South African legal protections and permits.', noImage],
    sources: [
      { label: 'SANBI Red List assessment — White Steenbras', url: 'https://speciesstatus.sanbi.org/assessment/last-assessment/2896/' },
      { label: 'FishBase Field Guide — Lithognathus lithognathus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=516&genusname=Lithognathus&speciesname=lithognathus' },
      { label: 'Two Oceans Aquarium — White Steenbras', url: 'https://www.aquarium.co.za/animals/white-steenbras' },
      { label: 'Bennett 1993 — White Steenbras life history', url: 'https://www.tandfonline.com/doi/abs/10.2989/025776193784287257' }
    ]
  }, feeding('Worms, crabs, shrimp and molluscs are documented benthic prey. Captive diet and prepared-food acceptance are not established.', 'Bottom-feeding predator; no aquarium feeding method or schedule is validated.', 'Small fish and invertebrates may be prey; not suitable for a routine community aquarium.')),
  'diplodus-capensis': profile({
    id: 'diplodus-capensis', reviewedOn: '2026-12-28',
    identification: 'Blacktail — Diplodus capensis (Smith, 1844), family Sparidae. Regional common names include Dassie, Kolstert and Ntimla.',
    adultSizeAndFootprint: 'Maximum recorded length about 45 cm TL and 2.7 kg; maximum recorded age about 21 years. No aquarium minimum footprint established.',
    originAndHabitat: 'Southern African endemic with separate eastern and western populations. Adults occupy shallow rocky and sandy coastal habitat, mainly the surf zone; juveniles use intertidal pools, shallow reefs, sandy surf zones and estuary mouths.',
    waterAndStability: 'Marine adults and estuarine juvenile occurrence are documented. Estuary use is a nursery habitat, not evidence adults need permanent brackish water. No captive salinity-transition schedule or aquarium parameter range verified.',
    flowOxygenSubstrate: 'Adults associate with rocky and sandy coastal habitat; juveniles use shallow nursery grounds. Adult housing would require a large, high-oxygen marine aquarium with stable rockwork; no practical home footprint is validated.',
    socialBehaviour: 'Adults are highly resident. Wild spawning aggregations occur; captive group size and compatibility are not established.',
    dietAndHealth: 'Adults feed on algae, sea urchins, worms, anemones, limpets, mussels and other invertebrates. Juveniles feed mainly on small crustaceans and polychaetes.',
    lifespanGrowthSourcing: 'Maximum recorded age about 21 years. Captive lifespan and aquarium growth are unknown. South African legal and sourcing requirements require current confirmation.',
    breeding: 'Exhibits digynous hermaphroditism, with partial protandry in some males. Spawning occurs in reef aggregations; season varies by region. Do not infer a fixed male/female size difference.',
    communitySuitability: { verdict: 'No', reason: 'A coastal marine fish whose estuary presence is mainly juvenile nursery use. Adult size, reef/surf habitat and long-term space needs make it unsuitable for ordinary brackish aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify current taxonomic and population boundaries for eastern and western populations.', 'Confirm captive temperature, salinity, pH and hardness.', 'Establish adult footprint, group size and marine housing needs.', 'Confirm captive diet and prepared-food acceptance.', 'Research captive spawning, egg incubation and larval rearing.', 'Verify current South African collection and trade rules.', noImage],
    sources: [
      { label: 'SANBI Red List species account — Diplodus capensis', url: 'https://speciesstatus.sanbi.org/taxa/detail/2910/' },
      { label: 'SAAMBR ORI Fish Fact Sheet — Blacktail', url: 'https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Blacktail.pdf' }
    ]
  }, feeding('Adults consume algae and marine invertebrates; juveniles take small crustaceans and polychaetes. Captive diet proportions are unknown.', 'Forages over rock and hard substrate; provide varied food and do not rely on algae growth alone.', 'No safe community combination is established; juveniles and adults have different habitat and prey requirements.')),
  'hippocampus-capensis': profile({
    id: 'hippocampus-capensis', reviewedOn: '2026-12-28',
    identification: 'Knysna Seahorse — Hippocampus capensis Boulenger, 1900, family Syngnathidae. South African endemic and the only known seahorse species wholly dependent on estuarine habitat.',
    adultSizeAndFootprint: 'Maximum reported height about 12.1 cm; seahorse size is measured as height, not standard or total fish length. Adult height commonly reported around 5.3–11.2 cm.',
    originAndHabitat: 'Known from a very small number of Southern Cape estuaries, including Knysna, Swartvlei and Keurbooms. Lives among submerged vegetation, especially eelgrass, in shallow shoreline habitat.',
    waterAndStability: 'Reported salinity tolerance spans about 1–59 ppt, a broad physiological range rather than a recommended aquarium target. Estuarine-dependent; temperature stability is important, and mass mortality has been associated with water approaching 32°C.',
    flowOxygenSubstrate: 'Requires suitable holdfasts and submerged vegetation or equivalent stable structures. Provide gentle, oxygenated flow and safe attachment points; exact aquarium dimensions and filtration are not validated.',
    socialBehaviour: 'Slow-moving, camouflage-dependent seahorse. Captive social pairing, group size and tankmate compatibility require specialist management; avoid fast or aggressive tankmates.',
    dietAndHealth: 'Juveniles feed on very small zooplankton; adults take small crustaceans and fish larvae from plant surfaces and the water column. Suction feeding requires appropriately sized prey and frequent access.',
    lifespanGrowthSourcing: 'Endemic to a restricted South African range and assessed as Endangered. Listed in CITES Appendix II. Captive lifespan and sustainable captive-bred supply are not established.',
    breeding: 'Ovoviviparous. The male carries embryos in a brood pouch and gives birth to live young. Aquarium breeding has been reported, but this does not establish a safe or sustainable home-keeping protocol.',
    communitySuitability: { verdict: 'No', reason: 'An Endangered, range-restricted South African endemic with specialised live-prey feeding and sensitive estuarine habitat needs. Do not collect or recommend routine stocking.' },
    southAfricaLegal: 'Endangered and listed in CITES Appendix II. Historical South African sources describe permit-controlled protection; current national and provincial requirements must be confirmed before possession or movement. Do not collect or buy wild specimens.',
    unresolved: ['Verify current national and provincial protection and permit requirements.', 'Confirm lawful captive-bred sourcing and traceability.', 'Establish species-specific temperature range and safe salinity target.', 'Verify live-prey culture, feeding frequency and juvenile first foods.', 'Confirm aquarium dimensions, holdfast density, flow and oxygen needs.', 'Research captive disease risks and lifespan.', noImage],
    sources: [
      { label: 'SANBI — Knysna Seahorse', url: 'https://www.sanbi.org/animal-of-the-week/knysna-seahorse/' },
      { label: 'FishBase Field Guide — Hippocampus capensis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=710&genusname=Hippocampus&speciesname=capensis' },
      { label: 'IUCN Seahorse, Pipefish and Seadragon Specialist Group — Knysna Seahorse', url: 'https://www.iucn-seahorse.org/knysna' },
      { label: 'IUCN Seahorse Specialist Group — South African syngnathid legislation', url: 'https://iucn-seahorse.squarespace.com/s/South-African-Syngnathid-legislation-document-6e2d.pdf' }
    ]
  }, feeding('Tiny zooplankton for juveniles; adults consume small crustaceans and fish larvae. Live-prey availability and enrichment are critical; captive protocols need confirmation.', 'Suction-feeds from plant surfaces and the water column; deliver suitably small prey near holdfasts.', 'Avoid fast feeders and predators that outcompete or stress a slow, specialised live-prey feeder.')),
  'plotosus-lineatus': profile({
    id: 'plotosus-lineatus', reviewedOn: '2026-12-28',
    identification: 'Striped Eel Catfish — Plotosus lineatus (Thunberg, 1787), family Plotosidae. Also called Striped Catfish or Marine Catfish; distinct from Grey Eel-catfish, Plotosus canius.',
    adultSizeAndFootprint: 'Maximum reported length about 35.2 cm TL; common length around 25 cm TL. No validated home-aquarium minimum footprint established.',
    originAndHabitat: 'Indo-Pacific coastal species from the Red Sea and East Africa east to the central Pacific and south to Australia. Occurs on reefs, estuaries, tide pools and open coasts; amphidromous movements are recorded.',
    waterAndStability: 'Brackish and marine environments are documented; occasional freshwater entry is reported in parts of East Africa and Madagascar. No universal captive salinity schedule is established.',
    flowOxygenSubstrate: 'Coastal benthic fish associated with ledges and sand. Requires secure shelter, broad bottom area, high oxygen and robust filtration. Avoid handling or netting against venomous spines.',
    socialBehaviour: 'Juveniles form dense ball-shaped schools that may contain around 100 fish; adults are solitary or occur in smaller groups. Do not turn these life-stage differences into a fixed home group recommendation.',
    dietAndHealth: 'Searches and stirs sand for crustaceans, molluscs, worms and sometimes fish. First dorsal and pectoral spines are highly venomous and can cause severe injury.',
    lifespanGrowthSourcing: 'Maximum reported size about 35.2 cm TL and maximum reported age about seven years. Captive lifespan and ornamental sourcing are not established.',
    breeding: 'Oviparous with demersal eggs and planktonic larvae. The male in a spawning pair constructs a nest under rocks or large debris and guards eggs after the female departs.',
    communitySuitability: { verdict: 'No', reason: 'A venomous-spined coastal catfish with dangerous handling risks, predatory feeding and life-stage-dependent schooling. Not suitable for ordinary home or community aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Verify exact captive salinity and temperature.', 'Establish realistic adult footprint and filtration.', 'Confirm captive diet and prepared-food acceptance.', 'Research egg incubation and larval rearing.', 'Verify safe professional handling and veterinary protocols.', 'Check South African import and possession requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Plotosus lineatus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=344&genusname=Plotosus&speciesname=lineatus' },
      { label: 'FishBase summary — Plotosus lineatus', url: 'https://www.fishbase.org/summary/4706' }
    ]
  }, feeding('Crustaceans, molluscs, worms and occasional fish are documented natural foods. Captive diet balance and prepared-food acceptance need confirmation.', 'Benthic search-feeder that stirs sand; offer meaty foods without leaving pieces buried.', 'Small fish and invertebrates may be prey; venomous spines make routine community maintenance unsafe.')),
  'plotosus-canius': profile({
    id: 'plotosus-canius', reviewedOn: '2026-12-28',
    identification: 'Grey Eel-catfish — Plotosus canius Hamilton, 1822, family Plotosidae. FishBase also spells the common name Gray Eel-catfish. Distinct from the smaller Striped Eel Catfish; longer nasal barbels help distinguish it.',
    adultSizeAndFootprint: 'FishBase reports maximum about 111 cm TL and common length around 80 cm TL. An older 150 cm figure is explicitly without a measured specimen and is not treated as confirmed.',
    originAndHabitat: 'Indo-West Pacific from the Indian subcontinent through Southeast Asia and the Indo-Australian Archipelago. Adults occur mainly in estuaries and lagoons, lower river reaches and coastal seas; they may enter nearly fresh water.',
    waterAndStability: 'Freshwater, brackish and marine occurrence is recorded, with an amphidromous life history. No captive salinity-transition or temperature target is established.',
    flowOxygenSubstrate: 'Demersal fish of estuaries, lagoons and lower rivers. Adult size requires exceptional bottom area, high-capacity filtration and oxygenation; no home-aquarium minimum is defensible.',
    socialBehaviour: 'Juveniles may occur in dense aggregations. Adult group size and conspecific behaviour are not sufficiently established for aquarium advice.',
    dietAndHealth: 'Feeds on crustaceans, molluscs and fishes. Anterior fin spines are venomous and create a serious handling hazard.',
    lifespanGrowthSourcing: 'Maximum measured specimen reported about 111 cm TL; common length around 80 cm TL. Captive lifespan and ornamental availability are not established.',
    breeding: 'An extended breeding season is reported. Brackish spawning is suggested by sperm-survival observations, but nest construction and male fry guarding remain hypotheses rather than confirmed species-specific captive behaviour.',
    communitySuitability: { verdict: 'No', reason: 'A very large eel-tail catfish with venomous spines, predatory feeding and incompletely known reproduction. Unsuitable for ordinary home aquariums.' },
    southAfricaLegal: legal,
    unresolved: ['Confirm maximum adult size from measured specimens; avoid unverified 150 cm figure.', 'Establish captive salinity, temperature and water-quality needs.', 'Determine adult housing, filtration and oxygen requirements.', 'Verify captive diet and feeding frequency.', 'Resolve spawning location, nest building and parental-care observations.', 'Check South African import and possession requirements.', noImage],
    sources: [
      { label: 'FishBase Field Guide — Plotosus canius', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Plotosus&SpeciesName=canius&print=&sps=' },
      { label: 'FishBase summary — Plotosus canius', url: 'https://www.fishbase.org/summary/Plotosus_canius.html' }
    ]
  }, feeding('Crustaceans, molluscs and fish are documented natural foods. Captive diet and prepared-food acceptance are not established.', 'Large benthic predator; use suitably sized meaty foods only in a specialist facility and remove leftovers promptly.', 'Small fish and invertebrates are potential prey; venomous fin spines make ordinary community maintenance unsafe.'))
};
