import type { FishResearchProfile } from './fish-research-profiles';

type DraftInput = Omit<FishResearchProfile, 'status' | 'reviewedOn' | 'researchChecklist' | 'appliedResearchNotes'> & {
  feedingNotes: string[];
  notes: Record<string, string[]>;
};
const sections = [
  '1. Fish identification',
  '2. Physical characteristics',
  '3. Aquarium size and environment',
  '4. Water parameters',
  '5. Substrate and aquarium layout',
  '6. Feeding and nutrition',
  '7. Behaviour and temperament',
  '8. Tankmates and compatibility',
  '9. Breeding and reproduction',
  '10. Health and common problems',
  '11. Special considerations',
  '12. Overall care assessment'
];
function draft(input: DraftInput): FishResearchProfile {
  const { feedingNotes, notes, ...data } = input;
  return {
    ...data,
    status: 'researched-draft',
    reviewedOn: '2026-12-27',
    appliedResearchNotes: sections.map(section => ({
      section,
      notes: section === '6. Feeding and nutrition' ? [...feedingNotes] : [...(notes[section] || [])]
    }))
  };
}
function feeding(food: string, method: string, access: string, adult = 'No species-specific captive schedule verified; one measured daily feeding is a cautious starting point, adjusted to body condition and water quality.', juvenile = 'No verified juvenile schedule; offer appropriately sized small meals daily during active growth and confirm intake.', fry = 'No reliable species-specific fry schedule or first-food protocol established; do not invent one.') {
  return [
    'Adult feeding frequency: ' + adult,
    'Juvenile feeding frequency: ' + juvenile,
    'Fry feeding frequency: ' + fry,
    'Suitable food types: ' + food,
    'Feeding behaviour and method: ' + method,
    'Portion sizes: No measured species-specific ration established; offer modest portions, observe body condition and remove persistent leftovers.',
    'Feeding access in community aquariums: ' + access,
    'Leftover food and removal: Remove uneaten food promptly and siphon trapped organic waste from caves and hardscape.',
    'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
    'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
  ];
}
const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified for this taxon. Check official requirements before acquisition or movement; never release aquarium fish.';

