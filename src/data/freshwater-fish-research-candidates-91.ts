import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = 'South African national pre-add screen: the AA fish exclusion register, NEMBA 2020 List 7 and the TOPS list (Government Notice R.151 of 2007), also checked as the operative TOPS schedule (2007 freshwater list), including the 14 December 2007 amendment were checked by accepted name, recorded synonyms and genus; no match was identified for the 14 additional taxa. This is not legal clearance. CITES international-trade status was not certified in this batch. NEMBA Notice 2 timing/provenance conditions, provincial possession and movement rules, Gauteng import/sale permits, the Northern Cape live-fish permit rule, the unresolved Free State incorporated list, Limpopo section 57 species-list requirements, veterinary import permits, the current freshwater aquarium import whitelist and source-country documents remain separate checks. Home keeping for an individual specimen is NOT YET CHECKED until lawful provenance and province-specific rules are confirmed. Never release aquarium fish or aquarium water.';

export const FRESHWATER_FISH_RESEARCH_CANDIDATES_91: CatalogueResearchCandidate[] = [
{
    id: 'danio-choprae',
    commonName: 'Glowlight Danio',
    scientificName: 'Danio choprae',
    category: 'Fish',
    subcategory: 'Danios',
    waterTypes: ['Freshwater'],
    aliases: ['Celestichthys choprae', 'Brachydanio choprai', 'Danio choprai'],
    batch: 91,
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A small, active schooling danio from rocky streams in northern Myanmar.',
    caution: 'Research candidate only, not a stocking recommendation. Seriously Fish gives an adult standard length of about 30 mm, a minimum base footprint of 80 × 30 cm (about 72 L), 16–26°C, pH 6.0–8.0 and hardness 1–12 dGH. Keep a group of at least 8–10 and use a tightly fitting lid: danios are accomplished jumpers. Males may spar and establish a hierarchy; occasional fin-nipping can occur between group members, so avoid too-small groups and monitor individuals. A quality small-pellet or flake staple can be supplemented with suitably sized frozen or live foods. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/danio-choprae',
    references: [
      'https://www.seriouslyfish.com/species/danio-choprae',
      'https://www.gbif.org/taxon/343ZT',
      'https://www.fishbase.se/summary/24366',
      'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=52801'
    ],
    researchNotes: [
      'GBIF / Catalogue of Life and the California Academy of Sciences Catalog of Fishes recognise Danio choprae Hora, 1928 as the accepted name.',
      'Celestichthys choprae is a former generic placement. Brachydanio choprai and Danio choprai are older combinations or incorrect subsequent spellings; they are searchable aliases, not separate species.',
      'Do not confuse Glowlight Danio with Glowlight Tetra. Danio choprae is a small Asian cypriniform fish, not a South American characin.',
      'It closely resembles Danio flagrans; reliable identification should use the diagnostic features described in the taxonomic literature rather than colour alone.',
      'FishBase reports freshwater habitat, upper Irrawaddy drainage in Myanmar, and maximum length around 3.1 cm standard length. Its IUCN status is recorded as Least Concern in the available FishBase summary.'
    ]
  },
{
    id: 'trichopodus-trichopterus',
    commonName: 'Three-spot Gourami',
    scientificName: 'Trichopodus trichopterus',
    category: 'Fish',
    subcategory: 'Gouramis',
    waterTypes: ['Freshwater'],
    aliases: ['Trichogaster trichopterus', 'Blue Gourami', 'Three Spot Gourami', 'Opaline Gourami', 'Gold Gourami'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A robust Southeast Asian labyrinth fish with several colour forms; adults are substantially larger than dwarf gouramis.',
    caution: 'Research candidate only. Seriously Fish reports up to 150 mm SL, a 90 × 30 cm aquarium base, 24–30°C, pH 5.5–8.5 and 3–35 dGH. Do not treat Opaline, Blue or Gold forms as separate species. Assess adult size, territorial behaviour and tankmate size before considering a community setup. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/trichopodus-trichopterus/',
    references: ['https://www.seriouslyfish.com/species/trichopodus-trichopterus/'],
    researchNotes: [
      'Seriously Fish lists Trichopodus trichopterus as the current combination and Trichogaster trichopterus as the former combination. The species has multiple ornamental colour forms; these are not separate species.',
      'The specialist profile reports maximum size 150 mm SL, minimum base 90 × 30 cm, 24–30°C, pH 5.5–8.5 and 3–35 dGH. These are source-specific aquarium recommendations, not a universal water recipe.',
      'The profile includes distribution, maintenance, diet, behaviour and breeding sections; the full feeding frequency and community compatibility still require field-by-field AA review.'
    ]
  },
{
    id: 'mikrogeophagus-altispinosus',
    commonName: 'Bolivian Ram',
    scientificName: 'Mikrogeophagus altispinosus',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Crenicara altispinosa', 'Microgeophagus altispinosus', 'Papiliochromis altispinosus', 'Bolivian Butterfly Cichlid'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A South American dwarf cichlid from the upper Madeira basin in Bolivia and Brazil.',
    caution: 'Research candidate only. Seriously Fish reports up to 80 mm SL, a 90 × 45 cm base, 24–28°C, pH 6.0–7.5 and 1–10 dGH. The source warns that it needs pristine water and can be a poor competitor; its suggested group of 6–8 needs a spacious aquarium around 120 cm long or larger. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/mikrogeophagus-altispinosus/',
    references: ['https://www.seriouslyfish.com/species/mikrogeophagus-altispinosus/'],
    researchNotes: [
      'Seriously Fish records the former combinations Crenicara altispinosa, Microgeophagus altispinosus and Papiliochromis altispinosus. Keep these as aliases for one identity.',
      'The species is considered endemic to the upper Rio Madeira basin in Bolivia and Brazil. Available habitat detail is limited; sand or mud substrate in tributaries, marginal zones, oxbows and lakes is suggested by the specialist account.',
      'The profile reports 80 mm SL, a 90 × 45 cm base, 24–28°C, pH 6.0–7.5 and 1–10 dGH. It describes benthophagous feeding and recommends varied small live/frozen invertebrates plus suitable sinking foods.',
      'Seriously Fish cautions that this fish needs pristine water, competes poorly and is not a routine general-community choice. Group recommendations require a spacious aquarium.'
    ]
  },
{
    id: 'apistogramma-cacatuoides',
    commonName: 'Cockatoo Cichlid',
    scientificName: 'Apistogramma cacatuoides',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Cockatoo Dwarf Cichlid', 'Apisto cacatuoides'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A western Amazonian dwarf cichlid with elongated dorsal-fin rays in mature males and several captive colour strains.',
    caution: 'Research candidate only. Seriously Fish reports males to about 75 mm SL and females to 50 mm SL, a 60 × 30 cm base, 22–29°C, pH 5.0–6.0 and 0–15 dGH. The published water range is acidic; do not generalise it to every Apistogramma. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/apistogramma-cacatuoides/',
    references: ['https://www.seriouslyfish.com/species/apistogramma-cacatuoides/'],
    researchNotes: [
      'Seriously Fish accepts Apistogramma cacatuoides (Hoedeman, 1951) and provides a species-specific profile.',
      'The source reports males up to 75 mm SL, females up to 50 mm SL, a 60 × 30 cm aquarium base, 22–29°C, pH 5.0–6.0 and 0–15 dGH.',
      'The source flags stable acidic water as a care requirement. Social structure, territory and compatibility must be checked against the intended tank layout rather than assumed from the dwarf-cichlid label.'
    ]
  },
{
    id: 'symphysodon-aequifasciatus',
    commonName: 'Discus',
    scientificName: 'Symphysodon aequifasciatus',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Symphysodon aequifasciata axelrodi', 'Symphysodon aequifasciata haraldi', 'Blue Discus', 'Green Discus', 'Brown Discus'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A tall-bodied Amazonian schooling cichlid associated with sheltered, slow-moving tributaries and forest pools.',
    caution: 'Research candidate only. Seriously Fish reports up to 140 mm SL, 26–30°C, pH 5.0–7.0 and 0–5 dGH; it requires soft water, stable temperature, a mature aquarium and a group. The source suggests about 120 × 45 × 45 cm for a few juveniles or a breeding pair. Do not apply this species identity to every captive discus hybrid or colour strain. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/',
    references: [
      'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/',
      'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-discus/',
      'https://ask.ifas.ufl.edu/publication/FA166',
      'https://www.fishbase.se/summary/Symphysodon-aequifasciatus',
      'https://silverst.co.za/',
      'https://stradisaquatics.com/'
    ],
    researchNotes: [
      'Seriously Fish accepts Symphysodon aequifasciatus (Pellegrin, 1904). Historical names include Symphysodon aequifasciata axelrodi and S. aequifasciata haraldi; do not create separate records from those forms.',
      'The species is reported from the Amazon basin in Colombia, Peru and Brazil, favouring slow tributaries and forest pools with sheltered water around roots and rocks.',
      'The specialist source reports up to 140 mm SL, 26–30°C, pH 5.0–7.0 and 0–5 dGH. It recommends a well-established aquarium, stable temperature, soft water and a group.',
      'Captive discus trade includes hybrids and selected colour strains. Do not label every trade discus as this wild species without identity evidence.',
      'OATA recommends groups of at least five, warm stable water and small meals two to three times daily. Its tank-bred parameter guidance is broader than the very soft-water range in the Seriously Fish wild-species profile; retain that distinction.',
      'Breeding pairs lay adhesive eggs on a vertical surface. Both parents guard and fan the eggs; eggs hatch in about 3–4 days. Free-swimming fry feed on parental skin mucus, then can be offered suitable supplementary fry food as they develop.',
      'University of Florida IFAS describes bare-bottom grow-out tanks as common in discus aquaculture and explains that reverse osmosis is often used for soft, low-alkalinity broodstock water, while also noting discus can be grown in neutral, buffered water.',
      'Current South African supplier/breeder pages document locally bred and imported discus, including operations in Pretoria and Durban. Availability and strain provenance vary; these commercial statements are not legal clearance.'
    ]
  },
{
    id: 'labidochromis-caeruleus',
    commonName: 'Yellow Lab Cichlid',
    scientificName: 'Labidochromis caeruleus',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Electric Yellow Cichlid', 'Yellow Lab', 'Caeruleus'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A relatively peaceful Lake Malawi mbuna best known in aquaria for its electric-yellow colour form.',
    caution: 'Research candidate only. Seriously Fish reports up to 100 mm SL, a 90 × 45 cm base, 24–28°C, pH 7.7–8.6 and 10–25 dGH. It is a rock-associated mbuna, not a generic soft-water community fish. Avoid mixing colour/locality forms or other Labidochromis species where hybridisation may occur. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/labidochromis-caeruleus/',
    references: ['https://www.seriouslyfish.com/species/labidochromis-caeruleus/'],
    researchNotes: [
      'Seriously Fish describes Labidochromis caeruleus as endemic to northern Lake Malawi. The electric-yellow form is less common in nature than the blue-and-white form.',
      'The source reports up to 100 mm SL, a 90 × 45 cm base, 24–28°C, pH 7.7–8.6 and 10–25 dGH.',
      'The species inhabits rocky areas and Vallisneria beds. It is relatively peaceful for a mbuna, but the source warns against mixing it with other Labidochromis forms because hybridisation may occur.',
      'The source records the historical import label Labidochromis tanganyicae as a misidentification, not a separate accepted species.'
    ]
  },
{
    id: 'sciaenochromis-fryeri',
    commonName: 'Electric Blue Hap',
    scientificName: 'Sciaenochromis fryeri',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Electric Blue Haplochromis', 'Electric Blue Malawi Hap'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A large predatory, non-mbuna cichlid endemic to Lake Malawi.',
    caution: 'Research candidate only. Seriously Fish reports up to 200 mm SL, a 150 × 45 cm base, 24–28°C, pH 7.6–8.8 and 10–25 dGH. It is highly piscivorous and should not be housed with mbuna or similarly coloured fish; a single male with several females is the source recommendation. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/sciaenochromis-fryeri/',
    references: ['https://www.seriouslyfish.com/species/sciaenochromis-fryeri/'],
    researchNotes: [
      'Seriously Fish identifies Sciaenochromis fryeri as a non-mbuna cichlid endemic to Lake Malawi, occurring along rocky shorelines and adjoining sandy zones.',
      'The source reports up to 200 mm SL, a 150 × 45 cm aquarium base, 24–28°C, pH 7.6–8.8 and 10–25 dGH.',
      'It is highly piscivorous in nature. The source advises against keeping it with mbuna, recommends avoiding similarly coloured fish and describes a harem arrangement with one male and several females.',
      'Older literature and trade labels sometimes misapply the name Sciaenochromis ahli to this fish. Do not merge it with true S. ahli without taxonomic evidence.'
    ]
  },
{
    id: 'chindongo-demasoni',
    commonName: 'Demasoni Cichlid',
    scientificName: 'Chindongo demasoni',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Pseudotropheus demasoni', 'Demasoni Mbuna', 'Pombo Rocks Demasoni'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A very territorial dwarf mbuna restricted to the Pombo Rocks area of Lake Malawi.',
    caution: 'Research candidate only and not a beginner recommendation. Seriously Fish reports up to 75 mm SL, a 120 × 45 cm base, 24–28°C, pH 7.6–8.8 and 10–25 dGH. It is among the most aggressive mbuna and the source warns against meaty foods. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/chindongo-demasoni/',
    references: ['https://www.seriouslyfish.com/species/chindongo-demasoni/'],
    researchNotes: [
      'The current combination is Chindongo demasoni (Konings, 1994); Pseudotropheus demasoni is the former combination and remains a useful search alias.',
      'The species is endemic to Pombo Rocks off the Tanzanian coast of Lake Malawi and spends much of its time close to rock surfaces, caves and crevices.',
      'Seriously Fish reports up to 75 mm SL, a 120 × 45 cm base, 24–28°C, pH 7.6–8.8 and 10–25 dGH.',
      'The source describes it as exceptionally territorial and aggressive, capable of attacking much larger fish. It is not a beginner fish and its dietary guidance excludes meaty foods.'
    ]
  },
{
    id: 'maylandia-estherae',
    commonName: 'Red Zebra Cichlid',
    scientificName: 'Maylandia estherae',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Pseudotropheus estherae', 'Metriaclima estherae', 'Red Zebra Mbuna', 'OB Red Zebra'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A Lake Malawi mbuna with locality-dependent blue, orange and blotched colour forms.',
    caution: 'Research candidate only. Seriously Fish reports up to 135 mm SL, a 120 × 38 cm base, 24–28°C, pH 7.6–8.8 and 10–25 dGH. It may hybridise with other colour forms; do not mix forms or treat colour morphs as separate species. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/maylandia-estherae/',
    references: ['https://www.seriouslyfish.com/species/maylandia-estherae/'],
    researchNotes: [
      'The accepted name used by Seriously Fish is Maylandia estherae (Konings, 1995); Pseudotropheus estherae is a former combination. It was previously treated as a colour form of Maylandia zebra.',
      'The species is endemic to Lake Malawi and occurs along rocky coastlines and reefs in Mozambique and Malawi.',
      'The source reports up to 135 mm SL, a 120 × 38 cm base, 24–28°C, pH 7.6–8.8 and 10–25 dGH.',
      'Colour varies by locality and sex; the source warns that forms can hybridise and recommends a male with several females. It advises against meaty foods.'
    ]
  },
{
    id: 'julidochromis-transcriptus',
    commonName: 'Masked Julie',
    scientificName: 'Julidochromis transcriptus',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Julidochromis transcriptus Gombi', 'Masked Julie Cichlid'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A small rock-dwelling Lake Tanganyika cichlid with dark mask-like markings.',
    caution: 'Research candidate only. Seriously Fish reports up to 65 mm SL and describes it as best kept in a pair, but its current profile does not provide validated aquarium size, temperature, pH or hardness figures. Those values are intentionally left unknown; do not copy them from another Julidochromis species. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/julidochromis-transcriptus/',
    references: ['https://www.seriouslyfish.com/species/julidochromis-transcriptus/'],
    researchNotes: [
      'Seriously Fish accepts Julidochromis transcriptus Matthes, 1959 and illustrates the Gombi aquarium strain.',
      'The specialist page reports a maximum size of about 65 mm SL and a pair-oriented social recommendation, but leaves aquarium size, temperature, pH, hardness, diet and compatibility unknown.',
      'This candidate remains intentionally incomplete until a second reliable species-specific husbandry source is found. Do not transfer values from J. marlieri, J. ornatus or J. regani.'
    ]
  },
{
    id: 'neolamprologus-multifasciatus',
    commonName: 'Multis Shell Dweller Cichlid',
    scientificName: 'Neolamprologus multifasciatus',
    category: 'Fish',
    subcategory: 'Cichlids',
    waterTypes: ['Freshwater'],
    aliases: ['Lamprologus multifasciatus', 'Multis', 'Shell Dweller Cichlid'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A tiny Lake Tanganyika shell-brooding cichlid that forms colonies around empty snail shells.',
    caution: 'Research candidate only. Seriously Fish reports up to 45 mm SL, 24–27°C, pH 7.5–9.0 and 8–25 dGH. The source suggests about 45 × 30 × 30 cm for a pair; a colony needs more space, deep sand and more empty shells than fish. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/neolamprologus-multifasciatus/',
    references: ['https://www.seriouslyfish.com/species/neolamprologus-multifasciatus/'],
    researchNotes: [
      'Neolamprologus multifasciatus is a shell-brooding cichlid endemic to Lake Tanganyika. The former combination Lamprologus multifasciatus is retained as a search alias.',
      'The species lives over soft shoreline substrates where empty snail shells collect. Each fish defends a small territory; groups can form colonies when supplied with more shells than fish.',
      'Seriously Fish reports up to 45 mm SL, 24–27°C, pH 7.5–9.0 and 8–25 dGH. A pair can be maintained in about 45 × 30 × 30 cm, while a colony requires a larger footprint.',
      'The source recommends open sandy areas, a substrate depth of at least 5 cm and more shells than fish. Do not use a generic community compatibility assumption.'
    ]
  },
{
    id: 'aplocheilus-lineatus',
    commonName: 'Golden Wonder Killifish',
    scientificName: 'Aplocheilus lineatus',
    category: 'Fish',
    subcategory: 'Killifish',
    waterTypes: ['Freshwater'],
    aliases: ['Striped Panchax', 'Golden Wonder Panchax', 'Aplocheilus lineatus Golden Wonder'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A surface-oriented predatory killifish from permanent freshwater habitats in peninsular India and northern Sri Lanka.',
    caution: 'Research candidate only. Seriously Fish reports up to 100 mm TL, a 75 × 30 cm base, 24–27°C, pH 6.0–7.5 and 5–20 dGH. It eats smaller fish and is an excellent jumper, so a secure lid and careful tankmate selection are essential. The Golden Wonder is a selectively bred gold form, not a separate species. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/aplocheilus-lineatus/',
    references: ['https://www.seriouslyfish.com/species/aplocheilus-lineatus/'],
    researchNotes: [
      'Seriously Fish uses Striped Panchax as the species common name. The Golden Wonder sold in the aquarium trade is a selectively bred golden form and does not occur in the wild.',
      'The species occurs in permanent freshwater habitats including mountain streams, lakes, swamps and rice paddies in peninsular India and northern Sri Lanka; it is not an annual killifish.',
      'The source reports up to 100 mm TL, a 75 × 30 cm base, 24–27°C, pH 6.0–7.5 and 5–20 dGH.',
      'It is predatory, may eat smaller fish and requires a tightly fitting cover because it jumps readily.'
    ]
  },
{
    id: 'pethia-padamya',
    commonName: 'Odessa Barb',
    scientificName: 'Pethia padamya',
    category: 'Fish',
    subcategory: 'Barbs',
    waterTypes: ['Freshwater'],
    aliases: ['Puntius padamya', 'Ruby Barb'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A small schooling barb described from central Myanmar and recognised as a distinct species in 2008.',
    caution: 'Research candidate only. Seriously Fish reports up to 46 mm SL, an 80 × 30 cm base, 16–25°C, pH 6.5–8.5 and 5–20 dGH. It needs a group; the profile describes it as peaceful. Do not copy wild-site pH observations as captive targets. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/pethia-padamya/',
    references: ['https://www.seriouslyfish.com/species/pethia-padamya/'],
    researchNotes: [
      'Pethia padamya (Kullander & Britz, 2008) is the accepted combination used by Seriously Fish; Puntius padamya is the former combination.',
      'The species is known from central Myanmar, including the lower Chindwin/Ayeyarwady system. Its original type specimens were collected from a pond fed by a small stream.',
      'The source reports up to 46 mm SL, an 80 × 30 cm base, 16–25°C, pH 6.5–8.5 and 5–20 dGH. It requires a group and is described as peaceful.',
      'A field habitat report records unusually alkaline water at the type locality; do not convert that isolated observation into a captive target or override the specialist aquarium range.'
    ]
  },
{
    id: 'oliotius-oligolepis',
    commonName: 'Checkered Barb',
    scientificName: 'Oliotius oligolepis',
    category: 'Fish',
    subcategory: 'Barbs',
    waterTypes: ['Freshwater'],
    aliases: ['Capoeta oligolepis', 'Puntius oligolepis', 'Checker Barb', 'Checkerboard Barb', 'Island Barb'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A small, peaceful schooling cyprinid apparently endemic to western central Sumatra.',
    caution: 'Research candidate only. Seriously Fish reports up to 45 mm SL, a 75 × 30 cm base, 18–25°C, pH 5.5–7.5 and 2–12 dGH. It needs a group. Retain Oliotius as the current genus; older Puntius and Capoeta combinations are aliases, not separate records. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/oliotius-oligolepis/',
    references: ['https://www.seriouslyfish.com/species/oliotius-oligolepis/'],
    researchNotes: [
      'Seriously Fish accepts Oliotius oligolepis (Bleeker, 1853). Capoeta oligolepis and Puntius oligolepis are former combinations.',
      'The species is apparently endemic to western central Sumatra. The profile notes that most aquarium-trade fish are commercially farmed and wild specimens are rarely available.',
      'The source reports up to 45 mm SL, a 75 × 30 cm base, 18–25°C, pH 5.5–7.5 and 2–12 dGH.',
      'It is described as peaceful and group-dependent. Natural diet is probably omnivorous, with aquatic invertebrates, plant material and detritus; captive foods include small live/frozen foods and quality dried foods.'
    ]
  },
{
    id: 'erythrinus-erythrinus',
    commonName: 'Red Wolf Fish',
    scientificName: 'Erythrinus erythrinus',
    category: 'Fish',
    subcategory: 'Other freshwater fish',
    waterTypes: ['Freshwater'],
    batch: 91,
    reviewedOn: '2026-12-31',
    status: 'Research candidate — not verified for stocking advice',
    summary: 'A predatory South American freshwater fish with locality-dependent colour and pattern variation.',
    caution: 'Research candidate only; not suitable for ordinary community stocking. Seriously Fish reports up to 200 mm SL, a 120 × 30 cm base, 22–26°C, pH 5.5–7.5 and 2–25 dGH. It eats smaller fish, commonly refuses dried foods, jumps readily and is highly intolerant of conspecifics. The source warns that it may represent a species complex. ' + legal,
    sourceUrl: 'https://www.seriouslyfish.com/species/erythrinus-erythrinus/',
    references: ['https://www.seriouslyfish.com/species/erythrinus-erythrinus/'],
    researchNotes: [
      'Seriously Fish describes Erythrinus erythrinus as a predatory erythrinid from Peru, French Guiana, Venezuela, Trinidad and Tobago and Brazil.',
      'Colour and pattern vary with collection locality, and genetic differences between populations suggest that the taxon may represent a species complex. Do not merge locality forms or assign a more precise identity without diagnostic evidence.',
      'The source reports up to 200 mm SL, a 120 × 30 cm base, 22–26°C, pH 5.5–7.5 and 2–25 dGH.',
      'It eats fish and insects in nature, often refuses dried foods, requires a very secure lid and is extremely intolerant of conspecifics. This is a specialist predatory fish, not a community recommendation.'
    ]
  }
];
