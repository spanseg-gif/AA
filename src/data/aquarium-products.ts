export type AquariumProductPreview = {
  id: string;
  brand: string;
  name: string;
  category: 'Food' | 'Chemistry' | 'Medical Care';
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
    id:'hikari-algae-wafers',brand:'Hikari',name:'Tropical Algae Wafers',
    category:'Food',purpose:'Sinking algae/vegetable-based wafer with spirulina and chlorella ingredients.',
    suitableFor:'Species-specific herbivorous grazers and suitable omnivores; not a universal bottom-feeder diet.',
    format:'Sinking wafer',
    imageUrl:'https://www.glassandgill.co.za/cdn/shop/files/glass-gill-hikari-mini-algae-wafers-22g.png?v=1793167311&width=370',
    imageSourceUrl:'https://www.glassandgill.co.za/products/hikari-tropical-mini-algae-wafers-22g',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Glass & Gill',retailerUrl:'https://www.glassandgill.co.za/products/hikari-tropical-mini-algae-wafers-22g',
    evidenceUrl:'https://www.glassandgill.co.za/products/hikari-tropical-mini-algae-wafers-22g',
    evidenceNote:'Product image and listing sourced directly from the South African retailer product page; pack size and Hikari item code are shown there.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'tetra-pleco-spirulina',brand:'Tetra',name:'Pleco Spirulina Wafers',
    category:'Food',purpose:'Vegetable-focused sinking wafer with a concentrated algae centre and spirulina.',
    suitableFor:'Herbivorous algae-grazing bottom fish where the exact species diet fits; not every pleco or catfish.',
    format:'Sinking wafer',
    imageUrl:'https://www.aquasabi.de/media/image/product/31750/lg/tetra-pleco-spirulina-wafers-250-ml.jpg',
    imageSourceUrl:'https://www.aquasabi.de/Tetra-Pleco-Spirulina-Wafers-250-ml',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Animal Kingdom (South Africa)',retailerUrl:'https://animalkingdom.co.za/product/tetra-pleco-wafers-85g/',
    evidenceUrl:'https://animalkingdom.co.za/product/tetra-pleco-wafers-85g/',
    evidenceNote:'South African retailer identifies the product as an all-vegetable diet for plecostomus; stock may vary and the listing has shown out of stock.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'tetramin-flakes',brand:'Tetra',name:'TetraMin Tropical Flakes',
    category:'Food',purpose:'Complete staple flake mix for freshwater ornamental fish feeding near the surface and mid-water.',
    suitableFor:'Many freshwater community omnivores, provided the species diet and flake size fit.',
    format:'Floating / slowly sinking flakes',
    imageUrl:'https://www.petcircle.com.au/petcircle-assets/images/products/p/tetramin-tropical-flakes-fish-food.png',
    imageSourceUrl:'https://www.tetra-fish.com/products/nutrition/tetramin-tropical-flakes.aspx',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Jungle Aquatics (South Africa)',retailerUrl:'https://jungleaquatics.com/products/tetramintropicalflakes',
    evidenceUrl:'https://jungleaquatics.com/products/tetramintropicalflakes',
    evidenceNote:'South African retailer lists the product. Manufacturer describes it as a complete flake food for top- and mid-feeding tropical fish.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'hikari-micro-pellets',brand:'Hikari',name:'Tropical Micro Pellets',
    category:'Food',purpose:'Small semi-floating granules for smaller tropical fish.',
    suitableFor:'Small-mouthed tropical fish when the species diet and particle size are appropriate.',
    format:'Semi-floating micro pellets',
    imageUrl:'https://cdn11.bigcommerce.com/s-xfu1s3ki5p/images/stencil/1280x1280/products/19682/13924/61950__15955.1662644971.png?c=1',
    imageSourceUrl:'https://feederspetsupply.com/hikari-micro-pellets-tropical-fish-food-1-58-oz/',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Brackenfell Pets (South African retailer range)',retailerUrl:'https://brackenfellpets.co.za/fish/fish-food/',
    evidenceUrl:'https://brackenfellpets.co.za/fish/fish-food/',
    evidenceNote:'Brackenfell Pets lists Hikari Micro Pellet in its South African food range; confirm current stock and exact pack.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  }
];

