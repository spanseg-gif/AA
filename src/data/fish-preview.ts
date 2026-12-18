export type FishPreviewRecord = {
  id: string;
  commonName: string;
  scientificName: string;
  formerNames?: string[];
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  imageNote?: string;
  group: string;
  subcategory: string;
  diet: string;
  temperament: string;
  socialNeeds: string;
  difficulty: 'Beginner' | 'Moderate' | 'Advanced' | 'Not assessed';
  temperature: string;
  pH: string;
  hardness: string;
  adultSize: string;
  beginnerNote: string;
  feedingNote: string;
  evidenceUrl: string;
  evidenceLabel: string;
  evidenceLevel: 'Moderate';
  status: 'Research preview — not yet published';
};

export const FISH_PREVIEW_RECORDS: FishPreviewRecord[] = [
  {
    id: 'poecilia-reticulata',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Guppy_Poecilia_reticulata.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Guppy_Poecilia_reticulata.jpg', imageCredit: 'Holger Krisp', imageLicense: 'CC BY 3.0',
    imageNote: 'Female guppy; male guppies can have very different colours and tail shapes.', commonName: 'Guppy', scientificName: 'Poecilia reticulata',
    group: 'Livebearers', subcategory: 'Livebearers', diet: 'Omnivore; accepts quality small prepared foods with suitable frozen/live variety',
    temperament: 'Generally peaceful; flowing fins can be targeted by fin-nippers',
    socialNeeds: 'Keep a social group; manage sex ratio and rapid breeding',
    difficulty: 'Beginner', temperature: '17–28 °C', pH: '7.0–8.5', hardness: '8–30 dGH',
    adultSize: 'Up to about 6 cm standard length',
    beginnerNote: 'Prefers moderately hard or harder water long term. Commercial strains vary in health; choose active, well-conditioned stock.',
    feedingNote: 'Small omnivorous foods; offer a varied diet and ensure food is small enough to eat.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/poecilia-reticulata',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'paracheirodon-innesi',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neonsalmler_Paracheirodon_innesi.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg', imageCredit: 'Holger Krisp', imageLicense: 'CC BY 3.0', commonName: 'Neon tetra', scientificName: 'Paracheirodon innesi',
    formerNames: ['Hyphessobrycon innesi', 'Cheirodon innesi'],
    group: 'Tetras', subcategory: 'Tetras', diet: 'Omnivore; small invertebrates and varied small prepared, frozen or live foods',
    temperament: 'Generally peaceful; very small and can be preyed upon by larger fish',
    socialNeeds: 'Shoaling fish; keep a proper group, with 8–10 or more suggested by the cited profile',
    difficulty: 'Beginner', temperature: '21–25 °C', pH: '4.0–7.5', hardness: '1–12 dGH',
    adultSize: 'Up to about 3 cm standard length',
    beginnerNote: 'Needs stable, clean water and a group. Commercially bred stock quality can vary; observe fish carefully before purchase.',
    feedingNote: 'Use small foods; a varied menu can include quality dried food and suitable frozen/live foods.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/paracheirodon-innesi',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'betta-splendens',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bettasplendens.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Bettasplendens.jpg', imageCredit: 'Funfood', imageLicense: 'CC BY-SA 3.0', commonName: 'Siamese fighting fish (Betta)', scientificName: 'Betta splendens',
    formerNames: ['Siamese fighting fish'],
    group: 'Bettas', subcategory: 'Bettas', diet: 'Primarily animal-based; specialist betta pellets plus appropriate frozen/live foods',
    temperament: 'Territorial; individual housing is the safer beginner default, especially for males',
    socialNeeds: 'Do not house males together; community tankmates require careful individual assessment',
    difficulty: 'Moderate', temperature: '22–30 °C', pH: '6.0–8.0', hardness: '1–15 dGH',
    adultSize: 'Up to about 7 cm standard length',
    beginnerNote: 'Needs a heated, filtered, appropriately sized and covered aquarium with gentle flow; tiny bowls are not suitable.',
    feedingNote: 'Choose small, protein-rich foods formulated for bettas; avoid relying on generic flakes alone.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/betta-splendens',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'xiphophorus-maculatus',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Two_Xiphophorus_maculatus_in_aquarium.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Two_Xiphophorus_maculatus_in_aquarium.jpg', imageCredit: 'Carlosar', imageLicense: 'CC BY-SA 3.0',
    imageNote: 'Shows two aquarium platies; commercial colour varieties can look quite different.', commonName: 'Platy', scientificName: 'Xiphophorus maculatus',
    formerNames: ['Southern platyfish'],
    group: 'Livebearers', subcategory: 'Livebearers', diet: 'Omnivore; include plant matter alongside suitable prepared and small animal foods',
    temperament: 'Generally peaceful; males may persistently pursue females',
    socialNeeds: 'Plan sex ratio and breeding; provide planted cover',
    difficulty: 'Beginner', temperature: '20–26 °C', pH: '7.0–8.2', hardness: '10–30 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'Needs moderately hard or harder water; not a good choice for persistently soft, acidic conditions.',
    feedingNote: 'A varied omnivorous diet; do not assume a single algae food is nutritionally complete.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'danio-rerio',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zebrafisch.jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Zebrafisch.jpg', imageCredit: 'Azul', imageLicense: 'Copyrighted free use (Commons file page)',
    imageNote: 'Long-finned/fantail breeding form, not the standard short-fin form. Use as a species reference, not a morph standard.', commonName: 'Zebra danio', scientificName: 'Danio rerio',
    formerNames: ['Brachydanio rerio'],
    group: 'Danios', subcategory: 'Danios', diet: 'Omnivore; small prepared foods and appropriately sized frozen/live foods',
    temperament: 'Active and generally peaceful; its speed and activity can stress slower fish',
    socialNeeds: 'Shoaling fish; provide a group and ample horizontal swimming space',
    difficulty: 'Beginner', temperature: '18–25 °C', pH: '6.0–8.0', hardness: '5–20 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'Very active swimmer. The cited profile recommends a long footprint; do not select a tank by litres alone.',
    feedingNote: 'Small floating or slowly sinking foods that all fish can reach; avoid overfeeding.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/danio-rerio',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'osteogaster-aenea',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Female_Bronze_Corydoras_(Corydoras_aeneus).jpg?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Female_Bronze_Corydoras_(Corydoras_aeneus).jpg', imageCredit: 'Andrew Keller', imageLicense: 'CC0 1.0', commonName: 'Bronze cory', scientificName: 'Osteogaster aenea',
    formerNames: ['Corydoras aeneus'],
    group: 'Catfish', subcategory: 'Corydoras and cory catfish', diet: 'Omnivore; sinking foods formulated for bottom-feeding catfish plus suitable frozen/live foods',
    temperament: 'Peaceful bottom-dweller',
    socialNeeds: 'Social species; keep a group. Provide suitable substrate and access to food at the bottom.',
    difficulty: 'Beginner', temperature: '21–27 °C', pH: '6.0–8.0', hardness: '2–15 dGH',
    adultSize: 'Up to about 7.5 cm standard length',
    beginnerNote: 'Taxonomic name has changed from the familiar Corydoras aeneus. Commercial fish sold under this name may have uncertain origins/identity.',
    feedingNote: 'Use sinking foods sized for the fish; ensure it receives food rather than assuming leftovers are enough.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/osteogaster-aenea/',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  },
  {
    id: 'puntius-titteya',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puntius_titteya.JPG?width=900',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Puntius_titteya.JPG', imageCredit: 'Jakub Friedl', imageLicense: 'CC BY-SA 3.0',
    imageNote: 'Female cherry barb; males are typically more intensely red.', commonName: 'Cherry barb', scientificName: 'Puntius titteya',
    group: 'Barbs', subcategory: 'Barbs', diet: 'Omnivore; small prepared foods with suitable frozen/live variety',
    temperament: 'Generally peaceful schooling barb',
    socialNeeds: 'Keep a group; the cited profile suggests at least 6–10',
    difficulty: 'Beginner', temperature: '20–27 °C', pH: '6.0–8.0', hardness: '2–20 dGH',
    adultSize: 'Up to about 5 cm standard length',
    beginnerNote: 'A planted aquarium with cover is useful. Wild populations are native to Sri Lanka; check conservation and sourcing information before purchase.',
    feedingNote: 'Small varied foods appropriate to its omnivorous diet.',
    evidenceUrl: 'https://www.seriouslyfish.com/species/puntius-titteya',
    evidenceLabel: 'Seriously Fish — species profile', evidenceLevel: 'Moderate',
    status: 'Research preview — not yet published'
  }
];
