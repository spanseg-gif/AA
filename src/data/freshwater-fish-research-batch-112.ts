import type { FishResearchProfile } from './fish-research-profiles';

type Entry = {
  id: string; name: string; scientific: string; size: string; range: string;
  tank: string; origin: string; habitat: string; social: string; diet: string;
  breeding: string; url: string; extraSources?: { label: string; url: string }[];
  caution: string;
};

function profile(entry: Entry): FishResearchProfile {
  return {
    id: entry.id,
    status: 'research-incomplete',
    reviewedOn: '2027-01-02',
    identification: entry.name + ' — ' + entry.scientific + '. Identity and common name cross-checked against the TF&A species guide; see source notes for trade-name and taxonomic qualifications.',
    adultSizeAndFootprint: entry.size + ' ' + entry.tank + ' TF&A figures are preliminary care-sheet guidance, not a universal stocking rule. Plan for adult dimensions and usable footprint, not shop size.',
    originAndHabitat: entry.origin + ' ' + entry.habitat,
    waterAndStability: entry.range + ' This is the TF&A species-guide range and remains provisional pending a second independent species-specific aquarium source. Keep water stable; do not chase pH with rapid chemical adjustments.',
    flowOxygenSubstrate: entry.habitat + ' Provide mature biological filtration, good oxygenation and stable water. Match current and aquascape to the natural habitat described above.',
    socialBehaviour: entry.social,
    dietAndHealth: entry.diet + ' Feed measured portions, make sure subordinate fish get access, remove uneaten food and monitor body condition. Exact portion sizes require observation rather than a fixed universal amount.',
    lifespanGrowthSourcing: 'TF&A publishes a lifespan estimate in its care guide, but an independent captive-lifespan range and reliable South African trade availability have not yet been confirmed in this pass. Verify stock identity, especially for uncommon species and locality forms.',
    breeding: entry.breeding,
    communitySuitability: { verdict: 'Conditional', reason: entry.caution + ' Compatibility must be checked against the actual adult size, temperament and water needs of each proposed tankmate; this preliminary cross-check is not a blanket community approval.' },
    southAfricaLegal: '',
    unresolved: [
      'Confirm the published adult-size and water ranges with at least one additional independent specialist or primary source.',
      'Verify GH/KH and TDS where species-specific values are available; do not infer them from pH.',
      'Confirm minimum tank footprint, adult social structure and aggression with additional specialist evidence.',
      'Confirm captive lifespan, breeding details and fry first-food schedule.',
      'Check current South African captive-bred availability and verify the identity of offered stock.'
    ],
    sources: [
      { label: 'Tropical Fish & Aquariums — species care guide', url: entry.url },
      ...(entry.extraSources ?? [])
    ],
    appliedResearchNotes: [
      {
        section: 'Tropical Fish & Aquariums — species-level cross-check (2027-01-02)',
        notes: [
          'Compared this species against the dedicated TF&A guide. Its adult-size, water, tank-footprint, social, diet and breeding claims are recorded as a secondary cross-check; unresolved or conflicting values remain provisional until independently corroborated.',
          entry.caution,
          'Do not transfer the care range of another African cichlid or barb to this species. The lake/river habitat, feeding ecology and adult social behaviour are species-specific.'
        ]
      }
    ]
  };
}

