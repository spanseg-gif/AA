export type FishResearchProfile = {
  id: string;
  status: 'researched-draft' | 'research-incomplete';
  reviewedOn: string;
  identification: string;
  adultSizeAndFootprint: string;
  originAndHabitat: string;
  waterAndStability: string;
  flowOxygenSubstrate: string;
  socialBehaviour: string;
  dietAndHealth: string;
  lifespanGrowthSourcing: string;
  breeding: string;
  communitySuitability: { verdict: 'Yes' | 'Conditional' | 'No' | 'Not assessed'; reason: string };
  southAfricaLegal: string;
  unresolved: string[];
  sources: { label: string; url: string }[];
  researchChecklist?: { section: string; items: string[] }[];
  appliedResearchNotes?: { section: string; notes: string[] }[];
};

export const FISH_RESEARCH_CHECKLIST = [
  { section: '1. Fish identification', items: [
    'Common name',
    'Scientific name',
    'Other common names, trade names and synonyms',
    'Fish type and classification',
    'Family',
    'Genus',
    'Natural distribution',
    'Natural habitat',
    'Wild-caught or captive-bred status'
  ]},
  { section: '2. Physical characteristics', items: [
    'Adult size — male',
    'Adult size — female',
    'Maximum recorded adult size',
    'Body shape and distinguishing physical features',
    'Sexual differences and reliable sex identification',
    'Growth rate and development',
    'Expected lifespan in captivity'
  ]},
  { section: '3. Aquarium size and environment', items: [
    'Suggested minimum aquarium volume, with assumptions',
    'Recommended aquarium dimensions — length, width and height',
    'Required swimming space and usable footprint',
    'Suitable aquarium setup',
    'Open swimming areas',
    'Hiding places, shelters and territory',
    'Plant and decoration requirements',
    'Lighting requirements',
    'Water flow and current requirements',
    'Oxygenation and surface movement requirements',
    'Filtration requirements and adult bioload'
  ]},
  { section: '4. Water parameters', items: [
    'Temperature — preferred and tolerated range',
    'pH — preferred and tolerated range',
    'GH (general hardness)',
    'KH (carbonate hardness)',
    'TDS (total dissolved solids)',
    'Salinity, where applicable',
    'Ammonia considerations and sensitivity',
    'Nitrite considerations and sensitivity',
    'Nitrate considerations and sensitivity',
    'Water stability requirements',
    'Sensitivity to sudden parameter changes and swings'
  ]},
  { section: '5. Substrate and aquarium layout', items: [
    'Recommended substrate',
    'Suitable substrate alternatives',
    'Unsuitable or potentially harmful substrate',
    'Bottom-dwelling and foraging requirements',
    'Digging, sifting or burrowing behaviour',
    'Plant compatibility and plant disturbance',
    'Wood, rock, cave and shelter requirements',
    'Natural habitat simulation and aquascape'
  ]},
  { section: '6. Feeding and nutrition', items: [
    'Natural diet',
    'Dietary classification and feeding guild',
    'Suitable aquarium foods',
    'Suitable commercial and prepared foods',
    'Live food requirements or options',
    'Frozen food requirements or options',
    'Vegetable and plant-matter requirements',
    'Feeding frequency and portion guidance',
    'Special nutritional requirements',
    'Feeding competition and feeding behaviour'
  ]},
  { section: '7. Behaviour and temperament', items: [
    'Temperament',
    'Activity level',
    'Preferred swimming region',
    'Day, dusk or night activity',
    'Territorial behaviour',
    'Aggression and triggers',
    'Shoaling or schooling behaviour',
    'Social hierarchy and conspecific interactions',
    'Minimum group size',
    'Preferred group size',
    'Male-to-female ratio, where applicable'
  ]},
  { section: '8. Tankmates and compatibility', items: [
    'Suitable tankmates',
    'Conditionally suitable tankmates and conditions',
    'Incompatible fish and reasons',
    'Shrimp compatibility and predation risk',
    'Crayfish compatibility and predation or injury risk',
    'Snail compatibility',
    'Other invertebrate compatibility',
    'Predation risks based on adult size and mouth/gape',
    'Competition risks — territory, activity and feeding',
    'Community aquarium suitability — Yes, Conditional or No, with reasons'
  ]},
  { section: '9. Breeding and reproduction', items: [
    'Type of breeding and reproductive mode',
    'Livebearer or egg-layer; specific reproductive method',
    'Breeding behaviour and courtship',
    'Sexual maturity — age and/or size',
    'Reliable sexing features and breeding sex ratio',
    'Conditioning diet and breeding preparation',
    'Breeding conditions and environmental triggers',
    'Temperature and water conditions for breeding',
    'Spawning requirements and egg-laying location',
    'Number of eggs or offspring, where documented',
    'Egg incubation and development period',
    'Fry or young development',
    'Parental care or absence of parental care',
    'Fry first foods and feeding schedule',
    'Fry survival, grow-out and separation considerations',
    'Breeding difficulty and responsible rehoming considerations'
  ]},
  { section: '10. Health and common problems', items: [
    'Common diseases and health conditions',
    'Parasites and parasite risks',
    'Bacterial infections',
    'Fungal infections',
    'Known genetic vulnerabilities',
    'Stress indicators and warning signs',
    'Common causes of illness',
    'Water-quality sensitivity and health consequences',
    'Quarantine requirements',
    'Prevention and evidence-based care',
    'Medication sensitivities, including salt or copper where species-specific evidence supports them'
  ]},
  { section: '11. Special considerations', items: [
    'Beginner suitability and reasons',
    'Intermediate or advanced care requirements',
    'Special equipment requirements',
    'Special dietary needs',
    'Wild-caught or captive-bred sourcing considerations',
    'Conservation status',
    'South African legal, import, possession and invasive-species considerations',
    'Common identification mistakes and look-alike species',
    'Important species-specific warnings'
  ]},
  { section: '12. Overall care assessment', items: [
    'Overall difficulty level',
    'Community suitability — Yes, Conditional or No, with explanation',
    'Main care challenges',
    'Recommended aquarium conditions',
    'Essential things an aquarist should know before acquiring this fish'
  ]}
] as const;

export function createPendingFishResearchProfile(id: string): FishResearchProfile {
  const pending = '';
  return {
    id, status: 'research-incomplete', reviewedOn: 'Not yet reviewed',
    identification: pending, adultSizeAndFootprint: pending, originAndHabitat: pending,
    waterAndStability: pending, flowOxygenSubstrate: pending, socialBehaviour: pending,
    dietAndHealth: pending, lifespanGrowthSourcing: pending, breeding: pending,
    communitySuitability: { verdict: 'Not assessed', reason: 'Compatibility has not yet been researched; do not treat this listing as stocking approval.' },
    southAfricaLegal: pending,
    unresolved: FISH_RESEARCH_CHECKLIST.flatMap(section => section.items),
    sources: [],
    researchChecklist: FISH_RESEARCH_CHECKLIST.map(section => ({ section: section.section, items: [...section.items] }))
  };
}


