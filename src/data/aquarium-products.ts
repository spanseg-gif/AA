export type AquariumProductPreview = {
  id: string;
  brand: string;
  name: string;
  category: 'Food' | 'Chemistry';
  purpose: string;
  suitableFor: string;
  format: string;
  imageUrl?: string;
  imageSourceUrl?: string;
  imageRights: 'Retailer/manufacturer image — permission review required before production reuse';
  retailer: string;
  retailerUrl: string;
  evidenceUrl: string;
  evidenceNote: string;
  lastChecked: string;
  stockStatus: 'Listing found; live stock must be checked at retailer';
  dosingNote?: string;
};

export const FOOD_PRODUCT_PREVIEW: AquariumProductPreview[] = [
  {
    id: 'hikari-sinking-wafers-25g', brand: 'Hikari', name: 'Tropical Sinking Wafers 25 g',
    category: 'Food', purpose: 'Sinking wafer diet for catfish, loaches and other suitable bottom feeders',
    suitableFor: 'Selected bottom-feeding fish; confirm species diet and mouth size before use',
    format: 'Soft sinking wafer',
    imageUrl: 'https://aquaatlantis.co.za/wp-content/uploads/2025/10/Hikari-Tropical-Sinking-Wafers-25g.webp',
    imageSourceUrl: 'https://aquaatlantis.co.za/hikari-tropical-sinking-wafers-25g/',
    imageRights: 'Retailer/manufacturer image — permission review required before production reuse',
    retailer: 'Aqua Atlantis',
    retailerUrl: 'https://aquaatlantis.co.za/hikari-tropical-sinking-wafers-25g/',
    evidenceUrl: 'https://aquaatlantis.co.za/hikari-tropical-sinking-wafers-25g/',
    evidenceNote: 'Retailer describes it for catfish, loaches and other bottom feeders; the page lists an ingredient/nutrient description and feeding caution.',
    lastChecked: '2026-12-18',
    stockStatus: 'Listing found; live stock must be checked at retailer'
  }
];

export const CHEMISTRY_PRODUCT_PREVIEW: AquariumProductPreview[] = [
  {
    id: 'api-stress-coat', brand: 'API', name: 'Stress Coat',
    category: 'Chemistry', purpose: 'Water conditioner labelled to neutralise chlorine/chloramine and detoxify heavy metals',
    suitableFor: 'Freshwater and marine aquariums, as stated by the product source',
    format: 'Liquid conditioner; several bottle sizes',
    imageUrl: 'https://apifishcare.co.za/_astro/01.Dobq7_G4_1BzN2m.jpg',
    imageSourceUrl: 'https://apifishcare.co.za/water-conditioners/stress-coat/',
    imageRights: 'Retailer/manufacturer image — permission review required before production reuse',
    retailer: 'Jungle Aquatics (South African reseller)',
    retailerUrl: 'https://jungleaquatics.com/collections/api',
    evidenceUrl: 'https://apifishcare.co.za/water-conditioners/stress-coat/',
    evidenceNote: 'South African API product page identifies the product, use, water types and pack directions. Do not treat it as a general cure or routine additive.',
    lastChecked: '2026-12-18',
    stockStatus: 'Listing found; live stock must be checked at retailer',
    dosingNote: 'Source states 5 ml per 38 litres for routine water conditioning. Follow the directions on the exact bottle purchased; dose only the water volume specified for the task.'
  },
  {
    id: 'tetra-aquasafe', brand: 'Tetra', name: 'AquaSafe',
    category: 'Chemistry', purpose: 'Tap-water conditioner for new aquariums and water changes',
    suitableFor: 'Freshwater and marine aquariums according to retailer product information',
    format: 'Liquid conditioner; multiple bottle sizes',
    imageUrl: 'https://jungleaquatics.com/cdn/shop/products/tetra-aquasafe-water-conditioner-anti-stress-makes-tap-water-safe-for-fish-neutralizes-harmful-substances.jpg?v=1743718174&width=160',
    imageSourceUrl: 'https://jungleaquatics.com/products/tetraaquasafe',
    imageRights: 'Retailer/manufacturer image — permission review required before production reuse',
    retailer: 'Jungle Aquatics',
    retailerUrl: 'https://jungleaquatics.com/products/tetraaquasafe',
    evidenceUrl: 'https://jungleaquatics.com/products/tetraaquasafe',
    evidenceNote: 'Retailer page shows bottle sizes and product directions; its live product page may show unavailable variants, so stock is not guaranteed.',
    lastChecked: '2026-12-18',
    stockStatus: 'Listing found; live stock must be checked at retailer',
    dosingNote: 'Retailer page states 5 ml per 10 litres of newly added tap water. Always verify the current pack label and exact variant.'
  }
];
