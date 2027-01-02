import type { FishResearchProfile } from './fish-research-profiles';

/**
 * Tropical Fish & Aquariums Lake Tanganyika comparison, 1 January 2027.
 * Species-specific values are retained; family-level ranges are not substituted
 * for an individual species. Profiles remain research-incomplete where evidence
 * does not settle a field or where source disagreements remain.
 */
export const FRESHWATER_FISH_RESEARCH_BATCH_33: Record<string, FishResearchProfile> = {
  'neolamprologus-buescheri': {
    id: 'neolamprologus-buescheri',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Striped Lamprologus — Neolamprologus buescheri (Staeck, 1983), an endemic Lake Tanganyika cave-dwelling lamprologine. Locality forms include Gombi, Kachese, Kamakonde and Zaire; keep locality identities separate where known.',
    adultSizeAndFootprint: 'Usually 6–8 cm total length in aquarium references; Seriously Fish reports about 70 mm standard length. TF&A suggests at least 30 US gal for a pair; Seriously Fish gives a base around 90 × 38 cm for one male with several females. Use the larger footprint for a breeding group.',
    originAndHabitat: 'Endemic to the southern part of Lake Tanganyika. Occupies deeper rocky areas with piles of rock and sandy gaps, where it uses narrow caves and crevices.',
    waterAndStability: 'Hard, alkaline freshwater. Seriously Fish reports 24–28°C, pH 8.5–9.0 and GH 8–25 dGH. TF&A gives 24–27°C and pH 7.8–9.0. A practical overlap is 24–27°C and pH 8.5–9.0; GH 8–25 dGH is specialist-source guidance. Keep water very stable and clean.',
    flowOxygenSubstrate: 'Use sand with extensive, stable rockwork and many narrow caves. Strong biological filtration and good oxygenation are important; provide multiple retreats so subordinate fish can escape dominant individuals.',
    socialBehaviour: 'Highly territorial, especially dominant males. Seriously Fish recommends one male with several females and warns that conspecific aggression can be severe; TF&A recommends one pair. A single male with a female-biased group is the safer researched starting structure, with close monitoring and a prepared separation plan.',
    dietAndHealth: 'Small carnivorous/invertivorous foods are appropriate: quality sinking carnivore pellets, frozen or live crustaceans and insect larvae. Offer small measured portions once or twice daily and remove leftovers. Sensitive to poor water quality and aggression-related injury.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years. Growth and adult size depend on diet and stable water. Geographical forms are traded; do not mix locality forms if maintaining identifiable breeding lines.',
    breeding: 'Cave spawner. The female lays eggs inside a cave and guards them; the male defends the territory. Spawning is secretive. Fry accept small live foods such as brine-shrimp nauplii or microworms. Exact clutch size and hatch timetable need further corroboration.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best in a species-focused Tanganyika aquarium or a carefully planned large lake community with robust fish occupying different zones. Avoid shell dwellers, small fish, shrimp and boisterous species; do not keep multiple dominant males in a small footprint.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult maximum and sex-specific size difference vary between sources.', 'Pair-only versus one-male/multiple-female group structure needs further species-specific confirmation.', 'Clutch size, incubation time and fry development timetable are not yet sufficiently corroborated.', 'Locality form must be verified from the specimen rather than inferred from colour alone.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Neolamprologus buescheri', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/neolamprologus-buescheri/' },
      { label: 'Seriously Fish — Neolamprologus buescheri', url: 'https://www.seriouslyfish.com/species/neolamprologus-buescheri' },
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' }
    ]
  },
  'eretmodus-cyanostictus': {
    id: 'eretmodus-cyanostictus',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Striped Goby Cichlid / Tanganyikan Clown — Eretmodus cyanostictus Boulenger, 1898. A specialised, rock-grazing goby cichlid with locality-dependent colour forms.',
    adultSizeAndFootprint: 'About 7.5–9 cm total length in TF&A; Seriously Fish reports around 80 mm standard length. TF&A recommends a pair in 30–40 US gal; Seriously Fish gives a base around 90 × 30 cm. A long, well-oxygenated aquarium is more useful than height.',
    originAndHabitat: 'Endemic to Lake Tanganyika. Occupies the upper few feet of rocky shore in the wave-swept surge zone, scraping algae and biofilm from rocks.',
    waterAndStability: 'Hard, strongly alkaline freshwater. Seriously Fish reports 24–28°C, pH 8.0–9.0 and GH 10–25 dGH; TF&A gives 24–27°C and pH 8.0–9.0. Use the 24–27°C overlap, pH 8.0–9.0 and specialist GH range. It is sensitive to deteriorating water quality.',
    flowOxygenSubstrate: 'Needs strong, turbulent flow and high dissolved oxygen, with stable rock surfaces for grazing and open spaces between rocks. Use powerful filtration and frequent, carefully matched water changes. Avoid sharp rock edges.',
    socialBehaviour: 'Usually maintained as a bonded pair. Territorial toward similar bottom-dwelling grazers; choose calm open-water Tanganyika tankmates only. Colour forms are locality-dependent and should not be mixed casually.',
    dietAndHealth: 'Specialist herbivore/grazer. Use a vegetable- and spirulina-led staple, algae-based foods and small frequent portions; do not rely on rich meaty foods. TF&A suggests feeding several small meals daily. Poor diet and dirty water can cause serious digestive and health problems.',
    lifespanGrowthSourcing: 'TF&A estimates 6–8 years. Growth is slow. Source locality can affect colour; record it only when supplied and verified.',
    breeding: 'Biparental mouthbrooder. Breeding behaviour and incubation details need further species-specific confirmation before a precise timetable is published.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a mature, stable Tanganyika aquarium with strong flow and compatible, non-boisterous tankmates. Not a general community fish and not suitable for soft-water setups.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult size varies by measurement type.', 'Breeding sequence, incubation duration and fry-release timing need further corroboration.', 'Locality form and the social needs of unpaired specimens require additional evidence.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Goby Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/goby-cichlid/' },
      { label: 'Seriously Fish — Eretmodus cyanostictus', url: 'https://seriouslyfish.com/species/eretmodus-cyanostictus' },
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' }
    ]
  },
  'neolamprologus-brichardi': {
    id: 'neolamprologus-brichardi',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Brichardi Cichlid / Fairy Cichlid — Neolamprologus brichardi (Poll, 1974), a northern Lake Tanganyika rock-dwelling lamprologine. The common trade name Princess of Burundi is also applied to N. pulcher, so scientific identification is essential.',
    adultSizeAndFootprint: 'TF&A reports 8–10 cm total length; Seriously Fish reports up to about 90 mm total length. A pair may be maintained in a smaller tank, but a base of at least 120 × 30 cm is more suitable for a family colony.',
    originAndHabitat: 'Endemic to northern Lake Tanganyika, especially rocky shorelines in Burundi, Tanzania and the Democratic Republic of the Congo. Forms family colonies in rocky habitat.',
    waterAndStability: 'Hard, alkaline freshwater. Seriously Fish reports 23–26°C, pH 8.0–9.0 and GH 9–19 dGH; TF&A gives 24–27°C and pH 7.8–9.0. The overlap is 24–26°C and pH 8.0–9.0; retain the specialist GH range. Stable, clean water is essential.',
    flowOxygenSubstrate: 'Provide sand and extensive stable rock piles with caves and broken sightlines. Use strong biological filtration and good oxygenation without forcing fish to remain in excessive current.',
    socialBehaviour: 'Pairs defend a territory and become strongly protective when breeding. Older offspring may remain with the parents and help guard later broods. This cooperative family structure needs a large enough footprint as the colony grows.',
    dietAndHealth: 'Omnivorous micropredator taking plankton and small invertebrates. Feed quality small sinking foods with live or frozen crustaceans and some vegetable/spirulina matter. Feed measured portions once or twice daily; avoid overfeeding and maintain low waste.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years. Trade fish can be confused with N. pulcher and related members of the brichardi complex. Do not use common name alone to identify specimens.',
    breeding: 'Cave/substrate spawner. Eggs are attached to the roof or wall of a cave; the female tends the eggs while the male guards the territory. Fry hatch in a few days and become free-swimming at around a week; older offspring can help defend later broods.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best in a species-focused colony or a large Tanganyika aquarium with fish using different habitat zones. Breeding colonies can become highly territorial; do not mix with N. pulcher or closely related brichardi-complex species.' },
    southAfricaLegal: '',
    unresolved: ['Species boundary between N. brichardi and N. pulcher remains debated in phylogenetic literature; current aquarium references and FishBase retain separate names.', 'Trade use of Princess of Burundi is inconsistent and may refer to N. pulcher.', 'Colony size and long-term tank footprint depend on recruitment and territory formation.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Princess of Burundi', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/brichardi/' },
      { label: 'Seriously Fish — Neolamprologus brichardi', url: 'https://www.seriouslyfish.com/species/neolamprologus-brichardi/' },
      { label: 'Seriously Fish — Neolamprologus pulcher', url: 'https://www.seriouslyfish.com/species/neolamprologus-pulcher' }
    ]
  },
  'neolamprologus-pulcher': {
    id: 'neolamprologus-pulcher',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Daffodil Cichlid — Neolamprologus pulcher (Trewavas & Poll, 1952), a southern Lake Tanganyika rock-dwelling lamprologine. Keep separate from N. brichardi in the catalogue, but explain the disputed species boundary and hybridisation risk.',
    adultSizeAndFootprint: 'TF&A reports 8–10 cm total length. Seriously Fish reports about 72 mm total length and recommends a 120 × 30 cm base for natural cooperative family-colony behaviour. A pair may be kept in a smaller aquarium, but the colony requires more floor space.',
    originAndHabitat: 'Endemic to southern Lake Tanganyika, where it replaces N. brichardi. Found around rocky shores and caves.',
    waterAndStability: 'Hard, alkaline freshwater. Seriously Fish reports 23–27°C, pH 8.0–9.0 and GH 9–25 dGH; TF&A gives 24–27°C and pH 7.8–9.0. Practical overlap: 24–27°C and pH 8.0–9.0. Maintain stable chemistry and low nitrate.',
    flowOxygenSubstrate: 'Sand substrate with rock piles and caves. Stable rockwork, strong biological filtration and good oxygenation are important; leave enough open floor for a growing family group.',
    socialBehaviour: 'Pair-forming, territorial cichlid that can develop cooperative family groups. Older young may help guard subsequent broods. Aggression increases around breeding territories and when the colony becomes crowded.',
    dietAndHealth: 'Omnivorous micropredator. Feed quality sinking pellets and small live/frozen foods, with some vegetable matter. Use small portions once or twice daily and ensure subordinate fish can feed.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years. The Daffodil trade form is commonly associated with N. pulcher. The Princess of Burundi label is inconsistently applied to both N. pulcher and N. brichardi.',
    breeding: 'Cave/substrate spawner with extended parental care. Eggs are laid in a cave; both parents defend the site and older young may help guard later broods. Exact clutch and incubation figures need more species-specific confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best in a species-focused colony or carefully planned Tanganyika aquarium with separate territories. Do not mix with N. brichardi or other brichardi-complex species because hybridisation is possible.' },
    southAfricaLegal: '',
    unresolved: ['The N. pulcher / N. brichardi species boundary is debated; specialist sources disagree on whether the northern and southern head-pattern forms represent separate species.', 'Exact colony stocking density and adult footprint depend on the number of generations retained.', 'Trade common names overlap; use specimen-level identification.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Daffodil Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/daffodil-cichlid/' },
      { label: 'Seriously Fish — Neolamprologus pulcher', url: 'https://www.seriouslyfish.com/species/neolamprologus-pulcher' },
      { label: 'Seriously Fish — Neolamprologus brichardi', url: 'https://www.seriouslyfish.com/species/neolamprologus-brichardi/' }
    ]
  },
  'neolamprologus-leleupi': {
    id: 'neolamprologus-leleupi',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Lemon Cichlid — Neolamprologus leleupi (Poll, 1956), a yellow/orange cave-dwelling lamprologine from southern Lake Tanganyika. Darker N. l. melas is a colour form recorded alongside the yellow form; do not create a second species record for it.',
    adultSizeAndFootprint: 'TF&A reports 8–10 cm total length; Seriously Fish reports up to 100 mm standard length. Seriously Fish gives about 75 × 30 cm base for a pair; TF&A recommends at least 30 US gal. Use a long rock-filled aquarium for a pair.',
    originAndHabitat: 'Endemic to the southern part of Lake Tanganyika, inhabiting rocky shorelines and cave-rich areas.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 23–27°C, pH 7.5–9.0 and GH 8–25 dGH; TF&A gives 24–27°C and pH 8.0–9.0. Retain the overlap and do not narrow GH beyond the specialist range.',
    flowOxygenSubstrate: 'Sand substrate with extensive stable rockwork and caves. Maintain strong biological filtration, good oxygenation and very clean water; this species is sensitive to deteriorating conditions.',
    socialBehaviour: 'Territorial toward conspecifics and other cave dwellers. Best maintained as a compatible pair; do not add multiple unsexed adults to a small tank.',
    dietAndHealth: 'Small invertebrate foods form a substantial part of the natural diet. Feed quality sinking pellets plus live/frozen crustaceans and insect larvae; include some vegetable matter such as spirulina. Feed measured portions once or twice daily.',
    lifespanGrowthSourcing: 'TF&A estimates 6–10 years. Colour forms and localities vary; yellow and dark melas forms are within the same species treatment.',
    breeding: 'Cave/substrate spawner. The female lays eggs inside a cave and guards them while the male defends the territory. Exact clutch size and fry timetable need further confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a carefully planned Tanganyika community with open-water fish and robust species outside its cave territory. Avoid other N. leleupi and similarly shaped cave dwellers in cramped tanks.' },
    southAfricaLegal: '',
    unresolved: ['Adult size values differ by measurement type (total length versus standard length).', 'Specific clutch size, incubation period and fry development are not yet fully corroborated.', 'Pair-formation and sexing in juveniles are not reliably established.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lemon Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/lemon-cichlid/' },
      { label: 'Seriously Fish — Neolamprologus leleupi', url: 'https://www.seriouslyfish.com/species/neolamprologus-leleupi' }
    ]
  },
  'neolamprologus-tretocephalus': {
    id: 'neolamprologus-tretocephalus',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Five-bar Cichlid — Neolamprologus tretocephalus (Boulenger, 1899). A bold, territorial Lake Tanganyika lamprologine with five dark flank bars; distinguish it from the six-bar N. sexfasciatus.',
    adultSizeAndFootprint: 'TF&A reports 10–13 cm total length; Seriously Fish reports up to 150 mm standard length. Seriously Fish recommends a base around 120 × 30 cm for a mated pair; TF&A gives at least 55 US gal. Plan around the larger adult size and a long footprint.',
    originAndHabitat: 'Endemic to Lake Tanganyika, in relatively shallow rocky zones and intermediate areas with scattered rocks over sand.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 23–27°C, pH 7.5–9.0 and GH 8–25 dGH; TF&A gives 24–27°C and pH 7.8–9.0. Keep stable and clean; retain the specialist range.',
    flowOxygenSubstrate: 'Use sand and stable rock piles with caves, while preserving open floor and broken lines of sight. Strong filtration and good oxygenation are needed.',
    socialBehaviour: 'Aggressive and territorial, especially when breeding. Best maintained as a compatible pair in a species-focused aquarium; not a peaceful general community fish.',
    dietAndHealth: 'Micropredatory omnivore. Offer quality sinking foods with small crustaceans and insect larvae. Feed measured portions once or twice daily; remove leftovers and maintain low nitrate.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years. Do not confuse this five-bar species with N. sexfasciatus, which has six flank bars and a different adult profile.',
    breeding: 'Cave/substrate spawner with territorial pair behaviour. Detailed clutch size and incubation timing require further corroboration.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best kept as a pair in a dedicated Tanganyika setup. Avoid small fish, shell dwellers and other territorial cave species in a limited footprint.' },
    southAfricaLegal: '',
    unresolved: ['Standard-length maximum is larger than TF&A total-length estimate; confirm the measurement basis before displaying a single adult-size number.', 'Breeding timetable and clutch details require stronger species-specific evidence.', 'Pair compatibility can vary substantially between individual fish.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Five-bar Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/neolamprologus-tretocephalus/' },
      { label: 'Seriously Fish — Neolamprologus tretocephalus', url: 'https://www.seriouslyfish.com/species/neolamprologus-tretocephalus' }
    ]
  },
  'altolamprologus-compressiceps': {
    id: 'altolamprologus-compressiceps',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Compressiceps Cichlid — Altolamprologus compressiceps (Boulenger, 1898), a laterally compressed rocky-habitat predator from Lake Tanganyika. Keep locality colour forms documented separately. Important trade distinction: “Sumbu Shell”, “Dwarf Sumbu Shell Compressiceps” and Altolamprologus sp. “compressiceps shell” refer to a smaller, undescribed shell-associated Altolamprologus form, not automatically to A. compressiceps. Seriously Fish explicitly treats the shell-dwelling trade fish as apparently undescribed; do not create a separate species record or merge its care data into this described species until taxonomy is settled.',
    adultSizeAndFootprint: 'For the described rocky-habitat A. compressiceps, Seriously Fish reports up to 125 mm SL and recommends a 120 × 45 cm base; TF&A reports 13–14 cm TL. Keep SL and TL distinct and use the larger specialist footprint rather than a small juvenile tank estimate. Do not transfer the much smaller size of the undescribed “compressiceps shell” form to this species: Tanganyika.si reports wild shell-form fish around 6 cm, aquarium males around 9 cm and females usually no more than about 6 cm, while AquaInfo reports approximately 4 cm females/5.5 cm males. These are data for the provisional shell form, not verified A. compressiceps size.',
    originAndHabitat: 'The described A. compressiceps is endemic to Lake Tanganyika and is associated with dense rocky rubble and narrow crevices, with adults commonly at depths of 10 m or more. Do not confuse it with Altolamprologus sp. “compressiceps shell”: that undescribed, smaller form is recorded from shell beds adjoining rocky habitat and is reported from Sumbu/Chimba in Zambia and similar dwarf shell-associated ecotypes elsewhere. Tanganyika.si describes the shell form using snail shells where the larger rocky species cannot shelter or breed; AquaInfo describes it as a distinct provisional form occupying open sandy habitat and using shells mainly for refuge and spawning. The exact distribution and taxonomic status of the shell form remain unsettled.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 24–28°C, pH 8.0–9.0 and GH 7–25 dGH. Maintain excellent water quality and stable chemistry.',
    flowOxygenSubstrate: 'For described A. compressiceps, use sand with complex, stable rockwork and narrow crevices; place heavy rocks securely on the aquarium base before adding substrate. Strong biological filtration and good oxygenation are essential. The undescribed “compressiceps shell” trade form has different habitat requirements (fine sand and several empty shells per fish); do not use that shell-bed layout as a substitute for the rocky habitat of A. compressiceps.',
    socialBehaviour: 'Predatory but not especially aggressive toward fish too large to swallow. Usually maintained as a pair; it may be kept in a larger Tanganyika community if tankmates are robust and occupy separate zones. The undescribed shell form is a separate husbandry case: sources describe it as smaller, shell-associated and territorial around shells, with pair/group arrangements varying by source. Do not apply those social recommendations to the rocky A. compressiceps profile.',
    dietAndHealth: 'Specialised carnivore feeding on crustaceans, invertebrates and small fish in nature. Use quality sinking carnivore pellets plus frozen/live Artemia, mysis, bloodworm and chopped prawn. Do not use feeder fish; they add disease risk and are nutritionally poor.',
    lifespanGrowthSourcing: 'Described A. compressiceps has many locality colour forms (including red-fin, black-cheek, green and copper-head labels); keep collection localities documented separately to reduce hybridisation risk. Growth is slow. “Compressiceps shell” / “Sumbu shell” is an undescribed Altolamprologus trade form with unresolved status: sources disagree whether it is a dwarf ecotype of A. compressiceps or a distinct species, and shell-dwelling offshoots may have arisen in multiple lake localities. Do not list it as a confirmed A. compressiceps morph or a separate named species.',
    breeding: 'The described A. compressiceps is a narrow-cavity/crevice substrate spawner: the female enters a site too narrow for the male, lays eggs inside, and guards the brood while the male fertilises from outside. Keep this separate from the undescribed “compressiceps shell” form, which is reported to use empty snail shells; AquaInfo describes female egg/larval care inside the shell, with the male fertilising at the entrance, while Tanganyika.si describes the shell form as spawning in shells or occasionally narrow rock crevices. Do not transfer its clutch-size or development claims to A. compressiceps. Fry of A. compressiceps can take Artemia nauplii once free swimming.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable for a large, carefully selected Tanganyika community. Avoid small fish, fry, shrimp and other animals small enough to be eaten; avoid herbivorous Tropheus where dietary needs conflict.' },
    southAfricaLegal: '',
    unresolved: ['Adult-size estimates use different measurement types.', 'Exact lifespan is not well established.', 'Locality identity of described-species colour forms requires source documentation.', 'Taxonomic status and full geographic scope of Altolamprologus sp. “compressiceps shell” remain unresolved; it must not be merged into A. compressiceps or promoted as a separate described species without stronger taxonomic evidence.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Compressiceps Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/compressiceps/' },
      { label: 'Seriously Fish — Altolamprologus compressiceps; distinguishes undescribed shell-dwelling trade form', url: 'https://www.seriouslyfish.com/species/altolamprologus-compressiceps/' },
      { label: 'Tanganyika.si — Altolamprologus sp. “compressiceps shell” Sumbu locality profile', url: 'https://tanganyika.si/Tanganjika/Altolamprologus/Altolamprologus%20sp.%20%27compressiceps%20shell%27/slides/Altolamprologus%20sp.%20%27compressiceps%20shell%27%20Sumbu.html' },
      { label: 'AquaInfo — Altolamprologus sp. Compressiceps Shell; provisional identity and husbandry observations', url: 'https://aquainfo.nl/en/article/altolamprologus-sp-compressiceps-shell/' },
      { label: 'Nordiska Ciklidsällskapet — Altolamprologus sp. “compressiceps shell”', url: 'https://ciklid.org/artregister/art.php?id=2374' },
      { label: 'Tropical Fish Keeping — Dwarf Sumbu Shell Compressiceps', url: 'https://tropical-fish-keeping.com/dwarf-sumbu-shell-compressiceps-cichlid-altolamprologus-compressiceps-sp-sumbu-shell.html' }
    ]
  },
  'altolamprologus-calvus': {
    id: 'altolamprologus-calvus',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Calvus Cichlid — Altolamprologus calvus (Poll, 1978), a laterally compressed predator from the rocky shores and islands of Lake Tanganyika. Distinguish it from A. compressiceps by its head and snout profile; colour forms are not separate species.',
    adultSizeAndFootprint: 'TF&A reports 13–15 cm total length for males; Seriously Fish reports up to 138 mm standard length. A pair may be kept from a base around 91 × 46 cm in specialist guidance, but a larger community aquarium is preferable.',
    originAndHabitat: 'Endemic to rocky habitats around the shores and islands of Lake Tanganyika, where it hunts eggs, fry and small fish from crevices.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 24–27°C, pH 7.5–9.0 and GH 8–20 dGH. Keep water stable and very clean; wild fish are sensitive to chemistry changes.',
    flowOxygenSubstrate: 'Use sand and tall, complex rockwork with narrow crevices and caves. Ensure heavy rocks cannot shift. Provide good biological filtration and oxygenation.',
    socialBehaviour: 'Slow-growing and generally calm toward fish too large to swallow, but predatory toward eggs, fry and small fish. Can be maintained as a pair or one male with several females; provide enough rockwork and territory.',
    dietAndHealth: 'Carnivorous, taking small crustaceans and fish eggs/fry in nature. Offer sinking carnivore pellets and frozen/live crustaceans and insect larvae. Some specimens may be reluctant to accept dry food; ensure food reaches the fish.',
    lifespanGrowthSourcing: 'TF&A reports 10–15 years. Growth is slow and full size may take several years. Keep locality colour forms separate where breeding identity matters.',
    breeding: 'Cave/substrate spawner, often using a narrow crevice or shell-like cavity. Female guards the eggs and fry. A dedicated breeding aquarium is more reliable than expecting a large community to raise fry.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can work in a Tanganyika community with fish too large to be swallowed and compatible water needs. Avoid small fish, fry and shrimp; do not place with boisterous or fast feeders that outcompete this slow-growing fish.' },
    southAfricaLegal: '',
    unresolved: ['Exact adult footprint varies with whether the aquarium is for a pair or community.', 'Clutch size and incubation details need further corroboration.', 'Locality forms need accurate source labels.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Calvus Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/calvus-cichlid/' },
      { label: 'Seriously Fish — Altolamprologus calvus', url: 'https://www.seriouslyfish.com/species/altolamprologus-calvus/' }
    ]
  },
  'callochromis-macrops': {
    id: 'callochromis-macrops',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Big-eyed Mouthbrooder — Callochromis macrops (Boulenger, 1898), a sand-sifting Tanganyika cichlid. Multiple geographical colour forms exist and may hybridise; retain locality information when verified.',
    adultSizeAndFootprint: 'TF&A reports 13–15 cm total length for males; Seriously Fish reports up to 135 mm standard length. Specialist guidance recommends a base around 120 × 45 cm for a small group.',
    originAndHabitat: 'Endemic to Lake Tanganyika, especially southern sandy-bottom habitats near rocks. It sifts mouthfuls of sand to extract invertebrates.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 24–27°C, pH 7.8–9.5 and GH 10–30 dGH. TF&A gives 24–27°C and pH 8.0–9.0. Use the narrower pH overlap for the aquarium target and maintain stable chemistry.',
    flowOxygenSubstrate: 'Needs a broad, deep area of soft fine sand for sifting, with nearby rocks for cover. Maintain good oxygenation and high-quality filtration; avoid sharp or coarse substrate.',
    socialBehaviour: 'Keep one male with at least three females in a long aquarium. Males can be belligerent toward one another, especially around spawning craters. The species is shy and easily startled.',
    dietAndHealth: 'Sand-sifting micropredator taking small crustaceans and invertebrates. Offer fine sinking foods, frozen cyclops, brine shrimp and other small crustaceans. Feed small portions once or twice daily and ensure all females receive food.',
    lifespanGrowthSourcing: 'TF&A estimates 8–10 years. Geographical forms should not be mixed because hybridisation is possible.',
    breeding: 'Maternal mouthbrooder. Males excavate sand craters and display; females pick up eggs and brood them in the mouth. Exact incubation duration and fry release timing require further corroboration.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only for a large Tanganyika aquarium with a broad sand bed and calm compatible tankmates. Avoid aggressive rock-dwellers and other sand sifters that compete for the same floor area.' },
    southAfricaLegal: '',
    unresolved: ['Sexual dimorphism and group ratios should be verified against additional specialist sources.', 'Exact incubation duration and fry-release timing remain incomplete.', 'Locality form must be known before mixing or breeding populations.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Callochromis macrops', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/callochromis/' },
      { label: 'Seriously Fish — Callochromis macrops', url: 'https://www.seriouslyfish.com/species/callochromis-macrops' }
    ]
  },
  'gnathochromis-pfefferi': {
    id: 'gnathochromis-pfefferi',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Gnathochromis pfefferi (Boulenger, 1898), a slender, relatively peaceful Lake Tanganyika mouthbrooder. Use the species name rather than a generic “Gnathochromis” record.',
    adultSizeAndFootprint: 'TF&A reports about 10–12 cm total length and recommends at least 55 US gal for a small group. A longer footprint with sand and rock piles is preferable.',
    originAndHabitat: 'Endemic to Lake Tanganyika. The species occupies sandy and rocky transitional habitat; additional fine-scale habitat data are still needed.',
    waterAndStability: 'TF&A reports 24–27°C and pH 7.8–9.0. Use stable, hard, alkaline freshwater typical of Tanganyika. GH, KH and TDS need independent species-specific confirmation and are not invented here.',
    flowOxygenSubstrate: 'Provide sand, rock piles and open swimming space, with strong biological filtration and good oxygenation. Avoid dirty water and sudden chemistry changes.',
    socialBehaviour: 'TF&A describes it as relatively peaceful for a Tanganyikan cichlid and recommends a small group of six or more. Males defend small spawning areas against rivals.',
    dietAndHealth: 'TF&A recommends a light, plant-rich diet. Use quality vegetable-based sinking foods with small invertebrate foods in moderation until a more detailed natural-diet study is checked. Feed modest portions and remove leftovers.',
    lifespanGrowthSourcing: 'TF&A estimates 6–10 years. Local trade availability and locality variants are not yet well documented.',
    breeding: 'Maternal mouthbrooder. Males defend small spawning spots. Exact clutch size, incubation period and fry diet require further research.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable in a spacious Tanganyika community with calm species occupying different habitat zones. Avoid aggressive species and crowded bottom territories.' },
    southAfricaLegal: '',
    unresolved: ['No independent specialist care profile was retrieved in this pass; core husbandry is currently based on TF&A and needs corroboration.', 'GH, KH, TDS, exact group size and adult footprint need further species-specific sources.', 'Breeding and fry-care details remain incomplete.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Gnathochromis pfefferi', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/gnathochromis/' },
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' }
    ]
  },
  'cyathopharynx-furcifer': {
    id: 'cyathopharynx-furcifer',
    status: 'research-incomplete',
    reviewedOn: '2027-01-01',
    identification: 'Featherfin Cichlid — Cyathopharynx furcifer (Boulenger, 1898), a large open-water and sand-zone Lake Tanganyika mouthbrooder. Males develop long pelvic-fin streamers and build spawning craters.',
    adultSizeAndFootprint: 'TF&A reports 15–20 cm total length for males; Seriously Fish reports up to 200 mm standard length. Specialist guidance recommends a base around 180 × 45 cm; treat it as a very large aquarium fish.',
    originAndHabitat: 'Endemic to Lake Tanganyika, in intermediate zones with scattered rocks and sandy bottoms. It uses open sand for display and spawning.',
    waterAndStability: 'Hard alkaline freshwater. Seriously Fish reports 24–27°C, pH 8.0–9.0 and GH 8–25 dGH. Keep water exceptionally clean and stable; poor water quality affects health and male colour development.',
    flowOxygenSubstrate: 'A broad soft-sand bed, scattered rock piles and large open swimming areas are essential. Strong biological filtration and high oxygenation are required; protect the sand area from digging or clutter.',
    socialBehaviour: 'Keep one male with several females, commonly three or four. Males are territorial around their crater and can damage rivals; avoid multiple males unless the aquarium is exceptionally large.',
    dietAndHealth: 'Small sinking omnivore foods and fine invertebrate foods are appropriate. TF&A suggests small meals several times daily. Avoid overfeeding and maintain excellent water quality.',
    lifespanGrowthSourcing: 'TF&A estimates 8–12 years. Males develop full adult colour only after reaching several centimetres and may take months to mature. Colour forms of Cyathopharynx species can hybridise and should not be mixed.',
    breeding: 'Maternal mouthbrooder. The male builds a large sand crater and displays; the female collects eggs and broods them. Exact incubation time and fry-release schedule need further confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a very large, mature Tanganyika aquarium with a long sand bed and calm compatible tankmates. Avoid fin-nipping fish, aggressive rivals and species that disrupt the spawning crater.' },
    southAfricaLegal: '',
    unresolved: ['Adult size values differ by measurement type; 200 mm standard length is the safer adult planning value.', 'Lifespan and fry timetable require additional confirmation.', 'Locality and colour-form identification should be documented to avoid hybridisation.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Featherfin Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/featherfin-cichlid/' },
      { label: 'Seriously Fish — Cyathopharynx furcifer', url: 'https://www.seriouslyfish.com/species/cyathopharynx-furcifer/' }
    ]
  },
  'neolamprologus-similis': {
    id: 'neolamprologus-similis',
    status: 'researched-draft',
    reviewedOn: '2027-01-02',
    identification: 'Similis Shell Dweller — Neolamprologus similis Büscher, 1992, a valid Lake Tanganyika lamprologine cichlid. Its head carries additional vertical bars behind and across the eye region; N. multifasciatus has dark body bars that do not extend onto the head. Older literature and trade labels may use Lamprologus similis. Type locality is the southwestern Congolese shore about 5 km south of Zongwe. Do not identify a fish from common name alone; check the head-bar pattern and retain locality only when documented.',
    adultSizeAndFootprint: 'Seriously Fish records 45 mm SL without sex separation. FishBase records up to 5.0 cm TL for male/unsexed fish and 3.5 cm TL for females; Tanganyika.si gives males up to about 5 cm TL and females about 4 cm TL, while AquaInfo gives 4–5 cm overall. Keep the SL and TL records separate; sources consistently describe adult males as larger, but no single universal size should be inferred. Seriously Fish gives 45 × 30 cm / about 40 L for a pair; Tanganyika.si recommends 60 L and AquaInfo a tank at least 60 cm long. For Aquarium Adventures, use 60 L or larger with a long, open sand footprint as the cautious starting point for a small colony. Tanganyika.si recommends 60 L and at least six juveniles to allow natural group formation; Seriously Fish gives about 40 L for a pair, not a growing colony. Add shells and floor area as the colony expands. This is a husbandry starting point, not a validated stocking formula or fixed maximum.',
    originAndHabitat: 'Endemic to Lake Tanganyika. The type locality is on the southwestern Congolese shore, about 5 km south of Zongwe. Tanganyika.si maps the central lake, from Cape Tembwe to Kapampa on the Congolese coast and Cape Kabogo to Ikola on the Tanzanian coast; FishBase describes the southern lake in the DRC and Tanzania. It is associated with extensive empty gastropod-shell beds, often around 10 m deep, but also occurs among rocky rubble deeper than 25 m and has been recorded to 45 m. It lives in colonies in both settings; shell beds are the characteristic aquarium-relevant habitat.',
    waterAndStability: 'Seriously Fish gives 24–27°C, pH 7.5–9.0 and GH 8–25 dGH. FishBase reports 23–28°C, pH 7.4–8.4 and hardness 7–30 dH; Fishipedia gives 23–27°C, pH 8–9 and GH 10–15 dGH. The practical overlap is about 24–27°C, pH 8.0–8.4 and GH 10–15 dGH, but this is a cross-source overlap, not a proven optimum. Tanganyika.si gives lake-wide conditions of 24–27°C, pH 8.3–9.2, GH 10–13 dGH and KH 16–19 dKH, with broader aquarium guidance of 25–26°C, pH 8.0–9.5, GH 8–20 dGH and KH 11–22 dKH. Use the lake-wide KH figures as general Tanganyika-system guidance, not a validated Similis-specific requirement. An earlier hobby-site KH 5–12 dKH and TDS 200–495 ppm listing is not independently corroborated and should not be presented as a target. Tanganyika.si reports conductivity, which is not interchangeable with TDS. No dependable species-specific TDS target was established. Keep water hard, alkaline, well buffered and stable; avoid abrupt changes.',
    flowOxygenSubstrate: 'Use a broad, open floor with fine sand and numerous empty snail shells, ideally at least one shell per fish plus spares. Partly bury shells so fish can adjust their entrances and positions. Tanganyika.si describes active sand-moving; Seriously Fish notes shell-dwelling relatives may dig less, so provide enough sand for natural rearrangement without assuming deep excavation. Stable rockwork can form a rear boundary or provide refuge, but secure it independently of loose sand. Maintain strong biological filtration, good oxygenation and gentle-to-moderate circulation; avoid exposing fry to filter intakes.',
    socialBehaviour: 'A colony-forming species with a strongly defended shell territory. Males court multiple females and exclude rival males; Seriously Fish recommends more females than males and spacing shells to reduce male conflict. Tanganyika.si recommends starting with at least six juveniles, with several males and females eventually occupying separate shells. Each fish uses a home shell and the colony\'s territories can remain close together, but individual shell defence is vigorous. A species-only aquarium best displays colony behaviour. In a larger Tanganyika setup, only consider tankmates that use a different zone and cannot swallow the fish; avoid large predators and other shell dwellers competing for the same floor.',
    dietAndHealth: 'A small benthic micropredator. FishBase stomach records include copepods, ostracods, insect larvae, algal strands and sand grains; Tanganyika.si identifies planktonic copepods and small invertebrates near shell entrances. Offer appropriately tiny sinking pellets or micro-granules, finely crushed quality foods, and small live/frozen foods such as Artemia nauplii, Cyclops and Daphnia. Feed small measured portions once or twice daily as a practical adult routine, adjusting to body condition. Offer food at more than one shell area so subordinate fish can feed; remove uneaten food before it collects in the sand or shells. The small mouth makes particle size important. Juveniles and free-swimming fry need several smaller feeds daily; suitable first foods include newly hatched Artemia and microworms. A pinched abdomen, declining body condition or fish repeatedly missing meals can indicate inadequate intake; uneaten food accumulating around shells, worsening water quality or persistently swollen bellies can indicate overfeeding or unsuitable food. These are general husbandry warning signs, not species-specific diagnoses. No measured adult ration or controlled feeding-frequency trial was found.',
    lifespanGrowthSourcing: 'No dependable species-specific captive lifespan or growth curve was located. A GCCA aquarist account describes slow juvenile growth and a personal observation of nine young at around four weeks, but this is an individual aquarium observation, not a species-wide growth benchmark. Do not substitute lifespan or growth figures from N. multifasciatus.',
    breeding: 'A shell-spawning substrate breeder. The female selects and may partly bury a shell, displays at its entrance, then enters to deposit eggs; the male releases sperm at or near the entrance, with fertilisation occurring inside. Seriously Fish reports that the male leaves after fertilisation and the female alone covers, fans and guards the eggs and fry. Eggs are reported to hatch at about 24 hours and fry become free-swimming around day 6–7; these timings are specialist aquarium guidance, not a controlled species-specific developmental study. AquaInfo reports up to about 30 eggs, but a typical clutch-size distribution is unavailable. Fry accept Artemia nauplii and microworm when free-swimming; provide appropriately fine foods and protect them from filtration and predatory tankmates. Young may remain near the shell/colony for some time.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best kept in a dedicated shell-dweller setup. Do not mix with Neolamprologus multifasciatus: a specialist aquarium account reports interbreeding, although direct species-specific experimental confirmation was not located; both defend the same shell-bed habitat. A peer-reviewed study documents introgressive hybridisation among several Lake Tanganyika shell-breeding cichlids generally, but does not prove a current aquarium cross between these two species. Avoid mixing shell-dwelling species as the safe default. Also avoid large predators and bottom-dwelling sand sifters. If tankmates are used, they must stay in a separate upper or open-water zone and be too small and peaceful to threaten the colony.' },
    southAfricaLegal: '',
    unresolved: ['No dependable species-specific captive lifespan or growth curve was located.', 'No validated colony stocking formula or minimum footprint beyond pair and general 60 L/60 cm recommendations was found.', 'Clutch-size distribution and developmental timing have limited independent species-specific evidence; the reported 24-hour hatch and day 6–7 free-swimming timetable is aquarium guidance.', 'No reliable species-specific KH or TDS target was found.'],
    sources: [
      { label: 'Seriously Fish — Neolamprologus similis profile', url: 'https://www.seriouslyfish.com/species/neolamprologus-similis' },
      { label: 'FishBase — Neolamprologus similis species summary and field guide', url: 'https://www.fishbase.se/summary/neolamprologus-similis.html' },
      { label: 'Tanganyika.si — Neolamprologus similis species and locality profile', url: 'https://tanganyika.si/Tanganjika/Neolamprologus/Neolamprologus%20similis/slides/Neolamprologus%20similis.html' },
      { label: 'Greater Chicago Cichlid Association — species and breeder account', url: 'https://www.gcca.net/art-pics/cichlid-profiles-list/tanganyikan-cichlids/114-neolamprologus-similis.html' },
      { label: 'AquaInfo — Neolamprologus similis', url: 'https://aquainfo.nl/en/article/neolamprologus-similis/' },
      { label: 'Fishipedia — Neolamprologus similis', url: 'https://www.fishi-pedia.com/fishes/neolamprologus-similis' },
      { label: 'Atlarium — Neolamprologus similis care database (KH/TDS values not independently corroborated)', url: 'https://atlarium.bio/en/catalog/fish/neolamprologus-similis' },
      { label: 'Mating and Parental Care in Lake Tanganyika’s Cichlids — shell-breeding review', url: 'https://asi.onlinelibrary.wiley.com/doi/full/10.4061/2011/470875' },
      { label: 'Koblmüller et al. (2007) — Reticulate phylogeny and introgressive hybridisation among Lake Tanganyika shell-breeding cichlids', url: 'https://link.springer.com/article/10.1186/1471-2148-7-7' },
      { label: 'WetWebMedia — Shell dwellers: husbandry and reported N. multifasciatus / N. similis interbreeding', url: 'https://www.wetwebmedia.com/ca/volume_7/volume_7_1/shell_dwell.html' },
      { label: 'sera — Shell-dwelling cichlids: aggression and separating species', url: 'https://www.sera.de/en/service/faq/faq-detail/shell-dwelling-cichlids-have-become-more-aggressive/' }
    ]
  },
  'lamprologus-ocellatus': {
    id: 'lamprologus-ocellatus',
    status: 'researched-draft',
    reviewedOn: '2027-01-02',
    identification: 'Ocellated Shell Dweller — currently listed as Neolamprologus ocellatus by Seriously Fish (2025 revision), historically and still widely published as Lamprologus ocellatus. Retain the existing catalogue ID lamprologus-ocellatus and treat the two genus combinations as the same species, not duplicate entries. Gold and blue aquarium colour forms are not separate species. Distinguish it from L. brevis by the lack of vertical flank bars; the rounded caudal fin and shell-burying behaviour are additional useful field characters. Do not assign a collection-point form without locality evidence.',
    adultSizeAndFootprint: 'Seriously Fish records up to 60 mm SL without sex separation. Tanganyika.si locality profiles report males commonly around 5 cm and rarely above 6 cm TL, with females around 4 cm TL (approximately 75% of male length). A 1994 laboratory study measured sexually mature males at a median 3.4 cm SL (quartiles 3.3–3.5 cm) and females at 2.75 cm SL (2.6–2.9 cm); this is a study sample, not a species-wide maximum. Practical Fishkeeping gives about 5.8 cm without specifying measurement basis. Keep SL and TL separate; the available evidence supports larger males but shows population and measurement-context variation. Seriously Fish gives 45 × 30 cm / about 40 L for a pair or one male with two or three females, and says colonies need more space. TropicalFreshwaterFish gives 50 cm / about 38 L, but this is a low-end hobby recommendation. Aquarium Co-Op advises approximately 76 L or more; Practical Fishkeeping describes a 120 cm footprint for a dozen-plus colony. For Aquarium Adventures, use at least 76 L with a long, open sand footprint as a cautious starting point for a small harem group; a male with two or three females is the conservative group structure described by Seriously Fish. Provide several separated shell sites and additional buried shells, because the male and females defend overlapping but distinct territories. A larger colony needs substantially more floor area; the 120 cm dozen-fish example is an experienced setup, not a universal stocking formula.',
    originAndHabitat: 'Endemic to Lake Tanganyika and widely distributed around most of the lake, but absent from the Congolese western shoreline between Kalemie and Moliro where L. speciosus and L. stappersi occupy a similar niche. It favours shallow sandy or muddy shell beds with low shell density, often about one to five shells per square metre. Empty Neothauma shells are buried so that only the opening remains exposed; fish may rapidly bury themselves in fine sediment when shells are unavailable. Historical expedition material records shell-rich muddy habitat to about 35 m. Each adult occupies a shell and males maintain territories containing several additional buried shells.',
    waterAndStability: 'Seriously Fish gives 23–27°C, pH 7.5–9.0 and GH 10–25 dGH. Practical Fishkeeping gives 23–26°C, pH 7.8–9.0 and hardness 15–25 dH; TropicalFreshwaterFish gives 23–27°C, pH 7.5–9.0 and hardness 8–22 dH. The shared practical overlap is approximately 23–26°C, pH 7.8–9.0 and GH 15–22 dGH; this is not a measured physiological optimum. Tanganyika.si gives lake-wide aquarium guidance of 25–26°C, pH 8.0–9.5, GH 8–20 dGH and KH 11–22 dKH, with natural lake values of 24–27°C, pH 8.3–9.2, GH 10–13 dGH and KH 16–19 dKH. For routine aquarium care, aim near 25–26°C and keep pH stably alkaline, around 8.0–9.0, with hard, buffered water; do not chase a narrow number at the expense of stability. KH is a lake-wide Tanganyika reference, not an Ocellatus-specific measured requirement. Conductivity figures must not be relabelled as TDS. No dependable species-specific KH or TDS target was established.',
    flowOxygenSubstrate: 'Provide a broad open sand bed, ideally fine sand deep enough for the fish to bury shells and form funnels around shell entrances. Use more shells than fish; each adult needs a home shell and dominant males may bury additional shells for prospective females or to deny competitors. Place stable rockwork behind or around the shell zone to break sightlines without reducing the open floor area. Maintain strong biological filtration, good oxygenation and gentle-to-moderate flow; keep the aquarium covered and protect fry from filter intakes.',
    socialBehaviour: 'Highly territorial despite its small size. Males may defend a sandy territory of roughly one square metre containing their own shell and several buried shells; they can control access by prospective females. A male may maintain a harem of up to about four females, but females are themselves aggressive and may resist additional females or evict nearby rivals. A bonded pair can also occur. Provide separated shell sites and more shells than fish; do not assume a large colony will be peaceful. Suitable tankmates, only in a sufficiently large aquarium, are small Tanganyika species using rock or open-water zones; avoid large predators and other shell dwellers competing for the same bottom territory.',
    dietAndHealth: 'Carnivorous micro-predator. Wild foods include chironomid larvae, small crustaceans such as shrimp and drifting zooplankton. In aquaria, use small live or frozen mosquito larvae, Artemia, Daphnia, Cyclops and other appropriately sized crustaceans; quality small sinking pellets or flakes may be accepted but should not displace a varied meaty diet. Feed modest, measured portions once or twice daily as a practical adult routine, adjusting to body condition and ensuring all females and subordinate fish get access. Distribute food across the shell territory and remove uneaten food before it settles into the sand. Free-swimming fry need several small feeds daily, especially newly hatched Artemia nauplii or microworm. A pinched abdomen, declining body condition or fish repeatedly missing meals can indicate inadequate intake; uneaten food accumulating around shells, worsening water quality or persistently swollen bellies can indicate overfeeding or unsuitable food. These are general husbandry warning signs, not species-specific diagnoses. No measured adult ration or controlled feeding-frequency study was located.',
    lifespanGrowthSourcing: 'No dependable controlled captive lifespan or growth curve was found. LiveAquaria describes slow growth and maturity taking a few years, but this is retailer husbandry information rather than a controlled growth study. Do not convert this into a fixed maturity age or lifespan claim.',
    breeding: 'Obligate shell-brooding substrate spawner. The female attracts the male to her chosen shell and deposits eggs along its inner whorl; the male fertilises from inside or at the shell entrance if he is too large to enter. Seriously Fish reports the male leaves after fertilisation and the female alone fans, guards and defends the brood. Tanganyika.si gives a clutch of about 10–20 eggs, hatching after roughly three days; Seriously Fish reports free-swimming around day 10. A 2024 experimental study found mothers keep young inside the shell until about day 9 after egg laying, supporting a protected in-shell development phase rather than early open-water emergence. Once emerging, fry remain near the shell and are aggressively defended; juveniles may occupy smaller shells in the male territory for more than two months. First foods include Artemia nauplii and microworm; fine crushed foods can supplement. The female may evict older juveniles as later broods arrive.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best as a pair in a shell-dweller aquarium. Do not mix with other shell-dwelling cichlids in a standard aquarium: they compete for the same limited shell and sand territories, and peer-reviewed research documents hybridisation among several Tanganyika shell-breeding species generally. That research does not establish a specific Ocellatus cross with the other three species audited here. May coexist with suitably small, peaceful fish using a separate open-water or rock zone in a sufficiently large Tanganyika tank; avoid large predators and aggressive colony-forming rock dwellers.' },
    southAfricaLegal: '',
    unresolved: ['No reliable female maximum in a comparable SL/TL measurement series.', 'No validated colony stocking formula; tank recommendations range from small pair setups to 120 cm long colonies.', 'No controlled captive lifespan or growth curve.', 'No dependable species-specific KH or TDS target.'],
    sources: [
      { label: 'Seriously Fish — Neolamprologus ocellatus profile and 2025 genus transfer', url: 'https://www.seriouslyfish.com/species/neolamprologus-ocellatus' },
      { label: 'Tanganyika.si — Lamprologus ocellatus locality and breeding profile', url: 'https://tanganyika.si/Tanganjika/Lamprologus/Lamprologus%20ocellatus/slides/Lamprologus%20ocellatus%21%20%27Gold%27.html' },
      { label: 'Practical Fishkeeping — Meet the shell dwellers', url: 'https://www.practicalfishkeeping.co.uk/features/articles/2017/6/7/meet-the-shell-dwellers' },
      { label: 'TropicalFreshwaterFish — Ocellated Shell-dweller', url: 'https://tropicalfreshwaterfish.com/species/Lamprologus_ocellatus.html' },
      { label: 'Aquarium Co-Op — Shell dweller care and breeding', url: 'https://www.aquariumcoop.com/blogs/aquarium/shell-dwellers' },
      { label: 'TFH Magazine — The tiny titan of Lake Tanganyika', url: 'https://www.tfhmagazine.com/articles/freshwater/the-tiny-titan-of-lake-tanganyika-lamprologus-ocellatus-full-article' },
      { label: 'Walter & Trillmich (1994) — Female aggression and male peace-keeping in Lamprologus ocellatus, Behavioral Ecology and Sociobiology', url: 'https://doi.org/10.1007/BF00164181' },
      { label: 'Intrinsic timing of brood care in shell-dwelling cichlids (2024)', url: 'https://www.sciencedirect.com/science/article/pii/S0960982224016889' },
      { label: 'Mating and Parental Care in Lake Tanganyika’s Cichlids (2011)', url: 'https://asi.onlinelibrary.wiley.com/doi/full/10.4061/2011/470875' },
      { label: 'Koblmüller et al. (2007) — Reticulate phylogeny and introgressive hybridisation among Lake Tanganyika shell-breeding cichlids', url: 'https://link.springer.com/article/10.1186/1471-2148-7-7' },
      { label: 'sera — Shell-dwelling cichlids: aggression and separating species', url: 'https://www.sera.de/en/service/faq/faq-detail/shell-dwelling-cichlids-have-become-more-aggressive/' }
    ]
  },
  'lamprologus-brevis': {
    id: 'lamprologus-brevis',
    status: 'researched-draft',
    reviewedOn: '2027-01-02',
    identification: 'Brevis Shell Dweller — Neolamprologus brevis Boulenger, 1899 in current Seriously Fish and Tanganyika.si usage; historically and still widely called Lamprologus brevis. Retain the existing catalogue ID lamprologus-brevis; these are genus combinations of the same species, not separate records. It is a stocky, blunt-faced shell dweller with vertical flank bars, distinguishing it from the unbarred L. ocellatus. \'Sunspot\', \'Katabe\', \'Sambia\', \'Ikola\' and \'Congo\' labels may refer to colour/locality forms; do not treat them as separate species or infer locality from appearance.',
    adultSizeAndFootprint: 'Seriously Fish records up to 60 mm SL without sex separation. A field study measured N. brevis across different habitats: in sandy-bottom populations, male means were 40.1–45.5 mm SL depending on maturity and females averaged about 35.5–35.7 mm SL; in rocky midwater aggregations, floating males averaged 60.4 mm SL while females averaged 40.9 mm SL. These are habitat-specific sample means, not maximum sizes or aquarium targets. Tanganyika.si gives males up to about 5 cm TL and females rarely above 4 cm TL. Males are larger, but size varies markedly with habitat and male social role; keep SL and TL separate. Seriously Fish gives 45 × 30 cm / about 40 L for a pair; Tanganyika.si recommends 60 L for a pair; Aquarium Co-Op recommends approximately 76 L or more, preferably a long tank. These are differing hobby-care recommendations, not a controlled minimum. For Aquarium Adventures, use 76 L with a long, open sand footprint (around 60 cm or longer where possible) as a conservative pair recommendation, while recognising that Seriously Fish publishes a smaller 40 L pair minimum and Tanganyika.si recommends 60 L. The pair should share one suitably sized shell, with additional shells available as alternatives; separate neighbouring pairs with enough open sand to defend their own shell patch. Do not treat this pair recommendation as a colony allowance: colonies need substantially more floor area, and no validated colony stocking formula was found.',
    originAndHabitat: 'Endemic and widespread throughout Lake Tanganyika. Type locality is Albertville/Mtoa on the Congolese shore. It is typically associated with sandy or muddy bottoms where empty snail shells are scattered and relatively scarce, generally deeper than 5 m and recorded to about 40 m; it occurs less often on dense shell beds, with some localities supporting unusual dense aggregations. It also occurs in rocky habitats where shell patches may be formed by other cichlids. Pairs hover above their shared shell and feed on drifting zooplankton.',
    waterAndStability: 'Seriously Fish gives 23–27°C, pH 7.5–9.0 and GH 8–25 dGH. A French species profile gives 22–26°C, pH 8.0–9.2 and GH 12–19 dGH; Aquarium Co-Op gives a broad shell-dweller range of 24–27°C, pH 7.5–9.0 and GH at least 8 dGH. The practical overlap of the species-specific sources is approximately 24–26°C, pH 8.0–9.0 and GH 12–19 dGH, but this is a source overlap rather than a proven physiological optimum. Tanganyika.si gives lake-wide aquarium guidance of 25–26°C, pH 8.0–9.5, GH 8–20 dGH and KH 11–22 dKH, with natural lake values of 24–27°C, pH 8.3–9.2, GH 10–13 dGH and KH 16–19 dKH. Aim near 25–26°C with stable alkaline, mineral-rich water; the broader species tolerance ranges allow some variation. KH values are general Tanganyika-system guidance, not a Brevis-specific measured requirement. Conductivity is not interchangeable with TDS. No dependable species-specific TDS target was found.',
    flowOxygenSubstrate: 'Provide fine sand deep enough for digging and shell burial, with open floor space and one suitably sized snail shell per pair. Neothauma shells are used in the lake; suitable larger local snail shells may work in aquaria. Space shell sites so neighbouring pairs can maintain territories. Use stable rockwork only as a secondary boundary or refuge, not as a replacement for the sand-and-shell zone. Maintain strong biological filtration, good oxygenation and gentle-to-moderate circulation; cover the aquarium and protect fry from filter intakes.',
    socialBehaviour: 'Unlike many shell dwellers, a bonded male and female commonly share one shell. This is associated with habitats where shells are relatively scarce. The pair defends a small area around its shell vigorously; Seriously Fish reports territories usually no more than about 15 cm across. Usually best kept as a compatible pair rather than forcing a harem or dense colony. In a larger Tanganyika aquarium, choose only small tankmates using a different zone; avoid large predators and other bottom-dwelling shell defenders. Reports differ on whether both parents or mainly the female provide direct brood care, so the app keeps that distinction in the breeding section.',
    dietAndHealth: 'A small carnivorous plankton feeder. In the wild, pairs hover about 10–20 cm above their shell and take drifting zooplankton. Aquarium foods include small live/frozen Cyclops, Artemia, Daphnia and other tiny crustaceans/invertebrates, plus fine granules and quality flakes accepted by some fish. Offer small, measured portions once or twice daily as a practical adult routine, adjust to body condition and make sure both members of the pair can feed. Place food where it reaches the pair’s shell territory and remove leftovers before they collect in the sand. Free-swimming fry need several small feeds daily; newly hatched Artemia nauplii and microworm are suitable first foods. A pinched abdomen, declining body condition or fish repeatedly missing meals can indicate inadequate intake; uneaten food accumulating around the shell, worsening water quality or persistently swollen bellies can indicate overfeeding or unsuitable food. These are general husbandry warning signs, not species-specific diagnoses. No measured adult ration or controlled feeding-frequency study was found.',
    lifespanGrowthSourcing: 'No reliable species-specific captive lifespan or controlled growth curve was found. Males are slightly larger at all growth stages in Tanganyika.si observations, but the magnitude varies by population and the available sources do not establish a universal sex-specific growth curve.',
    breeding: 'A shell-spawning substrate breeder and usually serially monogamous pair. The male and female typically share the same shell, an unusual arrangement among Tanganyikan shell dwellers. The female deposits eggs inside the shell and the male fertilises them. For direct brood care, the strongest species-specific account (Seriously Fish) describes the male leaving after fertilisation while the female covers and fans the eggs and guards the fry. A 2012 field study found brood-caring females in shell patches, but did not demonstrate direct male care. NVC and Aquarium Glaser describe both parents guarding or caring for the brood; these aquarium observations do not clearly distinguish direct egg/fry care from defence of the shared territory. Therefore AA should describe female direct care as the best-supported account, note that some hobby reports describe both parents guarding, and avoid presenting paternal fanning or feeding as established. A reliable species-specific clutch-size range and incubation/free-swimming timetable were not established in the sources reviewed. Fry accept Artemia nauplii and finely crushed flake; provide small foods and protect them from filtration and predation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best as a bonded pair in a shell-focused Tanganyika aquarium. Do not mix with other shell-dwelling cichlids in a standard aquarium: they compete for the same limited shell and sand territories, and peer-reviewed research documents hybridisation among several Tanganyika shell-breeding species generally. That research does not establish a specific Brevis cross with the other three species audited here. In a sufficiently large Tanganyika tank, only consider suitably small, peaceful fish using a separate rock or open-water zone; avoid large predators and aggressive colony-forming rock dwellers.' },
    southAfricaLegal: '',
    unresolved: ['No reliable species-specific KH or TDS target.', 'No validated colony footprint or stocking formula beyond pair recommendations.', 'No dependable clutch-size distribution, incubation timetable or free-swimming schedule from independent species-specific sources.', 'Direct parental-care roles differ between specialist aquarium accounts and need stronger species-specific field confirmation.', 'No controlled captive lifespan or growth curve.'],
    sources: [
      { label: 'Seriously Fish — Neolamprologus brevis profile', url: 'https://www.seriouslyfish.com/species/neolamprologus-brevis/' },
      { label: 'Tanganyika.si — Neolamprologus brevis locality and pair profile', url: 'https://www.tanganyika.si/Tanganjika/Neolamprologus/Neolamprologus%20brevis/slides/Neolamprologus%20brevis%21%20%27Congo%27.html' },
      { label: 'NVC — Lamprologus brevis species account', url: 'https://www.nvcweb.nl/visbeschrijvingen/tanganjika/lamprologus-brevis-boulenger-1899' },
      { label: 'Aquarium Co-Op — Shell dweller care and breeding', url: 'https://www.aquariumcoop.com/blogs/aquarium/shell-dwellers' },
      { label: 'Aquarium Glaser — Lamprologus brevis', url: 'https://www.aquariumglaser.de/en/25-perchlike-fishes/lamprologus-brevis-2/' },
      { label: 'Alternative Reproductive Tactics in the Shell-Brooding Lake Tanganyika Cichlid Neolamprologus brevis (2012)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3408672/' },
      { label: 'Mating and Parental Care in Lake Tanganyika’s Cichlids (2011)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3142683/' },
      { label: 'Neolamprologus brevis species profile — Aquariophilie.org', url: 'https://www.aquariophilie.org/fiches-poissons/neolamprologus-brevis-10407.html' },
      { label: 'Koblmüller et al. (2007) — Reticulate phylogeny and introgressive hybridisation among Lake Tanganyika shell-breeding cichlids', url: 'https://link.springer.com/article/10.1186/1471-2148-7-7' },
      { label: 'sera — Shell-dwelling cichlids: aggression and separating species', url: 'https://www.sera.de/en/service/faq/faq-detail/shell-dwelling-cichlids-have-become-more-aggressive/' }
    ]
  }
};


