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
    imageCredit: 'Aquarium Adventures (AA) — AI-generated artwork (generated with Meta AI)',
    imageLicense: 'AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures. This is not a Creative Commons licence; any applicable AI-provider terms still apply.',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User-confirmed artwork for Rineloricaria fallax. Creator/attribution recorded as Aquarium Adventures (AA) at the project owner’s direction. AI illustration created with Meta AI, not a documentary photograph. Reuse is authorised within the AA project; provider terms remain applicable. Exact morphology has not been independently validated. Replaceable.',
  },
  'rineloricaria-eigenmanni': {
    imageUrl: '/AA/images/catalogue/common-whiptail-catfish-meta-ai.webp',
    imageSourceUrl: 'User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)',
    imageCredit: 'Aquarium Adventures (AA) — AI-generated artwork (generated with Meta AI)',
    imageLicense: 'AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures. This is not a Creative Commons licence; any applicable AI-provider terms still apply.',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User-confirmed artwork for Common Whiptail Catfish (Rineloricaria eigenmanni). Creator/attribution recorded as Aquarium Adventures (AA) at the project owner’s direction. AI illustration created with Meta AI, not a documentary photograph. Reuse is authorised within the AA project; provider terms remain applicable. Exact morphology has not been independently validated. Replaceable.',
  },
  'farlowella-genus': {
    imageUrl: '/AA/images/catalogue/farlowella-twig-catfish-meta-ai.webp',
    imageSourceUrl: 'User-provided Meta AI artwork (uploaded to Aquarium Adventures Library)',
    imageCredit: 'Aquarium Adventures (AA) — AI-generated artwork (generated with Meta AI)',
    imageLicense: 'AI-generated artwork; reuse authorised by the Aquarium Adventures project owner for use within Aquarium Adventures. This is not a Creative Commons licence; any applicable AI-provider terms still apply.',
    imageStatus: 'generated_ai_pending_visual_review',
    imageNotes: 'User-confirmed artwork for the Twig Catfish/Farlowella group. Creator/attribution recorded as Aquarium Adventures (AA) at the project owner’s direction. AI illustration created with Meta AI, not a documentary photograph. Reuse is authorised within the AA project; provider terms remain applicable. Matched at genus level only; exact species morphology has not been independently validated. Replaceable.',
  },
};
