# Freshwater fish research batch 87 — 31 December 2026

**Status:** Two additional freshwater fish research candidates added to the GitHub catalogue research read model. The first five species in the freshwater expansion were already registered in Batch 84 and are not duplicated here. These two are research candidates only, not completed care profiles, legal approvals or stocking recommendations.

## Added records

| Common name | Accepted scientific name | Canonical ID |
|---|---|---|
| Chili rasbora | *Boraras brigittae* | `boraras-brigittae` |
| Pearl danio | *Danio albolineatus* | `danio-albolineatus` |

## Identity and duplication checks

- Both IDs were checked against the current catalogue candidate map and freshwater fish preview IDs before insertion.
- Accepted names, former combinations and trade lookalikes were checked. *Boraras brigittae* is not merged with *B. merah* or *B. urophthalmoides*; *Danio albolineatus* is not merged with *D. roseus*.
- Common names are the primary display labels; scientific names are canonical identifiers.
- Both records are assigned to Fresh Water only. No duplicate brackish or marine assignment was made.

## Pre-add legal screening

**National invasive-fish screen:** NEMBA 2020 List 7 was checked by accepted name, recorded combinations, common name and relevant genus. No exact or higher-taxon match was found for either candidate.

**National TOPS screen:** the operative freshwater TOPS list remains the 2007 list; the revised 2023 freshwater TOPS notices were withdrawn before coming into force. The 2007 fish list was checked for both accepted names and common names; no match was found. This is not blanket legal clearance.

**NEMBA alien-fish exemption:** Notice 2 paragraph 1(e) exempts alien freshwater fish already within the Republic when the Notice took effect from section 65(1), except release into rivers, wetlands, natural lakes and estuaries. For later imports, the Notice 2 exemption requires risk assessment, import authorisation and entry in SANBI’s register of alien species legally imported into the Republic.

**Gauteng:** sections 79–81 of Nature Conservation Ordinance 12 of 1983 require permits for release of live fish into waters, sale of live freshwater fish and import of live fish into the Province. These provisions do not expressly create a general home-keeping permit for lawfully sourced aquarium fish; section 83 requires reasonable cause to believe a fish was caught lawfully. The app does not treat that as permission to import, sell or release fish.

**Other provinces and imports:** provincial possession, movement, import and sale rules, veterinary import authorisation and source-country export requirements remain separate checks. Home-possession status for an individual specimen remains **NOT CHECKED YET** pending lawful provenance and province-specific review.

## Research evidence

- Chili rasbora — Seriously Fish reports a miniature blackwater species from southwestern Borneo, around 20 mm standard length, with a 20–28°C, pH 4.0–7.0 and 1–10 dGH care range. Trade confusion with *Boraras merah* and *B. urophthalmoides* is flagged. A mature, stable aquarium, group and suitably small foods are important.
- Pearl danio — Seriously Fish reports a widespread South/Southeast Asian species, around 55 mm standard length, with a cooler 16–25°C, pH 6.0–8.0 and 1–20 dGH care range. A 90 × 30 cm swimming footprint and tight-fitting cover are recommended. Locality variation and possible *Danio roseus* hybrids remain identification cautions.

## Source URLs

- https://www.seriouslyfish.com/species/boraras-brigittae
- https://www.seriouslyfish.com/species/danio-albolineatus
- https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespeciesregulations_g43735_gon1020.pdf
- https://www.gov.za/news/media-statements/forestry-fisheries-and-environment-withdrawal-government-notices-published
- https://laws.ewt.org.za/wp-content/uploads/2023/10/Gauteng_Nature_Conservation_Ordinance_12-of-1983.pdf

## Application status

- Added two records to `src/data/catalogue-research.ts` with `batch: 87`.
- The first five species are sourced from `src/data/freshwater-fish-research-candidates-84.ts`; canonical IDs are deduplicated in the application read model.
- No image was attached or promoted. Exact image identity and reuse rights remain separate work.
- Deployment and live verification are required before claiming these candidates are visible on the published site.
