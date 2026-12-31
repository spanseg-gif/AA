import { createPendingFishResearchProfile, type FishResearchProfile } from './fish-research-profiles';

/**
 * Marine fish batch 02 — 15 screened canonical additions.
 * Profiles contain species-specific starting evidence but remain research-incomplete.
 * No legal home-keeping or stocking approval is implied.
 */
const legalPending = "HOME KEEPING: NEED A PERMIT. NOT YET CHECKED — This fish has been screened against the South African prohibited-species lists checked for this batch, but that is not permission to keep it. Regulation 24(1)(a) of the Marine Living Resources Regulations broadly requires a permit to keep any fish in an aquarium. DFFE clarification is required for imported, retail-purchased and captive-bred marine fish. IMPORT: species- and source-country-specific DFFE marine ornamental authorisation and a separate veterinary import permit must be confirmed. Domestic sale/transfer and provincial or municipal movement requirements remain NOT YET CHECKED. Do not collect, import, buy, sell, move or keep on the assumption that this list screen grants permission.";

export const MARINE_FISH_RESEARCH_BATCH_02: Record<string, FishResearchProfile> = {
  'amphiprion-ocellaris': (() => {
    const pending = createPendingFishResearchProfile('amphiprion-ocellaris');
    return {
      ...pending,
      reviewedOn: '2026-12-31',
      identification: 'Ocellaris clownfish — Amphiprion ocellaris. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum size is about 10–11 cm. OATA recommends at least 60 L for a pair of smaller clownfish species such as Ocellaris; other specialist care guides recommend 15 US gallons (about 57 L) or more, while larger reef communities need more space. Treat 60 L as a conservative starting recommendation for a pair, not a universal guarantee: allow additional swimming space, rockwork and territory, and increase volume for tankmates or sensitive reef inhabitants.',
      originAndHabitat: 'Indo-West Pacific shallow coral reefs and calm lagoons. Adults shelter among host anemone tentacles in nature; aquarium-bred individuals are available.',
      waterAndStability: 'For captive clownfish, OATA gives a group-level guide of 24–26°C, specific gravity 1.020–1.025, pH 7.9–8.3 and 8–12 dKH; keep ammonia and nitrite at zero. These are clownfish-group husbandry values rather than a unique A. ocellaris tolerance study. Prioritise stable salinity and temperature and a fully cycled, mature marine aquarium; do not use clownfish to cycle a tank. Reef systems may need tighter chemistry control for corals.',
      flowOxygenSubstrate: 'Use effective biological filtration and steady, well-oxygenated water movement without directing an excessively strong jet at the fish. Provide stable rockwork or another secure structure for shelter and a defended home area. An anemone and a particular substrate are not required for ordinary captive care; keep pumps and intakes guarded where small juveniles are present.',
      socialBehaviour: 'A protandrous sequential hermaphrodite: juveniles develop as males and the dominant individual in a pair becomes female. A compatible pair is the usual home-aquarium arrangement; the female is dominant and may bully the male, so monitor for injury or persistent food exclusion. Ocellaris are generally less aggressive than larger clownfish species, but defend a local territory, especially when spawning. A host anemone is not required in captivity.',
      dietAndHealth: 'Omnivorous. Offer a varied marine diet containing appropriately sized meaty foods and algae/spirulina-based foods. OATA recommends feeding twice daily and only what the fish can consume within a few minutes; remove uneaten food so it does not decay and degrade water quality. Watch that the subordinate male reaches the food and is not displaced by the female or tankmates. Avoid overfeeding.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Pairs clean a solid surface and lay adhesive demersal eggs; the male fertilises, fans and guards the clutch and removes non-viable eggs. OATA reports hatching after about 7–8 days under its general clownfish guidance. The larvae are pelagic and need a specialist rearing system with suitable live feeds; ordinary display-tank filtration and tankmates make survival unlikely. Captive breeding is established, but larval rearing is a specialist task.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'A relatively small marine fish with a well-established aquarium history, but marine water stability, pair aggression, anemone compatibility and legal permission must be addressed. This draft is not stocking approval.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'OATA — How to look after clown fish (group care guidance)', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-clown-fish/' },
        { label: 'Bulk Reef Supply — Ocellaris Clownfish Care Guide', url: 'https://www.bulkreefsupply.com/content/post/how-to-care-for-clownfish' },
        { label: 'Tropical Fish Hobbyist — Clownfishes: captive care, breeding and natural history', url: 'https://www.tfhmagazine.com/articles/saltwater/book-excerpt-clownfishes-a-guide-to-their-captive-care-breeding-and-natural-history-full-article' },
        { label: 'FishBase — Amphiprion ocellaris', url: 'https://www.fishbase.se/summary/Amphiprion-ocellaris.html' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'amphiprion-percula': (() => {
    const pending = createPendingFishResearchProfile('amphiprion-percula');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Percula clownfish — Amphiprion percula. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Adults reach roughly 8 cm standard length and may approach 10–11 cm total length. OATA recommends at least 60 L for a pair of smaller clownfish species; specialist sources describe Percula as a relatively small clownfish, but a universally validated minimum footprint is not established. Increase space for a reef community, larger rockwork or additional tankmates.',
      originAndHabitat: 'Western Pacific coral reefs, including northern Great Barrier Reef and Melanesia. Reef-associated and found with host anemones.',
      waterAndStability: 'OATA group guidance for clownfish gives 24–26°C, specific gravity 1.020–1.025, pH 7.9–8.3 and 8–12 dKH; ammonia and nitrite must remain at zero. Treat these as group-level captive guidance rather than a species-specific tolerance experiment. Maintain stable salinity and temperature in a fully cycled marine aquarium; stability matters more than chasing a single exact point.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Protandrous: juveniles mature as males and the dominant fish in a pair becomes female. Keep a compatible pair rather than adding more fish to an established pair; established Percula can be territorial toward later additions and other clownfish. It is often confused with Ocellaris clownfish, so confirm identity from diagnostic features rather than the trade label. A host anemone is not essential in captivity.',
      dietAndHealth: 'Accepts a varied omnivorous marine diet, including suitably sized frozen or live planktonic foods, mysis, enriched brine shrimp, quality marine flakes and small pellets. Feed small measured portions that are eaten promptly; remove leftovers and ensure the subordinate fish receives food. Detailed species-specific ration trials were not located.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Pairs lay adhesive demersal eggs on a cleaned surface; the male guards and fans them. Captive spawning is well established. The pelagic larvae need specialist live-food culture, including rotifers at the early stage; larval rearing is substantially harder than obtaining a spawning pair.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Suitable only where marine water quality, pair behaviour and correct identification are managed. Do not confuse with A. ocellaris or infer identical care in every detail.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: "OATA — How to look after clown fish", url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-clown-fish/" },
        { label: "Practical Fishkeeping — Percula clownfish", url: "https://www.practicalfishkeeping.co.uk/features/percula-clownfish-amphiprion-percula/" },
        { label: "Tropical Fish Hobbyist — Clownfishes captive care and breeding", url: "https://www.tfhmagazine.com/articles/saltwater/book-excerpt-clownfishes-a-guide-to-their-captive-care-breeding-and-natural-history-full-article" },
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/Amphiprion_percula.html' },
        { label: 'Species reference', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Amphiprion&SpeciesName=percula' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'amphiprion-frenatus': (() => {
    const pending = createPendingFishResearchProfile('amphiprion-frenatus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Tomato clownfish — Amphiprion frenatus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Reaches about 14 cm total length; aquarium trade sources commonly report around 9–13 cm for adults. A 114 L (30 US gallon) minimum is a recurring retailer recommendation, but it is not a universal biological threshold. Use a larger aquarium for a mature pair, reef community or to reduce territorial pressure.',
      originAndHabitat: 'Western Pacific, from the Gulf of Thailand towards Palau, Japan and Indonesia. Adults inhabit lagoon reefs and embayments and associate with Entacmaea quadricolor.',
      waterAndStability: 'OATA group guidance for clownfish gives 24–26°C, specific gravity 1.020–1.025, pH 7.9–8.3 and 8–12 dKH; aquarium trade guidance for Tomato clownfish commonly gives 22–26°C, SG 1.020–1.025, pH 8.1–8.4 and 8–12 dKH. Use the overlap as a practical guide, keep ammonia and nitrite at zero, and prioritise stable salinity and temperature in a mature marine aquarium.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Protandrous and strongly hierarchical: the dominant fish becomes female and the next-ranking fish becomes male. Adults are territorial, particularly around a chosen shelter or spawning site; avoid mixing with other clownfish and do not add small, shy or passive feeders that may be bullied. A compatible pair is safer than a group in a typical home aquarium. A host anemone is not essential in captivity.',
      dietAndHealth: 'An omnivore that readily accepts meaty marine foods and prepared omnivore/herbivore foods. Offer a varied diet including mysis or other small crustaceans and algae-containing preparations. Feed measured portions the fish finish promptly; remove uneaten food and ensure tankmates are not excluded by its fast, assertive feeding.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'A pair lays adhesive eggs on a cleaned surface; the male guards and aerates the clutch. Captive breeding and juvenile production have been documented by the Central Marine Fisheries Research Institute. The larvae require a dedicated rearing system and appropriate live planktonic foods; this is not the same as easy adult care.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Can be territorial and larger than some common clownfish. Pairing, tank footprint and tankmate selection need a species-specific plan.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: "OATA — How to look after clown fish", url: "https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-marine-fish/how-to-look-after-clown-fish/" },
        { label: "Aquarium of the Pacific — Tomato Clownfish", url: "https://www.aquariumofpacific.org/onlinelearningcenter/species/tomato-clownfish" },
        { label: "Central Marine Fisheries Research Institute — Successful captive breeding and juvenile production of Amphiprion frenatus", url: "https://eprints.cmfri.org.in/8441/1/MFIS-205-English.pdf" },
        { label: "Bulk Reef Supply — Tomato Clownfish Care", url: "https://www.bulkreefsupply.com/content/post/how-to-care-for-tomato-clownfish" },
        { label: 'Species reference', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Amphiprion&SpeciesName=frenatus' },
        { label: 'Species reference', url: 'https://www.fishbase.se/summary/Amphiprion-frenatus.html' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'chrysiptera-cyanea': (() => {
    const pending = createPendingFishResearchProfile('chrysiptera-cyanea');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Sapphire devil damselfish — Chrysiptera cyanea. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 8.5 cm. Aquarium retailers commonly recommend at least 30 US gallons (about 114 L), with rockwork and multiple retreats; treat this as a husbandry recommendation rather than a proven species-specific minimum. A larger footprint is useful where other territorial fish are present.',
      originAndHabitat: 'Indo-West Pacific sheltered lagoons and shallow reef flats, among coral and rubble.',
      waterAndStability: 'Marine aquarium references commonly recommend 23–26°C, specific gravity 1.020–1.025, pH about 8.1–8.4 and 8–12 dKH. These are trade husbandry ranges, not a measured physiological tolerance range. Keep ammonia and nitrite at zero and maintain stable salinity, temperature and alkalinity.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Wild groups commonly comprise one male with several females or juveniles. Males defend breeding territories and may harass peaceful gobies, cardinalfish, blennies and firefish. Do not assume a small group automatically prevents aggression in an aquarium; provide multiple retreats and enough territory, and monitor individual compatibility. Sexually mature males may show an orange tail while females are usually entirely blue.',
      dietAndHealth: 'Wild diet includes algae, pelagic tunicates and copepods. In captivity offer a varied omnivorous marine diet with small meaty frozen foods and algae/spirulina-containing preparations. Feed small portions regularly, remove leftovers and watch for competitive feeding or subordinate fish being excluded.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous. A breeding pair deposits adhesive demersal eggs on a surface; the male guards and aerates them. FishBase records this reproductive pattern, but reliable home-aquarium larval rearing instructions and a species-specific incubation schedule were not confirmed in this pass.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Small but territorial. Provide suitable marine conditions, hiding places and careful tankmate selection; do not label it universally peaceful.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: "FishBase — Chrysiptera cyanea", url: "https://www.fishbase.org/summary/5695" },
        { label: "Saltcorner — Chrysiptera cyanea aquarium husbandry", url: "https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=753" },
        { label: "LiveAquaria — Blue Damselfish", url: "https://www.liveaquaria.com/products/blue-damselfish-3" },
        { label: 'Species reference', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Chrysiptera&print=1&speciesname=cyanea' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'dascyllus-aruanus': (() => {
    const pending = createPendingFishResearchProfile('dascyllus-aruanus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Humbug dascyllus — Dascyllus aruanus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Common references report about 8–10 cm maximum length. Aquarium suppliers commonly recommend at least 114 L (30 US gallons) with substantial rockwork, open swimming room and several hiding places. Treat this as a practical trade recommendation, not a validated minimum for every stocking plan.',
      originAndHabitat: 'Pacific coral reefs, shallow lagoons and subtidal reef flats. Often associated with branching Acropora coral.',
      waterAndStability: 'Aquarium trade references commonly give 22–26°C, specific gravity 1.020–1.025, pH 8.1–8.4 and 8–12 dKH. These are husbandry recommendations, not species-specific physiological limits. Keep ammonia and nitrite at zero and maintain stable salinity, temperature and alkalinity.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Juveniles may occur in small groups around branching coral, but adults become territorial and breeding males defend nest sites. Groups can become quarrelsome as fish mature; use a spacious, established aquarium with multiple retreats and choose robust tankmates able to tolerate territorial behaviour. Avoid shy, slow or easily intimidated fish.',
      dietAndHealth: 'Omnivorous/planktivorous. Wild foods include planktonic crustaceans such as copepods and mysis, fish eggs and algae. In captivity provide small meaty frozen foods alongside algae/spirulina-containing marine preparations and quality flakes or pellets. Feed small portions several times daily if needed, without leaving uneaten food to decay; monitor competition at feeding time.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous; the male maintains and defends a nest site and guards adhesive demersal eggs. Hatching produces planktonic larvae. A precise incubation period and reliable home-rearing protocol were not confirmed in the sources reviewed, so no fixed number of days is published.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Territorial breeding behaviour can cause persistent aggression. Needs careful group and tankmate planning and a stable marine system.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: "Saltcorner — Dascyllus aruanus aquarium husbandry", url: "https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=765" },
        { label: "Quality Marine — Three Stripe Damselfish", url: "https://www.qualitymarine.com/quality-marine/fish/damsels/dascyllus/3-stripe-15004/" },
        { label: "LiveAquaria — Three Stripe Damselfish", url: "https://www.liveaquaria.com/products/three-stripe-damselfish" },
        { label: 'Species reference', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Dascyllus&print=1&speciesname=aruanus' },
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/Dascyllus-aruanus' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'chrysiptera-parasema': (() => {
    const pending = createPendingFishResearchProfile('chrysiptera-parasema');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Yellowtail damselfish — Chrysiptera parasema. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 7 cm. Provide coral-rock structure and swimming space; the 120 L figure in a commercial care sheet is a starting recommendation, not a scientifically established minimum.',
      originAndHabitat: 'Western Pacific sheltered lagoons and inshore coral reefs, often in small groups around coral patches.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Occurs in small groups. Like other damselfishes, breeding pairs defend attached eggs; individual aggression and territoriality should be monitored.',
      dietAndHealth: 'Feeds on zooplankton in the water column. Use appropriately sized marine foods; detailed captive diet balance and frequency still need verification.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous; eggs adhere to a surface and males guard and aerate them.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Often regarded as less aggressive than some damselfishes, but it is still territorial and requires compatible tankmates and a stable marine system.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/12448' },
        { label: 'Species reference', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Chrysiptera&print=1&speciesname=parasema' },
        { label: 'Species reference', url: 'https://fluvalaquatics.com/us/wp-content/uploads/2026/12/Species-Spotlight_Yellowtail-Damselfish_EN.pdf' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'centropyge-loriculus': (() => {
    const pending = createPendingFishResearchProfile('centropyge-loriculus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Flame angelfish — Centropyge loriculus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 10 cm. A specialist source recommends around 200 L, but this is a husbandry recommendation rather than a controlled minimum; provide rockwork, grazing surface and swimming space.',
      originAndHabitat: 'Western and central Pacific coral reefs and lagoons, close to rocky crevices and shelter.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Dwarf angelfish are territorial. Keeping more than one requires a suitably large, carefully structured system; conspecific aggression is a known concern.',
      dietAndHealth: 'Browses microalgae and detritus and also takes marine invertebrate foods. A varied diet is needed; exact daily ration and feeding frequency require further research.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Sex change and pelagic spawning are described for the genus; species-specific captive breeding success and larval protocol remain unresolved.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Requires stable marine water and a mature grazing environment; some individuals nip corals and sessile invertebrates. Reef compatibility is individual, not guaranteed.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.gbif.org/taxon/5XHHP' },
        { label: 'Species reference', url: 'https://www.australian.museum/learn/animals/fishes/flame-angelfish-centropyge-loriculus/' },
        { label: 'Species reference', url: 'https://fluvalaquatics.com/ca/wp-content/uploads/2022/02/Species-Spotlight_Flame-Angelfish_EN.pdf' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'pomacanthus-imperator': (() => {
    const pending = createPendingFishResearchProfile('pomacanthus-imperator');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Emperor angelfish — Pomacanthus imperator. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum recorded size is about 40 cm standard length. Adult size and activity put it beyond ordinary home-aquarium scale; no general home minimum is endorsed here.',
      originAndHabitat: 'Indo-Pacific coral reefs from the Red Sea and East Africa across the Pacific. Juveniles and adults use different reef microhabitats as they grow.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Large angelfish that forms pairs; adult size and territorial behaviour make community planning highly specialised.',
      dietAndHealth: 'Feeds on sponges and other encrusting organisms, including tunicates. Its specialist natural diet makes routine captive feeding a significant challenge.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Pair formation is reported. Species-specific captive spawning, egg incubation and larval rearing need further research.',
      communitySuitability: { verdict: 'No' as const, reason: 'Not recommended for ordinary home aquariums because of its very large adult size, specialist diet and space needs.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/6504' },
        { label: 'Species reference', url: 'https://www.fishbase.se/summary/Pomacanthus_imperator.html' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'chelmon-rostratus': (() => {
    const pending = createPendingFishResearchProfile('chelmon-rostratus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Copperband butterflyfish — Chelmon rostratus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 20 cm. Requires a mature, stable aquarium with ample feeding opportunities; a dependable minimum footprint was not established in this pass.',
      originAndHabitat: 'Western Pacific reefs, rocky shores, estuaries and silty inner reefs. FishBase records both brackish and marine environments; therefore assign both water tags, not marine-only.',
      waterAndStability: 'Marine habitat is documented, with brackish records also documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Usually found singly or in pairs and can be territorial. Monitor competition closely because individuals may be slow or selective feeders.',
      dietAndHealth: 'Uses its elongated snout to take benthic invertebrates. Wild diet includes small invertebrate prey; reliable captive food acceptance and feeding schedule vary and require close monitoring.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous; species-specific captive breeding and larval rearing details remain incomplete.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'A specialist feeder that may fail to thrive if it does not accept prepared foods. Not a beginner recommendation; brackish habitat records are retained alongside marine.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=036&genusname=Chelmon&speciesname=rostratus' },
        { label: 'Species reference', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Chelmon&print=1&speciesname=rostratus' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'chaetodon-lunula': (() => {
    const pending = createPendingFishResearchProfile('chaetodon-lunula');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Raccoon butterflyfish — Chaetodon lunula. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 20 cm. Provide a spacious marine system; no validated species-specific minimum aquarium footprint was found.',
      originAndHabitat: 'Indo-Pacific coral reefs, including records from East London, South Africa. Often occurs in pairs or small groups on lagoon and seaward reefs.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Usually found singly, in pairs or small aggregations. Breeding pairs form; individual compatibility should be assessed.',
      dietAndHealth: 'Adults feed on nudibranchs, tubeworm tentacles and other benthic invertebrates, as well as algae and coral polyps. This diet means it is not reliably reef-safe.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous; pairs form during breeding. Captive larval and rearing requirements need further research.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'A specialised feeder that may consume coral polyps and other reef invertebrates. Consider only a suitable fish-only or carefully planned specialist system.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/Chaetodon-lunula.html' },
        { label: 'Species reference', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=450&genusname=Chaetodon&speciesname=lunula' },
        { label: 'Species reference', url: 'https://seatizens.sc/species/chaetodon-lunula-lacepede-1802/' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'pseudanthias-squamipinnis': (() => {
    const pending = createPendingFishResearchProfile('pseudanthias-squamipinnis');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Sea goldie — Pseudanthias squamipinnis. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 15 cm for males and about 7 cm for females. It is an active shoaling fish; group size and swimming space must be planned together.',
      originAndHabitat: 'Indo-West Pacific, including the Red Sea and Natal, South Africa. Aggregates above coral outcrops, patch reefs, channels and outer reef slopes.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Forms harems with one or more dominant males and several females. It is protogynous; removal of a dominant male can trigger sex change in a female. Males are territorial.',
      dietAndHealth: 'Feeds mainly on zooplankton in the water column. Captive care requires frequent access to appropriately sized planktonic foods; precise portions and schedule need further verification.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Protogynous hermaphrodite with pelagic spawning. Captive larval rearing details remain to be researched.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Needs a group/harem structure, open swimming space and reliable frequent feeding. Not suitable where its feeding needs cannot be met.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/6568' },
        { label: 'Species reference', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=036&genusname=Pseudanthias&speciesname=squamipinnis' },
        { label: 'Species reference', url: 'https://www.surg.org.au/species/pseudanthias-squamipinnis-peters-1855/' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'neocirrhites-armatus': (() => {
    const pending = createPendingFishResearchProfile('neocirrhites-armatus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Flame hawkfish — Neocirrhites armatus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 9 cm. Needs stable marine water and suitable elevated perches among secure rockwork; no validated minimum footprint was established.',
      originAndHabitat: 'Pacific reef fronts and terraces, commonly sheltering among branching Pocillopora and other live corals in surge-swept areas.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Often perches alone and is associated with coral heads. It is a predator of small crustaceans; small ornamental shrimp may be at risk.',
      dietAndHealth: 'Adults feed on small crustaceans. Provide suitable meaty marine foods and verify feeding response; exact feeding frequency and ration need research.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Oviparous and monogamous according to FishBase; captive breeding details are incomplete.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'May prey on small ornamental crustaceans and needs secure perches and oxygenated water. Do not assume shrimp-safe compatibility.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=016&genusname=Neocirrhites&speciesname=armatus' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'halichoeres-chrysus': (() => {
    const pending = createPendingFishResearchProfile('halichoeres-chrysus');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Canary wrasse — Halichoeres chrysus. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 12 cm. Provide open swimming space and suitable sand habitat; exact species-specific minimum footprint remains unverified.',
      originAndHabitat: 'Reef edges, sand and rubble areas in the western Pacific. FishBase notes that the Indian Ocean population is represented by H. leucoxanthus, so avoid extending this name to lookalike Indian Ocean fish.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Often occurs in small groups; pairing occurs during breeding. Species-specific aquarium group requirements and aggression thresholds need further research.',
      dietAndHealth: 'A wrasse with a natural invertebrate-feeding ecology. Exact prey range, captive diet balance and feeding frequency require species-specific confirmation.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Distinct pairing during breeding is reported; captive egg and larval care remain unresolved.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Requires suitable sand habitat and compatible tankmates. Invertebrate predation and species-identification issues need to be considered.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/4855' },
        { label: 'Species reference', url: 'https://fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Halichoeres&speciesname=chrysus' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'canthigaster-valentini': (() => {
    const pending = createPendingFishResearchProfile('canthigaster-valentini');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Valentini sharpnose puffer — Canthigaster valentini. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 11 cm. Needs stable marine water and space to forage; a validated species-specific aquarium minimum was not established here.',
      originAndHabitat: 'Indo-Pacific reef-associated fish from the Red Sea south to Durban, South Africa, and east through the Pacific.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Behaviour and compatibility need careful monitoring. It may nip at sessile invertebrates and can prey on small mobile invertebrates; do not assume reef or shrimp safety.',
      dietAndHealth: 'Puffer with a beak-like dental structure and an invertebrate-based natural feeding ecology. Exact captive diet composition, hard-food requirements and feeding schedule require further research.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Species-specific captive breeding and larval rearing details remain unresolved.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Not reliably reef-safe; assess coral and invertebrate risk and ensure an appropriate long-term diet before considering it.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/6544' },
        { label: 'Species reference', url: 'https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=540&genusname=Canthigaster&speciesname=valentini' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })(),
  'zebrasoma-xanthurum': (() => {
    const pending = createPendingFishResearchProfile('zebrasoma-xanthurum');
    return {
      ...pending,
      reviewedOn: '2026-12-30',
      identification: 'Yellowtail tang — Zebrasoma xanthurum. Accepted marine fish identity; verify local trade labels and lookalike species before assigning a specimen.',
      adultSizeAndFootprint: 'Maximum total length is about 36.7 cm. It is an active tang requiring a large aquarium with substantial unobstructed swimming space; no single minimum volume is asserted here.',
      originAndHabitat: 'Western Indian Ocean, from the Red Sea to the Persian Gulf, with records from the Maldives. Reef-associated and also found on rocky bottoms.',
      waterAndStability: 'Marine habitat is documented. Species-specific captive salinity, temperature, pH, alkalinity, calcium, magnesium and other chemistry targets have not yet been established from multiple reliable aquarium sources. Do not substitute generic reef ranges for verified species data.',
      flowOxygenSubstrate: 'Maintain stable, well-filtered, well-oxygenated marine water and provide habitat structure appropriate to the species. Exact flow, substrate depth and aquascape requirements remain partly unresolved; do not invent a numerical current or substrate target.',
      socialBehaviour: 'Can occur in groups in coral-rich areas or on rocky bottoms. Surgeonfish can be territorial, particularly in confined aquariums; do not assume conspecifics will coexist peacefully.',
      dietAndHealth: 'Algae-grazing surgeonfish. Provide a consistent marine algae/vegetable component alongside an appropriate varied diet; measured captive rations and frequency require further research.',
      lifespanGrowthSourcing: 'Wild distribution and adult size are recorded in the linked species sources. A reliable species-specific captive lifespan, growth curve, health profile and wild-caught versus captive-bred trade breakdown have not yet been reconciled.',
      breeding: 'Species-specific captive breeding and larval rearing requirements remain unresolved.',
      communitySuitability: { verdict: 'Conditional' as const, reason: 'Adult size and activity require a large, mature marine system. Territoriality and diet must be considered; this is not a small-tank fish.' },
      southAfricaLegal: legalPending,
      unresolved: [
        'Verify captive temperature, salinity/SG, pH, alkalinity, calcium and magnesium from at least two reliable species-specific sources.',
        'Verify minimum tank footprint and adult group/territory requirements; distinguish published recommendations from validated minimums.',
        'Complete all nine approved feeding subcategories with frequency, portion, food size, leftovers, competition and under-/overfeeding signs.',
        'Verify captive lifespan, health sensitivities, sourcing and conservation status.',
        'Research species-specific reproduction, egg/larval stages and captive-breeding evidence.',
        'Obtain written DFFE clarification on MLRA Regulation 24(1)(a) and verify import, provincial and municipal rules.',
        'Verify an exact-identity image source and reuse permission or create an approved Canva image.'
      ],
      sources: [
        { label: 'Species reference', url: 'https://www.fishbase.org/summary/12023' },
        { label: 'Species reference', url: 'https://www.fishbase.se/summary/Zebrasoma-xanthurum.html' },
        { label: 'DFFE — Marine Living Resources Regulations', url: 'https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf' },
        { label: 'Government Gazette 40875 — Marine TOPS Notice 476 of 2017', url: 'https://www.gov.za/sites/default/files/gcis_document/201705/40875gon476.pdf' },
        { label: 'CITES Appendices valid from 5 March 2026', url: 'https://cites.org/eng/app/appendices.php' }
      ]
    };
  })()
};
