import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const notes = (sections: string[][]): { section: string; notes: string[] }[] => [
  '1. Fish identification','2. Physical characteristics','3. Aquarium size and environment','4. Water parameters',
  '5. Substrate and aquarium layout','6. Feeding and nutrition','7. Behaviour and temperament',
  '8. Tankmates and compatibility','9. Breeding and reproduction','10. Health and common problems',
  '11. Special considerations','12. Overall care assessment'
].map((section, i) => ({ section, notes: sections[i] || [] }));

const profile = (data: Omit<Draft, 'status'>): Draft => ({ status: 'research-incomplete', ...data });

export const FRESHWATER_FISH_RESEARCH_BATCH_34: Record<string, Draft> = {
  'altolamprologus-calvus': profile({
    id: 'altolamprologus-calvus', reviewedOn: '2027-01-01',
    identification: 'Calvus Cichlid — Altolamprologus calvus (Poll, 1978), family Cichlidae. Endemic to Lake Tanganyika and restricted to rocky shore habitats. Several geographic colour forms are traded; retain locality information and do not create separate species records for colour forms.',
    adultSizeAndFootprint: 'Seriously Fish reports up to about 138 mm standard length. A pair can be maintained on a base around 91 × 46 cm, while a community aquarium should be larger. Growth is slow; plan for the adult rather than the small juvenile commonly sold. No dependable sex-specific size difference is used in this profile.',
    originAndHabitat: 'Lake Tanganyika, southern shoreline and rocky habitats around shores and islands. Adults use rock crevices and rubble as cover and hunting sites.',
    waterAndStability: 'Seriously Fish reports 24–27°C, pH 7.5–9.0 and 8–20 dGH; TF&A gives 24–27°C and pH 7.8–9.0. A practical overlap is 24–27°C and pH 7.8–9.0. KH and TDS are not established. Keep hard, alkaline water stable and nitrate low.',
    flowOxygenSubstrate: 'Build a Tanganyika rocky biotope with stable rock piles, narrow crevices and caves over sand. Secure rocks before adding substrate. Provide good biological filtration and oxygenation.',
    socialBehaviour: 'Predatory but not necessarily highly aggressive toward fish too large to swallow. A single pair or a male with several females is described; provide separate crevices and avoid overcrowding. Different locality forms should not be mixed for breeding.',
    dietAndHealth: 'Carnivorous micropredator taking small crustaceans, invertebrates, eggs and fry. Offer suitable sinking carnivore pellets with frozen/live crustacean foods. Avoid feeder fish and ensure slow individuals receive food.',
    lifespanGrowthSourcing: 'A dependable captive lifespan and growth curve were not confirmed in this pass. Wild fish can be sensitive to abrupt water-chemistry changes. Preserve locality and breeder provenance for colour forms.',
    breeding: 'Cave/crevice substrate spawner with parental care; not a mouthbrooder. The female deposits eggs in a narrow shelter and the pair guards the site. Exact clutch size, incubation and fry schedule remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with robust Lake Tanganyika tankmates too large to swallow and with compatible habitat needs. Small fish, fry and shrimplets are prey; avoid shell-dweller colonies and other prey-sized bottom species.' },
    southAfricaLegal: '',
    unresolved: ['Confirm locality-specific colour-form identities and breeding isolation requirements.', 'Verify reliable captive lifespan and growth curve.', 'Species-specific KH and TDS remain unknown.', 'Confirm clutch size, incubation duration and fry first-food schedule.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Calvus Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/calvus-cichlid/' },
      { label: 'Seriously Fish — Altolamprologus calvus', url: 'https://www.seriouslyfish.com/species/altolamprologus-calvus/' }
    ],
    appliedResearchNotes: notes([
      ['Keep Altolamprologus calvus separate from A. compressiceps. Body profile, locality distribution and pattern differ; do not merge their trade forms.'],
      ['Maximum standard length is reported around 138 mm. Do not display unsupported male/female size differences.'],
      ['Plan a pair or small harem around a substantial rocky footprint; the specialist community recommendation is larger than the smallest trade minimum.'],
      ['Use 24–27°C and pH 7.8–9.0 as the overlap of the reviewed species-specific sources. GH guidance varies; 8–20 dGH is reported by Seriously Fish. KH/TDS remain unverified.'],
      ['Use stable, secured rockwork with narrow crevices over sand; protect against rock collapse when fish dig.'],
      ['Feed small sinking carnivore foods and suitable crustaceans/invertebrates. No exact measured ration is established; monitor intake and remove leftovers.'],
      ['A crevice-hunting micropredator; it may take eggs, fry and small fish but is not assumed to attack fish too large to swallow.'],
      ['Avoid shell-dweller colonies, shrimplets and small bottom-dwellers; compatible tankmates must share hard alkaline water and be too large to prey upon.'],
      ['Cave/crevice substrate spawning with parental care. It is not a mouthbrooder; detailed clutch and fry timings remain unverified.'],
      ['Maintain very clean, stable water; abrupt chemistry shifts are a known concern for wild fish. Quarantine new arrivals and monitor feeding.'],
      ['Keep locality forms separate when breeding; trade names are not additional species.'],
      ['Conditional specialist species; do not treat this profile as approval for a small community aquarium.']
    ])
  }),
  'altolamprologus-compressiceps': profile({
    id: 'altolamprologus-compressiceps', reviewedOn: '2027-01-01',
    identification: 'Compressiceps Cichlid — Altolamprologus compressiceps (Boulenger, 1898), family Cichlidae. Endemic to Lake Tanganyika. Trade names such as Gold Head, Red Fin/Kagunga, Kigoma and Mandarin refer to colour/locality forms, not separate species. Sumbu shell forms are reported as a smaller population form.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 125 mm standard length and a minimum base around 120 × 45 cm. TF&A reports males around 13–14 cm and a 40 US gallon pair setup. Use the larger specialist footprint for long-term adult planning; no single adult-size estimate should be inferred from a dwarf shell form.',
    originAndHabitat: 'Lake Tanganyika, widely distributed along rocky rubble, boulder slopes and crevices. Fish move along rock surfaces and enter narrow cracks to hunt small prey.',
    waterAndStability: 'Seriously Fish reports 24–28°C, pH 8.0–9.0 and 7–25 dGH; TF&A gives 24–27°C and pH 7.8–9.0. A practical overlap is 24–27°C and pH 8.0–9.0. KH/TDS are not established.',
    flowOxygenSubstrate: 'Provide a sandy substrate and extensive stable rockwork with narrow vertical gaps and caves. Place heavy rocks on the aquarium base before adding sand. Use strong biological filtration and good oxygenation.',
    socialBehaviour: 'Generally calm toward fish it cannot swallow, but predatory toward fry, eggs and small fish. A pair or a male with several females is possible with enough separate crevices. Avoid small tankmates and diet-incompatible algae grazers.',
    dietAndHealth: 'Carnivore specialising in small shrimp, other crustaceans, insect larvae, eggs and fry. Use sinking carnivore pellets and varied frozen/live invertebrate foods. Do not rely on feeder fish.',
    lifespanGrowthSourcing: 'TF&A estimates 10–12 years; reliable growth curves remain limited. Locality forms are common in trade and may be mislabelled. Record source locality and avoid mixing lines when breeding.',
    breeding: 'Crevice spawner, not a mouthbrooder. The female deposits eggs deep inside a narrow crack or, in some dwarf forms, a shell; she guards the eggs while the male defends outside. Detailed clutch size and fry timing vary by source and need further confirmation.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a large, carefully planned Tanganyika community with robust fish too large to swallow. Avoid shell-dweller fry, small fish, shrimp and plant-led Tropheus/Eretmodus groups.' },
    southAfricaLegal: '',
    unresolved: ['Confirm which Sumbu shell trade fish represent the smaller form and avoid assuming every seller uses the label consistently.', 'Verify captive lifespan and growth across localities.', 'Species-specific KH and TDS are unknown.', 'Confirm exact clutch-size and fry-development ranges from additional breeding observations.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Compressiceps Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/compressiceps/' },
      { label: 'Seriously Fish — Altolamprologus compressiceps', url: 'https://www.seriouslyfish.com/species/altolamprologus-compressiceps/' }
    ],
    appliedResearchNotes: notes([
      ['Keep A. compressiceps distinct from A. calvus. Preserve locality labels as aliases or provenance, not species records.'],
      ['Seriously Fish reports 125 mm standard length. Some dwarf Sumbu shell forms are smaller; do not apply dwarf-form size to standard fish.'],
      ['Use a long rocky footprint; 120 × 45 cm is the specialist base recommendation retained for adult planning.'],
      ['Use the 24–27°C and pH 8.0–9.0 overlap. GH sources span 7–25 dGH; no dependable KH/TDS target was established.'],
      ['Build stable narrow crevices and caves over sand. Keep rocks secure before adding substrate.'],
      ['Carnivorous diet: sinking carnivore pellets plus varied shrimp, crustacean and insect foods. Slow deliberate feeding means food must reach the rockwork.'],
      ['Calm toward fish it cannot swallow, but hunts prey in cracks and crevices.'],
      ['Small fish, shell-dweller fry and shrimp are at risk. Do not pair with plant-led grazers if the feeding needs conflict.'],
      ['Female lays eggs inside a crack; male guards outside. This is a crevice-spawning substrate breeder, not a mouthbrooder.'],
      ['Maintain high water quality and avoid injury from stiff dorsal spines during capture; use a container or soft net.'],
      ['Keep locality forms separate when breeding; colour names are inconsistent trade labels.'],
      ['Conditional specialist species; do not use the smallest trade tank estimate as a universal minimum.']
    ])
  }),
  'neolamprologus-tretocephalus': profile({
    id: 'neolamprologus-tretocephalus', reviewedOn: '2027-01-01',
    identification: 'Five-bar Cichlid — Neolamprologus tretocephalus, family Cichlidae. Endemic to Lake Tanganyika. It has five dark vertical bars; distinguish it from the similar N. sexfasciatus, which has six.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 150 mm standard length and recommends a 120 × 30 cm base for a mated pair. TF&A gives a typical captive adult length around 10–13 cm and a 55 US gallon minimum. Use a spacious long aquarium with secure rockwork.',
    originAndHabitat: 'Lake Tanganyika, in relatively shallow rocky areas and intermediate zones with scattered rocks over sandy bottoms.',
    waterAndStability: 'Seriously Fish reports 23–27°C, pH 7.5–9.0 and 8–25 dGH; TF&A gives 24–27°C and pH 7.8–9.0. Use the overlap 24–27°C and pH 7.8–9.0. KH/TDS are not established.',
    flowOxygenSubstrate: 'Provide sand, extensive stable rock piles with caves and open swimming areas. Efficient filtration is important because the species eats meaty foods and produces substantial waste.',
    socialBehaviour: 'Aggressive and territorial, especially when breeding. Keep a compatible pair rather than a group of conspecific adults. The male may become intolerant of the female between spawns, so multiple hiding places are essential.',
    dietAndHealth: 'Carnivorous/omnivorous predator; offer quality sinking cichlid pellets and varied meaty live/frozen foods. Avoid relying on feeder fish. Remove uneaten food quickly and maintain high filtration capacity.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not established in this pass. Verify the five-bar identity rather than relying on trade name alone; distinguish from six-barred N. sexfasciatus.',
    breeding: 'Cave/substrate spawner. The female lays eggs on the cave floor and tends them while the male guards the surrounding territory. Fry are relatively large and can take newly hatched brine shrimp after becoming free-swimming; exact timing remains to be confirmed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best treated as a species-focused or carefully selected Tanganyika setup. It is too aggressive for a general peaceful community and may attack similar rock-dwelling cichlids, especially during breeding.' },
    southAfricaLegal: '',
    unresolved: ['Confirm lifespan and long-term growth data.', 'Verify pair-management and between-spawn aggression across captive setups.', 'Confirm detailed clutch and incubation ranges.', 'Species-specific KH/TDS remain unknown.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Five-bar Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/neolamprologus-tretocephalus/' },
      { label: 'Seriously Fish — Neolamprologus tretocephalus', url: 'https://www.seriouslyfish.com/species/neolamprologus-tretocephalus/' }
    ],
    appliedResearchNotes: notes([
      ['Five dark flank bars distinguish N. tretocephalus from the six-barred N. sexfasciatus. Keep the two species separate.'],
      ['Seriously Fish reports up to 150 mm standard length; do not substitute the smaller captive typical length for maximum adult planning.'],
      ['Use a long aquarium with caves and open areas; the 120 × 30 cm base is a pair starting footprint, not a general community allowance.'],
      ['Use 24–27°C and pH 7.8–9.0 as the overlap. GH 8–25 dGH is reported by Seriously Fish; KH/TDS remain unknown.'],
      ['Arrange stable rocks over sand with multiple refuges and efficient filtration.'],
      ['Offer sinking cichlid pellets and varied meaty foods; feed modestly and remove leftovers promptly.'],
      ['Strongly territorial, especially around a cave and during spawning. Pair management is important.'],
      ['Avoid peaceful small community fish and similarly territorial cave dwellers; compatibility needs a specific tank plan.'],
      ['Cave/substrate spawner with female egg care and male territory defence; fry can accept small live foods when free-swimming.'],
      ['High waste production and breeding aggression are key management risks.'],
      ['Keep one compatible pair and do not mix with N. sexfasciatus based on superficial resemblance.'],
      ['Conditional; not a general peaceful community cichlid.']
    ])
  }),
  'cyathopharynx-furcifer': profile({
    id: 'cyathopharynx-furcifer', reviewedOn: '2027-01-01',
    identification: 'Featherfin Cichlid — Cyathopharynx furcifer, family Cichlidae. Endemic to Lake Tanganyika and associated with intermediate zones of scattered rock and sand. Keep distinct from other Cyathopharynx species and preserve geographic colour-form identity.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 200 mm standard length and a minimum base of 180 × 45 cm (about 365 L). TF&A reports 15–20 cm and 75 US gallons. The larger specialist footprint is retained for adult planning.',
    originAndHabitat: 'Lake Tanganyika, over sandy bottoms with scattered rock piles. Males excavate broad sand craters used for display and spawning.',
    waterAndStability: 'Both TF&A and Seriously Fish report 24–27°C and pH 8.0–9.0. Seriously Fish gives 8–25 dGH. KH/TDS are not established. This is a demanding fish requiring stable, clean, well-oxygenated water.',
    flowOxygenSubstrate: 'A very large mature aquarium with broad open areas of soft sand, scattered stable rock piles and excellent biological filtration. Do not crowd the floor with dense rockwork.',
    socialBehaviour: 'Relatively boisterous and needs space. Males establish sand-crater display sites; one male with several females is commonly suggested. A fish kept under dominant pressure may become withdrawn and lose colour.',
    dietAndHealth: 'Vegetable matter should be the dietary basis. Offer spirulina foods, natural nori without additives and suitable blanched vegetables. Avoid high-protein meaty foods as a staple.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not confirmed. It is considered delicate and requires a mature system. Keep Cyathopharynx species and locality colour forms separate to reduce hybridisation risk.',
    breeding: 'Maternal mouthbrooder. Males dig and defend large sand craters and display to females; females carry eggs and young in the mouth. Exact clutch and holding periods need further species-specific verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only for a very large Tanganyika aquarium with calm but robust tankmates and adequate open sand. Avoid Mbuna, aggressive competitors and fish with incompatible dietary requirements.' },
    southAfricaLegal: '',
    unresolved: ['Confirm captive lifespan and long-term growth.', 'Verify the best male-to-female ratio for different tank footprints.', 'Confirm clutch size and mouthbrooding duration.', 'Determine whether trade colour forms are reliably assigned to named localities.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Featherfin Cichlid', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/featherfin-cichlid/' },
      { label: 'Seriously Fish — Cyathopharynx furcifer', url: 'https://www.seriouslyfish.com/species/cyathopharynx-furcifer/' }
    ],
    appliedResearchNotes: notes([
      ['Cyathopharynx furcifer is a species-level entry; do not use the generic Featherfin label for other taxa.'],
      ['Maximum standard length around 200 mm is reported; use the larger adult figure for planning.'],
      ['A 180 × 45 cm base is the specialist recommendation retained; the 75 US gallon TF&A minimum is not used as a universal adult group size.'],
      ['24–27°C, pH 8.0–9.0 and GH 8–25 dGH are reported. KH/TDS remain unknown.'],
      ['Provide extensive open sand, scattered stable rocks and excellent filtration; males need room for large display craters.'],
      ['Vegetable-led foods are required. Spirulina and suitable vegetable foods should be staples; avoid rich meaty diets.'],
      ['Males display and defend sand craters; the species needs a large, stable group setup.'],
      ['Use calm robust tankmates that do not outcompete it or impose a conflicting diet; avoid Mbuna and highly aggressive fish.'],
      ['Maternal mouthbrooder; the female carries eggs and fry. Exact clutch and holding details remain incomplete.'],
      ['Delicate fish; avoid immature tanks, poor oxygenation and unstable chemistry.'],
      ['Do not mix Cyathopharynx species or geographic colour forms when breeding identity matters.'],
      ['Conditional specialist fish for very large mature aquaria only.']
    ])
  }),
  'callochromis-macrops': profile({
    id: 'callochromis-macrops', reviewedOn: '2027-01-01',
    identification: 'Big-eyed Mouthbrooder — Callochromis macrops (Boulenger, 1898), family Cichlidae. Endemic to Lake Tanganyika. Males develop pink to red/orange colour with blue spotting; females are less colourful. Geographic colour forms occur.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 135 mm standard length and a 120 × 45 cm base for a small group. TF&A gives 13–15 cm and a 75 US gallon minimum. Use the larger footprint for a group and preserve open floor space.',
    originAndHabitat: 'Southern Lake Tanganyika, over open sandy bottoms often near rocks and aquatic plants. The species forages by taking mouthfuls of sand and sorting out small invertebrates.',
    waterAndStability: 'Seriously Fish reports 24–27°C, pH 7.8–9.5 and 10–30 dGH; TF&A gives 24–27°C and pH 8.0–9.0. The overlapping practical range is 24–27°C and pH 8.0–9.0. KH/TDS are not established.',
    flowOxygenSubstrate: 'Provide a broad, mostly open sandy floor with a deep fine-sand bed and a few rock piles for refuge. Avoid cluttering the substrate; males need space to build display craters.',
    socialBehaviour: 'Can be boisterous and strongly aggressive between males, particularly in cramped conditions. Use one male with several females; multiple males require a much larger footprint and clear territory boundaries.',
    dietAndHealth: 'Micropredator and sand-sifter taking small crustaceans, insect larvae and worms. Offer sinking foods and appropriately small frozen/live invertebrates. Ensure food reaches the substrate and avoid large meals.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not confirmed. Geographic colour forms exist; retain locality data and avoid mixing forms when breeding.',
    breeding: 'Maternal mouthbrooder. Males excavate and defend sand craters; females carry eggs and fry. Exact clutch and holding periods need further verification.',
    communitySuitability: { verdict: 'Conditional', reason: 'Can suit a carefully designed Tanganyika sand-zone community with robust upper-water tankmates and adequate space. Avoid other sand sifters and shell dwellers that compete for the same floor area.' },
    southAfricaLegal: '',
    unresolved: ['Confirm lifespan and captive growth.', 'Verify group size and male ratio across tank footprints.', 'Confirm clutch size and mouthbrooding duration.', 'Species-specific KH/TDS remain unknown.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Callochromis macrops', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/callochromis/' },
      { label: 'Seriously Fish — Callochromis macrops', url: 'https://www.seriouslyfish.com/species/callochromis-macrops' }
    ],
    appliedResearchNotes: notes([
      ['Callochromis macrops is a species-level entry; do not substitute the genus name for the species.'],
      ['Maximum standard length around 135 mm is reported. Males are more colourful; do not invent a sex-specific size line.'],
      ['Use a broad 120 × 45 cm base for a small group; open floor space matters more than tank height.'],
      ['24–27°C and pH 8.0–9.0 are the practical overlap. GH 10–30 dGH is reported by Seriously Fish; KH/TDS remain unknown.'],
      ['Provide deep fine sand, a largely open floor and a few rock refuges. Males excavate sand craters.'],
      ['Feed small sinking foods and live/frozen invertebrates that reach the bottom; ensure shy fish receive their share.'],
      ['Conspecific aggression can be severe. One male with several females is safer than multiple males in a cramped aquarium.'],
      ['Avoid shell dwellers and other sand sifters that compete for the same substrate territory.'],
      ['Maternal mouthbrooder; males defend sand bowers and females carry the brood. Exact timings remain incomplete.'],
      ['Watch for feeding exclusion and stress in shy individuals; maintain excellent water quality.'],
      ['Keep geographic forms separate where possible; colour differences can reflect locality.'],
      ['Conditional specialist sand-zone cichlid; not suitable for a small generic community.']
    ])
  }),
  'gnathochromis-pfefferi': profile({
    id: 'gnathochromis-pfefferi', reviewedOn: '2027-01-01',
    identification: 'Gnathochromis Pfefferi — Gnathochromis pfefferi (Boulenger, 1898), family Cichlidae. Endemic to Lake Tanganyika. It has a slender body and a protrusible, downward-facing mouth used to pick small food items from sediment and rock surfaces.',
    adultSizeAndFootprint: 'TF&A reports approximately 10–12 cm, with older males potentially larger. Its long, slender body needs swimming length; the guide recommends at least 55 US gallons and a long footprint for a group. Independent maximum-size evidence was not confirmed in this pass.',
    originAndHabitat: 'Lake Tanganyika, recorded around much of the shoreline. It occurs where rocks, rubble, sand, soft sediment and plant beds meet.',
    waterAndStability: 'TF&A reports 24–27°C, pH 7.8–9.0, GH 10–18 dGH and KH 10–18 dKH. These numeric husbandry values are currently supported mainly by TF&A and remain provisional pending independent specialist corroboration. Keep chemistry stable.',
    flowOxygenSubstrate: 'Provide fine sand, open rock piles with gaps and some plant or debris cover. Maintain strong biological filtration and good oxygenation without eliminating quiet bottom feeding areas.',
    socialBehaviour: 'TF&A recommends a group of six or more, with roughly two to three females per male. Males defend small spawning spots. Retain this group recommendation as provisional until independently corroborated.',
    dietAndHealth: 'Omnivorous benthic picker taking small invertebrates and algae from sediment, rocks and plants. Use small sinking foods and suitably fine frozen/live invertebrates; avoid assuming it is a large-pellet or aggressive feeder.',
    lifespanGrowthSourcing: 'A dependable captive lifespan and growth curve were not established. Trade identification should be checked carefully against the distinctive protrusible mouth and slender body.',
    breeding: 'TF&A describes maternal mouthbrooding, with females carrying eggs and fry. Exact clutch size and holding duration remain unverified by independent specialist evidence.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The available numeric and social guidance is currently too dependent on one aquarium source for a confident compatibility verdict. Treat it as a specialist research candidate until further corroboration is found.' },
    southAfricaLegal: '',
    unresolved: ['Independently verify adult maximum size and tank footprint.', 'Corroborate temperature, pH, GH and KH ranges with specialist or scientific sources.', 'Verify group size and sex ratio.', 'Confirm mouthbrooding details, clutch size and holding duration.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Tropical Fish & Aquariums — Gnathochromis pfefferi', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/gnathochromis/' },
      { label: 'GBIF — Gnathochromis pfefferi search', url: 'https://www.gbif.org/species/search?q=Gnathochromis%20pfefferi' },
      { label: 'FishBase — Gnathochromis pfefferi', url: 'https://www.fishbase.se/summary/Gnathochromis-pfefferi.html' }
    ],
    appliedResearchNotes: notes([
      ['Use the protrusible downward-facing mouth and slender profile as key identification features.'],
      ['TF&A reports about 10–12 cm; independent adult maximum data are still required.'],
      ['Plan a long 55 US gallon or larger group aquarium according to TF&A; treat this minimum as provisional.'],
      ['TF&A-only values are 24–27°C, pH 7.8–9.0, GH 10–18 and KH 10–18. Do not present them as fully corroborated.'],
      ['Use sand, open rock piles and plant/debris edges; maintain good oxygenation.'],
      ['Small sinking foods and fine invertebrate foods suit its benthic picking behaviour; exact frequency and portion need further evidence.'],
      ['Males defend small spawning locations; TF&A recommends a group with multiple females per male.'],
      ['Compatibility remains not assessed until group and dietary needs are independently checked.'],
      ['TF&A describes maternal mouthbrooding; independent confirmation and exact brood timings remain outstanding.'],
      ['Avoid unstable water and ensure small food reaches the bottom.'],
      ['Verify identity from morphology; do not substitute another Gnathochromis species.'],
      ['Research incomplete; no confident stocking verdict yet.']
    ])
  }),
  'eretmodus-cyanostictus': profile({
    id: 'eretmodus-cyanostictus', reviewedOn: '2027-01-01',
    identification: 'Striped Goby Cichlid — Eretmodus cyanostictus (Boulenger, 1898), family Cichlidae. Endemic to Lake Tanganyika and associated with the surge zone of rocky shores.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 80 mm standard length and a 90 × 30 cm base. The fish is small but territorial and requires strong water movement and a stable group/pair arrangement.',
    originAndHabitat: 'Lake Tanganyika, especially rocky shorelines exposed to wave action and surge. It grazes attached algae and biofilm from rock surfaces.',
    waterAndStability: 'Seriously Fish reports 24–28°C, pH 8.0–9.0 and 10–25 dGH. TF&A gives a shared Tanganyika range around 24–27°C and describes strong current. KH/TDS remain unknown.',
    flowOxygenSubstrate: 'Use strong, well-oxygenated flow over stable rockwork, with smooth sand substrate and grazing surfaces. The tank must provide high oxygen without creating inaccessible dead zones.',
    socialBehaviour: 'Territorial rock grazer. Pair and conspecific behaviour can be complex; do not assume a generic group size without a species-specific source. Provide rock territories and monitor persistent chasing.',
    dietAndHealth: 'Specialised algae/biofilm grazer. Feed vegetable-led foods such as spirulina-based preparations and suitable algae/plant matter. Seriously Fish warns against meaty foods as a dietary staple.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not established in this pass. Confirm exact identity because several Eretmodus and related goby cichlids are traded.',
    breeding: 'Goby cichlids have specialised mouthbrooding and pair-bonding behaviour. The exact parental sequence and fry timetable for this species remain to be checked against a dedicated breeding source.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with robust Lake Tanganyika species that share high-flow, hard alkaline water and do not outcompete it for grazing surfaces. Avoid meaty-food predators and incompatible low-flow community fish.' },
    southAfricaLegal: '',
    unresolved: ['Confirm captive lifespan.', 'Verify pair/group size and territorial footprint.', 'Confirm species-specific breeding roles, clutch size and fry development.', 'KH/TDS remain unknown.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Seriously Fish — Eretmodus cyanostictus', url: 'https://www.seriouslyfish.com/species/eretmodus-cyanostictus/' }
    ],
    appliedResearchNotes: notes([
      ['Distinguish Eretmodus cyanostictus from other goby cichlid species and generic Eretmodus labels.'],
      ['Maximum reported size is about 80 mm standard length.'],
      ['A 90 × 30 cm base is the specialist starting footprint; territory and rock surface availability matter.'],
      ['Use 24–27°C as a cautious shared Tanganyika range; pH 8.0–9.0 and GH 10–25 dGH are reported by Seriously Fish.'],
      ['Strong current, high oxygenation, smooth sand and rock grazing surfaces are important.'],
      ['Vegetable-led algae/biofilm foods are required; avoid rich meaty foods as a staple.'],
      ['Territorial rock grazer; pair and group behaviour require further species-specific verification.'],
      ['Choose only tankmates with similar hard-water and flow needs that do not monopolise grazing surfaces.'],
      ['Mouthbrooding is expected for the goby-cichlid group, but detailed species-specific roles and timings remain unverified here.'],
      ['Monitor feeding access and maintain high oxygenation; low oxygen and diet mismatch are key risks.'],
      ['Do not treat all goby cichlids as interchangeable.'],
      ['Conditional specialist grazer; not a standard peaceful community fish.']
    ])
  }),
  'neolamprologus-buescheri': profile({
    id: 'neolamprologus-buescheri', reviewedOn: '2027-01-01',
    identification: 'Striped Lamprologus — Neolamprologus buescheri (Staeck, 1983), family Cichlidae. Endemic to the southern part of Lake Tanganyika. Several geographic forms are traded and should be recorded by locality.',
    adultSizeAndFootprint: 'Seriously Fish reports up to 70 mm standard length and a 90 × 38 cm base for one male with several females. TF&A reports 6–8 cm and a 30 US gallon starting tank. It is small-bodied but requires substantial cave structure.',
    originAndHabitat: 'Southern Lake Tanganyika, in deeper rocky areas with sand between rock piles, reported from approximately 15–40 m depth.',
    waterAndStability: 'Seriously Fish reports 24–28°C, pH 8.5–9.0 and 8–25 dGH. TF&A gives 24–27°C and pH 7.8–9.0. Use the overlap 24–27°C and pH 8.5–9.0; KH/TDS remain unknown.',
    flowOxygenSubstrate: 'Provide sand and extensive rock piles with many caves and hiding places for subdominant fish. Keep heavy rocks secure and maintain excellent biological filtration.',
    socialBehaviour: 'One of the more aggressive small Tanganyikan cichlids. Seriously Fish recommends one male with several females and warns against beginner setups. Provide several refuges and avoid mixing geographic forms.',
    dietAndHealth: 'Tank-bred fish may accept prepared foods; wild fish can be reluctant initially. Use quality foods with live/frozen invertebrates as important variety, and observe actual intake.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not confirmed. Geographic forms include trade labels such as Gombi, Kachese, Kamakonde and Zaire; preserve locality data and do not create separate species records.',
    breeding: 'Cave/substrate spawner with territorial parental care. Exact clutch size, incubation and fry-feeding schedule remain unverified in the sources reviewed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with carefully chosen Lake Tanganyika tankmates that can avoid its cave territory. Its small size does not make it peaceful; it may be unsuitable for a general community.' },
    southAfricaLegal: '',
    unresolved: ['Confirm captive lifespan and growth.', 'Verify the most appropriate sex ratio for the intended footprint.', 'Confirm clutch size, incubation and fry care.', 'Locality forms and trade labels need breeder-level provenance.', 'Complete image discovery and exact-species rights review.'],
    sources: [
      { label: 'Tropical Fish & Aquariums — Lake Tanganyika Cichlids', url: 'https://tropicalfishandaquariums.com/lake-tanganyika-cichlids/' },
      { label: 'Seriously Fish — Neolamprologus buescheri', url: 'https://www.seriouslyfish.com/species/neolamprologus-buescheri' }
    ],
    appliedResearchNotes: notes([
      ['Use the accepted species name Neolamprologus buescheri; keep geographic forms as locality notes, not species entries.'],
      ['Maximum reported size is about 70 mm standard length. Small adult size does not mean low aggression.'],
      ['Use a 90 × 38 cm base for a male with several females and provide many caves.'],
      ['Use 24–27°C and pH 8.5–9.0 as the overlap. GH 8–25 dGH is reported by Seriously Fish; KH/TDS remain unknown.'],
      ['Build extensive rock piles with caves and separate refuges for subordinate fish.'],
      ['Use prepared foods plus live/frozen invertebrates; wild fish may initially be reluctant to accept dry foods.'],
      ['Strongly territorial, especially toward conspecifics; one male with several females is the specialist recommendation.'],
      ['Choose robust tankmates that do not need the same cave territory; do not assume peacefulness from small size.'],
      ['Cave/substrate spawner with parental care; detailed clutch and fry schedule remain unknown.'],
      ['Maintain high water quality and watch for subdominant fish being trapped or excluded.'],
      ['Keep Gombi, Kachese, Kamakonde and Zaire locality forms documented separately.'],
      ['Conditional difficult specialist cichlid; not a beginner community species.']
    ])
  })
};
