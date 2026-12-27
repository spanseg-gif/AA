// Evidence audit applied 2026-12-28; see research/catalogue/fish/brackish-batch-08-research-audit-2026-12-28.md. All ten records intentionally remain research-incomplete.
import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({
  id,
  status: 'research-incomplete',
  ...data,
});

const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified. Check official requirements before acquisition or movement; never release aquarium fish.';
const leafGoblinFeeding = [
  'Adult feeding frequency: No species-specific captive schedule verified. One small measured feeding daily is a cautious starting point only; adjust to body condition and remove uneaten food.',
  'Juvenile feeding frequency: No verified juvenile schedule. Offer appropriately sized small meals daily during growth and confirm that the fish is feeding.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol; captive rearing details remain unresolved.',
  'Suitable food types: Captive reports include live foods during acclimation and frozen brine shrimp, mysis, bloodworms and black mosquito larvae after settling. A complete long-term nutritional plan is not established.',
  'Feeding behaviour and method: Demersal ambush predator; offer small meaty foods close to its resting/strike area. Do not assume it will accept flakes or algae-based foods.',
  'Portion sizes: No measured species-specific ration established; offer modest portions that are consumed promptly without leaving waste.',
  'Feeding access in community aquariums: Do not rely on competition-based feeding. Boisterous or fast fish may outcompete this delicate predator; specialist species-focused housing is safer.',
  'Leftover food and removal: Remove uneaten live or frozen food promptly and siphon organic waste from the soft substrate.',
  'Signs of underfeeding: Progressive thinning, hollow abdomen, poor condition, reduced activity or repeated failure to take offered food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];


const feedingFields = (foods: string, method: string, access: string) => [
  'Adult feeding frequency: No species-specific captive schedule verified; one small measured feeding daily is a cautious starting point only. Adjust to body condition and remove uneaten food.',
  'Juvenile feeding frequency: No verified juvenile schedule; offer appropriately sized small meals daily during growth and confirm that the fish is feeding.',
  'Fry feeding frequency: No verified captive fry schedule or first-food protocol unless stated in the species breeding notes.',
  'Suitable food types: ' + foods,
  'Feeding behaviour and method: ' + method,
  'Portion sizes: No measured species-specific ration established; offer modest portions that are consumed promptly without leaving waste.',
  'Feeding access in community aquariums: ' + access,
  'Leftover food and removal: Remove uneaten live or frozen food promptly and siphon organic waste; avoid allowing meaty foods to foul the aquarium.',
  'Signs of underfeeding: Progressive thinning, pinched or hollow abdomen, poor growth, reduced activity or repeated failure to reach food.',
  'Signs of overfeeding: Persistent leftovers, bloating, excess waste, fouled substrate or deteriorating water quality.'
];

const applied = (
  identity: string, size: string, habitat: string, water: string, setup: string,
  diet: string, social: string, compatibility: string, breedingNotes: string,
  unresolvedNotes: string, feedingNotes: string[]
) => [
  { section: '1. Fish identification', notes: [identity, habitat] },
  { section: '2. Physical characteristics', notes: [size, 'No male/female size difference is shown because a reliable species-specific difference has not been established.'] },
  { section: '3. Aquarium size and environment', notes: [setup, 'No unverified minimum aquarium volume or footprint is invented.'] },
  { section: '4. Water parameters', notes: [water] },
  { section: '5. Substrate and aquarium layout', notes: [setup] },
  { section: '6. Feeding and nutrition', notes: [diet, ...feedingNotes] },
  { section: '7. Behaviour and temperament', notes: [social] },
  { section: '8. Tankmates and compatibility', notes: [compatibility] },
  { section: '9. Breeding and reproduction', notes: [breedingNotes] },
  { section: '10. Health and common problems', notes: ['Captive disease profile and medication sensitivities are not established; maintain stable, clean, well-oxygenated water and avoid unverified treatments.', unresolvedNotes] },
  { section: '11. Special considerations', notes: [legalPending, 'No exact-identity image with a verified AA reuse licence has been cleared.'] },
  { section: '12. Overall care assessment', notes: ['Research-incomplete educational record. It is not a completed care profile or stocking approval.', compatibility] }
];

export const BRACKISH_FISH_RESEARCH_BATCH_08: Record<string, Draft> = {
  'neovespicula-depressifrons': profile('neovespicula-depressifrons', {
    reviewedOn: '2026-12-28',
    identification: 'Leaf Goblinfish — Neovespicula depressifrons (Richardson, 1848), family Tetrarogidae (waspfishes). Trade names include Freshwater Waspfish, Butterfly Goby and Freshwater Lionfish; “goby” and “lionfish” are misleading trade labels because this is a waspfish, not a true goby or a lionfish. The accepted species account treats Neovespicula as a monotypic genus.',
    adultSizeAndFootprint: 'Maximum published size is about 10 cm total length. No reliable species-specific minimum aquarium volume or footprint has been established. Provide a broad, soft-bottomed area with secure retreats and enough room to turn without contacting décor; do not invent a minimum tank size.',
    originAndHabitat: 'Indo-West Pacific, with verified distribution in Indonesia, New Guinea and the Philippines; reports from Japan are considered erroneous. A demersal coastal species associated with brackish and marine habitats. Juveniles have also been recorded in freshwater, but this does not establish long-term freshwater suitability.',
    waterAndStability: 'Published records list a tropical temperature range of 22–28°C. Salinity guidance conflicts in detail: one aquarium report describes specimens maintained at approximately 1–2 ppt, while a later specialist account says the species needs brackish water or seawater long-term and will not persist in freshwater. Treat 1–2 ppt as one reported setup, not a universal target; exact SG/ppt, pH, GH, KH and TDS requirements remain unresolved. Avoid abrupt salinity changes.',
    flowOxygenSubstrate: 'Use a soft sand substrate and provide several shaded hiding places. It is a demersal ambush fish; avoid sharp décor and ensure stable, well-filtered water with adequate oxygenation. Species-specific current and filtration rates have not been established.',
    socialBehaviour: 'Aquarium observations describe it as relatively peaceful toward fish it cannot swallow, but it is a predator and will eat small fishes. It is delicate and vulnerable to boisterous or fin-nipping tankmates. No dependable minimum group size or conspecific social requirement has been established; do not assume it is a shoaling species.',
    dietAndHealth: 'A carnivorous ambush predator. Captive accounts report live foods during acclimation and later acceptance of frozen brine shrimp, mysis, bloodworms and black mosquito larvae. Prepared staple acceptance and long-term nutritional balance need further evidence. Venom glands occur at the bases of some spines; stings can be very painful. Never handle directly and use particular care during netting and maintenance.',
    lifespanGrowthSourcing: 'Maximum published size is about 10 cm TL. Captive lifespan, growth rate, reliable captive-bred supply and long-term success in home aquariums are not established. It appears only occasionally in the ornamental trade; trade occurrence is not evidence of routine suitability.',
    breeding: 'No dependable species-specific aquarium spawning, egg, larval or parental-care protocol was located. Do not infer breeding details from other waspfishes.',
    communitySuitability: {
      verdict: 'No',
      reason: 'Not recommended for a routine community aquarium. It is a delicate venomous-spined ambush predator that may consume small fish, and its long-term salinity and captive-care requirements are incompletely documented. Keep this as an educational specialist-research record, not stocking approval.'
    },
    southAfricaLegal: legalPending,
    unresolved: [
      'Verify species-specific pH, GH, KH, TDS and a reproducible long-term salinity target.',
      'Resolve whether the reported 1–2 ppt setup is suitable beyond the specimens and conditions described.',
      'Establish minimum aquarium footprint, filtration, flow and oxygen requirements from reliable captive evidence.',
      'Confirm prepared-food acceptance, nutritional balance and a long-term feeding protocol.',
      'Research captive lifespan, growth and any reliable captive-breeding evidence.',
      'Check current South African import, possession, transport and invasive-species requirements against official sources.',
      'No exact-identity reusable image with verified permission/licence has been cleared.'
    ],
    sources: [
      { label: 'Eschmeyer’s Catalog of Fishes — Neovespicula depressifrons', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=42557' },
      { label: 'FishBase — Neovespicula depressifrons summary', url: 'https://www.fishbase.se/summary/Neovespicula-depressifrons' },
      { label: 'Practical Fishkeeping — Leaf goblinfish care account', url: 'https://www.practicalfishkeeping.co.uk/features/leaf-goblinfish-neovespicula-depressifrons/' },
      { label: 'Aquarium Glaser — Neovespicula depressifrons', url: 'https://www.aquariumglaser.de/en/fisharchive/neovespicula-depressifrons-4/' }
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: ['Common name: Leaf Goblinfish.', 'Scientific name: Neovespicula depressifrons (Richardson, 1848), family Tetrarogidae.', 'Trade aliases include Freshwater Waspfish and Butterfly Goby; the latter is not a true goby. “Freshwater Lionfish” is also a misleading trade label.', 'The accepted taxonomic account recognises Neovespicula depressifrons as valid; reports from Japan are considered erroneous.'] },
      { section: '2. Physical characteristics', notes: ['Maximum recorded adult size: approximately 10 cm total length.', 'No reliable sex-specific body-size difference has been established; do not show separate male/female sizes.'] },
      { section: '3. Aquarium size and environment', notes: ['Habitat-led setup: soft sand, shaded retreats and a quiet demersal resting area.', 'No species-specific minimum aquarium dimensions or volume have been verified; do not substitute a generic waspfish minimum.'] },
      { section: '4. Water parameters', notes: ['Temperature: Published records list 22–28°C.', 'Salinity: one aquarium account reports 1–2 ppt for its specimens; another specialist account states long-term brackish water or seawater is needed. The exact universal target remains unresolved.', 'pH, GH, KH and TDS: species-specific captive targets not established.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use soft sand and secure shaded hiding places; avoid sharp décor that could injure the fish or aquarist during maintenance.'] },
      { section: '6. Feeding and nutrition', notes: leafGoblinFeeding },
      { section: '7. Behaviour and temperament', notes: ['Demersal ambush predator; aquarium reports describe it as relatively peaceful but it will eat small fishes.', 'Delicate; avoid boisterous or fin-nipping tankmates. Group size and conspecific behaviour remain unverified.'] },
      { section: '8. Tankmates and compatibility', notes: ['Community aquarium suitability — No for routine community stocking: small fish are prey, the fish has venomous spines and its captive-care requirements remain incomplete.'] },
      { section: '9. Breeding and reproduction', notes: ['Species-specific captive spawning, egg, larval and parental-care information was not verified.'] },
      { section: '10. Health and common problems', notes: ['Some spines have venom glands at their bases. A sting can be very painful; never handle directly and take care when netting or working in the aquarium.'] },
      { section: '11. Special considerations', notes: ['No exact-identity reusable image with verified permission/licence has been cleared.', legalPending] },
      { section: '12. Overall care assessment', notes: ['Overall care assessment: specialist/educational record only; not recommended for routine home community stocking. Long-term salinity and husbandry evidence remains incomplete.'] }
    ]
  }),

  'mugilogobius-tigrinus': profile('mugilogobius-tigrinus', {
    reviewedOn: '2026-12-28',
    identification: 'Tiger Dwarf Goby — Mugilogobius tigrinus Larson, 2001, family Gobiidae. A tiny mangrove goby; “Tiger Goby” is a common trade name. Do not confuse it with unrelated tiger-pattern gobies.',
    adultSizeAndFootprint: 'Published records give approximately 2.25 cm standard length. A South African specialist retailer reports around 2.5 cm and nano-aquarium maintenance, but a species-specific minimum footprint has not been independently established. Provide mature, stable water, fine substrate and multiple small retreats.',
    originAndHabitat: 'Eastern Indian Ocean and western central Pacific, including peninsular Thailand, Malaysia and Singapore, with a Sri Lankan collection record. Occurs in shallow small mangrove creeks and pools. Natural habitat evidence supports Brackish placement; aquarium tolerance of hard alkaline freshwater is not proof of a natural freshwater population.',
    waterAndStability: 'A specialist husbandry source reports 22–27°C. No robust species-specific pH, GH, KH, TDS or numerical aquarium salinity target was verified. Local captive reports describe success in hard alkaline freshwater and low brackish water; match the specimen’s origin and acclimation rather than assuming one universal target.',
    flowOxygenSubstrate: 'Use a mature, well-filtered aquarium with gentle to moderate circulation, stable oxygenation, fine substrate and small caves or dense cover. Avoid strong unbroken current in a nano setup. Exact flow and oxygen targets are not established.',
    socialBehaviour: 'A 2026 husbandry account describes wild fish as secretive but active in planted aquaria, where individuals can coexist when sufficient shelters are provided; it does not describe a schooling fish. Males perform display behaviour and may guard the eggs. The report notes air-breathing ability and jumping when stressed; use a secure cover. These are reported husbandry observations, not proof that poor oxygenation is safe.',
    dietAndHealth: 'A small micropredator. Recent husbandry observations report wild consumption of micro-invertebrates and organic debris; captive fish accepted Artemia biomass, small pellets, flakes and powdered feeds. Larval weaning in hatchery production progressed from ciliates, copepod nauplii and rotifers to Artemia nauplii and then pellets. Match food size to the fish and verify acceptance; these results do not establish that every aquarium specimen accepts dry food.',
    lifespanGrowthSourcing: 'Maximum published size is about 2.25 cm SL. Captive lifespan, growth rate and the proportion of captive-bred stock in trade remain unresolved. A South African retailer lists the species, but trade availability does not establish provenance or legal status.',
    breeding: 'Captive seed production has been achieved in a brackishwater hatchery. The species is a substrate spawner: females attach sticky eggs to the roof of a shelter, and the male guards and cleans the clutch. Hatchery reports give about 500–750 eggs per spawning. Published hatchery observations describe larval first foods as ciliates and copepod nauplii, followed by rotifers, Artemia nauplii and later pellets during hatchery weaning. A complete home-aquarium protocol and independent replication remain outstanding.',
    communitySuitability: { verdict: 'Conditional', reason: 'Potentially suitable only for a mature, species-focused nano aquarium with appropriately tiny peaceful tankmates and reliable small foods. Captive evidence is promising, but long-term water targets and community compatibility are not sufficiently established for an unconditional recommendation.' },
    southAfricaLegal: legalPending,
    unresolved: ['Resolve the difference between broad salinity tolerance reported in a 2026 husbandry account and the brackish/mangrove habitat classification; do not infer that all populations have identical needs.', 'Verify the reported aquarium temperature and pH recommendations independently and establish GH, KH, TDS and long-term captive ranges.', 'Confirm whether captive feeding and larval-weaning results are reproducible outside the hatchery.', 'Establish a complete home-aquarium breeding, incubation and fry-rearing protocol.', 'Confirm lifespan, disease sensitivities and South African import, possession, transport and invasive-species requirements.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'NACA Aquaculture Asia — The tiger dwarf goby: A pocket-sized jewel of the brackishwater (9 December 2026)', url: 'https://enaca.org/?id=1535' },
      { label: 'FishBase — Mugilogobius tigrinus', url: 'https://www.fishbase.se/summary/Mugilogobius-tigrinus' },
      { label: 'ICAR-CIBA — captive breeding and seed production protocol', url: 'https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/' },
      { label: 'McMerwe — Tiger Goby captive-care account', url: 'https://mcmerwe.co.za/shop/tiger-goby-mugilogobius-tigrinus/' },
      { label: 'Reeflex — Mugilogobius tigrinus', url: 'https://eng.reeflex.net/tiere/5234_Mugilogobius_tigrinus.htm' }
    ],
    appliedResearchNotes: applied('Mugilogobius tigrinus', 'Approximately 2.25 cm SL; tiny mangrove goby.', 'Shallow small mangrove creeks and pools; natural brackish habitat.', '22–27°C is a secondary captive recommendation; no robust species-specific pH, hardness or SG target.', 'Fine substrate, stable filtration, small shelters and gentle to moderate flow.', 'Small micropredator; newly hatched brine shrimp, copepods and other tiny live/frozen foods.', 'Some territoriality around retreats; multiple fish may coexist when cover is adequate.', 'Conditional for a mature, species-focused nano aquarium; not a proven general community fish.', 'Substrate spawner with parental care; hatchery seed production reported, 500–750 eggs per spawning.', 'Captive water targets, fry protocol, lifespan and South African legal status remain unresolved.', feedingFields('micro-invertebrates; Artemia biomass and suitably small zooplankton; hatchery juveniles were weaned to pellets, flakes and powdered feeds are reported for captive fish', 'A micropredator that takes very small prey; target-feed near cover and observe each fish swallowing food.', 'Only tiny peaceful tankmates that cannot outcompete or consume it; ensure individual access to small foods.'))
  }),

  'mangarinus-waterousi': profile('mangarinus-waterousi', {
    reviewedOn: '2026-12-28',
    identification: 'Chiseltooth Goby — Mangarinus waterousi Herre, 1943, family Gobiidae. The vernacular name recorded in taxonomic databases Bia. Keep this identity distinct from the Tiger Dwarf Goby.',
    adultSizeAndFootprint: 'Maximum published size is approximately 4.8 cm standard length. No validated home-aquarium minimum footprint or volume was found. Provide a mature, covered aquarium with fine substrate, small shelters and room for a small group without crowding.',
    originAndHabitat: 'Recorded from Japan, the Philippines, Indonesia, Palau and Micronesia. The type locality is a mangrove swamp; specimens have also been collected in a river. Natural-history records include freshwater, brackish and marine environments and an amphidromous life history.',
    waterAndStability: 'No dependable species-specific captive temperature, pH, GH, KH, TDS or salinity target was located. Do not borrow the Tiger Dwarf Goby parameters or set a universal SG. Match collection history and maintain stable, well-oxygenated water.',
    flowOxygenSubstrate: 'A fine substrate with small retreats and gentle circulation is a cautious habitat-led setup. Exact current, oxygen and filtration requirements have not been established.',
    socialBehaviour: 'Captive hatchery reports confirm parental care. Hatchery observations describe sex-linked colour and papilla differences used in broodstock management. Detailed home-aquarium group structure, territoriality and stocking density remain poorly documented; do not infer a shoal size.',
    dietAndHealth: 'Species-specific wild diet and captive feeding trials remain poorly documented. Offer appropriately tiny live or frozen invertebrate foods as a cautious starting point and monitor acceptance; a complete staple diet has not been verified.',
    lifespanGrowthSourcing: 'Maximum published size is about 4.8 cm SL. Captive lifespan, growth rate and commercial availability are not established. Data-deficient conservation assessment is not a measure of aquarium suitability.',
    breeding: 'Captive maturation, breeding and larval rearing have been achieved in hatchery conditions. The goby is a substrate spawner with parental care. One institutional report gives 800–1,000 eggs per spawning, while a separate annual report records 1,150 ± 120 eggs per spawning, at intervals averaging 14.35 ± 1.73 days; these figures conflict and must remain separate pending the underlying study protocol. The annual report gives adhesive oval-to-pear-shaped eggs about 1.336 ± 0.04 mm long and 0.38 ± 0.09 mm wide, with hatching after approximately 90.13 ± 0.15 hours. Males and females show reported colour and papilla differences. Home-aquarium replication and full fry protocol remain open.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small brackish-estuary goby with successful hatchery breeding, but routine aquarium husbandry, feeding and compatibility are not yet well documented. Treat as a specialist research candidate rather than a proven community species.' },
    southAfricaLegal: legalPending,
    unresolved: ['Establish species-specific captive temperature, pH, hardness, TDS and salinity targets.', 'Confirm adult social behaviour, group size and territorial requirements.', 'Verify natural diet and reliable prepared-food acceptance.', 'Resolve the 2025 public-summary fecundity estimate (800–1,000 eggs) against the 2024 annual-report estimate (1,150 ± 120 eggs); obtain the underlying hatchery methods and larval feeding schedule.', 'Confirm lifespan, disease sensitivities and South African legal/import status.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'ICAR-CIBA Annual Report 2024 — breeding and embryonic development of Mangarinus waterousi, p. 94', url: 'https://ciba.res.in/wp-content/uploads/2025/10/2024.pdf#page=96' },
      { label: 'FishBase — Mangarinus waterousi', url: 'https://www.fishbase.se/summary/Mangarinus-waterousi' },
      { label: 'ICAR-CIBA — captive breeding and seed production protocol', url: 'https://www.ciba.res.in/events/icar-ciba-has-developed-breeding-and-seed-production-protocols-for-two-high-value-brackishwater-ornamental-fish-species-tiger-dwarf-goby-and-chiseltooth-goby-under-captivity/' }
    ],
    appliedResearchNotes: applied('Mangarinus waterousi', 'Approximately 4.8 cm SL.', 'Mangrove swamp and river records; freshwater, brackish and marine environments with amphidromous life history.', 'No verified species-specific captive temperature, pH, hardness or salinity target.', 'Fine substrate, small shelters, stable filtration and gentle circulation are cautious setup choices.', 'Species-specific diet remains poorly documented; begin with appropriately tiny live/frozen invertebrates and confirm acceptance.', 'Parental care is reported in hatchery breeding; home aquarium group behaviour remains unresolved.', 'Conditional specialist research candidate; do not assume general community suitability.', 'Captive hatchery breeding achieved; substrate spawner with parental care. Public reports differ: 800–1,000 versus 1,150 ± 120 eggs; annual report gives ~90-hour incubation.', 'Home aquarium water targets, feeding protocol, social needs and legal status remain unresolved.', feedingFields('appropriately tiny live or frozen invertebrates as a cautious starting point; species-specific natural diet and prepared staple foods remain unverified', 'Offer small foods close to the fish and observe individual feeding; do not infer feeding mode from other gobies.', 'Do not combine with large or boisterous species; provide multiple feeding points until group behaviour is better understood.'))
  }),

  'butis-koilomatodon': profile('butis-koilomatodon', {
    reviewedOn: '2026-12-28',
    identification: 'Mud Sleeper — Butis koilomatodon (Bleeker, 1849), family Butidae. Also called Mud Gudgeon in some references. Do not confuse it with the already-listed Duckbill Sleeper, Butis butis.',
    adultSizeAndFootprint: 'Published records report a maximum of 10.7 cm total length; a specialist aquarium source reports about 8 cm. No validated minimum aquarium footprint was located. Allow a broad soft-bottomed area, secure retreats and enough space to reduce territorial encounters.',
    originAndHabitat: 'Indo-Pacific species recorded from the western Indian Ocean through Southeast Asia. It occurs in tidal estuaries and coastal waters; records span freshwater, brackish and marine environments and an amphidromous life history.',
    waterAndStability: 'No reliable universal captive temperature, pH or hardness range was established in the sources reviewed. A specialist aquarium account recommends 5–10 g/L salt for long-term keeping, but this is that source’s husbandry recommendation, not a measured universal requirement. Do not convert it into a mandatory target.',
    flowOxygenSubstrate: 'Use a soft sand substrate, stable well-filtered water and numerous smooth shelters. Avoid sharp gravel and ensure sufficient oxygenation. Species-specific current requirements remain unknown.',
    socialBehaviour: 'A predatory sleeper that may be quarrelsome toward conspecifics. It can take small fish and shrimps. A solitary setup is the cautious default unless a sufficiently structured larger system and compatible individuals are demonstrated.',
    dietAndHealth: 'Carnivorous. Aquarium observations report acceptance of frozen Artemia and bloodworm; other suitable meaty foods may be offered in appropriately sized portions. Do not use feeder fish or mammal/bird meat as staple foods.',
    lifespanGrowthSourcing: 'Maximum published size is 10.7 cm TL, with aquarium reports around 8 cm. Captive lifespan, growth rate and reliable captive-bred availability remain unknown.',
    breeding: 'A 2019–2020 Mekong Delta field study found Butis koilomatodon to be a multi-spawner, with mature fish present throughout the year and year-round spawning indicated. Batch fecundity was reported as 3,085–32,087 eggs per female. These are wild reproductive data from estuarine/coastal populations, not a captive breeding protocol; aquarium spawning triggers, egg care and fry rearing remain unverified.',
    communitySuitability: { verdict: 'Conditional', reason: 'A small but predatory and quarrelsome sleeper. Consider only in a specialist brackish setup with robust tankmates too large to swallow; small fish and shrimp are at risk. A solitary arrangement is the cautious choice.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify captive temperature, pH, GH, KH, TDS and long-term salinity requirements.', 'Confirm minimum footprint and whether solitary housing is necessary.', 'Establish long-term diet, feeding frequency, lifespan and disease sensitivities.', 'Wild reproductive biology is documented, but captive spawning, egg care and fry-rearing methods remain unverified.', 'Check South African import, possession and invasive-species requirements.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'PubMed — First reference on reproductive biology of Butis koilomatodon in Mekong Delta, Vietnam', url: 'https://pubmed.ncbi.nlm.nih.gov/37170320/' },
      { label: 'FishBase — Butis koilomatodon', url: 'https://www.fishbase.org/summary/Butis-koilomatodon.html' },
      { label: 'Aquarium Glaser — Butis koilomatodon', url: 'https://www.aquariumglaser.de/en/25-perchlike-fishes/25f-perchlike-fishes-6-gobies/butis_koilomatodon_en/' },
      { label: 'Fishes of Andaman Sea — Butis koilomatodon', url: 'https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/eleotridae/02.html' }
    ],
    appliedResearchNotes: applied('Butis koilomatodon', 'Maximum about 10.7 cm TL; aquarium source reports about 8 cm.', 'Tidal estuaries and coastal waters; freshwater, brackish and marine records.', 'A specialist source recommends 5–10 g/L salt for long-term care; this is not a universal target. Exact temperature, pH and hardness remain unresolved.', 'Soft sand, smooth shelters, stable filtration and adequate oxygenation.', 'Carnivorous; aquarium reports include frozen Artemia and bloodworm.', 'Predatory and quarrelsome toward conspecifics; solitary housing is the cautious default.', 'Conditional specialist fish only; small fish and shrimp may be eaten.', 'Captive breeding and fry care not verified.', 'Exact water targets, footprint, lifespan, diet schedule and legal status remain unresolved.', feedingFields('frozen Artemia, bloodworm and other appropriately sized meaty invertebrate foods; avoid feeder fish and mammal/bird meat as staples', 'A predatory bottom-dweller; offer food close to its shelter and monitor whether it accepts frozen items.', 'Keep away from small fish, shrimp and slow tankmates; ensure it receives food without aggressive competition.'))
  }),

  'pseudogobius-javanicus': profile('pseudogobius-javanicus', {
    reviewedOn: '2026-12-28',
    identification: 'Java Fat-nose Goby — Pseudogobius javanicus (Bleeker, 1856), family Gobiidae. Also called Javanese Fat-nose Goby. Keep it distinct from other Pseudogobius species and unidentified fat-nose gobies.',
    adultSizeAndFootprint: 'A museum account records about 3.4 cm standard length; a Singapore field account reports up to about 6 cm. These are different length/reporting contexts and should not be merged into a precise single maximum. No captive minimum aquarium footprint is established.',
    originAndHabitat: 'Indo-West Pacific. Commonly observed in mangroves and tidal estuaries, including sandy-mud bottoms. Field observations also record adults in the sea, estuaries and rivers; no species-specific captive salinity target is established.',
    waterAndStability: 'No reliable species-specific aquarium temperature, pH, hardness or SG range was verified. Do not copy parameters from Bumblebee Gobies or other Pseudogobius species. Match known collection conditions and avoid abrupt salinity changes.',
    flowOxygenSubstrate: 'A soft sandy-mud substrate and sheltered mangrove-style layout are consistent with observed habitat. Use stable filtration and gentle circulation; quantitative flow and oxygen requirements are unknown.',
    socialBehaviour: 'Species-specific captive group behaviour, territoriality and compatibility are not adequately documented. Small gobies may be vulnerable to larger fish and may themselves take very small invertebrates.',
    dietAndHealth: 'Field observations describe feeding on small fishes and invertebrates. A species-specific captive staple diet and feeding schedule were not verified; offer appropriately sized live/frozen foods and monitor acceptance.',
    lifespanGrowthSourcing: 'Published sizes vary by source and length convention, from about 3.4 cm SL to field reports of 6 cm. Captive lifespan, growth and availability are not established.',
    breeding: 'No dependable species-specific captive spawning, egg or fry protocol was located. Do not infer breeding details from other gobies.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The species is small and naturally estuarine, but captive husbandry and compatibility evidence are too limited for a reliable community verdict. Keep this as an educational research record, not stocking approval.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm species-specific captive water parameters and salinity tolerance.', 'Establish minimum footprint, group behaviour and conspecific interactions.', 'Verify natural and captive diet, feeding schedule and acceptance of prepared foods.', 'Research spawning, egg development, larval salinity and fry care.', 'Confirm lifespan, trade availability and South African legal status.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Fishes of Andaman Sea — Pseudogobius javanicus', url: 'https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/84.html' },
      { label: 'Wild Singapore — Java fat-nose goby', url: 'https://www.wildsingapore.com/wildfacts/vertebrates/fish/gobiidae/javanicus.htm' }
    ],
    appliedResearchNotes: applied('Pseudogobius javanicus', 'About 3.4 cm SL in a museum account; a field guide reports up to about 6 cm.', 'Mangroves, tidal estuaries and sandy-mud bottoms; field observations also record rivers and coastal waters.', 'No reliable species-specific captive temperature, pH, hardness or salinity target.', 'Soft sand/mud, sheltered structure and gentle circulation.', 'Wild diet includes small fishes and invertebrates; captive staple foods remain unverified.', 'Captive social behaviour and territoriality are not established.', 'Not assessed; insufficient captive compatibility evidence.', 'Species-specific captive breeding and fry protocol not verified.', 'Water targets, feeding protocol, lifespan and legal status remain unresolved.', feedingFields('appropriately sized live or frozen small invertebrates; field observations also report small fishes, but captive diet balance is not established', 'Offer tiny foods near the bottom and observe feeding response; no reliable captive feeding method has been published.', 'Avoid larger predatory or highly competitive tankmates; individual feeding access is unverified.'))
  }),

  'ambassis-gymnocephalus': profile('ambassis-gymnocephalus', {
    reviewedOn: '2026-12-28',
    identification: 'Bald Glassy — Ambassis gymnocephalus (Lacepède, 1802), family Ambassidae. Also known by regional trade names such as Bald Glassy Perchlet. Do not confuse it with other glassfishes or the similarly named Ambassis ambassis.',
    adultSizeAndFootprint: 'Published records report a maximum of about 16 cm total length; an Andaman Sea museum account records about 10 cm standard length. These length conventions differ. No aquarium minimum footprint is established; plan for a moderately sized, active fish rather than a nano glassfish.',
    originAndHabitat: 'Indo-West Pacific, including eastern and southern Africa; its African range extends south to Algoa Bay, South Africa. Occurs in shallow waters, estuaries and tidal creeks, and may enter lower river reaches. Natural-history records include freshwater, brackish and marine environments.',
    waterAndStability: 'Published habitat data include pH approximately 7.2–8.2. Freshwater tolerance is reported only within a narrow temperature range of about 23–26°C. This is a natural-history tolerance note, not a complete aquarium parameter prescription. Exact SG, GH, KH and TDS remain unresolved.',
    flowOxygenSubstrate: 'A stable, well-oxygenated estuary-style aquarium with open swimming space and sheltered margins is a cautious interpretation of its shallow-water habitat. No verified species-specific flow or filtration rate is available.',
    socialBehaviour: 'Species-specific captive group size and compatibility have not been established. It is a schooling/aggregating glassfish in some natural settings, but do not prescribe a minimum group without captive evidence.',
    dietAndHealth: 'Natural-history records describe nocturnal feeding mainly on crustaceans, with small fishes, fish eggs and larvae also taken in estuaries. A southern African estuary study also found Ambassis species feeding mainly on zooplankton, with A. gymnocephalus taking fish eggs especially in winter. It is therefore a predator of small aquatic animals; prepared-food acceptance is not established.',
    lifespanGrowthSourcing: 'Maximum published size is about 16 cm TL. Captive lifespan, growth rate and regular aquarium-trade availability are not established.',
    breeding: 'Species-specific captive spawning, egg development and fry-rearing evidence was not verified.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for a routine small community aquarium. It grows to a substantial size for a glassfish and consumes crustaceans, small fishes, eggs and larvae; reliable captive husbandry and group requirements remain poorly documented.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify minimum aquarium footprint, adult group behaviour and long-term captive suitability.', 'Establish temperature, pH, hardness, salinity and TDS targets for aquarium populations.', 'Confirm prepared-food acceptance and a nutritionally complete captive diet.', 'Research captive breeding, eggs, larvae and fry care.', 'Check South African collection, possession and trade rules for local populations.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Martin & Blaber (1983) — The feeding ecology of Ambassidae in Natal estuaries', url: 'https://journals.co.za/doi/10.10520/AJA00445096_2219' },
      { label: 'FishBase — Ambassis gymnocephalus', url: 'https://www.fishbase.org/summary/Ambassis-gymnocephalus.html' },
      { label: 'Fishes of Andaman Sea — Ambassis gymnocephalus', url: 'https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/chandidae/01.html' }
    ],
    appliedResearchNotes: applied('Ambassis gymnocephalus', 'Maximum about 16 cm TL; museum account reports about 10 cm SL.', 'Shallow estuaries and tidal creeks; African distribution reaches Algoa Bay, South Africa.', 'Published habitat data include pH 7.2–8.2 and narrow freshwater temperature tolerance around 23–26°C; no complete captive target.', 'Stable, oxygenated estuary-style water and open swimming space; exact flow requirements unknown.', 'Nocturnal crustacean feeder; also takes small fish, eggs and larvae. Southern African study records zooplankton feeding and winter fish-egg predation.', 'Captive group size and conspecific behaviour are not established.', 'No for routine small community aquariums due to size, predatory diet and incomplete captive guidance.', 'Wild multi-spawning and fecundity documented; captive breeding protocol remains unverified.', 'Tank footprint, diet balance, captive parameters and legal status unresolved.', feedingFields('crustaceans and suitably sized meaty foods; wild diet also includes small fishes, eggs and larvae; prepared-food acceptance is unverified', 'Primarily reported as a nocturnal feeder; observe after lights dim and use appropriately sized foods.', 'Small tankmates, fry, eggs and tiny crustaceans may be eaten; do not rely on community feeding access.'))
  }),

  'ambassis-nalua': profile('ambassis-nalua', {
    reviewedOn: '2026-12-28',
    identification: 'Scalloped Perchlet — Ambassis nalua (Hamilton, 1822), family Ambassidae. Also called Scalloped Glassfish. Use the accepted scientific identity to distinguish it from other Ambassis species.',
    adultSizeAndFootprint: 'Maximum published size is about 12.5 cm total length. No validated aquarium minimum footprint or volume was found. Allow open swimming space and stable group housing only if schooling behaviour is confirmed for the source population.',
    originAndHabitat: 'Asia and Oceania, from India to New Guinea and Australia. Usually found in brackish bays and estuaries, entering freshwater and mangrove-lined tidal creeks. Natural-history records include freshwater, brackish and marine environments and an amphidromous life history.',
    waterAndStability: 'No species-specific captive temperature, pH, GH, KH, TDS or SG target was verified. Match collection origin and acclimation history; do not assume marine records mean it requires full-strength seawater in captivity.',
    flowOxygenSubstrate: 'A stable, well-filtered coastal-estuary setup with open swimming space and sheltered margins is a cautious starting point. Exact flow, substrate and oxygen requirements remain unresolved.',
    socialBehaviour: 'Natural aggregation and aquarium group size have not been sufficiently documented in the sources reviewed. Avoid inventing a minimum shoal size or asserting a particular temperament.',
    dietAndHealth: 'A West Java lagoon stomach-content study of 380 fish found microcrustaceans to be the main food, with polychaetes, amphipods and gastropods also eaten. Diet breadth changed with growth stage and season. This is field ecology, not a complete captive diet; aquarium food acceptance remains unverified.',
    lifespanGrowthSourcing: 'Maximum published size is about 12.5 cm TL. Captive lifespan, growth rate and aquarium trade availability remain unverified.',
    breeding: 'A Pabean Bay field study found batch spawning, with fecundity of approximately 3,451–32,465 eggs and a September spawning peak in that study area. This is wild reproductive evidence; captive spawning conditions, incubation and fry care remain unverified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'Natural brackish-estuary occurrence is clear, but captive husbandry, group behaviour and compatibility evidence are too limited for a dependable community recommendation.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify species-specific aquarium temperature, pH, hardness and salinity.', 'Establish adult group behaviour, minimum footprint and compatible tankmates.', 'Confirm natural diet, captive food acceptance and feeding schedule.', 'Research captive spawning, eggs, larvae and fry care.', 'Verify captive lifespan, trade availability and South African legal status.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Arianti, Rahardjo & Zahid (2017) — Reproductive aspects of Scalloped Perchlet, Ambassis nalua, in Pabean Bay', url: 'https://journal.ipb.ac.id/jurnalikt/article/view/17921' },
      { label: 'Diet variation of Ambassis nalua in Segara Menyan Lagoon, West Java', url: 'https://www.jurnal-iktiologi.org/index.php/jii/article/view/139' },
      { label: 'FishBase — Ambassis nalua', url: 'https://www.fishbase.org/summary/Ambassis-nalua.html' },
      { label: 'FishBase Field Guide — Ambassis nalua', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=nalua&print=&sps=' }
    ],
    appliedResearchNotes: applied('Ambassis nalua', 'Maximum about 12.5 cm TL.', 'Usually brackish bays and estuaries; enters freshwater and mangrove-lined tidal creeks.', 'No verified species-specific captive temperature, pH, hardness or salinity target.', 'Stable estuary-style water, open swimming area and sheltered margins; exact flow needs unknown.', 'Field diet: microcrustaceans, polychaetes, amphipods and gastropods; microcrustaceans were the main food in one lagoon study.', 'Group size and captive social behaviour not established.', 'Not assessed due to insufficient captive compatibility evidence.', 'Wild batch spawning documented; 3,451–32,465 eggs and September peak in one bay study. Captive breeding remains unverified.', 'Water targets, group needs, diet and legal status unresolved.', feedingFields('appropriately sized small meaty foods and invertebrates as a cautious starting point; exact natural diet and prepared-food acceptance need confirmation', 'Offer small foods in the water column and observe the feeding response; no species-specific method is verified.', 'Do not house with large predators or fast competitors until group behaviour and feeding access are known.'))
  }),

  'ambassis-macracanthus': profile('ambassis-macracanthus', {
    reviewedOn: '2026-12-28',
    identification: 'Estuarine Glass Perchlet — Ambassis macracanthus Bleeker, 1849, family Ambassidae. Retain the scientific name because common-name usage is not consistent across references.',
    adultSizeAndFootprint: 'Maximum published size is about 10.5 cm standard length. No reliable aquarium minimum footprint or captive growth data were found. Provide open swimming space and a secure covered aquarium; avoid treating the species as a tiny nano glassfish.',
    originAndHabitat: 'Recorded from Indonesia to Papua New Guinea, with additional reports from India and the Philippines. Inhabits brackish estuaries and lower reaches of freshwater streams, usually within roughly 10 km of the sea. Natural-history records include freshwater, brackish and marine environments.',
    waterAndStability: 'No verified species-specific captive temperature, pH, hardness or SG target was located. Natural occurrence across multiple salinities does not define a universal captive salinity schedule.',
    flowOxygenSubstrate: 'Use stable, well-oxygenated water with open swimming space and calm sheltered margins. Species-specific current, substrate and filtration rates remain unknown.',
    socialBehaviour: 'No dependable captive group-size, territoriality or compatibility evidence was found. Do not assume schooling requirements solely from the common name glass perchlet.',
    dietAndHealth: 'A 2024 Benoa Bay study classified the species as an omnivore with a tendency towards herbivory and a generalist feeding strategy; stomach contents included 21 organisms across phytoplankton and zooplankton groups. This is a location-specific wild diet and should not be treated as a universal aquarium menu. Captive food acceptance remains unverified.',
    lifespanGrowthSourcing: 'Maximum published size is approximately 10.5 cm SL. Captive lifespan, growth rate and ornamental trade availability are not established.',
    breeding: 'Species-specific captive breeding, egg and larval development were not verified.',
    communitySuitability: { verdict: 'Not assessed', reason: 'The estuarine habitat is documented, but captive feeding, social behaviour, water targets and aquarium suitability are too poorly known for a responsible community verdict.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify species-specific captive water parameters and salinity range.', 'Establish minimum aquarium dimensions and adult group behaviour.', 'Confirm natural diet and acceptance of prepared/frozen foods.', 'Research captive spawning and larval salinity needs.', 'Confirm captive lifespan, availability and South African legal status.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Argeswara, Pertami & Kartika (2024) — Eating habits and dietary strategies of Ambassis macracanthus in Benoa Bay', url: 'https://ejournal1.unud.ac.id/index.php/atbes/article/view/353' },
      { label: 'Fishes of Andaman Sea — Ambassis macracanthus', url: 'https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/chandidae/03.html' },
      { label: 'FishBase Field Guide — Ambassis macracanthus', url: 'https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=macracanthus&print=&sps=' },
      { label: 'FishBase — Ambassis macracanthus', url: 'https://www.fishbase.se/summary/Ambassis-macracanthus' }
    ],
    appliedResearchNotes: applied('Ambassis macracanthus', 'Maximum about 10.5 cm SL.', 'Brackish estuaries and lower freshwater streams, usually within about 10 km of the coast.', 'No verified captive temperature, pH, hardness or salinity target.', 'Stable oxygenated water with open swimming space and sheltered margins.', 'Wild diet study from Benoa Bay: generalist omnivore with herbivorous tendency, consuming phytoplankton and zooplankton; captive diet remains unverified.', 'Group size and social behaviour not established.', 'Not assessed; captive compatibility evidence is inadequate.', 'Captive breeding and larval development not verified.', 'Water targets, diet, group needs and legal status unresolved.', feedingFields('appropriately sized small invertebrates and meaty foods as cautious trial foods; species-specific diet is not established', 'Offer small foods and observe acceptance; no verified feeding location or time is available.', 'Avoid large predatory tankmates and ensure the fish is not outcompeted while its feeding behaviour is being established.'))
  }),

  'acentrogobius-viridipunctatus': profile('acentrogobius-viridipunctatus', {
    reviewedOn: '2026-12-28',
    identification: 'Spotted Green Goby — Acentrogobius viridipunctatus (Valenciennes, 1837), family Gobiidae. Also called Palo in regional sources. Identify by accepted scientific name; do not confuse it with other green-spotted gobies.',
    adultSizeAndFootprint: 'Published records report a maximum of 16.5 cm total length; a museum account records about 12 cm standard length. No validated aquarium minimum footprint was found. Plan for a substantial bottom-dwelling goby rather than a nano species.',
    originAndHabitat: 'Indo-West Pacific, from East Africa to Japan and New Guinea. Occurs primarily in brackish tidal waters of the Mekong delta and in coastal estuaries, lagoons and bays with sandy-mud bottoms; freshwater records also exist. an amphidromous life history is recorded.',
    waterAndStability: 'No reliable species-specific captive temperature, pH, hardness or SG target was verified. Natural freshwater occurrence does not mean all populations should be maintained in freshwater; match locality and collection history.',
    flowOxygenSubstrate: 'A broad sandy-mud bottom, sheltered edges and stable, well-oxygenated filtration reflect its natural habitat. Exact current and aquarium filtration requirements remain unknown.',
    socialBehaviour: 'Species-specific captive territoriality, group size and compatibility have not been adequately documented. Treat it as a demersal goby and avoid assuming it is peaceful with small bottom-dwelling tankmates.',
    dietAndHealth: 'Field observations report a diet of gastropod molluscs, crustaceans and fishes. This confirms a broad predatory diet; small fish and invertebrates may be prey. A complete captive diet and prepared-food acceptance remain unverified.',
    lifespanGrowthSourcing: 'Maximum published size is about 16.5 cm TL. Captive lifespan, growth rate and regular aquarium trade availability remain uncertain.',
    breeding: 'Field observations indicate that the species may complete its entire life cycle within vegetated mangrove estuaries and spawn throughout the year. This is wild natural-history evidence; a captive spawning, egg incubation and fry-rearing protocol was not verified.',
    communitySuitability: { verdict: 'No', reason: 'Not recommended for routine community stocking at present. It grows to a substantial size for a goby and lacks dependable captive-care, feeding and compatibility guidance; small bottom-dwelling fish may be at risk.' },
    southAfricaLegal: legalPending,
    unresolved: ['Verify adult tank footprint and long-term captive salinity needs.', 'Establish temperature, pH, GH, KH and TDS ranges.', 'Confirm diet, feeding method and prepared-food acceptance.', 'Research social behaviour and captive breeding.', 'Confirm South African import and possession rules; do not assume local nativeness from broad Indo-Pacific range.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Fishes of Australia — Greenspotted Goby, Acentrogobius viridipunctatus', url: 'https://fishesofaustralia.net.au/Home/species/61' },
      { label: 'FishBase — Acentrogobius viridipunctatus', url: 'https://www.fishbase.org/summary/15776' },
      { label: 'FishBase Field Guide — Acentrogobius viridipunctatus', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?c_code=608&genusname=Acentrogobius&pda=1&print=&speciesname=viridipunctatus' },
      { label: 'Fishes of Andaman Sea — Acentrogobius viridipunctatus', url: 'https://www.kahaku.go.jp/research/db/zoology/Fishes_of_Andaman_Sea/contents/gobiidae/05.html' }
    ],
    appliedResearchNotes: applied('Acentrogobius viridipunctatus', 'Maximum about 16.5 cm TL; museum account reports about 12 cm SL.', 'Primarily brackish tidal waters, estuaries, lagoons and bays with sandy-mud bottoms; freshwater records exist.', 'No verified captive temperature, pH, hardness or SG target.', 'Broad sandy-mud bottom, shelter and stable oxygenated filtration.', 'Wild diet includes gastropod molluscs, crustaceans and fishes; captive staple foods and acceptance remain unverified.', 'Captive social behaviour and group size are not established.', 'No for routine community stocking pending captive-care and compatibility evidence.', 'May complete its life cycle and spawn year-round in mangrove estuaries; captive breeding and fry protocol not verified.', 'Water targets, diet, tank footprint and legal status unresolved.', feedingFields('appropriately sized meaty invertebrates as cautious trial foods; a complete captive diet is not established', 'Offer food close to the bottom and observe acceptance; avoid assuming it will take prepared foods.', 'Avoid small bottom-dwelling fish and ensure it is not outcompeted by faster tankmates.'))
  }),

  'ambassis-natalensis': profile('ambassis-natalensis', {
    reviewedOn: '2026-12-28',
    identification: 'Slender Glassy — Ambassis natalensis Gilchrist & Thompson, 1908, family Ambassidae. A southern African coastal glassfish; use the scientific name to distinguish it from other local glassies.',
    adultSizeAndFootprint: 'Maximum published size is about 10 cm standard length. No reliable home-aquarium minimum footprint, captive growth rate or long-term maintenance protocol was found.',
    originAndHabitat: 'Western Indian Ocean, with South African east-coast records from KwaZulu-Natal south to Algoa Bay. Natural-history records include freshwater, brackish and marine environments. Exact habitat use and salinity by life stage need more locality-specific review.',
    waterAndStability: 'No dependable species-specific captive temperature, pH, hardness, SG or TDS targets were found. Do not infer aquarium requirements from broad environment tags.',
    flowOxygenSubstrate: 'A stable, well-oxygenated coastal-water setup with open swimming space is a cautious starting point. Species-specific flow, substrate and filtration requirements remain unresolved.',
    socialBehaviour: 'No verified captive group-size, schooling or compatibility guidance was located. Avoid assigning a shoal number or recommending it for mixed communities without evidence.',
    dietAndHealth: 'Southern African field studies describe a diverse diet dominated by zooplanktonic crustaceans and insects taken at the surface, with smaller quantities of fish larvae, polychaete larvae, bivalve spat and filamentous algae. Feeding peaks occur in the morning and evening. This is wild diet evidence; aquarium food acceptance and a complete captive diet remain unverified.',
    lifespanGrowthSourcing: 'Maximum published size is about 10 cm SL. Captive lifespan, growth and aquarium trade availability are unknown. South African occurrence does not authorise collection.',
    breeding: 'No dependable captive spawning, egg, larval or fry-rearing protocol was located.',
    communitySuitability: { verdict: 'Not assessed', reason: 'A South African coastal species with freshwater/brackish/marine records, but species-specific captive husbandry and collection/legal guidance are too incomplete to support a community recommendation.' },
    southAfricaLegal: legalPending,
    unresolved: ['Confirm species-specific habitat and salinity by life stage and locality.', 'Establish captive temperature, pH, GH, KH, TDS and SG requirements.', 'Determine aquarium footprint, adult group behaviour and compatibility.', 'Research natural diet, captive feeding and prepared-food acceptance.', 'Verify local collection, possession, transport and trade rules with South African authorities.', 'No exact-identity image with a verified AA reuse licence has been cleared.'],
    sources: [
      { label: 'Smithiana Monograph No. 4 (2025) — Biology and ecology of fishes in Southern African estuaries, Ambassis natalensis species account', url: 'https://saiab.ac.za/wp-content/uploads/2025/07/Smithiana-Monograph-No.-4-updated-2025.pdf#page=264' },
      { label: 'Martin & Blaber (1983) — The feeding ecology of Ambassidae in Natal estuaries', url: 'https://journals.co.za/doi/10.10520/AJA00445096_2219' },
      { label: 'FishBase Field Guide — Ambassis natalensis', url: 'https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Ambassis&SpeciesName=natalensis&print=&sps=' },
      { label: 'FishBase — Ambassis natalensis', url: 'https://www.fishbase.org/summary/Ambassis-natalensis' }
    ],
    appliedResearchNotes: applied('Ambassis natalensis', 'Maximum about 10 cm SL.', 'South African east coast from KwaZulu-Natal to Algoa Bay; freshwater, brackish and marine records.', 'No verified species-specific captive temperature, pH, hardness, SG or TDS target.', 'Stable, oxygenated coastal-water setup and open swimming space; exact flow needs unknown.', 'Wild diet documented: zooplanktonic crustaceans and surface insects, plus fish larvae, polychaete larvae, bivalve spat and filamentous algae; aquarium feeding remains unverified.', 'Group size and schooling behaviour in aquariums not verified.', 'Not assessed; captive suitability and legal collection rules need research.', 'Captive breeding and fry care not verified.', 'Water targets, husbandry, diet and South African collection permissions unresolved.', feedingFields('wild diet includes zooplanktonic crustaceans, surface insects, fish larvae, polychaete larvae, bivalve spat and filamentous algae; captive foods must be tested rather than assumed', 'No verified captive feeding behaviour or timing; observe whether food is taken in the water column or near the bottom.', 'Do not place with larger predators or fast competitors until compatibility and food access are known.'))
  })

};
