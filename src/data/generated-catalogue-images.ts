export type GeneratedCatalogueImage = {
  imageUrl: string;
  imageSourceUrl: string;
  imageCredit: string;
  imageLicense: string;
  imageStatus: 'generated_ai_pending_visual_review';
  imageNotes: string;
};

/** User-approved generated artwork. Kept replaceable and visibly labelled as AI art. */
export const GENERATED_CATALOGUE_IMAGES: Record<string, GeneratedCatalogueImage> = {
  'rineloricaria-fallax': {
    imageUrl: '/AA/images/catalogue/rineloricaria-fallax-meta-ai.webp',
    imageSourceUrl: 'User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)',
    imageCredit: 'AI-generated with Meta AI (user-provided)',
    imageLicense: 'AI-generated artwork — Meta AI terms apply; not a documentary photograph',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User confirmed this artwork for Rineloricaria fallax. AI illustration, not a documentary photograph; exact morphology has not been independently validated. Replaceable.',
  },
  'rineloricaria-eigenmanni': {
    imageUrl: '/AA/images/catalogue/common-whiptail-catfish-meta-ai.webp',
    imageSourceUrl: 'User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)',
    imageCredit: 'AI-generated with Meta AI (user-provided)',
    imageLicense: 'AI-generated artwork — Meta AI terms apply; not a documentary photograph',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User confirmed this artwork for Common Whiptail Catfish (Rineloricaria eigenmanni). AI illustration, not a documentary photograph; exact morphology has not been independently validated. Replaceable.',
  },
  'farlowella-genus': {
    imageUrl: '/AA/images/catalogue/farlowella-twig-catfish-meta-ai.webp',
    imageSourceUrl: 'User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)',
    imageCredit: 'AI-generated with Meta AI (user-provided)',
    imageLicense: 'AI-generated artwork — Meta AI terms apply; not a documentary photograph',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User confirmed this artwork for the Twig Catfish/Farlowella group. Matched at genus level only; exact species morphology has not been independently validated. AI illustration, not a documentary photograph. Replaceable.',
  },
};
