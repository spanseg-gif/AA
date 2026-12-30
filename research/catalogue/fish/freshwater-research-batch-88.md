# Freshwater fish research batch 88 — 31 December 2026

**Status:** Four additional freshwater fish research candidates added to the canonical GitHub catalogue research read model. They are not completed care profiles, legal approvals or stocking recommendations.

## Added records

| Common name | Accepted scientific name | Canonical ID |
|---|---|---|
| Celestial pearl danio | *Danio margaritatus* | `danio-margaritatus` |
| White cloud mountain minnow | *Tanichthys albonubes* | `tanichthys-albonubes` |
| Sparkling gourami | *Trichopsis pumila* | `trichopsis-pumila` |
| Keyhole cichlid | *Cleithracara maronii* | `cleithracara-maronii` |

## Identity and duplication checks

- All four IDs were checked against the current fish preview, canonical catalogue and research-candidate map before insertion; no duplicate canonical IDs were found.
- Accepted names and historical combinations were retained as searchable aliases where supported.
- No colour morph, fin form or trade variant was created as a separate species.
- All four are assigned to Fresh Water only.

## Research findings

- **Celestial pearl danio:** *Danio margaritatus* (Roberts, 2007), formerly *Celestichthys margaritatus*. Seriously Fish reports about 21 mm standard length, 20–26°C, pH 6.5–7.5 and 5–15 dGH; a 45 × 30 cm base is recommended. Dominant males may spar. It inhabits shallow, plant-rich wetland pools; excessive tannins are not characteristic of the type locality. Commercial breeding is widespread, but deformities and poor condition are reported in some trade stock.
- **White cloud mountain minnow:** *Tanichthys albonubes* Lin, 1932; former combination *Aphyocypris pooni*. Seriously Fish reports up to 40 mm standard length, 14–22°C, pH 6.0–8.5 and 5–20 dGH; a 60 × 30 cm base and group of 10 or more are recommended. It is a cool-water fish; prolonged warmth may shorten lifespan. The wild species is endangered in China, while aquarium stock is commercially bred and can show inbreeding-related health problems.
- **Sparkling gourami:** *Trichopsis pumila* (Arnold, 1936); former combinations include *Ctenops pumilus* and *Trichopsis pumilus var. siamensis*. Seriously Fish reports up to 40 mm standard length, 22–28°C, pH 5.0–7.5 and 1–12 dGH; a 45 × 30 cm base suits a pair or small group. It prefers still or sluggish, densely vegetated water and gentle filtration. Both sexes produce croaking sounds. Small Caridina and Neocaridina shrimp may be prey.
- **Keyhole cichlid:** *Cleithracara maronii* (Steindachner, 1881); former combinations include *Acara maronii* and *Aequidens maronii*. Seriously Fish reports up to 110 mm standard length, 21–28°C, pH 4.0–7.5 and 2–15 dGH; a 90 × 30 cm base is the smallest considered. It is shy and sensitive to deteriorating water quality; breeding pairs become territorial.

## Pre-add South African legal screening

**NEMBA 2020 List 7:** checked accepted names, recorded combinations, common names and relevant genera. No exact or higher-taxon listing was found for these four fish.

**Freshwater TOPS:** the operative list remains the 2007 list; the revised 2023 freshwater TOPS notices were withdrawn before coming into force. The 2007 list was checked for the four accepted names and common names; no match was found. This does not establish blanket legal clearance.

**NEMBA Notice 2:** paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries. For later imports, the exemption requires risk assessment, import authorisation and entry in SANBI’s register of alien species legally imported into the Republic.

**Gauteng:** sections 79–81 of Nature Conservation Ordinance 12 of 1983 require permits for release of live fish into waters, sale of live freshwater fish and import of live fish into the Province. Section 83 requires reasonable cause to believe a fish was caught lawfully. These provisions do not expressly create a general home-keeping permit for lawfully sourced aquarium fish. Home-possession status for an individual specimen remains **NOT CHECKED YET** pending lawful provenance and province-specific review.

**Other provinces and imports:** provincial possession, movement, import and sale rules, veterinary import authorisation and source-country export requirements remain separate checks. Do not treat these candidates as permission to import, buy, sell, transport or release fish.

## Sources

- https://www.seriouslyfish.com/species/danio-margaritatus
- https://www.seriouslyfish.com/species/tanichthys-albonubes
- https://www.seriouslyfish.com/species/trichopsis-pumila
- https://www.seriouslyfish.com/species/cleithracara-maronii
- https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespeciesregulations_g43735_gon1020.pdf
- https://www.gov.za/news/media-statements/forestry-fisheries-and-environment-withdrawal-government-notices-published
- https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf

## Application status

- Added four records to `src/data/catalogue-research.ts` with `batch: 88`.
- The shared catalogue mapper applies the existing provincial legal-note logic to freshwater fish research candidates.
- No image was added or cleared. Exact identity and reuse rights remain separate work.
- Deployment and live verification are required before claiming these four candidates are visible on the published site.
