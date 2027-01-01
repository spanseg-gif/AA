import type { FishResearchProfile } from './fish-research-profiles';

// Research batch 13: next 20 records from the exact exported outstanding queue.
const feed = [
  "Adult feeding frequency: species-specific frequency not verified; begin with one or two small meals daily and adjust to body condition.",
  "Juvenile feeding frequency: offer smaller, appropriately sized meals more frequently than adults; exact schedule not established.",
  "Fry feeding frequency and first foods: first foods and intervals require species-specific confirmation; use appropriately tiny foods only after yolk absorption.",
  "Breeding and recovery feeding: condition broodstock with varied suitable foods; no measured species-specific ration verified.",
  "Portion sizes and signs of inadequate or excessive feeding: offer small portions consumed promptly; remove leftovers and monitor body condition.",
  "Food variety, suitable food types, rotation and nutritional balance: use a complete species-appropriate staple with suitable live/frozen supplements; avoid a single-food diet.",
  "Food size, preparation and suitable prepared foods: match particle size and feeding position to mouth size and natural feeding zone.",
  "Natural diet, feeding classification and feeding adaptations: use documented natural diet as guidance, not as the sole captive ration.",
  "Feeding behaviour, food access and feeding management: observe all individuals, prevent monopolisation and remove uneaten food."
];
const make = (r: any): FishResearchProfile => ({
  id:r[0], status:'research-incomplete', reviewedOn:'2027-01-01',
  identification:r[1]+' — '+r[2]+'. Species-level identification should be checked against the accepted taxon; trade labels can be unreliable for lookalike groups.',
  adultSizeAndFootprint:'A reliable, independently corroborated adult-size figure and species-specific minimum footprint were not established in this research pass. Do not use a genus-level maximum as a confirmed species measurement.',
  originAndHabitat:r[3], waterAndStability:r[4],
  flowOxygenSubstrate:'Provide stable, clean, well-filtered freshwater. Match current, oxygenation, cover and substrate to the habitat notes; avoid abrupt chemistry changes. KH and TDS targets were not verified.',
  socialBehaviour:'Observe social behaviour as fish mature; juvenile behaviour may not predict adult territoriality. Provide visual barriers and refuges where relevant.',
  dietAndHealth:r[5], lifespanGrowthSourcing:'Reliable captive lifespan and growth-rate data were not confirmed in this research pass. Confirm identity and feeding response before acquisition.',
  breeding:r[6], communitySuitability:{verdict:'Conditional',reason:r[7]}, southAfricaLegal:'',
  unresolved:['Confirm adult size and aquarium footprint from independent sources.','Reconcile temperature, pH and hardness using 2–3 species-specific references where available.','Confirm captive lifespan, growth and common health issues.','Verify detailed breeding, egg/fry development and first-food requirements.'],
  sources:r[8].map((url:string)=>({label:new URL(url).hostname.replace(/^www\\./,''),url})),
  appliedResearchNotes:[
    {section:'1. Fish identification',notes:[r[1]+' — '+r[2]+'. '+r[3]]},
    {section:'2. Physical characteristics',notes:['Adult size and sexual size difference remain unverified; do not display unsupported measurements.']},
    {section:'3. Aquarium size and environment',notes:[r[4],'Use habitat-specific flow, cover and oxygen guidance; minimum footprint remains open.']},
    {section:'4. Water parameters',notes:[r[4],'KH and TDS not verified.']},
    {section:'5. Substrate and aquarium layout',notes:['Provide suitable cover, refuge and substrate for the documented habitat; secure décor and leave appropriate swimming or grazing space.']},
    {section:'6. Feeding and nutrition',notes:[r[5],...feed]},
    {section:'7. Behaviour and temperament',notes:['Monitor adult territorial behaviour and feeding access; provide refuges and visual breaks.']},
    {section:'8. Tankmates and compatibility',notes:[r[7]]},
    {section:'9. Breeding and reproduction',notes:[r[6]]},
    {section:'10. Health and common problems',notes:['Maintain stable, clean water; quarantine new fish and monitor appetite, body condition and injuries. Species-specific disease patterns remain unverified.']},
    {section:'11. Special considerations',notes:['Do not generalise care from a related species. Resolve taxonomic/trade-name ambiguity before publishing precise care claims.']},
    {section:'12. Overall care assessment',notes:[r[7],'Research-incomplete: unsupported details remain open.']}
  ]
});
const rows = [
  [
    "betta-dimidiata",
    "Dimidiata betta",
    "Betta dimidiata",
    "Borneo; mouthbrooding betta associated with forest streams and shaded waters.",
    "Soft, acidic freshwater; exact captive range requires confirmation. Keep stable, low-mineral water and gentle flow.",
    "Small live/frozen invertebrates and suitably sized prepared foods; species-specific schedule unverified.",
    "Mouthbrooder; do not assume bubble-nesting behaviour. Pair and brood care need specialist confirmation.",
    "A quiet, covered, species-focused aquarium is the cautious choice; compatibility needs individual assessment.",
    [
      "https://www.ibcbettas.org/about-betta-splendens/smp/species-by-complex/"
    ]
  ],
  [
    "betta-edithae",
    "Edith's betta",
    "Betta edithae",
    "Southeast Asian freshwater; mouthbrooding Betta species.",
    "Freshwater; avoid assigning a narrow numerical range until species-specific references are reconciled.",
    "Small invertebrate foods and quality small prepared foods; exact frequency unverified.",
    "Mouthbrooder; incubation and fry schedule need further confirmation.",
    "Peaceful tankmates only if water and temperament match; a species-focused setup is safest.",
    [
      "https://www.ibcbettas.org/about-betta-splendens/smp/species-by-complex/"
    ]
  ],
  [
    "betta-rutilans",
    "Flame red betta",
    "Betta rutilans",
    "Borneo peat-swamp and blackwater habitats; small red member of the B. coccina group.",
    "Soft, acidic, low-mineral freshwater; dark, tannin-stained habitat and gentle flow.",
    "Small live/frozen invertebrates; avoid overfeeding. Prepared foods may be accepted after acclimation.",
    "Bubble-nesting group; protect surface access and provide floating cover.",
    "Best kept in a quiet, covered, densely planted species setup; compatibility cautious.",
    [
      "https://www.seriouslyfish.com/species/betta-rutilans"
    ]
  ],
  [
    "epalzeorhynchos-kalopterum",
    "Flying fox",
    "Epalzeorhynchos kalopterum",
    "Southeast Asian flowing rivers and streams; grazes algae and associated organisms.",
    "Freshwater, 20–26°C, pH 6.0–7.5, GH 2–12 dGH; high oxygen and clean water.",
    "Omnivorous grazer; algae and aufwuchs supplemented with quality prepared foods and frozen/live items.",
    "Egg-layer; aquarium breeding details are not reliably established here.",
    "Can become territorial, especially toward similar-looking algae grazers; generally keep singly unless very spacious.",
    [
      "https://www.seriouslyfish.com/species/epalzeorhynchos-kalopterum/"
    ]
  ],
  [
    "betta-foerschi",
    "Foersch's betta",
    "Betta foerschi",
    "Borneo blackwater/peat-swamp habitats; member of the B. foerschi group.",
    "Soft, very acidic freshwater; specialist source reports 22–28°C, pH 4.0–6.0 and GH 1–5 dGH.",
    "Small live/frozen invertebrates; use small portions and monitor body condition.",
    "Mouthbrooder; breeding needs specialist handling and fry-size foods.",
    "Species-focused, covered aquarium with subdued light, leaf litter and gentle filtration.",
    [
      "https://www.seriouslyfish.com/species/betta-foerschi",
      "https://www.ibcbettas.org/about-betta-splendens/smp/species-by-complex/"
    ]
  ],
  [
    "garra-flavatra",
    "Panda garra",
    "Garra flavatra",
    "Myanmar; clear, flowing streams with rocky surfaces and abundant attached growth.",
    "Freshwater; provide high oxygen, clean water and moderate current. Exact numerical consensus not established in this pass.",
    "Grazer/omnivore; algae and biofilm plus sinking prepared foods and small frozen foods.",
    "Egg-layer; captive breeding details need confirmation.",
    "Needs mature surfaces to graze and stable, oxygen-rich water; avoid slow, delicate tankmates if current needs conflict.",
    [
      "https://www.seriouslyfish.com/species/garra-flavatra"
    ]
  ],
  [
    "betta-persephone",
    "Persephone betta",
    "Betta persephone",
    "Southwestern Johor, Malaysia; peat-swamp forest specialist.",
    "Soft, acidic freshwater; 22–28°C, pH 4.0–6.0, GH 1–5 dGH reported by specialist care source.",
    "Small aquatic/terrestrial invertebrates; offer Daphnia, Artemia and small insect larvae; avoid overfeeding.",
    "Bubble-nesting; provide calm surface and floating cover. Fry details require further verification.",
    "Not a standard community fish; species-only or very carefully selected peaceful companions.",
    [
      "https://www.seriouslyfish.com/species/betta-persephone"
    ]
  ],
  [
    "garra-rufa",
    "Red garra (Doctor fish)",
    "Garra rufa",
    "West Asian freshwater streams and river systems; benthic grazer.",
    "Freshwater; requires clean, well-oxygenated water and flowing-water conditions; precise aquarium target needs corroboration.",
    "Omnivorous grazer; biofilm/algae, small invertebrates and balanced sinking foods. Do not rely on skin-grazing behaviour as a diet.",
    "Egg-layer; reliable home-aquarium breeding details not established.",
    "Active, social grazer requiring appropriate current and grazing surfaces; avoid treating it as a novelty fish.",
    [
      "https://www.fishbase.se/summary/Garra-rufa.html"
    ]
  ],
  [
    "betta-rubra",
    "Red Sumatran betta",
    "Betta rubra",
    "Sumatra, Indonesia; forest stream/blackwater habitats.",
    "Soft, acidic freshwater is the cautious husbandry approach; exact temperature and mineral ranges require source reconciliation.",
    "Small live/frozen invertebrates and small prepared foods; exact schedule unverified.",
    "Mouthbrooder; do not apply bubble-nester advice from other bettas.",
    "Quiet, covered species aquarium; avoid boisterous tankmates.",
    [
      "https://www.ibcbettas.org/about-betta-splendens/smp/species-by-complex/"
    ]
  ],
  [
    "epalzeorhynchos-frenatum",
    "Red-finned sharkminnow (rainbow shark)",
    "Epalzeorhynchos frenatum",
    "Southeast Asian streams and rivers; uses rocky/sandy substrates and seasonally flooded habitats.",
    "Freshwater; clean, oxygen-rich water with moderate flow. Source supports 120 × 45 cm base footprint as a cautious minimum for one adult.",
    "Omnivorous grazer; algae/biofilm, quality sinking foods and suitable vegetable and animal supplements.",
    "Egg-layer; commercial propagation reported, reliable home breeding details not established.",
    "Strongly territorial with age; keep singly in most aquaria and avoid similar-looking bottom grazers.",
    [
      "https://www.seriouslyfish.com/species/epalzeorhynchos-frenatum"
    ]
  ],
  [
    "aphyocharax-rathbuni",
    "Redflank bloodfin",
    "Aphyocharax rathbuni",
    "South American freshwater; schooling characin associated with vegetated waters.",
    "Freshwater; stable, clean water. Numerical species-specific range still requires a second source.",
    "Small omnivore; quality micro-pellets/flakes plus small frozen/live foods.",
    "Egg-scatterer; detailed incubation and fry protocol not verified.",
    "Keep in a group; choose peaceful tankmates of similar size and avoid fin-nippers.",
    [
      "https://www.fishbase.se/summary/Aphyocharax-rathbuni.html"
    ]
  ],
  [
    "betta-coccina",
    "Scarlet betta",
    "Betta coccina",
    "Sumatra and Peninsular Malaysia; peat-swamp forest and associated streams.",
    "Very soft, acidic freshwater; peat-swamp water may be extremely acidic. Keep low mineral content and gentle flow.",
    "Small invertebrates; live/frozen Daphnia, Artemia and insect larvae; avoid overfeeding.",
    "Bubble-nesting group; calm surface, floating cover and dense planting are important.",
    "Specialist fish; quiet, covered, species-focused aquarium is safest.",
    [
      "https://www.seriouslyfish.com/species/betta-coccina"
    ]
  ],
  [
    "crossocheilus-oblongus",
    "Siamese algae eater (trade identity requires care)",
    "Crossocheilus oblongus",
    "Southeast Asian freshwater streams and rivers; trade names are often confused among Crossocheilus species.",
    "Freshwater; flowing, clean, oxygen-rich conditions. Confirm identity before applying species-level figures.",
    "Omnivorous grazer; biofilm/algae plus balanced sinking foods and vegetable matter.",
    "Egg-layer; home breeding information not reliably established.",
    "Verify the fish is genuinely Crossocheilus oblongus; trade identity confusion can cause incorrect adult-size and behaviour advice.",
    [
      "https://www.fishbase.se/summary/Crossocheilus-oblongus.html"
    ]
  ],
  [
    "betta-simorum",
    "Simorum betta",
    "Betta simorum",
    "Borneo; forest blackwater habitat; species-specific ecology needs further confirmation.",
    "Freshwater; soft, acidic conditions are a cautious genus-level approach, not a verified species-specific range.",
    "Small invertebrate foods; exact diet and feeding frequency need species-level source confirmation.",
    "Reproductive mode and captive breeding protocol require verification; do not infer from another Betta species.",
    "Covered, calm species-focused aquarium pending better species-specific evidence.",
    [
      "https://www.ibcbettas.org/about-betta-splendens/smp/species-by-complex/"
    ]
  ],
  [
    "copella-arnoldi",
    "Splash tetra",
    "Copella arnoldi",
    "Amazonian freshwater; upper-water fish associated with shaded, vegetated margins.",
    "Freshwater; calm, well-oxygenated water and stable conditions; exact numerical consensus requires second source.",
    "Small surface foods and insects; provide small floating or slowly sinking foods.",
    "Distinctive spawning above water on overhanging leaves; male guards and moistens eggs until hatching.",
    "Peaceful surface-dweller; needs a secure lid, overhanging vegetation and calm upper water.",
    [
      "https://www.seriouslyfish.com/species/copella-arnoldi"
    ]
  ],
  [
    "pseudomugil-gertrudae",
    "Spotted blue-eye",
    "Pseudomugil gertrudae",
    "Northern Australia and southern New Guinea; slow streams, swamps and vegetated wetlands.",
    "Freshwater; stable, clean water with gentle flow and dense plant cover. Numerical range needs independent confirmation.",
    "Tiny foods; micro-pellets and small live/frozen foods such as baby brine shrimp and Daphnia.",
    "Egg-scatterer; fine-leaved plants or spawning mops provide egg-laying sites.",
    "Peaceful shoaling fish; keep a group and avoid large or boisterous tankmates.",
    [
      "https://www.fishbase.se/summary/Pseudomugil-gertrudae.html"
    ]
  ],
  [
    "chilodus-punctatus",
    "Spotted headstander",
    "Chilodus punctatus",
    "South American freshwater; vegetated river margins and slower-flowing habitats.",
    "Freshwater; 20–28°C, pH 5.0–7.5, GH 1–10 dGH reported by specialist care source.",
    "Omnivore; insects and larvae, Daphnia, Artemia, vegetable matter and quality sinking foods.",
    "Egg-layer; detailed captive breeding data not established here.",
    "Peaceful and relatively shy; keep with calm companions and avoid boisterous fish.",
    [
      "https://www.seriouslyfish.com/species/chilodus-punctatus"
    ]
  ],
  [
    "iriatherina-werneri",
    "Threadfin rainbowfish",
    "Iriatherina werneri",
    "Northern Australia and New Guinea; clear, slow streams, grassy swamps and vegetated lagoons.",
    "Freshwater; specialist references report broad tolerance. Seriously Fish: 22–30°C, pH 5.0–8.0, GH 1–12 dGH. Another specialist source gives a narrower preferred range, so avoid overstating a single ideal.",
    "Small omnivore; tiny prepared foods and small live/frozen foods; ensure all fish can feed.",
    "Egg-scatterer; fine-leaved moss supports spawning and fry refuge.",
    "Peaceful, delicate-finned shoaling fish; group of at least five, gentle flow and small tankmates.",
    [
      "https://www.seriouslyfish.com/species/iriatherina-werneri",
      "https://rainbowfish.angfa.org.au/rainbowfish_species/iriatherina/iriatherina_werneri.html"
    ]
  ],
  [
    "betta-uberis",
    "Uberis betta",
    "Betta uberis",
    "Borneo peat-swamp forest and sluggish blackwater streams; formerly traded under locality names including Sukadana/Pangkalanbun.",
    "Freshwater; 22–27°C, pH 4.0–6.0 reported. Very soft, low-carbonate water and gentle filtration.",
    "Small live/frozen invertebrates; quality small prepared foods if accepted; avoid overfeeding.",
    "Bubble-nesting group; provide floating cover and calm surface.",
    "Species-focused, covered aquarium with dim light and leaf litter.",
    [
      "https://www.seriouslyfish.com/species/betta-uberis"
    ]
  ],
  [
    "chalceus-erythrurus",
    "Yellowfin chalceus",
    "Chalceus erythrurus",
    "South American freshwater; open-water characin; precise habitat and distribution need further confirmation.",
    "Freshwater; strong swimmer requiring a long, secure aquarium and clean, oxygen-rich water. Species-specific numerical parameters need corroboration.",
    "Predominantly insectivorous/omnivorous surface feeder; use floating foods and suitable insect-based prepared foods.",
    "Egg-layer; home breeding details not verified.",
    "Active, fast-swimming fish and jumper; keep a secure lid and avoid small tankmates that may be eaten.",
    [
      "https://www.fishbase.se/summary/Chalceus-erythrurus.html"
    ]
  ]
];
export const FRESHWATER_FISH_RESEARCH_BATCH_13: Record<string,FishResearchProfile> = Object.fromEntries(rows.map((r:any)=>[r[0],make(r)]));
