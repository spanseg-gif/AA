import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({
  id,
  status: 'research-incomplete',
  ...data,
});

const legalPending = 'Current South African import, possession, transport and invasive-species requirements have not been verified. Check official requirements before acquisition or movement; never release aquarium fish.';
const feeding = [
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

export const BRACKISH_FISH_RESEARCH_BATCH_08: Record<string, Draft> = {
  'neovespicula-depressifrons': profile('neovespicula-depressifrons', {
    reviewedOn: '2026-12-27',
    identification: 'Leaf Goblinfish — Neovespicula depressifrons (Richardson, 1848), family Tetrarogidae (waspfishes). Trade names include Freshwater Waspfish, Butterfly Goby and Freshwater Lionfish; “goby” and “lionfish” are misleading trade labels because this is a waspfish, not a true goby or a lionfish. The accepted species account treats Neovespicula as a monotypic genus.',
    adultSizeAndFootprint: 'Maximum published size is about 10 cm total length. No reliable species-specific minimum aquarium volume or footprint has been established. Provide a broad, soft-bottomed area with secure retreats and enough room to turn without contacting décor; do not invent a minimum tank size.',
    originAndHabitat: 'Indo-West Pacific, with verified distribution in Indonesia, New Guinea and the Philippines; reports from Japan are considered erroneous. A demersal coastal species associated with brackish and marine habitats. Juveniles have also been recorded in freshwater, but this does not establish long-term freshwater suitability.',
    waterAndStability: 'FishBase lists a tropical temperature range of 22–28°C. Salinity guidance conflicts in detail: one aquarium report describes specimens maintained at approximately 1–2 ppt, while a later specialist account says the species needs brackish water or seawater long-term and will not persist in freshwater. Treat 1–2 ppt as one reported setup, not a universal target; exact SG/ppt, pH, GH, KH and TDS requirements remain unresolved. Avoid abrupt salinity changes.',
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
      { section: '4. Water parameters', notes: ['Temperature: FishBase lists 22–28°C.', 'Salinity: one aquarium account reports 1–2 ppt for its specimens; another specialist account states long-term brackish water or seawater is needed. The exact universal target remains unresolved.', 'pH, GH, KH and TDS: species-specific captive targets not established.'] },
      { section: '5. Substrate and aquarium layout', notes: ['Use soft sand and secure shaded hiding places; avoid sharp décor that could injure the fish or aquarist during maintenance.'] },
      { section: '6. Feeding and nutrition', notes: feeding },
      { section: '7. Behaviour and temperament', notes: ['Demersal ambush predator; aquarium reports describe it as relatively peaceful but it will eat small fishes.', 'Delicate; avoid boisterous or fin-nipping tankmates. Group size and conspecific behaviour remain unverified.'] },
      { section: '8. Tankmates and compatibility', notes: ['Community aquarium suitability — No for routine community stocking: small fish are prey, the fish has venomous spines and its captive-care requirements remain incomplete.'] },
      { section: '9. Breeding and reproduction', notes: ['Species-specific captive spawning, egg, larval and parental-care information was not verified.'] },
      { section: '10. Health and common problems', notes: ['Some spines have venom glands at their bases. A sting can be very painful; never handle directly and take care when netting or working in the aquarium.'] },
      { section: '11. Special considerations', notes: ['No exact-identity reusable image with verified permission/licence has been cleared.', legalPending] },
      { section: '12. Overall care assessment', notes: ['Overall care assessment: specialist/educational record only; not recommended for routine home community stocking. Long-term salinity and husbandry evidence remains incomplete.'] }
    ]
  })
};
