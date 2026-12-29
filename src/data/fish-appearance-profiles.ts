/**
 * Species appearance, sexual dimorphism and variety notes.
 *
 * This is deliberately separate from image allocation: research may describe
 * a sex, life stage or variety even when no photograph is available. Only
 * entries in photos[] with a real, attributed and display-authorised asset
 * may be rendered as additional photographs.
 */
export type FishAppearancePhoto = {
  id: string;
  label: string;
  url: string;
  sourceUrl: string;
  credit: string;
  license: string;
  status: 'cleared' | 'user_confirmed_exact' | 'generated_ai_user_confirmed_exact' | 'lookalike_authorised';
};

export type FishAppearanceProfile = {
  primaryImageCaption?: string;
  sexDifferences?: string;
  lifeStageNotes?: string;
  varietyGroups?: { label: string; examples: string[]; note?: string }[];
  specialForms?: { label: string; description: string }[];
  notes?: string[];
  /** Additional photos only. Never add an entry until the actual asset exists. */
  photos?: FishAppearancePhoto[];
  sources: { label: string; url: string }[];
};

export const FISH_APPEARANCE_PROFILES: Record<string, FishAppearanceProfile> = {
  'poecilia-reticulata': {
    primaryImageCaption: 'Female example — the existing catalogue photograph depicts a female guppy.',
    sexDifferences: 'Adult males are usually smaller and more colourful, with a gonopodium (a modified anal fin used for internal fertilisation). Females are generally larger-bodied and less brightly patterned, although ornamental strains can make colour and body-shape comparisons less straightforward. Confirm sex from mature fish and the gonopodium rather than colour alone.',
    lifeStageNotes: 'Sex is less dependable to identify in very young fry. The gonopodium and mature male colour pattern become clearer as the fish develops.',
    varietyGroups: [
      {
        label: 'Tail shapes',
        examples: ['Delta', 'Fan', 'Veil', 'Flag', 'Round', 'Lyretail', 'Swordtail (top, bottom or double)'],
        note: 'These are shape categories, not separate species. Some standards and breeders use additional tail names.'
      },
      {
        label: 'Body and colour patterns',
        examples: ['Mosaic', 'Grass', 'Snakeskin / Cobra', 'Tuxedo / Half-black', 'Solid-colour'],
        note: 'Pattern names can overlap and are often combined with a separate tail-shape name.'
      },
      {
        label: 'Colour and pigment strains',
        examples: ['Red', 'Blue', 'Yellow', 'Green', 'Metallic', 'Albino'],
        note: 'These are broad examples rather than a complete list of named breeder strains.'
      }
    ],
    notes: [
      'Fancy guppy names are not a finite, universally standardised checklist. Breeders combine colour, pattern, body and tail traits, and strain names can vary between countries and breeding lines.',
      'The groups above are representative examples, not an exhaustive catalogue. Keep verified Poecilia reticulata strains under the Guppy species record; do not create a new species record for each strain.',
      'Keep Endler Guppies (Poecilia wingei), confirmed Guppy–Endler hybrids and uncertain trade-labelled guppies separate from confirmed Poecilia reticulata.'
    ],
    photos: [],
    sources: [
      { label: 'Peer-reviewed research — guppy sexual dimorphism and ornamental strain variation', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2674833/' },
      { label: 'Seriously Fish — Poecilia reticulata', url: 'https://www.seriouslyfish.com/species/poecilia-reticulata' }
    ]
  },
  'danio-rerio': {
    sexDifferences: 'In mature zebra danios, males are generally slimmer and show stronger yellow/golden colour between the blue stripes, especially around the anal fin. Females are usually fuller-bodied with a rounder abdomen. These differences are less reliable in juveniles; a rounded abdomen alone is not proof of sex.',
    lifeStageNotes: 'Juvenile zebra danios cannot always be sexed reliably by appearance. Wait until the fish is sufficiently mature and compare several features rather than relying on body fullness alone.',
    varietyGroups: [
      {
        label: 'Selectively bred and naturally occurring trade forms',
        examples: ['Long-fin / fantail', 'Golden', 'Albino', 'Leopard / spotted pattern'],
        note: 'These are forms or strains of Danio rerio, not separate species. The leopard pattern has a history of being traded as a separate named danio but should not automatically be treated as a distinct species.'
      }
    ],
    specialForms: [
      {
        label: 'Fluorescent genetically modified lines (GloFish® Zebra Danio)',
        description: 'These are genetically modified fluorescent lines of Danio rerio. Their fluorescent protein trait is inherited; they are not simply painted or dyed fish. Keep this category separate from ordinary selectively bred long-fin, golden or albino forms. The species identity remains Danio rerio.'
      }
    ],
    notes: [
      'A fluorescent GloFish® zebra danio is a genetically modified line, not a new species and not the same thing as an ordinary selectively bred colour morph.',
      'Do not imply that every GloFish-branded fish is a zebra danio: the brand has also been used for other species. Each catalogue entry must retain its own underlying species identity.',
      'No additional sex, juvenile or variety photographs are registered for this profile. Do not create image slots or display substitute pictures.'
    ],
    photos: [],
    sources: [
      { label: 'Canadian Department of Fisheries and Oceans — GloFish® genetically modified Danio rerio assessment', url: 'https://publications.gc.ca/collections/collection_2021/mpo-dfo/fs70-5/Fs70-5-2021-052-eng.pdf' },
      { label: 'SciELO — adult zebra danio sex differences and juvenile sexing limitations', url: 'https://www.scielo.br/j/cab/a/WDngysK5xbDWzQmYCTT4yjL/?lang=en' },
      { label: 'South African DFFE — Marine and Freshwater Ornamental Fish Feasibility Study', url: 'https://www.dffe.gov.za/sites/default/files/reports/research/fisheries/feasibilitystudy_marineornamentalfish2018.pdf' }
    ]
  },
  'phenacogrammus-interruptus': {
    sexDifferences: 'Mature male Congo Tetras are generally larger and more vividly iridescent, with more extended dorsal and caudal fin rays that create a flowing fin outline. Females are usually smaller, less intensely coloured and have shorter fins. These differences are easiest to assess in mature fish; do not assign a sex from an unclear juvenile photograph.',
    varietyGroups: [
      {
        label: 'Captive-bred colour forms',
        examples: ['Albino Congo Tetra'],
        note: 'The albino form is a colour variety of Phenacogrammus interruptus, not a separate species. No albino photograph is currently registered for this catalogue entry.'
      }
    ],
    notes: [
      'The catalogue currently has no additional male, female, juvenile or albino photographs registered for Congo Tetra. The text description is available, but no missing-photo placeholder or invented image is shown.'
    ],
    photos: [],
    sources: [
      { label: 'Seriously Fish — Phenacogrammus interruptus', url: 'https://www.seriouslyfish.com/species/phenacogrammus-interruptus' },
      { label: 'Tetra Fishkeeper — Congo Tetra', url: 'https://blog.tetra.net/en-en/congo-tetra-phenacogrammus-interruptus/' },
      { label: 'AquaInfo — Phenacogrammus interruptus', url: 'https://aquainfo.nl/en/article/phenacogrammus-interruptus-congo-tetra/' }
    ]
  }
};