export const PLECO_RESEARCH_BATCH_02: Record<string, FishResearchProfile> = {
  'pleco-l012': draft({
    id: 'pleco-l012',
    identification: 'Gainsboro Pleco — Ancistomus feldbergae (Oliveira, Rapp Py-Daniel, Zuanon & Rocha, 2012). L012 is the adult-form trade code and L013 the juvenile-form code for the same Xingu form. Keep L163 separate: it is associated with the Rio do Pará and is not merged solely because it is similar.',
    adultSizeAndFootprint: 'Maximum reported size is about 20 cm. Provide a long aquarium with a broad bottom area, secure caves and room for adult territories. A 250 L / 120 cm-class setup appears in trade guidance, but no universally validated minimum has been established.',
    originAndHabitat: 'The L012/L013 form is associated with the Rio Xingu basin in Pará, Brazil. Retain collection locality where known. Do not transfer the Rio do Pará L163 form into this record as an alias.',
    waterAndStability: 'Published aquarium guidance clusters around 26–30°C and pH 6.0–7.2. GH, KH and TDS are not sufficiently established. Maintain stable, clean, warm, well-oxygenated water; ammonia and nitrite should remain at zero.',
    flowOxygenSubstrate: 'Use reliable filtration, good oxygenation and steady circulation with sheltered resting areas. Provide smooth substrate, wood, rocks and several secure caves. Keep feeding areas accessible and remove trapped waste.',
    socialBehaviour: 'Generally peaceful with unrelated tankmates, but adult males can be territorial toward one another. Sexually mature males develop stronger odontodes on the pectoral spines and rear body and a broader head; females are fuller-bodied.',
    dietAndHealth: 'Omnivorous. Offer a varied sinking diet including vegetable matter, quality tablets/pellets, insect larvae and other small invertebrate foods. Soft wood may be included as part of the habitat and diet, but do not assume it is an obligate wood-eater.',
    lifespanGrowthSourcing: 'Maximum reported size is about 20 cm. Reliable captive lifespan and growth curves are not established. L012 and L013 are one Xingu-form listing; preserve specimen provenance and do not merge L163 without locality/taxonomic evidence.',
    breeding: 'Cave-spawning is reported. Males develop stronger odontodes and are associated with brood care, but dependable egg counts, incubation duration and a complete fry-rearing schedule were not verified for this record.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can be considered with robust, peaceful fish sharing warm, oxygen-rich conditions, provided the aquarium has sufficient floor space and caves. Adult male territoriality and feeding access must be managed; this profile is not stocking approval.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm a species-specific minimum footprint and adult bioload.', 'Verify GH, KH and TDS limits.', 'Establish captive lifespan and growth curve.', 'Confirm egg count, incubation and fry first foods.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'ScotCat — Ancistomus feldbergae', url: 'https://www.scotcat.com/loricariidae/ancistomus_feldbergae.htm' },
      { label: 'Catfish Codex — Ancistomus feldbergae L12/L13/L163', url: 'https://catfishcodex.com/page-one/ancistomus/ancistomus-feldbergae/' },
      { label: 'L-Welse — Ancistomus feldbergae L012', url: 'https://www.l-welse.com/reviewpost/showproduct.php?product=21' }
    ],
    feedingNotes: feeding('A varied omnivore diet: quality sinking catfish foods, vegetable matter, insect larvae and other small invertebrate foods; soft wood may be offered.', 'Forage on the bottom and around shelters; provide sinking foods after lights dim if faster fish dominate.', 'Use several feeding points and ensure each fish reaches food; avoid crowding caves and feeding stations.'),
    notes: {
      '1. Fish identification': ['Common name: Gainsboro Pleco.', 'Scientific name: Ancistomus feldbergae.', 'L012 and L013 are one Xingu form; L163 remains a separate Rio do Pará form and is not merged.'],
      '2. Physical characteristics': ['Maximum reported adult size: about 20 cm.', 'Males develop more pronounced odontodes and a broader head; females are fuller-bodied. No reliable sex-specific body-size difference is established.'],
      '3. Aquarium size and environment': ['Provide a long footprint with open bottom area and multiple caves; 120 cm / 250 L-class guidance is a planning reference, not a proven universal minimum.'],
      '4. Water parameters': ['Published overlap: 26–30°C and pH 6.0–7.2. GH, KH and TDS remain unresolved.'],
      '5. Substrate and aquarium layout': ['Smooth substrate, wood, rockwork and multiple secure caves; keep décor stable and leave clear routes between shelters.'],
      '7. Behaviour and temperament': ['Generally peaceful, but mature males may defend caves against other males.'],
      '8. Tankmates and compatibility': ['Community suitability — Conditional: choose robust, peaceful fish with similar warm, oxygen-rich water needs; manage bottom-territory competition.'],
      '9. Breeding and reproduction': ['Cave-spawner; male brood care is reported. Egg count, incubation and fry schedule remain unresolved.'],
      '10. Health and common problems': ['Maintain high water quality and oxygenation; watch for weight loss where dominant tankmates monopolise sinking foods.'],
      '11. Special considerations': [legalPending, 'Do not confuse the Xingu L012/L013 form with the Rio do Pará L163 form.'],
      '12. Overall care assessment': ['Overall care assessment: moderate specialist pleco; adequate floor space, cave access and deliberate feeding are essential.']
    }
  }),
  'pleco-l018': draft({
    id: 'pleco-l018',
    identification: 'Gold Nugget Pleco — Baryancistrus xanthellus (Rapp Py-Daniel, Zuanon & Ribeiro de Oliveira, 2011). L018, L081, L085, L177 and LDA060 are trade identifiers associated with this described species; retain locality/pattern provenance where known.',
    adultSizeAndFootprint: 'Maximum documented size is about 224 mm standard length; aquarium references report roughly 25–30 cm total length. A 120 × 45 cm base is a specialist reference minimum. Plan for a large adult, strong filtration and open rock surfaces.',
    originAndHabitat: 'Endemic to the Rio Xingu basin and tributaries in Pará, Brazil, including the Volta Grande and Rio Iriri. Inhabits warm, oxygen-rich whitewater rapids, sheltering beneath rocks and boulders. L-number pattern differences do not represent separate species in the current taxonomic treatment.',
    waterAndStability: 'Published guidance: 27–32°C, pH 6.0–8.0 and GH 3–15 dGH. KH and TDS are not established. The species is intolerant of cooler water and accumulated organic waste; maintain high dissolved oxygen and very clean, stable conditions.',
    flowOxygenSubstrate: 'Requires strong current and high oxygenation, with reliable filtration and powerhead circulation. A river-style layout with rounded stones, gravel, boulders and secure shaded crevices is appropriate. Bright lighting can encourage aufwuchs growth on rock surfaces.',
    socialBehaviour: 'Juveniles are relatively peaceful, but mature males can become highly intolerant of conspecifics and other bottom-dwellers viewed as territorial threats. Provide visual barriers and separate retreats; a single adult is lower risk in ordinary-sized systems.',
    dietAndHealth: 'Grazes aufwuchs and biofilm and also accepts plant matter and animal foods. Captive diets include algae-based foods and quality sinking foods with suitable protein supplements. It has a high metabolic rate; imported specimens may arrive undernourished and need careful quarantine/acclimation.',
    lifespanGrowthSourcing: 'Grows to a substantial adult size and may grow relatively slowly in captivity. Reliable captive lifespan is not established. Many trade specimens are imported young; assess body condition and feeding before long-term placement.',
    breeding: 'Rare captive cave-spawning has been reported for the L081 trade form, with the male caring for eggs and young. Successful breeding is uncommon and depends on excellent water quality, oxygenation, diet and adequate space.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist river-aquarium fish, not a general community pleco. Consider only with experienced care, strong current, high oxygen, clean warm water and enough territory; mature males can be aggressive toward other bottom-dwellers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm locality-specific variation within the L-number forms for any individual specimen.', 'Verify KH/TDS and captive lifespan.', 'Establish a reliable long-term feeding schedule for adults and juveniles.', 'Expand captive breeding and fry-rearing evidence.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Seriously Fish — Baryancistrus xanthellus', url: 'https://www.seriouslyfish.com/species/baryancistrus-xanthellus/' },
      { label: 'Aquarium Glaser — Baryancistrus xanthellus L18/L81/L85/L177', url: 'https://www.aquariumglaser.de/en/10-catfishes/baryancistrus-xanthellus-l18-l81-l81n-l177-2/' },
      { label: 'Fauna Tropica — Baryancistrus xanthellus L177 breeding', url: 'https://www.faunatropica.eu/animals/fish/loricariidae/baryancistrus-xanthellus-l177/' },
      { label: 'Catfish Codex — Baryancistrus xanthellus', url: 'https://catfishcodex.com/page-one/baryancistrus/baryancistrus-xanthellus/' }
    ],
    feedingNotes: feeding('Aufwuchs, biofilm, algae-based sinking foods, vegetable matter and suitable protein supplements such as invertebrate foods; do not rely on algae alone.', 'A high-metabolism grazer that feeds from rock surfaces; offer several small, deliberate meals and maintain natural grazing surfaces.', 'Feed after lights dim where appropriate and ensure each fish can graze and reach food without territorial exclusion.', 'No species-specific fixed schedule is established; specialist accounts indicate several small meals may be needed, particularly during acclimation.', 'Small juveniles need frequent access to appropriately sized foods; monitor growth and body condition rather than imposing an unsupported fixed timetable.'),
    notes: {
      '1. Fish identification': ['Common name: Gold Nugget Pleco.', 'Scientific name: Baryancistrus xanthellus.', 'L018/L081/L085/L177 and LDA060 are associated trade identifiers; preserve locality and pattern notes without splitting one described species into duplicates.'],
      '2. Physical characteristics': ['Maximum published size: 224 mm SL; aquarium sources commonly report 25–30 cm TL. Do not confuse SL and TL.'],
      '3. Aquarium size and environment': ['A 120 × 45 cm base is a specialist reference minimum; larger systems are preferable for adults and any multi-pleco community.'],
      '4. Water parameters': ['27–32°C, pH 6.0–8.0 and GH 3–15 dGH are published guidance. KH/TDS remain unknown.'],
      '5. Substrate and aquarium layout': ['Use rounded stones, gravel, boulders and shaded rock crevices; strong current and high oxygenation are essential.'],
      '7. Behaviour and temperament': ['Mature males can be highly territorial toward conspecifics and other bottom-dwellers.'],
      '8. Tankmates and compatibility': ['Community suitability — Conditional only for a specialist river setup with careful territory planning; not a general community fish.'],
      '9. Breeding and reproduction': ['Rare captive cave-spawning has been reported; male guards eggs and young. Exact fry schedule remains unresolved.'],
      '10. Health and common problems': ['High metabolic rate and sensitivity to organic waste; quarantine and assess undernourished imports carefully.'],
      '11. Special considerations': [legalPending, 'Do not keep in cool water or rely on low flow; no AA image reuse rights have been cleared.'],
      '12. Overall care assessment': ['Overall care assessment: advanced specialist; warm, high-flow, high-oxygen and very clean water are essential.']
    }
  }),
  'pleco-l021': draft({
    id: 'pleco-l021',
    identification: 'Common Pleco — Pterygoplichthys pardalis (Castelnau, 1855). L021 and L023 are trade identifiers associated with this species. Do not assume every fish sold as “common pleco” is P. pardalis; other sailfin plecos can be mislabelled in trade.',
    adultSizeAndFootprint: 'Adult size reports vary from about 30 cm to 50 cm total length; records up to approximately 42 cm standard length are published. Plan for a very large, heavy-bodied fish with a tank at least 180 cm long and substantial width/volume; small juveniles do not indicate adult space needs.',
    originAndHabitat: 'Native to the lower, middle and upper Amazon basin in South America. Benthic fish associated with river channels and floodplain waters; it has established introduced populations outside its native range, often linked to aquarium or aquaculture release.',
    waterAndStability: 'Published aquarium ranges vary: approximately 20–30°C and pH 5.5–7.5 are reported. GH, KH and TDS are not tightly defined in the cited care references. Maintain stable, well-filtered water with strong oxygenation; the adult bioload is substantial.',
    flowOxygenSubstrate: 'Provide a very large footprint, robust filtration, strong oxygenation, smooth substrate and sturdy shelters. Secure heavy décor because large fish can dislodge it. Leave ample turning and swimming space.',
    socialBehaviour: 'Generally peaceful toward other fish but territorial toward its own kind in confined spaces. Large adults are powerful and can disturb décor; they should not be treated as harmless algae-cleaning equipment.',
    dietAndHealth: 'Omnivorous with a strong plant/detritus component: algae, aquatic vegetation, vegetables and complete sinking foods. Small invertebrates may also be consumed. It is not a reliable glass-cleaner and must receive deliberate feeding.',
    lifespanGrowthSourcing: 'Can exceed 10 years in captivity and grows rapidly during early life. Commonly outgrows ordinary community aquariums. Released or escaped sailfin catfish can establish non-native populations; never release unwanted fish.',
    breeding: 'In nature, males excavate bank burrows and guard eggs until larvae leave. Successful captive breeding is more associated with large ponds or systems with suitable earthen banks than ordinary home aquariums. Do not transfer genus-level fecundity figures to every specimen.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for ordinary home community aquariums because of its very large adult size, high waste output and long-term space needs. It should only be considered by keepers with exceptionally large facilities and a responsible lifelong plan.' },
    southAfricaLegal: legalPending + ' The species is known to establish non-native populations in some regions; this ecological risk is not itself a determination of South African legal status.',
    unresolved: ['Confirm current South African legal status and any restrictions specific to Pterygoplichthys pardalis.', 'Establish a more precise adult size distribution for correctly identified P. pardalis versus mislabelled congeners.', 'Verify captive lifespan range and adult growth curve.', 'Species-specific captive breeding and fry-rearing details remain limited.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'ScotCat — Pterygoplichthys pardalis', url: 'https://www.scotcat.com/loricariidae/pterygoplichthys_pardalis.htm' },
      { label: 'ScotCat — Pterygoplichthys pardalis factsheet', url: 'https://www.scotcat.com/factsheets/pterygoplichthys_pardalis.htm' },
      { label: 'Fishkeeper — Common Plec', url: 'https://www.fishkeeper.co.uk/fish/freshwater/catfish/common-plec-' },
      { label: 'USFWS — Amazon Sailfin Catfish ecological risk screening', url: 'https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Amazon-Sailfin-Catfish.pdf' },
      { label: 'Global Invasive Species Database — Pterygoplichthys pardalis', url: 'https://www.iucngisd.org/gisd/speciesname/Pterygoplichthys+pardalis' }
    ],
    feedingNotes: feeding('Vegetable matter, algae/biofilm, aquatic plant material, quality sinking omnivore foods and occasional small invertebrate foods; provide a complete diet rather than tank algae alone.', 'Large benthic grazer/forager; distribute food over a broad bottom area and ensure the fish is not relying on leftovers.', 'Ensure smaller fish are not deprived by the pleco’s size and feeding activity; avoid overloading the aquarium with excess food.', 'No fixed species-specific captive schedule; one measured daily feeding is a starting point, adjusted to adult body condition and waste production.'),
    notes: {
      '1. Fish identification': ['Common name: Common Pleco.', 'Scientific name: Pterygoplichthys pardalis; L021 and L023 are trade identifiers.', 'Trade name “common pleco” can cover more than one Pterygoplichthys species; verify the specimen rather than assuming the label is exact.'],
      '2. Physical characteristics': ['Adult size reports vary from about 30 to 50 cm TL; some records reach approximately 42 cm SL. Keep measurement types distinct.'],
      '3. Aquarium size and environment': ['Requires exceptionally large adult housing; plan for a tank at least 180 cm long with substantial width and filtration, not a small starter aquarium.'],
      '4. Water parameters': ['Published care ranges vary around 20–30°C and pH 5.5–7.5. GH/KH/TDS are not tightly defined.'],
      '5. Substrate and aquarium layout': ['Use smooth substrate, sturdy shelters and secured décor; leave generous turning space and account for the fish moving heavy objects.'],
      '7. Behaviour and temperament': ['Generally peaceful with other fish but may be territorial with conspecifics; adult size and waste output dominate suitability.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — No for ordinary home aquariums; adult size and bioload make it unsuitable for most community systems.'],
      '9. Breeding and reproduction': ['Males excavate bank burrows and guard eggs in natural settings. Captive breeding is more associated with ponds or systems with suitable earthen banks.'],
      '10. Health and common problems': ['Rapid growth, poor water quality and inadequate adult space are major welfare risks. Never rely on this fish as a substitute for aquarium maintenance.'],
      '11. Special considerations': [legalPending, 'Non-native establishment has been documented elsewhere; never release or discard aquarium fish into waterways.'],
      '12. Overall care assessment': ['Overall care assessment: large-facility species, not a routine home-aquarium recommendation.']
    }
  }),
  'pleco-l027': draft({
    id: 'pleco-l027',
    identification: 'Royal Pleco — Panaque cf. armbrusteri, an unresolved locality-form group associated with the L027 trade allocation. Rio Tocantins and Rio Xingu forms are reported under related L027 labels; preserve the exact locality/code and do not assume all forms are identical or interchangeable. Do not confuse the Tapajós Panaque armbrusteri with the cf. forms from other rivers.',
    adultSizeAndFootprint: 'Reported adult size varies by locality and source from about 40 cm to approximately 60 cm total length. A 200 cm aquarium is a specialist reference baseline for the largest forms. Plan for a very large, high-waste fish and substantial floor area.',
    originAndHabitat: 'Brazilian Amazon tributaries, with L027-associated locality forms reported from the Rio Tocantins and Rio Xingu systems. Habitat is warm, clear, flowing water with submerged wood and plant material. Locality is essential to interpreting the trade code.',
    waterAndStability: 'Published locality-specific guidance spans about 24–30°C and pH 5.0–7.5. The spread reflects different forms and sources; do not collapse it into a precise universal target. GH, KH and TDS remain unresolved. Maintain stable, clean, well-oxygenated water.',
    flowOxygenSubstrate: 'Use powerful filtration, good oxygenation and moderate-to-strong current with calmer shelters. Provide substantial driftwood and sturdy rockwork, secure heavy décor and leave a very large open bottom footprint.',
    socialBehaviour: 'Often described as peaceful toward unrelated fish, but large Panaque can become territorial toward other plecos, especially similar large bottom-dwellers. Group keeping is reported in some specialist sources but needs very large systems and multiple retreats.',
    dietAndHealth: 'A wood-eating Panaque that requires suitable driftwood/wood material as part of its diet. Supplement with vegetable foods and complete sinking foods; some animal foods may be accepted, but do not replace the wood component with a meat-heavy diet. Heavy feeding creates substantial waste.',
    lifespanGrowthSourcing: 'Some L027 locality forms may reach 60 cm TL. Captive lifespan and growth rates are not reliably established. Retain locality and trade-code provenance because multiple forms are sold under similar labels.',
    breeding: 'Reliable species/form-specific captive breeding details were not established for the L027 locality group. Do not borrow spawning or parental-care details from Panaque armbrusteri or other Royal Plecos without confirming identity.',
    communitySuitability: { verdict: 'No', reason: 'Not suitable for routine home community aquariums. The largest reported forms approach 60 cm, require very large aquariums, substantial wood provision, powerful filtration and careful territory planning.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve locality-specific identity and adult size for each L027-labelled form.', 'Confirm which L027 subcodes belong to each documented locality; do not add unverified aliases.', 'Verify captive lifespan, growth and full nutritional needs.', 'Species/form-specific breeding and fry-rearing evidence remains unresolved.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Welsfans — Panaque sp. aff. armbrusteri L027', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=112' },
      { label: 'Aqualog — Panaque cf. armbrusteri L027', url: 'https://www.aqualog.de/en/lexikon/panaque-cf-armbrusteri-l027-2/' },
      { label: 'ScotCat — Panaque armbrusteri', url: 'https://www.scotcat.com/loricariidae/panaque_armbrusteri.htm' },
      { label: 'Tropical Fish Hobbyist — Royal Pleco care', url: 'https://www.tfhmagazine.com/articles/freshwater/royal-plecos-full-article' },
      { label: 'AquaInfo — Panaque cf. armbrusteri L027c', url: 'https://aquainfo.nl/artikel/panaque-cf-armbrusteri-tocantins-l027c/' }
    ],
    feedingNotes: feeding('Suitable driftwood/wood material is essential, supplemented with vegetable matter and complete sinking foods; some invertebrate foods may be accepted but should not replace the wood component.', 'A large wood-grazing forager; maintain continuous access to suitable wood and deliver supplementary foods near sheltered feeding sites.', 'Large adults can dominate feeding sites; provide multiple feeding stations and verify each fish maintains body condition.'),
    notes: {
      '1. Fish identification': ['Common name: Royal Pleco.', 'Trade identity: Panaque cf. armbrusteri L027 locality-form group; keep exact river/locality provenance.', 'Do not silently equate the Tapajós Panaque armbrusteri with every L027-labelled Tocantins or Xingu form.'],
      '2. Physical characteristics': ['Adult size reports vary by locality/source from about 40 to 60 cm TL.'],
      '3. Aquarium size and environment': ['The largest forms require a very large aquarium; 200 cm length is a specialist planning baseline, not a guarantee of adequate volume or floor area.'],
      '4. Water parameters': ['Published locality-specific guidance spans about 24–30°C and pH 5.0–7.5; do not present the full spread as one precise target. GH/KH/TDS remain unresolved.'],
      '5. Substrate and aquarium layout': ['Provide abundant suitable wood, robust filtration, oxygenation, current and heavy décor secured against large fish.'],
      '7. Behaviour and temperament': ['Often peaceful with unrelated fish but can be territorial toward other plecos; group keeping requires very large facilities.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — No for routine home aquariums due to extreme adult size, wood-dependent diet and bioload.'],
      '9. Breeding and reproduction': ['No reliable L027 locality-form captive breeding protocol was verified.'],
      '10. Health and common problems': ['A wood-poor diet and poor waste control are major risks; provide suitable wood and strong filtration.'],
      '11. Special considerations': [legalPending, 'Locality/code provenance must be retained; do not merge distinct forms based only on the broad L027 label.'],
      '12. Overall care assessment': ['Overall care assessment: specialist large-facility fish; not a routine community aquarium pleco.']
    }
  }),
  'pleco-l031': draft({
    id: 'pleco-l031',
    identification: 'Peppermint Pleco — Parancistrus nudiventris (Rapp Py-Daniel, Zuanon & Ribeiro de Oliveira, 2011). L031, L176, L300, LDA04 and LDA48 are associated identifiers for this described species; preserve collection locality where known.',
    adultSizeAndFootprint: 'Adult size reports conflict: some aquarium references give about 18 cm, while other specialist summaries report more than 25 cm. Treat the adult as a medium-to-large pleco and plan around a 100–120 cm or larger footprint; exact maximum TL needs reconciliation.',
    originAndHabitat: 'Endemic to the Rio Xingu basin in Pará, Brazil. Inhabits warm, clear, oxygen-rich rapids with dark rock, boulders and gravel, using narrow crevices beneath rocks. Primarily solitary or in pairs in the wild and more active at night.',
    waterAndStability: 'Aquarium guidance varies; temperatures around 26–30°C are commonly used, while shallow natural rapids can be warmer, around 29–33°C. pH reports are around 6.0–7.5; soft, slightly acidic water is described in habitat accounts. GH/KH/TDS are not established. Keep oxygen high and water very clean.',
    flowOxygenSubstrate: 'Requires strong, reliable current and high oxygenation with calm resting pockets. Use soft sand, smooth stones and large boulders with narrow secure crevices and breeding caves. Avoid bright exposed layouts without shelter.',
    socialBehaviour: 'Nocturnal and secretive by day. Can be kept in groups in sufficiently large systems, but adult males defend crevices and may be territorial toward one another and other loricariids.',
    dietAndHealth: 'Primarily grazes algae, aufwuchs and biofilm and consumes plant matter; aquatic invertebrates and other protein sources are also taken. Provide a vegetable/algae-rich complete diet with suitable invertebrate supplements. Do not rely on algae alone.',
    lifespanGrowthSourcing: 'Adult-size references vary from about 18 cm to more than 25 cm. Captive lifespan and growth curve are not well established. It is a specialist fish that needs warm, high-flow, oxygen-rich water and should not be treated as an easy general-community pleco.',
    breeding: 'Breeding caves and rock crevices are part of the naturalistic setup, but dependable species-specific captive spawning, egg and fry-rearing data remain limited. Do not claim routine captive breeding success without stronger evidence.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for experienced keepers able to provide warm, very oxygen-rich, high-flow conditions and multiple separated rock crevices. It may coexist with suitable fish but adult males can defend shelters and compete with other bottom-dwellers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve adult maximum size and standard-length versus total-length reporting.', 'Verify exact captive temperature and hardness targets.', 'Confirm captive lifespan and growth.', 'Establish reliable breeding, incubation and fry-rearing details.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Fauna Tropica — Parancistrus nudiventris L031', url: 'https://www.faunatropica.eu/animals/fish/loricariidae/parancistrus-nudiventris-l31/' },
      { label: 'Glass & Gill — L031 Peppermint Pleco care', url: 'https://www.glassandgill.co.za/blogs/plecos/l031-peppermint-pleco-complete-care-guide' },
      { label: 'AquaInfo — L-number and LDA-number explanation', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' },
      { label: 'Aquatic Community — Peppermint Pleco', url: 'https://www.aquaticcommunity.com/pleco/peppermint.php' }
    ],
    feedingNotes: feeding('Algae, aufwuchs, biofilm, vegetable matter and quality sinking plant-based foods; supplement with appropriate aquatic invertebrates.', 'Grazes rock surfaces and crevices, often after dark; provide established grazing surfaces and place supplementary foods near retreats.', 'Use more than one feeding area and monitor adult males so territorial defence does not block other fish from food.'),
    notes: {
      '1. Fish identification': ['Common name: Peppermint Pleco.', 'Scientific name: Parancistrus nudiventris; L031/L176/L300/LDA04/LDA48 are associated trade identifiers.'],
      '2. Physical characteristics': ['Adult size references conflict from about 18 cm to more than 25 cm; do not present one number as settled.'],
      '3. Aquarium size and environment': ['A 100–120 cm base is a specialist reference; increase footprint for groups or mixed bottom communities.'],
      '4. Water parameters': ['Aquarium guidance often falls around 26–30°C and pH 6.0–7.5; wild shallow rapids may be warmer. GH/KH/TDS remain unresolved.'],
      '5. Substrate and aquarium layout': ['Soft sand, smooth boulders and narrow secure rock crevices; provide strong current with sheltered resting zones.'],
      '7. Behaviour and temperament': ['Nocturnal, usually sheltering by day; males may defend crevices and compete with other loricariids.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional for experienced keepers with compatible water needs, ample floor space and multiple shelters.'],
      '9. Breeding and reproduction': ['Caves/crevices are appropriate, but species-specific captive spawning and fry-rearing details remain insufficiently documented.'],
      '10. Health and common problems': ['Insufficient oxygen, poor water quality and inadequate access to grazing/food are key risks.'],
      '11. Special considerations': [legalPending, 'Do not confuse L031 with L030 Oligancistrus punctatissimus or other “Peppermint Pleco” trade labels.'],
      '12. Overall care assessment': ['Overall care assessment: specialist rheophilic pleco; warm, high-flow and high-oxygen water are essential.']
    }
  }),
  'pleco-l033': draft({
    id: 'pleco-l033',
    identification: 'Lasiancistrus Pleco (L033) — Lasiancistrus sp., an undescribed trade-identified loricariid from the Rio Tocantins/Rio Araguaia region near Marabá, Pará, Brazil. Retain the genus-level identity; do not assign a species epithet.',
    adultSizeAndFootprint: 'Published size is about 15 cm. No validated species-specific minimum tank dimensions were found; provide a long footprint, bottom area, caves and secure retreats rather than relying on volume alone.',
    originAndHabitat: 'Brazilian Rio Tocantins and Rio Araguaia near Marabá, Pará. Detailed microhabitat and seasonal ecology are poorly documented; use warm, clean, well-oxygenated flowing-water conditions as a cautious habitat-led approach.',
    waterAndStability: 'Published aquarium guidance: 25–29°C and pH 6.0–7.5. GH, KH and TDS are not established. Maintain stable, clean water and adequate oxygenation.',
    flowOxygenSubstrate: 'Provide reliable filtration, steady circulation with sheltered resting areas, smooth substrate, wood and secure rock/cave retreats. Species-specific flow speed and substrate preference have not been established.',
    socialBehaviour: 'Generally manageable, but larger males may become territorial. Males are reported to have longer pectoral fins and stronger odontodes behind the gill covers and along the snout. No reliable minimum group size is established.',
    dietAndHealth: 'Described as herbivorous/omnivorous in aquarium care: vegetable foods, tablets and pellets, insect larvae, zooplankton and soft wood are reported. Offer a varied sinking diet and do not assume it survives on algae alone.',
    lifespanGrowthSourcing: 'Published adult size is about 15 cm. Captive lifespan, growth rate, wild/captive-bred sourcing and health sensitivities remain poorly documented. Keep the undescribed identity and trade provenance visible.',
    breeding: 'No dependable L033-specific captive breeding, egg, incubation or parental-care protocol was verified. Do not transfer breeding details from Ancistrus or other Lasiancistrus without evidence.',
    communitySuitability: { verdict: 'Conditional', reason: 'May suit a peaceful aquarium with similar warm-water needs and enough bottom territory. Monitor mature males for territorial behaviour and ensure adequate food and shelter.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm exact species identity and diagnostic characters.', 'Verify adult footprint, flow and oxygen requirements.', 'Establish GH/KH/TDS and captive lifespan.', 'Research L033-specific breeding and fry care.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'ScotCat — Lasiancistrus sp. L033', url: 'https://www.scotcat.com/loricariidae/lasiancistrus_l33.htm' },
      { label: 'AquaInfo — L-number and LDA-number explanation', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' }
    ],
    feedingNotes: feeding('Vegetable foods, quality sinking tablets/pellets, insect larvae, zooplankton and soft wood as part of a varied diet.', 'Bottom and surface grazer/forager; distribute food near shelter and observe whether the fish accepts plant and invertebrate components.', 'Provide multiple feeding spots if kept with other loricariids; monitor larger males for exclusion of smaller fish.'),
    notes: {
      '1. Fish identification': ['Common listing: Lasiancistrus Pleco (L033).', 'Scientific identity remains Lasiancistrus sp.; no binomial is assigned.'],
      '2. Physical characteristics': ['Published size is about 15 cm; males have longer pectoral fins and stronger odontodes behind the gill covers and along the snout.'],
      '3. Aquarium size and environment': ['No reliable species-specific minimum dimensions; provide long bottom area, secure caves and stable filtration.'],
      '4. Water parameters': ['Published guidance: 25–29°C and pH 6.0–7.5. GH/KH/TDS remain unknown.'],
      '5. Substrate and aquarium layout': ['Smooth substrate, wood, rocks and secure retreats; avoid sharp décor and trapped waste.'],
      '7. Behaviour and temperament': ['Generally manageable; larger males may become territorial. Minimum group size is not established.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional with peaceful compatible fish and sufficient bottom territory.'],
      '9. Breeding and reproduction': ['L033-specific captive spawning and parental-care details were not verified.'],
      '10. Health and common problems': ['Maintain clean, oxygen-rich water and ensure the fish receives a varied diet rather than relying on algae alone.'],
      '11. Special considerations': [legalPending, 'Keep the identity at Lasiancistrus sp. until diagnostic taxonomic evidence supports a species name.'],
      '12. Overall care assessment': ['Overall care assessment: moderate; adult size is manageable compared with giant plecos, but species-specific husbandry remains incomplete.']
    }
  }),
  'pleco-l034': draft({
    id: 'pleco-l034',
    identification: 'Medusa Pleco — Ancistrus ranunculus (Müller, Rapp Py-Daniel & Zuanon, 1994). L034 is the principal trade code; L255 is reported as an alternative identifier in some specialist references. Mature males develop dense, branching tentacles on the head.',
    adultSizeAndFootprint: 'Adults are commonly reported around 12–14 cm; one specialist database records 130 mm standard length. An 80 × 30 cm base is cited for a pair, but a larger footprint is needed for groups or mixed bottom communities.',
    originAndHabitat: 'Rio Xingu and Rio Tocantins basins in Brazil. Inhabits shallow, fast-flowing water among rocky substrates and crevices. Local colour forms vary, including darker specimens near Altamira and more spotted forms farther upstream.',
    waterAndStability: 'Published guidance: 26–30°C, pH 5.5–7.5 and conductivity below about 450 µS/cm in one specialist profile. Breeding guidance uses soft, acidic water around pH 6.0–6.5 and 26.5–29°C. GH/KH/TDS remain unresolved.',
    flowOxygenSubstrate: 'Provide strong filtration, high oxygenation and current with sheltered resting pockets. Use stable rocks, smooth substrate and tight caves sized to the fish; avoid sharp décor and maintain open floor area.',
    socialBehaviour: 'Generally peaceful with suitable tankmates but may quarrel over caves. Mature males develop the full bushy tentacle growth; females have shorter snout appendages. Multiple males require separated caves and visual barriers.',
    dietAndHealth: 'More protein-oriented than many Ancistrus. Offer quality sinking foods with regular live/frozen invertebrates such as bloodworm, chopped mussel and prawn, plus vegetable matter and biofilm. Do not assume algae alone is sufficient.',
    lifespanGrowthSourcing: 'Adult size is around 12–14 cm. Captive lifespan and growth curve are not well quantified. It is a specialist species with a relatively particular diet and high oxygen needs.',
    breeding: 'Cave-spawner. A breeding group is often grown from several juveniles; use caves with entrances only slightly larger than the fish. Males guard eggs and fry in the cave. Eggs are reported to hatch in about 4–5 days; young remain under male protection until yolk absorption. Reported broods may contain 40–50 fry, but this is not a guaranteed clutch size.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful but best for a warm, oxygen-rich specialist aquarium rather than a generic community. Provide caves and separate territories; protein-rich feeding and breeding aggression need attention.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify lifespan and growth rate from long-term captive records.', 'Confirm GH/KH/TDS and the breadth of safe conductivity.', 'Establish repeatable breeding outcomes and fry survival rates.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Seriously Fish — Ancistrus ranunculus', url: 'https://www.seriouslyfish.com/species/ancistrus-ranunculus/' },
      { label: 'Ancistrus.at — Ancistrus ranunculus L034', url: 'https://www.ancistrus.at/en/ancistrus/ancistrus-ranunculus-l034-muller-rapp-py-daniel-zuanon-1994/' },
      { label: 'Glass & Gill — L034 Medusa Pleco care', url: 'https://www.glassandgill.co.za/blogs/plecos/l034-medusa-pleco-care-guide' },
      { label: 'Fauna Tropica — Ancistrus ranunculus L034 breeding', url: 'https://www.faunatropica.eu/animals/fish/loricariidae/ancistrus-ranunculus-l34/' }
    ],
    feedingNotes: feeding('A protein-rich omnivore diet: quality sinking foods, bloodworm, chopped mussel, prawn and other suitable live/frozen invertebrates, with vegetable matter and biofilm.', 'More active after dark; target-feed sinking foods near its cave and monitor actual intake.', 'Provide separated feeding locations and enough food for all individuals; males defending caves may also defend nearby food.','No fixed adult schedule verified; one measured daily feeding with suitable protein-rich variety is a cautious starting point.','Growing juveniles need small, reliable meals daily; monitor body condition and growth.','No routine fry schedule; after yolk absorption, provide continuous access to suitable green foods and tiny aquatic invertebrates, with frequent water-quality checks.'),
    notes: {
      '1. Fish identification': ['Common name: Medusa Pleco.', 'Scientific name: Ancistrus ranunculus; L034 is the main trade code. Mature males develop dense branching head tentacles.'],
      '2. Physical characteristics': ['Adult size around 12–14 cm; a specialist database reports 130 mm SL.'],
      '3. Aquarium size and environment': ['An 80 × 30 cm base is cited for a pair; increase floor space for groups or a mixed bottom community.'],
      '4. Water parameters': ['26–30°C and pH 5.5–7.5 are published guidance; one specialist profile gives conductivity below about 450 µS/cm.'],
      '5. Substrate and aquarium layout': ['Strong oxygenation/current, stable rocks and tight caves; provide separate retreats to reduce conflict.'],
      '7. Behaviour and temperament': ['Generally peaceful, but cave competition can cause territorial disputes; males develop full tentacles.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional for peaceful fish sharing warm, oxygen-rich water; avoid crowded bottom territories.'],
      '9. Breeding and reproduction': ['Cave-spawner with male brood care. Eggs reportedly hatch in about 4–5 days; young remain in the cave until yolk is absorbed.'],
      '10. Health and common problems': ['Needs high oxygen and a varied protein-rich diet; algae alone is insufficient.'],
      '11. Special considerations': [legalPending, 'Fry require continuous access to suitable first foods after yolk absorption; larger juveniles may outcompete smaller siblings.'],
      '12. Overall care assessment': ['Overall care assessment: moderate to advanced; specialised feeding, oxygenation and cave provision are important.']
    }
  }),
  'pleco-l036': draft({
    id: 'pleco-l036',
    identification: 'Spilomma Pleco — Ancistomus spilomma (Cardoso & Lucinda, 2003), historically listed as Hemiancistrus spilomma. L036 is the aquarium trade code; retain the current Ancistomus placement while recording the older combination.',
    adultSizeAndFootprint: 'Published size reports are about 15–17 cm. A 120 cm aquarium length is a specialist reference. Provide a broad bottom area and multiple shelters; no universal minimum volume is established.',
    originAndHabitat: 'Brazilian Rio Tocantins and Rio Araguaia systems in Pará/Goiás, including records near Porto Franco and the mouth of the Rio Lajeado. Detailed habitat notes are limited; warm flowing water and rocky shelters are indicated by locality reports.',
    waterAndStability: 'Published guidance clusters around 25–29°C and pH 5.5–7.5. GH/KH/TDS are not established. Maintain stable, clean, well-oxygenated water.',
    flowOxygenSubstrate: 'Provide reliable filtration, steady current and sheltered resting areas with smooth rocks, wood and secure caves. Avoid sharp décor and maintain good oxygenation.',
    socialBehaviour: 'Reported as relatively sociable and not especially shy. Minor disputes may occur around retreats; provide multiple shelters. Sexing reports describe differences in body/odontode development, but reliable sex-specific size differences are not established.',
    dietAndHealth: 'Omnivorous with a reported preference for green foods. Offer vegetables, algae-based sinking foods and complete omnivore foods; include suitable invertebrate foods as part of a varied diet.',
    lifespanGrowthSourcing: 'Adult size reports vary around 15–17 cm. Captive lifespan and growth curve are not well documented; trade availability is described as uncommon. Preserve the L036 identity and do not confuse it with L012/L013.',
    breeding: 'Reliable captive breeding has not been established in the sources reviewed. Treat cave spawning as unconfirmed for this species; do not transfer Ancistomus feldbergae breeding details to L036.',
    communitySuitability: { verdict: 'Conditional', reason: 'May be kept with compatible peaceful fish and other robust loricariids where there is sufficient floor area, shelter and similar water quality. Monitor cave disputes and avoid crowding the bottom.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm accepted generic placement against the latest taxonomic catalogue.', 'Resolve maximum size and locality-specific variation.', 'Verify GH/KH/TDS and flow requirements.', 'Research species-specific captive breeding and parental care.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Aquarist Atlas — Ancistomus spilomma L036', url: 'https://www.aquaristatlas.com/plecos/ancistomus-spilomma/' },
      { label: 'L-Welse — Ancistomus spilomma L036', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/47' },
      { label: 'AquaInfo — L-number and LDA-number explanation', url: 'https://aquainfo.nl/en/l-numbers-and-lda-numbers-the-explanation/' },
      { label: 'Worldfish Wiki — Ancistomus spilomma', url: 'https://wf-wiki.de/index.php?title=L36' }
    ],
    feedingNotes: feeding('Vegetable foods, algae-based tablets/pellets and other green foods; include suitable insect larvae or other invertebrate foods as part of a varied omnivore diet.', 'Forage along the bottom and rock surfaces; offer sinking foods near sheltered areas and observe acceptance.', 'Provide more than one feeding location if housed with other plecos; avoid competition around caves.'),
    notes: {
      '1. Fish identification': ['Common listing: Spilomma Pleco (L036).', 'Scientific name: Ancistomus spilomma; older combination Hemiancistrus spilomma.'],
      '2. Physical characteristics': ['Adult size references are about 15–17 cm; no reliable sex-specific body-size difference established.'],
      '3. Aquarium size and environment': ['A 120 cm aquarium length is a specialist reference; no universal minimum volume established.'],
      '4. Water parameters': ['Published guidance: 25–29°C and pH 5.5–7.5. GH/KH/TDS remain unresolved.'],
      '5. Substrate and aquarium layout': ['Provide smooth rocks, wood, secure caves and good oxygenation with sheltered resting areas.'],
      '7. Behaviour and temperament': ['Relatively sociable and visible; minor shelter disputes may occur.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional with compatible peaceful fish and enough bottom territory.'],
      '9. Breeding and reproduction': ['No reliable species-specific captive spawning or parental-care protocol verified.'],
      '10. Health and common problems': ['Maintain stable, clean, oxygen-rich water and varied feeding.'],
      '11. Special considerations': [legalPending, 'Do not confuse L036 with L012/L013; the trade identities are distinct.'],
      '12. Overall care assessment': ['Overall care assessment: moderate; a warm, well-oxygenated aquarium with multiple retreats is needed.']
    }
  }),
  'pleco-l037': draft({
    id: 'pleco-l037',
    identification: 'Honeycomb Pleco — Hypostomus faveolus Zawadzki, Birindelli & Lima, 2008. L037 is the original trade code; L161 is listed as an older/alternative allocation for this described species. Keep its locality and pattern variation in provenance.',
    adultSizeAndFootprint: 'Documented standard length reaches about 20.6 cm; sources report roughly 25–30 cm total length. A 120 cm aquarium length is a published planning reference. Do not mistake SL for TL or use the juvenile shop size as the adult target.',
    originAndHabitat: 'Brazilian Tocantins–Araguaia and Xingu drainage systems. Recorded in both rapids and slower river sections over rocky and soft substrates; juveniles also occur in smaller streams and oxbow lakes. Patterning varies geographically.',
    waterAndStability: 'Published guidance varies from 23–29°C and pH 5.0–7.0. A more recent specialist database gives 24–29°C and pH 5.0–7.0. GH/KH/TDS are not established. Maintain stable, clean water and good filtration for a messy-eating adult.',
    flowOxygenSubstrate: 'Provide adequate filtration and oxygenation with a mix of open bottom, smooth rocks, wood and sheltered areas. Natural habitat spans rapids and slower sections, so do not assume a uniformly extreme current is mandatory.',
    socialBehaviour: 'An omnivorous, robust bottom-dweller. Group keeping has been used successfully in captive breeding setups, but territorial and social requirements vary with floor space and shelter. Provide multiple feeding sites.',
    dietAndHealth: 'Omnivorous; accepts algae/aufwuchs, vegetable matter and prepared sinking foods. Do not assume it requires wood as a specialised staple. It can produce substantial waste and needs strong filtration.',
    lifespanGrowthSourcing: 'Maximum documented standard length is about 20.6 cm; aquarium sources report up to 25–30 cm TL. Captive lifespan and growth curve remain insufficiently quantified.',
    breeding: 'Successful captive spawning has been documented in a dedicated group system. The published keeper account reports a multi-year breeding project; detailed universal spawning triggers, egg incubation and fry schedules are not established from the evidence reviewed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can be considered in a suitably large, well-filtered aquarium with peaceful robust tankmates, enough floor space and feeding access. Its adult size and waste output make it unsuitable for small community tanks.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify exact locality and L161 allocation history.', 'Confirm long-term captive lifespan and growth.', 'Establish species-specific breeding triggers, egg count and fry first foods.', 'Verify GH/KH/TDS.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'ScotCat — Hypostomus faveolus', url: 'https://www.scotcat.com/loricariidae/hypostomus_faveolus.htm' },
      { label: 'Welsfans — Hypostomus faveolus L037', url: 'https://www.suedamerikafans.de/en/wels-datenbank/welsart/?art=832' },
      { label: 'Catfish Study Group — Successful spawning of Hypostomus faveolus', url: 'https://www.catfishstudygroup.org/pdf/journal/2021_2.pdf#page=6' },
      { label: 'Shedd Aquarium — Honeycomb Pleco', url: 'https://www.sheddaquarium.org/animals/honeycomb-pleco' }
    ],
    feedingNotes: feeding('Algae/aufwuchs, vegetable matter and complete sinking omnivore foods; it is not an obligate wood-eater.', 'Forages over surfaces and substrate; offer sinking foods and vegetables in accessible areas, checking that all fish feed.', 'Provide several feeding points and enough space for a group; avoid food competition and excess waste.'),
    notes: {
      '1. Fish identification': ['Common name: Honeycomb Pleco.', 'Scientific name: Hypostomus faveolus; L037 is the historic trade code and L161 is an older/alternative allocation.'],
      '2. Physical characteristics': ['Documented size reaches about 20.6 cm SL; aquarium sources report around 25–30 cm TL.'],
      '3. Aquarium size and environment': ['A 120 cm aquarium length is a planning reference; adult floor area and filtration matter more than volume alone.'],
      '4. Water parameters': ['Published guidance varies around 23–29°C and pH 5.0–7.0. GH/KH/TDS remain unresolved.'],
      '5. Substrate and aquarium layout': ['Natural habitat includes both rapids and slower river sections over rocky and soft substrates; provide varied surfaces and secure shelters.'],
      '7. Behaviour and temperament': ['Group breeding has been documented, but group size should be matched to floor space, filtration and feeding capacity.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional in a large, well-filtered system with peaceful robust fish and adequate feeding access.'],
      '9. Breeding and reproduction': ['Successful captive spawning has been documented; a universal incubation or fry-feeding protocol is not established.'],
      '10. Health and common problems': ['Messy feeding and waste production require strong filtration and routine maintenance.'],
      '11. Special considerations': [legalPending, 'Do not classify it as a wood-dependent Hypostomus cochliodon species; its diet is omnivorous.'],
      '12. Overall care assessment': ['Overall care assessment: moderate; larger adult space and filtration are important.']
    }
  }),
  'pleco-l038': draft({
    id: 'pleco-l038',
    identification: 'Prince Tiger Pleco — Peckoltia sp. L038, an undescribed species from the Rio Tocantins near Mocajuba, Pará, Brazil. Retain the genus-level identity; do not assign a formal binomial.',
    adultSizeAndFootprint: 'Published adult size ranges from about 10–12 cm; one specialist profile reports 120 mm SL. Aquarium footprint recommendations conflict from a 60 cm small-group setup to 120 × 30 cm as a conservative long-term base. Prefer the larger footprint for mixed communities.',
    originAndHabitat: 'Rio Tocantins near Mocajuba, Pará, Brazil. Flowing-water habitat with rocks, fine substrate, wood and sheltered crevices is indicated by the aquarium references. Exact microhabitat details remain limited.',
    waterAndStability: 'Published ranges: 23–29°C, pH 6.0–7.5 and GH 2–12 dGH. Some trade references use pH around 7.0–7.5. KH/TDS remain unresolved. Maintain stable, warm, well-oxygenated water.',
    flowOxygenSubstrate: 'Use reliable filtration, good oxygenation and moderate current with calm resting pockets. Provide fine sand or smooth fine gravel, soft wood, rocks and multiple cave/pipe shelters. Secure structures because the fish may dig.',
    socialBehaviour: 'Generally peaceful and reportedly comfortable in groups, but can be territorial with conspecifics and similarly shaped fish. Males develop odontodes on the rear body, pectoral spines and opercle. Ensure enough caves and feeding areas.',
    dietAndHealth: 'Omnivorous, with a preference for aquatic invertebrates and other protein-rich foods; accepts sinking dried foods, frozen Daphnia, mosquito larvae, bloodworm and prawn, plus some vegetable/fruit foods. Soft wood can be included.',
    lifespanGrowthSourcing: 'Adult size is around 10–12 cm. Captive lifespan and growth curve are not established. Preserve the L038 trade identity and watch for confusion with L072, L080 or L103 lookalikes.',
    breeding: 'Cave-spawner with male brood care. Captive spawning has been documented; one keeper account reported a clutch of 18 young and successful rearing in the parent aquarium when fry were not exposed to predators. Do not treat one clutch as a guaranteed brood size.',
    communitySuitability: { verdict: 'Conditional', reason: 'A relatively peaceful small pleco that can suit a warm community with compatible bottom-dwellers, provided there are enough caves, soft wood, oxygenation and feeding access. Watch for territorial disputes and lookalike misidentification.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve the conflicting 60 cm versus 120 cm footprint recommendations for different group/community sizes.', 'Verify captive lifespan and growth.', 'Confirm repeatable breeding outcomes and fry growth schedule.', 'Verify KH/TDS.', 'Check current South African import, possession and invasive-species status.', 'No exact-identity image with AA-cleared reuse rights has been assigned.'],
    sources: [
      { label: 'Seriously Fish — Peckoltia sp. L038', url: 'https://www.seriouslyfish.com/species/peckoltia-sp-l038' },
      { label: 'ScotCat — Peckoltia sp. L038', url: 'https://www.scotcat.com/loricariidae/peckoltia_sp_l38.htm' },
      { label: 'L-Welse — Peckoltia sp. L038', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/49' }
    ],
    feedingNotes: feeding('Omnivorous diet with aquatic invertebrates, frozen Daphnia, mosquito larvae, bloodworm, prawn and quality sinking foods; add vegetable matter and soft wood.', 'Bottom-foraging; offer sinking foods near caves, preferably when the fish is active, and observe actual intake.', 'Keep several feeding spots and caves available for groups; ensure dominant fish do not monopolise food.'),
    notes: {
      '1. Fish identification': ['Common name: Prince Tiger Pleco.', 'Scientific identity remains Peckoltia sp. L038; do not invent a binomial.', 'Lookalikes include L072, L080 and other striped Peckoltia; verify the trade code and locality.'],
      '2. Physical characteristics': ['Adult size reports about 10–12 cm; one specialist profile records 120 mm SL. Males develop stronger odontodes on the rear body, pectoral spines and opercle.'],
      '3. Aquarium size and environment': ['Footprint advice conflicts: 60 cm for a small group versus 120 × 30 cm as a conservative base. Prefer the larger footprint for mixed communities.'],
      '4. Water parameters': ['23–29°C, pH 6.0–7.5 and GH 2–12 dGH are published ranges; KH/TDS remain unknown.'],
      '5. Substrate and aquarium layout': ['Fine sand or smooth fine gravel, soft wood, rocks and multiple secure caves; keep structures stable where fish may dig.'],
      '7. Behaviour and temperament': ['Generally peaceful and group-tolerant, but territorial disputes can occur with similar fish or around caves.'],
      '8. Tankmates and compatibility': ['Community aquarium suitability — Conditional with compatible warm-water fish, adequate caves and multiple feeding areas.'],
      '9. Breeding and reproduction': ['Cave-spawner with male brood care; captive spawning has been reported, including one clutch of 18 young.'],
      '10. Health and common problems': ['Maintain oxygenation and stable water; monitor feeding access in groups and remove uneaten foods.'],
      '11. Special considerations': [legalPending, 'Do not confuse this record with other striped Peckoltia species based only on appearance.'],
      '12. Overall care assessment': ['Overall care assessment: moderate; a good candidate for a structured warm-water pleco aquarium when identity and footprint are considered.']
    }
  })
};
