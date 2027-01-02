import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const legalPending = 'Current South African import, possession, transport and invasive-species schedules have not been verified for this exact taxon. Confirm requirements with the competent authorities before acquisition or movement; never release aquarium fish.';
const feed = (foods: string, method: string, access: string, fry: string) => [
  'Adult feeding frequency: Offer a measured daily ration as a practical starting point; adjust to body condition, activity and actual intake. No universal measured species-specific ration was verified.',
  'Juvenile feeding frequency: Provide appropriately sized food regularly each day while growing; monitor growth and competition rather than applying an unsupported fixed meal count.',
  'Fry feeding frequency: ' + fry,
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration is established. Start modestly, observe consumption and body condition, and adjust without persistent leftovers.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten food promptly, siphon trapped organic waste and maintain stable water quality.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];
const notes = (identity: string, adult: string, setup: string, water: string, layout: string, behaviour: string, compatibility: string, breeding: string, feeding: string[], health: string, special: string) => [
  { section: '1. Fish identification', notes: [identity] },
  { section: '2. Physical characteristics', notes: [adult, 'Do not display separate male/female size lines unless a reliable species-specific difference is documented.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'Treat cited dimensions as a starting footprint, not a universal guarantee; allow more room for adult growth, group structure and territorial behaviour.'] },
  { section: '4. Water parameters', notes: [water, 'Maintain stable, mature, biologically filtered water. Ammonia and nitrite should remain at 0; control nitrate through appropriate maintenance.'] },
  { section: '5. Substrate and aquarium layout', notes: [layout] },
  { section: '6. Feeding and nutrition', notes: feeding },
  { section: '7. Behaviour and temperament', notes: [behaviour] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breeding] },
  { section: '10. Health and common problems', notes: [health, 'Quarantine new arrivals and monitor appetite, respiration, body condition and external damage. Do not diagnose or medicate from appearance alone.'] },
  { section: '11. Special considerations', notes: [special, legalPending] },
  { section: '12. Overall care assessment', notes: [compatibility, 'This is an evidence-based research draft, not blanket stocking approval for every aquarium or trade strain.'] }
];
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>, status: Draft['status'] = 'researched-draft'): Draft => ({ id, status, ...data });

