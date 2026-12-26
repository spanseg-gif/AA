export type FishPreviewRecord = {
  id: string;
  commonName: string;
  scientificName: string;
  waterTypes?: ('Freshwater' | 'Brackish' | 'Marine')[];
  formerNames?: string[];
  imageUrl?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  imageLicense?: string;
  imageStatus?: string;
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
  profile: FishDetailedProfile;
  expandedResearch: {
    lifespan: string; feedingInNature: string; feedingInAquarium: string; behaviour: string;
    aquariumSetup: string; sexing: string; healthAndQuarantine: string; conservationAndSourcing: string;
    evidenceNotes: string; sources: { label: string; url: string }[];
  };
  evidenceUrl: string;
  evidenceLabel: string;
  evidenceLevel: 'Moderate';
  status: 'Research preview — not yet published';
};


export type FishDetailedProfile = {
  identification: string; origin: string; habitat: string; aquariumRequirements: string;
  substrate?: string; filtration?: string; lighting?: string; waterParameters?: string; temperature?: string;
  feeding?: string; suitableTankmates: string; incompatibleSpecies: string; commonProblems: string;
  communitySuitability: { verdict: 'Yes' | 'Conditional' | 'No'; reason: string };
  reproduction: { breedingConditions: string; eggsOrYoung: string; parentalCare: string };
  southAfricaStatus: string; researchStatus: string;
};

const FISH_PREVIEW_RECORDS_SOURCE: Pick<FishPreviewRecord, 'id' | 'commonName' | 'scientificName' | 'imageUrl' | 'imageSourceUrl' | 'imageCredit' | 'imageLicense' | 'imageNote' | 'imageStatus' | 'group' | 'subcategory' | 'evidenceLevel' | 'status'>[] = {
  id: 'poecilia-reticulata',
  commonName: 'Guppy',
  scientificName: 'Poecilia reticulata',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Guppy_Poecilia_reticulata.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Guppy_Poecilia_reticulata.jpg',
  imageCredit: 'Holger Krisp',
  imageLicense: 'CC BY 3.0',
  imageNote: 'Female guppy; male guppies can have very different colours and tail shapes.',
  group: 'Livebearers',
  subcategory: 'Common Guppy',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'paracheirodon-innesi',
  commonName: 'Neon tetra',
  scientificName: 'Paracheirodon innesi',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neonsalmler_Paracheirodon_innesi.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Neonsalmler_Paracheirodon_innesi.jpg',
  imageCredit: 'Holger Krisp',
  imageLicense: 'CC BY 3.0',
  group: 'Tetras',
  subcategory: 'Tetras',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'betta-splendens',
  commonName: 'Siamese fighting fish (Betta)',
  scientificName: 'Betta splendens',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bettasplendens.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Bettasplendens.jpg',
  imageCredit: 'Funfood',
  imageLicense: 'CC BY-SA 3.0',
  group: 'Bettas',
  subcategory: 'Bettas',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'xiphophorus-maculatus',
  commonName: 'Platy',
  scientificName: 'Xiphophorus maculatus',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Two_Xiphophorus_maculatus_in_aquarium.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Two_Xiphophorus_maculatus_in_aquarium.jpg',
  imageCredit: 'Carlosar',
  imageLicense: 'CC BY-SA 3.0',
  imageNote: 'Shows two aquarium platies; commercial colour varieties can look quite different.',
  group: 'Livebearers',
  subcategory: 'Livebearers',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'danio-rerio',
  commonName: 'Zebra danio',
  scientificName: 'Danio rerio',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zebrafisch.jpg?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Zebrafisch.jpg',
  imageCredit: 'Azul',
  imageLicense: 'Copyrighted free use (Commons file page)',
  imageNote: 'Long-finned/fantail breeding form, not the standard short-fin form. Use as a species reference, not a morph standard.',
  group: 'Danios',
  subcategory: 'Danios',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'osteogaster-aenea',
  commonName: 'Bronze Cory',
  scientificName: 'Osteogaster aenea',
  imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Corydoras_aeneus_2.jpg/960px-Corydoras_aeneus_2.jpg',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Corydoras_aeneus_2.jpg',
  imageCredit: 'Quatermass (Wikimedia Commons)',
  imageLicense: 'Public domain',
  imageStatus: 'cleared',
  group: 'Catfish',
  subcategory: 'Corydoras & Aspidoras',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
},
{
  id: 'puntius-titteya',
  commonName: 'Cherry barb',
  scientificName: 'Puntius titteya',
  imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Puntius_titteya.JPG?width=900',
  imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Puntius_titteya.JPG',
  imageCredit: 'Jakub Friedl',
  imageLicense: 'CC BY-SA 3.0',
  imageNote: 'Female cherry barb; males are typically more intensely red.',
  group: 'Barbs',
  subcategory: 'Barbs',
  evidenceLevel: 'Moderate',
  status: 'Research preview — not yet published'
}
];

export const FISH_PREVIEW_RECORDS: FishPreviewRecord[] = FISH_PREVIEW_RECORDS_SOURCE.map(record => ({
  ...record,
  diet: '', temperament: '', socialNeeds: '', difficulty: 'Not assessed',
  temperature: '', pH: '', hardness: '', adultSize: '',
  beginnerNote: '', feedingNote: '',
  profile: {
    identification: '', origin: '', habitat: '', aquariumRequirements: '',
    suitableTankmates: '', incompatibleSpecies: '', commonProblems: '',
    communitySuitability: { verdict: 'Conditional', reason: '' },
    reproduction: { breedingConditions: '', eggsOrYoung: '', parentalCare: '' },
    southAfricaStatus: '', researchStatus: '',
  },
  expandedResearch: {
    lifespan: '', feedingInNature: '', feedingInAquarium: '', behaviour: '',
    aquariumSetup: '', sexing: '', healthAndQuarantine: '',
    conservationAndSourcing: '', evidenceNotes: '', sources: [],
  },
  evidenceUrl: '', evidenceLabel: '',
}));
