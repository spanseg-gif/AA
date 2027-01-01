export type TfaAquariumGuide = {
  title: string;
  summary: string;
  sections: { heading: string; points: string[] }[];
  sourceLabel: string;
  sourceUrl: string;
};

/**
 * Applied synthesis of Tropical Fish & Aquariums guidance for Aquarium Adventures.
 * TF&A is a supporting freshwater reference; species-specific and high-impact claims
 * must still be corroborated before being used as definitive care targets.
 */
export const TFA_AQUARIUM_GUIDES: Record<string, TfaAquariumGuide> = {
  'nitrogen-cycle': {
    title: 'The aquarium nitrogen cycle',
    summary: 'Biological filtration converts toxic fish waste into compounds that can be managed through maintenance. Clear water does not prove that a tank is cycled.',
    sections: [
      { heading: 'How the cycle works', points: [
        'Fish waste and decomposing food release ammonia. Beneficial microbes convert ammonia into nitrite, then other microbes convert nitrite into nitrate.',
        'Ammonia and nitrite should read zero in an established, functioning aquarium. Nitrate is managed through suitable water changes, plant growth and sensible stocking.',
        'Most of the useful biological community lives on filter media and other wet surfaces, not suspended in the water.'
      ]},
      { heading: 'Starting a new aquarium', points: [
        'Use a controlled fishless cycle where possible. Provide an ammonia source and test until the system can process it reliably; cycling commonly takes several weeks and varies with conditions.',
        'Do not add livestock just because the water looks clear, a product was added, or a calendar estimate has passed.',
        'Avoid replacing or washing all biological filter media at once. Preserve established media and follow the filter maker’s cleaning guidance.'
      ]},
      { heading: 'When readings rise', points: [
        'Repeat an unexpected result with a suitable test and check the test method, expiry and units.',
        'If ammonia or nitrite is confirmed above zero in a stocked tank, promptly use a partial water change with conditioned, temperature-matched replacement water; retest and investigate the cause.',
        'Check overfeeding, dead organisms, filter interruption, overcrowding and recent cleaning or medication.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Water Quality',
    sourceUrl: 'https://tropicalfishandaquariums.com/water-quality/'
  },
  'water-testing': {
    title: 'Testing aquarium water',
    summary: 'Use measured readings and trends rather than judging water safety by appearance or fish behaviour alone.',
    sections: [
      { heading: 'Core checks', points: [
        'Record ammonia, nitrite, nitrate, pH and temperature. Add GH, KH, TDS/conductivity, dissolved oxygen or salinity when relevant to the inhabitants and system.',
        'Record date, time, water type, units, test kit or meter, and whether the sample came from the aquarium or source water.',
        'Do not enter an untested parameter as zero. Repeat surprising results before making a major change.'
      ]},
      { heading: 'Interpret the whole system', points: [
        'Ammonia toxicity changes with pH and temperature; salinity and the test method also affect interpretation.',
        'pH should be considered alongside KH/alkalinity and source water. Stability is often safer than repeatedly forcing a preferred number.',
        'TDS is an estimate of dissolved ionic content, not a direct measurement of GH, KH or individual contaminants.'
      ]},
      { heading: 'Testing frequency', points: [
        'Test more frequently while cycling, after a suspected filter problem, after livestock distress, or when readings are changing.',
        'Once a tank is stable, keep a repeatable routine and increase testing whenever something changes.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Water Quality',
    sourceUrl: 'https://tropicalfishandaquariums.com/water-quality/'
  },
  'water-changes': {
    title: 'Water changes and maintenance',
    summary: 'Water changes export dissolved waste and help keep conditions stable, but replacement water must suit the aquarium.',
    sections: [
      { heading: 'Before changing water', points: [
        'Prepare replacement water with a conditioner that explicitly covers the disinfectant in the source water.',
        'Match replacement-water temperature closely and, for marine or brackish systems, match salinity using a calibrated instrument.',
        'Estimate the actual water volume after substrate and décor displacement; do not use gross tank volume for product dosing.'
      ]},
      { heading: 'During routine maintenance', points: [
        'A weekly partial water change around one quarter is a common freshwater starting routine, not a fixed rule for every tank.',
        'Adjust the amount and frequency to stocking, feeding, nitrate trend, source-water quality, plant growth and the needs of sensitive inhabitants.',
        'Remove uneaten food and decaying material. Clean filter media gently in removed aquarium water or as the manufacturer directs; do not sterilise the biological filter.'
      ]},
      { heading: 'After the change', points: [
        'Check temperature, equipment operation and relevant readings. Record the amount changed and any conditioner or salt-mix preparation.',
        'Avoid large, abrupt chemistry changes unless an urgent situation requires a carefully managed response.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Aquarium Setup and Water Quality',
    sourceUrl: 'https://tropicalfishandaquariums.com/aquarium-setup/'
  },
  'cloudy-algae': {
    title: 'Cloudy water and algae',
    summary: 'Cloudiness and algae are symptoms with several possible causes. Identify the appearance and check water quality before adding a product.',
    sections: [
      { heading: 'Describe what you see', points: [
        'Milky or white water can involve a bacterial bloom or suspended material; green water often involves free-floating algae; brown dust may occur in newer aquariums; visible particles may be substrate or organic debris.',
        'Record colour, texture, smell, whether particles settle, when it began and any recent substrate, wood, filter, feeding, lighting or water-change work.',
        'Take a photo in consistent lighting so changes can be compared.'
      ]},
      { heading: 'Check the cause', points: [
        'Test ammonia and nitrite, check filter flow and surface movement, and remove decaying food or plant matter.',
        'Review feeding, light duration and intensity, plant growth, circulation and maintenance history.',
        'Distinguish algae, cyanobacteria, bacterial blooms, suspended debris and dissolved organics before choosing a response.'
      ]},
      { heading: 'Avoid masking the problem', points: [
        'Clarifiers only help certain suspended particles when suitable mechanical filtration can capture them; they do not cycle a tank or remove ammonia.',
        'Do not use algaecides or make several abrupt changes before checking livestock safety and the likely cause.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Water Quality',
    sourceUrl: 'https://tropicalfishandaquariums.com/water-quality/'
  },
  'oxygenation': {
    title: 'Oxygen and surface movement',
    summary: 'Gasping, rapid breathing or gathering at the surface can indicate low oxygen, gill stress, temperature problems or poor water quality.',
    sections: [
      { heading: 'Check immediately', points: [
        'Confirm that the filter, circulation pump and air pump are operating and that the surface is moving.',
        'Check actual water temperature with a thermometer; warmer water holds less oxygen while fish and microbes may use oxygen faster.',
        'Test ammonia and nitrite and look for recent medication, cleaning, power or equipment interruptions.'
      ]},
      { heading: 'Improve gas exchange safely', points: [
        'Increase surface agitation or use an air stone when appropriate for the system and inhabitants.',
        'Do not assume bubbles alone prove adequate dissolved oxygen; circulation and surface exchange matter.',
        'If animals are severely distressed or symptoms are worsening, seek prompt experienced or veterinary help rather than waiting for routine reassessment.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Water Quality',
    sourceUrl: 'https://tropicalfishandaquariums.com/water-quality/'
  },
  'disease-first-checks': {
    title: 'Sick fish: checks before treatment',
    summary: 'A symptom is not a diagnosis. Environmental stress and water problems can resemble or worsen disease.',
    sections: [
      { heading: 'Start with evidence', points: [
        'Test ammonia, nitrite, nitrate, pH and temperature before selecting medication. Check salinity and species-specific needs in marine or brackish systems.',
        'Record behaviour, appetite, breathing, visible signs, how many animals are affected and whether signs are spreading.',
        'Compare recent additions, quarantine history, feeding, aggression, temperature changes and equipment interruptions.'
      ]},
      { heading: 'Isolation and treatment decisions', points: [
        'Quarantine new arrivals separately and observe them before introducing them to established livestock; a two-to-four-week observation period is a common reference, but adjust for species and disease risk.',
        'A hospital tank can protect plants, invertebrates and the main filter when an individual fish needs treatment. Some waterborne contagious parasites may require a whole-system plan, so do not automatically move one fish without identifying the likely condition.',
        'Use only a treatment labelled for the identified target and all relevant inhabitants. Follow the exact current label, dose by actual water volume, maintain aeration and do not combine medicines unless explicitly directed.'
      ]},
      { heading: 'When to get help', points: [
        'Seek prompt expert assessment for rapid deterioration, repeated deaths, severe breathing difficulty, ulcers, or an unclear condition that is not improving.',
        'Do not treat white spots, swelling, fin damage or floating behaviour as a confirmed disease from appearance alone; look-alikes and non-infectious causes exist.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Fish Diseases',
    sourceUrl: 'https://tropicalfishandaquariums.com/fish-diseases/'
  },
  'plant-growing-conditions': {
    title: 'Plant growth and plant problems',
    summary: 'Plant symptoms overlap. Check plant type, planting position, light, nutrients, CO₂ and water conditions before treating.',
    sections: [
      { heading: 'Planting and transition', points: [
        'Some nursery-grown plants transition from emersed to submerged growth and may shed older leaves while adapting.',
        'Keep rhizomes of Anubias and Java fern exposed rather than buried; keep rosette crowns clear of substrate.',
        'Remove clearly decaying tissue with clean tools, but preserve healthy growth and observe new leaves.'
      ]},
      { heading: 'Growing conditions', points: [
        'Review light duration and intensity, nutrient supply, CO₂ stability, substrate nutrition, circulation and recent changes.',
        'Root-feeding plants may need suitable root-zone nutrition; water-column feeders use nutrients available in the water.',
        'Easy low-light plants and demanding carpeting plants do not have the same light and CO₂ requirements.'
      ]},
      { heading: 'Algae on plants', points: [
        'Identify the algae type and review light, plant growth, nutrients, CO₂ and local flow before considering an algaecide.',
        'Change one non-urgent factor at a time and monitor new growth rather than repeatedly changing several conditions.'
      ]}
    ],
    sourceLabel: 'Tropical Fish & Aquariums — Aquarium Plants',
    sourceUrl: 'https://tropicalfishandaquariums.com/aquarium-plants/'
  }
};

export function getTfaAquariumGuide(categoryId: string, subcategoryId: string): TfaAquariumGuide | undefined {
  const key = categoryId === 'water-quality-maintenance' ? subcategoryId : categoryId === 'fish-health' && subcategoryId === 'supportive' ? 'disease-first-checks' : categoryId === 'plant-care' ? 'plant-growing-conditions' : undefined;
  return key ? TFA_AQUARIUM_GUIDES[key] : undefined;
}