export const FRESHWATER_FISH_RESEARCH_BATCH_05: Record<string, Draft> = {
  'osteogaster-sp-cw010': profile('osteogaster-sp-cw010', {
    reviewedOn: '2026-12-28',
    identification: 'Gold Laser Cory — Osteogaster sp. CW010, a currently undescribed Corydoradinae catfish from the Pucallpa area of Peru. The CW010 code and common name identify this aquarium form; it has also been traded under older Corydoras/Osteogaster aeneus labels. Its exact relationship to O. aenea and O. melanotaenia remains unresolved, so do not assign either species name as confirmed.',
    adultSizeAndFootprint: 'Published specialist notes give approximately 5.5–6 cm adult length. Keep the shared range rather than presenting sex-specific sizes. A reliable species-specific minimum footprint was not established; use a long, mature aquarium with adequate floor area for a group.',
    originAndHabitat: 'Recorded from Peru near Pucallpa. Detailed collection-site habitat data are limited. Provide shaded resting areas and plant or hardscape cover; do not invent a precise river type or water chemistry from the locality alone.',
    waterAndStability: 'A specialist aquarium factsheet reports 22–26°C and pH 6.5–7.2. GH, KH and TDS targets were not verified. Maintain stable, well-oxygenated water and avoid abrupt changes.',
    flowOxygenSubstrate: 'Use fine sand or smooth, rounded substrate that will not damage the barbels. Provide plants, leaf cover and shaded retreats; maintain good oxygenation and gentle-to-moderate circulation.',
    socialBehaviour: 'Peaceful, bottom-oriented Corydoradinae. Keep a group of at least six; a larger group may provide more natural social behaviour. It can be secretive without cover.',
    dietAndHealth: 'Accepts varied prepared foods including quality granules, tablets and flakes, supplemented with suitable frozen or live foods such as bloodworm. Ensure food reaches the bottom and is not monopolised by faster fish.',
    lifespanGrowthSourcing: 'Reliable captive lifespan and growth-curve data were not established. CW010 is an aquarium code for an undescribed form, not a formally named species. Verify that trade specimens match the gold shoulder stripe and body pattern; do not treat similar laser Cory forms as interchangeable.',
    breeding: 'Egg batches are reported on aquarium glass and plants. A dedicated breeding tank using the same stable water as the main aquarium and controlled water changes may encourage spawning. Exact incubation, clutch size and fry first-food schedule remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with peaceful, similarly sized fish that do not outcompete it for sinking foods. Maintain a group, soft substrate and clean oxygenated water; avoid large or predatory tankmates.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve the taxonomic relationship to Osteogaster aenea and O. melanotaenia.', 'Verify a species-specific minimum aquarium footprint and adult lifespan.', 'Establish GH, KH and TDS guidance from reliable observations.', 'Confirm egg incubation, fry development and first foods.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'ScotCat — Osteogaster sp. CW010 / Gold Laser Cory', url: 'https://www.scotcat.com/factsheets/osteogaster_sp_cw010.htm' },
      { label: 'ScotCat — Osteogaster sp. CW010 factsheet', url: 'https://www.scotcat.com/callichthyidae/osteogaster_sp_cw010.htm' }
    ],
    appliedResearchNotes: notes(
      'Gold Laser Cory — Osteogaster sp. CW010. CW010 is an undescribed Peruvian Corydoradinae form; keep its code and provisional identity rather than assigning it to O. aenea or O. melanotaenia.',
      'Published adult length is approximately 5.5–6 cm. Use one shared range; do not show sex-specific size lines.',
      'No reliable species-specific minimum footprint was established. Provide ample floor area for a group of six or more.',
      'Reported aquarium reference: 22–26°C and pH 6.5–7.2. GH, KH and TDS remain unresolved.',
      'Fine sand or smooth rounded substrate, plants, shaded retreats and good oxygenation.',
      'Peaceful, bottom-oriented and sometimes secretive; cover improves confidence.',
      'Conditional with peaceful, similarly sized fish that leave it access to sinking foods.',
      'Egg batches are reported on glass and plants. A separate stable breeding aquarium and controlled water changes may encourage spawning; fry timing remains unresolved.',
      feed('Quality granules, tablets and flakes, with suitable frozen or live foods such as bloodworm.', 'Offer sinking foods and verify that every fish reaches the bottom ration.', 'Fast feeders may take food before the Cory can reach it; use several feeding points and observe actual intake.', 'No verified CW010 first-food or feeding-frequency schedule was found; use appropriately tiny foods only after yolk absorption and monitor growth.'),
      'Use smooth substrate to protect barbels and maintain clean, oxygenated water. Do not infer disease risks from other Corydoradinae without evidence.',
      'CW010 remains an undescribed form. Keep the common name and CW code as the public identity; the scientific placement is provisional.'
    )
  }),
  'macrognathus-siamensis': profile('macrognathus-siamensis', {
    reviewedOn: '2026-12-28',
    identification: 'Peacock eel — Macrognathus siamensis (Günther, 1861), family Mastacembelidae. A freshwater spiny eel from mainland Southeast Asian river systems. The species has several conspicuous ocelli along the soft dorsal-fin base; do not confuse it with other Macrognathus species sold as peacock or spiny eels.',
    adultSizeAndFootprint: 'FishBase records a maximum of about 30 cm standard length. A reliable species-specific minimum aquarium footprint was not confirmed in this pass; plan for a long adult fish with substantial bottom area and secure cover, not a juvenile-sized tank.',
    originAndHabitat: 'Recorded from the Mekong, Chao Phraya and Maeklong systems and rivers of peninsular and southeastern Thailand. Adults occupy slow or still water and may bury in silt, sand or fine gravel, leaving only the head exposed; they also enter flooded forest.',
    waterAndStability: 'Species-specific aquarium temperature, pH and hardness ranges were not sufficiently verified. Do not substitute a generic spiny-eel range. Maintain stable, clean, well-oxygenated freshwater and record the actual source-water conditions during acclimation.',
    flowOxygenSubstrate: 'Provide a deep, soft sand bed or other safe fine substrate in which the fish can bury, subdued light and secure retreats. Use a tight-fitting lid; the fish may escape through small openings.',
    socialBehaviour: 'A benthic, dusk-active predator that forages for insect larvae, crustaceans and worms. It may consume small fish or invertebrates that fit in its mouth. Species-specific conspecific group requirements remain unknown.',
    dietAndHealth: 'Natural foods include benthic insect larvae, crustaceans and worms. Offer appropriately sized earthworms, insect larvae, crustacean foods and accepted frozen meaty foods. Do not assume every individual accepts dry pellets.',
    lifespanGrowthSourcing: 'A dependable captive lifespan and growth curve were not verified. FishBase lists the species as Least Concern in its cited assessment, but this does not establish captive sourcing or South African import permission.',
    breeding: 'Reliable species-specific aquarium breeding information was not found. Do not invent spawning behaviour, egg numbers, incubation time or fry foods.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful fish too large to be swallowed and with similar water requirements. Small fish, shrimp and other prey-sized animals are at risk; provide sufficient bottom area and feeding access.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify species-specific aquarium temperature, pH, GH, KH and TDS.', 'Establish a reliable adult aquarium footprint and lid requirements.', 'Confirm captive lifespan, growth and health sensitivities.', 'Find species-specific captive breeding and fry-rearing evidence.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'FishBase Field Guide — Macrognathus siamensis', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=704&genusname=Macrognathus&speciesname=siamensis' },
      { label: 'FishBase — Macrognathus siamensis', url: 'https://www.fishbase.net.br/summary/50400' }
    ],
    appliedResearchNotes: notes(
      'Peacock eel — Macrognathus siamensis (Günther, 1861), a freshwater spiny eel with conspicuous dorsal-fin ocelli. Do not confuse it with other Macrognathus trade species.',
      'FishBase records up to about 30 cm standard length. Adult footprint must be planned before purchase; a species-specific minimum tank base was not verified.',
      'Provide a long aquarium with substantial bottom area, soft substrate, retreats and a secure lid. Exact minimum dimensions remain unresolved.',
      'No sufficiently reliable species-specific aquarium temperature, pH or hardness range was verified. Do not apply a generic spiny-eel range.',
      'Soft sand or safe fine substrate for burying, subdued lighting, shaded retreats and escape-proof cover.',
      'Benthic and dusk-active predator; natural prey includes insect larvae, crustaceans and worms.',
      'Conditional only with peaceful tankmates too large to swallow. Small fish and shrimp are prey risks.',
      'Captive breeding details, egg deposition, parental care and fry development were not verified.',
      feed('Earthworms, insect larvae, suitable crustaceans and accepted frozen meaty foods.', 'Offer food near the bottom, preferably as lights dim; verify that the eel actually feeds.', 'Do not house with small fish or shrimp. Ensure bottom foods are not taken by faster tankmates.', 'No verified species-specific fry schedule or first-food protocol was found.'),
      'Use soft substrate to reduce abrasion during burying. Maintain clean oxygenated water and prevent escape through lid gaps.',
      'Water chemistry and breeding information are evidence gaps. Keep those fields unresolved rather than copying care values from another spiny eel.'
    )
  }),
  'pangio-myersi': profile('pangio-myersi', {
    reviewedOn: '2027-01-02',
    identification: 'Giant kuhli loach — Pangio myersi (Harry, 1949), family Cobitidae. Formerly known as Acanthophthalmus myersi. Native to the lower Mekong basin. The broad dark bars and caudal-fin pattern help distinguish it from P. kuhlii and P. semicincta; juvenile or undernourished imports can be difficult to identify.',
    adultSizeAndFootprint: 'Maximum about 10 cm standard length (about 4 in); an aquarium supplier also reports an adult size around 10 cm overall. Seriously Fish recommends a minimum base of 60 × 30 cm (about 54 L) for a group. Keep 5 or more together and increase floor area for larger groups. TFA’s 76 L minimum applies to the smaller, separate species Pangio kuhlii; its guide identifies P. myersi as the larger Giant/Myers loach, so do not transfer the P. kuhlii tank minimum as if it were species-specific.',
    originAndHabitat: 'Native to Laos, Cambodia and Thailand in the lower Mekong basin. Found in shallow, slow-flowing forest streams, swamps, oxbows and backwaters. Substrates may include peat, mud or sand with abundant leaf litter; both blackwater and clearer habitats occur.',
    waterAndStability: 'Published specialist range: 21–26°C, pH 3.5–7.0 and GH 0–8 dGH. This is a broad reported range, not a target to chase. KH and TDS targets are not established; avoid abrupt chemistry changes.',
    flowOxygenSubstrate: 'Use soft sand, leaf litter, roots and shaded hiding spaces. Keep current gentle and filtration safe for small fish. A tight-fitting lid is essential because loaches may jump, particularly after introduction.',
    socialBehaviour: 'A social, secretive loach that should be maintained in a group. It spends much time buried or hidden and is more likely to show natural behaviour when several are kept together.',
    dietAndHealth: 'A small benthic omnivore that takes insect larvae, worms and other tiny invertebrates. Offer appropriately sized sinking foods and varied frozen/live foods; make sure food reaches sheltered feeding areas.',
    lifespanGrowthSourcing: 'A reliable species-specific captive lifespan range was not established. Verify identification carefully because it is often confused with other Pangio species. Avoid specimens with pinched bellies or poor body condition.',
    breeding: 'Reliable captive breeding details and a repeatable fry-rearing protocol were not verified. Do not substitute reports for other Pangio species as confirmed P. myersi breeding data.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable with small, peaceful fish sharing its cooler, soft-water conditions. Avoid boisterous or predatory tankmates and provide enough bottom cover and food access for the whole group.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan and reliable growth rate.', 'Verify captive breeding, egg incubation and fry first-food details for P. myersi specifically.', 'Establish whether KH/TDS targets are useful for captive maintenance.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Pangio myersi', url: 'https://www.seriouslyfish.com/species/pangio-myersi' },
      { label: 'Aqua Imports — Giant Kuhli Loach (Pangio myersi)', url: 'https://www.aqua-imports.com/product/giant-kuhlii-loach/' },
      { label: 'Tropical Fish & Aquariums — Kuhli Loach guide (distinguishes P. myersi from P. kuhlii)', url: 'https://tropicalfishandaquariums.com/loaches/kuhli-loach/' }
    ],
    appliedResearchNotes: notes(
      'Giant kuhli loach — Pangio myersi (Harry, 1949), formerly Acanthophthalmus myersi. Broad dark bars and caudal-fin markings help separate it from similar Pangio species.',
      'Maximum about 10 cm standard length. A 60 × 30 cm base is a published starting reference; increase floor area for larger groups.',
      'Provide soft sand, leaf litter, shaded retreats and a tight-fitting lid. Protect filter intakes from small specimens.',
      'Reported range: 21–26°C, pH 3.5–7.0 and GH 0–8 dGH. KH/TDS remain unverified; avoid abrupt changes.',
      'Soft sand for burrowing, leaf litter, roots and gentle filtration with safe intakes.',
      'Secretive and social; maintain a group rather than a lone specimen.',
      'Conditional with small peaceful species that share soft-water conditions and will not outcompete it.',
      'Species-specific captive spawning, egg incubation and fry rearing were not verified.',
      feed('Small sinking foods and suitably sized frozen/live invertebrates such as insect larvae, worms and tiny crustaceans.', 'Place food close to sheltered bottom areas, especially after lights dim, and observe the group feeding.', 'Provide multiple feeding spots so shy individuals are not excluded by faster bottom feeders.', 'No verified P. myersi fry first-food schedule was found; do not borrow one from another Pangio species.'),
      'Avoid coarse gravel that can damage the fish or inhibit burrowing. A tight lid is important because the species can jump.',
      'Do not confuse P. myersi with P. kuhlii or P. semicincta; identification can be difficult in young or undernourished imports.'
    )
  }),
  'trigonostigma-espei': profile('trigonostigma-espei', {
    reviewedOn: '2026-12-28',
    identification: 'Lambchop rasbora — Trigonostigma espei (Meinken, 1967), family Cyprinidae. Native to southwestern and southeastern Thailand and southwestern Cambodia. It is often confused with T. heteromorpha and T. hengeli; retain the species identity and check the slimmer lambchop-shaped flank marking.',
    adultSizeAndFootprint: 'Maximum about 3 cm standard length. A specialist profile recommends an aquarium base around 60 × 30 cm for a proper shoal; provide open swimming space within planted cover.',
    originAndHabitat: 'Occurs in gently flowing forest streams and tributaries with submerged vegetation, leaf litter and woody debris. Some habitats are lightly stained by tannins; water chemistry varies by locality, including a documented limestone-area population with neutral-to-alkaline water.',
    waterAndStability: 'Published specialist range: 23–28°C, pH 5.5–7.5 and GH 1–10 dGH. These are reference ranges, not fixed targets. KH and TDS requirements are not established; maintain stable water and avoid sudden changes.',
    flowOxygenSubstrate: 'Use plants, open swimming lanes, gentle flow and shaded margins. A dark substrate and some leaf litter can create a natural display, but maintain water quality and avoid excessive organic accumulation.',
    socialBehaviour: 'Peaceful shoaling fish; keep at least 8–10, preferably more. A proper group reduces nervousness and allows natural male display behaviour.',
    dietAndHealth: 'A small micropredator feeding on insects, worms, crustaceans and zooplankton. Offer fine prepared foods alongside small live or frozen Daphnia, Artemia and bloodworm.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not verified. Colour varies between localities. Confirm that fish are T. espei rather than the similar T. heteromorpha or T. hengeli.',
    breeding: 'Eggs are attached to the underside of broad leaves or similar surfaces. Adults provide no parental care and may eat eggs. A mature, densely planted aquarium may produce occasional fry; a separate dim spawning tank with egg protection can improve survival.',
    communitySuitability: { verdict: 'Yes', reason: 'Generally peaceful and suitable with other small, peaceful fish sharing similar water conditions. Its tiny adult size makes it vulnerable to large fish and predators; keep a proper shoal.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan and long-term health data.', 'Verify exact incubation time and fry first-food timing.', 'Check whether local trade specimens are correctly identified against similar Trigonostigma species.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Trigonostigma espei', url: 'https://www.seriouslyfish.com/species/trigonostigma-espei' }
    ],
    appliedResearchNotes: notes(
      'Lambchop rasbora — Trigonostigma espei (Meinken, 1967). Distinguish it from T. heteromorpha and T. hengeli by the slimmer lambchop-shaped flank marking.',
      'Maximum about 3 cm standard length. A 60 × 30 cm base is a specialist shoal reference.',
      'Planted aquarium with open swimming space, gentle flow and shaded margins.',
      'Reported range: 23–28°C, pH 5.5–7.5 and GH 1–10 dGH. KH/TDS targets remain unverified.',
      'Submerged plants, fine leaf litter, woody cover and open swimming lanes.',
      'Peaceful shoaling fish; maintain at least 8–10, preferably a larger group.',
      'Suitable with small peaceful fish of similar temperament and water needs; avoid large predators.',
      'Eggs attach to the underside of broad leaves. No parental care; protect eggs from adults. Exact fry timing remains unresolved.',
      feed('Fine flakes/granules plus small live or frozen Daphnia, Artemia, bloodworm and other tiny invertebrates.', 'Offer small particles in the water column and observe the whole shoal feeding.', 'Large fish may treat them as prey; use multiple feeding points in mixed shoals.', 'No verified exact fry feeding schedule; newly free-swimming fry require suitably tiny first foods, with particle size increased as they grow.'),
      'Small size makes the species vulnerable to predation and competition. Verify identity because several Trigonostigma are traded under similar names.',
      'Locality affects colour and water conditions. Do not force every population into a single narrow pH target.'
    )
  }),
  'acantopsis-dialuzona-trade-choirorhynchos': profile('acantopsis-dialuzona-trade-choirorhynchos', {
    reviewedOn: '2026-12-28',
    identification: 'Horseface loach (supplier identity unresolved) — the catalogue retains the provisional name Acantopsis dialuzona, but the supplier label “Acanthopsis choirorhynchus” is not sufficient to confirm the species. FishBase notes that records outside the established A. dialuzona range have been reported under the historical Acantopsis choirorhynchos name because the genus has had unresolved identification issues. Do not silently convert the trade label into a confirmed species identity.',
    adultSizeAndFootprint: 'FishBase reports up to 25 cm standard length for A. dialuzona. The trade specimen may not be confirmed as that species, so treat 25 cm as a conservative provisional planning value rather than a guaranteed identity-specific maximum.',
    originAndHabitat: 'A. dialuzona is recorded from Java, Borneo, Sumatra and the Malay Peninsula north to southern Thailand. It inhabits rivers, including swift clear streams with sandy or gravelly bottoms, and feeds on small animals in bottom sediments. The actual origin of the supplier-labelled fish is unknown.',
    waterAndStability: 'FishBase ecological reference for A. dialuzona: pH 6.0–6.5, hardness up to about 10 dH and 25–28°C. These are not a complete aquarium tolerance range and may not apply if the trade specimen is another Acantopsis species. Confirm identity and source water before setting a target.',
    flowOxygenSubstrate: 'Provide a broad, soft sand bed for natural sifting and enough open bottom area. Maintain strong oxygenation and clean water; avoid sharp gravel that can damage the snout and barbels. Exact flow preference should be checked against the confirmed species and locality.',
    socialBehaviour: 'A bottom-sifting loach that takes small animals from substrate. Specialist aquarium guidance describes loose aggregations and recommends keeping a group rather than a lone specimen, but the exact group requirement for this unresolved trade identity remains uncertain.',
    dietAndHealth: 'Offer varied sinking foods and suitable live/frozen invertebrates such as Artemia, Daphnia, Tubifex and bloodworm. Natural feeding involves sifting sediment for insect larvae and small crustaceans. Ensure food reaches the substrate.',
    lifespanGrowthSourcing: 'Captive lifespan and growth data for the supplier-labelled fish are not established. The trade identity and locality must be confirmed; do not assume all fish sold as horseface loaches are A. dialuzona.',
    breeding: 'Reliable species-specific captive breeding and fry-rearing information was not established for this supplier identity. Do not infer a protocol from another Acantopsis species.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful fish that will not compete heavily for bottom foods and that share the confirmed species’ water requirements. Adult size, substrate needs and unresolved identity make it unsuitable for casual placement in a small community aquarium.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm whether the supplier-labelled fish is A. dialuzona or another Acantopsis taxon.', 'Obtain verified source locality and diagnostic photographs/specimen information.', 'Confirm adult size and aquarium footprint for the actual identity.', 'Verify species-specific water, social and breeding requirements.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'FishBase — Acantopsis dialuzona', url: 'https://www.fishbase.org/summary/Acantopsis-dialuzona.html' },
      { label: 'Seriously Fish — Acantopsis choirorhynchos trade identity discussion', url: 'https://www.seriouslyfish.com/species/acantopsis-choirorhynchos' }
    ],
    appliedResearchNotes: notes(
      'Horseface loach — catalogue identity remains provisional. The supplier label “Acanthopsis choirorhynchus” does not prove that the fish is Acantopsis dialuzona.',
      'FishBase records up to 25 cm standard length for A. dialuzona. Use this only as a conservative provisional planning value until the trade identity is resolved.',
      'Provide a broad soft-sand bottom and substantial floor area. A reliable minimum footprint for the actual trade identity is not established.',
      'FishBase ecological reference for A. dialuzona: 25–28°C, pH 6.0–6.5 and hardness up to about 10 dH. Do not treat this as a confirmed aquarium range for the supplier fish.',
      'Soft sand for substrate sifting, open bottom area, good oxygenation and no sharp gravel.',
      'Bottom-sifting loach; reports describe loose aggregations, but exact group needs for this trade identity remain uncertain.',
      'Conditional with peaceful species that do not compete heavily for bottom foods; identity and adult size must be confirmed first.',
      'Species-specific captive breeding and fry-rearing details were not verified for the supplier-labelled fish.',
      feed('Sinking foods and suitable live/frozen invertebrates such as Artemia, Daphnia, Tubifex and bloodworm.', 'Allow the fish to sift soft substrate and supplement with sinking foods placed along the bottom.', 'Fast bottom feeders may exclude it. Use several feeding points and monitor actual body condition.', 'No verified first-food or feeding-frequency schedule for this trade identity was found.'),
      'Avoid sharp substrate and maintain oxygenation. Confirm the fish identity before applying any species-specific treatment or compatibility advice.',
      'Keep the supplier name and scientific assignment provisional. FishBase notes historical Acantopsis identity problems outside the accepted A. dialuzona range.'
    ),
  }, 'research-incomplete'),
  'agamyxis-pectinifrons': profile('agamyxis-pectinifrons', {
    reviewedOn: '2026-12-28',
    identification: 'Spotted Raphael catfish — Agamyxis pectinifrons (Cope, 1870), family Doradidae. Also known as the whitebarred or spotted talking catfish. Native to the Amazon basin. It can be confused with A. albomaculatus; trade names and pale spot patterns alone are not sufficient to separate every specimen.',
    adultSizeAndFootprint: 'FishBase records up to about 15 cm standard length. Allow a substantial adult footprint with floor area, caves and sheltered retreats; a small juvenile display tank is not an adult housing plan.',
    originAndHabitat: 'Native to the Amazon River basin. It is a freshwater, bottom-dwelling thorny catfish. Detailed microhabitat and flow data for the species were limited in the sources reviewed.',
    waterAndStability: 'FishBase ecological reference: 20–26°C, pH 5.8–7.5 and hardness 0–20 dH. These are broad ecological references, not a requirement to use the endpoints. Maintain stable, clean and oxygenated water.',
    flowOxygenSubstrate: 'Provide smooth sand or fine rounded substrate, shaded caves and driftwood or other cover. Use secure filtration and avoid narrow gaps where the fish could become trapped; its defensive pectoral spines can snag nets.',
    socialBehaviour: 'Primarily nocturnal and secretive, often resting in shelters during daylight. It can produce audible sounds when handled or distressed. It is generally described as peaceful, but may swallow very small fish or invertebrates.',
    dietAndHealth: 'An opportunistic bottom-feeding omnivore. Offer sinking prepared foods and varied animal foods such as worms, insect larvae and crustaceans. Feed after lights dim if needed and confirm it receives food rather than relying on leftovers.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not verified. FishBase lists Least Concern in its 2020 assessment. Trade fish may be confused with A. albomaculatus; verify identity and handle carefully because of sharp spines.',
    breeding: 'No reliable routine captive breeding protocol was established in the reviewed references. Do not infer clutch, incubation or fry-care details.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful with appropriately sized fish, but small tankmates and shrimp may be eaten. Provide caves and ensure bottom food access; use caution with other bottom-dwelling species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm a reliable minimum aquarium footprint and captive lifespan.', 'Verify detailed captive diet and feeding frequency.', 'Find repeatable captive breeding and fry-rearing records.', 'Confirm identity against A. albomaculatus in trade specimens.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'FishBase — Agamyxis pectinifrons', url: 'https://www.fishbase.se/summary/Agamyxis-pectinifrons' },
      { label: 'Seriously Fish — Agamyxis pectinifrons', url: 'https://www.seriouslyfish.com/species/agamyxis-pectinifrons' }
    ],
    appliedResearchNotes: notes(
      'Spotted Raphael catfish — Agamyxis pectinifrons (Cope, 1870), also called whitebarred or spotted talking catfish. Check for confusion with A. albomaculatus.',
      'FishBase records up to about 15 cm standard length. Plan for adult floor area, caves and secure retreats.',
      'Use a mature aquarium with sheltered caves, smooth substrate and enough floor area for an adult catfish.',
      'FishBase ecological reference: 20–26°C, pH 5.8–7.5 and hardness 0–20 dH. These are broad references, not precise target endpoints.',
      'Smooth sand or fine rounded substrate, shaded caves, driftwood and secure filter intakes.',
      'Nocturnal and secretive; generally peaceful but may swallow prey-sized fish or invertebrates.',
      'Conditional with fish too large to swallow. Small fish and shrimp are at risk; ensure bottom feeding access.',
      'No reliable routine captive breeding protocol was verified.',
      feed('Sinking omnivore foods and varied worms, insect larvae and crustaceans.', 'Offer food near sheltered bottom areas, especially after lights dim; observe actual intake.', 'Ensure other bottom-dwellers do not monopolise the food; use several feeding points.', 'No verified captive fry first-food schedule was found.'),
      'Defensive pectoral spines can snag nets and injure handlers. Avoid rough handling and narrow hardscape gaps.',
      'Do not confuse A. pectinifrons with A. albomaculatus solely by the common trade name or spot pattern.'
    )
  }),
  'alestopetersius-caudalis': profile('alestopetersius-caudalis', {
    reviewedOn: '2026-12-28',
    identification: 'Yellowtail tetra — Alestopetersius caudalis (Boulenger, 1899), family Alestidae. Native to the lower and middle Congo basin. Also traded as yellow-tailed, yellow-finned or blue Congo tetra; older combinations include Petersius caudalis. It is not the Congo tetra Phenacogrammus interruptus.',
    adultSizeAndFootprint: 'Maximum about 6 cm standard length in specialist aquarium references; FishBase records about 6.2 cm total length. Keep the measurement bases distinct. A long aquarium base around 120 × 30 cm is recommended for a shoal.',
    originAndHabitat: 'Recorded across the lower Congo region and upriver beyond Pool Malebo to the Irebu channel and Lake Tumba outflow. Species-specific microhabitat observations are limited; a flowing river-style aquarium with open swimming room is a reasonable habitat-based design.',
    waterAndStability: 'Published specialist range: 22–26°C, pH 5.0–7.5 and GH 2–15 dGH. FishBase gives ecological references around pH 6.5–7.8 and hardness up to 20 dH. These sources differ in scope; maintain stable conditions rather than chasing range extremes.',
    flowOxygenSubstrate: 'Provide open swimming space, good oxygenation and a river-style arrangement with sand, fine gravel, rounded stones and driftwood. A planted aquarium is also suitable if open swimming lanes remain.',
    socialBehaviour: 'Active, lively and somewhat skittish but generally peaceful. Keep a shoal of at least 8–10. Males display to one another and develop extended fin rays; crowding can increase fin damage.',
    dietAndHealth: 'Likely natural foraging includes small insects, crustaceans and fallen fruit. Offer quality flakes/granules with small live or frozen foods such as Daphnia, Artemia and bloodworm; include some plant/algal content in the prepared diet.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not verified. It is occasionally bred commercially but less commonly than the Congo tetra. Confirm the species because the common trade names overlap with other African tetras.',
    breeding: 'Specialist accounts describe eggs being removed from the adults and incubated separately; fry are raised on microscopic foods before progressing to Artemia nauplii. Exact egg counts and incubation timing remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Generally peaceful and potentially suitable with other medium-sized, peaceful fish sharing its water requirements. It is active and needs a proper shoal and long swimming area; avoid small prey-sized tankmates if adults are much larger.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive lifespan and health sensitivities.', 'Confirm detailed breeding conditions, egg counts and incubation time.', 'Resolve differences between specialist aquarium ranges and ecological water references.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Alestopetersius caudalis', url: 'https://www.seriouslyfish.com/species/alestopetersius-caudalis' },
      { label: 'FishBase — Alestopetersius caudalis', url: 'https://www.fishbase.org/summary/11107' }
    ],
    appliedResearchNotes: notes(
      'Yellowtail tetra — Alestopetersius caudalis (Boulenger, 1899). Also traded as yellow-tailed, yellow-finned or blue Congo tetra; it is distinct from Phenacogrammus interruptus.',
      'Specialist aquarium sources give about 6 cm standard length; FishBase reports about 6.2 cm total length. Do not mix measurement bases.',
      'A 120 × 30 cm base is a published shoal reference. Leave open swimming lanes and provide good oxygenation.',
      'Specialist range: 22–26°C, pH 5.0–7.5 and GH 2–15 dGH. FishBase ecological references differ; avoid chasing endpoints.',
      'River-style layout with sand, fine gravel, rounded stones, driftwood and open swimming space.',
      'Lively, somewhat skittish and generally peaceful. Keep at least 8–10; males display and may damage fins if crowded.',
      'Conditional with peaceful medium-sized species sharing similar water conditions and activity level.',
      'Eggs are removed from adults and incubated separately in specialist breeding accounts; fry begin on microscopic foods then Artemia nauplii.',
      feed('Quality flakes/granules plus small live or frozen Daphnia, Artemia and bloodworm; include plant/algal content.', 'Feed small portions in the water column and observe the full shoal; vary food size.', 'A proper shoal reduces nervousness; avoid larger aggressive fish that prevent feeding.', 'Microscopic foods initially, progressing to Artemia nauplii as fry grow; exact timing and frequency remain unresolved.'),
      'Crowding may lead to fin damage during male displays. Maintain stable water and adequate open swimming space.',
      'Common trade names overlap with other Congo-region tetras. Verify identity before applying the profile.'
    )
  }),
  'rineloricaria-eigenmanni': profile('rineloricaria-eigenmanni', {
    reviewedOn: '2026-12-28',
    identification: 'Common whiptail catfish — Rineloricaria eigenmanni, a loricariid from Colombia and Venezuela. It is frequently sold under the generic name “whiptail catfish”. The reported identifying pattern includes bars that continue around the caudal peduncle and barred fins; check the whole pattern rather than relying on trade label alone.',
    adultSizeAndFootprint: 'Maximum about 15 cm standard length. A specialist profile recommends a base around 90 × 30 cm; the fish is relatively inactive but needs a long bottom area and suitable shelters.',
    originAndHabitat: 'Recorded from Colombia and Venezuela. Found among leaf litter over sandy substrates in both clearwater and sediment-rich whitewater habitats.',
    waterAndStability: 'Published specialist range: 24–29°C, pH 6.0–7.4 and GH 2–15 dGH. KH and TDS targets are not established. Keep water clean, stable and oxygenated.',
    flowOxygenSubstrate: 'Use fine sand with leaf litter, driftwood, rounded stones and shaded caves or tubes. It can live in planted aquaria but does not appreciate very bright lighting.',
    socialBehaviour: 'Peaceful and largely inactive. Species-specific group requirements are not established; provide multiple shelters and observe interactions rather than assuming it must be kept singly or in a large group.',
    dietAndHealth: 'Species-specific diet details are limited. Offer varied sinking foods and suitable vegetable and animal foods; ensure the fish is not outcompeted by more vigorous bottom feeders.',
    lifespanGrowthSourcing: 'Reliable captive lifespan and growth-curve data were not verified. It is often confused with other Rineloricaria species; use caudal-peduncle and fin pattern to confirm identity.',
    breeding: 'Specialist aquarium observations describe this species as relatively easy to breed, with caves or tubes used as spawning sites. Exact clutch size, incubation time and fry first-food schedule were not verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and potentially suitable with calm fish that do not compete heavily for bottom foods. Confirm identity, provide shelters and monitor feeding access; avoid aggressive bottom-dwellers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive lifespan and detailed health sensitivities.', 'Confirm group behaviour and conspecific territoriality.', 'Find reliable clutch, incubation and fry feeding records.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Rineloricaria eigenmanni', url: 'https://www.seriouslyfish.com/species/rineloricaria-eigenmanni' }
    ],
    appliedResearchNotes: notes(
      'Common whiptail catfish — Rineloricaria eigenmanni. It is often sold under a generic whiptail label; look for caudal-peduncle bars that continue around the body and barred fins.',
      'Maximum about 15 cm standard length. A 90 × 30 cm base is a specialist reference.',
      'Provide sand, leaf litter, wood, shaded caves or tubes and subdued lighting.',
      'Reported range: 24–29°C, pH 6.0–7.4 and GH 2–15 dGH. KH/TDS remain unverified.',
      'Sand over leaf litter, driftwood, rounded stones and shelters; avoid very bright lighting.',
      'Peaceful and relatively inactive. Exact group requirements remain unknown.',
      'Conditional with calm fish that do not outcompete it for bottom foods.',
      'Cave/tube spawning is reported and breeding is described as relatively easy; clutch and fry details remain unresolved.',
      feed('Varied sinking foods with suitable vegetable matter and small animal foods; exact species diet proportions are not established.', 'Offer food at sheltered bottom locations and check that the whiptail is actually eating.', 'Avoid vigorous bottom feeders that can exclude it; use multiple feeding locations.', 'No verified species-specific fry first-food schedule was found.'),
      'Identity confusion with other whiptails is common. Avoid bright exposed setups and ensure reliable access to food.',
      'Use the caudal-peduncle and fin pattern to distinguish it from other Rineloricaria species.'
    )
  }),
  'rineloricaria-fallax': profile('rineloricaria-fallax', {
    reviewedOn: '2026-12-28',
    identification: 'Whiptail catfish — Rineloricaria fallax, a loricariid from the upper Rupununi and Branco river basins in Guyana and Brazil. The common trade name is shared with other species; retain the scientific identity in the profile and do not merge it with R. eigenmanni or R. lanceolata.',
    adultSizeAndFootprint: 'Maximum about 15.5 cm standard length. A specialist profile recommends a base around 90 × 30 cm. It is a bottom-dweller and needs adequate floor area and sheltered feeding sites.',
    originAndHabitat: 'Recorded from the upper Rupununi and Branco basins in Guyana and Brazil. Found among leaf litter over sand in shallow flowing water.',
    waterAndStability: 'Published specialist range: 15–25°C, pH 5.8–7.8 and GH 1–25 dGH. This is a wide reported range; avoid sudden shifts and confirm the temperature needs of other tank inhabitants before combining species.',
    flowOxygenSubstrate: 'Use soft sand, leaf litter, driftwood, rounded stones and caves or tubes. Provide good oxygenation and a gentle-to-moderate current; avoid bright exposed layouts.',
    socialBehaviour: 'Peaceful and relatively inactive. It can be easily outcompeted for food. Exact group and conspecific territorial requirements are not established.',
    dietAndHealth: 'Omnivorous; natural foods include aufwuchs and small aquatic crustaceans. Aquarium foods include sinking prepared foods, vegetable matter and suitable live or frozen foods such as bloodworm and Daphnia.',
    lifespanGrowthSourcing: 'Reliable captive lifespan and growth data were not verified. Trade identity is often confused with other whiptail species; check locality and diagnostic features.',
    breeding: 'Cave or tube spawning is reported for the genus and specialist accounts describe R. fallax as readily bred. Exact clutch size, incubation time and fry first-food schedule were not verified.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful with suitable calm tankmates, but easily outcompeted for food. Its cooler reported temperature range may not suit many warm-water community species; assess the full tank rather than relying on temperament alone.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive lifespan and long-term health data.', 'Confirm group requirements and conspecific interactions.', 'Find detailed clutch, incubation and fry-feeding records.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Rineloricaria fallax', url: 'https://www.seriouslyfish.com/species/rineloricaria-fallax' }
    ],
    appliedResearchNotes: notes(
      'Whiptail catfish — Rineloricaria fallax. Keep it distinct from R. eigenmanni and R. lanceolata even though all may be sold under the same common trade name.',
      'Maximum about 15.5 cm standard length. A 90 × 30 cm base is a specialist reference.',
      'Provide a broad sand bed, leaf litter, wood, caves or tubes and a secure, clean bottom area.',
      'Reported range: 15–25°C, pH 5.8–7.8 and GH 1–25 dGH. The temperature range is cooler than many tropical community fish.',
      'Soft sand, leaf litter, driftwood, rounded stones and sheltered caves or tubes.',
      'Peaceful but easily outcompeted for food; group needs are not established.',
      'Conditional with peaceful species that share the cooler temperature range and do not compete for bottom food.',
      'Cave/tube breeding is reported; detailed egg and fry data remain unresolved.',
      feed('Sinking prepared foods, vegetable matter and suitable live/frozen bloodworm, Daphnia and other small invertebrates.', 'Place food on the bottom in sheltered areas and confirm the fish reaches it.', 'Use multiple feeding points; avoid boisterous bottom feeders that monopolise food.', 'No verified R. fallax fry first-food schedule was found.'),
      'Avoid competition at feeding time and keep water temperature appropriate to this species rather than defaulting to a warm tropical setting.',
      'The common trade name is not a reliable species identifier; preserve the scientific distinction between whiptail species.'
    )
  }),
  'rineloricaria-lanceolata': profile('rineloricaria-lanceolata', {
    reviewedOn: '2026-12-28',
    identification: 'Lanceolate whiptail catfish — Rineloricaria lanceolata, a loricariid recorded from Peru and Brazil. It is frequently sold under the generic name whiptail catfish; keep it distinct from R. eigenmanni and R. fallax.',
    adultSizeAndFootprint: 'Specialist aquarium references give about 9.5 cm standard length; FishBase reports a maximum of about 12.3 cm total length. These are different measurement bases and should not be treated as conflicting like-for-like figures. A pair may be kept in a modest footprint, but larger groups need more floor area.',
    originAndHabitat: 'Recorded from Peru and Brazil in the upper Amazon region. Usually found among leaf litter over sandy substrates in clearwater and sediment-rich whitewater habitats.',
    waterAndStability: 'Published specialist range: 25–28°C, pH 6.0–8.0 and GH 5–20 dGH. FishBase ecological data give a wider pH and hardness range. Use the aquarium range as a husbandry reference, not a rigid endpoint.',
    flowOxygenSubstrate: 'Provide soft sand, leaf litter, roots and shaded caves or tubes. Keep lighting subdued and maintain good oxygenation. A planted aquarium can work if the bottom retains sheltered feeding areas.',
    socialBehaviour: 'Very peaceful and relatively inactive. Species-specific group size is not established; pairs are reported in smaller aquaria, while groups require more space. It is easily outcompeted by vigorous or aggressive tankmates.',
    dietAndHealth: 'A bottom-feeding omnivore. Offer varied sinking foods, vegetable matter and suitable live or frozen invertebrate foods. Observe feeding closely because it can lose access to food in busy community tanks.',
    lifespanGrowthSourcing: 'Reliable captive lifespan data were not verified. It is commonly mixed with other species under the general trade name whiptail catfish; confirm the scientific identity.',
    breeding: 'Breeding in suitable aquaria is reported, but fry can be difficult to raise. Provide appropriate caves or tubes and stable water; exact clutch, incubation and first-food details remain unresolved.',
    communitySuitability: { verdict: 'Conditional', reason: 'Peaceful and potentially compatible with calm tankmates, but it needs sheltered bottom feeding and can be outcompeted. Avoid vigorous or aggressive bottom-dwellers.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve differences in reported size using consistent measurement basis and more specimens.', 'Confirm a reliable footprint for groups rather than pairs.', 'Verify captive lifespan and detailed health sensitivities.', 'Find clutch, incubation and fry first-food data.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Rineloricaria lanceolata', url: 'https://www.seriouslyfish.com/species/rineloricaria-lanceolata' },
      { label: 'FishBase — Rineloricaria lanceolata', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=50585&lang=English' }
    ],
    appliedResearchNotes: notes(
      'Lanceolate whiptail catfish — Rineloricaria lanceolata. Keep this species separate from other fish traded simply as whiptail catfish.',
      'Specialist aquarium references report about 9.5 cm standard length; FishBase reports about 12.3 cm total length. These measurement bases differ.',
      'A pair may be kept in a smaller footprint, but provide more floor area for groups. Use sand, leaf litter and shaded shelters.',
      'Reported aquarium range: 25–28°C, pH 6.0–8.0 and GH 5–20 dGH.',
      'Soft sand, leaf litter, roots and shaded caves or tubes; avoid bright exposed layouts.',
      'Very peaceful and inactive; easily outcompeted for food. Group size is not established.',
      'Conditional with calm species that do not compete for bottom foods.',
      'Breeding in suitable aquaria is reported, but fry can be difficult to raise; detailed timing is unresolved.',
      feed('Varied sinking foods, vegetable matter and suitable live/frozen invertebrates.', 'Place food in sheltered bottom areas and confirm the fish reaches it.', 'Avoid vigorous bottom feeders; distribute food across multiple locations.', 'No verified first-food or fry feeding-frequency schedule was found.'),
      'Protect the fish from food competition and maintain clean, oxygenated water.',
      'Do not merge with R. eigenmanni or R. fallax based on the generic trade label.'
    )
  })
};
