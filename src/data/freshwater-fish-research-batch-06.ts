import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified for this exact taxon. Check the competent authority before acquisition, import or movement; never release aquarium fish.';
const feed = (foods: string, method: string, access: string, fry: string) => [
  'Adult feeding frequency: One measured daily feeding is a practical starting point, not a controlled species-specific ration; adjust to body condition, activity, food type and water quality.',
  'Juvenile feeding frequency: Provide appropriately sized food reliably each day while growing; adjust to growth and body condition rather than applying an unsupported fixed meal count.',
  'Fry feeding frequency: ' + fry,
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten prepared, frozen or fresh foods promptly; siphon trapped organic waste and maintain stable water quality.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];
const notes = (identity: string, adult: string, setup: string, water: string, layout: string, behaviour: string, compatibility: string, breeding: string, feeding: string[], health: string, special: string) => [
  { section: '1. Fish identification', notes: [identity] },
  { section: '2. Physical characteristics', notes: [adult, 'Do not infer sex-specific adult-size differences unless the profile explicitly records reliable species-specific evidence.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'Treat cited dimensions as a starting footprint, not a universal guarantee; allow more room for adult growth, group structure and territorial behaviour.'] },
  { section: '4. Water parameters', notes: [water, 'Maintain mature, biologically filtered water. Ammonia and nitrite should remain at 0; control nitrate through appropriate maintenance.'] },
  { section: '5. Substrate and aquarium layout', notes: [layout] },
  { section: '6. Feeding and nutrition', notes: feeding },
  { section: '7. Behaviour and temperament', notes: [behaviour] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breeding] },
  { section: '10. Health and common problems', notes: [health, 'Quarantine new arrivals and monitor appetite, respiration, body condition and external damage. Do not diagnose or medicate from appearance alone.'] },
  { section: '11. Special considerations', notes: [special, legalPending] },
  { section: '12. Overall care assessment', notes: [compatibility, 'This is an evidence-based research draft, not blanket stocking approval for every aquarium or trade strain.'] }
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'researched-draft', ...data });

