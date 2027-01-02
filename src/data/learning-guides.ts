export type TreatmentGuide = {
  id: string;
  title: string;
  whatItMeans: string;
  firstSteps: string[];
  productType: string;
  examples: { name: string; brand: string; url: string; note: string }[];
  cautions: string[];
  sources: { label: string; url: string }[];
  correctiveActions?: string[];
  preventativeActions?: string[];
  category?: string;
  searchTerms?: string[];
  visualComparison?: { label: string; appearance: string; usualLocation: string; distinguishingClue: string }[];
};

export const TREATMENT_GUIDES: TreatmentGuide[] = [
  {
    id: 'white-spots',
    title: 'White spots on fish — white spot / Ich?',
    whatItMeans: 'Small raised white dots like grains of salt can be caused by freshwater Ichthyophthirius multifiliis. Marine “white spot” is usually Cryptocaryon irritans: a different parasite and a different treatment situation. White dots are not a diagnosis by themselves; lymphocystis, excess mucus, bubbles, fungal growth and other conditions can look different or be mistaken for Ich.',
    firstSteps: [
      'Check whether the spots are raised, salt-grain sized and on fins/body; look for flashing, rubbing, clamped fins, rapid breathing or loss of appetite. Gill-only disease may have no visible spots.',
      'Test ammonia and nitrite immediately; check temperature and oxygenation. Poor water quality can worsen disease and cause similar distress.',
      'Identify freshwater or marine water, every fish species, shrimp/snails/corals, and the exact tank volume. Do not transfer nets or wet equipment between tanks.',
      'If practical, get an aquatic-vet or experienced fish-health confirmation. A microscope examination is the reliable way to confirm Ich; do not rely on spots alone.',
      'If a correctly identified parasite treatment is selected, follow the exact product label for the full course. The parasite has medication-resistant stages, so one dose is often not enough. Maintain strong aeration and remove debris as directed.'
    ],
    productType: 'Look for a product explicitly labelled for freshwater Ich / white spot, or a separate marine Cryptocaryon treatment. “White spot medication” and “Ich medication” often refer to the same freshwater condition; read the target parasite and water-type label, not just the front-of-bottle name.',
    examples: [
      { name: 'Costapur F', brand: 'sera', url: 'https://www.sera.de/en/product/freshwater-aquarium/sera-costapur-f/', note: 'Manufacturer lists malachite green oxalate and formaldehyde; not tolerated by invertebrates or cartilaginous fish. Exact pack instructions and local formulation must be checked.' },
      { name: 'ContraIck Plus', brand: 'Tetra Medica', url: 'https://petzoo.co.za/tetra-medica-contraick-plus-20ml', note: 'South African product listing describes treatment for freshwater Ich and other skin/gill parasites and explicitly says not suitable for invertebrates. Verify current bottle label.' },
      { name: 'Anti-White Spot', brand: 'Aquadene', url: 'https://jungleaquatics.com/collections/medications', note: 'A South African retailer lists this as a white-spot product. Active ingredients and exact species/water-type label need checking before recommendation.' }
    ],
    cautions: [
      'Copper and many formalin/malachite-green combinations can be dangerous to shrimp, snails, corals and other invertebrates. Never assume “fish safe” means reef or shrimp safe.',
      'Do not combine medicines or improvise a dose. Do not use expired, unlabelled or decanted medication.',
      'Do not raise temperature automatically: warmer water can speed the parasite life cycle but may reduce oxygen and stress species that need cooler water. Only adjust if the species and treatment protocol support it.',
      'Do not stop just because the visible spots disappear; follow the complete label course and any required post-treatment water changes.'
    ],
    sources: [
      { label: 'University of Florida IFAS — Ich and white-spot infections', url: 'https://ask.ifas.ufl.edu/publication/FA006.pdf' },
      { label: 'Merck Veterinary Manual — Parasitic diseases of fish', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/parasitic-diseases-of-fish' },
      { label: 'sera Costapur F manufacturer label and ingredients', url: 'https://www.sera.de/en/product/freshwater-aquarium/sera-costapur-f/' }
    ],
    correctiveActions: ['If Ich is confirmed or strongly supported, use a treatment protocol appropriate to freshwater or marine water and every inhabitant; follow the complete label or aquatic-veterinary plan.','Maintain strong aeration, test ammonia and nitrite, remove debris as directed and correct water-quality faults. Do not automatically raise temperature or add salt.','Keep affected systems and equipment separate from other aquariums to reduce transfer risk.'],
    preventativeActions: ['Quarantine new fish and observe them before adding them to the established aquarium; use separate nets and wet equipment where practical.','Maintain stable, species-appropriate water quality and avoid sudden temperature or chemistry changes.','Do not add new livestock during an unresolved outbreak; confirm the cause before choosing a treatment.']

  },
  {
    id: 'high-ph',
    title: 'High pH — what should I buy?',
    whatItMeans: 'High pH is not an infection and it is not treated with fish medicine. pH is linked to buffering (KH/alkalinity), source water, substrates, rocks and decorations. A stable pH that is naturally higher may be safer than repeatedly forcing it down. The correct range depends on the species and water type.',
    firstSteps: [
      'Repeat the pH test and test KH/alkalinity as well. Test tap/source water separately and compare it with aquarium water.',
      'Check for limestone, coral sand, shells, calcareous rocks, some substrates and buffers that may be raising KH and pH.',
      'Check the actual needs of every inhabitant. Do not lower pH merely because a generic chart says 7 is neutral.',
      'If a change is genuinely needed, plan it gradually through controlled source-water blending (often RO/DI water) and suitable remineralisation. Monitor pH and KH; avoid sudden swings.',
      'If fish are distressed, prioritise stable, oxygenated water and investigate ammonia/nitrite as well. Do not pour “pH down” into a stocked aquarium to chase a number.'
    ],
    productType: 'This is a water-chemistry adjustment, not medication. Acid buffers are intended to lower pH / alkalinity under controlled conditions; alkaline buffers raise alkalinity and commonly raise pH. A remineraliser restores minerals to RO/DI water; it does not simply “fix high pH”.',
    examples: [
      { name: 'Acid Buffer', brand: 'Seachem', url: 'https://www.seachem.com/acid-buffer.php', note: 'Acid buffer product. It changes alkalinity and pH; use only with KH testing, controlled preparation and the exact label.' },
      { name: 'Alkaline Buffer', brand: 'Seachem', url: 'https://www.seachem.com/alkaline-buffer.php', note: 'Raises carbonate alkalinity and pH. It is not a product for lowering high pH.' },
      { name: 'Equilibrium', brand: 'Seachem', url: 'https://www.seachem.com/equilibrium.php', note: 'Adds GH minerals, especially for RO/DI or mineral-deficient freshwater; it is not a pH-down medicine.' }
    ],
    cautions: [
      'Never use an acid or alkaline buffer based on pH alone; KH and the source water matter.',
      'Do not mix products from different brands or combine buffers unless their labels explicitly allow it.',
      'Marine and brackish systems require different chemistry targets and salt mixes; do not use a freshwater buffer recipe.',
      'If you cannot identify the cause, do not dose. Ask for help with pH, KH, GH, source-water readings, species and tank volume.'
    ],
    sources: [
      { label: 'Seachem — pH in freshwater aquariums', url: 'https://seachem.zendesk.com/hc/en-us/articles/360022456273-Article-pH-in-fish-only-freshwater-aquariums' },
      { label: 'Seachem — preparing freshwater aquarium water', url: 'https://seachem.zendesk.com/hc/en-us/articles/360036380633-Article-Preparing-water-for-freshwater-aquariums' }
    ],
    correctiveActions: ['Confirm pH with a reliable test and measure KH/alkalinity; test source water separately and compare it with the aquarium.','Identify and remove a confirmed unwanted source of carbonate release only after checking the needs of all inhabitants.','If a lower mineral level is genuinely required, prepare and test replacement water separately and make gradual, controlled changes. Do not pour acid buffer into the stocked tank to chase a number.'],
    preventativeActions: ['Check source-water pH and KH before filling or topping up the aquarium.','Choose substrate, rocks and decorations that suit the intended species and desired water chemistry.','Record pH and KH trends and keep changes gradual; a stable naturally higher pH can be safer than repeated correction.']

  },
  {
    id: 'green-water',
    title: 'Green water — suspended algae bloom',
    whatItMeans: 'Water that looks green throughout the tank is commonly caused by microscopic algae suspended in the water, rather than algae growing on the glass or plants. A green colour alone does not prove the aquarium is unsafe, but it does mean the cause should be investigated. Green water is different from a dark green slippery coating, which may be cyanobacteria.',
    firstSteps: [
      'Check whether the water itself stays green when viewed through the tank, even after wiping a small area of glass. If the green wipes away, attached algae may be contributing instead.',
      'Check ammonia and nitrite, and review nitrate and phosphate if tests are available. Observe fish for gasping or unusual behaviour.',
      'Look for direct sunlight, a long or intense lighting period, recent increases in fertiliser, overfeeding, excess waste, a new or cycling aquarium, or nutrient-rich source water.',
      'Reduce unnecessary light and prevent direct sunlight. Use a consistent, appropriate lighting schedule for the plants and animals; do not abruptly black out a planted aquarium without considering plant stress and oxygen.',
      'Remove excess food and decaying material, keep filtration running and maintain normal, appropriate water changes. Avoid repeated drastic changes or deep-cleaning all filter media.',
      'A correctly selected and installed UV clarifier can help control free-floating algae because it passes through the unit. It does not correct the light or nutrient conditions that caused the bloom.',
      'Avoid algaecides or chemical flocculants as a first response. A sudden algae die-off can add decaying material and worsen water quality; product safety also varies with fish, plants and invertebrates.'
    ],
    productType: 'Green water is usually a suspended-algae problem, not something to treat with fish medication. A UV clarifier is an optional control tool, not a substitute for identifying the cause and correcting lighting and nutrient inputs.',
    examples: [],
    cautions: [
      'Do not assume every green appearance is suspended algae. Green film on glass, algae on leaves and dark slippery cyanobacteria require different identification.',
      'Do not stop normal water-quality maintenance or ignore ammonia and nitrite because the water is green.',
      'Do not use a blanket blackout or algae-killing chemical without considering live plants, oxygen, livestock and the risk from decaying algae.'
    ],
    sources: [
      { label: 'Aqueon — Green water in a fish tank: causes and cures', url: 'https://www.aqueon.com/articles/green-water----causes-and-cures' },
      { label: 'Aqueon — Prevention and control of nuisance algae', url: 'https://www.aqueon.com/articles/prevention-and-control-of-nuisance-algae' },
      { label: 'Aquatic Arts — Why is my aquarium water green?', url: 'https://aquaticarts.com/pages/guides/aquarium-troubleshooting-water-quality-appearance-why-is-my-aquarium-water-green' }
    ],
    correctiveActions: ['Reduce unnecessary light and exclude direct sunlight while keeping a consistent schedule appropriate to the plants and animals.','Remove uneaten food and decaying material, keep filtration running and maintain normal partial water changes.','If needed, use a correctly sized UV clarifier as a control for suspended algae; continue correcting the lighting and nutrient conditions that allowed the bloom.','If fish gasp or water quality is poor, increase aeration and address ammonia/nitrite immediately rather than focusing only on the green colour.'],
    preventativeActions: ['Use a consistent lighting schedule and exclude direct sunlight.','Feed measured portions, remove leftovers and maintain routine substrate and filter maintenance without sterilising the biofilter.','Keep plant growth, nutrient inputs, stocking and waste removal in balance; monitor changes after increasing light or fertiliser.']

  },
  {
    id: 'driftwood-white-biofilm',
    title: 'White fluff or film growing on driftwood',
    whatItMeans: 'A soft white, grey or translucent fluffy, slimy or jelly-like coating that appears on submerged driftwood is often a microbial biofilm, especially on recently added wood. It is not automatically white algae or a fish fungus. Colour alone cannot confirm the organism. Hard, crusty deposits, foul-smelling or crumbling wood, growth on fish or eggs, or distressed livestock need a different investigation.',
    firstSteps: [
      'Check whether the growth is attached only to the wood, especially fresh cut ends, or whether it is on fish, eggs, plants or other surfaces. Note whether it is cottony, slippery, jelly-like, hard or powdery.',
      'Establish when the wood was added and whether it was cleaned or disturbed recently. Photograph the same area so you can compare changes over several days.',
      'If fish behave normally and water tests are stable, a small localised coating on sound wood can usually be monitored. Some shrimp and snails may graze it, but do not add animals as a cleaning treatment.',
      'For appearance or heavy local build-up, gently brush the wood with a dedicated aquarium brush and siphon away loosened material during routine maintenance. Do not use household detergents or disinfectants.',
      'If the coating is extensive, the water becomes cloudy or animals breathe rapidly, increase aeration and promptly check ammonia, nitrite, temperature and general water quality. Inspect the wood for softening, crumbling or a foul smell.',
      'If growth is on an animal, wound or eggs, or livestock show illness, do not assume it is ordinary driftwood biofilm; seek an appropriate fish-health assessment.'
    ],
    productType: 'Usually no medication or algae treatment is needed for typical localised driftwood biofilm. Identify the material and check livestock and water conditions before considering any product.',
    examples: [],
    cautions: [
      'Do not label all white fuzz as harmless. Location, texture, wood condition, water quality and livestock behaviour matter.',
      'Do not use algaecides, antifungal medication, bleach, soap or household cleaning products on wood in an established aquarium.',
      'Do not remove or aggressively boil/clean wood in a stocked tank without considering livestock disturbance and safe re-preparation.'
    ],
    sources: [
      { label: 'Aquasabi — Mold on aquarium driftwood?', url: 'https://www.aquasabi.de/aquascaping-wiki-en_aquarium_mold-on-aquarium-driftwood' },
      { label: 'ADANA — Driftwood and white fungus after setup', url: 'https://adana.co.jp/en/contents/support/pdf/Lets_Start_with_A/Lets_Start_with_A.pdf#page=8' },
      { label: 'Horizon Aquatics — Understanding biofilm on aquarium wood', url: 'https://www.horizonaquatics.co.uk/blogs/aquascaping-blogs/understanding-biofilm-on-aquarium-wood-what-it-is-why-its-nothing-to-fear' }
    ],
    correctiveActions: [
      'For typical biofilm on sound wood, either monitor it or gently brush and siphon it away. It may return while soluble organic compounds continue to leach from the wood.',
      'If water quality or animal behaviour changes, restore good aeration, test ammonia and nitrite, remove loose decaying material and make an appropriately matched partial water change if readings or conditions require it.',
      'If wood is foul-smelling, soft or crumbling, remove it for inspection and replace it only with aquarium-safe wood that has been properly prepared.'
    ],
    preventativeActions: [
      'Prepare and inspect new aquarium wood before adding it; understand that soaking or pre-cleaning may reduce loose material but does not guarantee biofilm will not form.',
      'Maintain normal water changes, remove loose organic waste and keep filtration and aeration appropriate for the aquarium.',
      'Monitor newly added wood and livestock during the first weeks. Avoid unnecessary chemical treatments for a localised coating.'
    ]
  },
  {
    id: 'snail-population',
    title: 'Too many snails in my aquarium',
    whatItMeans: 'A sudden increase in small aquarium snails is commonly associated with abundant available food and organic material, although snails may also arrive as eggs or juveniles on plants and décor. Snails are not automatically harmful: many graze algae and detritus. A large population can indicate that food or waste is readily available, but it does not prove overfeeding by itself.',
    firstSteps: [
      'If possible, identify the snail type from a clear photo. Common hitchhikers include bladder, pond and ramshorn snails; different snails have different habits.',
      'Check whether the population is genuinely increasing and whether there is uneaten food, dead plant material, accumulated detritus or an excess of algae.',
      'Review how much food is offered, whether all fish get access to it, and whether leftovers remain after feeding.',
      'Inspect new plants, decorations and equipment for snails or egg clutches before moving them between aquariums.',
      'Check whether fish, shrimp or other inhabitants are eating normally and whether any animals are dead or decaying.'
    ],
    productType: 'Start with husbandry and physical removal. Traps may help collect snails, but chemical snail-killers can also harm shrimp and other invertebrates and may create a water-quality problem when many snails die together.',
    examples: [],
    cautions: [
      'Do not add a snail-eating fish or loach just to solve the problem; its adult size, diet, social needs and compatibility must suit the aquarium long-term.',
      'Do not use copper-based or other snail-killing treatments without verifying safety for every fish, shrimp, snail and other invertebrate in the system.',
      'Do not remove every snail automatically. A modest population can be part of the aquarium clean-up community.'
    ],
    sources: [
      { label: 'Practical Fishkeeping — How do I deal with aquarium snails?', url: 'https://www.practicalfishkeeping.co.uk/fishkeeping-answers/how-do-i-deal-with-aquarium-snails/' },
      { label: 'ThinkFish — Controlling snails in an aquarium', url: 'https://www.thinkfish.co.uk/article/control-kill-and-prevent-snails-in-your-aquarium' }
    ],
    correctiveActions: [
      'Remove excess snails manually or use a suitable aquarium snail trap, checking it frequently and removing captured animals humanely and appropriately.',
      'Remove uneaten food, dead leaves and accumulated organic waste. Adjust feeding so portions are consumed without persistent leftovers, while ensuring shy and bottom-feeding fish still receive their share.',
      'If considering population-control animals or products, first check compatibility, adult requirements and invertebrate safety. Avoid sudden mass die-offs that can foul the water.'
    ],
    preventativeActions: [
      'Feed measured portions and observe whether food is actually eaten; remove persistent leftovers.',
      'Regularly remove decaying plant matter and accumulated waste while maintaining biological filter media.',
      'Inspect and, where appropriate, quarantine or separately rinse new plants and décor before introduction; look for both tiny snails and egg clutches.',
      'Monitor snail numbers during routine maintenance and respond early rather than allowing an unwanted population to build up.'
    ]
  },
  {
    id: 'algae-identification',
    searchTerms: ['white algae', 'white fluff', 'white slime', 'biofilm', 'black beard algae', 'black brush algae', 'BBA', 'green hair algae', 'filamentous algae'],
    title: 'White growth, black algae or other algae — identify what it looks like',
    whatItMeans: '“White algae” is not a precise identification. White or translucent fluff on new driftwood is often biofilm; hard white crust may be mineral deposits; growth on fish or wounds is a separate health concern. Black beard or black brush algae commonly forms short, dense, dark grey, black, purple or sometimes reddish tufts firmly attached to plant edges, wood, rocks or equipment. Other dark growths can look similar, so colour alone is not enough to confirm the type.',
    firstSteps: [
      'Describe the colour in good light: white/translucent, grey, black, dark green, purple or reddish. Note whether it is fluffy, slimy, powdery, crusty, short-bristled, branching or long and hair-like.',
      'Identify where it grows: only on new driftwood, on plant leaf edges, on glass, on rocks, on filter outlets, across the substrate, or on fish/eggs.',
      'Check whether it wipes or brushes away easily or is firmly attached. Do not scrape living fish or plant tissue to test it.',
      'Photograph the growth close-up and include a wider tank view. Note when it appeared and whether lighting, fertiliser, CO2, feeding, stocking or maintenance recently changed.',
      'For suspected algae, review the light schedule, direct sunlight, plant condition, circulation, filter maintenance and organic waste. Test water quality where relevant rather than assuming one nitrate or phosphate value explains the growth.',
      'If the growth is on an animal, wound or eggs, or is accompanied by illness, investigate it as a possible health issue rather than an algae problem.'
    ],
    productType: 'Do not choose an algae treatment until the growth is reasonably identified. Different algae, biofilms, mineral deposits and animal-health problems need different responses; some chemical treatments are unsafe for plants, shrimp, snails or fish.',
    examples: [],
    cautions: [
      'Black beard algae is a red-algae group despite often appearing black, grey, purple or dark green. The common name describes its appearance.',
      'A dark colour does not prove black beard algae, and white fuzz does not prove a separate “white algae” species.',
      'Avoid blanket algaecide dosing or abrupt changes to lighting, CO2 or water chemistry. Correct the underlying husbandry gradually and protect livestock.'
    ],
    sources: [
      { label: 'Aquarium Calculators — Black beard algae identification', url: 'https://www.theaquariumcalculators.com/blog/black-beard-algae/' },
      { label: 'NeoMa Aquatics — Aquarium algae types and solutions', url: 'https://neomaaquatics.com/en/guides/aquarium-algae-types-and-solutions' },
      { label: 'Aquasabi — Mold on aquarium driftwood?', url: 'https://www.aquasabi.de/aquascaping-wiki-en_aquarium_mold-on-aquarium-driftwood' }
    ],
    correctiveActions: [
      'For confirmed or strongly suspected black beard algae, manually remove accessible tufts, trim heavily affected leaves where appropriate, and clean removable hardscape or equipment outside the aquarium using aquarium-safe methods.',
      'Review and stabilise lighting, plant growth, circulation and maintenance; remove decaying material and accumulated waste. In CO2-injected tanks, check consistency rather than simply increasing CO2.',
      'For white driftwood biofilm, follow the separate driftwood guide. For hard white mineral crust, identify the deposit before cleaning. For growth on animals or wounds, use the relevant health investigation.'
    ],
    preventativeActions: [
      'Keep a consistent lighting schedule appropriate for the plants and avoid unnecessary direct sunlight.',
      'Maintain healthy plant growth, remove deteriorating leaves, and keep filtration, circulation and substrate maintenance appropriate.',
      'Avoid overfeeding and remove decaying organic matter. Make changes gradually and monitor the response rather than repeatedly changing several variables at once.',
      'Inspect new plants and décor before introduction and monitor early growth so it can be identified and managed before spreading.'
    ],
    visualComparison: [
      { label: 'Driftwood biofilm', appearance: 'Soft white, grey or translucent fluff, slime or jelly-like film.', usualLocation: 'Often limited to recently added submerged wood, especially cut ends and crevices.', distinguishingClue: 'Usually brushes or siphons away relatively easily; it is not a firm black tuft.' },
      { label: 'Black beard / brush algae', appearance: 'Short, dense, bristly tufts that look like a dark beard or brush; colour may appear charcoal, black, grey, purple or reddish.', usualLocation: 'Often grips leaf edges, slow-growing leaves, rocks, wood and equipment.', distinguishingClue: 'Firmly attached and much shorter and denser than long hair algae.' },
      { label: 'Green hair algae', appearance: 'Long, fine green threads or wispy strands, sometimes forming tangled clumps.', usualLocation: 'Often grows on plant leaves, décor and areas where filaments can catch.', distinguishingClue: 'Clearly filamentous and longer than the compact tufts of black beard algae.' }
    ],

  },
  {
    id: 'air-pump-not-working',
    searchTerms: ['air pump', 'no bubbles', 'not bubbling', 'air stone', 'airline', 'no aeration', 'pump noise'],
    category: 'Equipment & filtration',
    title: 'Air pump stopped working or is not bubbling',
    whatItMeans: 'An air pump that stops, becomes unusually noisy or no longer produces bubbles may have lost power, failed mechanically, become disconnected, or be affected by a blocked, kinked or leaking airline, faulty check valve or clogged air stone. Bubbles are not the same as oxygen level: surface movement and gas exchange, filter circulation, stocking and temperature also matter.',
    firstSteps: [
      'Look at the fish immediately. If they are gasping at the surface, breathing rapidly or losing balance, treat this as urgent while checking the equipment.',
      'Check the wall socket, plug, power switch and cable for an obvious safe-to-check interruption. Do not handle damaged wiring or electrical equipment with wet hands.',
      'Check whether the pump is running or vibrating. If it runs but no bubbles appear, inspect the airline for kinks, disconnections, leaks, a blocked check valve or a clogged air stone.',
      'If the pump is silent or unusually hot, unplug it before inspection and follow the manufacturer instructions. Do not open electrical equipment while connected.',
      'Restore aeration using a safe working air pump or other suitable surface agitation. Make sure the replacement setup is appropriate for the tank and that electrical connections remain dry and protected by a drip loop.',
      'Check temperature and test ammonia and nitrite promptly if fish are distressed or the failure may have reduced circulation or filtration. Do not assume bubbles alone prove the water is safe.'
    ],
    productType: 'This is an equipment fault, not a disease. Do not add medication or water-treatment chemicals to fix a failed pump.',
    examples: [],
    cautions: [
      'If fish are in severe respiratory distress, prioritise safe aeration and water-quality checks; do not delay urgent action while troubleshooting a pump.',
      'Never immerse, open or handle a mains-powered pump or plug with wet hands. Unplug before disconnecting airlines or inspecting equipment.',
      'If a filter has stopped too, treat it as a separate circulation and biological-filtration risk and check ammonia and nitrite.'
    ],
    sources: [
      { label: 'Interpet — Aeration FAQs and air-pump troubleshooting', url: 'https://interpet.co.uk/Support/Got-a-question/Aeration/' },
      { label: 'Aqua One — Air pump instruction manual and troubleshooting', url: 'https://www.aquaone.com.au/manual/2014068_A1_Air%20Pump_Precision_05012016.pdf#page=4' },
      { label: 'Aquarium Co-Op — How to use an aquarium air pump', url: 'https://www.aquariumcoop.com/blogs/aquarium/aquarium-air-pump' }
    ],
    correctiveActions: [
      'Restore safe aeration immediately with a working pump, airline and air stone or suitable filter outlet surface agitation. Secure the airline and correct kinks or leaks.',
      'Replace a failed air stone, check valve, airline or pump with aquarium-suitable equipment after confirming which part has failed.',
      'If livestock are distressed, increase surface movement, check temperature and test ammonia and nitrite. Use an appropriate partial water change if test results or conditions require it.',
      'If filtration has also stopped, restore it safely and monitor water quality closely; do not wash biological media under untreated tap water.'
    ],
    preventativeActions: [
      'Check that bubbles or surface movement are present during routine observation, and listen for unusual pump noise or vibration.',
      'Inspect airline connections, check valves and air stones periodically; clean or replace clogged components as appropriate.',
      'Keep a suitable spare air pump or a practical backup aeration method available where loss of aeration would put livestock at risk.',
      'Keep electrical connections dry, use a drip loop and protect plugs and equipment from splashes.'
    ]
  },
  {
    id: 'cloudy-water',
    title: 'Cloudy water / water clarity',
    whatItMeans: 'Cloudy water can be a bacterial bloom, suspended dust/substrate, fine organic debris, algae or a chemical imbalance. A clarifier may bind tiny particles so a filter can capture them, but it does not remove the cause, cure an uncycled tank or make unsafe water safe.',
    firstSteps: [
      'Describe the colour: milky white, green, brown/yellow or visible floating particles. Note whether the tank is new or recently cleaned.',
      'Test ammonia and nitrite, check filter flow and oxygenation, and remove decaying food/plant matter. Do not deep-clean or replace all filter media at once.',
      'Check whether the cloudiness began after adding substrate, wood, medication, bacterial starter or a water treatment.',
      'Use fine mechanical filter floss if the problem is suspended debris; rinse or replace it as the filter manufacturer directs.',
      'Only consider a clarifier if the product label matches the cause and is safe for every fish and invertebrate in the tank.'
    ],
    productType: 'A water clarifier / flocculant is different from a conditioner, bacterial starter, medication or filter media. It helps clump suspended particles for mechanical filtration; it does not lower TDS or fix ammonia.',
    examples: [
      { name: 'Clarity', brand: 'Seachem', url: 'https://www.seachem.com/clarity.php', note: 'A clarifier/flocculant product. Requires suitable mechanical filtration to capture particles; follow label and check livestock compatibility.' },
      { name: 'Purigen', brand: 'Seachem', url: 'https://www.seachem.com/purigen.php', note: 'Regenerable synthetic adsorbent media for dissolved organic compounds; not a substitute for mechanical filtration or diagnosing cloudy water.' }
    ],
    cautions: [
      'If fish gasp at the surface, show rapid breathing or ammonia/nitrite is present, treat this as a water-quality/oxygen emergency—not a cosmetic clarity issue.',
      'Do not add multiple clarifiers or “clear water” products together.',
      'Some flocculants can be unsuitable for certain filter types or sensitive inhabitants; check the exact label.'
    ],
    sources: [
      { label: 'Seachem — Clarity product information', url: 'https://www.seachem.com/clarity.php' },
      { label: 'Seachem — Purigen product information', url: 'https://www.seachem.com/purigen.php' }
    ],
    correctiveActions: ['Identify whether cloudiness is white/grey, green, brown, suspended particles or a surface film; photograph it in consistent lighting.','Test ammonia and nitrite, check that the filter is running and remove dead organisms, uneaten food and loose debris.','For a new-tank bacterial bloom with stable readings and normal livestock, keep filtration running and avoid repeated deep-cleaning; for unsafe readings, use matched partial water changes and increased aeration.','If cloudiness follows substrate disturbance, allow mechanical filtration to collect particles and service only the clogged mechanical stage while protecting established biological media.'],
    preventativeActions: ['Establish and preserve biological filtration before increasing livestock; add animals gradually.','Avoid overfeeding and remove decaying material during routine maintenance.','Rinse reusable filter media gently using removed aquarium water or suitable dechlorinated water, and avoid replacing all established media at once.','Prepare substrate and décor before use and avoid unnecessary disturbance of the whole substrate bed.']

  },
  {
    id: 'high-tds',
    title: 'High TDS — do I need a TDS remover?',
    whatItMeans: 'TDS is an estimate of the total dissolved ionic material measured by a meter. It does not tell you which minerals or contaminants are present, and it is not the same as GH, KH or salinity. There is no universal “correct TDS” for all aquariums.',
    firstSteps: [
      'Calibrate/check the meter and measure source water and aquarium water at the same temperature and with the same meter.',
      'Test GH, KH and (for marine/brackish systems) salinity or specific gravity. Check nitrate and the source-water report if possible.',
      'Look for evaporation top-ups with mineral-rich water, salt creep, excess additives, mineralising rocks/substrate or repeated dosing.',
      'If the water is unsuitable, plan a gradual water-change strategy using correctly prepared RO/DI or blended water matched to the species. Do not abruptly replace most of the tank water.',
      'For shrimp and other sensitive animals, match GH/KH and species requirements; do not chase a TDS number alone.'
    ],
    productType: 'There is no medication that safely “treats TDS”. A TDS meter measures; RO/DI filtration removes many dissolved substances from source water; remineralisers add selected minerals back. Choose the right GH/KH recipe for the actual livestock.',
    examples: [
      { name: 'Equilibrium', brand: 'Seachem', url: 'https://www.seachem.com/equilibrium.php', note: 'Freshwater GH/mineral remineraliser for RO/DI or mineral-deficient water; not a TDS reducer.' },
      { name: 'Replenish', brand: 'Seachem', url: 'https://www.seachem.com/replenish.php', note: 'Freshwater remineraliser for RO/DI water. Check its GH/KH contribution and whether it suits the species.' },
      { name: 'RO/DI filtration', brand: 'Water-treatment equipment', url: 'https://www.seachem.com/ro.php', note: 'A source-water treatment method, not a bottle medication. Product choice depends on source water and intended aquarium type.' }
    ],
    cautions: [
      'Do not add acid, “TDS down” chemicals or random water clarifiers to reduce a meter reading.',
      'TDS can rise for harmless or harmful reasons; identify the dissolved substances before acting.',
      'Marine and brackish water must be managed using salinity/specific gravity and an appropriate salt mix, not freshwater GH remineraliser instructions.'
    ],
    sources: [
      { label: 'Seachem — Equilibrium', url: 'https://www.seachem.com/equilibrium.php' },
      { label: 'Seachem — Replenish', url: 'https://www.seachem.com/replenish.php' }
    ],
    correctiveActions: ['Repeat the TDS or conductivity reading with a calibrated meter, rinse the probe as instructed and test source water for comparison.','Check GH, KH, nitrate and the source of dissolved solids; TDS does not identify which minerals or contaminants are present.','Review evaporation top-ups, mineral additives, buffers, salt, fertiliser and accumulated waste. Correct the identified source gradually using water matched to the aquarium.','Do not use a “TDS remover” or sudden large dilution as a substitute for identifying the dissolved material.'],
    preventativeActions: ['Use a consistent source-water and remineralisation method and record TDS/conductivity alongside GH and KH.','Replace evaporated water with appropriate low-mineral top-up water where suitable; evaporation leaves most dissolved minerals behind.','Measure additives rather than dosing by guesswork and maintain routine water changes appropriate to the system.']

  },
  {
    id: 'ammonia',
    title: 'Ammonia or nitrite detected',
    whatItMeans: 'Ammonia and nitrite are toxic nitrogen-cycle wastes. A conditioner may temporarily detoxify some forms according to its label, but it does not remove the waste or replace a functioning biological filter.',
    firstSteps: [
      'Repeat the test with a reliable kit and confirm units. Check both ammonia and nitrite.',
      'Increase aeration, stop adding new animals, remove dead organisms and uneaten food, and check that the filter is running.',
      'Make an appropriately temperature- and chemistry-matched partial water change using a conditioner suitable for the source water.',
      'Feed lightly while investigating and test daily until readings are stable at zero.',
      'Review recent filter cleaning, medication, power cuts, stocking increases and overfeeding.'
    ],
    productType: 'Water conditioner may be used for source-water chlorine/chloramine and, where explicitly labelled, temporary ammonia/nitrite detoxification. Biological filter support products are not instant cycle completion.',
    examples: [
      { name: 'Prime', brand: 'Seachem', url: 'https://www.seachem.com/prime.php', note: 'Water conditioner with label claims related to chlorine/chloramine and temporary ammonia/nitrite detoxification. Follow exact label and do not treat it as a replacement for water changes/testing.' },
      { name: 'Stability', brand: 'Seachem', url: 'https://www.seachem.com/stability.php', note: 'Bacterial support product; it does not instantly prove a tank is cycled.' }
    ],
    cautions: ['Do not rely on bottled bacteria or detoxifier alone while fish remain exposed to unsafe water.', 'Never deep-clean biological filter media in untreated tap water or replace all media at once.'],
    sources: [{ label: 'Seachem — Prime', url: 'https://www.seachem.com/prime.php' }, { label: 'Seachem — Stability', url: 'https://www.seachem.com/stability.php' }],
    correctiveActions: ['Confirm the result with a reliable test and check both ammonia and nitrite; note units, pH, temperature and salinity because ammonia toxicity varies with conditions.','Increase aeration, stop adding livestock, remove dead organisms and uneaten food, and verify that the filter is running with water flowing through the media.','Make an appropriately matched partial water change using a conditioner suitable for the source water. Retest and repeat as needed based on readings and livestock condition.','Feed lightly while the biofilter recovers, test daily and seek experienced or aquatic-veterinary help if fish are distressed or readings remain detectable.'],
    preventativeActions: ['Cycle the aquarium and confirm ammonia and nitrite remain at zero before adding livestock; add animals gradually.','Preserve established biological media: do not wash it in untreated tap water, dry it out or replace all of it at once.','Avoid overstocking and overfeeding; maintain reliable filter flow, aeration and regular water testing.','After filter maintenance, medication, power cuts or a major stocking change, monitor ammonia and nitrite more closely.']

  }
];

export type FoodGuide = {
  id: string;
  title: string;
  format: string;
  description: string;
  nutrients: string;
  bestFor: string;
  examples: string[];
  watchFor: string;
};

export const FOOD_GUIDES: FoodGuide[] = [
  { id:'spirulina', title:'Spirulina foods', format:'Algae ingredient / flakes / pellets / wafers', description:'Spirulina is a nutrient-rich cyanobacterium (often sold as blue-green algae), used in fish foods as an ingredient or supplement. It is not a magic food and a tub of spirulina powder is not automatically a complete fish diet.', nutrients:'Often high in protein (published dry-powder analyses commonly around 55–70%), with pigments such as phycocyanin and carotenoids, minerals and some essential fatty acids. Exact composition varies by strain, growing conditions and processing.', bestFor:'Useful as part of diets for many plant-eating or omnivorous fish and some algae-grazing species. Examples include some livebearers, goldfish, mollies, and appropriate herbivorous loricariid plecos. It is not the main food for obligate or strongly animal-eating fish such as bettas.', examples:['Hikari Tropical Algae Wafers — contains spirulina and chlorella; South African listing at Aqua Atlantis.','Tetra Pleco Spirulina Wafers — marketed for herbivorous bottom-feeding fish; check the exact formulation and species diet.','Sera Spirulina Tabs — check the exact label and intended animals.'], watchFor:'Check the whole ingredient list and guaranteed analysis. Spirulina as one ingredient does not make a food nutritionally complete; do not feed it as the sole diet to every fish. Some plecos are carnivorous or specialised wood/detritus feeders, and Corydoras are not simply algae eaters.' },
  { id:'flakes', title:'Flakes', format:'Floating or slowly sinking thin sheets', description:'Flakes are a convenient prepared food that can be crumbled for small mouths and offered at the surface. They soften quickly and are easy to portion, but can be missed by bottom-feeders.', nutrients:'Depends entirely on the formula: protein, fats, carbohydrates, fibre, vitamins, minerals and pigments may be included. “Tropical flakes” is not a complete description of suitability.', bestFor:'Many surface and mid-water omnivores, including guppies, platies, danios and many community fish, if the formula and particle size fit their needs.', examples:['TetraMin Tropical Flakes','Sera Vipan','Daro Tropical Fish Flakes'], watchFor:'Check protein/fat/fibre, ingredients, target fish and particle size. Do not assume all flakes suit carnivores, herbivores, fry or marine species.' },
  { id:'micro-pellets', title:'Micro pellets and granules', format:'Small measured particles; floating, slow-sinking or sinking', description:'Extruded or pressed small particles provide consistent portions and are useful for small fish. Different formulations target different diets and species.', nutrients:'Usually formulated as a complete feed with protein, lipids, carbohydrates, fibre, vitamins and minerals, but values vary by product.', bestFor:'Small-mouthed community fish, juvenile fish when labelled for their life stage, and species-specific diets such as guppy, betta or nano fish foods.', examples:['Hikari Micro Pellets','Sera Vipagran / Granugreen','Tetra Prima Mini Granules'], watchFor:'Match particle size and buoyancy. A pellet that is too large may be spat out; floating foods may not reach shy or bottom-feeding fish.' },
  { id:'floating-sinking', title:'Floating and sinking pellets', format:'Large or small pellets that remain at surface or descend', description:'Pellet buoyancy determines where food is available. Floating pellets suit surface feeders; sinking pellets reach mid-water or bottom-feeding fish. The shape alone does not identify the right diet.', nutrients:'Species-specific formulations can differ widely in protein, fat, fibre and plant/algae content.', bestFor:'Floating: surface feeders and some larger fish. Sinking: cichlids, bottom feeders or other fish only when the ingredients match their diet.', examples:['Hikari Cichlid Staple / Cichlid Sinking','Tetra Prima Granules','Aqua-Plus Cichlid and bottom-feeder pellets'], watchFor:'Check mouth size, digestive needs, feeding zone and species diet. Do not use a generic high-protein predator pellet for a herbivore.' },
  { id:'wafers-tablets', title:'Wafers and tablets', format:'Dense sinking discs, chips or compressed tablets', description:'Designed to sink and often hold together longer so bottom-feeding animals can find and graze them. There are algae/vegetable wafers, omnivore tablets and meaty/carnivore tablets; they are not interchangeable.', nutrients:'May be algae-rich, vegetable-based, mixed, or animal-protein based. Read the ingredients: “wafer” describes a format, not a diet.', bestFor:'Algae/vegetable wafers for suitable grazers; meaty sinking tablets for appropriate omnivorous or carnivorous bottom feeders. Corydoras need animal-based benthic foods, not just algae wafers.', examples:['Hikari Tropical Algae Wafers','Tetra Pleco Spirulina Wafers','Sera Viformo / Catfish Chips'], watchFor:'Not all plecos are herbivores, not all catfish are alike, and leftover wafers can foul water. Feed after lights dim if target fish are nocturnal and observe who actually eats.' },
  { id:'frozen-live', title:'Frozen and live foods', format:'Bloodworm, brine shrimp, mysis, daphnia, mosquito larvae and other prey', description:'Animal-based foods provide variety and can stimulate natural feeding. Frozen aquarium-grade food is convenient; live food can trigger hunting but carries a biosecurity risk if poorly sourced.', nutrients:'Protein and fats vary with prey species and life stage. No single frozen food is a complete diet for every fish.', bestFor:'Many carnivorous and omnivorous fish, including bettas, larger tetras, many cichlids and marine fish, selected to match prey size and species needs.', examples:['Frozen brine shrimp / Artemia','Frozen bloodworm','Mysis shrimp and daphnia'], watchFor:'Use reputable aquarium-grade sources, thaw and portion hygienically, and do not pour excess thaw liquid into the tank. Avoid wild-collected live foods from polluted water.' },
  { id:'freeze-dried', title:'Freeze-dried foods', format:'Dry preserved whole prey or organisms', description:'Freeze-drying preserves shape and makes food shelf-stable, but it may float and can be less palatable or difficult to swallow when dry.', nutrients:'Often high in animal protein, but nutritional balance depends on prey and processing; it is commonly a treat or supplement rather than a complete staple.', bestFor:'Many carnivorous and omnivorous fish as variety, such as bettas and larger community fish, if particle size is appropriate.', examples:['Freeze-dried bloodworm','Freeze-dried brine shrimp','Freeze-dried tubifex'], watchFor:'Soak if the product instructions or fish require it, feed small portions, and do not substitute one freeze-dried prey item for a complete formulated diet.' },
  { id:'gel-food', title:'Gel foods', format:'Powder mixed with water and set as a soft gel', description:'Gel foods can hold together in water and be offered in small portions. Some formulas are designed for herbivores, others for carnivores or invertebrates.', nutrients:'Can be formulated with algae, vegetables, animal proteins, vitamins and minerals. Nutrient profile depends on the recipe.', bestFor:'Species with specialised diets or slow grazing habits when a suitable formula is available; also useful for some bottom-feeding fish and shrimp.', examples:['Repashy Soilent Green (algae/vegetable-oriented formula)','Repashy Community Plus (mixed community formula)'], watchFor:'Follow preparation and storage instructions exactly. Remove leftovers before they decay and check the exact formula against the species diet.' },
  { id:'shrimp-invert', title:'Shrimp and invertebrate foods', format:'Sinking micro pellets, mineral/vegetable foods, biofilm supplements', description:'Shrimp graze biofilm, aufwuchs, algae and detritus, but in a clean or heavily stocked tank they may need supplementary formulated food. Snails and other invertebrates vary greatly.', nutrients:'Formulations may include algae, plant matter, proteins, minerals and calcium sources. Calcium in food is not a substitute for correct water mineral balance.', bestFor:'Freshwater dwarf shrimp, selected snails and other invertebrates only where the product label names the target animals.', examples:['Hikari Shrimp Cuisine','Sera Shrimps Nature','Dennerle Shrimp King'], watchFor:'Feed tiny amounts. Overfeeding can damage water quality quickly. Do not assume fish medications, mineral products or food are safe for all invertebrates.' },
  { id:'marine-foods', title:'Marine specialist foods', format:'Marine pellets, frozen mysis/krill, coral and filter-feeder foods', description:'Marine fish and invertebrates have very different feeding methods. Some graze algae, some hunt crustaceans, and corals/filter feeders may capture suspended particles or rely on symbiotic nutrition.', nutrients:'Formulas vary; marine foods may include marine proteins, oils, algae, pigments and specialised micronutrients.', bestFor:'Only the marine species and feeding guild stated on the label: herbivorous grazers, planktivores, predators, corals or filter feeders.', examples:['Ocean Nutrition marine formulas','Hikari Marine-S pellets','Frozen mysis and enriched brine shrimp'], watchFor:'Do not feed coral foods to fish as a substitute or add powdered coral foods without understanding nutrient loading and filtration.' }
];

export const FEEDING_GUILDS = [
  { name:'Herbivore / algae grazer', description:'Needs plant or algal material as a meaningful part of the diet; some graze biofilm or specific algae, not just any wafer.', examples:'Some sailfin-type plecos, otocinclus and many surgeonfish (species-specific research required).', food:'Suitable algae/spirulina-based complete foods plus appropriate vegetable or natural grazing opportunities.' },
  { name:'Omnivore', description:'Eats a mix of plant and animal matter. The ratio differs by species.', examples:'Guppies, platies, mollies, many barbs and many community fish.', food:'A complete species-appropriate pellet or flake, with suitable vegetable/algae and animal-food variety.' },
  { name:'Carnivore / insectivore', description:'Needs animal-based prey or high-quality animal-protein formulations; some are specialist predators.', examples:'Betta splendens, many killifish, pufferfish and predatory cichlids (not one universal diet).', food:'Species-matched high-quality pellets plus suitable frozen/live prey; check prey size and nutrient balance.' },
  { name:'Bottom-feeding omnivore / benthic forager', description:'Finds food on or in the substrate; may eat insect larvae, worms, crustaceans or mixed detritus. Bottom location does not mean algae diet.', examples:'Corydoras and many loaches.', food:'Sinking complete foods with suitable animal and plant ingredients; wafers only if formulation fits.' },
  { name:'Specialist grazer / wood or biofilm feeder', description:'May rely on biofilm, aufwuchs, detritus or wood-associated material; different pleco species can have very different diets.', examples:'Certain loricariid plecos; research exact genus/species.', food:'Species-specific algae/gel/vegetable diets and appropriate habitat; wood is required by some taxa but is not a complete food by itself.' }
];

export const LEARNING_SOURCES = [
  { label:'FAO — Spirulina composition and use in fish feeds', url:'https://www.fao.org/4/i0424e/i0424e.pdf' },
  { label:'FAO — Algae and aquatic macrophytes as aquaculture feed', url:'https://www.fao.org/4/i1141e/i1141e.pdf' },
  { label:'Scientific Reports — 2023 meta-analysis of microalgae in fish nutrition', url:'https://www.nature.com/articles/s41598-023-29183-x' },
  { label:'Tropical Fish Hobbyist — Fish food basics', url:'https://www.tfhmagazine.com/articles/aquarium-basics/foods-feeding' },
  { label:'Birds Haven South Africa — food categories and local product range', url:'https://birdshaven.co.za/fish/fish-food/' },
  { label:'Brackenfell Pets South Africa — food brands and formats', url:'https://brackenfellpets.co.za/fish/fish-food/' }
];