const CORYDORADINAE_GROUP_RESEARCH = {
  reviewedOn: '2026-12-26',
  adultSizeAndFootprint: 'There is no single aquarium volume or footprint that suits every Corydoras. Choose the species first, then size the aquarium for its adult body size, activity, same-species group, filtration and bioload. Corydoras spend much of their time moving and feeding along the bottom, so usable floor area and open foraging routes matter at least as much as litres. Long rectangular tanks generally provide more useful bottom area than tall tanks of similar volume. Do not use a retailer’s generic 60 L+ figure as a universal minimum.',
  flowOxygenSubstrate: 'Corydoras breathe primarily through their gills and can supplement oxygen uptake by gulping atmospheric air. The air passes through a thin-walled, highly vascularised posterior intestine where gas exchange occurs; residual gas is expelled through the vent. This is intestinal air breathing, not labyrinth breathing: Corydoras do not possess a labyrinth organ. Occasional brief surface gulps can be normal. Repeated or prolonged surfacing, several fish gasping together, rapid gill movement or lingering at the surface warrants checks of temperature, dissolved oxygen and surface movement, ammonia, nitrite and possible gill irritation or disease. Provide smooth fine sand or smooth rounded gravel; avoid sharp or abrasive substrate. Keep open areas for foraging and turning, with plants, wood and shaded retreats nearby. Do not crowd the usable floor with hardscape.',
  socialBehaviour: 'Corydoras are social, group-living catfish. Keep at least four together; six or more of the same species is a stronger practical starting point for many commonly kept species. Eight to ten or more may be beneficial where adult size, floor area, filtration and feeding capacity allow. Tiny shoaling species such as pygmaeus and hastatus may benefit from larger same-species groups. A mixed collection of single Corydoras species is not a reliable substitute for a proper same-species group. Never increase numbers beyond what the aquarium can safely support.',
  dietAndHealth: 'Corydoras are bottom-foraging omnivores that search the substrate for small food items. They are not algae-eating cleaners and must not be expected to survive on leftovers. Provide a deliberate, varied diet that reaches the bottom in suitable pieces, including quality sinking foods and appropriate frozen or live foods. Spread food across more than one accessible area when needed so faster tankmates or dominant individuals do not monopolise it. Monitor body condition and ensure every fish is feeding.',
  appliedResearchNotes: [
    { section: '3. Aquarium size and environment', notes: [
      'Suggested minimum aquarium volume, with assumptions: No single litre minimum applies to all Corydoras. Select the species and group first; assess adult size, activity, floor dimensions, filtration and bioload. A retailer’s generic 60 L+ listing is not a universal minimum.',
      'Recommended aquarium dimensions — length, width and height: Use a long, suitably wide footprint with enough open bottom area for the adult group. A tall tank can provide litres without providing equivalent usable floor space.',
      'Required swimming space and usable footprint: Leave open substrate and clear routes for the group to forage and move together; increase usable floor area as group size or adult body size increases.',
      'Suitable aquarium setup: Provide open foraging areas alongside planted or wooded cover and shaded retreats. The bottom should be treated as active habitat, not leftover space.'
    ] },
    { section: '4. Water parameters', notes: [
      'Temperature — preferred and tolerated range: Requirements differ among species. Use the individual species’ supported range; do not apply one genus-wide temperature band.',
      'pH — preferred and tolerated range: Requirements differ among species. Match the selected species and maintain stable conditions rather than chasing a single genus-wide value.',
      'GH (general hardness): Check the individual species’ documented range. The reviewed group guide does not establish one shared GH target.',
      'KH (carbonate hardness): No single group-wide KH target is established by these sources; leave species-specific value unresolved until verified.',
      'TDS (total dissolved solids): No single group-wide TDS target is established by these sources; leave species-specific value unresolved until verified.',
      'Water stability requirements: Maintain clean, stable water and match the exact species rather than treating all Corydoras as identical.'
    ] },
    { section: '5. Substrate and aquarium layout', notes: [
      'Recommended substrate: Smooth fine sand supports natural sifting and foraging.',
      'Suitable substrate alternatives: Smooth, rounded gravel can work where it is not abrasive and the fish can forage safely.',
      'Unsuitable or potentially harmful substrate: Avoid sharp or abrasive material that may injure barbels or the underside.',
      'Bottom-dwelling and foraging requirements: Keep open substrate and feeding areas so the group can search the bottom naturally.',
      'Plant and decoration requirements: Plants and wood provide structure and cover, but leave open routes and foraging areas.',
      'Wood, rock, cave and shelter requirements: Provide nearby shaded retreats and cover without filling the entire floor with hardscape.'
    ] },
    { section: '6. Feeding and nutrition', notes: [
      'Natural diet: Corydoras forage for small food items in and on the substrate; genus-level sources describe small invertebrates and other organic food items.',
      'Suitable aquarium foods: Provide quality sinking foods in pieces appropriate to the fish. Supplement with suitable frozen or live foods as part of a varied diet.',
      'Feeding frequency and portion guidance: Ensure food reaches the bottom and is available to all individuals. Spread food across multiple spots if competition prevents slower fish from eating.',
      'Feeding competition and feeding behaviour: Do not rely on leftovers. Surface and midwater fish may intercept food before it reaches the Corydoras; monitor each fish’s body condition and access.'
    ] },
    { section: '7. Behaviour and temperament', notes: [
      'Temperament: Generally peaceful and non-territorial, although individuals may compete for food at feeding points.',
      'Preferred swimming region: Most species forage on the bottom. Pygmaeus and hastatus are notable small species that also use midwater.',
      'Shoaling or schooling behaviour: Corydoras often associate loosely, forage near one another, separate and regroup; they do not need to remain in a rigid synchronized school.',
      'Minimum group size: At least four is a lower practical floor, not a guarantee of ideal social conditions.',
      'Preferred group size: Six or more of the same species is a useful starting point for many common species; eight to ten or more can be better where space, filtration and feeding capacity allow. Pygmaeus and hastatus may benefit from larger groups.',
      'Male-to-female ratio, where applicable: No universal group sex ratio is established by the reviewed sources.'
    ] },
    { section: '8. Tankmates and compatibility', notes: [
      'Suitable tankmates: Choose peaceful species whose water requirements overlap and which do not harass Corydoras or prevent them from reaching food.',
      'Conditionally suitable tankmates and conditions: Other bottom-dwellers require assessment for space, feeding competition and whether they dominate or harass the bottom area.',
      'Incompatible fish and reasons: Avoid aggressive or predatory fish that can injure, harass or swallow Corydoras; assess adult size and behaviour rather than relying on a blanket community label.',
      'Community aquarium suitability — Yes, Conditional or No, with reasons: Often suitable with peaceful, compatible fish when water needs, bottom space and feeding access are appropriate. This is not approval for every community combination.'
    ] },
    { section: '9. Breeding and reproduction', notes: [
      'Breeding behaviour and courtship: Genus-level references describe seasonal associations with rising water and cooler rain influx; spawning cues and exact conditions vary by species and should not be copied as a universal recipe.',
      'Spawning requirements and egg-laying location: Egg placement differs among species and may include plants, glass, rocks or sheltered surfaces. Confirm the individual species before giving a specific spawning-site instruction.'
    ] },
    { section: '11. Special considerations', notes: [
      'Common identification mistakes and look-alike species: Julii Cory and Three-Lined Cory are frequently confused in trade. Glass & Gill distinguishes the finer, separate spotting of Julii from the reticulated pattern and lateral markings of Three-Lined Cory; confirm identity from reliable diagnostic features, not the shop label alone.',
      'Important species-specific warnings: Pygmaeus and hastatus are small and may use midwater; their tiny adult size does not make them safe with predatory tankmates or exempt them from group, food-size and filtration needs.',
      'Important species-specific warnings: Glass & Gill lists Black Venezuela as Osteogaster aenea complex and notes the older trade name “schultzei”. Treat “Black Venezuela” as a trade colour designation, not a separate confirmed species without specimen-level evidence. Orange Venezuela is also a trade label; the listing alone does not establish a scientific identity.'
    ] }
  ],
  sources: [
    { label: 'Glass & Gill — Corydoras care and species guide (South Africa)', url: 'https://www.glassandgill.co.za/pages/corydoras' },
    { label: 'Glass & Gill — Corydoras group size guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/should-corydoras-be-in-groups' },
    { label: 'Glass & Gill — Corydoras aquarium setup guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/the-perfect-corydoras-aquarium' },
    { label: 'Glass & Gill — Corydoras feeding guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/what-do-corydoras-eat' },
    { label: 'Glass & Gill — Best tankmates for Corydoras', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/best-tank-mates-for-corydoras' },
    { label: 'Glass & Gill — Corydoras water parameters guide', url: 'https://www.glassandgill.co.za/blogs/the-complete-guide-to-corydoras/corydoras-water-parameters-temperature-ph-hardness' },
    { label: 'A-Z Animals — Cory catfish genus overview', url: 'https://a-z-animals.com/animals/cory-catfish/' },
    { label: 'Creature Companion — 10 common Cory catfish types', url: 'https://creature-companions.in/10-common-types-of-cory-catfish/' },
    { label: 'The Spruce Pets — 12 Corydoras species', url: 'https://www.thesprucepets.com/cory-species-1381075' },
    { label: 'Graham et al. — Aerial respiration in Corydoras aeneus', url: 'https://www.researchgate.net/publication/237986846_Aerial_respiration_in_the_catfish_Corydoras_aeneus_Callichthyidae' },
    { label: 'PubMed — Intestinal adaptations and aerial respiration', url: 'https://pubmed.ncbi.nlm.nih.gov/12597538/' },
    { label: 'Practical Fishkeeping — Why Corydoras take gulps from the surface', url: 'https://www.practicalfishkeeping.co.uk/features/why-do-corydoras-take-gulps-from-the-surface/' }
  ]
};

export function createCorydoradinaeResearchProfile(id: string): FishResearchProfile {
  const base = createPendingFishResearchProfile(id);
  const remaining = FISH_RESEARCH_CHECKLIST.flatMap(section => section.items);
  return {
    ...base,
    reviewedOn: CORYDORADINAE_GROUP_RESEARCH.reviewedOn,
    adultSizeAndFootprint: CORYDORADINAE_GROUP_RESEARCH.adultSizeAndFootprint,
    flowOxygenSubstrate: CORYDORADINAE_GROUP_RESEARCH.flowOxygenSubstrate,
    socialBehaviour: CORYDORADINAE_GROUP_RESEARCH.socialBehaviour,
    communitySuitability: {
      verdict: 'Not assessed',
      reason: 'Group-level social and respiratory guidance is available, but compatibility must be assessed for the individual species, aquarium and proposed tankmates.'
    },
    unresolved: remaining,
    appliedResearchNotes: CORYDORADINAE_GROUP_RESEARCH.appliedResearchNotes.map(section => ({ section: section.section, notes: [...section.notes] })),
    sources: [...CORYDORADINAE_GROUP_RESEARCH.sources]
  };
}

const legalPending = 'South African import, possession, collection and invasive-species requirements have not yet been checked against current official schedules for this species.';

export const FISH_RESEARCH_PROFILES: Record<string, FishResearchProfile> = {
  'corydoras-adolfoi': {
    ...createCorydoradinaeResearchProfile('corydoras-adolfoi'),
    id: 'corydoras-adolfoi', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Adolfo’s Cory — Hoplisoma adolfoi (Burgess, 1982), formerly Corydoras adolfoi. Family Callichthyidae, subfamily Corydoradinae. Native to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Often confused with Hoplisoma duplicareum; colour pattern alone may not reliably separate them.',
    adultSizeAndFootprint: 'Seriously Fish records up to 60 mm standard length; FishBase reports 5.7 cm standard length for male/unsexed specimens; ScotCat gives approximately 5.5 cm for males and 6 cm for females. Treat about 5.5–6 cm as a practical adult-length guide, noting measurement differences. A reliable species-specific minimum aquarium footprint was not established; plan a suitable open bottom area for a same-species group rather than inventing a litre minimum.',
    originAndHabitat: 'Apparently highly localised to the upper Rio Negro near São Gabriel da Cachoeira, Brazil. Inhabits pristine blackwater tributaries and flooded forest; natural water is typically tea-coloured, very soft, low-conductivity and acidic.',
    waterAndStability: 'Common-ground care guidance: temperature 22–26°C; pH approximately 6.0–7.0; soft water, with GH around 1–8 dGH as a practical overlap rather than a strict biological limit. Source-specific broader values are retained separately where they differ. KH: no defensible species-specific target found; keep buffering stable. TDS: no validated species-specific target found; a published Corydoras laboratory protocol uses TDS to control remineralised RO water but does not establish one universal species target. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline).'
    flowOxygenSubstrate: 'Use gentle filtration, good oxygenation, fine sand (preferred) or clean smooth rounded gravel, driftwood, leaf litter and sheltered cover. Avoid sharp substrate and excessive current. Corydoras breathe mainly through gills and supplement oxygen uptake by gulping air for intestinal gas exchange; they do not have a labyrinth organ. Occasional brief gulps can be normal; repeated surfacing or group gasping requires immediate water-quality and oxygen checks.',
    socialBehaviour: 'Peaceful, gregarious and bottom-oriented. Seriously Fish recommends at least 4–6. Beginner guidance: aim for six or more of the same species when footprint, filtration and feeding capacity allow. Females tend to be larger and broader-bodied, especially when gravid; juveniles are difficult to sex.',
    dietAndHealth: 'Foraging omnivore. Beginner food suggestions: suitable small sinking foods as a dependable staple, with appropriately sized frozen or live invertebrate foods as optional variety. Examples include small insect larvae and crustaceans. These are food-type suggestions, not required brands or products. Do not rely on leftovers or describe the fish as an aquarium cleaner. Maintain excellent water quality.',
    lifespanGrowthSourcing: 'A dependable species-specific captive lifespan, growth curve and trade proportions of wild-caught versus captive-bred fish were not established. Ask for provenance. Handle carefully: stiff pectoral-fin spines can puncture skin and cause painful injuries.',
    breeding: 'Oviparous egg-layer. Seriously Fish describes breeding similarly to other Corydoras. A suggested breeder group ratio is about two males per female. Cooler-water changes with increased oxygenation and flow may stimulate spawning, but this is not a guaranteed protocol. Eggs are commonly placed on aquarium glass; fine-leaved plants or spawning mops can be offered. Remove adults or eggs after spawning. Reported incubation is about 3–4 days; after yolk absorption, fry can take very small live foods such as microworms or newly hatched Artemia. Fry raising requires excellent water quality.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful with small, non-aggressive fish that share its soft-water and temperature needs. Avoid predatory or boisterous tankmates and assess bottom-feeding competition. Adult shrimp may coexist depending on species and conditions; shrimplets, eggs and fry may be eaten.' },
    southAfricaLegal: 'South African import, possession and invasive-species status has not yet been checked against current official schedules for this species.',
    unresolved: ['Reliable species-specific minimum aquarium footprint and group bioload', 'Resolve published temperature and pH conflicts against locality-specific evidence', 'Species-specific KH and TDS guidance', 'Captive lifespan and growth curve', 'Verified captive-bred versus wild-caught trade proportions', 'Detailed fry survival and grow-out protocol', 'Current South African import and possession requirements'],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Adolfo’s Cory.', 'Scientific name: Hoplisoma adolfoi (Burgess, 1982); formerly Corydoras adolfoi.', 'Family: Callichthyidae; subfamily: Corydoradinae.', 'Natural distribution: Upper Rio Negro near São Gabriel da Cachoeira, Brazil; other locality reports need confirmation.', 'Natural habitat: Very soft, low-conductivity blackwater tributaries and flooded forest.', 'Wild-caught or captive-bred status: Trade proportions not verified; ask for provenance.'] },
      { section: '2. Physical characteristics', notes: ['Adult size — male: approximately 5.5 cm reported by ScotCat; FishBase reports 5.7 cm standard length for male/unsexed specimens.', 'Adult size — female: approximately 6 cm reported by ScotCat; females tend to be larger and broader-bodied.', 'Maximum recorded adult size: Seriously Fish reports 60 mm standard length; standard length and total length are not interchangeable.', 'Sexual differences: mature females are generally broader and rounder, especially when gravid; juveniles are difficult to sex.', 'Expected lifespan in captivity: no sufficiently reliable species-specific figure confirmed.'] },
      { section: '3. Aquarium size and environment', notes: ['Suggested minimum aquarium volume, with assumptions: no reliable species-specific minimum confirmed; do not invent a litre figure.', 'Recommended aquarium dimensions — length, width and height: exact dimensions unresolved; prioritise a long, open bottom footprint for a group.', 'Required swimming space and usable footprint: leave clear substrate for group foraging and movement.', 'Suitable aquarium setup: soft-water, blackwater-influenced layout with gentle filtration, cover and open sand.', 'Water flow and current requirements: gentle filtration; avoid excessive current.', 'Oxygenation and surface movement requirements: maintain good oxygenation and surface movement without excessive flow.'] },
      { section: '4. Water parameters', notes: ['Temperature — preferred and tolerated range: Seriously Fish 20–26°C; FishBase 22–26°C; older ScotCat guidance is warmer. Conservative reference: 22–26°C, subject to source/locality.', 'pH — preferred and tolerated range: Seriously Fish 4.0–7.0; FishBase gives a broader range. Wild habitat is acidic; favour stable soft acidic-to-neutral water.', 'GH (general hardness): Seriously Fish 1–5 dGH; wild habitat is very soft.', 'KH (carbonate hardness): no reliable species-specific target confirmed.', 'TDS (total dissolved solids): no reliable species-specific target confirmed; wild habitat is low conductivity.', 'Ammonia and nitrite: keep at 0 / undetectable.', 'Nitrate: keep low and avoid chronic accumulation.', 'Water stability requirements: avoid abrupt parameter swings; match source water and acclimate carefully.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Recommended substrate: fine sand.', 'Suitable substrate alternatives: smooth rounded gravel kept scrupulously clean.', 'Unsuitable or potentially harmful substrate: sharp or abrasive substrate.', 'Bottom-dwelling and foraging requirements: provide open bottom area for natural foraging.', 'Wood, rock, cave and shelter requirements: driftwood branches, leaf litter and sheltered cover.'] },
      { section: '6. Feeding and nutrition', notes: ['Natural diet: foraging omnivore taking small food items.', 'Dietary classification and feeding guild: omnivorous bottom forager.', 'Suitable aquarium foods: small sinking foods as a staple; offer variety.', 'Live food requirements or options: small live invertebrates, such as microworms or newly hatched Artemia, are options, especially for fry.', 'Frozen food requirements or options: suitably sized frozen invertebrate foods can add variety.', 'Feeding frequency and portion guidance: feed portions that reach the bottom and are eaten; monitor body condition and ensure all fish feed.', 'Feeding competition and feeding behaviour: do not rely on leftovers or algae-cleaning behaviour.'] },
      { section: '7. Behaviour and temperament', notes: ['Temperament: peaceful and gregarious.', 'Preferred swimming region: primarily bottom-dwelling.', 'Shoaling or schooling behaviour: social, group-living Corydoradinae.', 'Minimum group size: Seriously Fish recommends at least 4–6.', 'Preferred group size: aim for six or more of the same species where footprint and filtration allow.'] },
      { section: '8. Tankmates and compatibility', notes: ['Suitable tankmates: small, peaceful fish with matching soft-water and temperature requirements.', 'Conditionally suitable tankmates and conditions: other bottom-dwellers only where space and feeding access are sufficient.', 'Incompatible fish and reasons: predatory or aggressive fish that can injure, harass or swallow them.', 'Shrimp compatibility and predation risk: adult shrimp may coexist depending on species and conditions; shrimplets may be eaten.', 'Community aquarium suitability: Conditional — depends on water chemistry, peaceful behaviour, bottom-space availability and food access.'] },
      { section: '9. Breeding and reproduction', notes: ['Type of breeding and reproductive mode: oviparous egg-layer.', 'Breeding behaviour and courtship: similar to other Corydoras; mature females become visibly full of eggs.', 'Breeding conditions and environmental triggers: cooler, large water changes with increased oxygenation and flow are reported breeder triggers; not guaranteed.', 'Spawning requirements and egg-laying location: eggs commonly placed on aquarium glass; fine-leaved plants or spawning mops can be offered.', 'Egg incubation and development period: about 3–4 days reported.', 'Fry first foods and feeding schedule: very small live foods such as microworms or newly hatched Artemia after yolk absorption.', 'Fry survival, grow-out and separation considerations: remove adults or eggs after spawning; excellent water quality is important.'] },
      { section: '10. Health and common problems', notes: ['Stress indicators and warning signs: repeated surfacing, group gasping, rapid gill movement, loss of appetite or persistent hiding require investigation.', 'Common causes of illness: poor water quality, oxygen problems, abrupt parameter changes and stress should be checked first.', 'Medication sensitivities: no species-specific salt or copper sensitivity verified; do not invent a blanket claim.', 'Handling warning: pectoral-fin spines can puncture skin; use care when netting or transferring.'] },
      { section: '11. Special considerations', notes: ['Beginner suitability and reasons: peaceful, but soft-water habitat and unresolved aquarium-size evidence mean it is not automatically suitable for every beginner community.', 'Common identification mistakes and look-alike species: can be confused with Hoplisoma duplicareum; colour pattern alone may not reliably distinguish them.', 'Important species-specific warnings: pectoral-fin spines can cause painful punctures. Occasional surface air-gulping is normal; persistent or group gasping is not.'] },
      { section: '12. Overall care assessment', notes: ['Overall difficulty level: moderate practical care; peaceful, but benefits from soft, stable water and excellent maintenance. Species-specific difficulty ratings vary.', 'Community suitability: Conditional — match water, temperament, bottom space and feeding access.', 'Main care challenges: correct identification, suitable soft water, stable conditions, proper group size and fry-rearing water quality.', 'Essential things an aquarist should know: keep a same-species group, provide smooth substrate and dedicated sinking food, and do not treat the fish as a cleaner.'] }
    ],
    sources: [
      { label: 'Seriously Fish — Hoplisoma adolfoi species profile', url: 'https://www.seriouslyfish.com/species/hoplisoma-adolfoi/' },
      { label: 'FishBase — Hoplisoma adolfoi species summary', url: 'https://fishbase.org/summary/46040' },
      { label: 'ScotCat — Hoplisoma adolfoi factsheet', url: 'https://www.scotcat.com/factsheets/osteogaster_sp_cw010.htmfactsheets/hoplisoma_adolfoi.htm' },
      { label: 'Glass & Gill — Corydoras care and species guide (South Africa)', url: 'https://www.glassandgill.co.za/pages/corydoras' }
    ]
  },
  'nimbochromis-venustus': {
    id: 'nimbochromis-venustus', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Giraffe cichlid / Venustus, Nimbochromis venustus (Boulenger, 1908), a large predatory haplochromine cichlid. The common name refers to the giraffe-like dark blotches. It is an ambush predator, not a general-purpose Malawi community fish.',
    adultSizeAndFootprint: 'Seriously Fish records 250 mm standard length and a minimum base of 120 × 45 cm (about 205 L at its example height). This is a minimum reference, not a complete stocking allowance; adult mass was not found.',
    originAndHabitat: 'Endemic to Lake Malawi. Recorded in relatively shallow shoreline water (15 m or less), across rocky areas and soft mud/sand substrates.',
    waterAndStability: 'Aquarium reference: 24–28°C, pH 7.6–8.8, GH 10–25 dGH. Keep temperature and alkaline mineral conditions stable; a species-specific KH/TDS target was not established.',
    flowOxygenSubstrate: 'Use open swimming space, rock piles/caves and preferably sand or other soft substrate. Maintain strong biological filtration and good oxygenation appropriate to a large, meaty-food predator; exact flow rate is not specified by the source.',
    socialBehaviour: 'Naturally described as a loner. Males may be aggressive to one another. Keep singly, or use one male with several females only in a suitably large dedicated breeding set-up. It may lie against the substrate while ambushing prey.',
    dietAndHealth: 'Piscivore in nature. In aquaria it accepts dead meaty foods such as prawns and fish flesh; live feeder fish are not necessary. Avoid mammalian meat. Monitor bioload and water quality closely; species-specific medication sensitivity and disease incidence remain unverified.',
    lifespanGrowthSourcing: 'Adult size is documented; growth rate, lifespan and captive-bred/wild-caught proportions were not established in the source reviewed.',
    breeding: 'Maternal mouthbrooder. A breeding group reference is one male with 3–6 females in a dedicated aquarium of at least 120 cm length. Male displays and selects a flat rock or substrate depression; female collects fertilised eggs. Incubation duration, maturity age and fry first-food protocol still need a separate source check.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with robust, similarly large Lake Malawi fish that cannot be swallowed and that tolerate the same alkaline water. Smaller mbuna, small community fish and juveniles are prey risks; not suitable for a typical mixed community.' },
    southAfricaLegal: legalPending,
    unresolved: ['Adult mass and lifespan', 'KH/TDS tolerance and swing sensitivity', 'Specific flow/oxygen target', 'Disease and medication sensitivities', 'Maturity age, incubation duration and fry first foods', 'Current South African legal/import status'],
    sources: [{label:'Seriously Fish — Nimbochromis venustus',url:'https://www.seriouslyfish.com/species/nimbochromis-venustus'}]
  },
  'toxotes-jaculatrix': {
    id: 'toxotes-jaculatrix', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Banded archerfish, Toxotes jaculatrix (Pallas, 1767). Confirm identity carefully against other Toxotes species; trade names and juvenile markings can cause confusion.',
    adultSizeAndFootprint: 'FishBase records a maximum of 30 cm total length and a common length around 20 cm. A defensible minimum aquarium footprint has not yet been verified; do not use a small generic community-tank estimate.',
    originAndHabitat: 'Indo-West Pacific, from India eastwards through Southeast Asia and Oceania to northern Australia. Recorded in freshwater and brackish environments; estuarine and mangrove-edge habitat is important.',
    waterAndStability: 'FishBase lists tropical conditions around 25–30°C and freshwater/brackish ecology. A reliable species-specific pH, GH, KH, TDS and salinity range has not yet been confirmed. Do not assume it can be moved abruptly between salinities.',
    flowOxygenSubstrate: 'Surface-oriented fish associated with banks and overhanging vegetation. Aquarium design must provide unobstructed surface access, secure cover and room for feeding behaviour; exact current, substrate and oxygen targets need further research.',
    socialBehaviour: 'Archerfish are visual surface feeders and use water jets to knock prey from vegetation. Group structure, minimum group size and conspecific aggression for this species require further verification.',
    dietAndHealth: 'Known archerfish feeding ecology is strongly insectivorous at the surface. Species-specific aquarium diet breadth, vitamin needs, lifespan and medication sensitivity remain to be verified.',
    lifespanGrowthSourcing: 'Maximum length is recorded by FishBase; growth curve, lifespan and trade sourcing/captive-bred proportion are not yet verified.',
    breeding: 'Captive breeding details, maturity, courtship, egg type, salinity requirements through early life and larval foods are not yet verified for this profile.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist, surface-feeding fish with substantial adult size and possible salinity needs. Community choices must be assessed for adult size, water regime and competition at the surface; a generic community verdict would be unsafe.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank footprint and height', 'Full salinity and chemistry range', 'Social group requirements', 'Complete diet and lifespan', 'Captive breeding and larval requirements', 'Current South African legal/import status'],
    sources: [{label:'FishBase — Toxotes jaculatrix',url:'https://www.fishbase.se/summary/8229'}]
  },
  'toxotes-microlepis': {
    id: 'toxotes-microlepis', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Smallscale archerfish, Toxotes microlepis Günther, 1860. Distinguish from T. jaculatrix and T. chatareus using reliable identification references rather than trade labels alone.',
    adultSizeAndFootprint: 'FishBase records 15 cm standard length. A verified minimum aquarium footprint and adult mass were not found in the sources reviewed.',
    originAndHabitat: 'Mekong and Chao Phraya basins, Malay Peninsula, Sumatra and Borneo. Occurs in large rivers, along flowing and still shorelines with overhanging vegetation; more frequently found upstream from estuaries than some congeners.',
    waterAndStability: 'FishBase lists freshwater and brackish ecology. A species-specific temperature, pH, hardness, KH/TDS and salinity range still needs verification; do not infer exact salinity tolerance from habitat labels.',
    flowOxygenSubstrate: 'Shoreline habitat with overhanging vegetation and access to surface prey. Flow, substrate and dissolved-oxygen targets need a species-specific source check.',
    socialBehaviour: 'Surface-oriented archerfish. Group size, social hierarchy and compatibility with other archerfish species are not established in the sources reviewed.',
    dietAndHealth: 'FishBase records terrestrial insects, zooplankton, crustaceans and aquatic insect larvae. Aquarium feeding plan, lifespan, disease profile and medication sensitivity need further research.',
    lifespanGrowthSourcing: 'Maximum standard length and range are recorded; lifespan, growth rate and captive-bred/wild-caught trade proportions remain unknown.',
    breeding: 'Breeding mode, salinity at spawning and larval development, maturity and first foods remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Requires a specialist assessment of surface feeding, adult size, water regime and social needs. Do not assume compatibility with small fish or with other archerfish species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank footprint', 'Temperature and full chemistry range', 'Group size and interspecific behaviour', 'Aquarium feeding and lifespan', 'Breeding and larval salinity', 'Current South African legal/import status'],
    sources: [{label:'FishBase — Toxotes microlepis',url:'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=418&genusname=Toxotes&speciesname=microlepis'}]
  },
  'toxotes-chatareus': {
    id: 'toxotes-chatareus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Spotted / seven-spot archerfish, Toxotes chatareus (Hamilton, 1822). The Australian Museum uses “sevenspot archerfish”; verify spots and meristics where trade identification is uncertain.',
    adultSizeAndFootprint: 'Sources differ in how maximum length is expressed: FishBase reports up to 40 cm standard length, while the Australian Museum describes a specimen at 24 cm and gives a species maximum around 40 cm total length. Treat the 40 cm figure as an upper reference and resolve the measurement discrepancy before setting a tank minimum. Adult mass has not been verified.',
    originAndHabitat: 'South and Southeast Asia to New Guinea and northern Australia. Mainly recorded in brackish mangrove estuaries but also enters freshwater rivers, streams, lakes and billabongs; often near shaded banks with overhanging vegetation.',
    waterAndStability: 'FishBase lists freshwater/brackish ecology and tropical conditions around 25–30°C. It reports breeding in both fresh and brackish water, but that does not prove all life stages thrive at all salinities. Full pH/GH/KH/TDS and salinity ranges remain unverified.',
    flowOxygenSubstrate: 'Use a large, secure, surface-accessible aquarium with overhanging structure and open feeding space. Flow and substrate targets are not yet established.',
    socialBehaviour: 'A surface-feeding archerfish that shoots water at insects above the surface. Adult predation risk to smaller tankmates must be considered. Group size and conspecific social behaviour need more evidence.',
    dietAndHealth: 'FishBase records surface feeding on insects and floating material, with crustaceans and small fish also consumed. The Australian Museum describes swimming and floating insects as primary prey. Aquarium diet breadth, lifespan and medication sensitivities remain unverified.',
    lifespanGrowthSourcing: 'Maximum size is large for an aquarium fish; lifespan, growth and sourcing status need additional research.',
    breeding: 'FishBase reports breeding in fresh and brackish water during the wet season; females release buoyant eggs and reported fecundity is 20,000–150,000. Maturity, incubation and larval first foods still need verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Specialist large fish; small fish and crustaceans may be prey. Any tankmates must tolerate the same water regime and be too large to be swallowed. Confirm salinity through the animal’s life stage.' },
    southAfricaLegal: legalPending,
    unresolved: ['Tank footprint and vertical clearance', 'Full chemistry/salinity tolerances', 'Group behaviour', 'Lifespan and disease sensitivities', 'Larval rearing and maturity details', 'Current South African legal/import status'],
    sources: [
      {label:'Australian Museum — Seven-spot Archerfish',url:'https://australian.museum/learn/animals/fishes/sevenspot-archerfish-toxotes-chatareus/'},
      {label:'FishBase — Toxotes chatareus',url:'https://www.fishbase.se/summary/Toxotes-chatareus.html'}
    ]
  },
  'enteromius-fasciolatus': {
    id: 'enteromius-fasciolatus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'African banded barb / Red barb / Rooi-ghieliemientjie, Enteromius fasciolatus (Günther, 1868). Formerly placed in Barbus. FishBase also records the name Linyonga.',
    adultSizeAndFootprint: 'FishBase records 6 cm standard length. A species-specific minimum aquarium footprint and adult mass have not yet been verified.',
    originAndHabitat: 'Southern and central African inland waters, including Cunene, Okavango, upper and middle Zambezi (including Kafue), upper Kasai and upper Congo/Luapula systems. Associated with well-oxygenated but vegetated waters, floodplain channels and permanent lagoons.',
    waterAndStability: 'FishBase lists freshwater, pH around 6 and hardness 5–12 dH. Temperature, KH, TDS and tolerance of rapid chemistry changes need additional confirmation.',
    flowOxygenSubstrate: 'Well-oxygenated vegetated water is reported. Provide cover and oxygenation; exact current and substrate preferences require more species-specific evidence.',
    socialBehaviour: 'Reported as shy and most active in early morning and late afternoon, emerging in subdued light. Group size and hierarchy are not established in the sources reviewed.',
    dietAndHealth: 'Omnivorous: small worms, crustaceans, insects and plant matter; often feeds from plant surfaces. Aquarium diet should reflect this mixed feeding guild. Lifespan, growth rate and medication sensitivities are not verified.',
    lifespanGrowthSourcing: 'Adult standard length is documented. Wild range is broad in southern/central Africa; trade sourcing and captive-bred status need further checking.',
    breeding: 'FishBase reports seasonal movement during rains. Detailed spawning mode, maturity, egg development, parental care and fry foods remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with peaceful, similarly sized freshwater fish where oxygenation, cover and water conditions match. Its shy nature and activity pattern make boisterous competitors a concern; group requirement needs confirmation.' },
    southAfricaLegal: 'A southern African native species. Current collection, possession, transport and sale rules must be checked for the relevant province and catchment; do not collect from the wild without confirming permits and conservation rules.',
    unresolved: ['Minimum tank footprint and group size', 'Temperature, KH/TDS and swing tolerance', 'Detailed substrate/flow preferences', 'Lifespan and health sensitivities', 'Breeding and fry-rearing details', 'Provincial collection and possession rules'],
    sources: [{label:'FishBase — Enteromius fasciolatus',url:'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=516&genusname=Enteromius&speciesname=fasciolatus'}]
  },
  'dawkinsia-assimilis': {
    id: 'dawkinsia-assimilis', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Dawkinsia assimilis (Jerdon, 1849), often called Mascara barb. It belongs to the South Asian Dawkinsia complex; distinguish from D. filamentosa by mouth position, barbel proportions and other diagnostic characters, not colour alone.',
    adultSizeAndFootprint: 'FishBase records 11.15 cm standard length. No verified minimum aquarium footprint or adult mass was found in the reviewed source.',
    originAndHabitat: 'Endemic to India. FishBase records a variety of habitats, from slow-flowing bank areas with muddy substrate to clear rocky reaches and relatively fast-flowing water.',
    waterAndStability: 'Freshwater is recorded. Species-specific aquarium temperature, pH, GH/KH/TDS and swing tolerance require confirmation; do not copy D. filamentosa values automatically.',
    flowOxygenSubstrate: 'Habitat records range from slow muddy margins to clear, faster rocky reaches, indicating population/habitat variation. A precise aquarium flow and substrate prescription needs a specialist profile.',
    socialBehaviour: 'A schooling barb; related Dawkinsia husbandry suggests group living, but the minimum group size and adult aggression for D. assimilis need source confirmation.',
    dietAndHealth: 'A likely omnivorous forager, but the complete species-specific diet and disease/medication sensitivities need further research.',
    lifespanGrowthSourcing: 'FishBase records 11.15 cm SL. IUCN status in the FishBase record is Endangered (assessed 25 June 2020); confirm the current Red List assessment before publication. Trade origin and captive-bred availability are unverified.',
    breeding: 'Seriously Fish describes egg-scattering, free spawning without parental care for this species; controlled spawning uses a separate mature-water tank and egg-protection substrate. Maturity, exact fecundity and fry foods need more evidence.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially appropriate only in a large enough, peaceful riverine community with compatible flow and water chemistry. Its adult size and conservation status require careful sourcing; species-specific tankmate evidence remains incomplete.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum footprint and group size', 'Full chemistry and flow ranges', 'Species-specific diet and lifespan', 'Current IUCN assessment and conservation threats', 'Breeding maturity, fecundity and fry foods', 'South African import status'],
    sources: [
      {label:'FishBase — Dawkinsia assimilis',url:'https://www.fishbase.net.br/FieldGuide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=assimilis&pda=1&sps='},
      {label:'Seriously Fish — Dawkinsia assimilis',url:'https://www.seriouslyfish.com/species/dawkinsia-assimilis'}
    ]
  },
  'amatolacypris-trevelyani': {
    id: 'amatolacypris-trevelyani', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Border barb / Grens-ghieliemientjie, Amatolacypris trevelyani (Günther, 1877). Formerly placed in Barbus and later Pseudobarbus; the current genus Amatolacypris was erected in 2018. Keiskamma populations have reported genetic divergence and should not automatically be treated as identical to the Buffalo River type population.',
    adultSizeAndFootprint: 'Faunafri records 95 mm total length. A minimum aquarium footprint and adult mass have not been established from the sources reviewed.',
    originAndHabitat: 'South African endemic, known from the Buffalo and Keiskamma river systems in the Eastern Cape. Occurs in clear-water pools and riffles with rocky habitat and woody riparian vegetation; abundance is lower where riparian cover is poor.',
    waterAndStability: 'Freshwater river species. Aquarium temperature, pH, GH, KH, TDS and tolerance of captive conditions have not been established; do not invent a care range from other barbs.',
    flowOxygenSubstrate: 'Natural habitat includes clear flowing streams, pools and riffles over rocky habitat. High oxygen and clean, stable water are prudent habitat-derived considerations, but aquarium flow targets and substrate dimensions need verification.',
    socialBehaviour: 'Wild social structure, activity cycle and aquarium group size are not established in the sources reviewed.',
    dietAndHealth: 'Feeds on aquatic and terrestrial insects, especially mayfly nymphs, as well as seeds and algae. Captive diet, lifespan, growth, disease and medication sensitivities need more research.',
    lifespanGrowthSourcing: 'A South African native fish with a restricted river-system range. Do not recommend wild collection or trade sourcing without verifying conservation status, permits and provenance.',
    breeding: 'Breeds in spring and early summer. Detailed spawning substrate, maturity, egg development, parental care and fry feeding are not yet verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Not yet suitable for generic community advice. A riverine, oxygen-demanding native species with limited range; aquarium husbandry and legal sourcing must be established first.' },
    southAfricaLegal: 'South African native species. Check current provincial and national freshwater-fish collection, possession, transport and trade requirements before acquisition; verify current conservation listing and local catchment provenance. No wild-capture advice should be given.',
    unresolved: ['Current SANBI/IUCN conservation category', 'Captive husbandry trials and tank footprint', 'Water chemistry and temperature', 'Social group and activity cycle', 'Detailed breeding and fry care', 'Provincial legal/permit requirements'],
    sources: [{label:'Faunafri — Amatolacypris trevelyani',url:'https://faunafri.africamuseum.be/cloffa/table/taxon2/view?idtaxon%3Aint=13855'},{label:'SANBI Red List — Amatolacypris trevelyani',url:'https://speciesstatus.sanbi.org/taxa/detail/050/'}]
  },
  'puntius-titteya': {
    id: 'puntius-titteya', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Cherry barb, Puntius titteya (Deraniyagala, 1929); older combinations include Barbus titteya and Capoeta titteya. Commercial strains include selectively bred red and albino forms.',
    adultSizeAndFootprint: 'Seriously Fish records 50 mm standard length and a minimum base of 60 × 30 cm. Adult mass and lifespan are not established in the cited profile.',
    originAndHabitat: 'Endemic to the Kelani and Nilwala river basins in Sri Lanka’s southwestern wet zone. The species is commonly captive-farmed for the aquarium trade.',
    waterAndStability: 'Aquarium reference: 20–27°C, pH 6.0–8.0, GH 2–20 dGH. KH/TDS limits and tolerance of abrupt shifts are not specified; stable, clean water remains important.',
    flowOxygenSubstrate: 'Use a planted aquarium with cover and open swimming areas; provide gentle-to-moderate circulation and reliable filtration. Exact wild substrate and flow profile should be added from a habitat source in the next review.',
    socialBehaviour: 'Peaceful shoaling fish; keep at least 6–10. Males are slimmer and more colourful; adequate conspecific numbers reduce skittishness and improve display behaviour.',
    dietAndHealth: 'Small omnivore. Offer quality small pellets/flakes with regular small live/frozen foods such as Daphnia, Artemia and insect larvae. Species-specific lifespan, growth and medication sensitivity still need verification.',
    lifespanGrowthSourcing: 'Mostly commercially farmed according to Seriously Fish, including ornamental strains. Ask for captive-bred provenance; do not assume a colour strain is wild-type. Growth and lifespan remain unresolved.',
    breeding: 'Egg-scattering free spawner with no parental care. Condition adults, use a separate mature-water spawning tank with fine-leaved plants/mops or mesh/marbles to protect eggs, dim lighting and gentle aeration. Exact incubation and first-food details still need a source.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful and suitable for a carefully selected community of similarly sized, non-predatory fish. Maintain a proper group and avoid large predators or highly boisterous tankmates.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth curve', 'KH/TDS and rapid-swing tolerance', 'Specific natural substrate/current evidence', 'Disease and medication sensitivities', 'Egg incubation and fry first foods', 'South African import status'],
    sources: [{label:'Seriously Fish — Cherry barb',url:'https://www.seriouslyfish.com/species/puntius-titteya'}]
  },
  'desmopuntius-endecanalis': {
    id: 'desmopuntius-endecanalis', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Desmopuntius endecanalis (Roberts, 1989); older combinations include Systomus endecanalis and Puntius endecanalis. The genus placement has historically been treated tentatively in some taxonomic sources.',
    adultSizeAndFootprint: 'Seriously Fish records 50 mm standard length and a minimum base of 75 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Apparently endemic to the Kapuas River basin in West Kalimantan, Borneo, including the Danau Sentarum lake system. Exact habitat is unconfirmed; related species often occupy peat-swamp and blackwater streams with leaf litter and submerged vegetation.',
    waterAndStability: 'Aquarium reference: 19–26°C, pH 4.0–7.0, GH 1–8 dGH. These are husbandry recommendations, not proof that every wild locality has identical chemistry. KH/TDS and swing sensitivity are unreported.',
    flowOxygenSubstrate: 'A planted forest-stream style aquarium with soft substrate, dim light, roots, branches and leaf litter is recommended. Strong filtration is not required for its naturally sluggish-water context, but oxygenation and biological stability must be maintained.',
    socialBehaviour: 'Shoaling species; keep at least 8–10. Avoid vigorous or boisterous tankmates that may outcompete it. Sexual dimorphism is not confirmed; females are suspected to be fuller-bodied.',
    dietAndHealth: 'Probably a micropredator on small insects, worms, crustaceans and zooplankton. Feed appropriately sized live/frozen foods with quality small prepared foods; prepared food should not be the sole diet. Lifespan and medication sensitivity remain unknown.',
    lifespanGrowthSourcing: 'Maximum standard length recorded; lifespan, growth curve and captive-bred/wild-caught trade proportions need confirmation.',
    breeding: 'Breeding is unrecorded in the species account. Do not assume the reproductive details of congeners; maturity, spawning mode, egg care and fry foods remain unknown.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable for a peaceful Southeast Asian community with similarly sized fish and low competition at feeding time, but the exact habitat and reproductive biology remain incompletely documented.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirmed habitat and taxonomic notes', 'Lifespan/growth', 'KH/TDS and stability tolerances', 'Breeding biology and fry care', 'Disease/medication sensitivity', 'South African import status'],
    sources: [{label:'Seriously Fish — Desmopuntius endecanalis',url:'https://www.seriouslyfish.com/species/desmopuntius-endecanalis'},{label:'Eschmeyer’s Catalog of Fishes',url:'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60159'}]
  },
  'eirmotus-octozona': {
    id: 'eirmotus-octozona', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Eirmotus octozona, commonly sold as the false eight-banded barb. It can be confused in trade with E. insignis; confirm the eight-bar pattern and species identity.',
    adultSizeAndFootprint: 'Seriously Fish records 36 mm standard length and a minimum base of 60 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Origin is uncertain. Type-series aquarium fish were said to originate from Bueng Boraphet, Thailand, but subsequent sampling did not confirm the species there. Malaysian peat-swamp origin has been suggested; Bornean records may be E. insignis.',
    waterAndStability: 'Species-specific aquarium temperature, pH, GH, KH and TDS values need further source verification. Do not transfer water parameters from congeners whose habitats differ.',
    flowOxygenSubstrate: 'Related Eirmotus species inhabit shaded slow forest streams, swamps and peat forests with dense marginal vegetation, leaf litter or mud. This is contextual genus-level habitat information, not confirmed E. octozona habitat.',
    socialBehaviour: 'Shy shoaling fish; Seriously Fish recommends at least 8–10. It can be intimidated and outcompeted by larger or more boisterous fish.',
    dietAndHealth: 'Species-specific diet details and health/medication sensitivity remain insufficiently documented. Small live foods and appropriately sized prepared foods should be assessed after confirming feeding ecology.',
    lifespanGrowthSourcing: 'Adult length recorded; population origin, lifespan, growth and trade provenance remain uncertain. Ask suppliers for collection locality and exact identification.',
    breeding: 'Detailed species-specific breeding information has not yet been verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with very small, peaceful fish that will not intimidate or outcompete it. Not suitable for boisterous community tanks; its uncertain identity and origin require care.' },
    southAfricaLegal: legalPending,
    unresolved: ['Exact origin and current wild distribution', 'Water chemistry and temperature', 'Detailed diet and lifespan', 'Breeding biology', 'Trade identity and provenance', 'South African import status'],
    sources: [{label:'Seriously Fish — Eirmotus octozona',url:'https://www.seriouslyfish.com/species/eirmotus-octozona'}]
  },
  'dawkinsia-filamentosa': {
    id: 'dawkinsia-filamentosa', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Filament barb, Dawkinsia filamentosa (Valenciennes, 1844); formerly Leuciscus filamentosus and Puntius filamentosus. Adult male fin filaments vary by population and may be seasonal.',
    adultSizeAndFootprint: 'Seriously Fish records up to 120 mm standard length and recommends a base of at least 120 × 45 cm. FishBase reports a larger maximum total length (18 cm); retain the measurement distinction and do not confuse SL with TL. Adult mass is not verified.',
    originAndHabitat: 'Endemic to the Western Ghats of southern India, including Kerala, Tamil Nadu and Karnataka. Occurs in riverine habitats; a flowing-stream set-up is recommended.',
    waterAndStability: 'Aquarium reference: 20–25°C, pH 6.0–7.0, GH 2–15 dGH. KH/TDS and tolerance of rapid swings are not specified.',
    flowOxygenSubstrate: 'Use a river-style aquarium with water-worn rocks, sand and fine gravel, moderate current and high dissolved oxygen. It is intolerant of accumulated organic pollutants; maintain very clean water and regular water changes.',
    socialBehaviour: 'Schooling species; ideally 8–10. Active and sizeable; choose tankmates robust enough not to be intimidated. Males develop stronger colour and breeding tubercles.',
    dietAndHealth: 'Foraging omnivore taking worms, insects, crustaceans, plant material and organic debris. Provide varied live/frozen foods with quality prepared foods. Pristine water is important; specific medication sensitivities and lifespan are not established.',
    lifespanGrowthSourcing: 'Maximum size varies by source and measurement (12 cm SL in Seriously Fish; FishBase records 18 cm TL). Verify the specimen’s locality and adult form; trade sourcing and captive-bred availability need further checking.',
    breeding: 'Egg-scattering free spawner with no parental care. A separate spawning tank with egg-protective mesh/marbles or fine-leaved plants is recommended; exact maturity, incubation and fry first foods need confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a large, clean, well-oxygenated riverine community with similarly active fish. Too large and active for small or timid community species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve maximum size differences (SL/TL)', 'Adult mass and lifespan', 'KH/TDS and swing tolerance', 'Detailed breeding timing, incubation and fry diet', 'Health/medication sensitivities', 'South African import status'],
    sources: [{label:'Seriously Fish — Dawkinsia filamentosa',url:'https://www.seriouslyfish.com/species/dawkinsia-filamentosa'},{label:'FishBase — Dawkinsia filamentosa',url:'https://www.fishbase.org/summary/46164FieldGuide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=filamentosa&print=&sps='}]
  },
  'desmopuntius-pentazona': {
    id: 'desmopuntius-pentazona', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Five-banded barb, Desmopuntius pentazona. Do not confuse it with D. hexazona or other similarly barred Desmopuntius species.',
    adultSizeAndFootprint: 'Seriously Fish records 55 mm standard length and a minimum base of 80 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Most often associated with peat swamps and blackwater streams, still waters with submerged grasses, aquatic plants and dense riparian vegetation.',
    waterAndStability: 'Aquarium reference: 21–26°C, pH 4.0–7.0, GH 1–5 dGH. Very low mineral content and acidic conditions are part of the natural habitat context; KH/TDS limits and swing tolerance need direct confirmation.',
    flowOxygenSubstrate: 'Use a heavily planted or forest-stream aquarium with soft substrate, dim lighting, roots, branches and leaf litter. Strong flow is unnecessary; maintain stable oxygenation without creating a torrent.',
    socialBehaviour: 'Shoaling fish; maintain a group of at least 8–10. Avoid boisterous fish that may intimidate it or outcompete it for food.',
    dietAndHealth: 'Small omnivore/micropredator; feed small live/frozen invertebrates and suitable prepared foods. Lifespan, growth and medication sensitivity are not established in the reviewed sources.',
    lifespanGrowthSourcing: 'Adult standard length documented. Wild-caught/captive-bred trade proportions and lifespan need further research; ask for provenance if locality forms are relevant.',
    breeding: 'Like related small cyprinids, it is expected to be an egg-scattering free spawner, but species-specific breeding evidence and parental care need confirmation before publication as a definitive statement.',
    communitySuitability: { verdict: 'Conditional', reason: 'Appropriate only with peaceful, small, slow-to-moderate tankmates that tolerate soft acidic water. Avoid large, boisterous or highly competitive fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and chemistry swing sensitivity', 'Species-specific diet details', 'Confirm breeding mode, incubation and fry foods', 'Health/medication sensitivity', 'South African import status'],
    sources: [{label:'Seriously Fish — Desmopuntius pentazona',url:'https://www.seriouslyfish.com/species/desmopuntius-pentazona'}]
  },
  'haludaria-fasciata': {
    id: 'haludaria-fasciata', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Melon barb, Haludaria fasciata (Jerdon, 1849); historical trade labels include Puntius fasciatus and “ember”, “banded” or “black spot” barb. Colour and bar patterns vary among Western Ghats populations; avoid mixing locality forms where identity is important.',
    adultSizeAndFootprint: 'Seriously Fish records 70 mm standard length and a minimum base of 90 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Endemic to the Western Ghats of southern India, across Goa, Karnataka, Kerala and Tamil Nadu. Recorded in hill streams, major rivers, canals, ponds, lakes and ditches.',
    waterAndStability: 'Aquarium reference: 22–26°C, pH 6.0–7.5, GH 2–10 dGH. KH/TDS and rapid-swing tolerance are not specified.',
    flowOxygenSubstrate: 'A slow-flowing stream style with sand/gravel, smooth water-worn rocks, roots, branches, plants and leaf litter. Gentle filtration with some water movement is recommended.',
    socialBehaviour: 'Peaceful but a vigorous feeder that may outcompete timid or slow fish. Keep a mixed-sex group of at least 8–10; males display and compete for female attention.',
    dietAndHealth: 'Foraging omnivore taking diatoms, algae, detritus, small insects, worms, crustaceans and zooplankton. Feed a varied diet with live/frozen foods and quality prepared foods containing plant/algal matter. Lifespan and medication sensitivities need further research.',
    lifespanGrowthSourcing: 'Adult size and geographic range documented; lifespan, growth and captive-bred/wild-caught proportion not yet verified. Confirm source locality because the trade may mix colour forms.',
    breeding: 'Detailed species-specific breeding schedule, egg incubation, parental care and fry first foods require further research.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful for a barb and can suit a well-researched community of similarly sized fish, provided slower feeders are not outcompeted and group size is adequate.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and swing tolerance', 'Breeding and fry-rearing details', 'Disease/medication sensitivities', 'Locality form identity and trade sourcing', 'South African import status'],
    sources: [{label:'Seriously Fish — Haludaria fasciata',url:'https://www.seriouslyfish.com/species/haludaria-fasciata'}]
  },
  'enteromius-unitaeniatus': {
    id: 'enteromius-unitaeniatus', status: 'research-incomplete', reviewedOn: '2026-12-26',
    identification: 'Slender barb, Enteromius unitaeniatus, formerly placed in Barbus. SANBI notes that southern African populations differ morphologically from some Congo-basin material and that a taxonomic review is needed.',
    adultSizeAndFootprint: 'A reliable adult size and minimum aquarium footprint were not confirmed in the SANBI species account reviewed; do not publish an unverified size estimate.',
    originAndHabitat: 'Southern African populations include isolated localities in the Phongolo system and neighbouring Mozambique/Eswatini/South Africa. SANBI describes medium-to-strong flow over sandy bottoms in main river channels and sandy back-eddies near rapids; also present in open dams and lakes.',
    waterAndStability: 'Freshwater. Species-specific aquarium temperature, pH, GH, KH and TDS ranges were not available in the reviewed SANBI account.',
    flowOxygenSubstrate: 'Natural habitat suggests a riverine aquarium with sandy substrate, strong oxygenation and moderate-to-strong current, but the exact aquarium flow requirement needs direct husbandry evidence.',
    socialBehaviour: 'Schooling/group size, hierarchy and activity cycle not established in the reviewed source.',
    dietAndHealth: 'SANBI records aquatic invertebrates and grass seeds. Aquarium feeding regime, lifespan, disease and medication sensitivity require further research.',
    lifespanGrowthSourcing: 'SANBI notes geographically isolated populations and taxonomic uncertainty. Provenance and identification should be checked carefully; captive-bred availability and lifespan are not established.',
    breeding: 'SANBI reports breeding after summer rains. Spawning mode, maturity, eggs/young, parental care and fry diet remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only consider after adult size, group needs and aquarium water/flow requirements are verified. It is a river-channel species and should not be assumed suitable for a quiet-water community.' },
    southAfricaLegal: 'South African native-range species. Verify provincial collection, possession, transport and trade rules, and ensure exact catchment provenance. Do not encourage wild collection without permits.',
    unresolved: ['Adult size and tank footprint', 'Aquarium chemistry range', 'Group size and social behaviour', 'Lifespan and health profile', 'Detailed spawning and fry care', 'Current South African legal and conservation status'],
    sources: [{label:'SANBI Red List — Enteromius unitaeniatus',url:'https://speciesstatus.sanbi.org/taxa/detail/168/'}]
  },
  'puntigrus-tetrazona': {
    id: 'puntigrus-tetrazona', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Tiger barb, Puntigrus tetrazona (Bleeker, 1855); older combinations include Puntius tetrazona, Barbus tetrazona and Capoeta tetrazona. Aquarium-trade tiger barbs may include taxonomic confusion and heavily inbred ornamental strains.',
    adultSizeAndFootprint: 'Seriously Fish records 60 mm standard length and a minimum base of 80 × 30 cm. Adult mass is not recorded.',
    originAndHabitat: 'Probably endemic to central and southern Sumatra, Indonesia. Some Bornean records may be other congeners. Habitat is incompletely confirmed; forest streams and tributaries are suggested from related species.',
    waterAndStability: 'Aquarium reference: 20–26°C, pH 5.0–8.0, GH 1–20 dGH. Wild fish are recommended toward the acidic/soft end; KH/TDS and abrupt-swing tolerance need more evidence.',
    flowOxygenSubstrate: 'Decorated aquarium with floating/overhanging vegetation and driftwood roots/branches. Exact natural flow and substrate remain unconfirmed; maintain good filtration and oxygenation.',
    socialBehaviour: 'Gregarious with loose male hierarchies. Keep at least 8–10 to reduce pressure on other fish. Can be fin-nipping and boisterous, especially when kept in insufficient numbers or cramped conditions; avoid timid, slow, long-finned tankmates.',
    dietAndHealth: 'Likely omnivore taking aquatic invertebrates, plant matter and detritus. Feed quality prepared foods with regular Daphnia, Artemia and insect larvae. Monitor fin damage and stress; specific medication sensitivities and lifespan need research.',
    lifespanGrowthSourcing: 'Mostly commercially produced; wild specimens are rarely traded. Seriously Fish notes identity confusion and weak/deformed farmed fish from inbreeding. Ask for reputable captive-bred stock.',
    breeding: 'Egg-scattering free spawner with no parental care. Use a separate mature-water tank, dim lighting and egg-protective mesh/marbles or fine-leaved plants. Exact incubation and fry first foods remain to be documented.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can fit a robust, active community if kept in a sufficiently large group. Not suitable with slow, timid or long-finned species and may harass tankmates.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve aquarium-trade identity and strain health', 'Lifespan and growth', 'KH/TDS and swing tolerance', 'Specific disease/medication sensitivities', 'Incubation and fry first foods', 'South African import status'],
    sources: [{label:'Seriously Fish — Tiger barb',url:'https://www.seriouslyfish.com/species/puntigrus-tetrazona'}]
  },
  'betta-splendens': {
    id: 'betta-splendens', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Siamese fighting fish, Betta splendens Regan, 1910. The wild species is distinct from the many ornamental strains with altered colour and finnage; do not assume all trade fish represent wild-type biology.',
    adultSizeAndFootprint: 'Seriously Fish records 70 mm standard length and a minimum base of 45 × 30 cm (about 41 L at its example height) for a single male or pair. Tiny bowls/jars are not supported.',
    originAndHabitat: 'Native to central Thailand. Inhabits rice paddies, swamps, ditches, ponds and sluggish streams, often shaded by surface and marginal vegetation over mud, sand or leaf litter.',
    waterAndStability: 'Aquarium reference: 22–30°C, pH 6.0–8.0, GH 1–15 dGH. Natural waters can fluctuate seasonally, but captive fish still need stable, clean conditions. KH/TDS and swing thresholds need more research.',
    flowOxygenSubstrate: 'Use a planted, shaded aquarium with surface cover, floating plants, leaf litter and refuges. Avoid strong current; gentle sponge filtration is suitable. Keep the tank covered because bettas jump, but leave access to humid air above the surface for labyrinth breathing.',
    socialBehaviour: 'Adult males should be housed separately from other males. Best treated as a species-specific, carefully planned set-up rather than a standard community fish; individual temperament varies. Avoid fin-nipping or competitive tankmates.',
    dietAndHealth: 'Predominantly carnivorous, taking small aquatic invertebrates. Offer suitable high-quality betta pellets and varied small frozen/live foods. Lifespan, growth, common disease risks and medication sensitivities need a fuller evidence pass.',
    lifespanGrowthSourcing: 'Wild populations face habitat degradation and genetic contamination from introduced ornamental/other Betta forms. Trade fish are commonly selectively bred; distinguish wild conservation status from ornamental strain provenance.',
    breeding: 'Betta splendens is a bubble-nest builder; detailed courtship, maturity, conditioning, egg/fry timing and first-food requirements need a species-specific source pass before marking complete.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best kept alone or in a carefully evaluated individual set-up. Do not assume compatibility with other bettas or a generic community; long fins and individual aggression make tankmate selection highly specific.' },
    southAfricaLegal: legalPending,
    unresolved: ['Lifespan and growth', 'KH/TDS and swing sensitivity', 'Species-specific disease/medication profile', 'Full breeding protocol and fry foods', 'Wild versus ornamental sourcing and conservation', 'South African import status'],
    sources: [{label:'Seriously Fish — Betta splendens',url:'https://www.seriouslyfish.com/species/betta-splendens'}]
  },
  'herotilapia-multispinosa': {
    id: 'herotilapia-multispinosa', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Rainbow cichlid, Herotilapia multispinosa (Günther, 1867). A relatively peaceful Central American cichlid compared with many larger regional cichlids.',
    adultSizeAndFootprint: 'Seriously Fish records up to 175 mm standard length and a minimum base of 90 × 38 cm, although its narrative notes aquarium specimens often around 10 cm. FishBase records 17 cm total length. Treat the larger figure as the conservative adult planning value until this discrepancy is resolved; adult mass is unknown.',
    originAndHabitat: 'Central America, especially eastern Honduras, Nicaragua and Costa Rica. Inhabits turbid lakes, swamps and marshes with soft muddy bottoms.',
    waterAndStability: 'Aquarium reference: 22–28°C, pH 7.0–8.0, GH 0–20 dGH. FishBase records 7–8 pH and 9–20 dH in nature. KH/TDS and swing sensitivity are not specified.',
    flowOxygenSubstrate: 'Sand substrate is recommended; natural habitat is muddy. Provide plants and cover, subdued lighting and slow-to-moderate flow.',
    socialBehaviour: 'Forms pairs and both sexes are territorial, particularly around spawning. Described as peaceful for a Central American cichlid, but pair territories still require space.',
    dietAndHealth: 'Feeds on detritus, algae and plant material in nature. In aquaria offer quality cichlid pellets with plant/algal content and varied frozen/live foods. Lifespan, growth rate and medication sensitivity need more research.',
    lifespanGrowthSourcing: 'FishBase lists the species as Least Concern (assessment dated 17 June 2019); this is not a substitute for checking current trade sourcing. Lifespan and captive-bred proportion are not verified.',
    breeding: 'Substrate spawner. Pair cleans a smooth rock/slate; female lays eggs and male fertilises them. Both parents fan eggs; hatch is reported in about two days and fry become free-swimming roughly a week later. Both parents provide care; first foods need further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a carefully selected community with robust peaceful fish of compatible size. Breeding pairs become territorial; small fish and delicate tankmates may be at risk.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve adult size SL/TL/narrative discrepancy', 'Adult mass and lifespan', 'KH/TDS and swing tolerance', 'Disease/medication sensitivity', 'Fry first foods and parental care duration', 'South African import status'],
    sources: [{label:'Seriously Fish — Rainbow cichlid',url:'https://www.seriouslyfish.com/species/herotilapia-multispinosa'},{label:'FishBase — Herotilapia multispinosa',url:'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Herotilapia&SpeciesName=multispinosa&print=&sps='}]
  },
  'anomalochromis-thomasi': {
    id: 'anomalochromis-thomasi', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'African butterfly cichlid, Anomalochromis thomasi (Boulenger, 1915), formerly Paratilapia thomasi. The genus is monotypic in the cited profile, though traded colour forms may represent unresolved diversity.',
    adultSizeAndFootprint: 'Seriously Fish records 80 mm standard length and a minimum base of 80 × 30 cm. FishBase records 50 mm SL, a notable discrepancy requiring taxonomic/measurement review. Do not collapse the figures; plan conservatively and investigate.',
    originAndHabitat: 'Coastal rivers from Guinea to Liberia; occurs in shaded forest streams with overhanging vegetation and tannin-stained water.',
    waterAndStability: 'Aquarium reference: 23–27°C, pH 5.5–7.5, GH 1–15 dGH. FishBase records pH 6–8 and dH 5–12. KH/TDS and rapid-change tolerance remain unverified.',
    flowOxygenSubstrate: 'Provide flat rocks for spawning, roots, driftwood, clay-pot caves and cover. Plants are optional but useful; this species does not normally dig up substrate. Avoid vigorous flow and disruptive tankmates.',
    socialBehaviour: 'Peaceful and loosely gregarious; best maintained in a small group while young so pairs can form. Territorial when spawning. Males grow larger and females become rounder when carrying eggs.',
    dietAndHealth: 'Accepts quality cichlid pellets and varied live/frozen foods. Detailed natural feeding guild, lifespan, growth and medication sensitivity require more research.',
    lifespanGrowthSourcing: 'Wild origin is West African coastal rivers. Lifespan and trade sourcing are not established; verify the identity of colour/locality forms.',
    breeding: 'Substrate spawner. A bonded pair cleans a flat rock or broad leaf; female lays eggs and male fertilises. Both parents fan eggs; hatch is reported within about two days and fry become free-swimming after about a week. Raise young with suitable tiny live foods; exact first-food evidence remains to be added.',
    communitySuitability: { verdict: 'Yes', reason: 'A peaceful dwarf cichlid for a calm community with similarly small fish, Corydoras and small characins, provided spawning territories are respected. Avoid large or boisterous fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve 5 cm vs 8 cm standard-length discrepancy', 'Lifespan and growth', 'KH/TDS and swing tolerance', 'Natural diet and disease sensitivities', 'Exact fry first foods and parental care period', 'South African import status'],
    sources: [{label:'Seriously Fish — Anomalochromis thomasi',url:'https://www.seriouslyfish.com/species/anomalochromis-thomasi'},{label:'FishBase — Anomalochromis thomasi',url:'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=324&genusname=Anomalochromis&speciesname=thomasi'}]
  },
  'apistogramma-agassizii': {
    id: 'apistogramma-agassizii', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Agassiz’s dwarf cichlid, Apistogramma agassizii (Steindachner, 1875); former name Geophagus agassizii and synonym Apistogramma parva. Locality forms vary markedly; avoid mixing distinct forms when maintaining line identity.',
    adultSizeAndFootprint: 'Seriously Fish records males to 75 mm SL and females to 50 mm SL. A 60 × 30 cm base is cited for a single pair; larger groups need more space. Adult mass is not recorded.',
    originAndHabitat: 'Amazon/Solimões basin from the Ucayali in Peru to the Capim River in Brazil. Occupies slower tributaries and creeks with accumulated leaf litter.',
    waterAndStability: 'Aquarium reference: 22–29°C, GH 0–10 dGH. The profile lists pH 3–4 for some wild populations, while commercially produced fish are often more adaptable; this is not a universal target. KH/TDS and source-locality differences need careful assessment.',
    flowOxygenSubstrate: 'Soft sand, wood roots/branches, caves, dried leaf litter and shaded areas. Dim lighting and floating plants are useful. Keep flow gentle and avoid very large water changes; stability is important.',
    socialBehaviour: 'Males are larger, more colourful and have extended fins. Captive-raised fish are the better community choice; wild fish are better kept alone or with small dither fish and should not be mixed casually with other Apistogramma.',
    dietAndHealth: 'Carnivorous, feeding mainly on benthic invertebrates. Offer Artemia, Daphnia, chironomid larvae and suitable sinking prepared foods. Requires a mature, stable aquarium; detailed lifespan and medication sensitivity need more research.',
    lifespanGrowthSourcing: 'Wild locality forms are distinct in colour/pattern; trade includes captive-bred ornamental forms. Confirm origin and locality rather than assuming all A. agassizii have identical chemistry needs.',
    breeding: 'Cave-spawning dwarf cichlid; female provides primary egg and fry care while male defends territory. Exact maturity, clutch size, incubation and first foods should be completed from a species-specific breeding source before profile clearance.',
    communitySuitability: { verdict: 'Conditional', reason: 'Captive-raised fish may fit a peaceful community with suitable small tankmates. Wild fish and locality forms may need specialised soft/acidic water and should be maintained more conservatively.' },
    southAfricaLegal: legalPending,
    unresolved: ['Locality-specific chemistry ranges and KH/TDS', 'Lifespan/growth and adult mass', 'Disease and medication sensitivities', 'Exact spawning and fry-rearing figures', 'Captive-bred versus wild-caught sourcing', 'South African import status'],
    sources: [{label:'Seriously Fish — Apistogramma agassizii',url:'https://www.seriouslyfish.com/species/apistogramma-agassizii'}]
  },
  'pterophyllum-altum': {
    id: 'pterophyllum-altum', status: 'researched-draft', reviewedOn: '2026-12-26',
    identification: 'Altum angelfish, Pterophyllum altum. Distinguish from P. scalare and P. leopoldi; trade misidentification and hybrids are possible.',
    adultSizeAndFootprint: 'Seriously Fish records up to 178 mm total length but does not provide a minimum aquarium base. The tall fin profile requires a genuinely tall aquarium and adequate swimming length; a precise footprint and adult mass remain unverified.',
    originAndHabitat: 'Native to Colombia and Venezuela in the upper Rio Negro and upper Orinoco tributaries, including the Inírida and Atabapo.',
    waterAndStability: 'Aquarium reference: 28–32°C, pH 4.8–6.2, GH 0–5 dGH. Requires very soft, acidic water and high, stable temperature. KH/TDS values and rapid-swing tolerance need explicit verification.',
    flowOxygenSubstrate: 'Densely planted, well-covered aquarium with floating plants, broad leaves and overhanging roots. Soft sand/fine gravel; slow flow to reflect quiet rivers. Maintain high water quality and oxygenation without strong current.',
    socialBehaviour: 'Peaceful with suitably large tankmates, but anything small enough to swallow is prey. A group of juveniles may be grown on to allow a pair to form; detailed adult group requirements need more evidence.',
    dietAndHealth: 'Wild-caught fish can be difficult to feed and may initially require live foods before transition to frozen/prepared foods. Seriously Fish notes sensitivity to nitrate accumulation and stress-related disease; detailed medication sensitivities need more evidence.',
    lifespanGrowthSourcing: 'Many traded specimens are wild-caught according to Seriously Fish. Confirm provenance and quarantine carefully. Lifespan and growth curve are not yet verified.',
    breeding: 'Captive breeding is difficult and very soft, acidic water is required. A group of about six juveniles may yield a pair. Pairs lay eggs on vertical surfaces and may consume spawns; parental care and fry-rearing details require further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful, larger fish that tolerate very warm, soft, acidic water. Small tetras, guppies and other swallowable fish are prey; this is a demanding specialist species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Minimum tank height and footprint', 'Adult mass and lifespan', 'KH/TDS and stability thresholds', 'Complete social/group requirements', 'Detailed fry-rearing and first-food plan', 'Wild sourcing/conservation and South African import status'],
    sources: [{label:'Seriously Fish — Pterophyllum altum',url:'https://www.seriouslyfish.com/species/pterophyllum-altum'}]
  }
};