export const FRESHWATER_FISH_RESEARCH_BATCH_06: Record<string, Draft> = {
  'nimbochromis-venustus': profile('nimbochromis-venustus', {
    reviewedOn: '2026-12-28',
    identification: 'Giraffe cichlid — Nimbochromis venustus (Boulenger, 1908), a Lake Malawi haplochromine cichlid. Also traded as giraffe hap or venustus. The irregular dark body markings inspire the common name. It is a large ambush predator, not a small or generally peaceful community fish.',
    adultSizeAndFootprint: 'Maximum recorded adult size is about 25 cm standard length. A specialist aquarium reference gives a 120 × 45 cm base as a minimum starting footprint. This is a large, powerful fish; plan for adult size, filtration and territorial separation rather than volume alone.',
    originAndHabitat: 'Endemic to Lake Malawi. Recorded in relatively shallow shoreline water, including rocky areas and softer mud or sand bottoms. It uses ambush behaviour, remaining still before striking at smaller fish.',
    waterAndStability: 'Published aquarium range: 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. KH and TDS targets are not established here. Maintain stable, alkaline, hard water and strong biological filtration.',
    flowOxygenSubstrate: 'Use a sandy substrate, robust rock piles with secure caves and broad open swimming areas. Ensure rockwork cannot collapse when fish dig or move around it. Maintain strong filtration, circulation and oxygenation.',
    socialBehaviour: 'A solitary ambush predator in nature. Males can be aggressive towards one another. Specialist guidance favours a single specimen or, for a dedicated breeding setup, one male with several females. Do not assume a large mixed group is appropriate.',
    dietAndHealth: 'A piscivore in nature. In aquaria it accepts dead meaty foods, including suitable fish and crustacean foods; live feeder fish are unnecessary and introduce disease risk. Avoid mammalian or poultry meat. Monitor body condition and avoid overfeeding.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not confirmed. Large adult size, predatory feeding and the need for substantial floor area make this a specialist fish. Verify identity and adult housing before purchase; do not confuse it with similarly patterned Malawi haps.',
    breeding: 'Maternal mouthbrooder. The male displays and selects a flat rock or substrate depression. The female collects fertilised eggs into her mouth, carrying a reported brood of up to about 120 eggs for roughly three weeks before releasing free-swimming fry. Fry accept Artemia nauplii from release; the female continues offering refuge for about ten days. Stress and premature handling can cause early brood release.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with robust, similarly large Lake Malawi cichlids that cannot be swallowed and can tolerate its water conditions. Small fish are prey. It is not suitable for a peaceful community aquarium or a small mixed Malawi tank.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a dependable captive lifespan range.', 'Confirm GH/KH/TDS tolerances beyond the published GH range.', 'Establish long-term adult housing needs for breeding groups.', 'Check current South African import, possession and invasive-species requirements.'],
    sources: [
      { label: 'Seriously Fish — Nimbochromis venustus', url: 'https://www.seriouslyfish.com/species/nimbochromis-venustus' },
    ],
    appliedResearchNotes: notes(
      'Giraffe cichlid — Nimbochromis venustus (Boulenger, 1908); Lake Malawi endemic. Also called giraffe hap or venustus. Predatory ambush cichlid; do not confuse with other spotted Malawi haps.',
      'Maximum recorded adult size about 25 cm standard length. A 120 × 45 cm base is a specialist starting reference. Plan for the full adult size and substantial filtration.',
      'Provide a large Malawi-style aquarium with open swimming room, rock caves and secure hardscape. This is not a small-community fish.',
      '24–28°C; pH 7.6–8.8; GH 10–25 dGH. KH and TDS are not established as fixed targets.',
      'Sand with stable rock piles, secure caves and open water. Rockwork must be stable; maintain strong filtration and oxygenation.',
      'Ambush predator; generally tolerates fish too large to be prey, but males may fight. A single fish or one male with several females is the specialist arrangement described.',
      'Conditional only with large, robust Lake Malawi species too large to swallow. Small fish and young cichlids are at risk.',
      'Maternal mouthbrooder. Reported brood up to about 120 eggs; female carries for around three weeks, then releases fry that accept Artemia nauplii. Avoid unnecessary disturbance of brooding females.',
      feed('Suitable prepared carnivore/cichlid foods and varied meaty foods such as prawns and appropriate fish/crustacean items; live feeder fish are unnecessary.', 'Feed appropriately sized meaty portions and observe complete consumption; avoid mammal or poultry meat.', 'Small tankmates may be eaten; ensure large tankmates do not monopolise food and that the fish can feed without dangerous conflict.', 'Released fry accept Artemia nauplii; exact daily frequency and grow-out schedule were not verified.'),
      'Large predatory fish require high-capacity filtration and stable water. Monitor bioload and water quality closely. Avoid feeder fish as a disease route and do not keep with prey-sized livestock.',
      'Specialist large-cichlid care only. Not a general community fish; verify a permanent adult-sized aquarium before acquisition.'
    )
  }),
  'enteromius-fasciolatus': profile('enteromius-fasciolatus', {
    reviewedOn: '2026-12-28',
    identification: 'African banded barb — Enteromius fasciolatus (Günther, 1868), family Cyprinidae. Historical name Barbus fasciolatus; Barbus/Barbodes barilioides is reported as a junior synonym. Also called blue-banded barb, Angola barb, red barb and rooi-ghieliemientjie. Native to central and southern Africa.',
    adultSizeAndFootprint: 'Maximum recorded size about 6 cm standard length. A 75 × 30 cm base is a published starting reference for a group. Provide additional floor and swimming space for a larger shoal and enough cover to reduce persistent chasing.',
    originAndHabitat: 'Recorded from the Cunene, Okavango, upper and middle Zambezi, Kafue, upper Kasai and upper Congo/Luapula systems, including Lake Kariba. It occupies vegetated, oxygenated floodplain channels, lagoons, lake margins and slow-flowing streams; water may be humic-stained.',
    waterAndStability: 'Specialist aquarium range: 20–26°C, pH 5.0–6.5 and GH 1–12 dGH. FishBase reports 20–26°C and GH 5–12 dH with pH around 6.0. These are overlapping references, not exact wild limits. KH and TDS targets are not established.',
    flowOxygenSubstrate: 'Use soft sand, driftwood, leaf litter, dense plants and floating cover. Keep lighting subdued and flow gentle-to-moderate; despite sluggish habitat, maintain good oxygenation and clean water. Avoid newly set-up or unstable aquaria, especially for recently imported fish.',
    socialBehaviour: 'A gregarious shoaling barb with a male hierarchy. Keep at least eight where aquarium footprint allows; smaller groups or cramped conditions can increase bullying and withdrawal. Fish may be most active in subdued light, particularly early and late in the day.',
    dietAndHealth: 'Omnivorous, feeding on small invertebrates, microorganisms and algae or plant material. Offer quality flakes or small pellets plus suitable live/frozen Artemia, Daphnia and bloodworm, with occasional vegetable matter. Newly imported fish may be delicate; quarantine and observe before adding to an established aquarium.',
    lifespanGrowthSourcing: 'A reliable captive lifespan range was not confirmed. The species is native to several southern African river systems and is recorded in Lake Kariba. Trade fish may be sold under older Barbus/Barbodes names; verify identity rather than assuming all red-banded barbs are this species.',
    breeding: 'Egg-scattering free spawner with no parental care. In a planted aquarium some fry may survive naturally. A controlled setup is reported with soft water (about 2–5 dH), pH 6.0–6.5, 24–26°C, dim light, floating cover and fine-leaved spawning plants. Remove adults after spawning; exact clutch and incubation data were not verified in the reviewed profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful with similarly sized, calm fish that tolerate soft, slightly acidic water. Avoid boisterous or much larger species and provide a proper group with broken sightlines to reduce male hierarchy pressure.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm a dependable captive lifespan range.', 'Verify precise breeding clutch, incubation and fry first-food details.', 'No universal KH or TDS target is established.', 'Check current South African legal requirements for collection, trade and movement of native-range populations.'],
    sources: [
      { label: 'Seriously Fish — Enteromius fasciolatus', url: 'https://www.seriouslyfish.com/species/enteromius-fasciolatus/' },
      { label: 'FishBase — Enteromius fasciolatus', url: 'https://www.fishbase.org/summary/10802' }
    ],
    appliedResearchNotes: notes(
      'African banded barb — Enteromius fasciolatus (Günther, 1868). Older combinations include Barbus fasciolatus; Barbus/Barbodes barilioides is reported as a junior synonym. Also called blue-banded or Angola barb.',
      'Maximum recorded adult size about 6 cm standard length. A 75 × 30 cm aquarium base is a published group reference.',
      'A well-planted group aquarium with shaded areas and stable, oxygenated water. Avoid newly established tanks and allow space for the shoal hierarchy.',
      '20–26°C; pH 5.0–6.5; GH 1–12 dGH. FishBase reports GH 5–12 dH and pH around 6.0; KH/TDS are not fixed targets.',
      'Soft sand, wood, leaf litter, dense plants and floating cover. Subdued light and gentle-to-moderate flow with good oxygenation.',
      'Gregarious shoaling barb; keep at least eight if space allows. Dominance pressure rises in cramped conditions or very small groups.',
      'Conditional with peaceful, similarly sized species that prefer soft, slightly acidic water. Avoid large or boisterous tankmates.',
      'Egg-scattering free spawner with no parental care. Controlled breeding reports use soft acidic water and fine-leaved plants; remove adults after spawning.',
      feed('Quality flake or small pellets, suitable live/frozen Artemia, Daphnia and bloodworm, plus occasional vegetable matter.', 'Offer small varied foods; the species forages among vegetation and on surfaces, especially in subdued light.', 'Keep a proper shoal and distribute food so subordinate fish can feed without constant chasing.', 'No verified fixed fry schedule or first-food protocol was established in this pass; do not invent one.'),
      'Can be delicate immediately after import. Quarantine new fish and avoid unstable or immature aquaria; monitor subdominant individuals for feeding exclusion.',
      'A southern African native-range fish with several older trade names. Confirm identity and lawful provenance; no legal clearance is claimed.'
    )
  }),
  'amatolacypris-trevelyani': profile('amatolacypris-trevelyani', {
    reviewedOn: '2026-12-28',
    identification: 'Border barb — Amatolacypris trevelyani (Günther, 1877), a southern African cyprinid endemic to the Buffalo and Keiskamma river systems in the Eastern Cape. Older literature uses Barbus trevelyani and Pseudobarbus trevelyani. The genus Amatolacypris was erected in 2018. The Keiskamma lineage has been reported to show species-level genetic divergence and should not automatically be merged with the Buffalo population.',
    adultSizeAndFootprint: 'Maximum recorded size about 9.5 cm standard length. No reliable aquarium minimum footprint or routine captive growth range was established in the reviewed sources. Natural shoals may reach around 25 fish; this is a field observation, not an aquarium stocking instruction.',
    originAndHabitat: 'Restricted to the Buffalo and Keiskamma river systems in South Africa’s Eastern Cape. Occupies clear-water pools and riffles in rocky streams with woody riparian vegetation. Feeds on aquatic and terrestrial insects, especially mayfly nymphs, as well as seeds and algae.',
    waterAndStability: 'Species-specific aquarium temperature, pH, GH, KH and TDS targets were not verified. Do not invent a generic tropical barb range. Its natural habitat is clear, flowing freshwater; any conservation or holding facility should match measured source-water conditions and maintain high oxygenation.',
    flowOxygenSubstrate: 'Natural habitat includes pools and riffles over rocky substrates, with riparian wood and vegetation. A flowing-water holding system with secure rounded stones, clean substrate and high oxygen is a habitat-based consideration, not a validated home-aquarium recipe.',
    socialBehaviour: 'Wild populations have been recorded singly and in mixed-sex shoals of up to about 25. A captive minimum group size, territorial behaviour and long-term aquarium social requirements were not established.',
    dietAndHealth: 'Natural foods include aquatic and terrestrial insects, particularly mayfly nymphs, plus seeds and algae. A complete captive diet, feeding schedule and disease sensitivities have not been sufficiently documented; do not substitute a generic barb diet as a complete husbandry protocol.',
    lifespanGrowthSourcing: 'Globally assessed as Endangered (2018 assessment). Its restricted range is threatened by siltation, riparian vegetation changes and introduced predators such as trout. Captive breeding has been reported, but ordinary commercial availability and a dependable captive lifespan are not established. Do not encourage wild collection.',
    breeding: 'Wild breeding occurs in spring and early summer, probably in midstream gravel. FishBase records successful captive breeding, but a repeatable aquarium protocol, clutch size, incubation period and fry first-food schedule were not verified in the reviewed sources.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended as a routine community-aquarium purchase. It is an Endangered, range-restricted South African fish and species-specific captive care is poorly documented. Any conservation holding or breeding should be undertaken only with verified provenance, competent expertise and applicable permits.' },
    southAfricaLegal: 'EASTERN CAPE — REGIONAL PERMIT WARNING: Amatolacypris trevelyani is listed in Schedule 1 of the Eastern Cape Environmental Conservation Act 13 of 2003 under its former name Barbus trevelyani. Section 103 requires a permit to catch or possess a fish listed as an endangered wild animal; sections 108–109 also regulate buying/selling and importing, exporting or transporting listed fish. Keep this species in the catalogue for care and identification, but do not imply ordinary permit-free possession or movement in the Eastern Cape. Verify the current permit position with the provincial authority before keeping or moving it. Elsewhere, check the relevant province and national requirements; never collect or release wild fish.',
    unresolved: ['Verify current South African provincial and national legal protection, permits and possession rules.', 'Obtain a current species-specific aquarium or conservation-holding protocol.', 'Confirm captive breeding conditions, egg incubation and fry rearing.', 'Verify current population trend and the separate status of the Keiskamma genetic lineage.', 'Confirm captive lifespan and disease sensitivities.'],
    sources: [
      { label: 'FishBase — Amatolacypris trevelyani', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=6099&lang=English' },
      { label: 'Faunafri — Amatolacypris trevelyani', url: 'https://faunafri.africamuseum.be/cloffa/table/taxon2/view?idtaxon%3Aint=13855' },
      { label: 'SANBI — Red List species information', url: 'https://speciesstatus.sanbi.org/taxa/detail/050/' },
      { label: 'CSIR — Border Barb conservation account', url: 'https://researchspace.csir.co.za/server/api/core/bitstreams/cf892263-1106-4ae2-8209-e92f7623451f/content' }
    ],
    appliedResearchNotes: notes(
      'Border barb — Amatolacypris trevelyani (Günther, 1877); older names include Barbus trevelyani and Pseudobarbus trevelyani. Restricted to the Buffalo and Keiskamma river systems in South Africa. The Keiskamma lineage may be genetically distinct; do not merge populations without taxonomic evidence.',
      'Maximum recorded size about 9.5 cm standard length. A validated aquarium minimum footprint was not found; wild shoals up to about 25 are not a stocking recommendation.',
      'No routine home-aquarium setup has been validated. Natural habitat is clear rocky streams with pools, riffles and woody riparian cover.',
      'No species-specific aquarium temperature, pH, GH, KH or TDS target was verified. Do not copy a generic barb range.',
      'Natural substrate is rocky, with flowing water and riparian wood. High oxygen and clean water are habitat considerations, not a complete captive protocol.',
      'Wild fish occur singly or in mixed-sex shoals up to about 25. Captive group requirements remain unknown.',
      'Not recommended for routine community-aquarium purchase because it is Endangered and specialist captive husbandry is poorly documented.',
      'Wild breeding is in spring/early summer, likely over midstream gravel. Captive breeding is reported, but a repeatable protocol and fry details remain unknown.',
      feed('Natural diet includes aquatic/terrestrial insects, especially mayfly nymphs, plus seeds and algae. A validated complete captive diet is not established.', 'Do not assume a standard commercial barb ration is nutritionally complete; a conservation facility should follow a species-specific diet protocol.', 'No validated community-feeding or captive group protocol was found.', 'No verified captive fry first foods or feeding frequency were found.'),
      'Restricted range and Endangered status are major concerns. Threats include siltation, riparian changes and introduced predators. Avoid wild collection.',
      'Conservation-sensitive South African native fish. Legal protection and permits remain to be checked; do not treat this profile as authority to collect, possess or trade.'
    )
  }),
  'puntius-titteya': profile('puntius-titteya', {
    reviewedOn: '2026-12-28',
    identification: 'Cherry barb — Puntius titteya Deraniyagala, 1929, family Cyprinidae. Historical combinations include Barbus titteya and Capoeta titteya. Endemic to the Kelani and Nilwala river basins and nearby drainages in Sri Lanka’s southwestern wet zone. Ornamental albino and super-red lines are selectively bred forms.',
    adultSizeAndFootprint: 'Maximum recorded adult size about 5 cm standard length. A 60 × 30 cm base is a published minimum reference for a group. Males are noticeably smaller, slimmer and more colourful than females; no universal sex-specific length range is applied.',
    originAndHabitat: 'Native to southwestern Sri Lanka, particularly the Kelani and Nilwala basins. Associated with forested streams and shaded vegetated waters. Wild habitat has been affected by forest loss and water-quality degradation.',
    waterAndStability: 'Published aquarium range: 20–27°C, pH 6.0–8.0 and GH 2–20 dGH. Farm-raised fish are adaptable within this range; wild-origin fish are likely to prefer the slightly acidic to neutral end. KH and TDS targets are not established.',
    flowOxygenSubstrate: 'A heavily planted aquarium with dark substrate, floating plants, driftwood roots and leaf litter provides cover. Moderate water movement is suitable; the species can also adapt to a hill-stream style setup with adequate shelter.',
    socialBehaviour: 'Peaceful schooling barb. Keep at least 6–10; a larger group reduces skittishness and allows males to display to conspecific rivals. It is suitable for a carefully selected peaceful community.',
    dietAndHealth: 'Omnivorous forager taking algae, diatoms, detritus, small insects, worms, crustaceans and zooplankton. Offer quality flakes or small granules with regular Daphnia, Artemia and bloodworm, plus some plant/algal content.',
    lifespanGrowthSourcing: 'A reliable captive lifespan range was not confirmed. Most aquarium fish are commercially farmed, with albino and super-red strains. Wild exports from Sri Lanka are reported as prohibited by specialist sources; collection pressure and habitat loss are conservation concerns. Verify provenance and current export rules.',
    breeding: 'Egg-scattering free spawner with no parental care. Adults may spawn repeatedly and eat eggs. A controlled breeding tank can use mature water, dim lighting and a mesh, marbles or fine-leaved plants to protect eggs. Eggs hatch in about 24–48 hours; fry become free-swimming roughly a day later, initially taking infusoria-grade foods before progressing to microworms or Artemia nauplii.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful and suitable with similarly sized calm fish that tolerate the shared temperature and water range. Keep a proper group and avoid large predators or persistent fin-nippers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a dependable captive lifespan range.', 'Confirm precise fry growth and feeding schedule beyond the initial foods.', 'No universal KH or TDS target is established.', 'Verify current Sri Lankan export rules and South African import requirements for the source stock.'],
    sources: [
      { label: 'Seriously Fish — Puntius titteya', url: 'https://www.seriouslyfish.com/species/puntius-titteya' },
    ],
    appliedResearchNotes: notes(
      'Cherry barb — Puntius titteya Deraniyagala, 1929. Historical names include Barbus titteya and Capoeta titteya. Native to Sri Lanka’s southwestern wet-zone river basins; albino and super-red forms are ornamental strains.',
      'Maximum adult size about 5 cm standard length. Males are smaller, slimmer and more colourful; no fixed male/female length range is used.',
      'A 60 × 30 cm base is a published group reference. Provide plants, shaded cover and open swimming routes.',
      '20–27°C; pH 6.0–8.0; GH 2–20 dGH. Farmed fish are adaptable; wild fish likely favour slightly acidic to neutral water.',
      'Dark substrate, dense plants, floating cover, driftwood and leaf litter. Moderate circulation is suitable.',
      'Peaceful schooling barb; keep at least 6–10. Larger groups reduce skittishness and support natural male displays.',
      'Suitable with calm, similarly sized fish. Avoid large predators and persistent fin-nippers.',
      'Egg-scattering free spawner with no parental care. Eggs hatch in about 24–48 hours; fry swim freely roughly a day later. Initial foods are infusoria-grade, then microworm or Artemia nauplii.',
      feed('Quality flakes or small granules, Daphnia, Artemia, bloodworm and some vegetable/algal content.', 'Offer small varied foods; include fine live/frozen foods and observe the whole shoal.', 'A proper group helps feeding confidence; avoid larger or aggressive tankmates that monopolise food.', 'Infusoria-grade food for the first few days after free swimming, then microworm or Artemia nauplii; exact frequency is not established.'),
      'Generally robust in stable, mature water. Monitor fish from intensive ornamental lines and quarantine new stock.',
      'Wild habitat degradation and collection pressure are conservation concerns. Verify stock provenance; no import or legal clearance is claimed.'
    )
  }),
  'enteromius-unitaeniatus': profile('enteromius-unitaeniatus', {
    reviewedOn: '2026-12-28',
    identification: 'Slender barb — Enteromius unitaeniatus (Günther, 1867), family Cyprinidae. A widespread southern African freshwater barb recorded from the Zambian Congo, Cunene, Okavango and Zambezi systems south to the Phongolo, with additional Angolan records. The common name describes its elongated body.',
    adultSizeAndFootprint: 'Maximum recorded size about 14 cm standard length. A dependable aquarium minimum footprint and captive growth range were not verified. It is substantially larger than many small community barbs; do not place it in a small aquarium based on the word “slender”.',
    originAndHabitat: 'Occurs in a wide variety of flowing and standing waters, including rivers, dams and lakes across southern Africa. It feeds on aquatic invertebrates and grass seeds and breeds after summer rains.',
    waterAndStability: 'Species-specific aquarium temperature, pH, GH, KH and TDS targets were not verified in the sources reviewed. FishBase confirms freshwater, benthopelagic ecology and a tropical/subtropical southern African range. Do not invent a narrow aquarium range.',
    flowOxygenSubstrate: 'Natural habitats include both flowing and still water. A clean, well-oxygenated aquarium with open swimming room is a cautious general consideration, but a species-specific current, substrate or planting recipe was not verified.',
    socialBehaviour: 'Wild habitat and ecology are described, but reliable aquarium group size, shoaling strength, territorial behaviour and conspecific compatibility were not established. Do not assume it has the same social needs as smaller Enteromius species.',
    dietAndHealth: 'Wild diet includes aquatic invertebrates and grass seeds. Captive food proportions, routine feeding schedule and species-specific health sensitivities were not verified. Offer no definitive aquarium diet prescription until better captive evidence is found.',
    lifespanGrowthSourcing: 'FishBase records a maximum of about 14 cm standard length and an IUCN Least Concern assessment dated 2009. This broad status does not establish local abundance or captive suitability. A reliable captive lifespan and commercial availability were not verified.',
    breeding: 'Reported to breed after summer rains. Captive spawning triggers, egg type, clutch size, incubation, parental care and fry first foods were not established by the reviewed sources.',
    communitySuitability: { verdict: 'Not assessed', reason: 'A reliable aquarium profile for group size, adult footprint, water parameters and tankmate behaviour was not located. Do not treat its freshwater distribution or general barb classification as community compatibility evidence.' },
    southAfricaLegal: legalPending,
    unresolved: ['Find species-specific aquarium care observations and minimum adult footprint.', 'Verify temperature, pH, GH, KH and TDS from reliable captive records.', 'Confirm group size, temperament and compatible tankmates.', 'Establish captive diet, feeding schedule and health sensitivities.', 'Verify captive breeding and fry-rearing evidence.', 'Check current South African import, collection and possession requirements.'],
    sources: [
      { label: 'FishBase — Enteromius unitaeniatus', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=11500&lang=English' },
      { label: 'FishBase Field Guide — Enteromius unitaeniatus', url: 'https://www.fishbase.net.br/FieldGuide/FieldGuideSummary.php?GenusName=Enteromius&SpeciesName=unitaeniatus&pda=1&sps=' }
    ],
    appliedResearchNotes: notes(
      'Slender barb — Enteromius unitaeniatus (Günther, 1867), a southern African freshwater cyprinid. Do not confuse its elongated form and 14 cm standard length with small ornamental barbs.',
      'Maximum recorded size about 14 cm standard length. A species-specific aquarium footprint was not established.',
      'No validated captive aquarium setup was found. Provide an appropriately large system only after adult space and social requirements are confirmed.',
      'No species-specific aquarium temperature, pH, GH, KH or TDS range was verified. Do not apply generic barb values.',
      'Wild populations occur in flowing and standing waters; exact aquarium substrate, flow and plant requirements remain unknown.',
      'Wild habitat is documented, but captive shoaling, group size and territorial behaviour are not established.',
      'Not assessed. Compatibility cannot be inferred from freshwater occurrence or family membership.',
      'Breeds after summer rains in nature; captive spawning, eggs, incubation and parental care remain undocumented in the sources reviewed.',
      feed('Wild diet includes aquatic invertebrates and grass seeds. A complete captive diet and proportions have not been verified.', 'No species-specific feeding method or captive ration was found; do not substitute an unsupported generic barb schedule.', 'No validated community-feeding behaviour or group protocol is available.', 'No captive fry first-food schedule was verified.'),
      'Captive lifespan, disease sensitivities and commercial stock quality remain unknown. Avoid presenting unsupported care as established fact.',
      'This is a research-incomplete care area despite a researched identity and natural history. More captive husbandry evidence is needed before recommendations.'
    )
  }),
  'puntigrus-tetrazona': profile('puntigrus-tetrazona', {
    reviewedOn: '2026-12-28',
    identification: 'Tiger barb — Puntigrus tetrazona (Bleeker, 1855), family Cyprinidae. Historical combinations include Capoeta tetrazona, Barbus tetrazona and Puntius tetrazona. Probably native to central and southern Sumatra, Indonesia. Commercial “tiger barbs” include selectively bred strains and some fish of uncertain identity.',
    adultSizeAndFootprint: 'Maximum recorded adult size about 6 cm standard length. An 80 × 30 cm base is the published smallest starting footprint. Allow additional space for a shoal of at least 8–10 and for robust swimming activity.',
    originAndHabitat: 'Probably endemic to central and southern Sumatra, with records from the Indragiri, Batang Hari and Musi systems. The natural microhabitat is incompletely documented; related Bornean congeners use forest streams and tributaries with sand and stones.',
    waterAndStability: 'Published aquarium range: 20–26°C, pH 5.0–8.0 and GH 1–20 dGH. Wild stock is likely to do best toward the acidic-to-neutral and softer end; commercial strains are more adaptable. KH and TDS targets are not established.',
    flowOxygenSubstrate: 'A well-decorated aquarium with floating or overhanging vegetation and driftwood roots or branches is suitable. Maintain good filtration and open swimming space; avoid stagnant water and overcrowding.',
    socialBehaviour: 'Boisterous, gregarious barb with loose hierarchies and male rivalry. Keep at least 8–10 to reduce attention directed at other fish and allow natural social behaviour. Inadequate numbers or cramped conditions increase fin-nipping and conflict.',
    dietAndHealth: 'Omnivorous, likely taking aquatic invertebrates, smaller amounts of plant matter and detritus. Feed quality flakes or granules with regular Daphnia, Artemia and bloodworm. Some vegetable content is appropriate. Commercially farmed strains can be weak or deformed through inbreeding.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not verified. Most trade fish are commercially produced; wild examples are rarely sold. There is ongoing uncertainty about the identity of some farmed “aquarium tiger barbs”, so verify the source and do not assume every colour form is taxonomically identical.',
    breeding: 'Egg-scattering free spawner with no parental care. A controlled setup uses a dim spawning tank with mesh, marbles, fine-leaved plants or spawning mops so adults cannot reach the eggs. Remove adults after spawning. Eggs hatch in about 24–48 hours and fry become free-swimming around a day later; begin with infusoria-grade food, then microworm or Artemia nauplii.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable with robust, active fish of comparable size and compatible water needs. Not suitable with timid, slow-moving or long-finned fish such as many bettas, angelfish and fancy livebearers; fin-nipping risk remains even in groups.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a dependable captive lifespan range.', 'Resolve the identity of commercially farmed ornamental forms.', 'Confirm exact captive fry feeding frequency and growth schedule.', 'No universal KH or TDS target is established.', 'Check current South African import and invasive-species requirements.'],
    sources: [
      { label: 'Seriously Fish — Puntigrus tetrazona', url: 'https://www.seriouslyfish.com/species/puntigrus-tetrazona/' },
    ],
    appliedResearchNotes: notes(
      'Tiger barb — Puntigrus tetrazona (Bleeker, 1855). Historical names include Barbus tetrazona and Puntius tetrazona. Commercial “tiger barbs” can include strains of uncertain identity.',
      'Maximum adult size about 6 cm standard length. An 80 × 30 cm base is the published smallest starting footprint; increase space for a shoal.',
      'Provide open swimming space, robust filtration, plants and driftwood cover. Avoid cramped conditions.',
      '20–26°C; pH 5.0–8.0; GH 1–20 dGH. Wild stock likely favours softer, acidic-to-neutral water; farmed strains are more adaptable.',
      'Well-decorated layout with floating or overhanging vegetation and driftwood roots or branches.',
      'Boisterous shoaling barb with male rivalry. Keep at least 8–10; small groups and cramped conditions can intensify fin-nipping.',
      'Conditional with robust, active, similarly sized fish. Avoid timid, slow or long-finned tankmates.',
      'Egg-scattering free spawner; no parental care. Eggs hatch in 24–48 hours and fry swim freely around a day later. Remove adults and start fry on infusoria-grade foods.',
      feed('Quality flakes or granules, Daphnia, Artemia and bloodworm, with some vegetable content.', 'Offer varied small foods and observe the entire shoal; avoid overfeeding.', 'A group of 8–10 or more helps reduce harassment of other fish, but does not remove all fin-nipping risk.', 'Infusoria-grade food for the first few days, then microworm or Artemia nauplii; exact feeding frequency is not established.'),
      'Some farmed strains may be weak or deformed through inbreeding. Quarantine new fish and avoid assuming all trade forms have identical robustness.',
      'Not compatible with many slow or long-finned community fish. Confirm the identity of trade strains before applying the species profile.'
    )
  }),
  'betta-splendens': profile('betta-splendens', {
    reviewedOn: '2027-01-01',
    identification: 'Siamese fighting fish (Betta) — Betta splendens Regan, 1910; family Osphronemidae. Domestic colour and fin forms are selectively bred forms of this species. Some metallic trade strains may have complex hybrid ancestry, but do not assume every domestic Betta is a multi-species hybrid.',
    adultSizeAndFootprint: 'Usually about 5–7 cm body length, with show finnage increasing overall length. Provide a heated, covered aquarium of at least 20 L with adequate horizontal swimming space; larger, well-structured aquaria are easier to keep stable.',
    originAndHabitat: 'Native to Southeast Asia, especially the lower Mekong and Chao Phraya regions. Wild habitats include shallow, slow-moving or standing waters such as vegetated marshes, floodplains and rice-field margins.',
    waterAndStability: 'Freshwater. A practical captive range is 24–28°C, pH 6.0–8.0 and GH about 4–12 dGH. Keep temperature stable and water clean; domestic strains tolerate a wider chemistry range than some wild Betta species.',
    flowOxygenSubstrate: 'Use gentle filtration with a baffled outlet or sponge filter, dense planting and clear access to the surface. Provide a secure lid, warm humid air space and broad leaves or resting perches near the surface. Avoid strong current, especially for heavy-finned forms.',
    socialBehaviour: 'Adult males are strongly territorial toward other male Betta splendens and may attack fish with similar colours or flowing fins. Individual temperament varies. A single male is the safest default; females are not automatically safe in groups and sororities require specialist management and substantial space.',
    dietAndHealth: 'Primarily insectivorous/carnivorous, taking aquatic and terrestrial invertebrates. Use a quality Betta pellet or small floating granule as a staple, supplemented with Daphnia, Artemia, mosquito larvae and other suitable live or frozen invertebrates. Feed small measured portions once or twice daily, vary the diet, remove leftovers and monitor body condition. Avoid treating plant-heavy generic flakes as a complete staple.',
    lifespanGrowthSourcing: 'Often kept for approximately 2–5 years; lifespan varies with genetics, breeding line, husbandry and health. Many ornamental fish are captive-bred and selected for colour and finnage.',
    breeding: 'Bubble-nest breeder with male paternal care. A compatible conditioned pair is introduced under close supervision in warm, calm water with a floating nest anchor. The male builds and guards the nest; eggs are placed in the bubbles and the male retrieves falling eggs and larvae. Remove the female if aggression escalates and remove the male once fry are free-swimming. Do not publish one fixed egg count or hatch schedule as universal; both vary between pairs and conditions.',
    communitySuitability: { verdict: 'Conditional', reason: 'A single Betta may coexist with carefully selected peaceful tankmates in a sufficiently spacious, planted, low-flow aquarium, but individual temperament determines success. Avoid persistent fin-nippers, fast competitive feeders, similar-looking long-finned fish and any fish that harass the Betta. Shrimp may be hunted; compatibility is not guaranteed.' },
    southAfricaLegal: '',
    unresolved: ['Captive lifespan varies widely and does not support one guaranteed maximum.', 'Exact egg counts, hatch timing and fry development depend on temperature and brood conditions.', 'Community compatibility must be assessed by the individual fish and aquarium layout.'],
    sources: [
      { label: 'University of Florida IFAS — Evolution, Culture, and Care for Betta splendens', url: 'https://ask.ifas.ufl.edu/publication/fa212' },
      { label: 'OATA — How to look after Siamese fighting fish (Bettas)', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-siamese-fighting-fish-bettas/' },
      { label: 'Anabantoid Association of Great Britain — Betta splendens care guidelines', url: 'https://aagb.org/PDF/Bettaguide.pdf' },
      { label: 'Care and Use of Siamese Fighting Fish for Research', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9334006/' }
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Siamese fighting fish (Betta). Scientific name: Betta splendens. Domestic colour and fin forms remain one species record; do not assume every ornamental strain is a multi-species hybrid.'] },
      { section: '2. Physical characteristics', notes: ['Males commonly have longer fins and a more prominent beard; females often have shorter fins and may show an ovipositor. These traits vary by domestic strain, especially in short-fin Plakats.'] },
      { section: '3. Aquarium size and environment', notes: ['Use a heated, covered aquarium of at least 20 L, with gentle filtration, planting, resting leaves and direct surface access.'] },
      { section: '4. Water parameters', notes: ['Target 24–28°C, pH 6.0–8.0 and GH 4–12 dGH for domestic captive strains; stability and clean water matter.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Avoid strong flow. Heavy-finned varieties may struggle in current; use broad-leaved rests and keep sharp decor away from delicate fins.'] },
      { section: '6. Feeding and nutrition', notes: ['Offer small portions of a quality Betta staple and rotate suitable aquatic invertebrates. Monitor intake, body condition and leftovers.'] },
      { section: '7. Behaviour and temperament', notes: ['Keep adult males singly. Female groups are not a beginner default; temperament and hierarchy can change.'] },
      { section: '8. Tankmates and compatibility', notes: ['Compatibility is individual. Avoid persistent fin-nippers, fast competitive feeders and similar-looking long-finned fish; shrimp may be prey.'] },
      { section: '9. Breeding and reproduction', notes: ['Bubble-nest breeder. The male guards the nest and retrieves eggs/larvae; supervise the pair and separate adults at appropriate stages.'] },
      { section: '10. Health and common problems', notes: ['Poor water quality, cold conditions, fin damage and chronic stress increase health risks. A tight lid helps maintain a warm humid air layer above the water.'] },
      { section: '11. Special considerations', notes: ['The labyrinth organ allows atmospheric-air breathing but does not replace clean water, filtration or adequate aquarium space.'] },
      { section: '12. Overall care assessment', notes: ['Easy to moderate depending on fin form and setup; heavy-finned show strains need especially gentle flow and careful fin-health monitoring.'] }
    ]
  }),
  'herotilapia-multispinosa': profile('herotilapia-multispinosa', {
    reviewedOn: '2026-12-28',
    identification: 'Rainbow cichlid — Herotilapia multispinosa, a Central American cichlid from eastern Honduras, Nicaragua and Costa Rica. The genus is currently treated as monotypic in specialist aquarium references. The fish is comparatively peaceful for a Central American cichlid, though breeding pairs become territorial.',
    adultSizeAndFootprint: 'Specialist aquarium sources describe typical captive adults around 10–12 cm, while the same profile lists a maximum recorded size of 17.5 cm standard length. Preserve this distinction rather than treating the smaller aquarium observation as a maximum. A 90 × 38 cm base is a published starting reference.',
    originAndHabitat: 'Occurs in eastern Honduras and throughout Nicaragua and Costa Rica. Common habitats include turbid lakes, swamps and marshes with soft muddy substrates, low-to-moderate flow and vegetation.',
    waterAndStability: 'Published aquarium range: 22–28°C, pH 7.0–8.0 and GH 0–20 dGH. Natural populations may experience warmer conditions, but aquarium care guidance is narrower. Maintain stable pH and clean water; KH and TDS targets are not established.',
    flowOxygenSubstrate: 'Use sand or smooth substrate, planted cover, shaded areas and open swimming space. Slow-to-moderate flow and moderate lighting are recommended. The species may dig around plants or move sand when breeding.',
    socialBehaviour: 'Peaceful by Central American cichlid standards. Pair formation and breeding can increase territoriality, particularly between mature males. Sexing is difficult; males may have more pointed dorsal and anal fins, but this is not a definitive standalone test.',
    dietAndHealth: 'Omnivorous with substantial algae and plant material in the natural diet, including filamentous algae and surface growth. Offer a quality cichlid pellet as staple, vegetable/spirulina foods and varied frozen or live foods such as brine shrimp.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not confirmed. Aquarium observations often describe smaller adults than the maximum standard-length record. Do not replace the larger recorded maximum with the typical captive observation.',
    breeding: 'Substrate spawner. A pair cleans a smooth rock or broad leaf; both parents fan the eggs. Eggs may hatch within about two days, and fry become free-swimming up to a week later. Parents dig pits and guard young. Reported egg counts and exact fry schedules vary; do not apply a fixed clutch number.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful, similarly sized fish, including appropriate tetras, barbs and smaller peaceful cichlids. A breeding pair becomes territorial and may harass fish approaching the spawning area.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan and a reliable adult-size distribution.', 'Verify minimum group and pair-formation requirements.', 'Confirm exact clutch size, incubation variability and fry feeding schedule.', 'No universal KH or TDS target is established.', 'Check current South African import and invasive-species requirements.'],
    sources: [
      { label: 'Seriously Fish — Herotilapia multispinosa', url: 'https://www.seriouslyfish.com/species/herotilapia-multispinosa/' },
      { label: 'Biotope Aquarium Project — Herotilapia multispinosa', url: 'https://biotopeaquariumproject.com/fish/herotilapia-multispinosa-bleher/herotilapia-multispinosa-khardina/' },
      { label: 'Greater Chicago Cichlid Association — Rainbow Cichlid', url: 'https://www.gcca.net/art-pics/cichlid-profiles-list/central-american-cichlids/131-herotilapia-multispinosa.html' }
    ],
    appliedResearchNotes: notes(
      'Rainbow cichlid — Herotilapia multispinosa, a comparatively peaceful Central American cichlid from Honduras, Nicaragua and Costa Rica. The genus is treated as monotypic in the reviewed aquarium profile.',
      'Typical captive adults are often described around 10–12 cm, while a maximum record of 17.5 cm standard length is listed. A 90 × 38 cm base is a specialist starting reference.',
      'Provide planted cover, open swimming space and a secure sand substrate. Allow room for a territorial breeding pair.',
      '22–28°C; pH 7.0–8.0; GH 0–20 dGH. Maintain stable pH; KH/TDS targets are not established.',
      'Sand or smooth substrate, plants and shaded cover; slow-to-moderate flow and moderate lighting. Pairs may dig pits when breeding.',
      'Peaceful for a Central American cichlid, but mature breeding pairs defend a spawning area. Sexing by fin shape alone is uncertain.',
      'Conditional with peaceful, similarly sized fish. Give breeding pairs space and avoid aggressive Central American cichlids.',
      'Substrate spawner on smooth rock or broad leaf. Both parents fan eggs and guard larvae; eggs may hatch in about two days and fry become free-swimming up to a week later.',
      feed('Quality cichlid pellets, vegetable/spirulina foods and varied frozen/live foods such as brine shrimp.', 'Include a meaningful vegetable/algal component alongside complete prepared food and suitable protein foods.', 'Monitor access during pair formation and breeding; territorial adults may exclude other fish from the spawning area.', 'Fry schedule and first-food timing were not fully verified; use appropriately small foods after yolk absorption and maintain water quality.'),
      'Can dig around plants and substrate during breeding. Provide stable hardscape and avoid assuming all peaceful behaviour persists during spawning.',
      'Preserve the discrepancy between typical captive size and the larger maximum standard-length record. Do not use the smaller aquarium observation as the maximum.'
    )
  }),
  'anomalochromis-thomasi': profile('anomalochromis-thomasi', {
    reviewedOn: '2026-12-28',
    identification: 'African butterfly cichlid — Anomalochromis thomasi (Boulenger, 1915), family Cichlidae. Historical combination: Paratilapia thomasi. Native to forest streams in Sierra Leone, Guinea and Liberia. The genus is currently treated as monotypic, although trade colour forms may warrant further taxonomic attention.',
    adultSizeAndFootprint: 'Maximum recorded adult size about 8 cm standard length. An 80 × 30 cm base is a published reference for a small group. Males are reported larger than females, but no reliable sex-specific length ranges were established.',
    originAndHabitat: 'Native to forest streams in Sierra Leone, Guinea and Liberia. Habitat is shaded by overhanging vegetation and water may be tea-coloured from tannins released by decaying organic matter.',
    waterAndStability: 'Published aquarium range: 23–27°C, pH 5.5–7.5 and GH 1–15 dGH. Other care sheets report slightly different values; use the specialist range as a guide and maintain stable conditions. KH and TDS targets are not established.',
    flowOxygenSubstrate: 'Provide flat stones for spawning, clay-pot or root caves, driftwood and plant cover. It does not normally uproot plants. Gentle filtration and low-to-moderate flow are suitable.',
    socialBehaviour: 'Peaceful and loosely gregarious; best maintained in a small group. A group of six or more juveniles can be grown on to allow compatible pairs to form naturally. Breeding pairs defend a territory and become more assertive.',
    dietAndHealth: 'Accepts quality cichlid pellets and varied live or frozen foods. No specialist dietary ratio is established; provide a complete staple and suitable invertebrate foods. Maintain stable water and monitor subordinate fish for feeding access.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not confirmed. Juveniles may appear dull in shops and develop stronger colour after settling. Several trade colour forms exist; do not assume every form is taxonomically identical without evidence.',
    breeding: 'Monogamous substrate spawner. The female cleans a flat rock or broad leaf and lays eggs; the male fertilises them. Up to about 500 eggs are reported. Eggs hatch in roughly 48 hours; parents move larvae among shallow pits, and fry become free-swimming after about a further 72 hours. Microworm or Artemia nauplii can be offered after yolk absorption; parental brood care may continue for about a month.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful and suitable with small, calm fish such as small characins, other peaceful African dwarf cichlids, Corydoras and smaller anabantoids. Avoid vigorous or aggressive tankmates; breeding pairs defend their territory.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a dependable captive lifespan range.', 'Confirm differences among trade colour forms and whether any represent distinct taxa.', 'Confirm fry growth rates and detailed feeding intervals.', 'No universal KH or TDS target is established.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Anomalochromis thomasi', url: 'https://www.seriouslyfish.com/species/anomalochromis-thomasi' },
      { label: 'Aquarium Industries — African Butterfly Cichlid care sheet', url: 'https://www.aquariumindustries.com.au/wp-content/uploads/2015/03/Cichlid-African-Butterfly.pdf' }
    ],
    appliedResearchNotes: notes(
      'African butterfly cichlid — Anomalochromis thomasi (Boulenger, 1915), formerly Paratilapia thomasi. Native to shaded forest streams in Sierra Leone, Guinea and Liberia.',
      'Maximum adult size about 8 cm standard length. An 80 × 30 cm base is a published reference for a small group. No reliable male/female length ranges are established.',
      'A small group aquarium with flat spawning stones, caves, roots, driftwood and plants. It does not normally uproot plants.',
      '23–27°C; pH 5.5–7.5; GH 1–15 dGH. KH/TDS targets are not established.',
      'Provide flat rocks, clay-pot or root caves, driftwood and plants. Gentle filtration and low-to-moderate flow.',
      'Peaceful, loosely gregarious dwarf cichlid; keep a small group and allow compatible pairs to form. Breeding pairs defend a territory.',
      'Suitable with small, calm characins, peaceful dwarf cichlids, Corydoras and smaller anabantoids. Avoid vigorous or aggressive fish.',
      'Monogamous substrate spawner. Eggs hatch in about 48 hours; larvae are moved to pits and become free-swimming after a further roughly 72 hours. Microworm or Artemia nauplii after yolk absorption; parents guard young.',
      feed('Quality cichlid pellets and varied live/frozen invertebrate foods.', 'Offer a complete staple with regular suitable live/frozen foods; confirm all members of the group feed.', 'Keep calm tankmates and provide more than one feeding area if a breeding pair defends its territory.', 'Microworm or Artemia nauplii after yolk absorption; exact daily feeding frequency was not established.'),
      'Shy fish may be stressed by vigorous tankmates. Provide stable water and cover; monitor the group as pairs form.',
      'Trade colour forms may represent variation or unresolved taxa. Do not assign a separate species identity without evidence.'
    )
  }),
  'apistogramma-agassizii': profile('apistogramma-agassizii', {
    reviewedOn: '2026-12-28',
    identification: 'Agassiz’s dwarf cichlid — Apistogramma agassizii (Steindachner, 1875), family Cichlidae. Historical combinations include Apistogramma parva and Geophagus agassizii. Found across much of the Amazon/Solimões basin. Colour and pattern vary by locality; preserve collection data and do not mix uncertain locality forms casually.',
    adultSizeAndFootprint: 'Specialist reference maximums are about 7.5 cm standard length for males and 5 cm for females. A 60 × 30 cm base is a published reference for a single pair; groups require more space. Males are larger, more colourful and develop longer fins.',
    originAndHabitat: 'Ranges from the upper Río Ucayali in Peru eastward through much of the Amazon/Solimões basin to the Capim River in Brazil. Inhabits slower tributaries and creeks with accumulated leaf litter and sheltered cover.',
    waterAndStability: 'Published aquarium range: 22–29°C and GH 0–10 dGH. The specialist profile lists pH 3.0–4.0 for some wild populations and explicitly notes that this very acidic value may be required for breeding by some wild fish; it is not a universal target for commercial captive-bred stock. Confirm locality and source history. KH/TDS targets are not established.',
    flowOxygenSubstrate: 'Use soft sand, wood roots and branches, shaded caves, leaf litter and floating plants. Keep lighting subdued and flow gentle. Stable, mature water is important; avoid very large abrupt water changes in lightly stocked setups.',
    socialBehaviour: 'Captive-raised fish may suit carefully planned community aquaria. Wild fish are best kept alone or with small dither fish and ideally not mixed with other Apistogramma. The female guards eggs and fry and can become highly aggressive towards the male in a small aquarium.',
    dietAndHealth: 'Primarily carnivorous, feeding on benthic invertebrates. Offer live/frozen Artemia, Daphnia and chironomid larvae regularly; many accept prepared foods, with pellets often preferred to flakes. Avoid overfeeding and maintain stable mature water.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not confirmed. Numerous selectively bred ornamental forms exist. Locality forms can differ in colour and pattern and may be distinct populations; keep collection information where available.',
    breeding: 'Cave or crevice substrate spawner. The female lays eggs in a sheltered cavity and provides post-spawning care to eggs and fry. In small aquaria she may become hyper-aggressive towards the male, who may need to be removed. Exact clutch size, incubation and fry first-food schedule were not established in the reviewed profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'Captive-raised fish can work in a carefully planned community with small peaceful species. Wild fish are better kept alone or with small dither fish; do not mix locality forms or combine casually with other Apistogramma. Breeding females defend fry.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify a dependable captive lifespan range.', 'Confirm locality-specific water requirements and captive breeding conditions.', 'Find reliable egg counts, incubation period and fry first-food schedule.', 'No universal KH or TDS target is established.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Apistogramma agassizii', url: 'https://www.seriouslyfish.com/species/apistogramma-agassizii/' },
    ],
    appliedResearchNotes: notes(
      'Agassiz’s dwarf cichlid — Apistogramma agassizii (Steindachner, 1875). Historical names include Apistogramma parva and Geophagus agassizii. Locality forms vary; retain collection data and avoid casual mixing.',
      'Males reach about 7.5 cm standard length and females about 5 cm in the specialist reference. A 60 × 30 cm base is a published reference for one pair; groups need more space.',
      'Use soft sand, wood roots, shaded caves, leaf litter and floating cover. Keep flow gentle and water mature and stable.',
      '22–29°C; GH 0–10 dGH. pH 3.0–4.0 is reported for some wild populations and breeding, not as a universal target for commercial stock. KH/TDS not established.',
      'Soft sand, roots, branches, leaf litter, shaded caves and subdued lighting. Avoid strong flow and abrupt large water changes.',
      'Captive-raised fish may suit carefully planned communities. Wild fish are best alone or with small dither fish; females guard eggs and fry and may attack males.',
      'Conditional. Captive-raised fish only with carefully selected small peaceful species; wild locality forms need conservative housing and should not be mixed casually with other Apistogramma.',
      'Cave/crevice substrate spawner. Female guards eggs and fry; she may become highly aggressive toward the male in small aquaria. Clutch and incubation details remain unresolved.',
      feed('Live/frozen Artemia, Daphnia and chironomid larvae; quality prepared pellets are often accepted.', 'Offer small invertebrate foods regularly and observe body condition; avoid overfeeding.', 'Provide sheltered feeding areas; wild fish and brooding females may need separation from tankmates or males.', 'No verified fry first-food schedule or feeding frequency was found.'),
      'Needs a mature, stable aquarium. Avoid abrupt large water changes and monitor aggression around breeding caves.',
      'Do not use pH 3–4 as a universal target: the source associates it with some wild populations and breeding, while commercial captive-raised fish are more adaptable.'
    )
  })
};