export const FRESHWATER_FISH_RESEARCH_BATCH_112: Record<string, FishResearchProfile> = Object.fromEntries([
  {
    id: 'cyrtocara-moorii', name: 'Blue Dolphin Cichlid', scientific: 'Cyrtocara moorii',
    size: 'About 20–25 cm total length', range: '24–28°C; pH 7.6–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 284 L (75 US gal) for an adult group, with sand and open swimming space.',
    origin: 'Endemic to Lake Malawi, East Africa.',
    habitat: 'Open sandy and intermediate habitats; a large, open-water hap rather than a cave-bound mbuna.',
    social: 'A comparatively peaceful, slow-growing hap. Keep a suitable group or carefully planned male/female group in a spacious aquarium; avoid small fish and boisterous mbuna.',
    diet: 'Omnivorous, taking small invertebrates and other animal foods as well as prepared cichlid foods. Offer varied quality pellets and appropriately sized frozen foods.',
    breeding: 'Maternal mouthbrooder. Pairing, brood size and fry schedule need a species-specific breeder source before publication.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/blue-dolphin-cichlid/',
    extraSources: [{ label: 'FishBase — Cyrtocara moorii', url: 'https://www.fishbase.org/summary/Cyrtocara-moorii.html' }],
    caution: 'Its adult size and open-water activity make it unsuitable for small tanks; do not mix with fish it can swallow or highly aggressive mbuna.'
  },
  {
    id: 'pseudotropheus-crabro', name: 'Bumblebee Cichlid', scientific: 'Pseudotropheus crabro',
    size: 'About 13–15 cm total length', range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 284 L (75 US gal), with extensive rockwork and caves.',
    origin: 'Endemic to Lake Malawi, East Africa.',
    habitat: 'Rocky habitat and cave areas; a large, robust mbuna.',
    social: 'Very aggressive and territorial, especially mature males. A harem-style group and a carefully stocked mbuna community are more appropriate than a pair in a small tank.',
    diet: 'Omnivore with a stronger animal-food component than many algae-grazing mbuna. Use a balanced cichlid pellet with suitable invertebrate foods; do not make a high-protein diet the only food.',
    breeding: 'Maternal mouthbrooder. Confirm courtship, brood duration and fry feeding from specialist breeding sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/bumblebee-cichlid/',
    extraSources: [{ label: 'FishBase — Pseudotropheus crabro', url: 'https://www.fishbase.org/summary/2359' }],
    caution: 'One of the more aggressive mbuna; avoid peaceful community fish, small tankmates and other highly aggressive territorial species.'
  },
  {
    id: 'aulonocara-jacobfreibergi', name: 'Eureka Red Peacock', scientific: 'Aulonocara jacobfreibergi',
    size: 'Males about 13–15 cm; females about 10–11.5 cm total length (TF&A).',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open sand and rock refuges.',
    origin: 'Lake Malawi, East Africa; Eureka Red is a line-bred red form of A. jacobfreibergi.',
    habitat: 'Rock-and-sand transition habitat; provide open sandy feeding areas and secure rock retreats.',
    social: 'Keep one male with several females or a carefully planned peacock group. Males can be territorial; avoid mixing with aggressive mbuna or other similar-looking males in cramped systems.',
    diet: 'Carnivorous-leaning omnivore, naturally picking small invertebrates from the substrate. Use quality sinking cichlid pellets and rotate suitable frozen/live invertebrate foods.',
    breeding: 'Maternal mouthbrooder. Do not assume all red peacock strains have identical parentage or breeding traits.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/eureka-red-peacock/',
    caution: 'Retain Eureka Red as a line-bred form under Aulonocara jacobfreibergi, not as a separate species; avoid hybridisation if maintaining identifiable lines.'
  },
  {
    id: 'fossorochromis-rostratus', name: 'Rostratus Cichlid', scientific: 'Fossorochromis rostratus',
    size: 'About 23–30 cm total length', range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 681 L (180 US gal), a long aquarium and deep fine sand.',
    origin: 'Endemic to Lake Malawi, East Africa.',
    habitat: 'Open sandy areas where it sifts and forages in the substrate; frightened fish may dive into sand.',
    social: 'Large, comparatively calm hap but nervous and active. Keep with large robust Malawi species; small fish may be eaten. Allow ample swimming and turning room.',
    diet: 'Predatory/omnivorous substrate forager; provide quality large cichlid pellets and varied meaty foods of suitable size.',
    breeding: 'Maternal mouthbrooder. Confirm exact group ratios, brood size and fry schedule with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/fossorochromis-rostratus/',
    caution: 'Adult size, open-water activity and sand-diving behaviour require a very large aquarium with a deep, soft sand bed; not suitable for ordinary community tanks.'
  },
  {
    id: 'steatocranus-casuarius', name: 'Buffalo Head Cichlid', scientific: 'Steatocranus casuarius',
    size: 'About 7.5–11.5 cm total length; males develop a pronounced forehead hump.',
    range: '24–27°C; pH 6.5–7.5; freshwater.',
    tank: 'TF&A gives 114 L (30 US gal) or more for a pair, with caves and strong current; confirm footprint independently.',
    origin: 'Lower Congo River system, Central Africa.',
    habitat: 'Fast-flowing, highly oxygenated rapids over rock and boulder substrate.',
    social: 'A pair-forming, territorial cave cichlid. Provide multiple retreats and avoid crowding with other cave-territorial fish.',
    diet: 'Omnivorous, taking small invertebrates and other natural foods. Offer varied sinking foods and suitable frozen/live items.',
    breeding: 'Cave spawner; the male guards the territory and brood. Confirm egg and fry development timing with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/frontosa-like-buffalo-head/',
    caution: 'Needs strong current and high oxygenation unlike Lake Malawi mbuna; do not apply Malawi hard-water care to this Congo rapids species.'
  },
  {
    id: 'ptychochromis-oligacanthus', name: 'Juba Cichlid', scientific: 'Ptychochromis oligacanthus',
    size: 'About 13–18 cm total length',
    range: '24–27°C; pH 6.8–7.8; freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal) for a pair.',
    origin: 'Madagascar; records are concentrated around Nosy Be and nearby northern mainland waters.',
    habitat: 'Freshwater rivers and streams; provide a structured aquarium with open swimming space, plants, wood and rock retreats.',
    social: 'Semi-aggressive, with territorial behaviour increasing during breeding. A compatible pair is preferable to mixing with unrelated territorial cichlids.',
    diet: 'Omnivorous, including plant matter, detritus and small invertebrates. Use a varied cichlid pellet with vegetable matter and suitable frozen foods.',
    breeding: 'Substrate-spawning cichlid; confirm pair formation, clutch size and parental roles with additional specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/juba-cichlid/',
    extraSources: [{ label: 'FishBase — Ptychochromis oligacanthus', url: 'https://www.fishbase.org/summary/Ptychochromis-oligacanthus.html' }],
    caution: 'Do not house with Lake Malawi mbuna simply because both are African cichlids; the water chemistry and temperament differ.'
  },
  {
    id: 'pseudotropheus-cyaneorhabdos', name: 'Maingano Cichlid', scientific: 'Pseudotropheus cyaneorhabdos',
    size: 'About 7.5–9 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with rockwork and caves.',
    origin: 'Endemic to Lake Malawi, East Africa; Maingano is associated with Likoma Island.',
    habitat: 'Rocky shore habitat; provide caves, broken sightlines and open swimming lanes.',
    social: 'Mbuna with territorial behaviour; both sexes are blue with dark horizontal stripes. Keep a carefully planned group and avoid similar blue-striped rivals.',
    diet: 'Omnivorous aufwuchs grazer. Use spirulina/vegetable-based pellets as the staple with modest invertebrate foods; avoid an all-meat diet.',
    breeding: 'Maternal mouthbrooder. Confirm exact group ratio and fry schedule with specialist breeding sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/maingano-cichlid/',
    extraSources: [{ label: 'FishBase — Cichlidae taxonomy and accepted Pseudotropheus combinations', url: 'https://www.fishbase.org/summary/FamilySummary.php?ID=349' }],
    caution: 'TF&A uses the older combination Melanochromis cyaneorhabdos; FishBase lists Pseudotropheus cyaneorhabdos as accepted and Melanochromis cyaneorhabdos as a synonym. Keep one canonical record and retain the former combination as a search alias.'
  },
  {
    id: 'paretroplus-menarambo', name: 'Menarambo Cichlid', scientific: 'Paretroplus menarambo',
    size: 'FishBase reports maximum about 16.7 cm standard length; TF&A gives 18–23 cm total length.',
    range: 'TF&A gives 25–28°C. A reliable species-specific pH/GH/KH range was not established in this pass.',
    tank: 'TF&A suggests at least 284 L (75 US gal) for a group; verify long-term footprint and water chemistry with specialist sources.',
    origin: 'Endemic to the Sofia River basin in northwestern Madagascar.',
    habitat: 'Madagascar freshwater river and floodplain habitats; use stable, clean freshwater and structured open swimming space.',
    social: 'A group-living Madagascar cichlid described by TF&A as mostly peaceful but slow-growing. Avoid aggressive tankmates and verify group composition from specialist keepers.',
    diet: 'Omnivorous; offer varied prepared foods with vegetable matter and suitable invertebrate foods. Species-specific dietary proportions need further confirmation.',
    breeding: 'Captive breeding and parental care details need additional specialist confirmation; do not infer a routine schedule from other Paretroplus species.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/menarambo-cichlid/',
    extraSources: [{ label: 'FishBase — Paretroplus menarambo', url: 'https://www.fishbase.org/summary/57958' }],
    caution: 'A rare, conservation-sensitive Madagascar cichlid; do not treat as a routine beginner fish. FishBase size is standard length and must not be compared directly with TF&A total-length values.'
  },
  {
    id: 'aulonocara-hueseri', name: 'Midnight Peacock Cichlid', scientific: 'Aulonocara hueseri',
    size: 'Males about 10–13 cm; females about 8–9 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with sand and rock retreats.',
    origin: 'Lake Malawi, East Africa.',
    habitat: 'Rock-and-sand transition habitat; provide open sand for foraging and rockwork for shelter.',
    social: 'A peacock cichlid; use a female-biased group with one male and several females, or a carefully planned compatible peacock group. Avoid aggressive mbuna.',
    diet: 'Invertebrate-picking omnivore. Offer quality sinking cichlid pellets and suitably sized frozen/live foods.',
    breeding: 'Maternal mouthbrooder; detailed fry timing and first foods remain unverified.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/midnight-peacock/',
    caution: 'Do not confuse the Midnight Peacock species with red or blue line-bred peacock strains; preserve species identity and avoid hybridisation.'
  },
  {
    id: 'iodotropheus-sprengerae', name: 'Rusty Cichlid', scientific: 'Iodotropheus sprengerae',
    size: 'About 7.5–10 cm total length; FishBase records up to about 10.8 cm standard length.',
    range: 'TF&A species guide: 24–28°C and hard, alkaline Lake Malawi water; pH/GH should be confirmed against a second species-specific source before final publication.',
    tank: 'TF&A group guidance places mbuna in rock-filled systems; a species-specific minimum volume needs independent confirmation.',
    origin: 'Endemic to Lake Malawi, including Boadzulu, Chinyankwazi and Chinyamwezi islands.',
    habitat: 'Rocky Lake Malawi shoreline; provide caves, grazing surfaces and broken sightlines.',
    social: 'A comparatively mild mbuna, but still territorial. Keep a suitable group and avoid aggressive tankmates that outcompete it or dominate cave access.',
    diet: 'Omnivorous aufwuchs grazer; use a balanced vegetable-rich cichlid pellet with some suitable invertebrate foods.',
    breeding: 'Female mouthbrooder. Exact brood duration and fry first-food schedule need additional specialist confirmation.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/rusty-cichlid/',
    extraSources: [{ label: 'FishBase — Iodotropheus sprengerae', url: 'https://www.fishbase.se/summary/Iodotropheus-sprengerae.html' }],
    caution: 'A calmer mbuna, not a peaceful community fish by default; keep with compatible Malawi species and preserve access to grazing surfaces.'
  },
  {
    id: 'chindongo-saulosi', name: 'Saulosi Cichlid', scientific: 'Chindongo saulosi',
    size: 'About 7.5–9 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal); its care sheet suggests a group of 8+, ideally 12+.',
    origin: 'Endemic to Taiwan Reef in Lake Malawi, East Africa.',
    habitat: 'Rocky reef habitat; provide dense rockwork with caves and clear visual barriers.',
    social: 'Aggressive mbuna with strong male territoriality. Blue barred males and yellow females are distinct sex colour forms; maintain a suitably large group and avoid other blue-barred mbuna.',
    diet: 'Aufwuchs grazer and omnivore. Use spirulina/vegetable-based cichlid foods as the staple with modest animal protein; avoid a meat-heavy diet.',
    breeding: 'Maternal mouthbrooder. Confirm fry schedule and parental-care duration with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/saulosi-cichlid/',
    caution: 'Do not keep as a pair or trio; TF&A recommends a sizeable group and warns of male aggression.'
  },
  {
    id: 'nimbochromis-fuscotaeniatus', name: 'Spothead Hap', scientific: 'Nimbochromis fuscotaeniatus',
    size: 'About 18–25 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 473 L (125 US gal) for an adult.',
    origin: 'Endemic to Lake Malawi, East Africa.',
    habitat: 'Lake Malawi open sandy and rocky habitat; provide open swimming room and stable rock structures.',
    social: 'Large predatory hap. It may coexist with robust fish too large to swallow, but smaller tankmates are prey. Avoid cramped mixed-hap systems.',
    diet: 'Carnivorous predator; use large quality carnivore pellets and varied meaty foods. Do not use feeder fish as a routine diet.',
    breeding: 'Maternal mouthbrooder; exact group ratio and fry care require specialist confirmation.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/spothead-hap/',
    caution: 'Predatory adult size and feeding behaviour make this unsuitable for small community tanks or any setup containing fish it can swallow.'
  },
  {
    id: 'aulonocara-maylandi', name: 'Sulphur Head Peacock', scientific: 'Aulonocara maylandi',
    size: 'Males about 10–13 cm; females about 7.5–9 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open sand and rock retreats.',
    origin: 'Lake Malawi, East Africa.',
    habitat: 'Rock-and-sand transition habitat; provide open foraging sand and sheltered rockwork.',
    social: 'A relatively calm peacock cichlid. Keep one male with several females or a compatible peacock group; avoid aggressive mbuna and similarly coloured rival males.',
    diet: 'Invertebrate-picking omnivore; feed quality sinking cichlid pellets and varied small frozen/live foods.',
    breeding: 'Maternal mouthbrooder; confirm brood duration and fry feeding schedule with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/sulphur-head-peacock/',
    caution: 'Do not confuse this species with similarly named Sulphur Head Hap trade fish; retain the scientific name Aulonocara maylandi.'
  },
  {
    id: 'aulonocara-baenschi', name: 'Yellow Peacock Cichlid', scientific: 'Aulonocara baenschi',
    size: 'About 10–13 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with sand and rock retreats.',
    origin: 'Lake Malawi, East Africa; also sold as Sunshine Peacock or Yellow Regal.',
    habitat: 'Rock-and-sand transition habitat; provide open sandy feeding areas and secure rockwork.',
    social: 'Semi-aggressive peacock cichlid. A female-biased group with one male and several females is a safer starting point than multiple males in a restricted footprint.',
    diet: 'Invertebrate-picking omnivore; use quality sinking cichlid pellets and varied frozen/live invertebrate foods.',
    breeding: 'Maternal mouthbrooder; exact brood size and fry schedule remain to be confirmed.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/yellow-peacock-cichlid/',
    caution: 'Keep with compatible peacock/hap species and avoid aggressive mbuna; do not treat the yellow colour form as a separate species from Aulonocara baenschi.'
  },
  {
    id: 'pethia-nigrofasciata', name: 'Black Ruby Barb', scientific: 'Pethia nigrofasciata',
    size: 'About 5–6 cm total length',
    range: '22–26°C; pH 6.0–7.0; soft to medium freshwater.',
    tank: 'TF&A recommends at least 114 L (30 US gal), with a planted aquarium and open swimming space.',
    origin: 'Endemic to Sri Lanka.',
    habitat: 'Shaded freshwater streams with vegetation and leaf litter; provide plants and subdued cover.',
    social: 'Peaceful schooling barb; keep at least six, preferably eight or more. Males spar and develop strong ruby-red and dark breeding colours; small groups may increase fin-nipping.',
    diet: 'Omnivorous, eating small invertebrates and plant matter. Offer quality small pellets/flakes with frozen/live foods such as brine shrimp and daphnia and occasional vegetable foods.',
    breeding: 'Egg scatterer with no parental care. Protect eggs from adults and confirm exact incubation and fry first-food timing with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/barbs/black-ruby-barb/',
    extraSources: [{ label: 'Aquarium Co-Op — Black Ruby Barb overview', url: 'https://www.aquariumcoop.com/blogs/aquarium/top-10-barbs' }],
    caution: 'Generally peaceful in a proper group, but do not place with slow, long-finned fish if the group is undersized; maintain a long planted tank.'
  },
  {
    id: 'maylandia-zebra', name: 'Blue Zebra Cichlid', scientific: 'Maylandia zebra',
    size: 'About 10–14 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), ideally 284 L (75 US gal) for a group.',
    origin: 'Endemic to Lake Malawi, East Africa.',
    habitat: 'Rocky shoreline mbuna habitat; provide stacked rock caves and open swimming space.',
    social: 'Aggressive, territorial mbuna. TF&A recommends one male with 3–4 females or a larger group; males defend rocks and chase similarly coloured rivals.',
    diet: 'Omnivore leaning herbivore and algae grazer. Use a spirulina-based pellet as the staple with modest invertebrate foods.',
    breeding: 'Maternal mouthbrooder. Confirm brood duration and fry first-food schedule with specialist sources.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/zebra-cichlid/',
    caution: 'This is Maylandia zebra, not the Cobalt Blue Zebra (Maylandia callainos) already in AA. They are separate species and must not be merged.'
  },
  {
    id: 'labidochromis-sp-hongi', name: 'Hongi Cichlid', scientific: "Labidochromis sp. 'Hongi'",
    size: 'About 10–12.5 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with rockwork and caves.',
    origin: 'Lake Malawi, East Africa; Hongi is an aquarium-trade form/locality name, not a formally described species.',
    habitat: 'Rocky mbuna habitat; provide caves, grazing surfaces and visual barriers.',
    social: 'Territorial mbuna. A male with several females or a carefully planned group is preferable; avoid similar red-top rivals in a cramped tank.',
    diet: 'Omnivorous aufwuchs grazer; offer a balanced vegetable-rich cichlid pellet with suitable small invertebrate foods.',
    breeding: 'Mouthbrooding is expected for this mbuna group, but exact species-form breeding details need confirmation.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/blue-ahli-hongi/',
    caution: 'Keep as a clearly labelled, undescribed trade form. Do not present Labidochromis sp. Hongi as a formally described species or merge it with another Labidochromis species.'
  },
  {
    id: 'aulonocara-dragon-blood-hybrid', name: 'Dragon Blood Peacock', scientific: 'Hybrid trade form; no accepted binomial',
    size: 'About 13–15 cm total length',
    range: 'TF&A gives 24–28°C and pH 7.8–8.6 for its Malawi peacock hybrid care guidance.',
    tank: 'TF&A recommends at least 208 L (55 US gal); verify the adult group footprint for the actual fish.',
    origin: 'Captive-bred Lake Malawi peacock hybrid strain derived from Aulonocara crosses; exact parentage may vary.',
    habitat: 'Use a Malawi peacock-style rock-and-sand layout with open sand, rock retreats and stable hard, alkaline freshwater.',
    social: 'Semi-aggressive trade hybrid. Keep with compatible peacock/hap forms of similar adult size; avoid mixing strains if preserving line identity matters.',
    diet: 'Use a varied omnivorous peacock-cichlid diet with quality sinking pellets and suitably sized frozen/live invertebrates.',
    breeding: 'Hybrid strain; breeding may not reproduce a stable colour or body form. Do not promise true-breeding offspring.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/dragon-blood-peacock/',
    caution: 'A named hybrid strain, not a separate species. Parentage is not stable or fully disclosed; do not assign a species binomial or claim a fixed genetic lineage.'
  },
  {
    id: 'aulonocara-ob-peacock-hybrid', name: 'OB Peacock Cichlid', scientific: 'Hybrid trade form; no accepted binomial',
    size: 'Males about 13–15 cm; females about 10–13 cm total length (TF&A).',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open sand and rock retreats.',
    origin: 'Captive-bred Malawi peacock hybrid involving Aulonocara and an orange-blotch Lake Malawi cichlid.',
    habitat: 'Use a peacock-style rock-and-sand layout with open swimming space.',
    social: 'Semi-aggressive hybrid cichlid. Use compatible peacock/hap tankmates of similar size and avoid overcrowding.',
    diet: 'Varied omnivorous cichlid diet with sinking pellets and suitable frozen/live invertebrates.',
    breeding: 'Hybrid trade form; offspring may vary and parentage may be mixed. No stable strain-breeding promise.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/ob-peacock-cichlid/',
    caution: 'Do not create a separate species identity. Keep this as an explicitly labelled hybrid trade form and do not confuse it with natural Aulonocara species.'
  },
  {
    id: 'aulonocara-polar-blue-strain', name: 'Polar Blue Peacock', scientific: 'Aulonocara aquarium strain; parentage unpublished',
    size: 'About 13–15 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with sand and rock retreats.',
    origin: 'Captive aquarium strain of Aulonocara; parentage is unpublished.',
    habitat: 'Use a peacock-style rock-and-sand layout with open swimming space.',
    social: 'Treat as a semi-aggressive peacock cichlid; select compatible tankmates by adult size and temperament.',
    diet: 'Varied omnivorous peacock-cichlid diet; quality pellets plus suitable frozen/live foods.',
    breeding: 'Strain parentage is unpublished; offspring colour and form should not be assumed to breed true.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/polar-blue-cichlid/',
    caution: 'A trade strain with unpublished parentage, not a distinct described species. Retain the uncertainty and do not invent a parent species.'
  },
  {
    id: 'aulonocara-ruby-red-strain', name: 'Ruby Red Peacock', scientific: 'Aulonocara line-bred aquarium strain',
    size: 'About 13–15 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open sand and rock retreats.',
    origin: 'Captive line-bred red colour form from Aulonocara stock; exact source species may vary.',
    habitat: 'Use a peacock-style rock-and-sand layout with open swimming space.',
    social: 'Semi-aggressive peacock trade form. Keep with compatible peacock/hap fish and avoid overcrowding.',
    diet: 'Varied omnivorous cichlid diet with quality sinking pellets and suitably sized frozen/live invertebrates.',
    breeding: 'Line-bred strain; colour and body traits may vary between offspring and breeder lines.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/ruby-red-peacock/',
    caution: 'A line-bred colour strain, not a separate species. Do not assign a single species binomial without verified parentage.'
  },
  {
    id: 'aulonocara-strawberry-hybrid', name: 'Strawberry Peacock', scientific: 'Aulonocara hybrid; selectively bred trade line',
    size: 'Males about 12–15 cm; females about 10–12 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open sand and rock retreats.',
    origin: 'Captive-bred pink/red peacock line; hybrid or selectively bred Aulonocara parentage.',
    habitat: 'Use a peacock-style rock-and-sand layout with open swimming space.',
    social: 'Semi-aggressive peacock trade form; use compatible similarly sized tankmates.',
    diet: 'Varied omnivorous peacock-cichlid diet; quality pellets plus suitably sized frozen/live foods.',
    breeding: 'Hybrid/line-bred strain; offspring colour may vary. Do not promise stable breeding results.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/strawberry-peacock-cichlid/',
    caution: 'A named hybrid/line-bred trade form, not a separate species. Parentage and colour inheritance are not sufficiently stable for a species-level identity.'
  },
  {
    id: 'protomelas-steveni-taiwan', name: 'Taiwan Reef Cichlid', scientific: "Protomelas sp. 'Steveni Taiwan'",
    size: 'About 13–15 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 284 L (75 US gal), with open swimming space and rock retreats.',
    origin: 'Lake Malawi; sold as Protomelas sp. Steveni Taiwan, an aquarium-trade identification whose exact taxonomic placement needs confirmation.',
    habitat: 'Open water near rocky reef habitat; provide swimming space and stable rockwork.',
    social: 'A comparatively calm Malawi hap. Keep with compatible haps and peacocks of similar adult size; avoid aggressive mbuna.',
    diet: 'Omnivorous; use quality cichlid pellets with vegetable matter and suitable frozen/live invertebrates.',
    breeding: 'Mouthbrooding is expected for this group, but exact species-form spawning and fry details remain unverified.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/taiwan-reef-cichlid/',
    caution: 'Retain the trade-form designation Protomelas sp. Steveni Taiwan; do not silently convert it to Protomelas taeniolatus or another described species.'
  },
  {
    id: 'pseudotropheus-sp-acei', name: 'Yellow Tail Acei', scientific: "Pseudotropheus sp. 'acei'",
    size: 'About 13–15 cm total length',
    range: '24–28°C; pH 7.8–8.6; hard, alkaline freshwater.',
    tank: 'TF&A recommends at least 208 L (55 US gal), with open swimming space above the rocks.',
    origin: 'Lake Malawi, East Africa; an established aquarium-trade form that remains undescribed.',
    habitat: 'Rocky shores and areas around submerged wood; provide open swimming lanes as well as secure rockwork.',
    social: 'One of the calmer mbuna, but still active and group-oriented. Keep six or more with a suitable sex balance and avoid cramped tanks.',
    diet: 'Omnivorous aufwuchs grazer; use a spirulina/vegetable-based staple with modest invertebrate foods.',
    breeding: 'Mouthbrooding is expected for this mbuna form; detailed brood and fry data remain unverified.',
    url: 'https://tropicalfishandaquariums.com/african-cichlids/yellow-tail-acei/',
    caution: 'An identified aquarium-trade form, not a formally described species. Keep the sp. acei designation and do not assign an invented binomial.'
  }
].map((entry) => [entry.id, profile(entry)]));