type CorySpeciesReview = {id:string;name:string;scientific:string;distribution:string;size:string;water:string;identity:string;social:string;breeding:string;sources:{label:string;url:string}[]};
const corySpeciesReviews: CorySpeciesReview[] = [{"id":"hoplisoma-axelrodi","name":"Axelrod’s Cory","scientific":"Hoplisoma axelrodi (Rössel, 1962); formerly Corydoras axelrodi","distribution":"Río Meta drainage, Colombia; precise localities remain limited.","size":"50 mm SL (Seriously Fish); FishBase reports 4.2 cm SL.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH approximately 2–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Often confused with H. loxozonum and C/CW-numbered lookalikes traded as “deckeri”; principal stripe typically runs around midbody.","social":"Peaceful, gregarious; keep 4–6 minimum, preferably 6+ same species where footprint allows.","breeding":"Egg-layer. FishBase describes female carrying 2–4 eggs between pelvic fins, fertilisation, then attachment of sticky eggs; batches may total around 100. Further fry details unresolved.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-axelrodi/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/12160"}]},{"id":"hoplisoma-metae","name":"Bandit Cory","scientific":"Hoplisoma metae (Eigenmann, 1914); formerly Corydoras metae","distribution":"Upper Río Meta and tributaries, eastern Colombia.","size":"50 mm SL (Seriously Fish); 4.8 cm SL (FishBase).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH 5–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Oblique dark posterior body bar ends at caudal-fin base without splitting; also called masked or Meta Cory.","social":"Peaceful, gregarious; maintain 4–6 or more of same species.","breeding":"Egg-layer; can be bred similarly to related Corydoradinae; species-specific fry timings not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-metae/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?c_code=170&genusname=Hoplisoma&speciesname=metae"}]},{"id":"scleromystax-barbatus","name":"Bearded Cory","scientific":"Scleromystax barbatus (Quoy & Gaimard, 1824); formerly Corydoras barbatus","distribution":"Coastal drainages of southeastern Brazil, Rio de Janeiro to Santa Catarina; freshwater streams and ponds.","size":"90–100 mm SL (Seriously Fish); 9.8 cm SL (FishBase).","water":"Common-ground care guidance: Temperature 20–24°C; pH 6.5–7.0; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Large-bodied Corydoradinae; males have facial bristles and are aggressively territorial toward other males. Needs substantial floor area; source recommends 120 × 45 cm base.","social":"Group-living, but multiple males should not be kept in small aquaria; plan sex composition and cover carefully.","breeding":"Egg-layer. Cooler, oxygenated water changes may stimulate spawning; eggs on glass, fine plants or spawning mops; incubation 3–4 days reported; fry need tiny live foods and excellent water quality.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/scleromystax-barbatus/"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/Scleromystax-barbatus"}]},{"id":"osteogaster-aenea","name":"Bronze Cory","scientific":"Osteogaster aenea (Gill, 1858); formerly Corydoras aeneus","distribution":"Type locality Trinidad; wider South American range is taxonomically uncertain and may represent a complex of similar species.","size":"75 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 23–27°C; pH 6.0–7.5; GH approximately 4–15 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Commercial “bronze Cory”, “schultzei” and “venezuelanus” names may be misapplied; most trade fish are farmed but lineage identity is unclear. Do not treat colour names as separate species.","social":"Peaceful, social; keep a same-species group, preferably 6+ if space and filtration permit.","breeding":"Captive breeding common in farmed bronze-coloured stocks, but commercial lineage identity often uncertain; avoid assigning detailed species-specific breeding protocol to unidentified strains.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-aenea/"}]},{"id":"brochis-splendens","name":"Emerald Cory","scientific":"Brochis splendens (Castelnau, 1855); formerly Corydoras splendens","distribution":"Amazon basin in Brazil, Peru, Ecuador and Colombia; type locality Río Tocantins.","size":"80 mm SL (Seriously Fish); large-bodied species.","water":"Common-ground care guidance: Temperature 22–28°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–15 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Aggregates in tributaries, backwaters, oxbows and marginal lakes. Juveniles may be sold as hi-fin Cory; 10–12 dorsal-fin rays help distinguish it from related Brochis.","social":"Peaceful and group-living; provide generous usable bottom area for adult size and bioload.","breeding":"Egg-layer; detailed species-specific incubation and fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-splendens/"}]},{"id":"osteogaster-sp-cw010","name":"Gold Laser / Orange Laser Cory CW010","scientific":"Osteogaster sp. CW010; undescribed/unnamed taxon. Common and trade names include Gold Laser Cory, Orange Laser Cory and Peru Orange Stripe Cory.","distribution":"Reported from Pucallpa, Peru; CW010 is an aquarium-trade identification code, not a formal species name. Orange Laser and Peru Orange Stripe are commonly used names for this same CW010 fish, not evidence of separate species.","size":"ScotCat reports males about 5.5 cm and females about 6.0 cm; hobby references commonly describe adults around 6–7.5 cm, but the measurement basis and upper figure vary. Treat 5.5–6.0 cm as the sourced sex-specific report, not a guaranteed maximum.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"CW010 is the formal aquarium-trade code for this undescribed taxon. Gold Laser, Orange Laser and Peru Orange Stripe are common/trade names used for CW010; apparent gold, orange or bronze tone can shift with lighting, viewing angle and substrate. Do not create separate species identities or care rules for these names. Distinguish CW010 from CW014 and CW023 by verified specimen pattern and provenance; colour tone alone is insufficient.","social":"Group with conspecifics; precise field-based group number not found; use general Corydoradinae social guidance cautiously.","breeding":"No species-specific breeding and fry data verified; do not copy another species’ incubation time.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm"}]},{"id":"hoplisoma-julii","name":"Julii Cory","scientific":"Hoplisoma julii (Steindachner, 1906); formerly Corydoras julii","distribution":"Coastal river systems south of the Amazon delta in northeastern Brazil (Piauí, Maranhão, Pará and Amapá).","size":"55 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Often confused with H. trilineatum; H. julii usually has many distinct small head spots, while H. trilineatum often has vermiform markings, but patterns overlap. Collection locality matters.","social":"Peaceful, gregarious; same-species group, preferably 6+ where space allows.","breeding":"Egg-layer; breeding similar to related Corydoradinae; detailed species-specific fry data not verified.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-julii/"}]},{"id":"corydoras-septentrionalis","name":"Northern Cory","scientific":"Corydoras septentrionalis Gosline, 1940","distribution":"Orinoco River basin, South America.","size":"4.9 cm SL (FishBase).","water":"Common-ground care guidance: Temperature 22–25°C (observed spawning reference, not a tolerance range); pH 7.0–7.4 (observed spawning reference); GH 8–9 dGH (observed spawning reference).  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"FishBase notes spring habitat with water current. Retain Corydoras septentrionalis as the current record name; do not auto-assign Hoplisoma.","social":"Species-specific group-size evidence not found; display general Corydoradinae group guidance as general, not species-specific.","breeding":"Species-specific breeding and fry details not verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/summary/46227"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Fieldguide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis"}]},{"id":"hoplisoma-oiapoquense","name":"Oiapoque Cory","scientific":"Hoplisoma oiapoquense (Nijssen, 1972); formerly Corydoras oiapoquensis","distribution":"Oyapock River basin, Brazil and French Guiana; recorded upstream of the first rapids. Habitat and range are unusually localised.","size":"4.5 cm SL (FishBase); ScotCat reports males about 5.0 cm and females about 5.5 cm.","water":"Common-ground care guidance: Temperature 23–25°C; pH 6.0–7.2; GH reports span 2–25 dH; no narrower defensible consensus.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Valid as Hoplisoma oiapoquense (Nijssen, 1972). FishBase records it as flag-tailed panda Cory; distribution is restricted to the Oyapock basin and upstream of first rapids. IUCN status shown by FishBase: Least Concern, assessed 26 September 2020.","social":"General Corydoradinae group-living advice only; species-specific count not verified.","breeding":"No species-specific breeding details verified.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/"},{"label":"Taxonomic reference","url":"https://www.scotcat.com/callichthyidae/hoplisoma_oiapoquense.htm"}]},{"id":"orange-laser-cory-trade","name":"Orange Laser Cory (CW010 trade-name alias)","scientific":"Osteogaster sp. CW010; the Orange Laser name is a common/trade name for the same CW010 taxon also called Gold Laser Cory or Peru Orange Stripe Cory. This is an alias record, not a separate species.","distribution":"Same identity and reported origin as Gold Laser Cory CW010: Pucallpa, Peru. Keep the alias searchable, but do not count or present it as a separate biological species.","size":"Use the CW010 figures: ScotCat reports males about 5.5 cm and females about 6.0 cm; hobby references commonly describe adults around 6–7.5 cm, with measurement basis varying.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"This record exists only so searches for “Orange Laser Cory” resolve to CW010. Gold Laser, Orange Laser and Peru Orange Stripe are common/trade names used for CW010. Reflective stripe colour can look yellow-gold or orange-bronze under different lighting, angles and substrates; this alone does not establish a different fish. CW014 and CW023 remain separate CW-coded taxa/listings unless specimen evidence proves otherwise.","social":"Apply the same CW010 care profile: peaceful, social Corydoradinae; maintain a same-species group, preferably 6 or more where aquarium footprint, filtration and feeding capacity permit. Provide smooth fine sand or other non-abrasive substrate, gentle-to-moderate flow with good oxygenation, and open bottom foraging space.","breeding":"Use the CW010 breeding evidence only; no separate Orange Laser breeding protocol is warranted because this is an alias, not a distinct taxon.","sources":[{"label":"ScotCat — CW010 / Gold Laser Cory, including Orange Laser trade name","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm"}]},{"id":"osteogaster-cw023","name":"Orange Stripe Cory CW023","scientific":"Osteogaster sp. CW023; undescribed/unnamed taxon","distribution":"Reported from Peru; detailed locality needs confirmation.","size":"ScotCat reports males about 5.5 cm and females about 6.0 cm; not independently confirmed maximum.","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.2; GH not established by enough independent species-specific sources.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"May prove a variant of O. aenea and may be same as CW014 from a different locality; keep identity provisional.","social":"Peaceful; conspecific group with sufficient bottom area; specific group count not documented.","breeding":"No detailed CW023 breeding evidence verified; do not copy incubation figures from other species.","sources":[{"label":"ScotCat species record","url":"https://www.scotcat.com/callichthyidae/osteogaster_sp_cw023.htm"}]},{"id":"hoplisoma-panda","name":"Panda Cory","scientific":"Hoplisoma panda; formerly Corydoras panda","distribution":"Peru; commonly associated with upper Amazon region.","size":"50 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–25°C; pH 6.5–7.4; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Pale body with dark eye mask and caudal-peduncle marking. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and group-living; same-species group, preferably 6+ where space permits.","breeding":"Captive breeding documented; related Corydoras conditioning practices described, but species-specific fry details need verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-panda"}]},{"id":"hoplisoma-paleatum","name":"Peppered Cory","scientific":"Hoplisoma paleatum; formerly Corydoras paleatus","distribution":"Southern Brazil, Uruguay, Paraguay and Argentina; rivers, tributaries, pools and small lakes.","size":"70 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–23°C (conservative overlap; cooler source discrepancy noted separately); pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  Source discrepancy: LICG lists 18–23°C, while Seriously Fish lists 22–26°C. The cooler 18°C lower end is shown separately and is not used as the normal shared care target. KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Commonly farmed for trade; wild specimens may be more vividly coloured. Sandy substrate supports natural foraging; poorly maintained gravel can damage barbels.","social":"Peaceful, gregarious; same-species group, preferably 6+ with adequate floor area.","breeding":"Egg-layer; captive breeding known, but species-specific incubation/fry schedule not verified in current sources.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-paleatum/"}]},{"id":"gastrodermus-pygmaeus","name":"Pygmy Cory","scientific":"Gastrodermus pygmaeus; formerly Corydoras pygmaeus","distribution":"Appears endemic to Rio Madeira basin, Brazil.","size":"30 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.4–7.5; GH soft to moderately hard; approximately 4–8 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Unlike most Corydoradinae, often swims in midwater. Tiny mouth; ensure food particle size suits it.","social":"Highly social; Seriously Fish recommends at least 6, preferably 10 or more. Avoid predatory tankmates.","breeding":"Can be bred; fry require extra care because of their very small size and need tiny first foods.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-pygmaeus"}]},{"id":"osteogaster-rabauti","name":"Rabaut’s Cory","scientific":"Osteogaster rabauti; formerly Corydoras rabauti","distribution":"Known mainly from Río Javari along Brazil–Peru border; possible Colombia occurrence uncertain. Records suggest floodplain lakes, oxbows and river habitats.","size":"65 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.2; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Often confused with O. zygata: O. rabauti’s broad dark upper stripe extends onto lower caudal peduncle; O. zygata stripe remains upper-side. Albino form sometimes available.","social":"Peaceful and group-living; same-species group with open bottom footprint.","breeding":"Egg-layer; fry raising requires excellent water quality; precise incubation/first-food evidence still needs confirmation.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/osteogaster-rabauti"}]},{"id":"hoplisoma-simile","name":"Similis Cory (Smudge Spot Cory)","scientific":"Hoplisoma simile; formerly Corydoras similis","distribution":"Rio Madeira basin, Brazil; small tributaries, creeks, pools and flooded forest.","size":"60 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–27°C; pH 6.0–7.0; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Can be confused with Gastrodermus guapore, H. caudimaculatum, C. ourastigma and Brochis spectabilis; compare snout and caudal-peduncle blotch.","social":"Peaceful and group-living; same-species group, preferably 6+ where possible.","breeding":"Egg-layer at subfamily level; species-specific incubation and fry timings not confirmed.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-simile"}]},{"id":"brochis-arcuata","name":"Skunk Cory (C020)","scientific":"Brochis arcuata; formerly Corydoras arcuatus","distribution":"Upper Amazon in Brazil, Peru, Ecuador and Colombia.","size":"55 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Also called arched Cory/C020. Similar H. urucu differs in snout shape and stripe ending; C. narcissus and CW036 are larger lookalikes.","social":"Peaceful, group-living; same-species group and adequate floor area.","breeding":"Species-specific incubation/fry protocol not confirmed in reviewed source.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/brochis-arcuata"}]},{"id":"hoplisoma-sterbai","name":"Sterbai’s Cory","scientific":"Hoplisoma sterbai; formerly Corydoras sterbai","distribution":"Bolivia and Brazil.","size":"65 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 23–27°C; pH 6.5–7.5; GH approximately 5–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Light spots on dark head. Most trade fish are commercially farmed according to Seriously Fish. Sensitive to deteriorating water and dirty substrate.","social":"Peaceful and gregarious; same-species group and clean, open bottom area.","breeding":"Considered relatively easy to spawn; conditioning and cooler, oxygenated water changes described; exact fry schedule needs dedicated verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-sterbai"}]},{"id":"gastrodermus-hastatus","name":"Tail-spot Pygmy Cory","scientific":"Gastrodermus hastatus; formerly Corydoras hastatus","distribution":"Wide Amazon and Río Paraguay basin distribution: Brazil, Bolivia, Paraguay and northeastern Argentina; the type locality is near Parintins, Amazonas, Brazil. Mostly found in shallow marginal channels, backwaters, swamps, floodplain lakes and smaller tributaries.","size":"32 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.0–7.5; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Small species; 60 × 30 cm base is recommended by Seriously Fish, which warns it is unsuitable for modern nano aquaria. Do not infer a tiny footprint from body size.","social":"Maintain a substantial same-species group; open water and surface cover; tiny size does not remove bioload/space needs.","breeding":"Species-specific fry details need confirmation; first foods must be suitably tiny.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/gastrodermus-hastatus/"}]},{"id":"hoplisoma-trilineatum","name":"Three-lined Cory","scientific":"Hoplisoma trilineatum; formerly Corydoras trilineatus","distribution":"Amazon basin in Colombia, Peru and Brazil; coastal rivers of Suriname; small tributaries, creeks, pools and flooded forest.","size":"55 mm SL (Seriously Fish).","water":"Common-ground care guidance: Temperature 22–26°C; pH 6.5–7.2; GH soft to moderately hard; approximately 4–12 dGH.  KH: no defensible species-specific consensus found; do not invent a target and keep carbonate buffering stable. TDS: no validated species-specific target found. A published laboratory husbandry protocol successfully maintained multiple Corydoras species using remineralised RO water and TDS as a practical control measure, but it does not establish one universal Corydoras TDS number. Ammonia 0 and nitrite 0; keep nitrate low (OATA guidance: no more than 20 mg/L above source-water baseline). Comparison basis: Seriously Fish species accounts, LICG species table where listed, and published Corydoras husbandry guidance. Where only one species-specific source exists, the field is labelled provisional rather than falsely presented as a three-source consensus.","identity":"Often sold as Julii Cory; many fish labelled H. julii are H. trilineatum. Head pattern can help but overlaps; provenance important.","social":"Peaceful, hardy, group-living; Seriously Fish recommends at least six.","breeding":"One of the easier Corydoradinae to spawn; cooler water changes and increased oxygenation/current may stimulate spawning. Exact incubation/fry data require separate verification.","sources":[{"label":"Seriously Fish species account","url":"https://www.seriouslyfish.com/species/hoplisoma-trilineatum/"}]},{"id":"corydoras-elisae","name":"Two-point Cory (listing identity unresolved)","scientific":"Corydoras ellisae Gosline, 1940 is a junior synonym of Corydoras aurofrenatus according to FishBase.","distribution":"If record refers to C. aurofrenatus, use accepted species account; do not infer locality from synonym alone.","size":"No size assigned until catalogue identity reconciled to verified specimen.","water":"No species-specific water values assigned until identity reconciled.","identity":"FishBase treats C. ellisae as synonym of C. aurofrenatus (Goldhead Cory). Common name “Two-point Cory” and supplied specimen identity need verification; do not silently rename listing.","social":"General Corydoradinae group guidance only until identity confirmed.","breeding":"No species-specific breeding data assigned until identity resolved.","sources":[{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.org/Nomenclature/SynonymSummary.php?GSID=4845&GenusName=Corydoras&ID=112117&SpecCode=48825&SpeciesName=ellisae&SynonymsRef=123578"},{"label":"FishBase taxonomic/species record","url":"https://www.fishbase.se/summary/Corydoras-ellisae"}]}];
for (const review of corySpeciesReviews) {
  const base = createCorydoradinaeResearchProfile(review.id);
  FISH_RESEARCH_PROFILES[review.id] = {
    ...base, id:review.id, status:'researched-draft', reviewedOn:'2026-12-26',
    identification: review.name + ' — ' + review.scientific + '. ' + review.identity,
    adultSizeAndFootprint: review.size,
    originAndHabitat: review.distribution,
    waterAndStability: review.water,
    dietAndHealth: 'Beginner food suggestions only: offer appropriately sized sinking prepared foods as a staple, with suitable small live or frozen invertebrate foods for variety. These are food types, not required products or brands. Ensure every fish gets food; Corydoradinae are not aquarium cleaners and must not rely on leftovers.',
    socialBehaviour: review.social,
    breeding: review.breeding,
    communitySuitability: {verdict:'Conditional',reason:'Generally peaceful Corydoradinae, but tankmate approval depends on adult size, behaviour, overlapping water needs, floor-space competition and feeding access. Assess predation on eggs, fry and shrimplets separately from adult community compatibility.'},
    southAfricaLegal: legalPending,
    unresolved: ['Species-specific minimum aquarium footprint and adult bioload','Species-specific KH and TDS evidence','Captive lifespan and growth curve','Verified wild-caught versus captive-bred trade status','Species-specific fry incubation and first-food schedule where not established','Current South African import and possession requirements'],
    appliedResearchNotes: [
      {section:'1. Fish identification',notes:['Common name: '+review.name+'.','Scientific name: '+review.scientific+'.','Natural distribution: '+review.distribution,review.identity]},
      {section:'2. Physical characteristics',notes:['Adult size and measurement: '+review.size]},
      {section:'3. Aquarium size and environment',notes:['Aquarium footprint: no universal Corydoras minimum applies; size the tank for adult size, activity, same-species group, filtration and usable bottom area. '+review.size]},
      {section:'4. Water parameters',notes:[review.water]},
      {section:'6. Feeding and nutrition',notes:['Beginner food suggestions: appropriately sized sinking prepared foods, with suitable small live/frozen invertebrate foods for variety. These are food types, not required products or brands. Ensure food reaches each fish; do not rely on leftovers.']},
      {section:'7. Behaviour and temperament',notes:[review.social]},
      {section:'8. Tankmates and compatibility',notes:['Assess adult community compatibility separately from risk to eggs, fry and shrimplets; do not use a blanket incompatible label without a specific predation, aggression, water or competition reason.']},
      {section:'9. Breeding and reproduction',notes:[review.breeding]},
      {section:'11. Special considerations',notes:[review.identity]}
    ],
    sources:review.sources
  };
}

export const FISH_RESEARCH_BATCH_001_IDS = [
  'nimbochromis-venustus','toxotes-jaculatrix','toxotes-microlepis','toxotes-chatareus',
  'enteromius-fasciolatus','dawkinsia-assimilis','amatolacypris-trevelyani','puntius-titteya',
  'desmopuntius-endecanalis','eirmotus-octozona','dawkinsia-filamentosa','desmopuntius-pentazona',
  'haludaria-fasciata','enteromius-unitaeniatus','puntigrus-tetrazona','betta-splendens',
  'herotilapia-multispinosa','anomalochromis-thomasi','apistogramma-agassizii','pterophyllum-altum'
];
