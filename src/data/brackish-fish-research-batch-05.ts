import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified against official schedules. Check before acquisition or movement; never release aquarium fish.';
const feeding = (foods: string, method: string, access: string, schedule = 'No species-specific captive schedule was verified; one or two small measured feedings daily are a practical starting point only, adjusted to body condition and water quality.') => [
  'Adult feeding frequency: ' + schedule,
  'Juvenile feeding frequency: No verified species-specific juvenile schedule was found; offer appropriately sized small meals daily during active growth and monitor condition.',
  'Fry feeding frequency: No verified species-specific fry schedule or first-food protocol was found; use suitably tiny live or prepared foods only if breeding is achieved.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration is established. Offer modest portions that are consumed promptly and adjust to observed condition.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten foods promptly; siphon trapped organic waste and maintain stable water quality.',
  'Signs of underfeeding: Progressive thinning, poor growth, reduced activity or repeated failure to reach food; check health and competition as well as ration size.',
  'Signs of overfeeding: Persistent leftovers, excess waste, fouled substrate or deteriorating water quality.'
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'research-incomplete', ...data });

export const BRACKISH_FISH_RESEARCH_BATCH_05: Record<string, Draft> = {
  'platystacus-cotylephorus': profile('platystacus-cotylephorus', {
    reviewedOn: '2026-12-27',
    identification: 'Banded Banjo Catfish — Platystacus cotylephorus (Bloch, 1794), family Aspredinidae. Also called Banded Banjo and Guitarrita. Do not confuse it with freshwater banjo catfishes in other genera.',
    adultSizeAndFootprint: 'Maximum recorded size is approximately 31.8 cm standard length. Despite its inactive, bottom-dwelling behaviour, it needs a broad, soft-bottom footprint; specialist aquarium guidance gives a base around 120 × 30 cm. Treat this as a source recommendation, not a scientifically validated minimum.',
    originAndHabitat: 'Northern South America and Trinidad, from Venezuela to northern Brazil. Occurs mainly in brackish estuarine and coastal waters, especially shallow, turbid river mouths with soft muddy bottoms. It can move from estuaries into freshwater; breeding is reported to occur in brackish water.',
    waterAndStability: 'Species records include freshwater and brackish environments, with reported temperature 22–25°C, pH 6.8–8.2 and hardness 12–35 dH. Specialist aquarium guidance gives 22–25°C, pH 6.0–8.2 and 12–30 dGH. Salt is not essential in captivity, but brackish maintenance is supported. Do not invent an exact SG or ppt target.',
    flowOxygenSubstrate: 'Provide soft sand deep enough for partial burial, subdued lighting and multiple shelters such as smooth wood, branches, leaf litter and rocks. Maintain clean, well-filtered water. It is largely inactive by day and more active after dark.',
    socialBehaviour: 'Secretive and largely nocturnal. Specialist aquarium observations report peaceful behaviour toward conspecifics; it may be kept singly or in groups. A minimum group size is not established. Avoid busy, aggressive tankmates and ensure it is not disturbed while buried.',
    dietAndHealth: 'A bottom-feeding carnivore that takes aquatic invertebrates and other small animal foods. Aquarium foods reported include bloodworm, earthworms, other frozen foods and sinking prepared foods. Small fish and shrimp may be eaten. Species-specific disease and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum recorded size is about 31.8 cm SL; a commonly reported length is much smaller. Captive lifespan and growth rate are not established. Confirm identity carefully because “banjo catfish” is used for several unrelated species.',
    breeding: 'A distinctive reproductive strategy is documented: females develop ventral cotylephores to which eggs attach and are carried until hatching. Spawning is thought to occur in brackish water, although some reports suggest movement into freshwater during the cycle. Complete captive breeding has not been reliably established.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist choice for a calm, mature aquarium with soft sand, hiding places and stable water. It may eat small fish and shrimp, and its secretive nocturnal habits make it a poor match for busy or competitive communities. Freshwater keeping is reported, but natural habitat is mainly estuarine/brackish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a defensible minimum tank footprint and adult bioload from more than one independent source.','No exact captive SG/ppt target or required salinity schedule is established.','Confirm long-term captive lifespan, growth and health/medication sensitivities.','Clarify the timing and freshwater movement within the reproductive cycle.','Check current South African import, possession and invasive-species requirements.'],
    sources: [
      { label: 'FishBase — Platystacus cotylephorus', url: 'https://www.fishbase.se/summary/Platystacus-cotylephorus.html' },
      { label: 'Seriously Fish — Platystacus cotylephorus', url: 'https://www.seriouslyfish.com/species/platystacus-cotylephorus/' },
      { label: 'Shedd Aquarium — Banded Banjo', url: 'https://www.sheddaquarium.org/animals/banded-banjo' },
      { label: 'Aquarium Glaser — Platystacus cotylephorus', url: 'https://www.aquariumglaser.de/en/10-catfishes/platystacus-cotylephorus-3/' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum recorded size is approximately 31.8 cm SL. Specialist guidance gives a 120 × 30 cm base, but this is not a validated minimum. Prioritise a broad, soft bottom and secure hiding places.'] },
      { section: '4. Water parameters', notes: ['Naturally occurs mainly in brackish estuaries and coastal river mouths, with freshwater records and reported movement into freshwater. Published records give 22–25°C, pH 6.8–8.2 and 12–35 dH; specialist aquarium guidance gives 22–25°C, pH 6.0–8.2 and 12–30 dGH. No exact SG/ppt target is verified; salt is not essential in captivity.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use soft sand for partial burial, subdued lighting, leaf litter and smooth shelters. Avoid sharp décor and persistent disturbance.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Aquatic invertebrates; aquarium foods reported include bloodworm, earthworms, frozen meaty foods and sinking prepared foods.', 'Secretive bottom feeder; offer sinking food after lights-out and confirm that it reaches the fish.', 'Small fish and shrimp may be eaten. Avoid fast or aggressive feeders that prevent it from feeding or disturb its shelter.') },
      { section: '7. Behaviour and temperament', notes: ['Largely inactive and secretive by day, with greater activity after dark. Reported peaceful toward conspecifics; singly or group kept in specialist aquaria.'] },
      { section: '8. Tankmates and compatibility', notes: ['Use calm tankmates with compatible water needs. Do not house with fish or shrimp small enough to be eaten, or boisterous species that disturb the buried catfish.'] },
      { section: '9. Breeding and reproduction', notes: ['Females carry eggs attached to ventral cotylephores until hatching. Spawning is thought to occur in brackish water, but movement into freshwater during the breeding cycle has also been reported. Captive breeding is not reliably established.'] },
      { section: '11. Special considerations', notes: ['A cryptic, nocturnal species that may be mistaken for dead leaf litter. Check carefully before moving substrate or décor.'] }
    ]
  }),
  'pseudomugil-cyanodorsalis': profile('pseudomugil-cyanodorsalis', {
    reviewedOn: '2026-12-27',
    identification: 'Neon Blue-eye — Pseudomugil cyanodorsalis Allen & Sarti, 1983. Also called Blueback Blue-eye. Keep locality forms distinct where provenance is known; do not merge with Inconspicuous Blue-eye.',
    adultSizeAndFootprint: 'Maximum recorded size is approximately 3.5 cm standard length. A specialist aquarium-care account recommends a minimum base around 45 × 30 cm for a group; provide open swimming space and a tight-fitting lid.',
    originAndHabitat: 'Northern Australia and possibly southern New Guinea. Naturally associated with coastal mangrove creeks, swamps and estuaries. It is strongly euryhaline, recorded from pure freshwater to full marine conditions and hypersaline creeks; a field-guide account records 28–40‰ at some sites.',
    waterAndStability: 'A specialist aquarium-care account gives an aquarium guidance range of 21–31°C, pH 7.0–8.5 and 10–25 dGH, with SG 1.001–1.010 commonly recommended by that source. These are captive recommendations, not a universal wild range. Some keepers maintain it in freshwater; evidence suggests brackish conditions are often favoured, but no single mandatory salinity is established.',
    flowOxygenSubstrate: 'Use a mature, stable, well-oxygenated aquarium with gentle to moderate flow, open swimming room and marginal-root or branch-like cover. A tight lid is essential because it can jump. Do not place it in a biologically immature tank.',
    socialBehaviour: 'A peaceful, timid shoaling fish that is easily outcompeted. A specialist aquarium-care account recommends groups of at least 8–10, ideally more. Avoid large, boisterous or predatory tankmates.',
    dietAndHealth: 'A small planktivore feeding on zooplankton, phytoplankton and tiny invertebrates. Offer suitably small live or frozen foods such as Daphnia, Moina, Artemia nauplii and micro-worms, plus finely crushed prepared foods. Stable water quality is important; species-specific disease and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum recorded size is about 3.5 cm SL. Captive lifespan is not reliably established. Source locality matters because populations naturally experience different salinity patterns; avoid mixing locality forms without considering breeding and provenance.',
    breeding: 'An egg-scattering blue-eye. Specialist aquarium guidance describes repeated spawning among fine plants or spawning media, with eggs incubating for approximately 14–21 days depending on temperature. Fry can accept Artemia nauplii and micro-worms after hatching. Parents may eat eggs and fry; no parental care is provided.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a carefully planned species-focused or very calm small-fish aquarium with stable water, a secure lid and appropriately tiny foods. It is easily outcompeted and should not be mixed with large or boisterous fish. Match salinity to the chosen population and established care approach rather than applying a universal SG.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the preferred long-term salinity for specific collection localities and captive lineages.','Confirm captive lifespan and species-specific health/medication sensitivities.','Verify South African import, possession and invasive-species requirements.','Confirm local availability and provenance before treating trade labels as reliable population identifiers.'],
    sources: [
      { label: 'Seriously Fish — Pseudomugil cyanodorsalis', url: 'https://www.seriouslyfish.com/species/pseudomugil-cyanodorsalis/' },
      { label: 'FAO — Pseudomugil cyanodorsalis species account', url: 'https://www.fao.org/4/x2400e/x2400e05.pdf' },
      { label: 'AquaInfo — Neon Blue-eye', url: 'https://aquainfo.nl/en/article/pseudomugil-cyanodorsalis-neon-blue-eye/' },
      { label: 'ANGFA — Keeping and Caring', url: 'https://www.rainbowfish.angfa.org.au/keeping_and_caring/aquatic_plants.html' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Maximum size is approximately 3.5 cm SL. A specialist aquarium source recommends a 45 × 30 cm base for a group; provide open swimming space and a tight-fitting lid.'] },
      { section: '4. Water parameters', notes: ['Naturally occurs from freshwater through brackish to marine and hypersaline mangrove creeks. Captive guidance from one specialist source is 21–31°C, pH 7.0–8.5, 10–25 dGH and SG 1.001–1.010; this is not a universal mandatory salinity.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use stable, well-oxygenated water, open swimming space and marginal-root or branch-like cover. Secure the aquarium lid; this species jumps.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Zooplankton, tiny invertebrates and appropriately small live/frozen foods such as Daphnia, Moina, Artemia nauplii and micro-worms; finely crushed prepared foods may be accepted.', 'A small mid-water planktivore; offer particles small enough to swallow and distribute food so timid fish can feed.', 'Avoid large, boisterous or fast-feeding tankmates; the blue-eyes are timid and can be outcompeted.', 'Small meals at least twice daily are recommended by the specialist aquarium source; adjust portions to intake and water quality.') },
      { section: '7. Behaviour and temperament', notes: ['Peaceful, timid shoaling fish. Keep in a group of at least 8–10 according to specialist aquarium guidance; larger groups may be preferable where space allows.'] },
      { section: '8. Tankmates and compatibility', notes: ['Best with similarly small, peaceful fish sharing the same salinity and temperature requirements. Avoid predators and boisterous feeders.'] },
      { section: '9. Breeding and reproduction', notes: ['Egg-scattering species. Specialist aquarium guidance reports an incubation period of approximately 14–21 days, depending on temperature; fry accept Artemia nauplii and micro-worms after hatching. Adults may eat eggs and fry.'] }
    ]
  }),
  'pseudomugil-inconspicuus': profile('pseudomugil-inconspicuus', {
    reviewedOn: '2026-12-27',
    identification: 'Inconspicuous Blue-eye — Pseudomugil inconspicuus Roberts, 1978. A distinct species from Neon Blue-eye (P. cyanodorsalis); do not merge their identities or trade records.',
    adultSizeAndFootprint: 'Usually no longer than approximately 3.5 cm. A species-specific minimum aquarium footprint has not been established in the sources reviewed; if maintained, provide a mature, covered aquarium with open mid-water swimming space and stable conditions.',
    originAndHabitat: 'Known from southern New Guinea and northern Australia, including coastal mangrove systems. Found in mangrove swamps and saline creeks, often in schools over muddy bottoms and among submerged roots or flooded leaves. It is associated with brackish and marine coastal waters but adapts well to freshwater.',
    waterAndStability: 'Species habitat accounts document saline creek and mangrove occurrence, with freshwater adaptation. Some populations experience very high salinity, but no reliable species-specific aquarium SG/ppt, temperature, pH or hardness target was established. Do not copy Neon Blue-eye parameters without evidence.',
    flowOxygenSubstrate: 'Natural habitat includes muddy mangrove creeks with submerged roots and inundated leaves. Aquarium flow, substrate grain and cover preferences have not been adequately established. Prioritise mature, clean, well-oxygenated and stable water with a secure lid.',
    socialBehaviour: 'May occur in large schools in the wild and is reported as a small schooling fish. A captive group minimum and reliable community compatibility have not been established. It is rare in the aquarium hobby and has proved delicate to maintain.',
    dietAndHealth: 'A planktivorous species. Provide appropriately tiny live or frozen planktonic foods and fine prepared foods if accepted. Captive diet trials, nutritional requirements and medication sensitivities are not established.',
    lifespanGrowthSourcing: 'Usually no longer than about 3.5 cm. It is rare in the aquarium hobby, delicate after collection and difficult to maintain in captivity. Captive lifespan and reliable captive-breeding records were not found.',
    breeding: 'Natural spawning is reported around the early wet season, approximately October to January in the documented region. Captive breeding has not been reliably achieved according to the specialist species account. Details of eggs, incubation and parental care in captivity remain unresolved.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended as a routine home-aquarium community fish at present. It is rare, delicate in captivity and difficult to maintain, with no dependable captive husbandry protocol or established tankmate guidance. Include for educational identification and research only, not as a stocking suggestion.' },
    southAfricaLegal: legalPending,
    unresolved: ['Find independently verified captive husbandry and long-term survival reports.','Establish species-specific aquarium water parameters and salinity requirements; do not borrow P. cyanodorsalis values.','Verify captive diet, group size, breeding and fry-rearing information.','Check current South African import, possession and invasive-species requirements.'],
    sources: [
      { label: 'FishBase — Pseudomugil inconspicuus', url: 'https://www.fishbase.se/summary/Pseudomugil-inconspicuus' },
      { label: 'FAO — Pseudomugil inconspicuus species account', url: 'https://www.fao.org/4/x2400e/x2400e05.pdf' },
      { label: 'ANGFA — Pseudomugil inconspicuus', url: 'https://www.rainbowfish.angfa.org.au/blue_eye_species/pseudomugil_inconspicuus.html' },
      { label: 'AquaInfo — Inconspicuous Blue-eye', url: 'https://aquainfo.nl/en/article/pseudomugil-inconspicuus-inconspicuous-blue-eye/' }
    ],
    appliedResearchNotes: [
      { section: '3. Aquarium size and environment', notes: ['Usually no longer than approximately 3.5 cm. No species-specific minimum footprint is established. Any attempt at captive maintenance requires a mature, covered aquarium with open mid-water space and stable water.'] },
      { section: '4. Water parameters', notes: ['Naturally found in mangrove swamps and saline creeks, including brackish or marine coastal waters; adapts well to freshwater. No species-specific captive SG/ppt, temperature, pH or hardness target is verified.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Wild habitat includes muddy water, mangrove roots and inundated leaves. Exact aquarium substrate and flow needs are unresolved. Prioritise clean, well-oxygenated, stable water and cover.'] },
      { section: '6. Feeding and nutrition', notes: feeding('Very small planktonic foods and tiny invertebrates; exact captive foods and nutrient balance are not documented.', 'Planktivorous mid-water feeder; offer suitably tiny particles and verify that the fish can capture and swallow them.', 'Do not combine with larger or competitive fish. It is delicate and its captive feeding behaviour is poorly documented.') },
      { section: '7. Behaviour and temperament', notes: ['May occur in large schools in the wild. Captive group size and reliable social requirements are not established.'] },
      { section: '8. Tankmates and compatibility', notes: ['No dependable community compatibility guidance is available. It is not recommended for routine community stocking because captive maintenance is difficult and delicate.'] },
      { section: '9. Breeding and reproduction', notes: ['Natural spawning is reported around the early wet season, approximately October–January in its region. Reliable captive breeding has not been achieved according to the specialist species account; egg and fry-care details remain unresolved.'] }
    ]
  })
};