export const AQUARIUM_PRODUCT_PREVIEW: AquariumProductPreview[] = [
  {
    id:'daro-aqua-chlor',brand:'Daro',name:'Aqua Chlor',
    category:'Chemistry',
    purpose:'Budget-friendly South African tap-water conditioner. Retailer listings describe it as a dechlorinator for chlorine; some listings also explicitly claim chloramine treatment.',
    suitableFor:'Freshwater aquarium tap-water preparation as described by South African retailer listings. Do not assume it is a complete marine conditioner or that it removes ammonia released when chloramine is treated.',
    format:'Liquid conditioner; 30ml and 100ml sizes listed',
    imageSourceUrl:'https://www.heldereef.co.za/treatment-products/freshwater-treatment/water-conditioners/daro-aqua-chlor/',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'HeldeReef Aquatics',retailerUrl:'https://www.heldereef.co.za/treatment-products/freshwater-treatment/water-conditioners/daro-aqua-chlor/',
    evidenceUrl:'https://www.heldereef.co.za/treatment-products/freshwater-treatment/water-conditioners/daro-aqua-chlor/',
    evidenceNote:'South African retailer listings from HeldeReef, The Fish Guy and Agrimark describe Daro Aqua Chlor as a fast-acting tap-water dechlorinator; all three describe chlorine/chloramine treatment. The Fish Guy and HeldeReef list 3 drops per 4 litres. HeldeReef notes that it may not neutralise ammonia associated with chloramine-treated tap water. These are retailer claims, not a verified manufacturer label or independent efficacy test. Confirm the exact bottle directions and formulation before use.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer',
    dosingNote:'Retailer-listed guidance: 3 drops per 4 litres of tap water. Confirm dosage on the exact bottle before dosing; do not treat this retailer transcription as a substitute for the label.'
  },
  {
    id:'api-stress-coat',brand:'API',name:'Stress Coat',
    category:'Chemistry',purpose:'Tap-water conditioner labelled to neutralise chlorine/chloramine and detoxify heavy metals.',
    suitableFor:'Freshwater and marine aquariums, as stated by the product source.',
    format:'Liquid conditioner; several bottle sizes',
    imageUrl:'https://apifishcare.co.za/_astro/01.Dobq7_G4_1BzN2m.jpg',
    imageSourceUrl:'https://apifishcare.co.za/water-conditioners/stress-coat/',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Jungle Aquatics (South African reseller)',retailerUrl:'https://jungleaquatics.com/collections/api',
    evidenceUrl:'https://apifishcare.co.za/water-conditioners/stress-coat/',
    evidenceNote:'South African API product page identifies product use, water types and pack directions.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer',
    dosingNote:'Follow the directions on the exact bottle purchased; dose only the water volume specified for the task.'
  },
  {
    id:'tetra-aquasafe',brand:'Tetra',name:'AquaSafe',
    category:'Chemistry',purpose:'Tap-water conditioner for new aquariums and water changes.',
    suitableFor:'Freshwater and marine aquariums according to retailer product information.',
    format:'Liquid conditioner; multiple bottle sizes',
    imageUrl:'https://jungleaquatics.com/cdn/shop/products/tetra-aquasafe-water-conditioner-anti-stress-makes-tap-water-safe-for-fish-neutralizes-harmful-substances.jpg?v=1743718174&width=160',
    imageSourceUrl:'https://jungleaquatics.com/products/tetraaquasafe',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Jungle Aquatics',retailerUrl:'https://jungleaquatics.com/products/tetraaquasafe',
    evidenceUrl:'https://jungleaquatics.com/products/tetraaquasafe',
    evidenceNote:'Retailer page shows product directions; verify the current pack label and exact variant.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'seachem-acid-buffer',brand:'Seachem',name:'Acid Buffer',
    category:'Chemistry',purpose:'Acid buffer that lowers pH by converting carbonate alkalinity; not a medicine.',
    suitableFor:'Freshwater use only where pH and KH testing and species needs justify controlled adjustment.',
    format:'Powder buffer',
    imageUrl:'https://jungleaquatics.com/cdn/shop/products/seachem-acid-buffer-adjust-pH-5-0-8-0-planted-aquarium-non-phosphate-70g.jpg?v=1743698229',
    imageSourceUrl:'https://www.seachem.com/acid-buffer.php',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Jungle Aquatics',retailerUrl:'https://jungleaquatics.com/products/seachem-acid-buffer',
    evidenceUrl:'https://www.seachem.com/acid-buffer.php',
    evidenceNote:'Manufacturer describes its effect on pH and alkalinity. Do not dose based on pH alone; test KH and prepare water carefully.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'seachem-clarity',brand:'Seachem',name:'Clarity',
    category:'Chemistry',purpose:'Water clarifier/flocculant that clumps suspended particles so mechanical filtration can remove them.',
    suitableFor:'Freshwater and marine systems when the cause is suitable suspended cloudiness and the filter has mechanical media.',
    format:'Liquid clarifier',
    imageUrl:'https://www.vidaacuatica.com.co/wp-content/uploads/2018/02/Clarity-100-ML.png',
    imageSourceUrl:'https://www.seachem.com/clarity.php',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Aquatic Pets SA',retailerUrl:'https://aquaticpetssa.com/products/seachem-clarity-advanced-water-clarifier',
    evidenceUrl:'https://www.seachem.com/clarity.php',
    evidenceNote:'Manufacturer explains flocculation and the need for mechanical filtration; South African retailer listing found.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'sera-costapur',brand:'sera',name:'Costapur F',
    category:'Medical Care',purpose:'Fish medicine labelled for freshwater Ich / white spot and other external protozoan parasites.',
    suitableFor:'Only fish and water types covered by the current exact pack label; not for invertebrates or cartilaginous fish.',
    format:'Liquid fish medication',
    imageUrl:'https://bilder.obi.de/0cdfcaf5-8ac9-438b-9f25-8ed5c57a5fed/prZZK/image.jpeg',
    imageSourceUrl:'https://www.sera.de/en/product/freshwater-aquarium/sera-costapur-f/',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'Aquatic Pets SA seller listing',retailerUrl:'https://www.bobshop.co.za/sera-costapur-50ml-white-spot-treat-800l/p/684191675',
    evidenceUrl:'https://www.sera.de/en/product/freshwater-aquarium/sera-costapur-f/',
    evidenceNote:'Manufacturer label lists malachite green oxalate and formaldehyde and warns that invertebrates and cartilaginous fish do not tolerate it. Verify current formulation and local label.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  },
  {
    id:'tetra-contraick',brand:'Tetra Medica',name:'ContraIck Plus',
    category:'Medical Care',purpose:'Medication marketed for freshwater white spot / Ich and selected external skin and gill parasites.',
    suitableFor:'Freshwater ornamental fish as described by South African product listing; not suitable for invertebrates.',
    format:'Liquid fish medication',
    imageUrl:'',
    imageSourceUrl:'https://petzoo.co.za/tetra-medica-contraick-plus-20ml',
    imageRights:'Retailer/manufacturer image — permission review required before production reuse',
    retailer:'PetZoo South Africa',retailerUrl:'https://petzoo.co.za/tetra-medica-contraick-plus-20ml',
    evidenceUrl:'https://petzoo.co.za/tetra-medica-contraick-plus-20ml',
    evidenceNote:'South African retailer listing describes an eight-day course and says it is not suitable for invertebrates. Verify current bottle label; active ingredient details were not confirmed in this review.',
    lastChecked:'2026-12-18',stockStatus:'Listing found; live stock must be checked at retailer'
  }
];
