import type { CatalogueResearchCandidate } from './catalogue-research';

const legal = "SOUTH AFRICAN LEGAL STATUS NOT CHECKED. These are non-domestic alien freshwater crustaceans. NEMBA section 65 controls restricted activities involving alien species unless a valid section 66 exemption applies. The 2020 Notice 2 exemption is conditional; absence from List 9 is not legal clearance. Lawful specimen provenance, import history and province-specific permissions remain unverified. Never release shrimp, offspring or aquarium water into natural waters.";

export const FRESHWATER_SHRIMP_RESEARCH_CANDIDATES_103: CatalogueResearchCandidate[] = [
  {
    id: 'paratya-australiensis',
    commonName: 'Australian Glass Shrimp',
    scientificName: 'Paratya australiensis Kemp, 1917',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Australian Freshwater Shrimp', 'Glass Shrimp'],
    summary: 'A small, translucent eastern Australian freshwater shrimp that grazes algae, biofilm and fine organic particles among aquatic plants.',
    caution: 'A peaceful prey species that needs a mature, clean, well-oxygenated aquarium with plant cover. Do not confuse it with trade-labelled “ghost shrimp” from other genera. Some populations occur near estuaries, but its usual habitat and aquarium water type are Freshwater. ' + legal,
    sourceUrl: 'https://www.aquariumindustries.com.au/product/shrimp-freshwater-glass/',
    batch: 103, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://australian.museum/learn/animals/crustaceans/freshwater-shrimp/','https://collections.museumsvictoria.com.au/species/8469','https://www.aquariumindustries.com.au/wp-content/uploads/2015/03/Shrimp-Freshwater-Glass.pdf'],
    researchNotes: [
      'Australian Museum and Museums Victoria recognise Paratya australiensis as an eastern Australian freshwater shrimp. Aquarium Industries markets the species as Australian Glass Shrimp.',
      'Museums Victoria reports average mature size around 3 cm and a maximum near 4 cm; Australian Museum gives a broader size range up to 7 cm. Use 3–4 cm as the better-supported typical adult range and retain the larger figure only as an upper outlier.',
      'Habitat includes freshwater creeks, streams, lakes and ponds, often among marginal aquatic vegetation; it can also occur in the upper, least-saline parts of estuaries. Keep its catalogue water type as Freshwater.',
      'It scrapes algae and organic particles with setose fingers and accepts sinking foods in aquaria. Aquarium Industries gives 12–25°C, pH 6.5–7.5 and GH 50–300 ppm; treat these as one supplier care-sheet range pending independent parameter consensus.',
      'Museums Victoria describes planktonic young in the genus Paratya; specialist aquarium-trade sources report captive breeding of P. australiensis in freshwater. Breeding claims should be confirmed for the particular stock/population.',
      'Avoid fish large enough to swallow the shrimp. It is vulnerable after moulting and needs dense plants or other cover. Copper-based medications are unsafe for shrimp.',
    ]
  },
  {
    id: 'palaemon-kadiakensis',
    commonName: 'Mississippi Grass Shrimp',
    scientificName: 'Palaemon kadiakensis (Rathbun, 1902)',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Palaemonetes kadiakensis', 'Ghost Shrimp', 'Glass Shrimp', 'Glass Prawn', 'Popcorn Shrimp'],
    summary: 'A small translucent North American freshwater shrimp. Its older name Palaemonetes kadiakensis remains common in older aquarium and field references.',
    caution: '“Ghost shrimp” and “glass shrimp” are ambiguous trade names used for several species; do not apply this profile to unidentified stock. The accepted combination is Palaemon kadiakensis, not a separate Palaemonetes species. It is an omnivorous prey animal and should not be assumed safe with fish that can eat small shrimp. ' + legal,
    sourceUrl: 'https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=2620',
    batch: 103, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.marinespecies.org/aphia.php?id=587730&p=taxdetails','https://nas.er.usgs.gov/queries/FactSheet.aspx?SpeciesID=2620','https://mdc.mo.gov/discover-nature/field-guide/mississippi-grass-shrimp','https://explorer.natureserve.org/Search?sn=Palaemonetes+kadiakensis'],
    researchNotes: [
      'WoRMS lists Palaemonetes kadiakensis as an unaccepted superseded combination and Palaemon kadiakensis (Rathbun, 1902) as the accepted name. Retain the former name only as a searchable alias.',
      'Native to the interior basin of North America, from the southern Great Lakes region to the Gulf of Mexico. It is a freshwater species.',
      'USGS identifies Mississippi Grass Shrimp as the principal common name; “ghost shrimp”, “glass shrimp”, “glass prawn” and “popcorn shrimp” are also recorded, but these names are not species-specific in aquarium trade.',
      'USGS describes a small translucent shrimp with occasional red body specks and palaemonid claw morphology. Identification should not rely on transparency alone.',
      'Females carry eggs beneath the abdomen; verify the detailed larval and captive-breeding requirements before publishing a breeding profile.',
      'USGS documents aquarium trade as a likely introduction pathway outside its native range. This is a reason for strict containment and no-release advice, not a claim that the species is established in South Africa.',
    ]
  },
  {
    id: 'caridina-serratirostris',
    commonName: 'Ninja Shrimp',
    scientificName: 'Marosina serratirostris (De Man, 1892)',
    category: 'Crustaceans', subcategory: 'Other freshwater shrimp', waterTypes: ['Freshwater'],
    aliases: ['Spiny-beaked Shrimp', 'Chevaquine', 'Caridina serratirostris'],
    summary: 'A small Indo-Pacific atyid shrimp found in freshwater reaches of coastal rivers. Its amphidromous life cycle makes routine captive breeding difficult.',
    caution: 'Although adults inhabit freshwater river reaches, larvae develop in downstream saline conditions. Keep this species under Freshwater for adult aquarium habitat; do not promise a self-sustaining freshwater-only breeding colony. Very small shrimp are vulnerable to predation and require fine cover. ' + legal,
    sourceUrl: 'https://www.fws.gov/media/ecological-risk-screening-summary-ninja-shrimp-caridina-serratirostris-uncertain-risk',
    batch: 103, reviewedOn: '2026-12-31', status: 'Research candidate — not verified for stocking advice',
    references: ['https://www.gbif.org/taxon/8VKDZ','https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=28736012','https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Ninja-Shrimp.pdf','https://www.aquagreen.com.au/plant_data/Caridina_serratirostris.html'],
    researchNotes: [
      'WoRMS accepts Marosina serratirostris (De Man, 1892), following the 2026 revision of the Caridina serratirostris species group. Caridina serratirostris is retained as the former combination/search alias. Caridina celebensis is now placed as the distinct Marosina celebensis and must not be treated as a synonym of M. serratirostris. GBIF’s accessible Catalogue of Life record still displays the older Caridina combination, so the source disagreement is recorded rather than silently ignored.',
      'The species occurs across the Indo-West Pacific, including coastal rivers and lower reaches of streams in Asia and Oceania. CSIRO records it as freshwater habitat.',
      'The US Fish and Wildlife Service describes an amphidromous life cycle: adults occupy freshwater river systems, while larvae move downstream and develop in saline water. This makes captive breeding difficult and means a freshwater-only breeding claim is not supported.',
      'Aquagreen reports it as a very small scavenging omnivore that grazes periphyton and leaf litter and accepts flake foods. Keep with small or no fish because it is vulnerable to predation.',
      'GBIF’s accessible record reports Least Concern under the older combination; this global assessment is not a South African legal status or import clearance.',
      'Some older sources use broad “freshwater shrimp” labels without explaining the larval stage. Use the explicit amphidromous warning in any future care profile.',
    ]
  }
];
