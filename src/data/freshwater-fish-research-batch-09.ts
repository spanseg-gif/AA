import type { FishResearchProfile } from './fish-research-profiles';

type Draft = Omit<FishResearchProfile, 'researchChecklist'>;
const profile = (id: string, data: Omit<Draft, 'id' | 'status'>): Draft => ({ id, status: 'researched-draft', ...data });

export const FRESHWATER_FISH_RESEARCH_BATCH_09: Record<string, Draft> = {
  'symphysodon-aequifasciatus': profile('symphysodon-aequifasciatus', {
    reviewedOn: '2026-12-31',
    identification: 'Discus are South American freshwater cichlids in the genus Symphysodon (family Cichlidae). The aquarium trade includes wild-type fish, captive-bred species, interspecific hybrids and selected colour strains such as Pigeon Blood, Turquoise, Blue Diamond and Red Melon. Keep domestic colour strains under the appropriate species record rather than creating separate species entries. Create separate entries only for distinct, supported species such as Heckel Discus (Symphysodon discus); do not assign every trade discus to S. aequifasciatus. Taxonomic treatments of the genus are not fully uniform, so record a species only when its identity is supported.',
    adultSizeAndFootprint: 'Wild Symphysodon aequifasciatus is reported to about 14 cm standard length. Aquarium discus can reach around 20 cm across including body depth and fins, depending on strain and conditions. Discus show little obvious external sexual dimorphism. Some field studies report males occurring more often in larger size classes, suggesting males may grow larger on average, but they do not establish reliable male and female maximum-length ranges; do not publish separate sex-specific centimetre values. OATA advises allowing about 50 litres per adult and keeping at least five together; this gives about 250 litres as a practical starting volume for five adults, with a tall, wide footprint and more space preferred. Seriously Fish describes 120 × 45 × 45 cm (about 255 litres) as suitable for a few juveniles or a breeding pair. These are different stocking contexts, not interchangeable guarantees.',
    originAndHabitat: 'Native to the Amazon basin of South America. Wild populations occupy slow-moving tributaries, floodplain forest pools and sheltered deep water around submerged roots, woody debris and rocks. Wild populations and colour forms vary geographically; captive strains may have mixed or undocumented ancestry.',
    waterAndStability: 'Keep warm and stable: 26–30°C. For established tank-bred discus, OATA gives pH 6.0–7.5, GH 4–12 dGH and KH 3–10 dKH. Seriously Fish gives a softer 0–5 dGH range for S. aequifasciatus. Treat the difference as a real wild-type versus captive-line husbandry consideration, not a single universal target. Ask the breeder for the fish’s current water values and acclimate gradually; do not chase a pH number with abrupt chemical changes. TDS has no universal species-wide target established in this review. Ammonia and nitrite must remain at 0; keep nitrate low with regular partial water changes.',
    flowOxygenSubstrate: 'Use a mature, well-filtered aquarium with gentle circulation, strong oxygenation and plenty of open swimming space. Broad-leaved plants, driftwood and shaded retreats help shy fish feel secure. A smooth sand or fine substrate is suitable for a display aquarium. Dedicated breeding and grow-out systems are often bare-bottom because they are easier to keep clean; this is a husbandry choice, not a requirement for every display tank. A breeding tank needs an unobstructed vertical spawning surface or cone.',
    socialBehaviour: 'Discus are social shoaling cichlids and should normally be kept in a group of at least five; larger groups may reduce pressure on subordinate fish when space and filtration are adequate. They can be shy and easily stressed. A compatible bonded pair may be housed separately for breeding. During pairing and spawning, adults become territorial and may defend the spawning site or fry.',
    dietAndHealth: 'Discus feed mainly on small aquatic invertebrates, insect larvae and other animal foods in nature. Offer a varied, high-quality discus pellet or granule as a staple, with suitable frozen or live foods as supplements. Bloodworm and other appropriately sized invertebrate foods may be used as part of a varied diet. Beef-heart mixes are used by some breeders but are not a natural food and should not replace a balanced staple. Feed modest portions, remove leftovers promptly and maintain excellent water quality. Watch for reduced appetite, darkening, clamped fins, rapid breathing, isolation or weight loss; these signs are not a diagnosis.',
    lifespanGrowthSourcing: 'Discus are slow-growing and can live for many years with stable warm water and good care, but a dependable species-wide captive lifespan figure was not established in this review. South African supplier and breeder pages document both locally bred discus and imported strains, including operations in Pretoria and Durban. These are supplier claims and current availability can change; they do not establish the identity or ancestry of every fish offered. Ask whether the fish is locally bred or imported, its parentage/strain if known, quarantine history, present temperature and hardness, and the foods it is already eating. Do not use supplier colour names as species names.',
    breeding: 'Discus form bonded male–female pairs. A ready pair is usually moved to a separate, stable breeding aquarium with a clean vertical surface such as a plant, woody surface, slate or breeding cone. The female lays adhesive eggs and both parents guard and fan them; published aquaculture evidence reports around 300–400 eggs per spawn, although clutch size varies with female size, condition and strain. Eggs usually hatch after about 3–4 days. Once free-swimming, fry graze on nutritious mucus produced by both parents and are repeatedly moved/guarded by them. This parental feeding is a normal and important part of early development, not a disease or something to remove. Begin suitable supplementary fry foods as they develop (OATA notes specific fry food from around day five), while allowing parental care to continue. Separate fry or parents only when the pair becomes aggressive, the fry are ready to feed independently, or the breeding plan requires it. Reverse-osmosis water is often used by breeders to achieve low hardness and alkalinity for sensitive wild-type broodstock and spawning, but it is not universally required to grow or maintain acclimated captive-bred discus; any RO water must be remineralised and matched consistently.',
    communitySuitability: { verdict: 'Conditional', reason: 'A specialist community aquarium may work with peaceful, appropriately sized fish that tolerate warm water and the same stable conditions. Many keepers use a discus-focused or species-only aquarium because the temperature and water-quality requirements narrow the tankmate choices. Avoid aggressive or fast-feeding competitors, fin-nippers, fish needing cooler water, and small tankmates that may be eaten. Corydoras, suitable medium-sized tetras and selected plecos are mentioned by OATA, but each species still needs its own compatibility check.' },
    southAfricaLegal: '',
    unresolved: [
      'The Discus trade group contains multiple species and hybrids; the existing species-level candidate Symphysodon aequifasciatus must not be applied to every trade specimen.',
      'Sex-specific size: males may average larger in some wild samples, but the evidence does not establish reliable separate male/female maximum lengths. Do not invent sex-specific size figures.',
      'Taxonomic sources differ on the status and treatment of some Symphysodon species; resolve individual wild-type identities separately when reliable evidence is available.',
      'No universal TDS target or captive lifespan was established in this review.',
      'South African national name-list screening did not identify an exact match in the reviewed freshwater exclusion/TOPS schedules, but this is not legal clearance. Province-specific possession, import, movement, breeding and trade requirements remain unverified; keep the public legal-status field blank until checked.',
      'Image identity and reuse-rights review remains outstanding for the active Discus profile.'
    ],
    sources: [
      { label: 'Tropical Fish & Aquariums — Discus: species and colour strains', url: 'https://tropicalfishandaquariums.com/discus/' },
      { label: 'Tropical Fish & Aquariums — Cichlids overview', url: 'https://tropicalfishandaquariums.com/cichlids/' },
      { label: 'Seriously Fish — Symphysodon aequifasciatus', url: 'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/' },
      { label: 'OATA — How to look after discus', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-discus/' },
      { label: 'University of Florida IFAS — Candidate Species for Florida Aquaculture: Discus', url: 'https://ask.ifas.ufl.edu/publication/FA166' },
      { label: 'Reproductive and population parameters of Symphysodon aequifasciatus — Neotropical Ichthyology', url: 'https://www.scielo.br/scielo.php?pid=S1679-62252010000200018&script=sci_arttext' },
      { label: 'Description of reproductive behaviour of Symphysodon aequifasciatus in captivity', url: 'https://www.scielo.br/scielo.php?pid=S0044-59672016000400433&script=sci_arttext' },
      { label: 'FishBase — Symphysodon aequifasciatus', url: 'https://www.fishbase.se/summary/Symphysodon-aequifasciatus' },
      { label: 'Silverstream / Discus Divana — South African breeding and supply information', url: 'https://silverst.co.za/' },
      { label: 'StradiS Aquatics — South African discus breeder information', url: 'https://stradisaquatics.com/' },
      { label: 'Wazeers Aquariums — Discus trade listings', url: 'https://www.wazeersaquariums.co.za/tropical/discus-fish' }
    ],
    appliedResearchNotes: [
      { section: '1. Fish identification', notes: [
        'Common name: Discus. Scientific group: Symphysodon spp.; family Cichlidae. This is a freshwater South American cichlid.',
        'Domestic colour strains remain under the appropriate species record; do not create separate species entries for colour strains. Heckel Discus (Symphysodon discus) is a distinct species and now has its own record. Do not assign every captive hybrid to Symphysodon aequifasciatus.'
      ]},
      { section: '2. Physical characteristics', notes: [
        'Wild S. aequifasciatus is reported to about 14 cm standard length; aquarium discus may reach around 20 cm across including body depth and fins.',
        'Reliable external sexing is difficult outside breeding condition; do not display unverified male/female size differences.'
      ]},
      { section: '3. Aquarium size and environment', notes: [
        'Plan around at least five fish, with OATA guidance of about 50 L per adult; five adults therefore need about 250 L as a starting volume, preferably with a tall, wide footprint.',
        'Seriously Fish cites 120 × 45 × 45 cm (about 255 L) for a few juveniles or a breeding pair. This is a different stocking context.',
        'Use a mature, well-filtered aquarium with gentle flow, good oxygenation and secure shaded retreats.'
      ]},
      { section: '4. Water parameters', notes: [
        'Temperature: 26–30°C.',
        'Tank-bred guidance from OATA: pH 6.0–7.5, GH 4–12 dGH, KH 3–10 dKH. Seriously Fish gives 0–5 dGH for S. aequifasciatus; wild-type fish may need softer water.',
        'Ask the breeder for current values and acclimate gradually. No universal TDS target was verified. Ammonia and nitrite must be 0; keep nitrate low.'
      ]},
      { section: '5. Substrate and aquarium layout', notes: [
        'Display aquarium: smooth sand or fine substrate, broad-leaved plants, driftwood, sheltered areas and open swimming space.',
        'Breeding/grow-out tanks are often bare-bottom for easier cleaning; provide a vertical spawning cone, slate or other clean surface.'
      ]},
      { section: '6. Feeding and nutrition', notes: [
        'Adult feeding frequency: offer 2–3 small meals daily; feed measured portions and observe body condition.',
        'Juvenile feeding frequency: growing fish need regular small meals; adjust to growth and intake rather than using one fixed ration for every age.',
        'Fry feeding frequency and first foods: free-swimming fry initially graze on mucus from both parents; introduce suitable supplementary fry food as they develop, around day five according to OATA.',
        'Breeding and recovery feeding: condition adults with varied, high-quality foods including suitable frozen/live invertebrates; monitor adult condition during parental care.',
        'Portion sizes and signs of inadequate or excessive feeding: offer only what is eaten within a few minutes; remove leftovers. Watch for weight loss, poor body condition, bloating and persistent uneaten food.',
        'Food variety, suitable food types, rotation and nutritional balance: use a quality discus pellet/granule staple with suitable frozen/live aquatic invertebrates. Beef-heart mixes are used by some breeders but are not natural and should not replace a balanced staple.',
        'Food size, preparation and suitable prepared foods: choose particles that all fish can swallow comfortably; use foods appropriate to the fish’s size and feeding response.',
        'Natural diet, feeding classification and feeding adaptations: wild discus take insect larvae, insects, planktonic invertebrates and other small animal foods; captive diets should provide balanced animal-protein nutrition.',
        'Feeding behaviour, food access and feeding management: feed where all fish can reach the food; watch shy or subordinate individuals, split feeding points if needed and promptly siphon uneaten food.'
      ]},
      { section: '7. Behaviour and temperament', notes: [
        'Social shoaling cichlid; normally keep at least five together. They can be shy and may become stressed or bullied when kept singly or in too small a group.',
        'Pairs become territorial around eggs and fry; a bonded breeding pair may be kept separately in a dedicated tank.'
      ]},
      { section: '8. Tankmates and compatibility', notes: [
        'Community suitability: Conditional. Choose peaceful fish that tolerate warm water and the same water quality; many keepers prefer a discus-focused aquarium.',
        'Avoid aggressive, fin-nipping, fast-feeding or cool-water species. Very small fish may be eaten. OATA lists selected medium-sized tetras, Corydoras, plecos and dwarf cichlids as possible tankmates, subject to species-level checks.'
      ]},
      { section: '9. Breeding and reproduction', notes: [
        'Egg-layer; bonded pairs deposit adhesive eggs on a clean vertical surface or breeding cone. Both parents guard and fan the eggs.',
        'Eggs usually hatch in about 3–4 days. Free-swimming fry feed on mucus from both parents; this parental feeding is important to early fry development.',
        'Introduce suitable supplementary fry food as fry develop. Use stable, clean water; RO water may help achieve very soft conditions for sensitive wild-type broodstock but is not mandatory for all captive-bred discus.'
      ]},
      { section: '10. Health and common problems', notes: [
        'Maintain stable warm water and excellent filtration. Poor water quality and stress can lead to reduced feeding, clamped fins, darkening, rapid breathing and isolation.',
        'Quarantine new fish and confirm they are feeding before adding them to the group. These signs are warnings, not a diagnosis.'
      ]},
      { section: '11. Special considerations', notes: [
        'Intermediate-to-advanced care: warm stable water, large regular partial water changes, group housing and careful sourcing are important.',
        'South African breeder and supplier pages document both locally bred and imported discus. Stock changes; verify source, quarantine, strain identity and present water conditions.',
        'The national species-list screen is not legal clearance. Province-specific possession, import, movement, breeding and trade rules remain unresolved; legal-status display stays blank.'
      ]},
      { section: '12. Overall care assessment', notes: [
        'Overall difficulty: Intermediate to advanced. Main challenges are stable warm water, water quality, group dynamics, careful feeding and the cost/space of adult housing.',
        'Community suitability: Conditional. This is a specialist freshwater cichlid, not a routine beginner community fish.'
      ]}
    ]
  })
};
