import { FISH_CATALOGUE_RECORDS } from './aquarium-catalog';

export type FishImageReplacementOption = {
  id: string;
  commonName: string;
  scientificName?: string;
  category: string;
  subcategory: string;
  searchText: string;
  disabled?: boolean;
};

/**
 * The photo uploader uses the complete canonical GitHub fish register.
 * Do not maintain a separate hand-curated subset here: new catalogue fish
 * automatically become selectable for first-photo uploads and replacements.
 */
export const FISH_IMAGE_REPLACEMENT_OPTIONS: FishImageReplacementOption[] =
  FISH_CATALOGUE_RECORDS
    .filter(record => record.mainCategory === 'Fish' && record.id !== 'gymnothorax-polyuranodon')
    .map(record => {
      const category = record.parentSubcategory || record.subcategory;
      const subcategory = record.parentSubcategory ? record.subcategory : '';
      return {
        id: record.id,
        commonName: record.commonName,
        scientificName: record.scientificName,
        category,
        subcategory,
        searchText: [record.commonName, record.scientificName || '', record.id, ...record.aliases].join(' ').toLocaleLowerCase(),
        disabled: record.id === 'acantopsis-dialuzona-trade-choirorhynchos',
      };
    })
    .sort((left, right) => String(left.commonName ?? '').localeCompare(String(right.commonName ?? '')));
