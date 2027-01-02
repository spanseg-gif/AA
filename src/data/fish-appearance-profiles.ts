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
  },
  'apistogramma-agassizii': {
    primaryImageCaption: 'Male example — the existing image source identifies a male; the catalogue keeps its provisional image-review label.',
    sexDifferences: 'Mature males are larger (specialist maximum about 7.5 cm standard length), more colourful and develop longer fins. Females are smaller (about 5 cm standard length) and show different breeding colouration. Use the species-specific published size difference; do not generalise these measurements to other Apistogramma species.',
    notes: [
      'Colour and pattern vary between locality forms. Preserve collection locality and do not mix uncertain wild-origin forms casually.',
      'Female brood-care behaviour is documented; a guarding female may become defensive around eggs and fry.'
    ],
    photos: [],
    sources: [
      { label: 'Seriously Fish — Apistogramma agassizii', url: 'https://www.seriouslyfish.com/species/apistogramma-agassizii/' },
      { label: 'Aquarium Adventures — verified supplier lookup Batch 06', url: 'https://github.com/spanseg-gif/AA/blob/main/research/catalogue/supplier/verified-lookup-batch-06.md' }
    ]
  },
  'apistogramma-panduro-trade-pandurini': {
    primaryImageCaption: 'Male example — source identifies the photograph as a male; the image remains a provisional exact-taxon candidate.',
    sexDifferences: 'Mature males are reported to reach about 7.5 cm standard length, while females reach about 5.5 cm. The male photograph currently assigned to this entry is a provisional candidate; it does not provide a female comparison.',
    notes: [
      'The catalogue ID retains the supplier trade label A. pandurini, but the mapped scientific identity is Apistogramma panduro. Keep the identity caveat visible and do not use the photograph to resolve the supplier naming dispute.',
      'Females guard eggs and fry. Male aggression may require separation after spawning in smaller aquariums.'
    ],
    photos: [],
    sources: [
      { label: 'Seriously Fish — Apistogramma panduro', url: 'https://www.seriouslyfish.com/species/apistogramma-panduro' },
      { label: 'Aquarium Adventures — verified lookup Batch 34', url: 'https://github.com/spanseg-gif/AA/blob/main/research/catalogue/supplier/verified-lookup-batch-34.md' }
    ]
  },
  'alestopetersius-caudalis': {
    sexDifferences: 'Mature males develop elongated median caudal rays and more extended white-tipped fins than females. The difference is a useful adult identification feature, but no separate dependable male/female maximum lengths were established in the current profile.',
    notes: [
      'This is Yellowtail Tetra, not Congo Tetra. Do not transfer the appearance or care details of Phenacogrammus interruptus to this separate species.'
    ],
    photos: [],
    sources: [
      { label: 'Seriously Fish — Alestopetersius caudalis', url: 'https://www.seriouslyfish.com/species/alestopetersius-caudalis' }
    ]
  },
  'peckoltia-compta': {
    sexDifferences: 'In mature L134, males tend to have a larger, broader head, with the body widest around the shoulders; females tend to have a smaller head and a fuller, rounder abdomen, with the widest body area farther back between the pectoral and pelvic fins. Gravid females show this more clearly. Males may develop longer odontodes along the sides of the tail, but their prominence varies between individuals and can be subtle. Gill-cover odontodes occur in both sexes, and pectoral-fin odontodes are not a dependable stand-alone sexing feature. Snout odontodes are not a reported male trait for this species. Do not rely on genital-papilla shape alone, and do not try to sex juveniles from these adult traits.',
    notes: [
      'Sources differ on how useful pectoral-fin odontodes are: some hobby references describe them as more developed in males, while the detailed Fauna Tropica comparison reports them as similar in both sexes. Prioritise the combined head/body proportions and variable tail-side odontodes rather than one spine or papilla feature.',
      'Body fullness can also reflect feeding condition or reproductive state; compare several mature fish from above and from the side.'
    ],
    photos: [],
    sources: [
      { label: 'Fauna Tropica — Peckoltia compta L134 (illustrated male/female comparison)', url: 'https://www.faunatropica.eu/animals/fish/loricariidae/peckoltia-compta-l134/' },
      { label: 'ScotCat — Peckoltia compta (L134)', url: 'https://www.scotcat.com/loricariidae/peckoltia_compta.htm' },
      { label: 'L-Welse — Peckoltia compta L134', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/146' },
      { label: 'Aquarium Glaser — L134 Peckoltia compta (sexing limitations)', url: 'https://www.aquariumglaser.de/en/10-catfishes/l134-peckoltia-compta-2/' }
    ]
  },

  'panaqolus-albivermis': {
    sexDifferences: 'In mature L204, males develop a much denser, bristly growth of odontodes along the caudal peduncle and rear body; the tail-side growth is the clearest reported feature. Males may also have a broader head and longer interopercular spines. Females are generally fuller and rounder through the abdomen, especially when in breeding condition. Juveniles are difficult to sex; specialist reports place reliable visual differentiation only after substantial growth (around 8–10 cm in some accounts), so do not apply the adult traits to small fish.',
    notes: [
      'Odontodes are not an absolute yes/no test: females may show some body odontodes when not in breeding condition, while males show a much denser and more conspicuous tail-peduncle growth. Compare mature fish of similar size and use several features.',
      'One detailed breeder account describes male pectoral fins as shorter and rounder and female fins as longer and more pointed; other specialist accounts do not establish this as a consistent diagnostic feature. Treat fin shape as supporting observation only, not a stand-alone sexing rule.',
      'Do not infer sex from colour intensity alone; pattern and contrast also change with age.'
    ],
    photos: [],
    sources: [
      { label: 'Journal of the Catfish Study Group — Panaqolus albivermis breeding and sexing account', url: 'https://www.catfishstudygroup.org/pdf/journal/2017_1.pdf#page=10' },
      { label: 'AquaInfo — Panaqolus albivermis L204', url: 'https://aquainfo.nl/en/article/panaqolus-albivermis-l204/' },
      { label: 'ScotCat — Panaqolus albivermis', url: 'https://www.scotcat.com/loricariidae/panaqolus_albivermis.htm' },
      { label: 'L-Welse — Panaqolus albivermis L204', url: 'https://www.l-welse.com/reviewpost/showproduct.php/product/219' }
    ]
  },


};