const TFA_TANGANYIKA_APPLIED_NOTES = [
  "Lake Tanganyika cichlids need stable, hard, alkaline freshwater, but retain each species' own temperature, pH and hardness range rather than substituting a family-wide range.",
  "Build the aquarium around habitat zones: shell beds for shell dwellers, narrow caves and rock piles for lamprologines, open sand for sand sifters, and open swimming lanes for mouthbrooders. Secure heavy rocks before adding substrate.",
  "Use strong biological filtration, high oxygenation and low nitrate. These fish are sensitive to deteriorating water quality and abrupt chemistry changes; match replacement water carefully.",
  "Feeding is guild-specific: Eretmodus is a specialised algae/biofilm grazer; shell dwellers and many cave species take small crustaceans and insect larvae; Altolamprologus are crevice predators; sand sifters take small invertebrates from fine sand.",
  "Breeding methods differ. Lamprologines commonly spawn in caves or shells with parental care, while Callochromis and Cyathopharynx are mouthbrooders. Do not apply one breeding method to every Tanganyika cichlid.",
  "Compatibility depends on territory and feeding zone, not just shared water. Predatory species can eat small fish and fry; shell dwellers defend their shell patch; sand sifters compete for floor space; territorial cave species may hybridise with close relatives."
];
for (const profile of Object.values(FRESHWATER_FISH_RESEARCH_BATCH_33)) {
  profile.appliedResearchNotes = [{
    section: "Tropical Fish & Aquariums — Lake Tanganyika comparison",
    notes: TFA_TANGANYIKA_APPLIED_NOTES
  }];
}
