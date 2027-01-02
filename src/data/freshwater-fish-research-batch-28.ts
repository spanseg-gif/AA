import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Freshwater research batch 28 — TF&A African cichlid comparison.
 * Species with Vulnerable, Endangered or Critically Endangered status are held out.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_28: Record<string, FishResearchProfile> = {
  "maylandia-lombardoi": {
    id: "maylandia-lombardoi",
    status: "research-incomplete",
    reviewedOn: "2027-01-02",
    identification: "Kenyi Cichlid — Maylandia lombardoi (Burgess, 1977). Older trade literature uses Metriaclima lombardoi or Pseudotropheus lombardoi; retain these as searchable synonyms. The species has reversed sexual colouration: dominant mature males are usually yellow and females blue. Subdominant males may remain blue, and brooding females can temporarily become yellow, so colour alone is not a reliable sex test in every fish.",
    adultSizeAndFootprint: "Adult-size sources conflict and their measurement bases must remain separate: FishBase records a maximum of 8.7 cm standard length (SL) for male/unsexed fish; the US Fish and Wildlife Service screening summary repeats that FishBase figure. Seriously Fish lists a maximum of 150 mm SL. TF&A gives 10–13 cm without specifying SL or total length (TL), while some retailers report 13 cm without a measurement basis. Do not average these values or relabel them as TL. For aquarium planning, use the larger specialist maximum until the discrepancy is resolved. Seriously Fish specifies 120 × 45 × 38 cm (about 205 L) as an absolute minimum for this aggressive species; TF&A recommends 55 US gal (208 L) minimum and 75 US gal (284 L) preferred. These volumes are similar, but the footprint and rock territories matter more than height alone. A breeding setup should retain the long 120 cm base, with separate territories, open sand and escape routes; a larger aquarium is preferable for a harem or mixed mbuna group.",
    originAndHabitat: "Endemic to Lake Malawi, with a restricted native range around Mbenji Island and Nkhomo Reef; introduced populations are also reported around Namalenje Island. It occupies sediment-rich intermediate habitat where rocky shoreline grades into sand, and occurs over sandy or muddy patches between rocks. It scrapes loose algae from rocks and also takes plankton in open water.",
    waterAndStability: "Freshwater Lake Malawi cichlid. Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. TF&A gives 24–28°C, pH 7.8–8.6, GH 10–18 dGH and KH 8–12 dKH. FishBase reports 24–26°C, pH from 8.0 and hardness 10–20 dH. Preserve these source-specific ranges; their practical overlap is around 24–26°C, pH 8.0–8.6 and GH 10–18 dGH, but do not treat that overlap as a proven universal optimum. No dependable species-specific TDS target was found in the primary species sources.",
    flowOxygenSubstrate: "Use a long Malawi mbuna aquarium with stable rock piles, caves and broken sightlines, plus open sandy or fine-gravel areas and flat rock/substrate spawning sites. Leave some algae growth for natural grazing. Maintain strong biological filtration, high oxygenation and regular partial water changes. Secure heavy rockwork directly so digging cannot undermine it.",
    socialBehaviour: "One of the most aggressive and territorial mbuna, especially toward conspecifics. A single male with several females is the safer starting social arrangement; TF&A suggests groups of at least four, preferably five or more, while Seriously Fish describes a harem and recommends only one male unless the aquarium is very large. These are not guarantees of compatibility. Males defend sand-dug nests or flat-rock sites; females, juveniles and non-territorial males may occur singly or in small groups in the wild. Avoid peaceful peacocks/utaka and similarly patterned mbuna. Do not rely on overcrowding as a universal aggression fix; adequate footprint, sight breaks and active monitoring are essential.",
    dietAndHealth: "A rock-scraping grazer that also takes plankton in open water. Make spirulina/algae-based flakes or pellets and suitable vegetable matter the dietary foundation. Seriously Fish permits supplementary live or frozen foods, but advises against beef heart and other red meat. Keep rich animal-protein foods occasional rather than the staple. Feed portions that all fish can reach without allowing dominant individuals to monopolise food; remove leftovers.",
    lifespanGrowthSourcing: "FishBase reports the species as endemic to Lake Malawi and records its restricted distribution. Adult males establish territories; sex and colour expression change with maturity and social status. Do not create separate male and female catalogue records. A reliable species-specific age-at-maturity or growth curve was not established in the sources reviewed.",
    breeding: "Maternal mouthbrooder. For a dedicated breeding group, use one mature male with several females in a long species aquarium; Seriously Fish suggests starting with 6–8 juveniles where adult sexing is difficult, then managing the group as sex and aggression become clear. Provide open sand and flat rock surfaces. Reported spawning conditions are pH about 8.0–8.5 and 25–26.5°C; these are breeding-source observations, not a reason to make abrupt changes to stable maintenance water. The male selects a flat rock or excavates a shallow sand pit, establishes and defends the territory, displays intensely and courts females. The female approaches and lays eggs at the site, then collects them into her mouth after fertilisation. FishBase describes a distinctive single anal-fin egg spot in males; the spot mimics an egg and attracts the female to pick at it, allowing sperm release and fertilisation of the eggs held in her mouth. The female carries the brood for about three weeks, generally does not feed while holding, and releases free-swimming fry. Stress or disturbance can cause premature release or brood consumption; moving a brooding female risks brood loss and should not be routine. Some breeders strip fry at around two weeks, but this is an expert intervention, not general-care advice. Newly hatched brine shrimp nauplii and microworm are accepted when fry become free swimming. No reliable species-specific clutch-size range was established.",
    communitySuitability: { verdict: "Conditional", reason: "Only in a large, carefully structured Malawi mbuna aquarium with robust, similarly sized fish and a deliberate stocking plan. Avoid peacocks, gentle haps, small fish and shrimp. Even a one-male/multiple-female arrangement can fail if the females cannot escape persistent courtship or territorial attacks." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve the substantial adult-size conflict: FishBase/USFWS 8.7 cm SL versus Seriously Fish 15 cm SL; obtain the original measurement records or a further taxonomic/morphometric source.",
      "Confirm whether the local trade form is correctly identified as M. lombardoi; reversed colouration is useful but not sufficient alone.",
      "No species-specific KH/TDS consensus, clutch-size range, exact maturity age or growth curve verified."
    ],
    sources: [
      { label: "Seriously Fish — Maylandia lombardoi", url: "https://www.seriouslyfish.com/species/maylandia-lombardoi/" },
      { label: "FishBase — Maylandia lombardoi", url: "https://www.fishbase.se/Summary/SpeciesSummary.php?AT=Kenyi+cichlid&ID=2374" },
      { label: "US Fish & Wildlife Service — Kenyi Cichlid Ecological Risk Screening Summary", url: "https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Kenyi-Cichlid.pdf" },
      { label: "Tropical Fish & Aquariums — Kenyi Cichlid", url: "https://tropicalfishandaquariums.com/african-cichlids/kenyi-cichlid/" }
    ]
  },
  "nimbochromis-livingstonii": {
    id: "nimbochromis-livingstonii",
    status: "research-incomplete",
    reviewedOn: "2027-01-02",
    identification: "Livingstoni Cichlid — Nimbochromis livingstonii (Günther, 1894). Also called Livingstone's Cichlid or Kalingono/Kaligono; older combinations include Cyrtocara livingstonii, Haplochromis livingstonii and Hemichromis livingstonii. It is a Lake Malawi predatory hap, not an mbuna.",
    adultSizeAndFootprint: "FishBase records up to 25 cm total length (TL) for male/unsexed fish and 20 cm TL for females. Seriously Fish reports up to 250 mm standard length (SL), a different measurement and potentially a larger overall fish; do not convert SL to TL without a measured conversion. Some aquarium sources report 25–30 cm in captivity. Males tend to be larger and develop stronger blue breeding colouration. Tank advice conflicts: Seriously Fish lists 120 × 45 × 38 cm (~205 L) as its stated aquarium base, but other specialist aquarium references advise 150 cm/90–110 US gal or a 200 cm tank for adult fish, while TF&A's existing guidance is 125 US gal. Treat the smaller 120 cm figure as a published minimum reference only, not a comfortable adult recommendation for a 25–30 cm ambush predator. Plan a long adult aquarium around 150–200 cm with substantial open swimming space; use the larger end for a breeding harem or mixed group. Exact minimum footprint for a male with 3–6 females remains source-dependent.",
    originAndHabitat: "Endemic to Lake Malawi and widespread within the lake, with records from the upper Shire River and Lake Malombe. It occurs in sheltered bays, vegetated margins and soft mud or sand habitats, but is also found in rocky areas. Vallisneria beds and soft substrate are characteristic in many locations. It is an ambush predator that can lie motionless on its side, mimicking a dead fish to attract smaller prey.",
    waterAndStability: "Freshwater Lake Malawi species. Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. FishBase reports tropical water around 25–28°C, pH about 8.0 and hardness 9–19 dH. Other aquarium references give approximately 22–26°C, pH 7.5–8.5 and GH 12–16 dGH. Preserve these differences; a reasonable maintenance overlap is 24–26°C, pH 7.8–8.5 and GH 12–19 dGH, but no single optimum is established. KH and TDS are not consistently documented in the species-specific primary sources.",
    flowOxygenSubstrate: "Use a large, mature aquarium with extensive open swimming room, soft sand or fine substrate, sturdy rock structures and caves toward the sides/back, plus dense Vallisneria patches if desired. Avoid a strong current; maintain good oxygenation and strong biological filtration without turning the tank into a high-flow mbuna environment. Secure rocks so digging cannot destabilise them.",
    socialBehaviour: "Usually solitary and territorial in nature; not a general-purpose community Malawi fish. It is a piscivore and will eat fish small enough to swallow, including small mbuna and young fish. A single specimen can be kept alone. For breeding, use one male with approximately 3–6 females in a dedicated, very large aquarium; a group of 6–8 juveniles may be grown on where sexing is not yet possible, but this is not a permanent stocking prescription. Males are usually larger and more colourful, with blue pigmentation intensifying in breeding condition. Do not keep with small fish or assume that peaceful behaviour toward large tankmates means it is safe with smaller species.",
    dietAndHealth: "A piscivore in nature. Feed a varied carnivorous diet using quality predator pellets and appropriate fish-based frozen or prepared foods, prawns and other suitable aquatic animal foods. Seriously Fish notes that live feeder fish are unnecessary because aquarium specimens accept dead foods. Avoid mammalian or other terrestrial red meat. Feed measured portions appropriate to its slower ambush-predator behaviour and remove uneaten food promptly.",
    lifespanGrowthSourcing: "FishBase records a widespread Lake Malawi distribution and Least Concern assessment. It is a relatively sedentary ambush hunter and may remain motionless for extended periods; this is normal hunting behaviour, not automatically illness. Reliable species-specific lifespan and age-at-maturity figures were not established in the sources reviewed.",
    breeding: "Polygamous maternal mouthbrooder; breeding is described as difficult. Use a dedicated long aquarium with one male and 3–6 females, large flat rocks, open sand and Vallisneria cover. Reported spawning conditions include pH 8.0–8.5 and 25–27°C (some aquarium observations give 27–28°C and hardness 12–18 dH); retain these as breeding reports, not a requirement for abrupt changes. The male intensifies to blue breeding colour, selects a flat rock or digs a shallow depression in the substrate, then defends and displays at the site. The female lays a line/batch of eggs and moves aside; the male fertilises them, after which she returns and collects the fertilised eggs into her mouth. She repeats this sequence until spawning is complete. The female carries up to about 100 eggs for roughly three weeks (reported range 21–24 days) and generally does not feed while holding. Brooding females show a distended mouth and darker patterning. Stress or harassment can cause premature brood release; moving a female can also disrupt her place in the group hierarchy, so avoid relocation unless she is being harmed. Some breeders strip fry at around two weeks, but this is an expert intervention and not routine husbandry. Free-swimming fry accept newly hatched Artemia nauplii; crushed prepared foods can be introduced as they grow.",
    communitySuitability: { verdict: "Conditional", reason: "Best kept alone or in a purpose-designed large Lake Malawi predator/hap aquarium with fish too large to be swallowed. Do not keep with small mbuna, juveniles, nano fish or shrimp. A breeding harem requires substantially more space than a single adult." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm the most appropriate adult aquarium footprint: published recommendations range from 120 × 45 cm to 150 cm/90–110 US gal and 200 cm; the smaller figure is not treated as a comfortable adult recommendation.",
      "No reliable species-specific KH or TDS target, lifespan, age at maturity or growth curve established.",
      "Confirm the upper captive adult size against verified SL/TL measurements; FishBase's 25 cm TL male/unsexed and 20 cm TL female differ in basis from Seriously Fish's 250 mm SL maximum."
    ],
    sources: [
      { label: "Seriously Fish — Nimbochromis livingstonii", url: "https://www.seriouslyfish.com/species/nimbochromis-livingstonii" },
      { label: "FishBase — Nimbochromis livingstonii", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=454&genusname=Nimbochromis&speciesname=livingstonii" },
      { label: "Tropical Freshwater Fish — Livingstoni", url: "https://tropicalfreshwaterfish.com/species/Nimbochromis_livingstonii.html" },
      { label: "AquaInfo — Nimbochromis livingstonii", url: "https://aquainfo.nl/en/article/nimbochromis-livingstonii/" },
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" }
    ]
  },
  "rubricatochromis-bimaculatus": {
    id: "rubricatochromis-bimaculatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Three-spot Jewel Cichlid — Rubricatochromis bimaculatus (Gill, 1862), formerly Hemichromis bimaculatus. The 2022 molecular revision transferred this species to Rubricatochromis. Identify it by three dark lateral blotches, including the third on the caudal-fin base; Rubricatochromis lifalili has only two. “Jewel Cichlid” alone is ambiguous and trade names/photos must be checked against the third spot. FishBase notes historic uncertainty around boundaries and distribution in the former Hemichromis group; the best-supported core range is Guinea, Sierra Leone and Liberia.",
    adultSizeAndFootprint: "Adult-size sources differ: FishBase records 13.6 cm standard length (SL) for male/unsexed fish; Seriously Fish lists 150 mm SL; FishBase also gives a common length of 7.5 cm total length (TL), which is not a maximum. Aquarium references report about 12 cm in captivity and up to 15 cm, but measurement basis is not always stated. Do not average or convert these figures. Seriously Fish specifies a 120 × 30 cm base (about 108 L at 30 cm height) and FishBase cites a minimum length of 100 cm; AquaInfo recommends 120 cm. Treat 120 cm length as the more defensible starting footprint for an adult pair, not a guarantee of compatibility or a universal comfortable volume. Add width/volume and visual barriers for a large, strongly territorial breeding pair; the smaller 100 cm figure is a published minimum reference only.",
    originAndHabitat: "A West African species with a best-supported core distribution in Guinea, Sierra Leone and Liberia. Occurs in forest-associated streams, small streams and canals, including mud- and sand-bottomed channels some distance inland from the coast, often beneath overhanging or surface vegetation. FishBase records freshwater and brackish occurrence; aquarium care should not infer a brackish requirement from those field records.",
    waterAndStability: "Freshwater aquarium placement. Seriously Fish gives 22–28°C, pH 6.0–7.8 and GH 4–18 dGH; TF&A gives 22–28°C, pH 6.0–7.5 and GH 4–15 dGH. FishBase field data gives pH 6.5–7.5 and hardness 4–16 dH, while AquaInfo recommends 21–25°C, pH 7.0–7.5 and GH 8–12. Preserve these differences: a practical overlap is about 22–25°C, pH 6.5–7.5 and GH 8–15 dGH, but this is an overlap for stable maintenance, not a proven species optimum. Seriously Fish reports 24–28°C and pH 6.5–7.0 for spawning. Wild records include freshwater and brackish environments; that does not make routine salt addition necessary. No dependable species-specific KH or TDS target found.",
    flowOxygenSubstrate: "Use sand or fine gravel that allows digging, with sturdy rooted or potted plants, driftwood, rockwork and caves/flowerpots for refuge. Provide a clear spawning surface such as a flat or slightly angled stone, pot side or aquarium glass, plus open substrate where the pair can dig several shallow brood pits. Strongly secure decor and protect plants from digging. Maintain effective filtration and oxygenation without creating an unnecessarily harsh current.",
    socialBehaviour: "Territorial and best maintained as a compatible pair in a spacious species-focused aquarium. Adult pairing can be difficult: Seriously Fish advises raising a group of five or six juveniles and allowing a pair to form naturally, then removing the remaining fish because they may be attacked. A purchased adult pair is not automatically compatible. During courtship the male can pursue the female intensely; monitor closely because an unreceptive female may be injured or killed. During spawning and brood care, the pair may attack tankmates and even hands near the nest. Outside breeding, tolerance may improve, but do not assume it is a peaceful community fish.",
    dietAndHealth: "Omnivorous opportunistic feeder. Offer a varied base of quality cichlid pellets/flakes with suitable vegetable or spirulina matter, plus measured live or frozen insect larvae, worms and crustaceans. Live foods may enhance colour but should not displace a balanced staple. Feed portions the fish finish promptly, ensure both pair members can reach food, and remove leftovers; reduce portions if food remains or body condition deteriorates.",
    lifespanGrowthSourcing: "The common trade name Jewel Cichlid is applied to several related species. Confirm the caudal-peduncle third spot before assigning this identity or a photograph; two-spotted R. lifalili is a different species. FishBase lists the species as Least Concern in its cited assessment, but that is not a husbandry parameter. Sexing is difficult: Seriously Fish reports more pointed dorsal fins and more reticulated blue patterning in the male caudal fin; these are tendencies, not definitive juvenile sex markers. No reliable sex-specific size ranges found.",
    breeding: "Substrate spawner with biparental brood care. A compatible pair selects and cleans a flat/slightly angled stone, pot surface or even aquarium glass. The female lays eggs in lines and moves aside for the male to fertilise them; Seriously Fish reports up to about 600 eggs, while AquaInfo gives roughly 300–500, so clutch size varies and should not be stated as a fixed yield. During incubation the male usually defends the site while the female tends/fans the eggs, although the parents may swap roles. Seriously Fish reports hatching at about 48 hours; AquaInfo reports 3–4 days. The pair digs several shallow pits nearby, and the female transfers newly hatched larvae into them. The brood may be moved repeatedly between pits until free swimming, roughly a further day after the transfer/hatching stage in the Seriously Fish account. At free swimming, offer microworms and newly hatched Artemia nauplii; AquaInfo also reports powdered fry food. Both parents guard and shepherd the fry, with intense aggression, often for around a month. Remove or separate fry when parental care ends or the adults prepare to spawn again; monitor the female during courtship because male pursuit can become dangerous if she is not ready.",
    communitySuitability: { verdict: "Conditional", reason: "Best as a species-focused pair or with robust fish in a large aquarium. It is not a peaceful community cichlid during breeding and may kill smaller tankmates." },
    southAfricaLegal: "",
    unresolved: [
      "Trade identity remains provisional until the caudal-peduncle third spot is visible or an expert-verified image/source confirms the fish.",
      "Published incubation timing conflicts: approximately 48 hours versus 3–4 days; retain both reports rather than selecting one as definitive.",
      "No dependable species-specific KH/TDS target, maturity age, or sex-specific adult size range found."
    ],
    sources: [
      { label: "Seriously Fish — Rubricatochromis bimaculatus", url: "https://www.seriouslyfish.com/species/rubricatochromis-bimaculatus/" },
      { label: "AquaInfo — Rubricatochromis bimaculatus", url: "https://aquainfo.nl/en/article/hemichromis-bimaculatus-juwelfish/" },
      { label: "FishBase — Rubricatochromis bimaculatus", url: "https://www.fishbase.se/summary/Hemichromis_bimaculatus.html" },
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "Lamboj & Koblmüller (2022) — molecular revision of Hemichromis", url: "https://doi.org/10.1007/s10750-022-04869-1" }
    ]
  },
  "melanochromis-auratus": {
    id: "melanochromis-auratus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Auratus Cichlid — Melanochromis auratus (Boulenger, 1897). Also called Golden Mbuna. Adult male and female colours differ strongly; they are one species.",
    adultSizeAndFootprint: "Seriously Fish records a maximum of 110 mm standard length (SL); do not relabel this as total length. Older aquarium references give larger inch-based estimates but do not consistently state the measurement basis. Seriously Fish specifies a 120 × 45 × 38 cm aquarium base/volume of about 205 L as an absolute minimum for this highly aggressive species. A breeding harem needs substantial extra space, rockwork and escape routes; 120 × 45 cm is a baseline, not a guarantee that a group will coexist.",
    originAndHabitat: "Endemic to Lake Malawi, where it inhabits rocky shorelines and grazes algae and biofilm from the rocks.",
    waterAndStability: "Freshwater Lake Malawi cichlid. Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. TF&A gives 24–28°C, pH 7.5–8.5 and GH 10–20 dGH; FishBase reports pH 7.0–8.5 and GH 10–15 dGH. Preserve these source ranges rather than presenting a false consensus; a practical overlap is 24–28°C, pH 7.6–8.5 and GH 10–15 dGH. KH and TDS targets are not established by the reviewed species sources. Maintain stable, highly oxygenated water.",
    flowOxygenSubstrate: "Malawi mbuna setup with abundant rockwork, caves, strong filtration, high oxygen and regular partial water changes.",
    socialBehaviour: "Exceptionally aggressive and territorial, including toward conspecifics. Several females per male are recommended to distribute male courtship pressure, but females can also be intolerant of other auratus. Multiple males are especially risky and may require a very large aquarium; do not assume ordinary mbuna overcrowding methods make this species safe. Avoid similarly patterned Melanochromis and hybridisation risk.",
    dietAndHealth: "Herbivorous grazer. Use spirulina/algae-based foods and vegetable matter; limit rich animal-protein foods to reduce Malawi bloat risk.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Males darken with maturity while females remain yellow; do not catalogue the sexes separately.",
    breeding: "Maternal mouthbrooder. In a species-focused breeding setup, use one male with at least three females, a long aquarium (Seriously Fish recommends 48 in/120 cm), flat stones and open substrate. Breeding references give about 25–26.5°C and pH 8.2–8.5; treat these as reported spawning conditions, not a requirement to shift established fish abruptly. The male cleans and displays at a chosen site. The female lays eggs and collects them in her mouth; unlike the usual egg-spot method described for many mbuna, Seriously Fish reports that this species receives sperm directly near the male vent. FishBase records up to about 40 eggs. The female carries the brood for several weeks, may fast while holding, and can release prematurely or consume the brood under stress. After release she may guard the fry for about a week and take them back into her mouth when threatened. Fry can accept newly hatched brine shrimp nauplii. Avoid moving or isolating a brooding female unless necessary for her safety; relocation can cause brood loss or disrupt her social position.",
    communitySuitability: { verdict: "Conditional", reason: "Only with robust Malawi mbuna in a large, carefully planned tank. Avoid peacocks, gentle haps, small fish and shrimp." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm how captive trade strains compare with the 110 mm SL specialist maximum; older hobby references do not consistently label SL versus TL.",
      "No reliable species-specific KH or TDS target established.",
      "No reliable TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "FishBase — Melanochromis auratus", url: "https://www.fishbase.org/summary/2343" },
      { label: "Seriously Fish — Melanochromis auratus", url: "https://www.seriouslyfish.com/species/melanochromis-auratus/" }
    ]
  },
  "maylandia-callainos": {
    id: "maylandia-callainos",
    status: "research-incomplete",
    reviewedOn: "2027-01-02",
    identification: "Cobalt Blue Zebra — Maylandia callainos (Stauffer & Hert, 1992). Older combinations include Pseudotropheus callainos and Metriaclima callainos. Eschmeyer's Catalog of Fishes and the recent 2025 taxonomic analysis support Maylandia as the accepted genus name, while Metriaclima remains common in aquarium literature. Cobalt Blue, Zebra Pearl/Pearl White and orange-blotch forms are locality-associated colour variants, not separate species entries. Trade identification needs care: M. callainos can be confused with M. estherae and M. benetos; orange-blotch fish without locality information may not be reliably identified.",
    adultSizeAndFootprint: "Adult size is a major unresolved source conflict. FishBase records 8.01 cm SL for male/unsexed fish. Seriously Fish lists 135 mm SL. AquaInfo describes wild males to about 12 cm and captive males up to about 15 cm, with females around 10–12 cm, but does not label those measurements SL or TL. Green Aqua gives 10–12 cm in its species description and 12–15 cm in its product specifications, again without a measurement basis. These figures cannot be averaged or converted; the 8 cm FishBase figure may reflect a smaller measured specimen rather than a verified maximum for aquarium adults, but that explanation is not proven. For planning, allow for a robust 12–15 cm adult until better morphometric evidence resolves the conflict. Aquarium footprint also differs: Seriously Fish gives 120 × 30 cm (its stated base), TF&A recommends 55 US gal, AquaInfo recommends at least 150 cm length, and Green Aqua describes 300 L as its recommended territorial setup while its product specifications separately list 200 L. Treat 120 cm as a published lower reference, not a comfortable harem/group target. Prefer a 150 cm long aquarium with substantial width, rock territories and open swimming lanes for a harem or mixed mbuna group; 300 L is a sensible conservative planning target, not a scientifically established species minimum.",
    originAndHabitat: "Endemic to Lake Malawi, with its original range around Nkhata Bay and rocky shores in the northern lake; the type locality is Nkhata Bay at approximately 3–4 m depth. It occurs among rocks and aufwuchs-covered surfaces. Populations have also been introduced to Likoma, Namalenje and Thumbi West islands. Distinguish natural locality forms from introduced populations and aquarium colour strains.",
    waterAndStability: "Freshwater Lake Malawi mbuna. Source ranges differ: Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 8–25 dGH; FishBase reports tropical water around 24–26°C, field pH 7.5–8.3 and hardness 5–30 dH; AquaInfo gives 22–26°C, pH 7.5–8.5 and GH 12–16; Green Aqua gives 24–28°C, pH 7.8–8.6 and GH 10–20 dGH; TF&A's African-cichlid guidance gives 24–28°C, pH 7.5–8.5 and GH 10–20 dGH. The shared overlap is approximately 24–26°C, pH 7.8–8.3 and GH 12–16 dGH; this is a conservative overlap, not a proven optimum. No reliable species-specific KH or TDS target was established. Maintain stable, well-buffered Lake Malawi water rather than chasing the upper ends of broad published ranges.",
    flowOxygenSubstrate: "Build a rocky mbuna aquarium with stable rock piles, narrow crevices and caves, broken sightlines and some open swimming space. Use sand or fine substrate; secure heavy rocks directly on the tank base so digging cannot undermine them. Maintain strong biological filtration and high oxygenation. Hardy plants such as Anubias or Java fern may be attached to rock, but plants are not part of the natural rocky habitat and may be uprooted or grazed.",
    socialBehaviour: "Territorial and particularly aggressive toward conspecifics. A harem with one mature male and at least three females is the commonly recommended starting arrangement; provide several separate rock territories and visual barriers. AquaInfo recommends one male with multiple females, while Seriously Fish also describes a harem and warns that removing a brooding female for too long can affect her position in the group hierarchy. Avoid peaceful peacocks/utaka and similarly coloured or closely related Maylandia where identification or hybridisation is a concern. Do not treat overcrowding as a universal aggression solution; footprint, sight breaks, stocking composition and observation matter.",
    dietAndHealth: "Primarily an aufwuchs grazer. In nature it scrapes algae films and associated diatoms and tiny invertebrates from rock surfaces. Make spirulina/algae-based flakes or pellets and suitable vegetable matter the staple. Small amounts of appropriate frozen animal foods may be offered as occasional supplements, but rich animal protein should not dominate the diet. Feed modest portions that all fish can access and remove leftovers; avoid chronic overfeeding.",
    lifespanGrowthSourcing: "FishBase records the species as endemic to Lake Malawi and assesses it as Least Concern. Males are generally more intensely coloured, while females of the cobalt form are paler; AquaInfo also reports more pointed dorsal and anal fins in mature males, but colour and fin shape should not be treated as infallible sex tests across all locality forms. Reliable species-specific lifespan, age-at-maturity and growth-curve data were not established in the sources reviewed.",
    breeding: "Maternal mouthbrooder. For a dedicated breeding group, use one male with several females in a long, rocky aquarium with open sand or flat rock spawning areas. Seriously Fish reports spawning conditions around pH 8.2–8.5 and 25–26.5°C; treat these as breeding observations, not a reason to make abrupt changes to stable maintenance water. The male displays with fins spread and flank trembling, then courts females around a chosen rock or open substrate site. During spawning the female lays an egg and immediately turns to collect it in her mouth; the male presents his anal-fin egg spots and releases sperm as she investigates them, fertilising the eggs held in her mouth. The female incubates the brood for about three weeks; AquaInfo describes eggs hatching after several days, with fry remaining in the mouth while absorbing their yolk sacs. Brood-size claims are weak: Green Aqua reports 10–20 eggs, but this is a retailer care entry rather than a well-supported species-specific fecundity study, so do not present it as a confirmed range. Seriously Fish notes that some breeders strip fry at around two weeks, but this is an expert intervention and not routine care. After release, fry can take fine prepared foods; brine shrimp nauplii are also accepted. Provide rock crevices for released fry to shelter.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only for a carefully planned Malawi mbuna aquarium with robust, similarly sized species and sufficient territory. Avoid peaceful haps/peacocks, small fish and similarly patterned Maylandia that may be confused or hybridise. A 150 cm long, well-structured aquarium is the safer planning direction for a harem or mixed group." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve the adult-size conflict: FishBase 8.01 cm SL versus Seriously Fish 13.5 cm SL and AquaInfo's 12 cm wild/15 cm captive male estimates with unspecified measurement basis. Seek original morphometric measurements and confirm whether the aquarium figures refer to total length.",
      "Confirm whether the local captive trade form is Cobalt Blue, Pearl Zebra or an orange-blotch locality form; colour alone is not always sufficient for identity.",
      "Published aquarium footprints range from 120 × 30 cm to 150 cm length and 300 L; distinguish a single-specimen minimum from a comfortable harem/group setup.",
      "No dependable species-specific KH/TDS target, verified clutch-size range, age-at-maturity or growth curve found."
    ],
    sources: [
      { label: "Eschmeyer's Catalog of Fishes — Maylandia callainos taxonomic status", url: "https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60074" },
      { label: "Seriously Fish — Maylandia callainos", url: "https://www.seriouslyfish.com/species/maylandia-callainos/" },
      { label: "FishBase — Maylandia callainos", url: "https://www.fishbase.se/summary/Metriaclima-callainos.html" },
      { label: "AquaInfo — Metriaclima callainos", url: "https://aquainfo.nl/artikel/metriaclima-callainos/" },
      { label: "Green Aqua — Maylandia callainos", url: "https://greenaqua.hu/en/fish-maylandia-callainos.html" },
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "Taxonomic analysis — Maylandia versus Metriaclima", url: "https://pubmed.ncbi.nlm.nih.gov/41119397/" }
    ]
  },
  "maylandia-estherae": {
    id: "maylandia-estherae",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Red Zebra Cichlid — Maylandia estherae (Konings, 1995). Older literature uses Metriaclima estherae or Pseudotropheus estherae. Blue male, orange/red female and Orange Blotch forms remain one species.",
    adultSizeAndFootprint: "Adult size evidence conflicts substantially and must remain separated by source: FishBase records 7.9 cm SL for male/unsexed specimens and 6.3 cm SL for females; Seriously Fish lists a maximum of 135 mm SL. TF&A gives 10–13 cm without a clearly stated SL/TL basis. Do not average these figures or relabel them as total length. Seriously Fish specifies a 120 × 38 cm base (about 137 L at its stated dimensions) as a minimum, with larger preferable; TF&A recommends 55 US gal minimum and 75 US gal preferred for a group. The 120 × 38 cm footprint and TF&A volume guidance describe different stocking assumptions, not interchangeable universal minimums.",
    originAndHabitat: "Endemic to the eastern rocky coast of Lake Malawi, Mozambique.",
    waterAndStability: "Freshwater Lake Malawi mbuna. Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. TF&A gives 24–28°C, pH 7.8–8.6, GH 8–15 dGH and KH 8–12 dKH. Preserve the source differences: the temperature ranges agree, while pH and hardness overlap but are not identical. No dependable species-specific TDS target was found.",
    flowOxygenSubstrate: "Rocky mbuna setup with abundant caves, strong filtration, high oxygen and stable alkaline water.",
    socialBehaviour: "A relatively less aggressive mbuna, but still robust and territorial. Several females per male reduce persistent courtship pressure; one male is the safer starting arrangement unless the aquarium is very large. Do not mix distinct Maylandia estherae colour/locality forms intended for breeding, or similar mbuna that risk hybridisation. Male/female colour is locality-dependent: blue males and orange females are common, but orange or OB males and yellow/OB females also occur. Where colours match, males are often larger and show more/larger anal-fin egg spots; colour alone cannot reliably sex every trade form.",
    dietAndHealth: "Primarily herbivorous grazer. Use spirulina/algae-based foods and vegetable matter; limit rich animal protein to reduce Malawi bloat risk.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Males and females can look very different; do not create separate sex entries.",
    breeding: "Maternal mouthbrooder. For a species-focused breeding setup, use one male with at least three females, a long aquarium (Seriously Fish recommends 48 in/120 cm), flat rocks and open sand or a shallow pit. Reported spawning conditions are about 25–26.5°C and pH 8.2–8.5; do not make abrupt changes from established maintenance water. The male cleans a flat rock or excavates a shallow pit, then displays and courts females. The female lays eggs in batches and immediately collects them in her mouth. She follows the male and picks at the egg-shaped anal-fin spots; the male releases milt as she does so, fertilising the brood in her mouth. She carries the eggs for about 3–4 weeks, generally does not feed while holding, and releases free-swimming fry. Stress can cause premature release or brood consumption; moving a brooding female can also expose her to harassment or disrupt her colony position. Fry accept Artemia nauplii, microworm and powdered prepared foods from release. The mother may be moved only with care and a clear welfare reason; stripping fry at about two weeks is described by breeders but is an expert intervention, not routine advice.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with robust Malawi mbuna in a large, carefully planned aquarium. Avoid peacocks, gentle haps and similar species that may hybridise." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve the major maximum-size disagreement: FishBase 7.9 cm SL male/unsexed and 6.3 cm SL female versus Seriously Fish 135 mm SL; confirm whether locality or taxonomic treatment explains the difference.",
      "Verify a reliable sex-specific adult-size range and distinguish natural colour variation from commercial line-breeding.",
      "No reliable species-specific TDS target established."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "FishBase — Maylandia estherae", url: "https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=508&genusname=Maylandia&speciesname=estherae" },
      { label: "Seriously Fish — Maylandia estherae", url: "https://www.seriouslyfish.com/species/maylandia-estherae" },
      { label: "Tropical Fish & Aquariums — Red Zebra Cichlid", url: "https://tropicalfishandaquariums.com/african-cichlids/red-zebra-cichlid/" }
    ]
  },
  "chindongo-socolofi": {
    id: "chindongo-socolofi",
    status: "research-incomplete",
    reviewedOn: "2027-01-02",
    identification: "Pindani Cichlid — Chindongo socolofi (Johnson, 1974). Formerly Pseudotropheus socolofi; trade names include Pindani, Powder Blue Cichlid and Eduard's Mbuna. The 2016 revision of the Pseudotropheus elongatus group established Chindongo for this group. Albino fish are a captive colour form of the same species, not a separate species entry. Wild populations show locality-associated differences in fin banding; retain locality where known.",
    adultSizeAndFootprint: "Adult size is disputed. FishBase records 6.7 cm SL for male/unsexed fish. Seriously Fish lists 115 mm SL. AquaInfo reports males up to 12 cm, without stating SL or TL. These values must remain separate; the 6.7 cm FishBase record is not enough to dismiss the larger specialist aquarium observations, but neither should the 12 cm figure be relabelled as SL. Plan for an adult around 10–12 cm total body length as a cautious aquarium expectation, while retaining the measured SL records separately. Aquarium recommendations also vary: Seriously Fish specifies a 90 × 45 cm base (~154 L at 38 cm height); AquaInfo recommends about 120 cm length; TF&A recommends 55 US gal. Treat 90 × 45 cm as a published lower footprint, not a universal group target. For a harem or mixed mbuna group, use a longer 120 cm aquarium with rock territories and escape routes; larger is preferable if keeping multiple males.",
    originAndHabitat: "Endemic to the Mozambique coast of Lake Malawi, occurring along the central eastern shore between Cobue and Tumbi Point, with populations around Tumbi Point, Mara Rocks and Mbweca. It inhabits shallow transition zones where rocky shoreline grades into sand, generally around 2–10 m and recorded by FishBase at 4–10 m. Territorial males stay close to rocks, while fish forage over sand and rock surfaces. Introduced populations have been reported around Otter Point and Thumbi West Island in Malawi.",
    waterAndStability: "Freshwater Lake Malawi mbuna. Seriously Fish gives 24–28°C, pH 7.6–8.8 and GH 10–25 dGH. FishBase reports 24–26°C for tropical water and a 4–10 m demersal habitat, but does not provide a species-specific pH or hardness range in the cited summary. AquaInfo gives 22–26°C, pH 7.5–8.5 and GH 12–16. TF&A's African-cichlid guidance gives 24–28°C, pH 7.5–8.5 and GH 10–20 dGH. The shared practical overlap is about 24–26°C, pH 7.6–8.5 and GH 12–16 dGH; this is an overlap, not a proven optimum. No reliable species-specific KH or TDS target was found.",
    flowOxygenSubstrate: "Use sand with substantial stable rockwork, crevices and caves, while leaving open areas for swimming and foraging. Provide multiple refuges and broken sightlines so females and subordinate fish can avoid territorial males. Maintain strong biological filtration and good oxygenation. Hardy plants such as Vallisneria may survive, but the core habitat is a sand-rock transition rather than a planted aquarium.",
    socialBehaviour: "A relatively less aggressive mbuna, but males remain territorial and the species is unsuitable for a general peaceful community tank. A harem of one male with at least three females is recommended by Seriously Fish; AquaInfo suggests one male with four females. Males defend small territories near rocks and may pursue females persistently. Both sexes are similarly powder blue, so colour alone does not sex them. Males may have larger, more intense anal-fin egg spots and longer pelvic fins; territorial behaviour can help, but none of these observations should be treated as infallible. Avoid large/aggressive mbuna and provide more space if keeping multiple males. Albino form remains the same species.",
    dietAndHealth: "A grazer of aufwuchs/biocover on rocks and sand, taking algae, diatoms and tiny associated invertebrates. Make spirulina/algae-based flakes or pellets and vegetable matter the staple. Suitable frozen/live foods such as brine shrimp, Daphnia or mysis may be occasional supplements, but avoid a meat-heavy diet and mammalian red meat. Feed small measured portions, ensure subordinate fish can feed, and remove leftovers.",
    lifespanGrowthSourcing: "Most aquarium specimens are captive-bred; wild fish may be less commonly available. The species is naturally found in Mozambique's Lake Malawi shoreline and has introduced populations elsewhere in the lake. Reliable species-specific lifespan, maturity age and growth-curve data were not established in the sources reviewed.",
    breeding: "Maternal mouthbrooder. It can breed in a well-structured community mbuna aquarium, but a dedicated harem of one male with three or four females gives females more opportunity to avoid persistent courtship. Provide open sand or a flat rock as a spawning area. The male displays with fins spread and intensified colour, leads a receptive female to the site and may court with trembling flank movements. The female lays eggs and immediately collects them into her mouth; the male's anal-fin egg spots attract her and sperm is released as she investigates them, fertilising the eggs in her mouth. AquaInfo reports about 20–60 eggs, but this is a hobby-source estimate rather than a verified population-level fecundity range. The female carries the brood for about three weeks; Seriously Fish gives approximately 3–4 weeks. She may not feed while holding. Stress or premature capture can cause early release or brood loss. Some breeders move the female after around two weeks to raise a brood separately, but this is an intervention and risks disrupting her social position; avoid moving her unless needed for protection. Released fry can take finely crushed flake and newly hatched Artemia nauplii; provide rock crevices for shelter.",
    communitySuitability: { verdict: "Conditional", reason: "One of the less aggressive mbuna, but still territorial and not suitable for an ordinary community aquarium. Best with robust Lake Malawi species of compatible temperament, including selected quieter mbuna; avoid large/aggressive mbuna and ensure enough footprint and refuges for a harem." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve adult-size discrepancy: FishBase 6.7 cm SL versus Seriously Fish 11.5 cm SL and AquaInfo's male maximum of 12 cm with unspecified measurement basis. Locate original morphometric measurements or clarify the aquarium-source measurement method.",
      "Confirm whether the 90 × 45 cm Seriously Fish footprint is intended for a single specimen or a breeding/group setup; AquaInfo recommends approximately 120 cm length and TF&A recommends 55 US gal.",
      "No species-specific KH/TDS target, verified clutch-size study, maturity age or growth curve found."
    ],
    sources: [
      { label: "Seriously Fish — Chindongo socolofi", url: "https://www.seriouslyfish.com/species/chindongo-socolofi/" },
      { label: "FishBase — Chindongo socolofi", url: "https://www.fishbase.se/summary/Chindongo-socolofi.html" },
      { label: "AquaInfo — Chindongo socolofi", url: "https://aquainfo.nl/en/article/chindongo-socolofi/" },
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "Li, Konings & Stauffer (2016) — Revision of the Pseudotropheus elongatus species group", url: "https://doi.org/10.11646/zootaxa.4168.2.1" }
    ]
  },
  "protomelas-taeniolatus": {
    id: "protomelas-taeniolatus",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Red Empress Cichlid — Protomelas taeniolatus (Trewavas, 1935). Colour forms such as Super Red remain within the species; do not create separate entries.",
    adultSizeAndFootprint: "TFA gives 13–15 cm total length and recommends 75 US gallons. FishBase records a smaller maximum in one dataset; plan for a long 120 × 45 cm aquarium to accommodate adult size and activity.",
    originAndHabitat: "Endemic to Lake Malawi, widely distributed over shallow rocky and sediment-free habitats.",
    waterAndStability: "Freshwater. TFA gives 24–28°C, pH 7.5–8.5 and GH 10–20 dGH. Maintain stable hard alkaline water and high oxygen.",
    flowOxygenSubstrate: "Large Malawi hap aquarium with open swimming space, rockwork and sand. Use strong filtration and regular partial water changes.",
    socialBehaviour: "Moderately territorial hap. Keep one male with several females in a large aquarium; avoid multiple males and small timid tankmates.",
    dietAndHealth: "Omnivorous grazer. Natural diet includes aufwuchs, algae and small invertebrates. Use quality cichlid pellets with vegetable matter and varied frozen/live foods; avoid a meat-only diet.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Adult males develop stronger colour with maturity; juvenile appearance is not a reliable sex indicator.",
    breeding: "Maternal mouthbrooder. The female incubates eggs and fry; provide cover and calm areas for released juveniles.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with similarly sized Malawi haps and compatible peacocks in a large aquarium. Avoid small fish, shrimp and aggressive mbuna." },
    southAfricaLegal: "",
    unresolved: [
      "Resolve the TFA vs FishBase adult-size difference with additional specialist measurements.",
      "Confirm exact group ratio for captive-bred adults."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "FishBase — Protomelas taeniolatus", url: "https://www.fishbase.se/summary/2123" }
    ]
  },
  "cynotilapia-afra": {
    id: "cynotilapia-afra",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Afra Cichlid — Cynotilapia afra (Günther, 1894). Also called Dogtooth Cichlid. Locality colour forms differ; retain locality labels and do not mix forms intended for breeding.",
    adultSizeAndFootprint: "FishBase reports up to about 10.1 cm standard length. TFA recommends 55 US gallons; use a 120 × 45 cm base for a group and multiple rock territories.",
    originAndHabitat: "Lake Malawi, especially rocky upper zones in central and northern parts of the lake.",
    waterAndStability: "Freshwater. FishBase gives pH 8.0–8.5 and GH around 15 dGH. TFA gives 24–28°C and pH 7.5–8.5. Keep hard, alkaline, oxygen-rich water.",
    flowOxygenSubstrate: "Rocky mbuna aquarium with strong water movement, high oxygen, stable rock piles and many crevices. Avoid sharp unstable rockwork.",
    socialBehaviour: "Territorial males defend rock patches; keep one male with several females in a large tank. Different locality forms may interbreed, so keep lines separate.",
    dietAndHealth: "Feeds on biofilm and algae as well as plankton. Use spirulina/algae-based foods with occasional small protein-rich foods; avoid a high-meat diet.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Males may be highly territorial; local forms vary in colour and pattern.",
    breeding: "Maternal mouthbrooder. The female carries eggs and fry; provide rock crevices and cover for juveniles.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with robust Malawi mbuna in a large rocky aquarium. Avoid similar Cynotilapia locality forms, peacocks and gentle haps." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm local trade locality forms and keep identity labels where known.",
      "Confirm detailed fry-release timing."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — Afra Cichlid", url: "https://tropicalfishandaquariums.com/african-cichlids/afra-cichlid/" },
      { label: "FishBase — Cynotilapia afra", url: "https://www.fishbase.org/summary/2323" }
    ]
  },
  "pseudotropheus-johannii": {
    id: "pseudotropheus-johannii",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Johanni Cichlid — Pseudotropheus johannii Eccles, 1973. Older trade literature uses Melanochromis johannii. Males are blue; females and juveniles are yellow-orange.",
    adultSizeAndFootprint: "Up to about 10 cm total length. TFA recommends 55 US gallons; use a 120 × 45 cm base for a group.",
    originAndHabitat: "Endemic to Lake Malawi, especially rocky shoreline habitat around Masinje Rocks and Cape Ngombo.",
    waterAndStability: "Freshwater. FishBase gives pH 8.0 and GH 9–19 dGH. TFA gives 24–28°C, pH 7.5–8.5 and GH 10–20 dGH. Keep stable hard alkaline water.",
    flowOxygenSubstrate: "Rocky mbuna setup with caves, high oxygen and strong filtration. Provide broken sightlines and multiple retreat areas.",
    socialBehaviour: "Territorial mbuna. Keep one male with 3–4 females; males can be aggressive toward similar-looking blue species. Do not mix with Maingano or other close lookalikes.",
    dietAndHealth: "Omnivorous, taking both plant and animal matter. Use a quality algae-based staple with some small invertebrate foods; avoid a meat-heavy diet.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Female yellow-orange and male blue colour patterns are sexual dimorphism, not separate species.",
    breeding: "Maternal mouthbrooder. The female carries eggs and fry; provide caves and cover for juveniles.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable with compatible Malawi mbuna in a large rocky tank. Avoid other similar Melanochromis/Pseudotropheus species, peacocks and small fish." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm local identity because the older Melanochromis name remains common in trade.",
      "Confirm exact adult footprint and group ratio."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "FishBase — Pseudotropheus johannii", url: "https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=454&genusname=Pseudotropheus&speciesname=johannii" }
    ]
  },
  "maylandia-zebra": {
    id: "maylandia-zebra",
    status: "research-incomplete",
    reviewedOn: "2027-01-01",
    identification: "Blue Zebra Cichlid — Maylandia zebra (Boulenger, 1899). Older aquarium references use Metriaclima zebra or Pseudotropheus zebra. Keep separate from Cobalt Blue Zebra (*M. callainos*) and Red Zebra (*M. estherae*).",
    adultSizeAndFootprint: "FishBase reports up to about 11.3 cm standard length. TFA recommends 55 US gallons; use a 120 × 45 cm base for a group.",
    originAndHabitat: "Endemic to Lake Malawi, including rocky areas around Likoma and Chizumulu Islands.",
    waterAndStability: "Freshwater. FishBase gives pH around 8.0 and GH 9–19 dGH, with natural temperatures about 22–28°C. TFA gives 24–28°C and pH 7.5–8.5. Use stable hard alkaline water.",
    flowOxygenSubstrate: "Rocky mbuna aquarium with stable caves, strong filtration, high oxygen and multiple territories. Provide open swimming space and regular water changes.",
    socialBehaviour: "Territorial mbuna. Keep one male with several females in a large tank. Similar blue-barred Maylandia species can be difficult to distinguish and may hybridise; avoid mixing them.",
    dietAndHealth: "Grazes algae and biofilm, with some plankton. Use spirulina/algae-based foods and vegetable matter; keep animal protein limited.",
    lifespanGrowthSourcing: "FishBase lists Least Concern. Colour varies with sex, age and locality; use the scientific name to distinguish it from Cobalt Blue Zebra and Red Zebra.",
    breeding: "Maternal mouthbrooder. Females incubate eggs and fry; provide rock crevices and cover for juveniles.",
    communitySuitability: { verdict: "Conditional", reason: "Suitable only with compatible Malawi mbuna in a large rocky aquarium. Avoid similar Maylandia species, peacocks and gentle haps." },
    southAfricaLegal: "",
    unresolved: [
      "Confirm local trade identity; Blue Zebra and Cobalt Blue Zebra are often confused.",
      "Confirm locality line where available."
    ],
    sources: [
      { label: "Tropical Fish & Aquariums — African Cichlids", url: "https://tropicalfishandaquariums.com/african-cichlids/" },
      { label: "FishBase — Maylandia zebra", url: "https://www.fishbase.org/summary/SpeciesSummary.php?id=8345&lang=English" }
    ]
  }
};
