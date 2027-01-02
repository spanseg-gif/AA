import type { TreatmentGuide } from './learning-guides';

export const EQUIPMENT_GUIDES: TreatmentGuide[] = [
  {
    id: 'filter-not-working',
    searchTerms: ['filter not running', 'filter stopped', 'filter noise', 'noisy filter', 'rattling', 'grinding', 'weak flow', 'low flow', 'no water output', 'pump motor', 'impeller', 'clogged', 'blocked', 'leaking filter'],
    category: 'Equipment & filtration',
    title: 'Filter stopped working, is noisy or has weak flow',
    whatItMeans: 'A filter that stops, rattles, hums without moving water, leaks or produces a weaker return can have a power, blockage, priming, impeller, seal or motor problem. Weak output is not always a failed motor: a clogged intake or media can restrict flow. A filter fault can also reduce oxygen exchange and interrupt biological filtration.',
    firstSteps: [
      'Check whether other aquarium devices also lost power. Keep hands dry and switch off power at the wall before touching wet equipment.',
      'Look at the intake and outlet: check for debris, closed valves, kinked hoses, low water level, a blocked intake sponge or material packed against the inlet.',
      'If the unit is humming, rattling or silent, unplug it before opening any serviceable part. Follow the exact model manual to inspect the impeller, shaft, rotor chamber, seals and priming path.',
      'Check whether the filter was recently cleaned, moved or reassembled. Media trays, cartridges, hoses or seals may be incorrectly seated.',
      'Check ammonia and nitrite if the filter has been off or flow has been reduced; observe fish for gasping or unusual behaviour.'
    ],
    productType: 'This is an equipment fault, not a reason to add medication or replace all filter media. Use only manufacturer-approved replacement parts for the exact model.',
    examples: [],
    cautions: [
      'Never open or service a filter while it is connected to power. Do not operate a damaged cable, leaking motor head or equipment showing overheating.',
      'Do not run a pump dry or repeatedly switch a jammed unit on and off.',
      'Do not wash biological media in untreated tap water or replace all established media while trying to restore flow.',
      'If electrical damage, burning smell, water ingress or exposed wiring is present, stop using the unit and arrange safe backup aeration and filtration.'
    ],
    sources: [
      { label: 'Oase — Aquarium filter troubleshooting', url: 'https://www.oase.com/en/aquarium/inspiration-guides/aquarium-filter-troubleshooting' },
      { label: 'Interpet — General filter FAQs', url: 'https://interpet.co.uk/Support/Got-a-question/Filtration/General-filter-FAQs/' },
      { label: 'RSPCA — Aquarium water quality and biological filtration', url: 'https://kb.rspca.org.au/categories/companion-animals/fish/why-is-water-quality-important-when-setting-up-a-fish-aquarium' }
    ],
    correctiveActions: [
      'Restore power only after confirming the plug, cable and unit are safe. Clear the intake, outlet and hoses with the filter unplugged.',
      'Clean reusable mechanical media only as needed and preserve established biological media. Check the impeller and prime/restart the filter exactly as the manufacturer specifies.',
      'If the motor, impeller, seal or cable is damaged, stop using the unit and use a correct replacement part or replacement filter; provide temporary aeration and safe circulation meanwhile.',
      'After flow returns, confirm a steady outlet and check ammonia/nitrite over the following days if biological filtration was interrupted.'
    ],
    preventativeActions: [
      'Observe filter output routinely so a gradual loss of flow is found before the unit stops.',
      'Clean intake sponges and mechanical media before they become completely blocked; set the interval according to debris load and the manufacturer’s guidance.',
      'Keep a record of the filter model and compatible impeller/seal parts; inspect hoses, clips and seals during routine maintenance.',
      'Preserve biological media and avoid cleaning all filtration stages at the same time.'
    ]
  },
  {
    id: 'heater-not-working',
    searchTerms: ['heater not heating', 'water too cold', 'water too hot', 'overheating', 'heater stuck on', 'thermostat', 'temperature fluctuating', 'temperature swings'],
    category: 'Equipment & filtration',
    title: 'Aquarium heater is not heating, overheating or giving strange readings',
    whatItMeans: 'A heater problem may be caused by an incorrect setting, insufficient wattage for the room conditions, poor water movement around the heater, a misplaced temperature sensor or a failed thermostat. A separate thermometer helps distinguish the heater display or setting from the actual aquarium temperature.',
    firstSteps: [
      'Check the aquarium temperature with a separate reliable thermometer and compare it with the heater setting. Record whether the temperature is rising, falling or fluctuating.',
      'Check the heater indicator, controller setting, minimum water level and whether water can circulate freely around the heater. Confirm the filter or circulation pump is working.',
      'Consider room temperature, drafts, an uncovered tank and recent water changes; heater capacity depends on the temperature difference and aquarium conditions.',
      'If the water is overheating, the heater appears cracked, the cable is damaged or the unit behaves unpredictably, disconnect it safely from the mains before handling it.',
      'If the heater must be removed, follow its manual: switch off and allow it to cool before taking it out. Never operate it out of water or re-submerge a hot heater.'
    ],
    productType: 'Do not medicate or add chemicals for a heater fault. Use a reliable separate thermometer and replace a faulty heater with a correctly rated, aquarium-safe unit.',
    examples: [],
    cautions: [
      'Water and mains electricity are a dangerous combination. Keep hands dry and disconnect power before touching or removing equipment.',
      'Do not use a cracked heater, damaged cable or unit that has overheated or allowed water into a sealed electrical section.',
      'Do not make a sudden large temperature change to compensate for a fault; match any replacement water to the aquarium and its inhabitants.',
      'Heater placement, submersion limits and cool-down times differ by model; the manufacturer’s manual takes priority.'
    ],
    sources: [
      { label: 'Fluval — E Series heater FAQs', url: 'https://fluvalaquatics.com/us/faqs/e-series' },
      { label: 'Fluval — T Series heater manual', url: 'https://fluvalaquatics.com/manuals/14880-4_T-Heater_Manual_NA_May7_21_AP_WEB.pdf' }
    ],
    correctiveActions: [
      'If the heater is stuck on or the water is overheating, disconnect it from the mains and monitor the actual water temperature while arranging a safe replacement.',
      'If the heater is not reaching its set point, confirm the thermometer, room temperature, heater wattage and water circulation before deciding whether the unit has failed.',
      'Replace a faulty or damaged heater rather than attempting an electrical repair. Install a replacement according to its own manual.',
      'Recheck the temperature in more than one part of the aquarium after restoring heating; correct poor circulation if temperatures are uneven.'
    ],
    preventativeActions: [
      'Use a separate thermometer and check actual water temperature regularly rather than relying only on the heater dial or display.',
      'Place the heater where water movement distributes heat, while respecting its required orientation and minimum/maximum water levels.',
      'Inspect the heater, cable, plug and mounting bracket during routine maintenance; unplug and cool it before removal as the manual specifies.',
      'Choose heating capacity for the tank and realistic room temperature; consider a suitable independent temperature alarm where appropriate.'
    ]
  },
  {
    id: 'water-flow-problem',
    searchTerms: ['weak circulation', 'dead spots', 'stagnant water', 'no movement', 'water current', 'too much flow', 'poor surface movement'],
    category: 'Equipment & filtration',
    title: 'Weak water movement, stagnant areas or uneven circulation',
    whatItMeans: 'Water can be moving at the filter outlet while parts of the aquarium remain poorly circulated. Flow depends on filter output, outlet direction, tank shape, décor, plant growth and the needs of the animals. Weak circulation can leave debris trapped and reduce oxygen exchange, but stronger flow is not automatically better for every species.',
    firstSteps: [
      'Observe the whole aquarium: look for debris that never moves, surface areas with no movement, food collecting in corners or fish avoiding a strong current.',
      'Compare flow directly at the filter outlet with movement elsewhere. A weak outlet suggests a filter or blockage issue; a strong outlet with dead spots suggests layout or outlet-position issues.',
      'Check intake sponges, hoses, filter media, impeller and water level if the filter output itself has fallen.',
      'Check whether plants, wood or décor were recently moved and whether a new object is blocking the current.',
      'If fish are gasping or breathing rapidly, increase safe surface agitation/aeration and test ammonia and nitrite immediately.'
    ],
    productType: 'The solution may be outlet adjustment, clearing an existing filter restriction or adding appropriately sized circulation—not automatically buying a stronger pump.',
    examples: [],
    cautions: [
      'Do not create a powerful jet that prevents weak swimmers or bottom-dwelling fish from resting or feeding.',
      'Do not mistake bubbles for proof that dissolved oxygen is adequate; surface exchange, temperature, stocking and water quality also matter.',
      'Do not change filter media and pump output together if you need to identify the cause of a circulation change.'
    ],
    sources: [
      { label: 'RSPCA — Aquarium water quality and aeration', url: 'https://kb.rspca.org.au/categories/companion-animals/fish/why-is-water-quality-important-when-setting-up-a-fish-aquarium' },
      { label: 'Oase — Aquarium filter troubleshooting', url: 'https://www.oase.com/en/aquarium/inspiration-guides/aquarium-filter-troubleshooting' }
    ],
    correctiveActions: [
      'If outlet flow is weak, investigate the filter, intake, media, hoses and impeller before adding another pump.',
      'If the outlet is strong but dead spots remain, adjust the outlet direction or décor gradually to create gentle movement through the affected areas.',
      'Use a circulation pump or air-driven sponge filter only if the existing system cannot provide suitable movement; position it to avoid excessive current.',
      'Remove trapped debris and verify that surface movement and animal behaviour improve after the adjustment.'
    ],
    preventativeActions: [
      'Check movement across the entire aquarium during routine observation, not just at the filter outlet.',
      'Keep intakes clear and avoid placing dense décor or plants where they permanently block the main circulation path.',
      'Reassess flow after rescapes, plant growth, filter servicing or changes in stocking.',
      'Choose flow strength and direction for the inhabitants, including calm resting areas for species that avoid strong currents.'
    ]
  },
  {
    id: 'lighting-fault',
    searchTerms: ['light not turning on', 'flickering light', 'timer wrong', 'light schedule', 'light keeps turning off', 'dark aquarium', 'plant light'],
    category: 'Equipment & filtration',
    title: 'Aquarium light is not turning on, flickering or running at the wrong time',
    whatItMeans: 'A light that stays off, flickers, changes brightness or runs at unexpected times may have a power, adapter, timer, controller, connection or light-unit fault. Plant symptoms alone do not prove that the light has failed; check the unit and its schedule separately.',
    firstSteps: [
      'Check whether other equipment has power and whether a timer, smart plug or controller has lost its schedule after a power interruption.',
      'Confirm the on/off times, sunrise/sunset settings, brightness and manual override using the light’s own controls.',
      'With the light disconnected from mains power, visually inspect accessible external plugs and connectors for looseness, moisture or damage. Keep connectors dry.',
      'Check the manufacturer’s troubleshooting page for the exact model and power supply; do not substitute an incompatible adapter.',
      'If there is a burning smell, visible water ingress, exposed wire or abnormal heat, stop using the light.'
    ],
    productType: 'This is an electrical equipment issue. Do not open sealed LED fittings or attempt mains repairs; use the manufacturer or a qualified repair service.',
    examples: [],
    cautions: [
      'Disconnect power before inspecting connectors or moving electrical equipment near water.',
      'Never use a light, plug or adapter with damaged insulation, moisture inside a sealed unit or signs of overheating.',
      'Do not compensate for a light fault by abruptly increasing the photoperiod or adding multiple lighting sources; this can create new algae and plant problems.'
    ],
    sources: [
      { label: 'TWINSTAR — Aquarium lighting FAQ', url: 'https://twinstarkorea.com/faq/' },
      { label: 'Aquatlantis — Lighting and controller FAQs', url: 'https://www.aquatlantis.asia/en/support/faqs' }
    ],
    correctiveActions: [
      'Restore the correct timer and controller schedule, then observe a complete on/off cycle.',
      'Reconnect only dry, undamaged external connections and use the specified power supply. Replace a failed timer or adapter only with a compatible part.',
      'If the light itself flickers or fails after external checks, stop using it and arrange manufacturer assessment or replacement.',
      'Keep plant lighting stable while the fault is resolved; do not suddenly extend the photoperiod to make up for missed hours.'
    ],
    preventativeActions: [
      'Check the timer after a power cut and periodically confirm the programmed schedule.',
      'Keep adapters, plugs and connectors dry and positioned away from splash zones; provide drip loops where appropriate.',
      'Keep ventilation openings clear and inspect cables and fittings during routine maintenance.',
      'Record the light model and its compatible controller and power-supply details.'
    ]
  },
  {
    id: 'biofilter-cycle',
    searchTerms: ['new tank', 'not cycled', 'cycling', 'ammonia spike', 'nitrite spike', 'filter bacteria', 'biological filtration', 'cycle crash', 'new filter'],
    category: 'Equipment & filtration',
    title: 'Aquarium is not cycled or the biological filter may have been damaged',
    whatItMeans: 'A new aquarium or a disrupted filter may not yet have enough nitrifying bacteria to process fish waste. These bacteria colonise filter media and other wet surfaces, need oxygen and water flow, and convert ammonia to nitrite and then nitrate. Detectable ammonia or nitrite can also occur after overstocking, overfeeding, medication, power loss or aggressive filter cleaning.',
    firstSteps: [
      'Test ammonia and nitrite with a reliable kit and record the values, units, pH and temperature. Do not infer that a tank is cycled from its age or clear appearance.',
      'Check that the filter is running, water passes through the biological media and aeration is adequate.',
      'Review recent events: new setup, filter stoppage, media replacement, tap-water rinsing, medication, power interruption, stocking increase or excess feeding.',
      'If livestock are present and ammonia or nitrite is detectable, increase aeration, stop adding animals, remove dead material and use appropriately matched partial water changes while monitoring readings.',
      'Do not add more fish until ammonia and nitrite remain at zero and the system is demonstrably processing its waste.'
    ],
    productType: 'Bottled bacteria may support a cycling plan but do not prove that the filter is mature or replace testing, water changes and adequate oxygenation.',
    examples: [],
    cautions: [
      'Do not wash established biological media in untreated chlorinated tap water, let it dry out or replace all of it at once.',
      'Do not deliberately expose fish to ammonia or nitrite to test whether the cycle works.',
      'Cycling time varies: RSPCA guidance describes around four to six weeks in many new aquariums, while UF/IFAS describes six to eight weeks for a new biofilter. Test results, not the calendar, determine readiness.',
      'Do not assume a zero ammonia reading alone proves completion; nitrite must also be zero and the system must be processing its bioload.'
    ],
    sources: [
      { label: 'University of Florida IFAS — Ammonia in aquatic systems', url: 'https://ask.ifas.ufl.edu/publication/FA031' },
      { label: 'RSPCA — Aquarium water quality and the nitrogen cycle', url: 'https://kb.rspca.org.au/categories/companion-animals/fish/why-is-water-quality-important-when-setting-up-a-fish-aquarium' },
      { label: 'Merck Veterinary Manual — Environmental disease and nitrogenous compounds', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquatic-systems/equipment-needed-for-aquatic-systems-and-water-analysis?media=print.html' }
    ],
    correctiveActions: [
      'For a stocked aquarium with detectable ammonia or nitrite, increase aeration, reduce feeding temporarily, remove decaying waste and make matched partial water changes guided by repeated tests.',
      'Restore filter flow and keep existing biological media wet and oxygenated. If media has been replaced or dried, treat the system as potentially immature and monitor it closely.',
      'Add no new livestock until the biofilter is demonstrably stable. Seek help promptly if fish are gasping, losing balance or readings remain elevated.',
      'For a new empty aquarium, follow a controlled fishless cycling method and verify ammonia and nitrite processing with tests before stocking.'
    ],
    preventativeActions: [
      'Establish the biofilter before stocking and add livestock gradually so bacterial capacity can adjust.',
      'Keep the filter operating continuously and provide adequate oxygen and water flow through biological media.',
      'Rinse reusable media gently in removed aquarium water or suitable dechlorinated water; stagger maintenance and never replace all established biomedia at once.',
      'After power loss, medication, filter replacement or heavy cleaning, test ammonia and nitrite more frequently until stable.'
    ]
  },
  {
    id: 'power-outage',
    searchTerms: ['power cut', 'power outage', 'blackout', 'electricity off', 'equipment stopped', 'filter stopped during outage'],
    category: 'Equipment & filtration',
    title: 'Power cut or several aquarium devices have stopped',
    whatItMeans: 'When several devices stop together, the cause may be a power outage, tripped safety switch, timer or shared power supply rather than separate equipment failures. The main short-term risks are loss of aeration, circulation, temperature control and biological filtration.',
    firstSteps: [
      'Check whether the home power is out and whether the aquarium circuit or safety switch has tripped. Do not touch wet plugs or equipment.',
      'Prioritise oxygen: use a battery-powered air pump if available, or restore safe aeration first when power returns.',
      'Keep the aquarium covered if appropriate to reduce heat loss, but do not seal it airtight. Monitor temperature with a separate thermometer.',
      'If the outage is prolonged, avoid feeding because uneaten food and fish waste add to oxygen demand and ammonia production.',
      'When power returns, restart equipment according to its manual and confirm every filter has actually primed and is producing steady flow.'
    ],
    productType: 'A battery air pump or suitable backup power arrangement can reduce risk during an outage. Select equipment for the aquarium’s actual load and follow its electrical safety instructions.',
    examples: [],
    cautions: [
      'Never handle wet electrical plugs or appliances. Isolate power safely before touching equipment.',
      'Do not assume a filter has restarted simply because its indicator light is on; confirm water movement.',
      'If filter media has been without oxygenated flow for an extended period, inspect and restart it cautiously according to its design and monitor ammonia/nitrite afterwards.',
      'Do not make sudden temperature corrections with hot or cold water.'
    ],
    sources: [
      { label: 'RSPCA — Aquarium water quality, aeration and biological filtration', url: 'https://kb.rspca.org.au/categories/companion-animals/fish/why-is-water-quality-important-when-setting-up-a-fish-aquarium' },
      { label: 'University of Florida IFAS — Ammonia and the nitrogen cycle', url: 'https://ask.ifas.ufl.edu/publication/FA031' }
    ],
    correctiveActions: [
      'Restore safe aeration first, then circulation and filtration, followed by heating and lighting as appropriate.',
      'Check temperature, ammonia and nitrite after a prolonged interruption; make matched partial water changes if readings or livestock condition require them.',
      'Inspect each device for correct restart, priming, timer settings and steady operation. Stop using any unit with damaged wiring, water ingress or overheating.',
      'If biological filtration was interrupted for a long period, monitor water quality closely and manage the aquarium as potentially having reduced biofilter capacity.'
    ],
    preventativeActions: [
      'Keep a charged battery air pump and spare batteries accessible for emergencies.',
      'Use a suitable, safely installed backup power source for essential equipment where practical; calculate its capacity for the actual connected load.',
      'Keep a simple outage plan with the order for restoring aeration, filtration and heating.',
      'After every outage, verify filter flow, heater operation and timer settings rather than assuming all devices resumed normally.'
    ]
  }
];
