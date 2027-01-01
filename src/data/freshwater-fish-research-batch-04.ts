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

export const FRESHWATER_FISH_RESEARCH_BATCH_04: Record<string, Draft> = {
  'apteronotus-albifrons': profile('apteronotus-albifrons', {
    reviewedOn: '2026-12-28',
    identification: 'Black ghost knifefish — Apteronotus albifrons (Linnaeus, 1766), family Apteronotidae. A weakly electric knifefish native to northern and central South America, with records from the Orinoco, Amazon and Paraná–Paraguay systems. It is not an eel and must not be confused with the African knifefish or other South American gymnotiforms.',
    adultSizeAndFootprint: 'Can reach about 50 cm total length. A specialist care profile recommends a minimum base around 180 × 60 cm for one adult; this is a large-fish commitment, not a small juvenile-tank requirement.',
    originAndHabitat: 'Recorded across much of the upper half of South America, from Colombia and Venezuela south through the Amazonian and Paraná–Paraguay regions. Inhabits rivers and streams, often over sand, and may enter flooded forest during the wet season.',
    waterAndStability: 'Published aquarium guidance: 23–28°C, pH 6.0–8.0 and GH 5–10 dGH. These are care-profile ranges; a species-specific KH/TDS target was not verified.',
    flowOxygenSubstrate: 'Provide a soft sand bed, large sheltered retreats, roots or smooth hardscape and subdued lighting. Some current is useful, but prioritise high dissolved oxygen, powerful biological filtration and consistently clean water.',
    socialBehaviour: 'Primarily nocturnal or crepuscular, with poor eyesight. It navigates, locates prey and communicates using a weak electric field. It may become belligerent towards its own kind; a single adult is the safer default unless a very large system can support a carefully planned group.',
    dietAndHealth: 'A predator of aquatic insects, worms and other animal prey. Offer earthworms, prawns and suitable live or frozen invertebrate foods; many individuals learn to accept prepared carnivore foods. Avoid mammalian/avian meat and feeder fish because of nutritional and disease risks.',
    lifespanGrowthSourcing: 'The species can reach 50 cm and is often sold as a small juvenile. A long-term adult housing plan is essential before purchase. A dependable captive lifespan range was not confirmed in this pass; verify source and health, as the species is sensitive to deteriorating water quality.',
    breeding: 'Reliable aquarium breeding details were not established in the reviewed care source. Do not invent a spawning method, egg count, incubation period or fry schedule.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful, suitably large tankmates that cannot be swallowed and will not outcompete or harass it. Small fish and shrimp are prey risks; avoid aggressive, highly active companions. Its adult size rules out ordinary community tanks.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan and reliable growth timeline.', 'Verify species-specific breeding observations and early fry diet.', 'Confirm KH/TDS and any population-specific water variation.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Apteronotus albifrons', url: 'https://www.seriouslyfish.com/species/apteronotus-albifrons' },
      { label: 'FishBase — Apteronotus albifrons', url: 'https://www.fishbase.org/summary/Apteronotus-albifrons.html' }
    ],
    appliedResearchNotes: notes(
      'Common name: Black ghost knifefish. Scientific name: Apteronotus albifrons (Linnaeus, 1766). Family Apteronotidae. Weakly electric South American knifefish; not a true eel.',
      'Maximum about 50 cm total length. Adult size is far larger than the 10 cm juveniles commonly seen in shops.',
      'A specialist reference gives 180 × 60 cm as the minimum adult base for a single fish. Do not use a juvenile purchase size to plan the permanent aquarium.',
      '23–28°C; pH 6.0–8.0; GH 5–10 dGH. KH/TDS targets remain unverified.',
      'Soft sand, dim lighting, secure caves/retreats, driftwood and high oxygen. Maintain powerful filtration and clean water; moderate flow is acceptable.',
      'Uses a weak electric field for orientation and prey detection. Generally peaceful with suitable fish but can fight conspecifics.',
      'Conditional only with peaceful fish too large to swallow. Avoid small fish, shrimp and aggressive or very boisterous tankmates.',
      'Captive breeding method, egg data and fry development were not reliably verified; keep these fields unresolved.',
      feed('Earthworms, prawns, suitable live/frozen aquatic invertebrates and accepted prepared carnivore foods.', 'Feed sinking or targeted meaty foods after lights dim or in sheltered feeding areas; confirm the fish locates and consumes each portion.', 'Its poor eyesight and shy feeding behaviour can lead to missed meals. Ensure fast tankmates do not take all food; avoid prey-sized community fish.', 'A species-specific fry first-food and feeding-frequency protocol was not verified. Do not substitute a generic knifefish schedule.'),
      'Sensitive to accumulated organic waste. Avoid poor water quality, sharp décor and tankmates that intimidate it; do not use feeder fish as a routine food source.',
      'Weak electric organ discharges are used for electrolocation and communication. Adult size and adult tank footprint must be considered before acquisition.'
    )
  }),
  'astronotus-ocellatus': profile('astronotus-ocellatus', {
    reviewedOn: '2026-12-28',
    identification: 'Oscar — Astronotus ocellatus (Agassiz, 1831), family Cichlidae. Native to tropical South America, especially the Amazon and neighbouring basins. Tiger, red, albino and long-finned Oscars are captive colour or fin strains of this species; do not create separate species records for colour morphs.',
    adultSizeAndFootprint: 'Large adults commonly reach 20–28 cm total length, with published maxima around 35–45 cm total length and up to about 35 cm standard length. A specialist profile gives 150 × 60 cm as a starting base for one adult; pairs and groups require substantially more space.',
    originAndHabitat: 'Occurs in the Amazon and adjacent South American drainages. Often found in slow-moving or still forest waters, including shallow areas with submerged roots and marginal vegetation.',
    waterAndStability: 'Published references include 22–28°C, pH about 6.0–8.0 and hardness around 5–19 dH. Maintain stable water and strong biological filtration; KH/TDS species-specific targets were not confirmed.',
    flowOxygenSubstrate: 'Use a soft sand substrate, robust hardscape and large driftwood roots. Oscars dig and rearrange décor, so delicate plants and unstable rock piles are unsuitable. Provide high-capacity filtration and regular large water changes.',
    socialBehaviour: 'An intelligent, robust cichlid that can become territorial, especially as a pair forms and breeds. It is a predator and may swallow smaller fish. Adults produce substantial waste and are often surrendered when their eventual size is underestimated.',
    dietAndHealth: 'Omnivorous but strongly animal-food oriented. Use quality cichlid pellets as a staple with earthworms, prawns, river shrimp, insects and suitable frozen foods. Avoid beef heart, chicken and routine feeder fish; these create nutritional or disease risks.',
    lifespanGrowthSourcing: 'A 10–20 year lifespan is reported in captive-care and risk-screening sources. Commercially bred colour strains are common. Plan for the full adult size and long lifespan before acquisition; do not buy an Oscar for a small community aquarium.',
    breeding: 'Pair-forming substrate spawner. A bonded pair cleans a flat rock or other firm surface, lays eggs and guards the clutch and young. Reports describe clutches reaching around 2,000 eggs. Remove incompatible tankmates if breeding aggression becomes dangerous.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only in a very large, purpose-designed aquarium with robust fish of comparable size and compatible water needs. Small fish, shrimp and delicate bottom dwellers may be eaten or injured. A single adult still needs a very large footprint.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm the upper adult-size range for the specific captive strain.', 'Verify local South African legal and invasive-species schedules.', 'No species-specific KH/TDS target was established.'],
    sources: [
      { label: 'Seriously Fish — Astronotus ocellatus', url: 'https://www.seriouslyfish.com/species/astronotus-ocellatus' },
      { label: 'US Fish and Wildlife Service — Oscar ecological risk screening (2025)', url: 'https://www.fws.gov/sites/default/files/documents/2025-06/ecological-risk-screening-summary-oscar-june-2025.pdf' },
      { label: 'Northern Territory Government — Freshwater pests', url: 'https://industry.nt.gov.au/__data/assets/pdf_file/0011/589574/freshwater-pests.pdf' }
    ],
    appliedResearchNotes: notes(
      'Common name: Oscar. Scientific name: Astronotus ocellatus (Agassiz, 1831). Tiger, red and albino forms are colour strains, not separate species.',
      'Common adult size is about 20–28 cm total length; published maxima reach 35–45 cm total length. Do not use small shop size as an adult estimate.',
      'A specialist reference gives 150 × 60 cm as a starting base for one adult. A pair or group needs substantially more space and filtration.',
      'Published references include 22–28°C, pH 6.0–8.0 and hardness about 5–19 dH. KH/TDS remains unverified.',
      'Soft sand, large stable wood/rocks and open swimming space. Oscars dig and uproot plants; use heavy-duty filtration and routine large water changes.',
      'Large omnivorous predator; intelligent and interactive but territorial when pairing or breeding. Can swallow smaller fish.',
      'Conditional only with robust, similarly sized fish in a very large aquarium. Not suitable for small community fish or shrimp.',
      'Substrate-spawning pair. Eggs are laid on a cleaned hard surface; both parents guard eggs and fry. Clutches can be very large, reported up to around 2,000 eggs.',
      feed('Quality cichlid pellets, earthworms, prawns, river shrimp, insects and suitable frozen foods.', 'Use a measured staple ration with varied animal foods; Oscars beg readily, so do not interpret begging as proof of hunger.', 'Feed at more than one point if suitable companions are present and verify each fish eats. Do not house with fish small enough to be swallowed.', 'After free swimming, provide suitably fine live or prepared fry foods in frequent small portions; exact fry frequency should be adjusted to growth and water quality.'),
      'Overfeeding and high waste loads can rapidly degrade water. Avoid mammalian/avian meat and feeder fish; maintain excellent filtration and quarantine.',
      'A 10–20 year commitment is possible. The species is invasive where released; never release aquarium stock.'
    )
  }),
  'botia-lohachata': profile('botia-lohachata', {
    reviewedOn: '2026-12-28',
    identification: 'Reticulate loach — Botia lohachata Chaudhuri, 1912, family Botiidae. Also sold as Pakistani loach or Y-loach, although “Pakistani” is a misleading trade name because verified records are from India, Nepal, Bangladesh and Pakistan-region reports that need careful locality interpretation. Taxonomic and trade identity within the B. almorhae/lohachata/Kosi/Teesta complex is confused; do not silently substitute B. almorhae or merge distinct locality forms.',
    adultSizeAndFootprint: 'FishBase reports a maximum around 15.4 cm total length; an aquarium care sheet gives 10–13 cm. Plan for at least 15 cm. A dependable species-specific minimum footprint and maximum captive lifespan were not established consistently in the reviewed sources.',
    originAndHabitat: 'Reported from South Asian freshwater drainages, including India, Nepal and Bangladesh. Habitat descriptions include river channels and slower pools over sand, gravel and rocky substrates. Do not use the name “Pakistani loach” as proof of Pakistani origin.',
    waterAndStability: 'FishBase gives 24–30°C, pH 6.0–8.0 and hardness 5–12 dH. A commercial care sheet gives 24–28°C and pH 6.5–7.5. These overlapping values are a provisional guide; species-specific captive tolerance and KH/TDS need stronger evidence.',
    flowOxygenSubstrate: 'Provide a mature, well-oxygenated aquarium with soft sand or smooth fine gravel, rounded stones, wood and multiple secure retreats. Avoid sharp décor and narrow gaps where a loach can become trapped. Keep the aquarium covered.',
    socialBehaviour: 'A social bottom-dwelling botiid loach. General botiid care sources recommend keeping compatible conspecific groups, but a reliable species-specific minimum group size for B. lohachata was not confirmed. Do not keep a lone individual by default without checking social needs and tank capacity.',
    dietAndHealth: 'Omnivorous with a strong invertebrate component. Suitable foods include quality sinking foods, bloodworm, Artemia, Tubifex, worms and occasional vegetable matter. Do not rely on this fish as a snail-control solution.',
    lifespanGrowthSourcing: 'Trade identity may include several similar Botia forms and hybrids. The candidate image is labelled B. almorhae rather than B. lohachata and is not accepted as an exact-species image. Obtain reliable supplier identity and locality information before treating a specimen as B. lohachata.',
    breeding: 'A seasonal upstream spawning migration is reported for related botiid loaches, but a reliable captive breeding protocol, egg count and fry schedule for B. lohachata were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The trade identity, group requirements and adult footprint need better confirmation before a responsible community verdict can be assigned. Do not approve this listing for stocking solely from generic Botia care.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve the trade identity of specimens sold as Pakistani/Yoyo/reticulate loaches and distinguish B. lohachata from B. almorhae, Kosi and Teesta forms.', 'Verify species-specific group size, adult footprint and captive lifespan.', 'Confirm breeding biology and captive fry-rearing data.', 'The existing candidate image identifies B. almorhae and must remain unapproved for this B. lohachata listing.', 'Check current South African import and possession requirements.'],
    sources: [
      { label: 'FishBase — Botia lohachata', url: 'https://www.fishbase.org/summary/SpeciesSummary.php?id=12253&lang=English' },
      { label: 'ITIS — Botia lohachata', url: 'https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=640128' },
      { label: 'Seriously Fish — Botia almorhae species complex and B. lohachata notes', url: 'https://www.seriouslyfish.com/species/botia-almorhae' },
      { label: 'Aquarium Industries — Reticulate loach care sheet', url: 'https://aquariumindustries.com.au/wp-content/uploads/2015/03/Reticulate-Loach.pdf' }
    ],
    appliedResearchNotes: notes(
      'Common name: Reticulate loach. Scientific name: Botia lohachata Chaudhuri, 1912. Pakistani loach and Y-loach are trade names; Pakistani is a misleading geographic label. Do not merge B. lohachata with B. almorhae, Kosi or Teesta forms.',
      'FishBase reports about 15.4 cm total length; a trade care sheet gives 10–13 cm. Plan for the larger reported size until better data are available.',
      'No consistent species-specific minimum footprint was verified. Use a mature, spacious aquarium with secure retreats and account for adult group requirements before stocking.',
      'FishBase: 24–30°C, pH 6.0–8.0, hardness 5–12 dH. A trade care sheet gives 24–28°C and pH 6.5–7.5. Treat this as provisional.',
      'Soft sand or smooth fine gravel, rounded stones, wood and secure shelters. Avoid sharp décor and gaps where a fish can become trapped; keep a tight cover.',
      'Social botiid loach. Generic group recommendations exist, but a species-specific minimum group size is unresolved.',
      'Not assessed until trade identity, group size and adult footprint are better established.',
      'A seasonal upstream spawning migration is reported for related botiids, but no dependable B. lohachata captive breeding protocol was found.',
      feed('Quality sinking foods, bloodworm, Artemia, Tubifex, worms and occasional vegetable matter.', 'Feed varied sinking foods across the bottom and observe actual intake; do not rely on snail predation as a control method.', 'Confirm all loaches reach food; provide multiple feeding points and do not use tankmates to compensate for an undersized group.', 'A species-specific captive fry diet and feeding frequency are not established.'),
      'The trade identity is often confused with closely related Botia forms and hybrids. The candidate image identifies B. almorhae and is not cleared for this record.',
      'Preserve the B. lohachata identity and do not silently substitute B. almorhae. The “Pakistani loach” common name does not prove origin in Pakistan.'
    )
  }, 'research-incomplete'),
  'epalzeorhynchos-bicolor': profile('epalzeorhynchos-bicolor', {
    reviewedOn: '2026-12-28',
    identification: 'Red-tail black shark — Epalzeorhynchos bicolor (Smith, 1931), family Cyprinidae, subfamily Labeoninae. Native to central and western Thailand, especially the Mae Klong and Chao Phraya basins. Formerly placed in Labeo; do not confuse it with the rainbow shark Epalzeorhynchos frenatum.',
    adultSizeAndFootprint: 'Reaches about 12.5 cm standard length; FishBase reports about 13 cm total length. A specialist aquarium profile recommends a base around 120 × 45 cm for one adult, with more space for any attempted group.',
    originAndHabitat: 'Historically recorded from the lower Mae Klong, Chao Phraya and Bang Pakong systems in Thailand. Habitat includes flowing river channels with clear water, sand, gravel and rocks; seasonal floodplain movement may be important.',
    waterAndStability: 'Published aquarium range: 20–26°C, pH 6.0–8.0 and GH 2–15 dGH. FishBase field data include pH 6.5–7.5 and hardness around 15 dH. Maintain high oxygen and stable, clean water.',
    flowOxygenSubstrate: 'Use a river-style layout with sand or smooth gravel, rocks, boulders, roots and hardy attached plants. Moderate flow and high oxygen are beneficial; the species is intolerant of accumulated organic waste.',
    socialBehaviour: 'Becomes increasingly territorial with age and is best kept singly in most home aquariums. It may attack similar-looking fish and claim a large territory. It grazes algae and biofilm but is not an effective substitute for dedicated algae-eating species.',
    dietAndHealth: 'An aufwuchs grazer and omnivore. Offer algae and vegetable-based foods alongside quality prepared foods, bloodworm, Daphnia and Artemia. Provide varied small portions; avoid treating it as an algae-only feeder.',
    lifespanGrowthSourcing: 'Critically Endangered in the wild, with a highly restricted native distribution and severe habitat pressures. The ornamental trade is supplied by commercial captive production. Verify captive-bred provenance and never collect wild fish or release aquarium specimens.',
    breeding: 'Private aquarium breeding is not reliably documented. Commercial production is reported to use controlled or hormone-assisted spawning; do not present this as a home breeding method.',
    communitySuitability: { verdict: 'Conditional', reason: 'Usually best kept singly. Only combine with robust, active, fast-swimming fish in a spacious aquarium; similar-looking algae grazers and vulnerable bottom dwellers may be attacked. It is not a routine peaceful community fish.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm the current IUCN assessment date and status from the latest Red List account; sources reviewed report Critically Endangered.', 'Verify captive lifespan and the extent of commercial hormone-assisted production.', 'Check South African import, possession and invasive-species schedules.'],
    sources: [
      { label: 'Seriously Fish — Epalzeorhynchos bicolor', url: 'https://www.seriouslyfish.com/species/epalzeorhynchos-bicolor' },
      { label: 'FishBase — Epalzeorhynchos bicolor', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Epalzeorhynchos&SpeciesName=bicolor&pda=1&sps=' },
      { label: 'Thailand Office of Natural Resources and Environmental Policy and Planning — Red-tail black shark status', url: 'https://chm-thai.onep.go.th/wp-content/uploads/2021/10/ONEP_V16.pdf' }
    ],
    appliedResearchNotes: notes(
      'Common name: Red-tail black shark. Scientific name: Epalzeorhynchos bicolor (Smith, 1931). Former combination Labeo bicolor. Distinguish from the rainbow shark E. frenatum.',
      'About 12.5 cm standard length; FishBase lists about 13 cm total length. Adult body length, not including the tail, should guide planning.',
      'A specialist profile recommends a 120 × 45 cm base for one adult. Larger space is needed for any carefully managed group.',
      '20–26°C; pH 6.0–8.0; GH 2–15 dGH. Field references are narrower; maintain clean, oxygen-rich water.',
      'River-style setup with sand/smooth gravel, rocks, driftwood and hardy attached plants. Provide moderate flow and high oxygen; keep organic waste low.',
      'Adult fish become territorial and are usually best kept singly. They graze biofilm but are not a dependable algae-cleaning service.',
      'Conditional with robust, active, fast-swimming fish in a spacious tank. Avoid similar-looking territorial species and vulnerable bottom dwellers.',
      'Reliable private aquarium breeding is not documented. Commercial propagation is reported to use controlled or hormone-assisted techniques; no home protocol is established.',
      feed('Algae/spirulina foods, quality flakes or granules, vegetable matter, bloodworm, Daphnia and Artemia.', 'Allow grazing on biofilm but provide deliberate varied meals; feed sinking and mid-water foods in measured amounts.', 'The fish can defend feeding areas. Ensure tankmates can feed without entering its territory and do not add similar-looking competitors.', 'A reliable fry feeding schedule for captive-bred commercial stock was not verified; obtain hatchery-specific guidance rather than guessing.'),
      'Requires clean, oxygenated water and a mature tank. Do not buy it solely as an algae eater; it may become aggressive as it grows.',
      'Wild status is reported as Critically Endangered; aquarium trade specimens are commercially produced. Preserve captive-bred provenance and do not collect wild fish.'
    )
  }),
  'placidochromis-phenochilus': profile('placidochromis-phenochilus', {
    reviewedOn: '2026-12-28',
    identification: 'Mdoka white lips cichlid — Placidochromis phenochilus (Trewavas, 1935), family Cichlidae. A Lake Malawi haplochromine, with the Mdoka form associated with the north-western/northern lake shore. Mature males develop deep blue colour and distinctive pale lips. “Mdoka” is a locality form, not a separate species.',
    adultSizeAndFootprint: 'Published maximum is about 15.7 cm total length; specialist aquarium accounts commonly describe adult males around 17 cm. Plan for a 15–18 cm class cichlid. Minimum tank-volume recommendations vary widely between secondary sources; a reliable species-specific footprint was not established.',
    originAndHabitat: 'Endemic to Lake Malawi. The species is associated with sandy and rocky habitat in the north-western part of the lake, including observations near Mdoka, Chesese and Chirwa Island. It forages near the bottom and may follow larger sand-sifting cichlids to exploit disturbed food particles.',
    waterAndStability: 'Use stable alkaline Lake Malawi conditions. Aquarium sources converge around 24–28°C and pH 7.5–8.5. Hardness recommendations vary; a firm species-specific GH/KH/TDS envelope was not established.',
    flowOxygenSubstrate: 'Provide broad open sand areas for natural foraging, open swimming space and stable rockwork that creates visual breaks and retreats. Strong biological filtration and high oxygen are important. Avoid sharp or coarse substrate that interferes with sand-sifting.',
    socialBehaviour: 'A non-Mbuna hap cichlid. Males display and may defend territories; females are maternal mouthbrooders. It is generally described as less belligerent than many Mbuna, but social behaviour and stocking density still need careful management.',
    dietAndHealth: 'A benthic feeder that takes small invertebrates and food particles from sandy substrate. Offer quality carnivore-leaning Malawi cichlid pellets or granules with suitable frozen foods such as Artemia, mysis and Cyclops. Avoid excessive rich feeding.',
    lifespanGrowthSourcing: 'A dependable captive lifespan was not verified. Preserve the Mdoka locality label and avoid mixing locality forms where breeding could compromise population identity. Prefer captive-bred stock with traceable provenance.',
    breeding: 'Maternal mouthbrooder. The female carries fertilised eggs and developing young in her mouth. Exact brood size, holding duration and fry release timing were not verified in the sources reviewed.',
    communitySuitability: { verdict: 'Conditional', reason: 'Best considered for a large, mature Lake Malawi aquarium with compatible non-Mbuna haps of similar size and temperament. Avoid very aggressive Mbuna, small fish and cramped mixed communities. Locality and breeding-line integrity matter.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify the current conservation assessment and population trend from an authoritative Red List record.', 'Confirm captive lifespan, female mouthbrooding duration and fry-release timing.', 'Resolve minimum adult aquarium footprint; secondary volume advice varies considerably.', 'Confirm species-specific GH/KH/TDS targets and South African legal status.'],
    sources: [
      { label: 'FishBase — Placidochromis phenochilus', url: 'https://www.fishbase.org/summary/2305' },
      { label: 'Konings — The Cichlids Yearbook, observations on P. phenochilus', url: 'https://www.ciclidos-mexico.com/InformativoCM/wp-content/uploads/2022/05/The-Cichlids-Yearbook-Vol-1.pdf' },
      { label: 'NVC Web — Placidochromis phenochilus species profile', url: 'https://www.nvcweb.nl/visbeschrijvingen/malawi/placidochromis-phenochilus-trewavas-1935' },
      { label: 'Fishipedia — Placidochromis phenochilus Mdoka', url: 'https://www.fishi-pedia.com/fishes/placidochromis-phenochilus-mdoka' }
    ],
    appliedResearchNotes: notes(
      'Common name: Mdoka white lips cichlid. Scientific name: Placidochromis phenochilus (Trewavas, 1935). Lake Malawi hap cichlid; Mdoka is a geographic form, not a separate species.',
      'Maximum about 15.7 cm total length; adult males are commonly reported around 17 cm. Do not invent a numerical male/female size difference.',
      'Use a large Lake Malawi aquarium with extensive open sand, open swimming space and rockwork for visual barriers. Published minimum volumes conflict, so no single minimum is asserted.',
      'Around 24–28°C and pH 7.5–8.5 are supported by aquarium sources. GH/KH/TDS values vary and need better species-specific confirmation.',
      'Fine sand is important for natural feeding behaviour. Provide secure rockwork, open swimming areas, high oxygen and strong biological filtration.',
      'A non-Mbuna hap. Males display and may defend territories; females carry broods in the mouth.',
      'Conditional with compatible, similarly sized Lake Malawi non-Mbuna fish. Avoid aggressive Mbuna, tiny fish and cramped mixed setups.',
      'Maternal mouthbrooder. The female holds eggs and developing young; exact incubation duration and fry release timing remain unresolved.',
      feed('Carnivore-leaning Malawi cichlid pellets or granules, Artemia, mysis, Cyclops and other suitable small aquatic invertebrates.', 'Offer sinking foods over open sand where the fish naturally searches for disturbed food particles and benthic invertebrates.', 'Use multiple open feeding areas and confirm females and subordinate fish can feed without persistent harassment.', 'After release, offer suitably fine prepared fry foods and small live/frozen invertebrates. A precise first-feed schedule was not established.'),
      'Use fine sand to reduce feeding-related gill irritation or blockage risk. Avoid excessive rich foods and maintain stable alkaline water.',
      'Preserve the Mdoka locality label. Do not mix locality forms without considering hybridisation and loss of geographic identity.'
    )
  }),
  'betta-mulyadii': profile('betta-mulyadii', {
    reviewedOn: '2026-12-28',
    identification: 'Api-api betta — Betta mulyadii Ding, Lei, Haryono, Shi & Zhang, 2025, family Osphronemidae. A recently described member of the Betta coccina complex from Riau, Sumatra, Indonesia. “Api-api” is the discoverer’s local name, meaning flame/fire and referring to the reddish body and lanceolate caudal fin. It was previously referred to as Betta sp. Riau Red; that older trade/research label is an alias, not a second species.',
    adultSizeAndFootprint: 'The male holotype measured 18.5 mm standard length; paratypes measured 22.4–28.4 mm standard length. These are type-series measurements, not a confirmed maximum adult size or captive growth range.',
    originAndHabitat: 'Currently known from a small swamp in Riau, Sumatra, within an oil-palm plantation and adjacent to oil wells. The exact locality has been withheld by the describing authors because the population may be vulnerable to collection pressure. The habitat is severely disturbed and its remaining range is unknown.',
    waterAndStability: 'The species was described in 2025. A reliable species-specific aquarium temperature, pH, hardness, conductivity or seasonal water range was not established in the accessible taxonomic treatment. Do not copy generic Betta coccina values as if confirmed for this species.',
    flowOxygenSubstrate: 'The type locality is described as a small swamp, but detailed measurements of flow, substrate, vegetation and water chemistry were not verified. Do not prescribe a detailed biotope or water recipe until species-specific field data are available.',
    socialBehaviour: 'Species-specific captive social behaviour, aggression, group structure and compatibility have not been established. It is not safe to infer a community temperament from related Betta species.',
    dietAndHealth: 'A species-specific wild diet and captive feeding study were not located. Do not invent a feeding regime or assume all standard Betta foods are accepted. Any husbandry should be directed by experienced keepers with verified provenance and observation records.',
    lifespanGrowthSourcing: 'The species is known from a severely disturbed, very restricted swamp habitat. The original authors note conversion to plantations and oil-well development and withheld the exact locality to reduce collection pressure. Do not encourage wild collection; captive-bred provenance and conservation status need confirmation.',
    breeding: 'The species description includes images of a male associated with a bubble nest, but a reliable captive breeding protocol, clutch size, incubation period and fry-rearing schedule were not established in the sources reviewed. Do not infer all details from other Betta species.',
    communitySuitability: { verdict: 'Not assessed', reason: 'This species was only formally described in 2025 and species-specific captive-care and compatibility evidence remains insufficient. It should not receive routine stocking approval or be mixed based on generic Betta guidance.' },
    southAfricaLegal: legalPending,
    unresolved: ['Obtain the complete species description and any follow-up field notes for habitat measurements and diagnostic characters.', 'Verify species-specific diet, water chemistry, temperature and captive tolerance.', 'Confirm social behaviour, breeding protocol and fry requirements.', 'Determine current conservation assessment and whether any captive-bred line exists.', 'Do not publish or seek the withheld exact type locality; check South African import requirements.'],
    sources: [
      { label: 'Ding et al. (2025) — ZooKeys 1238, Betta coccina complex and new species', url: 'https://doi.org/10.3897/zookeys.1238.142857' },
      { label: 'Plazi TreatmentBank — Betta mulyadii taxonomic treatment', url: 'https://treatment.plazi.org/GgServer/xhtml/CBF1B16A-91C8-5A5F-AA89-D5FF94D7F18A' },
      { label: 'Eschmeyer’s Catalog of Fishes — Betta mulyadii', url: 'https://research.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=78092' },
      { label: 'Zenodo — supplementary material for ZooKeys 1238', url: 'https://zenodo.org/records/15427905' }
    ],
    appliedResearchNotes: notes(
      'Common name: Api-api betta. Scientific name: Betta mulyadii Ding, Lei, Haryono, Shi & Zhang, 2025. Formerly known as Betta sp. Riau Red. Recently described member of the Betta coccina complex.',
      'Type series: male holotype 18.5 mm standard length; paratypes 22.4–28.4 mm standard length. This is not a verified maximum adult size.',
      'Known from a small swamp in Riau, Sumatra. Exact type locality is deliberately withheld; species-specific aquarium footprint is not established.',
      'No verified species-specific temperature, pH, GH, KH or TDS range was found. Do not substitute generic values from related Bettas.',
      'Field description confirms swamp habitat but detailed substrate, flow, plant cover and water chemistry remain unverified.',
      'Species-specific captive temperament and social structure are unknown. Do not infer compatibility from the genus.',
      'Not assessed. No responsible community verdict can be made from the available species-specific evidence.',
      'The description illustrates a male with a bubble nest, but full captive breeding and fry-rearing details remain unresolved.',
      feed('Species-specific diet evidence is not established. Do not invent staple foods; any trial diet should be guided by experienced keepers and documented observations.', 'Do not assume standard Betta feeding behaviour or acceptance of prepared foods; record observed feeding response and prey size.', 'Community feeding access is not assessed because compatibility and social structure are unknown.', 'Species-specific fry first foods and feeding frequency are unknown; no schedule should be published until documented.'),
      'The type habitat is severely disturbed. Avoid wild collection and do not disclose the exact withheld locality. Do not treat related Betta care sheets as species-specific evidence.',
      'Valid species described in 2025. Api-api means flame/fire. The original paper notes a small, disturbed swamp habitat and a need for further surveys.'
    )
  }, 'research-incomplete'),
  'boraras-merah': profile('boraras-merah', {
    reviewedOn: '2026-12-28',
    identification: 'Phoenix rasbora — Boraras merah (Kottelat, 1991), family Danionidae. Formerly described as Rasbora merah. A miniature cypriniform fish from southern Borneo. It is distinct from the similarly coloured Chili rasbora Boraras brigittae; do not merge them.',
    adultSizeAndFootprint: 'Maximum about 20 mm standard length. A specialist profile recommends at least a 45 × 30 cm base for a small group, despite the fish’s tiny size, because males establish temporary territories during spawning.',
    originAndHabitat: 'Endemic to southern Borneo, with the type locality in the Jelai Bila river basin near Sukamara, Central Kalimantan. Inhabits blackwater streams and rivers associated with peat-swamp forest, leaf litter, twigs and submerged branches.',
    waterAndStability: 'Published aquarium range: 20–28°C, pH 4.0–6.5 and GH 1–5 dGH. These are soft, acidic blackwater conditions; do not move the fish abruptly from its established water chemistry. KH/TDS targets were not established.',
    flowOxygenSubstrate: 'Use a mature, densely planted aquarium with gentle flow, subdued lighting, floating plants, roots and leaf litter over soft sand. Avoid strong current and biologically immature tanks; stability matters more than forcing an extreme pH.',
    socialBehaviour: 'Very peaceful and naturally shoaling, but timid because of its minute size. Keep at least 8–10, preferably more, and use similarly tiny, peaceful tankmates. Males may display and establish temporary territories during spawning.',
    dietAndHealth: 'A micropredator feeding on small insects, worms, crustaceans and zooplankton. Offer suitably small live/frozen Daphnia and Artemia with fine-quality flakes or granules. Newly imported fish may be in poor condition and initially need small live foods.',
    lifespanGrowthSourcing: 'A reliable captive lifespan range was not verified. Its peat-swamp habitat is threatened by plantation development and other land-use changes. Source responsibly and avoid wild collection without verified legal and conservation checks.',
    breeding: 'Continuous egg scatterer with no parental care. Small numbers of eggs may be deposited daily when fish are conditioned. In a mature planted tank some fry may survive; controlled breeding uses a protected egg-collection setup. Eggs hatch in roughly 24–36 hours according to specialist guidance; use source-specific spawning water rather than assuming a general schedule.',
    communitySuitability: { verdict: 'Conditional', reason: 'Suitable only with very small, peaceful fish that share soft, acidic water. Larger or boisterous fish can outcompete or prey on it. It may be kept with compatible dwarf shrimp, but tiny fry and shrimplets may be eaten.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan and growth data.', 'Verify local population-level conservation status and current habitat trend.', 'Confirm exact egg incubation and fry-development timing from primary observations.', 'Check South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Boraras merah', url: 'https://www.seriouslyfish.com/species/boraras-merah' },
      { label: 'Kottelat (1991) — original species description, referenced in Seriously Fish', url: 'https://www.seriouslyfish.com/species/boraras-merah' }
    ],
    appliedResearchNotes: notes(
      'Common name: Phoenix rasbora. Scientific name: Boraras merah (Kottelat, 1991); formerly Rasbora merah. Distinct from Chili rasbora B. brigittae.',
      'Maximum about 20 mm standard length. Tiny adult size does not remove the need for swimming room and a stable mature aquarium.',
      'A specialist profile recommends a 45 × 30 cm base for a group. Use a mature planted blackwater-style setup, not a newly cycled tank.',
      '20–28°C; pH 4.0–6.5; GH 1–5 dGH. Very soft acidic water; avoid abrupt changes. KH/TDS is not specified.',
      'Dense plants, floating cover, roots, leaf litter and soft sand; dim light and gentle filtration. Strong flow is unnecessary.',
      'Peaceful shoaler; keep at least 8–10. Males display and form temporary spawning territories.',
      'Conditional with tiny peaceful species that share soft acidic water. Avoid large, fast or predatory tankmates.',
      'Continuous egg scatterer; no parental care. Small daily batches of eggs may be laid; eggs can be protected from adults in a dedicated breeding setup.',
      feed('Fine flakes/granules, small live or frozen Daphnia, Artemia and other suitably tiny aquatic invertebrates.', 'Offer small particles in the water column; use live foods to establish newly imported or reluctant fish.', 'The fish is easily outcompeted. Provide small foods across several gentle feeding points and avoid large or boisterous tankmates.', 'After free swimming, offer infusoria-sized foods followed by appropriately small live foods such as newly hatched Artemia as mouth size allows; feed tiny portions several times daily while growing.'),
      'Sensitive to immature tanks and abrupt water chemistry swings. Newly imported specimens may be thin or reluctant to accept dry foods.',
      'The southern Borneo peat-swamp habitat is threatened by land conversion. Keep the species separate from B. brigittae in the catalogue.'
    )
  }),
  'syncrossus-hymenophysa': profile('syncrossus-hymenophysa', {
    reviewedOn: '2026-12-28',
    identification: 'Green tiger loach — Syncrossus hymenophysa (Bleeker, 1852), family Botiidae. A large, strongly patterned Southeast Asian tiger loach. It is distinct from Syncrossus helodes; stripe direction and body markings are used to separate them.',
    adultSizeAndFootprint: 'Can reach about 21 cm standard length. A specialist profile recommends a minimum base around 150 × 45 cm for long-term care. This is a large, active loach and should not be planned for a small community aquarium.',
    originAndHabitat: 'Occurs in mainland Southeast Asian river systems, including the Mekong and other regional drainages. It uses structured river habitats with rocks, wood and cover; detailed locality-level ecology varies across its range.',
    waterAndStability: 'Published aquarium guidance: 25–30°C and pH 5.0–7.5. Loaches Online recommends soft water around or below 12 dH. Maintain high oxygen, stable mature water and low organic waste.',
    flowOxygenSubstrate: 'Provide smooth sand or fine gravel, rounded rocks, wood, caves and many secure retreats. Seal gaps where fish could become trapped and use a tight-fitting lid. Good oxygenation and moderate flow are important.',
    socialBehaviour: 'A boisterous, hierarchical botiid. Keep in a group of at least 5–6, preferably more where the aquarium permits; small groups may concentrate aggression on weaker individuals. It can be belligerent and may nip slow-moving or long-finned fish.',
    dietAndHealth: 'Primarily carnivorous but accepts varied foods. Offer quality sinking foods, bloodworm, Tubifex, Artemia, mysis, krill, chopped prawn and occasional vegetables. It may eat snails, but should not be used as a pest-snail control method.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not verified. The species is sometimes confused with S. helodes; confirm stripe orientation and body markings rather than relying on trade name alone.',
    breeding: 'Not reliably bred in home aquaria according to specialist loach references. It is presumed to be a seasonal or migratory spawner in nature; exact eggs, incubation and fry care remain unknown.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with robust, active fish of comparable size in a large aquarium and with careful group management. Avoid small fish, slow-moving fish and long-finned species. Its boisterous behaviour makes it unsuitable for peaceful community tanks.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm range-wide locality data and captive lifespan.', 'Verify whether any documented captive breeding has occurred since the specialist sources were written.', 'Confirm exact GH/KH/TDS tolerance and group size in large aquaria.', 'Check South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Syncrossus hymenophysa', url: 'https://www.seriouslyfish.com/species/syncrossus-hymenophysa' },
      { label: 'Loaches Online — Syncrossus hymenophysa', url: 'https://www.loaches.com/species-index/syncrossus-hymenophysa' }
    ],
    appliedResearchNotes: notes(
      'Common name: Green tiger loach. Scientific name: Syncrossus hymenophysa (Bleeker, 1852). Distinguish from S. helodes using stripe orientation and body markings.',
      'Maximum about 21 cm standard length. A large, active botiid requiring a long-term adult plan.',
      'A specialist profile recommends a 150 × 45 cm minimum base. Maintain a group; increase space for larger groups and compatible tankmates.',
      '25–30°C; pH 5.0–7.5; soft water around or below 12 dH is suggested by loach specialist guidance. KH/TDS not established.',
      'Smooth sand/fine gravel, rounded rock, wood and secure caves. Seal trapping gaps, maintain high oxygen and use a tight cover.',
      'Boisterous, hierarchical and sometimes aggressive. Group size should be at least 5–6; larger groups may be better where space permits.',
      'Conditional only with robust, fast-moving fish of similar size. Avoid small, slow or long-finned species.',
      'Not known to have been bred reliably in aquaria. Seasonal or migratory spawning is presumed; details remain unknown.',
      feed('Quality sinking foods, bloodworm, Tubifex, Artemia, mysis, krill, chopped prawn and occasional vegetable matter.', 'Feed sinking foods across multiple bottom areas so subordinate loaches can feed; vary animal foods and avoid excess.', 'Group hierarchy can exclude weaker fish. Provide several feeding locations and watch for repeated loss of body condition.', 'A reliable captive fry schedule has not been established because routine aquarium breeding is not documented.'),
      'Requires mature, clean, oxygenated water and secure décor. It can trap itself in narrow ornaments or jump from an open aquarium.',
      'Do not confuse with S. helodes. It is not a peaceful small loach and should not be sold as a routine community fish.'
    )
  }),
  'ctenopoma-acutirostre': profile('ctenopoma-acutirostre', {
    reviewedOn: '2026-12-28',
    identification: 'Leopard bushfish — Ctenopoma acutirostre Pellegrin, 1899, family Anabantidae. Also called spotted climbing perch. Native to the middle Congo River basin. It is an ambush predator and a labyrinth fish; it is unrelated to South American leaf fish despite similar leaf-mimicry behaviour.',
    adultSizeAndFootprint: 'Can reach about 15 cm standard length. A specialist profile recommends a base around 120 × 30 cm. It is a long-lived species, with care reports indicating it can survive for more than 15 years.',
    originAndHabitat: 'Occurs in the middle Congo basin, including the Salonga region and several tributaries. Uses dim, vegetated and structurally complex waters with surface cover and submerged roots or branches.',
    waterAndStability: 'Published aquarium range: 20–28°C, pH 5.5–7.5 and GH 2–12 dGH. Maintain stable, clean water and a warm humid air space above the surface.',
    flowOxygenSubstrate: 'Provide subdued lighting, floating vegetation, submerged wood and plant cover. Use a secure lid with a humid air layer; as a labyrinth fish it surfaces to breathe and fry development depends on access to warm humid air.',
    socialBehaviour: 'A patient ambush predator that mimics leaves and debris to approach prey. It may swallow smaller fish and should be kept with tankmates too large to be treated as food. It is generally not a fast open-water swimmer.',
    dietAndHealth: 'Obligate predator. Offer earthworms, prawns, mussels, river shrimp, suitable fish flesh and accepted frozen meaty foods. Some individuals accept prepared foods, but these should not replace a varied animal-based diet. Avoid beef heart, chicken and feeder fish.',
    lifespanGrowthSourcing: 'Can live over 15 years according to specialist care references. Confirm adult identity because it is sometimes sold under the broad name spotted climbing perch. A dependable captive growth curve was not verified.',
    breeding: 'Egg-scattering species. A pair releases floating eggs among surface plants; adults provide no parental care and should be removed after spawning. Eggs hatch in about 48 hours. Fry require access to warm humid air for labyrinth-organ development; early foods include infusoria followed by Artemia nauplii.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with peaceful fish too large to swallow. Small fish, shrimp and fry are prey. Avoid aggressive or highly active tankmates that prevent it from feeding or resting.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm captive lifespan distribution and growth curve.', 'Verify exact breeding seasonality and fry survival factors.', 'Confirm local South African legal status and import requirements.'],
    sources: [
      { label: 'Seriously Fish — Ctenopoma acutirostre', url: 'https://www.seriouslyfish.com/species/ctenopoma-acutirostre' }
    ],
    appliedResearchNotes: notes(
      'Common name: Leopard bushfish. Scientific name: Ctenopoma acutirostre Pellegrin, 1899. Also called spotted climbing perch; it is a Congo-basin labyrinth fish, not a South American leaf fish.',
      'Maximum about 15 cm standard length. Captive-care reports indicate a lifespan exceeding 15 years is possible.',
      'A specialist profile recommends a 120 × 30 cm base. Provide surface cover, hiding places and a secure lid.',
      '20–28°C; pH 5.5–7.5; GH 2–12 dGH. Keep a warm, humid air layer above the water.',
      'Dim light, floating plants, roots and submerged cover. Keep the surface accessible for breathing but prevent escapes.',
      'Ambush predator that mimics leaves and debris. May eat smaller fish and invertebrates.',
      'Conditional with peaceful tankmates too large to swallow. Small fish, shrimp and fry are prey.',
      'Egg scatterer; floating eggs are deposited among plants. Adults provide no parental care; eggs hatch in about 48 hours. Fry need warm humid air for labyrinth-organ development.',
      feed('Earthworms, prawns, mussels, river shrimp and suitable frozen meaty foods; some individuals accept prepared carnivore foods.', 'Offer appropriate animal foods with tongs or at a calm feeding point; allow the fish to strike naturally without competition.', 'It may feed slowly and can be outcompeted. Do not keep with frantic feeders or prey-sized companions.', 'Infusoria for the first couple of days, then suitably sized Artemia nauplii as fry grow; frequent small portions and clean water are required.'),
      'Avoid mammalian and avian meat and routine feeder fish. Maintain a secure cover and do not block access to the surface.',
      'Labyrinth organ development in fry requires warm humid air. Do not remove the lid during early rearing except for necessary maintenance.'
    )
  }),
  'danio-erythromicron': profile('danio-erythromicron', {
    reviewedOn: '2026-12-28',
    identification: 'Emerald dwarf danio — Danio erythromicron (Annandale, 1918), family Danionidae. Endemic to Lake Inle in Myanmar. It was formerly placed in Microrasbora and is sometimes called the emerald dwarf rasbora, but it is a danio. Do not confuse it with Celestichthys margaritatus, the celestial pearl danio.',
    adultSizeAndFootprint: 'Maximum about 20 mm standard length. A specialist profile recommends a base around 60 × 30 cm because dominant males may spar and need space and visual separation.',
    originAndHabitat: 'Endemic to Lake Inle and associated waters in Myanmar. The lake is shallow, with extensive aquatic vegetation and seasonally varying water conditions. It is not a peat-swamp blackwater fish.',
    waterAndStability: 'Published specialist guidance: 20–24°C, pH 7.0–8.0 and GH 12–20 dGH. Lake Inle temperatures are reported to vary seasonally; avoid assuming it needs warm tropical conditions.',
    flowOxygenSubstrate: 'Use a densely planted aquarium with dark substrate, broken sightlines and gentle filtration. Floating plants can provide cover. Avoid adding heavy tannin-leaching leaf litter as this is not characteristic of its natural waters.',
    socialBehaviour: 'A small shoaling fish that can be timid and may be intimidated by larger tankmates. Dominant males can spar and nip fins within the group. Specialist advice favours a large group, ideally 20 or more, to spread aggression and improve confidence.',
    dietAndHealth: 'Likely feeds on small invertebrates, algae and zooplankton. Offer small live or frozen Daphnia and Artemia with fine prepared foods. Newly imported fish may be in poor condition and should be acclimated carefully.',
    lifespanGrowthSourcing: 'A dependable captive lifespan range was not verified. Its restricted Lake Inle range makes locality and habitat conservation relevant; verify captive-bred sourcing and do not collect wild fish without authorization.',
    breeding: 'Egg-scattering spawner with no parental care. Healthy adults may spawn frequently in a mature planted aquarium. A dedicated spawning setup can improve egg survival; protect eggs from adults.',
    communitySuitability: { verdict: 'Conditional', reason: 'Only with similarly small, peaceful fish that share its cooler, harder, alkaline water. Avoid large or boisterous species that outcompete it. Do not confuse it with the warmer-water celestial pearl danio.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive lifespan and current conservation assessment.', 'Confirm Lake Inle seasonal water range and captive acclimation limits.', 'Verify egg incubation and fry first-food timing from a species-specific source.', 'Check South African import and possession requirements.'],
    sources: [
      { label: 'Seriously Fish — Danio erythromicron', url: 'https://www.seriouslyfish.com/species/danio-erythromicron' },
      { label: 'FishBase — Danio erythromicron', url: 'https://www.fishbase.org/summary/Danio-erythromicron.html' }
    ],
    appliedResearchNotes: notes(
      'Common name: Emerald dwarf danio. Scientific name: Danio erythromicron (Annandale, 1918). Formerly Microrasbora erythromicron. Distinct from the celestial pearl danio.',
      'Maximum about 20 mm standard length. Despite its tiny size, males can spar and need room and sight breaks.',
      'A specialist profile recommends a 60 × 30 cm base. Use dense planting and keep a substantial group, ideally 20 or more.',
      '20–24°C; pH 7.0–8.0; GH 12–20 dGH. Lake Inle is cooler and harder than many tropical community tanks.',
      'Dense plants, dark substrate, broken sightlines and gentle filtration. Floating plants are useful; heavy tannin-producing leaf litter is not typical of the natural habitat.',
      'Shoaling but timid; dominant males may nip each other. Larger groups spread aggression and improve confidence.',
      'Conditional with tiny peaceful species sharing cooler, harder, alkaline water. Avoid large or boisterous tankmates.',
      'Egg scatterer with no parental care. Spawning may occur frequently in mature planted tanks; protect eggs from adults.',
      feed('Fine flakes or granules, small live/frozen Daphnia, Artemia and other tiny invertebrates.', 'Offer small foods in the water column and observe that shy fish are feeding; live foods can help newly imported specimens settle.', 'Larger or faster fish can outcompete them. Use a species-focused or very peaceful small-fish community and distribute food widely.', 'After hatching and yolk absorption, use appropriately tiny first foods and increase particle size as fry grow; exact frequency and first-food timing require confirmation.'),
      'Newly imported fish may be in poor condition and can be difficult to acclimatise. Avoid sudden changes and aggressive tankmates.',
      'Lake Inle endemic; do not mistake it for a blackwater species or the celestial pearl danio. Preserve the cooler-water requirement.'
    )
  }),
  'betta-splendens': profile('betta-splendens', {
    reviewedOn: '2027-01-01',
    identification: 'Siamese fighting fish (Betta) — Betta splendens Regan, 1910; family Osphronemidae. Domestic colour and fin forms are selectively bred forms of this species. Some metallic trade strains have complex hybrid ancestry, but do not assume every domestic Betta is a multi-species hybrid.',
    adultSizeAndFootprint: 'Usually about 5–7 cm body length, with show finnage increasing overall length. Provide a heated, covered aquarium with at least 20 L of water and adequate horizontal swimming space; larger, well-structured aquaria are easier to keep stable.',
    originAndHabitat: 'Native to Southeast Asia, especially the lower Mekong and Chao Phraya regions. Wild habitats include shallow, slow-moving or standing waters such as vegetated marshes, floodplains and rice-field margins.',
    waterAndStability: 'Freshwater. A practical captive range is 24–28°C, pH 6.0–8.0 and GH about 4–12 dGH. Keep temperature stable and water clean; domestic strains tolerate a wider chemistry range than some wild Betta species.',
    flowOxygenSubstrate: 'Use gentle filtration with a baffled outlet or sponge filter, dense planting and clear access to the surface. Provide a secure lid, warm humid air space and broad leaves or resting perches near the surface. Avoid strong current, especially for heavy-finned forms.',
    socialBehaviour: 'Adult males are strongly territorial toward other male Betta splendens and may attack fish with similar colours or flowing fins. Individual temperament varies. A single male is the safest default; females are not automatically safe in groups and sororities require specialist management and substantial space.',
    dietAndHealth: 'Primarily insectivorous/carnivorous, taking aquatic and terrestrial invertebrates. Use a quality Betta pellet or small floating granule as a staple, supplemented with Daphnia, Artemia, mosquito larvae and other suitable live or frozen invertebrates. Feed small measured portions once or twice daily, vary the diet, remove leftovers and monitor body condition. Avoid treating plant-heavy generic flakes as a complete staple.',
    lifespanGrowthSourcing: 'Often kept for approximately 2–5 years; lifespan varies with genetics, breeding line, husbandry and health. Many ornamental fish are captive-bred and selected for colour and finnage.',
    breeding: 'Bubble-nest breeder with male paternal care. A compatible conditioned pair is introduced under close supervision in warm, calm water with a floating nest anchor. The male builds and guards the nest; eggs are placed in the bubbles and the male retrieves falling eggs and larvae. Remove the female if aggression escalates and remove the male once fry are free-swimming. Do not publish one fixed egg count or hatch schedule as universal; both vary between pairs and conditions.',
    communitySuitability: { verdict: 'Conditional', reason: 'A single Betta may coexist with carefully selected peaceful tankmates in a sufficiently spacious, planted, low-flow aquarium, but individual temperament determines success. Avoid fin-nippers, persistent fast feeders, similar-looking long-finned fish and any fish that harass the Betta. Shrimp may be hunted; compatibility is not guaranteed.' },
    southAfricaLegal: '',
    unresolved: ['Captive lifespan varies widely and does not support one guaranteed maximum.', 'Exact egg counts, hatch timing and fry development depend on temperature and brood conditions.', 'Community compatibility must be assessed by the individual fish and aquarium layout.'],
    sources: [
      { label: 'University of Florida IFAS — Evolution, Culture, and Care for Betta splendens', url: 'https://ask.ifas.ufl.edu/publication/fa212' },
      { label: 'OATA — How to look after Siamese fighting fish (Bettas)', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-siamese-fighting-fish-bettas/' },
      { label: 'Anabantoid Association of Great Britain — Betta splendens care guidelines', url: 'https://aagb.org/PDF/Bettaguide.pdf' },
      { label: 'Care and Use of Siamese Fighting Fish for Research', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9334006/' }
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Siamese fighting fish (Betta). Scientific name: Betta splendens. Domestic colour and fin forms remain one species record; do not assume every ornamental strain is a multi-species hybrid.'] },
      { section: '2. Physical characteristics', notes: ['Males commonly have longer fins and a more prominent beard; females often have shorter fins and may show an ovipositor. These traits vary by domestic strain, especially in short-fin Plakats.'] },
      { section: '3. Aquarium size and environment', notes: ['Use a heated, covered aquarium of at least 20 L, with gentle filtration, planting, resting leaves and direct surface access.'] },
      { section: '4. Water parameters', notes: ['Target 24–28°C, pH 6.0–8.0 and GH 4–12 dGH for domestic captive strains; stability and clean water matter.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Avoid strong flow. Heavy-finned varieties may struggle in current; use broad-leaved rests and keep sharp decor away from delicate fins.'] },
      { section: '6. Feeding and nutrition', notes: ['Offer small portions of a quality Betta staple and rotate suitable aquatic invertebrates. Monitor intake, body condition and leftovers.'] },
      { section: '7. Behaviour and temperament', notes: ['Keep adult males singly. Female groups are not a beginner default; temperament and hierarchy can change.'] },
      { section: '8. Tankmates and compatibility', notes: ['Compatibility is individual. Avoid persistent fin-nippers, fast competitive feeders and similar-looking long-finned fish; shrimp may be prey.'] },
      { section: '9. Breeding and reproduction', notes: ['Bubble-nest breeder. The male guards the nest and retrieves eggs/larvae; supervise the pair and separate adults at appropriate stages.'] },
      { section: '10. Health and common problems', notes: ['Poor water quality, cold conditions, fin damage and chronic stress increase health risks. A tight lid helps maintain a warm humid air layer above the water.'] },
      { section: '11. Special considerations', notes: ['The labyrinth organ allows atmospheric-air breathing but does not replace clean water, filtration or adequate aquarium space.'] },
      { section: '12. Overall care assessment', notes: ['Easy to moderate depending on fin form and setup; heavy-finned show strains need especially gentle flow and careful fin-health monitoring.'] }
    ]
  }),
};
